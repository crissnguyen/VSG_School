import React, { useState, useEffect } from 'react';
import { Plus, Edit, Image as ImageIcon, Trash2, ArrowLeft, Save } from 'lucide-react';
import { coursesApi } from '../../services/api';

export default function AdminCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  
  // Form states
  const [editingId, setEditingId] = useState('');
  const [id, setId] = useState('');
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState('');
  const [students, setStudents] = useState(0);
  const [status, setStatus] = useState('Active');
  const [coverImage, setCoverImage] = useState('');

  useEffect(() => {
    coursesApi.getAll().then(data => { setCourses(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const handleOpenForm = (course = null) => {
    setIsEditing(true);
    if (course) {
      setEditingId(course.id); setId(course.id); setTitle(course.title);
      setDuration(course.duration); setStudents(course.students);
      setStatus(course.status); setCoverImage(course.coverImage || '');
    } else {
      setEditingId(''); setId(''); setTitle(''); setDuration(''); setStudents(0); setStatus('Active'); setCoverImage('');
    }
  };

  const handleSave = async () => {
    if (!id || !title) { alert("Vui lòng nhập Mã khóa học và Tên khóa học!"); return; }
    const payload = { id, title, duration, students: Number(students), status, coverImage };
    try {
      if (editingId) {
        const updated = await coursesApi.update(editingId, payload);
        setCourses(prev => prev.map(c => c.id === editingId ? updated : c));
      } else {
        if (courses.find(c => c.id === id)) { alert("Mã khóa học này đã tồn tại!"); return; }
        const created = await coursesApi.create(payload);
        setCourses(prev => [...prev, created]);
      }
      setIsEditing(false);
    } catch (e) { alert('Lỗi: ' + e.message); }
  };

  const handleDelete = async (courseId) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa khóa học này không?")) {
      await coursesApi.delete(courseId);
      setCourses(prev => prev.filter(c => c.id !== courseId));
    }
  };


  if (isEditing) {
    return (
      <div className="w-full">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={() => setIsEditing(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{editingId ? 'Chỉnh sửa khóa học' : 'Thêm khóa học mới'}</h2>
            <p className="text-gray-500 mt-1 font-vlg-grotesk text-sm">Điền thông tin chi tiết cho chương trình đào tạo.</p>
          </div>
        </div>

        <div className="admin-grid">
          <div className="admin-card" style={{gridColumn: '1 / -1'}}>
            <div className="admin-grid" style={{gridTemplateColumns: '1fr 1fr'}}>
              <div>
                <label className="admin-label">Mã khóa học (VD: GSP)</label>
                <input type="text" className="admin-input" value={id} onChange={(e) => setId(e.target.value)} />
              </div>
              <div>
                <label className="admin-label">Tên khóa học</label>
                <input type="text" className="admin-input" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div>
                <label className="admin-label">Thời gian đào tạo</label>
                <input type="text" className="admin-input" value={duration} onChange={(e) => setDuration(e.target.value)} />
              </div>
              <div>
                <label className="admin-label">Số sinh viên hiện tại</label>
                <input type="number" className="admin-input" value={students} onChange={(e) => setStudents(e.target.value)} />
              </div>
              <div>
                <label className="admin-label">Trạng thái</label>
                <select className="admin-input" value={status} onChange={(e) => setStatus(e.target.value)}>
                  <option value="Active">Active</option>
                  <option value="Admissions Open">Admissions Open</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
              <div>
                <label className="admin-label">URL Ảnh bìa</label>
                <input type="text" className="admin-input" value={coverImage} onChange={(e) => setCoverImage(e.target.value)} placeholder="https://..." />
              </div>
            </div>
            
            <div style={{marginTop: '32px', display: 'flex', gap: '12px'}}>
              <button className="admin-btn-primary" onClick={handleSave}>
                <Save size={18} /> Lưu khóa học
              </button>
              <button className="admin-btn-secondary" onClick={() => setIsEditing(false)}>
                Hủy bỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Chương trình &amp; Khóa học</h2>
          <p className="text-gray-500 mt-1 font-vlg-grotesk text-sm">Quản lý thông tin, môn học và hình ảnh giới thiệu khóa học.</p>
        </div>
        <button onClick={() => handleOpenForm(null)} className="flex items-center gap-2 bg-vgs-red text-white px-4 py-2 rounded-lg font-medium hover:bg-vgs-dark-red transition-colors">
          <Plus size={18} />
          Thêm khóa học mới
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <div key={course.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
            <div className="h-32 bg-gray-100 relative flex items-center justify-center border-b border-gray-100 overflow-hidden">
              {course.coverImage ? (
                <img src={course.coverImage} alt={course.title} className="w-full h-full object-cover opacity-80" />
              ) : (
                <ImageIcon size={32} className="text-gray-300" />
              )}
              <button onClick={() => handleOpenForm(course)} className="absolute bottom-2 right-2 bg-white/80 backdrop-blur text-xs font-semibold px-2 py-1 rounded shadow-sm text-gray-700 hover:bg-white transition-colors">
                Đổi ảnh bìa
              </button>
            </div>
            <div className="p-5 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-vgs-red bg-red-50 px-2 py-1 rounded">{course.id}</span>
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${course.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : course.status === 'Admissions Open' ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                  {course.status}
                </span>
              </div>
              <h3 className="font-bold text-gray-900 text-lg mb-1 leading-tight">{course.title}</h3>
              <p className="text-sm text-gray-500 font-vlg-grotesk mb-4">Thời gian đào tạo: {course.duration}</p>
              
              <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                <div className="text-sm text-gray-600 font-medium">
                  <span className="text-gray-900 font-bold">{course.students}</span> sinh viên
                </div>
                <div className="flex gap-1">
                  <button onClick={() => handleOpenForm(course)} className="text-blue-600 hover:bg-blue-50 p-1.5 rounded transition-colors" title="Chỉnh sửa chi tiết">
                    <Edit size={16} />
                  </button>
                  <button onClick={() => handleDelete(course.id)} className="text-red-600 hover:bg-red-50 p-1.5 rounded transition-colors" title="Xóa khóa học">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
