// =============================================
// VGS API Service Layer
// Gọi backend Express. Nếu backend offline → fallback về localStorage
// =============================================

const BASE = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? 'https://vsg-school.onrender.com/api' : '/api');

// Helper: check if backend is reachable
let _backendOnline = null;
async function isBackendOnline() {
  if (_backendOnline !== null) return _backendOnline;
  try {
    const res = await fetch(`${BASE}/health`, { signal: AbortSignal.timeout(1500) });
    _backendOnline = res.ok;
  } catch {
    _backendOnline = false;
  }
  return _backendOnline;
}

// Reset cache mỗi 30 giây để auto-reconnect
setInterval(() => { _backendOnline = null; }, 30000);

async function apiFetch(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${await res.text()}`);
  return res.json();
}

// ─── NEWS ──────────────────────────────────────────────────────────────────────

const LS_NEWS_KEY = 'vgs_admin_news';

const DEFAULT_NEWS = [
  { id: 1, title: 'CÔNG BỐ HỌC BỔNG TINH HOA ELITE PROGRAM 2026', category: 'Admissions', date: '18/06/2026', status: 'Published', content: '', thumbnail: 'https://vgs.edu.vn/api/media/file/VGS.KV.Ho%CC%A3cBo%CC%82%CC%89ng.Option1-4.png?2026-06-01T13%3A05%3A46.899Z', titleColor: '#000000', titleStyle: { bold: true, italic: false, uppercase: true } },
  { id: 2, title: 'VGS MỞ RỘNG KẾT NỐI TOÀN CẦU CÙNG KLOOK', category: 'Academics', date: '17/06/2026', status: 'Published', content: '', thumbnail: 'https://vgs.edu.vn/api/media/file/Screenshot%202026-06-17%20at%2021.17.19.png?2026-06-17T14%3A17%3A40.069Z', titleColor: '#000000', titleStyle: { bold: true, italic: false, uppercase: true } },
  { id: 3, title: 'Đoàn giảng viên, sinh viên Trường Đại học Văn Lang thăm ĐH Thượng Hải', category: 'Events', date: '16/06/2026', status: 'Published', content: '', thumbnail: 'https://vgs.edu.vn/api/media/file/20260611100700-DSC03152_5035603079-4695355422%20(1).jpg?2026-06-18T09%3A01%3A11.042Z', titleColor: '#000000', titleStyle: { bold: false, italic: false, uppercase: false } },
];

function lsGet(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function lsSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('vgs-storage-update', { detail: { key, value } }));
  } catch { /* quota exceeded */ }
}

export const newsApi = {
  async getAll() {
    if (await isBackendOnline()) {
      const data = await apiFetch(`${BASE}/news`);
      lsSet(LS_NEWS_KEY, data); // sync cache
      return data;
    }
    return lsGet(LS_NEWS_KEY, DEFAULT_NEWS);
  },

  async create(payload) {
    if (await isBackendOnline()) {
      const created = await apiFetch(`${BASE}/news`, { method: 'POST', body: payload });
      const list = lsGet(LS_NEWS_KEY, DEFAULT_NEWS);
      lsSet(LS_NEWS_KEY, [...list.filter(n => n.id !== created.id), created].sort((a, b) => b.id - a.id));
      return created;
    }
    const list = lsGet(LS_NEWS_KEY, DEFAULT_NEWS);
    const newId = list.length > 0 ? Math.max(...list.map(n => n.id)) + 1 : 1;
    const item = { id: newId, date: new Date().toLocaleDateString('vi-VN'), ...payload };
    lsSet(LS_NEWS_KEY, [...list, item]);
    return item;
  },

  async update(id, payload) {
    if (await isBackendOnline()) {
      const updated = await apiFetch(`${BASE}/news/${id}`, { method: 'PUT', body: payload });
      const list = lsGet(LS_NEWS_KEY, DEFAULT_NEWS);
      lsSet(LS_NEWS_KEY, list.map(n => n.id === id ? updated : n));
      return updated;
    }
    const list = lsGet(LS_NEWS_KEY, DEFAULT_NEWS);
    const item = { ...list.find(n => n.id === id), ...payload, id };
    lsSet(LS_NEWS_KEY, list.map(n => n.id === id ? item : n));
    return item;
  },

  async delete(id) {
    if (await isBackendOnline()) {
      await apiFetch(`${BASE}/news/${id}`, { method: 'DELETE' });
    }
    const list = lsGet(LS_NEWS_KEY, DEFAULT_NEWS);
    lsSet(LS_NEWS_KEY, list.filter(n => n.id !== id));
  },
};

// ─── COURSES ───────────────────────────────────────────────────────────────────

const LS_COURSES_KEY = 'vgs_admin_courses';
const DEFAULT_COURSES = [
  { id: 'GSP', title: 'Global Standard Program', duration: '4 năm', students: 450, status: 'Active', coverImage: '' },
  { id: 'GEP', title: 'Global Elite Program', duration: '3.5 năm', students: 180, status: 'Active', coverImage: '' },
  { id: 'VHP', title: 'VGS Honors Program', duration: '3 năm', students: 85, status: 'Admissions Open', coverImage: '' },
];

export const coursesApi = {
  async getAll() {
    if (await isBackendOnline()) {
      const data = await apiFetch(`${BASE}/courses`);
      lsSet(LS_COURSES_KEY, data);
      return data;
    }
    return lsGet(LS_COURSES_KEY, DEFAULT_COURSES);
  },

  async create(payload) {
    if (await isBackendOnline()) {
      const created = await apiFetch(`${BASE}/courses`, { method: 'POST', body: payload });
      const list = lsGet(LS_COURSES_KEY, DEFAULT_COURSES);
      lsSet(LS_COURSES_KEY, [...list, created]);
      return created;
    }
    const list = lsGet(LS_COURSES_KEY, DEFAULT_COURSES);
    lsSet(LS_COURSES_KEY, [...list, payload]);
    return payload;
  },

  async update(id, payload) {
    if (await isBackendOnline()) {
      const updated = await apiFetch(`${BASE}/courses/${id}`, { method: 'PUT', body: payload });
      const list = lsGet(LS_COURSES_KEY, DEFAULT_COURSES);
      lsSet(LS_COURSES_KEY, list.map(c => c.id === id ? updated : c));
      return updated;
    }
    const list = lsGet(LS_COURSES_KEY, DEFAULT_COURSES);
    const item = { ...list.find(c => c.id === id), ...payload };
    lsSet(LS_COURSES_KEY, list.map(c => c.id === id ? item : c));
    return item;
  },

  async delete(id) {
    if (await isBackendOnline()) {
      await apiFetch(`${BASE}/courses/${id}`, { method: 'DELETE' });
    }
    const list = lsGet(LS_COURSES_KEY, DEFAULT_COURSES);
    lsSet(LS_COURSES_KEY, list.filter(c => c.id !== id));
  },
};

// ─── CANDIDATES ────────────────────────────────────────────────────────────────

const LS_CANDIDATES_KEY = 'vgs_admin_candidates';
const DEFAULT_CANDIDATES = [
  { id: 'HS2026001', name: 'Nguyễn Văn A', program: 'Global Standard', gpa: '8.5', ielts: '6.5', status: 'Approved', email: '', phone: '', date: '01/06/2026' },
  { id: 'HS2026002', name: 'Trần Thị B', program: 'Global Elite', gpa: '9.2', ielts: '7.5', status: 'Approved', email: '', phone: '', date: '02/06/2026' },
  { id: 'HS2026003', name: 'Lê Văn C', program: 'VGS Honors', gpa: '7.8', ielts: '6.0', status: 'Rejected', email: '', phone: '', date: '03/06/2026' },
  { id: 'HS2026004', name: 'Phạm Thị D', program: 'Global Standard', gpa: '8.0', ielts: '6.5', status: 'Pending', email: '', phone: '', date: '04/06/2026' },
  { id: 'HS2026005', name: 'Hoàng Văn E', program: 'Global Elite', gpa: '9.0', ielts: '7.0', status: 'Pending', email: '', phone: '', date: '05/06/2026' },
];

export const candidatesApi = {
  async getAll() {
    if (await isBackendOnline()) {
      const data = await apiFetch(`${BASE}/candidates`);
      lsSet(LS_CANDIDATES_KEY, data);
      return data;
    }
    return lsGet(LS_CANDIDATES_KEY, DEFAULT_CANDIDATES);
  },

  async create(payload) {
    if (await isBackendOnline()) {
      const created = await apiFetch(`${BASE}/candidates`, { method: 'POST', body: payload });
      const list = lsGet(LS_CANDIDATES_KEY, DEFAULT_CANDIDATES);
      lsSet(LS_CANDIDATES_KEY, [...list, created]);
      return created;
    }
    const list = lsGet(LS_CANDIDATES_KEY, DEFAULT_CANDIDATES);
    const year = new Date().getFullYear();
    const newId = `HS${year}${String(list.length + 1).padStart(3, '0')}`;
    const item = { id: newId, status: 'Pending', date: new Date().toLocaleDateString('vi-VN'), ...payload };
    lsSet(LS_CANDIDATES_KEY, [...list, item]);
    return item;
  },

  async updateStatus(id, status) {
    if (await isBackendOnline()) {
      const updated = await apiFetch(`${BASE}/candidates/${id}/status`, { method: 'PUT', body: { status } });
      const list = lsGet(LS_CANDIDATES_KEY, DEFAULT_CANDIDATES);
      lsSet(LS_CANDIDATES_KEY, list.map(c => c.id === id ? updated : c));
      return updated;
    }
    const list = lsGet(LS_CANDIDATES_KEY, DEFAULT_CANDIDATES);
    const item = { ...list.find(c => c.id === id), status };
    lsSet(LS_CANDIDATES_KEY, list.map(c => c.id === id ? item : c));
    return item;
  },

  async delete(id) {
    if (await isBackendOnline()) {
      await apiFetch(`${BASE}/candidates/${id}`, { method: 'DELETE' });
    }
    const list = lsGet(LS_CANDIDATES_KEY, DEFAULT_CANDIDATES);
    lsSet(LS_CANDIDATES_KEY, list.filter(c => c.id !== id));
  },
};

// ─── UI IMAGES ─────────────────────────────────────────────────────────────────

const LS_UI_KEY = 'vgs_admin_ui_images';
const DEFAULT_UI = [
  { id: 1, name: 'hero-banner-1.jpg', size: '2.4 MB', type: 'Hero Banner', url: 'https://vgs.edu.vn/api/media/file/VGS.KV.Ho%CC%A3cBo%CC%82%CC%89ng.Option1-4.png?2026-06-01T13%3A05%3A46.899Z' },
  { id: 2, name: 'about-us-thumb.png', size: '1.1 MB', type: 'Section Image', url: 'https://vgs.edu.vn/api/media/file/news-slider-1.jpg?2026-03-08T12%3A43%3A18.154Z' },
  { id: 3, name: 'logo-red.svg', size: '0.1 MB', type: 'Logo', url: '/logo-red.svg' },
];

export const uiImagesApi = {
  async getAll() {
    if (await isBackendOnline()) {
      const data = await apiFetch(`${BASE}/ui-images`);
      lsSet(LS_UI_KEY, data);
      return data;
    }
    return lsGet(LS_UI_KEY, DEFAULT_UI);
  },

  async create(payload) {
    if (await isBackendOnline()) {
      const created = await apiFetch(`${BASE}/ui-images`, { method: 'POST', body: payload });
      const list = lsGet(LS_UI_KEY, DEFAULT_UI);
      lsSet(LS_UI_KEY, [...list, created]);
      return created;
    }
    const list = lsGet(LS_UI_KEY, DEFAULT_UI);
    const newId = list.length > 0 ? Math.max(...list.map(i => i.id)) + 1 : 1;
    const item = { id: newId, size: '0.0 MB', ...payload };
    lsSet(LS_UI_KEY, [...list, item]);
    return item;
  },

  async update(id, payload) {
    if (await isBackendOnline()) {
      const updated = await apiFetch(`${BASE}/ui-images/${id}`, { method: 'PUT', body: payload });
      const list = lsGet(LS_UI_KEY, DEFAULT_UI);
      lsSet(LS_UI_KEY, list.map(i => i.id === id ? updated : i));
      return updated;
    }
    const list = lsGet(LS_UI_KEY, DEFAULT_UI);
    const item = { ...list.find(i => i.id === id), ...payload, id };
    lsSet(LS_UI_KEY, list.map(i => i.id === id ? item : i));
    return item;
  },

  async delete(id) {
    if (await isBackendOnline()) {
      await apiFetch(`${BASE}/ui-images/${id}`, { method: 'DELETE' });
    }
    const list = lsGet(LS_UI_KEY, DEFAULT_UI);
    lsSet(LS_UI_KEY, list.filter(i => i.id !== id));
  },
};

// ─── DASHBOARD ─────────────────────────────────────────────────────────────────

export const dashboardApi = {
  async getStats() {
    if (await isBackendOnline()) {
      return apiFetch(`${BASE}/dashboard/stats`);
    }
    // fallback: compute from localStorage
    const news = lsGet('vgs_admin_news', DEFAULT_NEWS);
    const candidates = lsGet('vgs_admin_candidates', DEFAULT_CANDIDATES);
    const courses = lsGet('vgs_admin_courses', DEFAULT_COURSES);
    return {
      totalNews: news.length,
      publishedNews: news.filter(n => n.status === 'Published').length,
      totalCandidates: candidates.length,
      pendingCandidates: candidates.filter(c => c.status === 'Pending').length,
      approvedCandidates: candidates.filter(c => c.status === 'Approved').length,
      rejectedCandidates: candidates.filter(c => c.status === 'Rejected').length,
      totalCourses: courses.length,
      totalStudents: courses.reduce((s, c) => s + (c.students || 0), 0),
      candidatesByProgram: courses.map(c => ({
        name: c.title.replace(' Program', '').trim(),
        'Hồ sơ': candidates.filter(cd => cd.program && c.title && cd.program.toLowerCase().includes(c.title.split(' ').slice(0, 2).join(' ').toLowerCase())).length || 0,
        'Chỉ tiêu': c.students || 100,
      })),
      candidatesByStatus: [
        { name: 'Trúng tuyển', value: candidates.filter(c => c.status === 'Approved').length },
        { name: 'Chờ xét duyệt', value: candidates.filter(c => c.status === 'Pending').length },
        { name: 'Không đạt', value: candidates.filter(c => c.status === 'Rejected').length },
      ].filter(i => i.value > 0),
    };
  },
};
