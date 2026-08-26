// =============================================
// VGS API Service Layer
// Gọi backend Express. Nếu backend offline → fallback về localStorage
// =============================================

const BASE = import.meta.env.VITE_API_URL || (import.meta.env.PROD ? 'https://vsg-school.onrender.com/api' : '/api');

// Helper: check if backend is reachable
let _backendOnline = null;
let _lastCheck = 0;
async function isBackendOnline() {
  const now = Date.now();
  // Cache result: online = 30s, offline = 60s (avoid repeated slow checks)
  if (_backendOnline === true && now - _lastCheck < 30000) return true;
  if (_backendOnline === false && now - _lastCheck < 60000) return false;
  try {
    const res = await fetch(`${BASE}/health`, { signal: AbortSignal.timeout(500) });
    _backendOnline = res.ok;
  } catch {
    _backendOnline = false;
  }
  _lastCheck = now;
  return _backendOnline;
}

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
  {
    id: 5,
    title: 'Đầu tư nhân lực thập niên mới: Trường Đại học Văn Lang công bố Học bổng Tinh hoa 800 triệu đồng/suất tuyển chọn nhân tài quốc gia',
    category: 'TUYỂN SINH',
    date: '20/06/2026',
    status: 'Published',
    thumbnail: '/image/gpt.png',
    titleColor: '#161616',
    titleStyle: { bold: true },
    content: `<p>Chào mừng năm học 2026, Trường Đại học Văn Lang cùng Van Lang Global School chính thức công bố <strong>Học bổng Tinh hoa – Van Lang Global School Elite Program</strong>, chương trình học bổng dành cho thế hệ sinh viên ưu tú có năng lực học thuật nổi bật, tư duy hội nhập và khát vọng phát triển trong môi trường giáo dục quốc tế.</p>
<p>Chương trình thể hiện cam kết của Van Lang Global School trong việc kiến tạo một môi trường giáo dục tinh hoa, nơi những tài năng trẻ Việt Nam được chuẩn bị nền tảng tri thức, năng lực thực tiễn và bản lĩnh toàn cầu để tự tin bước vào tương lai.</p>
<h2>Giá trị học bổng</h2>
<p><strong>300 suất học bổng tinh hoa</strong> được trao cho các thí sinh xuất sắc trên toàn quốc, với giá trị lên đến: <strong>800.000.000 VNĐ/suất</strong>.</p>
<p>Đây là suất học bổng đặc quyền cao nhất dành riêng cho thế hệ sinh viên tinh hoa của Van Lang Global School.</p>
<h2>Đặc quyền học tập và trải nghiệm</h2>
<p>• <strong>Lộ trình đào tạo tinh gọn, chuyên sâu:</strong> Sinh viên được tiếp cận chương trình đào tạo trong 07 học kỳ, tương đương 3,5 năm, với định hướng học tập hiện đại, tối ưu hóa thời gian và gia tăng chiều sâu trải nghiệm.</p>
<p>• <strong>01 học kỳ quốc tế tại đại học Top 40 thế giới:</strong> Sinh viên có cơ hội tham gia 01 học kỳ học tập quốc tế tại trường đại học thuộc Top 40 thế giới theo QS Ranking, mở rộng tư duy toàn cầu.</p>
<p>• <strong>Cơ hội thực tập tại tập đoàn đối tác chiến lược:</strong> Ngay từ học kỳ thứ 4, sinh viên có cơ hội tiếp cận môi trường làm việc chuyên nghiệp tại các tập đoàn đối tác chiến lược.</p>
<h2>Đối tượng ứng tuyển</h2>
<p>Học bổng Tinh hoa VGS dành cho học sinh đạt giải thưởng Học sinh giỏi cấp Quốc gia, Quốc tế hoặc đạt Giải Nhất Học sinh giỏi cấp Tỉnh/Thành phố. Ứng viên cần sở hữu chứng chỉ ngoại ngữ <strong>IELTS Academic từ 6.0 trở lên</strong> hoặc tương đương.</p>`
  },
  {
    id: 4,
    title: 'Trường Đại học Văn Lang công bố thông tin tuyển sinh đại học chính quy 2026',
    category: 'TUYỂN SINH',
    date: '19/06/2026',
    status: 'Published',
    thumbnail: 'https://vgs.edu.vn/api/media/file/Kinh%20doanh%20Quo%CC%82%CC%81c%20te%CC%82%CC%81.jpg?2026-03-19T05%3A47%3A54.301Z',
    titleColor: '#161616',
    titleStyle: { bold: true },
    content: `<p>Năm 2026, Trường Đại học Văn Lang công bố đề án tuyển sinh đại học chính quy với nhiều phương thức xét tuyển linh hoạt, mở rộng cơ hội cho thí sinh trên toàn quốc gia nhập môi trường học tập hiện đại, đạt chuẩn quốc tế.</p>
<h2>Các phương thức xét tuyển năm 2026</h2>
<p><strong>1. Xét tuyển kết quả thi tốt nghiệp THPT năm 2026:</strong> Thí sinh đăng ký xét tuyển theo các tổ hợp môn quy định của từng ngành đào tạo.</p>
<p><strong>2. Xét tuyển kết quả học tập THPT (Học bạ):</strong> Xét tuyển dựa trên tổng điểm trung bình các môn học lớp 11 và học kỳ 1 lớp 12 hoặc điểm trung bình cả năm lớp 12.</p>
<p><strong>3. Xét tuyển kết quả thi Đánh giá năng lực của ĐHQG TP.HCM:</strong> Áp dụng điểm thi ĐGNL năm 2026 cho tất cả các ngành đào tạo tại Văn Lang.</p>
<p><strong>4. Xét tuyển thẳng theo quy định của Bộ GD&ĐT và của Trường:</strong> Ưu tiên thí sinh đạt giải học sinh giỏi cấp Quốc gia, Quốc tế và thí sinh sở hữu các chứng chỉ ngoại ngữ quốc tế.</p>
<h2>Định hướng đào tạo hội nhập toàn cầu</h2>
<p>Nhà trường tiếp tục đẩy mạnh các chương trình cử nhân quốc tế, liên kết đào tạo song bằng với các trường đại học uy tín hàng đầu tại Mỹ, Anh, Úc và Thụy Sĩ, mang lại trải nghiệm học tập vượt trội cho sinh viên.</p>`
  },
  {
    id: 3,
    title: 'Trường Đại học Văn Lang – lộ trình đăng ký tuyển sinh đại học và nhập học năm 2026',
    category: 'TUYỂN SINH',
    date: '18/06/2026',
    status: 'Published',
    thumbnail: '/image/gt2.png',
    titleColor: '#161616',
    titleStyle: { bold: true },
    content: `<p>Để chuẩn bị tốt nhất cho kỳ tuyển sinh đại học 2026, Trường Đại học Văn Lang công bố chi tiết lộ trình đăng ký xét tuyển và mốc thời gian làm thủ tục nhập học dành cho các tân sinh viên.</p>
<h2>Lộ trình tuyển sinh chi tiết</h2>
<p>• <strong>Giai đoạn 1 (Tháng 03/2026 – Tháng 05/2026):</strong> Nhận hồ sơ xét tuyển sớm bằng học bạ THPT và các chứng chỉ tài năng quốc tế.</p>
<p>• <strong>Giai đoạn 2 (Tháng 07/2026):</strong> Đăng ký nguyện vọng trên Hệ thống tuyển sinh chung của Bộ Giáo dục & Đào tạo.</p>
<p>• <strong>Giai đoạn 3 (Tháng 08/2026):</strong> Công bố kết quả trúng tuyển chính thức và tổ chức xác nhận nhập học trực tuyến.</p>
<h2>Hướng dẫn thủ tục nhập học trực tuyến</h2>
<p>Thí sinh trúng tuyển có thể nộp hồ sơ nhập học trực tuyến nhanh chóng qua Cổng tuyển sinh chính thức <strong>tuyensinh.vlu.edu.vn</strong> với quy trình xác thực đơn giản, minh bạch và an toàn.</p>`
  },
  {
    id: 2,
    title: 'Trường Đại học Văn Lang công bố điểm sàn tuyển sinh 2026: Mở rộng phương thức xét tuyển',
    category: 'TUYỂN SINH',
    date: '17/06/2026',
    status: 'Published',
    thumbnail: 'https://vgs.edu.vn/api/media/file/24780f54394cac6897cad0d194a4c5199d3e74d6.jpg?2026-03-19T08%3A10%3A17.876Z',
    titleColor: '#161616',
    titleStyle: { bold: true },
    content: `<p>Hội đồng Tuyển sinh Trường Đại học Văn Lang chính thức công bố ngưỡng đảm bảo chất lượng đầu vào (điểm sàn) cho 62 ngành đào tạo hệ đại học chính quy năm 2026.</p>
<h2>Mức điểm sàn theo các khối ngành</h2>
<p>• <strong>Khối ngành Khoa học Sức khỏe (Y khoa, Dược học, Răng Hàm Mặt):</strong> Áp dụng ngưỡng điểm sàn do Bộ Giáo dục & Đào tạo công bố.</p>
<p>• <strong>Khối ngành Kinh doanh, Công nghệ, Thiết kế và Truyền thông:</strong> Điểm sàn nhận hồ sơ xét tuyển dao động từ 16.0 đến 19.0 điểm.</p>
<p>• <strong>Các ngành năng khiếu (Kiến trúc, Thiết kế Đồ họa, Diễn viên):</strong> Thí sinh cần tham dự kỳ thi môn Năng khiếu do Văn Lang tổ chức hoặc nộp điểm từ các trường đại học tổ chức thi năng khiếu hợp lệ.</p>
<h2>Đội ngũ tư vấn tuyển sinh 24/7</h2>
<p>Nhà trường duy trì các kênh tư vấn trực tiếp và trực tuyến nhằm hỗ trợ thí sinh và phụ huynh điều chỉnh nguyện vọng xét tuyển tối ưu nhất.</p>`
  },
  {
    id: 1,
    title: 'Trường Đại học Văn Lang tuyển sinh đại học Văn bằng 2 hệ chính quy năm 2026',
    category: 'TUYỂN SINH',
    date: '16/06/2026',
    status: 'Published',
    thumbnail: 'https://vgs.edu.vn/api/media/file/VLU00261.jpg?2026-03-19T08%3A20%3A05.006Z',
    titleColor: '#161616',
    titleStyle: { bold: true },
    content: `<p>Nhằm đáp ứng nhu cầu nâng cao kiến thức và đa dạng hóa kỹ năng nghề nghiệp trong kỷ nguyên mới, Trường Đại học Văn Lang tuyển sinh đại học Văn bằng 2 hệ chính quy năm 2026.</p>
<h2>Thông tin tuyển sinh Văn bằng 2</h2>
<p>• <strong>Đối tượng tuyển sinh:</strong> Thí sinh đã tốt nghiệp đại học ít nhất 01 ngành đào tạo thuộc hệ thống giáo dục quốc dân.</p>
<p>• <strong>Thời gian đào tạo:</strong> Từ 1.5 đến 2 năm (3 đến 4 học kỳ) nhờ cơ chế xét công nhận và miễn trừ các học phần đại cương đã tích lũy.</p>
<p>• <strong>Hình thức và thời gian học:</strong> Bố trí linh hoạt vào các buổi tối trong tuần hoặc ngày Thứ 7, Chủ nhật, thuận tiện cho người đi làm.</p>
<p>• <strong>Bằng cấp:</strong> Bằng Cử nhân chính quy do Trường Đại học Văn Lang cấp, có giá trị pháp lý toàn quốc và quốc tế.</p>`
  }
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
    const cached = lsGet(LS_NEWS_KEY, DEFAULT_NEWS);
    // If cached items don't have content or standard titles, overwrite cache with DEFAULT_NEWS
    if (!cached || cached.length < 5 || !cached.some(n => n.title.includes('thập niên mới')) || !cached[0]?.content) {
      lsSet(LS_NEWS_KEY, DEFAULT_NEWS);
      return DEFAULT_NEWS;
    }
    return cached;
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
