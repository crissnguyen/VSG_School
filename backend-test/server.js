const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Load Swagger Document
const swaggerDocument = YAML.load(path.join(__dirname, 'swagger.yaml'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// =====================================
// PERSISTENT DATA (file-based JSON)
// =====================================
const DATA_FILE = path.join(__dirname, 'data.json');

const DEFAULT_DATA = {
  news: [
    {
      id: 1, title: 'CÔNG BỐ HỌC BỔNG TINH HOA ELITE PROGRAM 2026',
      category: 'Admissions', date: '18/06/2026', status: 'Published',
      content: '', thumbnail: 'https://vgs.edu.vn/api/media/file/VGS.KV.Ho%CC%A3cBo%CC%82%CC%89ng.Option1-4.png?2026-06-01T13%3A05%3A46.899Z',
      titleColor: '#000000', titleStyle: { bold: true, italic: false, uppercase: true }
    },
    {
      id: 2, title: 'VGS MỞ RỘNG KẾT NỐI TOÀN CẦU CÙNG KLOOK',
      category: 'Academics', date: '17/06/2026', status: 'Published',
      content: '', thumbnail: 'https://vgs.edu.vn/api/media/file/Screenshot%202026-06-17%20at%2021.17.19.png?2026-06-17T14%3A17%3A40.069Z',
      titleColor: '#000000', titleStyle: { bold: true, italic: false, uppercase: true }
    },
    {
      id: 3, title: 'Đoàn giảng viên, sinh viên Trường Đại học Văn Lang thăm ĐH Thượng Hải',
      category: 'Events', date: '16/06/2026', status: 'Published',
      content: '', thumbnail: 'https://vgs.edu.vn/api/media/file/20260611100700-DSC03152_5035603079-4695355422%20(1).jpg?2026-06-18T09%3A01%3A11.042Z',
      titleColor: '#000000', titleStyle: { bold: false, italic: false, uppercase: false }
    },
  ],
  courses: [
    { id: 'GSP', title: 'Global Standard Program', duration: '4 năm', students: 450, status: 'Active', coverImage: '' },
    { id: 'GEP', title: 'Global Elite Program', duration: '3.5 năm', students: 180, status: 'Active', coverImage: '' },
    { id: 'VHP', title: 'VGS Honors Program', duration: '3 năm', students: 85, status: 'Admissions Open', coverImage: '' },
  ],
  candidates: [
    { id: 'HS2026001', name: 'Nguyễn Văn A', program: 'Global Standard', gpa: '8.5', ielts: '6.5', status: 'Approved', email: '', phone: '', date: '01/06/2026' },
    { id: 'HS2026002', name: 'Trần Thị B', program: 'Global Elite', gpa: '9.2', ielts: '7.5', status: 'Approved', email: '', phone: '', date: '02/06/2026' },
    { id: 'HS2026003', name: 'Lê Văn C', program: 'VGS Honors', gpa: '7.8', ielts: '6.0', status: 'Rejected', email: '', phone: '', date: '03/06/2026' },
    { id: 'HS2026004', name: 'Phạm Thị D', program: 'Global Standard', gpa: '8.0', ielts: '6.5', status: 'Pending', email: '', phone: '', date: '04/06/2026' },
    { id: 'HS2026005', name: 'Hoàng Văn E', program: 'Global Elite', gpa: '9.0', ielts: '7.0', status: 'Pending', email: '', phone: '', date: '05/06/2026' },
  ],
  uiImages: [
    { id: 1, name: 'hero-banner-1.jpg', size: '2.4 MB', type: 'Hero Banner', url: 'https://vgs.edu.vn/api/media/file/VGS.KV.Ho%CC%A3cBo%CC%82%CC%89ng.Option1-4.png?2026-06-01T13%3A05%3A46.899Z' },
    { id: 2, name: 'about-us-thumb.png', size: '1.1 MB', type: 'Section Image', url: 'https://vgs.edu.vn/api/media/file/news-slider-1.jpg?2026-03-08T12%3A43%3A18.154Z' },
    { id: 3, name: 'logo-red.svg', size: '0.1 MB', type: 'Logo', url: '/logo-red.svg' },
  ],
};

// Load data from file (or use defaults)
function loadData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Could not load data.json, using defaults:', e.message);
  }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

// Save data to file
function saveData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (e) {
    console.error('Could not save data.json:', e.message);
  }
}

let db = loadData();

// =====================================
// NEWS ROUTES
// =====================================

// GET all news (optional ?status=Published filter)
app.get('/api/news', (req, res) => {
  let result = db.news;
  if (req.query.status) {
    result = result.filter(n => n.status === req.query.status);
  }
  res.json(result.sort((a, b) => b.id - a.id));
});

