import React, { useState, useEffect } from 'react';
import { Upload, Image as ImageIcon, Trash2, Edit, Save, ArrowLeft } from 'lucide-react';
import { uiImagesApi } from '../../services/api';

export default function AdminUIManagement() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [type, setType] = useState('Hero Banner');

  useEffect(() => {
    uiImagesApi.getAll().then(data => { setImages(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const handleOpenForm = (img = null) => {
    setIsEditing(true);
    if (img) { setEditingId(img.id); setName(img.name); setUrl(img.url); setType(img.type); }
    else { setEditingId(null); setName(''); setUrl(''); setType('Hero Banner'); }
  };

  const handleSave = async () => {
    if (!name || !url) { alert("Vui lòng nhập tên và đường dẫn ảnh!"); return; }
    const payload = { name, url, type };
    try {
      if (editingId) {
        const updated = await uiImagesApi.update(editingId, payload);
        setImages(prev => prev.map(img => img.id === editingId ? updated : img));
      } else {
        const created = await uiImagesApi.create(payload);
        setImages(prev => [...prev, created]);
      }
      setIsEditing(false);
    } catch (e) { alert('Lỗi: ' + e.message); }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa hình ảnh này không?")) {
      await uiImagesApi.delete(id);
      setImages(prev => prev.filter(img => img.id !== id));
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
            <h2 className="text-2xl font-bold text-gray-900">{editingId ? 'Chỉnh sửa hình ảnh' : 'Tải ảnh mới (Bằng URL)'}</h2>
            <p className="text-gray-500 mt-1 font-vlg-grotesk text-sm">Cập nhật thông tin hình ảnh hiển thị.</p>
          </div>
        </div>

        <div className="admin-grid" style={{maxWidth: '800px'}}>
          <div className="admin-card">
            <div style={{marginBottom: '24px'}}>
              <label className="admin-label">Tên file</label>
              <input type="text" className="admin-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="VD: banner-2026.jpg" />
            </div>
            
            <div style={{marginBottom: '24px'}}>
              <label className="admin-label">Đường dẫn URL ảnh</label>
              <input type="text" className="admin-input" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com/image.jpg" />
            </div>
            
            <div style={{marginBottom: '24px'}}>
              <label className="admin-label">Vị trí hiển thị (Loại ảnh)</label>
              <select className="admin-input" value={type} onChange={(e) => setType(e.target.value)}>
                <option value="Hero Banner">Hero Banner</option>
                <option value="Logo">Logo</option>
                <option value="Section Image">Section Image</option>
                <option value="Gallery">Gallery</option>
              </select>
            </div>
            
            <div style={{marginBottom: '32px'}}>
              <label className="admin-label">Preview</label>
              <div style={{
                border: '1px solid #e5e7eb', borderRadius: '14px', padding: '16px', 
                backgroundColor: '#f9fafb', minHeight: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                {url ? (
                  <img src={url} alt="Preview" style={{maxHeight: '160px', borderRadius: '8px'}} onError={(e) => e.target.style.display = 'none'} />
                ) : (
                  <span style={{color: '#9ca3af', fontSize: '14px'}}>Chưa có ảnh</span>
                )}
              </div>
            </div>

            <div style={{display: 'flex', gap: '12px'}}>
              <button className="admin-btn-primary" onClick={handleSave}>
                <Save size={18} /> Lưu hình ảnh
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
          <h2 className="text-2xl font-bold text-gray-900">Quản lý Giao diện &amp; Hình ảnh</h2>
          <p className="text-gray-500 mt-1 font-vlg-grotesk text-sm">Cập nhật banner, logo và hình ảnh hiển thị trên trang chủ.</p>
        </div>
        <button onClick={() => handleOpenForm()} className="flex items-center gap-2 bg-vgs-red text-white px-4 py-2 rounded-lg font-medium hover:bg-vgs-dark-red transition-colors">
          <Upload size={18} />
          Tải ảnh mới
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
              <th className="p-4">Hình thu nhỏ</th>
              <th className="p-4">Tên file</th>
              <th className="p-4">Vị trí hiển thị</th>
              <th className="p-4">Kích thước</th>
              <th className="p-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-vlg-grotesk text-sm">
            {images.map(img => (
              <tr key={img.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4">
                  <div className="w-16 h-10 rounded overflow-hidden bg-gray-100 flex items-center justify-center">
                    {img.url.endsWith('.svg') ? (
                      <img src={img.url} alt={img.name} className="h-6 object-contain" />
                    ) : (
                      <img src={img.url} alt={img.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                </td>
                <td className="p-4 font-medium text-gray-900">{img.name}</td>
                <td className="p-4 text-gray-500">
                  <span className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md text-xs font-semibold">{img.type}</span>
                </td>
                <td className="p-4 text-gray-500">{img.size}</td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => handleOpenForm(img)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Edit size={16} /></button>
                    <button onClick={() => handleDelete(img.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {/* Placeholder for empty state if needed */}
        {images.length === 0 && (
          <div className="p-12 flex flex-col items-center justify-center text-gray-400">
            <ImageIcon size={48} className="mb-4 text-gray-300" />
            <p>Chưa có hình ảnh nào được tải lên.</p>
          </div>
        )}
      </div>
    </div>
  );
}
