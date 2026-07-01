import React, { useState, useRef, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye, ArrowLeft, Bold, Italic, Underline, Palette, Image as ImageIcon, Save, AlignLeft, AlignCenter, AlignRight, List, Heading1, Heading2, Minus, Link, Loader2 } from 'lucide-react';
import { newsApi } from '../../services/api';

// ─── Rich Text Editor ─────────────────────────────────────────────────────────
const RichTextEditor = ({ value, onChange }) => {
  const editorRef = useRef(null);
  const isInternalUpdate = useRef(false);

  useEffect(() => {
    if (editorRef.current && !isInternalUpdate.current) {
      if (editorRef.current.innerHTML !== value) {
        editorRef.current.innerHTML = value || '';
      }
    }
    isInternalUpdate.current = false;
  }, [value]);

  const execCmd = (command, val = null) => {
    editorRef.current?.focus();
    document.execCommand(command, false, val);
    handleInput();
  };

  const handleInput = () => {
    isInternalUpdate.current = true;
    onChange(editorRef.current?.innerHTML || '');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      editorRef.current?.focus();
      document.execCommand('insertHTML', false,
        `<img src="${reader.result}" alt="Ảnh bài viết" style="max-width:100%;height:auto;border-radius:8px;margin:12px 0;display:block;" />`
      );
      handleInput();
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const Divider = () => <div style={{ width: '1px', height: '24px', background: '#e5e7eb', margin: '0 2px', flexShrink: 0 }} />;

  const TBtn = ({ cmd, val, title, children }) => (
    <button
      type="button"
      title={title}
      onMouseDown={(e) => { e.preventDefault(); execCmd(cmd, val); }}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        minWidth: '32px', height: '32px', padding: '0 6px', borderRadius: '6px',
        border: 'none', background: 'transparent', cursor: 'pointer',
        color: '#374151', fontSize: '13px', fontWeight: '600',
      }}
      onMouseEnter={e => e.currentTarget.style.background = '#f3f4f6'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >{children}</button>
  );

  // ── Color Picker State ──
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showHighlightPicker, setShowHighlightPicker] = useState(false);
  const [currentColor, setCurrentColor] = useState('#111827');
  const [currentHighlight, setCurrentHighlight] = useState('#fef08a');
  const savedSelection = useRef(null);

  const QUICK_COLORS = [
    '#111827', '#ef4444', '#f97316', '#eab308', '#22c55e',
    '#3b82f6', '#8b5cf6', '#ec4899', '#ffffff', '#6b7280',
    '#b91c1c', '#1d4ed8',
  ];
  const QUICK_HIGHLIGHTS = [
    '#fef08a', '#bbf7d0', '#bfdbfe', '#fecaca', '#fed7aa',
    '#e9d5ff', '#fce7f3', '#f3f4f6', 'transparent',
  ];

  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      savedSelection.current = sel.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    if (savedSelection.current) {
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(savedSelection.current);
    }
  };

  const applyColor = (color) => {
    restoreSelection();
    editorRef.current?.focus();
    document.execCommand('styleWithCSS', false, true);
    document.execCommand('foreColor', false, color);
    setCurrentColor(color);
    handleInput();
    setShowColorPicker(false);
  };

  const applyHighlight = (color) => {
    restoreSelection();
    editorRef.current?.focus();
    document.execCommand('styleWithCSS', false, true);
    if (color === 'transparent') {
      document.execCommand('hiliteColor', false, 'transparent');
      document.execCommand('backColor', false, 'transparent');
    } else {
      document.execCommand('hiliteColor', false, color);
      document.execCommand('backColor', false, color);
    }
    setCurrentHighlight(color);
    handleInput();
    setShowHighlightPicker(false);
  };

  return (
    <div style={{ border: '1.5px solid #e5e7eb', borderRadius: '12px', overflow: 'visible', background: '#fff' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2px', padding: '8px 10px', background: '#f9fafb', borderBottom: '1px solid #e5e7eb', borderRadius: '12px 12px 0 0' }}>
        <select onChange={e => execCmd('fontSize', e.target.value)} defaultValue="3" title="Cỡ chữ"
          style={{ height: '32px', padding: '0 6px', borderRadius: '6px', border: '1.5px solid #e5e7eb', fontSize: '13px', cursor: 'pointer', background: '#fff' }}>
          <option value="1">Nhỏ</option>
          <option value="2">Vừa</option>
          <option value="3">Bình thường</option>
          <option value="4">Lớn</option>
          <option value="5">Lớn hơn</option>
          <option value="6">Tiêu đề nhỏ</option>
          <option value="7">Tiêu đề lớn</option>
        </select>
        <Divider />
        <TBtn cmd="bold" title="In đậm (Ctrl+B)"><Bold size={15} /></TBtn>
        <TBtn cmd="italic" title="In nghiêng (Ctrl+I)"><Italic size={15} /></TBtn>
        <TBtn cmd="underline" title="Gạch chân (Ctrl+U)"><Underline size={15} /></TBtn>
        <TBtn cmd="strikeThrough" title="Gạch ngang"><Minus size={15} /></TBtn>
        <Divider />

        {/* ── Màu chữ ── */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            title="Màu chữ"
            onMouseDown={(e) => { e.preventDefault(); saveSelection(); setShowColorPicker(v => !v); setShowHighlightPicker(false); }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '6px', border: 'none', background: 'transparent', cursor: 'pointer', gap: '1px', padding: '4px' }}
            onMouseEnter={e => e.currentTarget.style.background = '#f3f4f6'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <span style={{ fontSize: '13px', fontWeight: '800', color: '#374151', lineHeight: 1 }}>A</span>
            <div style={{ width: '18px', height: '3px', borderRadius: '2px', background: currentColor, border: '1px solid #e5e7eb' }} />
          </button>
          {showColorPicker && (
            <div style={{ position: 'absolute', top: '38px', left: 0, zIndex: 1000, background: '#fff', border: '1.5px solid #e5e7eb', borderRadius: '12px', padding: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', minWidth: '200px' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#6b7280', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Màu nhanh</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: '6px', marginBottom: '10px' }}>
                {QUICK_COLORS.map(c => (
                  <button key={c} type="button" onMouseDown={(e) => { e.preventDefault(); applyColor(c); }}
                    style={{ width: '28px', height: '28px', borderRadius: '6px', background: c, border: c === '#ffffff' ? '1.5px solid #d1d5db' : '1.5px solid transparent', cursor: 'pointer', outline: currentColor === c ? '2px solid #3b82f6' : 'none', outlineOffset: '1px' }} />
                ))}
              </div>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#6b7280', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Màu tùy chỉnh</div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input type="color" value={currentColor} onChange={e => setCurrentColor(e.target.value)}
                  style={{ width: '36px', height: '36px', borderRadius: '6px', border: '1.5px solid #e5e7eb', cursor: 'pointer', padding: '2px' }} />
                <button type="button" onMouseDown={(e) => { e.preventDefault(); applyColor(currentColor); }}
                  style={{ flex: 1, height: '36px', background: '#111827', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                  Áp dụng
                </button>
              </div>
            </div>
          )}
        </div>

        {/* ── Tô màu nền ── */}
        <div style={{ position: 'relative' }}>
          <button
            type="button"
            title="Tô màu nền chữ"
            onMouseDown={(e) => { e.preventDefault(); saveSelection(); setShowHighlightPicker(v => !v); setShowColorPicker(false); }}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '6px', border: 'none', background: 'transparent', cursor: 'pointer', gap: '1px', padding: '4px' }}
            onMouseEnter={e => e.currentTarget.style.background = '#f3f4f6'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Palette size={14} color="#f59e0b" />
            <div style={{ width: '18px', height: '3px', borderRadius: '2px', background: currentHighlight === 'transparent' ? 'repeating-linear-gradient(45deg,#d1d5db,#d1d5db 2px,#fff 2px,#fff 4px)' : currentHighlight, border: '1px solid #e5e7eb' }} />
          </button>
          {showHighlightPicker && (
            <div style={{ position: 'absolute', top: '38px', left: 0, zIndex: 1000, background: '#fff', border: '1.5px solid #e5e7eb', borderRadius: '12px', padding: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', minWidth: '180px' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: '#6b7280', marginBottom: '8px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Màu tô nền</div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px', marginBottom: '10px' }}>
                {QUICK_HIGHLIGHTS.map(c => (
                  <button key={c} type="button" onMouseDown={(e) => { e.preventDefault(); applyHighlight(c); }}
                    style={{ width: '28px', height: '28px', borderRadius: '6px', background: c === 'transparent' ? 'repeating-linear-gradient(45deg,#d1d5db,#d1d5db 2px,#fff 2px,#fff 4px)' : c, border: '1.5px solid #e5e7eb', cursor: 'pointer', outline: currentHighlight === c ? '2px solid #3b82f6' : 'none', outlineOffset: '1px' }} />
                ))}
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input type="color" value={currentHighlight === 'transparent' ? '#ffffff' : currentHighlight} onChange={e => setCurrentHighlight(e.target.value)}
                  style={{ width: '36px', height: '36px', borderRadius: '6px', border: '1.5px solid #e5e7eb', cursor: 'pointer', padding: '2px' }} />
                <button type="button" onMouseDown={(e) => { e.preventDefault(); applyHighlight(currentHighlight); }}
                  style={{ flex: 1, height: '36px', background: '#111827', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                  Áp dụng
                </button>
              </div>
            </div>
          )}
        </div>

        <Divider />
        <TBtn cmd="justifyLeft" title="Căn trái"><AlignLeft size={15} /></TBtn>
        <TBtn cmd="justifyCenter" title="Căn giữa"><AlignCenter size={15} /></TBtn>
        <TBtn cmd="justifyRight" title="Căn phải"><AlignRight size={15} /></TBtn>
        <Divider />
        <TBtn cmd="insertUnorderedList" title="Danh sách chấm"><List size={15} /></TBtn>
        <TBtn cmd="insertOrderedList" title="Danh sách số"><span style={{ fontSize: '12px', fontWeight: '700' }}>1.</span></TBtn>
        <Divider />
        <TBtn cmd="formatBlock" val="H2" title="Tiêu đề lớn"><Heading1 size={15} /></TBtn>
        <TBtn cmd="formatBlock" val="H3" title="Tiêu đề nhỏ"><Heading2 size={15} /></TBtn>
        <TBtn cmd="formatBlock" val="P" title="Đoạn văn"><span style={{ fontSize: '11px', fontWeight: '700' }}>¶</span></TBtn>
        <Divider />
        <label style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '0 10px', height: '32px', borderRadius: '6px', border: '1.5px solid #e5e7eb', cursor: 'pointer', fontSize: '13px', fontWeight: '600', color: '#374151', background: '#fff', whiteSpace: 'nowrap' }} title="Chèn ảnh">
          <ImageIcon size={14} /> Thêm ảnh
          <input type="file" accept="image/*" style={{ display: 'none' }} onChange={handleImageUpload} />
        </label>
        <button type="button" title="Chèn link" onMouseDown={(e) => { e.preventDefault(); const url = window.prompt('Nhập URL:'); if (url) execCmd('createLink', url); }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '32px', height: '32px', borderRadius: '6px', border: 'none', background: 'transparent', cursor: 'pointer' }}>
          <Link size={15} color="#374151" />
        </button>
        <Divider />
        <TBtn cmd="removeFormat" title="Xóa định dạng"><span style={{ fontSize: '11px', fontWeight: '700', textDecoration: 'line-through' }}>Tx</span></TBtn>
      </div>

      {/* Overlay để đóng picker khi click ngoài */}
      {(showColorPicker || showHighlightPicker) && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 999 }} onMouseDown={() => { setShowColorPicker(false); setShowHighlightPicker(false); }} />
      )}

      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={handleInput}
        onKeyDown={(e) => { if (e.key === 'Tab') { e.preventDefault(); execCmd('insertHTML', '&nbsp;&nbsp;&nbsp;&nbsp;'); } }}
        style={{ minHeight: '260px', padding: '16px 20px', outline: 'none', fontSize: '15px', lineHeight: '1.75', color: '#111827', fontFamily: 'inherit' }}
        data-placeholder="Viết nội dung bài viết tại đây. Dùng thanh công cụ để định dạng chữ..."
      />
      <style>{`
        [contenteditable]:empty:before { content: attr(data-placeholder); color: #9ca3af; pointer-events: none; }
        [contenteditable] h2 { font-size: 1.5rem; font-weight: 700; margin: 16px 0 8px; }
        [contenteditable] h3 { font-size: 1.2rem; font-weight: 600; margin: 12px 0 6px; }
        [contenteditable] ul, [contenteditable] ol { padding-left: 24px; margin: 8px 0; }
        [contenteditable] li { margin-bottom: 4px; }
        [contenteditable] a { color: #b91c1c; text-decoration: underline; }
        [contenteditable] img { max-width: 100%; border-radius: 8px; margin: 12px 0; display: block; }
        [contenteditable] b, [contenteditable] strong { color: inherit; }
      `}</style>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AdminNewsManagement() {
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Tin tức nội bộ');
  const [thumbnail, setThumbnail] = useState('');
  const [titleColor, setTitleColor] = useState('#111827');
  const [titleStyle, setTitleStyle] = useState({ bold: false, italic: false, uppercase: false });
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [newsList, setNewsList] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load news from API on mount
  useEffect(() => {
    newsApi.getAll().then(data => {
      setNewsList(data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleOpenCreate = () => {
    setIsCreating(true); setEditingId(null); setTitle(''); setContent('');
    setCategory('Tin tức nội bộ'); setThumbnail(''); setTitleColor('#111827');
    setTitleStyle({ bold: false, italic: false, uppercase: false }); setSaveSuccess(false);
  };

  const handleOpenEdit = (post) => {
    setIsCreating(true); setEditingId(post.id); setTitle(post.title);
    setContent(post.content || ''); setCategory(post.category);
    setThumbnail(post.thumbnail || ''); setTitleColor(post.titleColor || '#111827');
    setTitleStyle(post.titleStyle || { bold: false, italic: false, uppercase: false }); setSaveSuccess(false);
  };

  const handleSavePost = async (status) => {
    if (!title.trim()) { alert('Vui lòng nhập tiêu đề bài viết!'); return; }
    setIsSaving(true);
    const payload = { title, content, category, thumbnail, titleColor, titleStyle, status };
    try {
      if (editingId) {
        const updated = await newsApi.update(editingId, payload);
        setNewsList(prev => prev.map(p => p.id === editingId ? updated : p));
      } else {
        const created = await newsApi.create(payload);
        setNewsList(prev => [created, ...prev]);
      }
      setSaveSuccess(true);
      setTimeout(() => { setSaveSuccess(false); setIsCreating(false); }, 1500);
    } catch (e) {
      alert('Lỗi lưu bài viết: ' + e.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePost = async (id) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa bài viết này không?')) {
      await newsApi.delete(id);
      setNewsList(prev => prev.filter(p => p.id !== id));
    }
  };


  if (isCreating) {
    return (
      <div className="w-full">
        <div className="flex items-center gap-4 mb-6">
          <button onClick={() => setIsCreating(false)} className="p-2 hover:bg-gray-100 rounded-lg transition-colors text-gray-500">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{editingId ? 'Chỉnh sửa bài viết' : 'Tạo bài viết mới'}</h2>
            <p className="text-gray-500 mt-1 font-vlg-grotesk text-sm">Soạn thảo và đăng tin tức lên hệ thống.</p>
          </div>
        </div>

        {saveSuccess && (
          <div style={{ background: '#d1fae5', border: '1px solid #6ee7b7', color: '#065f46', borderRadius: '10px', padding: '12px 20px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px', fontWeight: '600' }}>
            ✅ Đã lưu thành công! Trang tin tức người dùng đã được cập nhật ngay lập tức.
          </div>
        )}

        <div className="admin-grid">
          <div className="space-y-6">
            <div className="admin-card">
              {/* Title Editor */}
              <div style={{ marginBottom: '24px' }}>
                <label className="admin-label">Tiêu đề bài viết</label>
                <div className="admin-editor-container">
                  <div className="admin-toolbar">
                    <button onClick={() => setTitleStyle(s => ({ ...s, bold: !s.bold }))} className={`admin-toolbar-btn ${titleStyle.bold ? 'active' : ''}`} title="In đậm"><Bold size={18} /></button>
                    <button onClick={() => setTitleStyle(s => ({ ...s, italic: !s.italic }))} className={`admin-toolbar-btn ${titleStyle.italic ? 'active' : ''}`} title="In nghiêng"><Italic size={18} /></button>
                    <button onClick={() => setTitleStyle(s => ({ ...s, uppercase: !s.uppercase }))} className={`admin-toolbar-btn ${titleStyle.uppercase ? 'active' : ''}`} title="IN HOA" style={{ fontSize: '13px', fontWeight: '700', width: 'auto', padding: '0 10px' }}>AA</button>
                    <div style={{ width: '1px', height: '24px', backgroundColor: '#e5e7eb', margin: '0 4px' }}></div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '0 8px', position: 'relative' }}>
                      <Palette size={18} color="#6b7280" />
                      <input type="color" value={titleColor} onChange={(e) => setTitleColor(e.target.value)} style={{ width: '24px', height: '24px', padding: 0, border: 'none', background: 'transparent', cursor: 'pointer' }} />
                    </label>
                  </div>
                  <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                    placeholder="Nhập tiêu đề ở đây..."
                    style={{ color: titleColor, fontWeight: titleStyle.bold ? 'bold' : 'normal', fontStyle: titleStyle.italic ? 'italic' : 'normal', textTransform: titleStyle.uppercase ? 'uppercase' : 'none' }}
                    className="admin-editor-input" />
                </div>
              </div>

              {/* Rich Text Content Editor */}
              <div>
                <label className="admin-label">Nội dung bài viết</label>
                <RichTextEditor value={content} onChange={setContent} />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="admin-card">
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', marginBottom: '24px' }}>Cài đặt bài đăng</h3>

              <div style={{ marginBottom: '24px' }}>
                <label className="admin-label">Chuyên mục</label>
                <select className="admin-input" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="Tin tức nội bộ">Tin tức nội bộ</option>
                  <option value="Tuyển sinh">Tuyển sinh</option>
                  <option value="Sự kiện - Hoạt động">Sự kiện - Hoạt động</option>
                  <option value="Học thuật">Học thuật</option>
                  <option value="Admissions">Admissions</option>
                  <option value="Academics">Academics</option>
                  <option value="Events">Events</option>
                </select>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label className="admin-label">Ảnh đại diện (Thumbnail)</label>
                <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                  <input type="text" placeholder="https://example.com/image.jpg"
                    className="admin-input" style={{ flex: 1, marginBottom: 0 }}
                    value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />
                  <label className="admin-btn-secondary" style={{ cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}>
                    <ImageIcon size={16} /> Tải lên
                    <input type="file" accept="image/*" style={{ display: 'none' }}
                      onChange={(e) => { const f = e.target.files[0]; if (f) { const r = new FileReader(); r.onloadend = () => setThumbnail(r.result); r.readAsDataURL(f); } }} />
                  </label>
                </div>
                <div style={{ border: '2px dashed #d1d5db', borderRadius: '12px', padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '120px', background: '#fcfcfd', color: '#6b7280' }}>
                  {thumbnail ? (
                    <img src={thumbnail} alt="Preview" style={{ maxHeight: '120px', borderRadius: '8px', objectFit: 'cover' }} onError={(e) => { e.target.style.display = 'none'; }} />
                  ) : (
                    <>
                      <ImageIcon size={28} style={{ marginBottom: '8px', opacity: 0.4 }} />
                      <span style={{ fontSize: '12px', opacity: 0.6 }}>Preview ảnh đại diện</span>
                    </>
                  )}
                </div>
              </div>

              <hr style={{ margin: '24px 0', border: 'none', borderTop: '1px solid #f3f4f6' }} />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button onClick={() => handleSavePost('Published')} className="admin-btn-primary">
                  <Save size={18} /> {editingId ? 'Cập nhật bài viết' : 'Đăng bài ngay'}
                </button>
                <button onClick={() => handleSavePost('Draft')} className="admin-btn-secondary">Lưu nháp</button>
              </div>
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
          <h2 className="text-2xl font-bold text-gray-900">Quản lý Tin tức &amp; Sự kiện</h2>
          <p className="text-gray-500 mt-1 font-vlg-grotesk text-sm">Quản lý, đăng bài viết và thông báo mới nhất.</p>
        </div>
        <button onClick={handleOpenCreate} className="flex items-center gap-2 bg-vgs-red text-white px-4 py-2 rounded-lg font-medium hover:bg-vgs-dark-red transition-colors">
          <Plus size={18} /> Đăng bài viết
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-600">
              <th className="p-4 w-12 text-center">ID</th>
              <th className="p-4">Tiêu đề bài viết</th>
              <th className="p-4">Chuyên mục</th>
              <th className="p-4">Ngày đăng</th>
              <th className="p-4">Trạng thái</th>
              <th className="p-4 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 font-vlg-grotesk text-sm">
            {newsList.map(item => (
              <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                <td className="p-4 text-center text-gray-500">#{item.id}</td>
                <td className="p-4 font-medium" style={{ color: item.titleColor || '#111827', fontWeight: item.titleStyle?.bold ? 'bold' : 'normal', fontStyle: item.titleStyle?.italic ? 'italic' : 'normal', textTransform: item.titleStyle?.uppercase ? 'uppercase' : 'none', maxWidth: '320px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</td>
                <td className="p-4 text-gray-500"><span className="bg-gray-100 text-gray-600 px-2.5 py-1 rounded-md text-xs font-semibold">{item.category}</span></td>
                <td className="p-4 text-gray-500">{item.date}</td>
                <td className="p-4">
                  {item.status === 'Published'
                    ? <span className="bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-md text-xs font-bold border border-emerald-100">Đã xuất bản</span>
                    : <span className="bg-amber-50 text-amber-600 px-2.5 py-1 rounded-md text-xs font-bold border border-amber-100">Bản nháp</span>}
                </td>
                <td className="p-4">
                  <div className="flex items-center justify-end gap-1">
                    <button className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors" title="Xem trước"><Eye size={16} /></button>
                    <button onClick={() => handleOpenEdit(item)} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Chỉnh sửa"><Edit size={16} /></button>
                    <button onClick={() => handleDeletePost(item.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Xóa"><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {newsList.length === 0 && (
              <tr><td colSpan={6} className="p-8 text-center text-gray-500">Chưa có bài viết nào.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