// GET single news
app.get('/api/news/:id', (req, res) => {
  const item = db.news.find(n => n.id === parseInt(req.params.id));
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

// POST create news
app.post('/api/news', (req, res) => {
  const maxId = db.news.length > 0 ? Math.max(...db.news.map(n => n.id)) : 0;
  const newPost = {
    id: maxId + 1,
    date: new Date().toLocaleDateString('vi-VN'),
    titleColor: '#000000',
    titleStyle: { bold: false, italic: false, uppercase: false },
    content: '',
    thumbnail: '',
    ...req.body,
  };
  db.news.push(newPost);
  saveData(db);
  res.status(201).json(newPost);
});

// PUT update news
app.put('/api/news/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = db.news.findIndex(n => n.id === id);
  if (index === -1) return res.status(404).json({ message: 'Not found' });
  db.news[index] = { ...db.news[index], ...req.body, id };
  saveData(db);
  res.json(db.news[index]);
});

// DELETE news
app.delete('/api/news/:id', (req, res) => {
  const id = parseInt(req.params.id);
  db.news = db.news.filter(n => n.id !== id);
  saveData(db);
  res.json({ message: 'Deleted' });
});

// =====================================
// COURSES ROUTES
// =====================================

app.get('/api/courses', (req, res) => res.json(db.courses));

app.post('/api/courses', (req, res) => {
  if (db.courses.find(c => c.id === req.body.id)) {
    return res.status(409).json({ message: 'Course ID already exists' });
  }
  const newCourse = { coverImage: '', ...req.body };
  db.courses.push(newCourse);
  saveData(db);
  res.status(201).json(newCourse);
});

app.put('/api/courses/:id', (req, res) => {
  const index = db.courses.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Not found' });
  db.courses[index] = { ...db.courses[index], ...req.body, id: req.params.id };
  saveData(db);
  res.json(db.courses[index]);
});

app.delete('/api/courses/:id', (req, res) => {
  db.courses = db.courses.filter(c => c.id !== req.params.id);
  saveData(db);
  res.json({ message: 'Deleted' });
});

// =====================================
// CANDIDATES ROUTES
// =====================================

app.get('/api/candidates', (req, res) => res.json(db.candidates));

// POST create candidate (from visit form / external source)
app.post('/api/candidates', (req, res) => {
  const count = db.candidates.length;
  const paddedNum = String(count + 1).padStart(3, '0');
  const year = new Date().getFullYear();
  const newCandidate = {
    id: `HS${year}${paddedNum}`,
    status: 'Pending',
    date: new Date().toLocaleDateString('vi-VN'),
    gpa: '',
    ielts: '',
    ...req.body,
  };
  db.candidates.push(newCandidate);
  saveData(db);
  res.status(201).json(newCandidate);
});

// PUT update status
app.put('/api/candidates/:id/status', (req, res) => {
  const index = db.candidates.findIndex(c => c.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Not found' });
  db.candidates[index].status = req.body.status;
  saveData(db);
  res.json(db.candidates[index]);
});

// DELETE candidate
app.delete('/api/candidates/:id', (req, res) => {
  db.candidates = db.candidates.filter(c => c.id !== req.params.id);
  saveData(db);
  res.json({ message: 'Deleted' });
});

// =====================================
// UI IMAGES ROUTES
// =====================================

app.get('/api/ui-images', (req, res) => res.json(db.uiImages));

app.post('/api/ui-images', (req, res) => {
  const maxId = db.uiImages.length > 0 ? Math.max(...db.uiImages.map(i => i.id)) : 0;
  const newImg = { id: maxId + 1, size: '0.0 MB', ...req.body };
  db.uiImages.push(newImg);
  saveData(db);
  res.status(201).json(newImg);
});

app.put('/api/ui-images/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = db.uiImages.findIndex(i => i.id === id);
  if (index === -1) return res.status(404).json({ message: 'Not found' });
  db.uiImages[index] = { ...db.uiImages[index], ...req.body, id };
  saveData(db);
  res.json(db.uiImages[index]);
});

app.delete('/api/ui-images/:id', (req, res) => {
  const id = parseInt(req.params.id);
  db.uiImages = db.uiImages.filter(i => i.id !== id);
  saveData(db);
  res.json({ message: 'Deleted' });
});

// =====================================
// DASHBOARD STATS
// =====================================

app.get('/api/dashboard/stats', (req, res) => {
  const totalNews = db.news.length;
  const publishedNews = db.news.filter(n => n.status === 'Published').length;

  const totalCandidates = db.candidates.length;
  const pendingCandidates = db.candidates.filter(c => c.status === 'Pending').length;
  const approvedCandidates = db.candidates.filter(c => c.status === 'Approved').length;
  const rejectedCandidates = db.candidates.filter(c => c.status === 'Rejected').length;

  const totalCourses = db.courses.length;
  const totalStudents = db.courses.reduce((sum, c) => sum + (c.students || 0), 0);

  // Candidates by program
  const candidatesByProgram = db.courses.map(course => {
    const count = db.candidates.filter(c => 
      c.program && course.title && c.program.toLowerCase().includes(course.title.split(' ').slice(0, 2).join(' ').toLowerCase())
    ).length;
    return {
      name: course.title.replace(' Program', '').trim(),
      'Hồ sơ': count || Math.floor(Math.random() * 30 + 5), // fallback mock
      'Chỉ tiêu': course.students || 100,
    };
  });

  // Candidates by status (for pie chart)
  const candidatesByStatus = [
    { name: 'Trúng tuyển', value: approvedCandidates },
    { name: 'Chờ xét duyệt', value: pendingCandidates },
    { name: 'Không đạt', value: rejectedCandidates },
  ].filter(item => item.value > 0);

  res.json({
    totalNews,
    publishedNews,
    totalCandidates,
    pendingCandidates,
    approvedCandidates,
    rejectedCandidates,
    totalCourses,
    totalStudents,
    candidatesByProgram,
    candidatesByStatus,
  });
});

// =====================================
// HEALTH CHECK
// =====================================
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// =====================================
// START SERVER
// =====================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ VGS Backend running on http://localhost:${PORT}`);
  console.log(`📚 Swagger UI: http://localhost:${PORT}/api-docs`);
  console.log(`💾 Data file: ${DATA_FILE}`);
});
