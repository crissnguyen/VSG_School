import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Image as ImageIcon, 
  FileText, 
  BookOpen, 
  Users, 
  Settings,
  LogOut,
  Menu,
  X
} from 'lucide-react';
import AdminDashboard from './AdminDashboard';
import AdminUIManagement from './AdminUIManagement';
import AdminNewsManagement from './AdminNewsManagement';
import AdminCourses from './AdminCourses';
import AdminCandidates from './AdminCandidates';
import './admin.css';

export default function AdminLayout({ onNavigateHome }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'ui', label: 'Quản lý Giao diện', icon: ImageIcon },
    { id: 'news', label: 'Quản lý Tin tức', icon: FileText },
    { id: 'courses', label: 'Khóa học & C.Trình', icon: BookOpen },
    { id: 'candidates', label: 'Quản lý Thí sinh', icon: Users },
    { id: 'settings', label: 'Cài đặt hệ thống', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <AdminDashboard />;
      case 'ui': return <AdminUIManagement />;
      case 'news': return <AdminNewsManagement />;
      case 'courses': return <AdminCourses />;
      case 'candidates': return <AdminCandidates />;
      case 'settings': return <div className="p-8 text-center text-gray-500">Chức năng cài đặt đang được phát triển...</div>;
      default: return <AdminDashboard />;
    }
  };

  return (
    <div className="admin-wrapper">
      
      {/* Sidebar - Desktop */}
      <aside className="admin-sidebar-desktop">
        <div className="p-6 flex items-center justify-center border-b border-gray-800" style={{borderBottom: '1px solid #1f2937', height: '88px'}}>
          <a onClick={(e) => { e.preventDefault(); onNavigateHome(); }} href="#" style={{cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none'}}>
            <div style={{
              width: '40px', height: '40px', background: 'linear-gradient(135deg, #e5002a 0%, #800018 100%)',
              borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(229, 0, 42, 0.25)', color: 'white', fontWeight: '900', fontSize: '16px', letterSpacing: '0.5px'
            }}>
              VGS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <span style={{color: 'white', fontWeight: '700', fontSize: '15px', letterSpacing: '0.5px', lineHeight: '1.2', fontFamily: 'Inter, sans-serif'}}>GLOBAL SCHOOL</span>
              <span style={{color: '#ef4444', fontWeight: '600', fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif'}}>Admin Portal</span>
            </div>
          </a>
        </div>
        
        <nav className="flex-1 py-6 flex flex-col gap-2 px-4 overflow-y-auto" style={{overflowY: 'auto', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '8px'}}>
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px', 
                  transition: 'all 0.2s', fontSize: '14px', fontWeight: '500', border: 'none', cursor: 'pointer',
                  backgroundColor: isActive ? '#e5002a' : 'transparent',
                  color: isActive ? 'white' : '#9ca3af'
                }}
                onMouseOver={(e) => { if (!isActive) { e.currentTarget.style.color = 'white'; e.currentTarget.style.backgroundColor = '#1f2937'; } }}
                onMouseOut={(e) => { if (!isActive) { e.currentTarget.style.color = '#9ca3af'; e.currentTarget.style.backgroundColor = 'transparent'; } }}
              >
                <Icon size={20} color={isActive ? 'white' : 'currentColor'} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-800" style={{padding: '16px', borderTop: '1px solid #1f2937'}}>
          <button 
            onClick={onNavigateHome}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', width: '100%',
              color: '#9ca3af', backgroundColor: 'transparent', borderRadius: '12px', transition: 'colors 0.2s', fontSize: '14px', fontWeight: '500', border: 'none', cursor: 'pointer'
            }}
            onMouseOver={(e) => { e.currentTarget.style.color = 'white'; e.currentTarget.style.backgroundColor = '#1f2937'; }}
            onMouseOut={(e) => { e.currentTarget.style.color = '#9ca3af'; e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            <LogOut size={20} />
            Về trang chủ
          </button>
        </div>
      </aside>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div style={{position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 40}} onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Sidebar - Mobile */}
      <aside style={{
        position: 'fixed', top: 0, bottom: 0, left: 0, width: '256px', backgroundColor: '#111827', color: 'white', zIndex: 50,
        transform: isMobileMenuOpen ? 'translateX(0)' : 'translateX(-100%)', transition: 'transform 0.3s'
      }}>
        <div style={{padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #1f2937', height: '88px'}}>
          <a onClick={(e) => { e.preventDefault(); onNavigateHome(); }} href="#" style={{cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none'}}>
            <div style={{
              width: '32px', height: '32px', background: 'linear-gradient(135deg, #e5002a 0%, #800018 100%)',
              borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(229, 0, 42, 0.25)', color: 'white', fontWeight: '900', fontSize: '14px'
            }}>
              VGS
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <span style={{color: 'white', fontWeight: '700', fontSize: '13px', letterSpacing: '0.5px', lineHeight: '1.2'}}>GLOBAL SCHOOL</span>
              <span style={{color: '#ef4444', fontWeight: '600', fontSize: '10px', letterSpacing: '1px', textTransform: 'uppercase'}}>Admin Portal</span>
            </div>
          </a>
          <button onClick={() => setIsMobileMenuOpen(false)} style={{background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer'}}>
            <X size={24} />
          </button>
        </div>
        <nav style={{padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'auto'}}>
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsMobileMenuOpen(false);
                }}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', borderRadius: '12px',
                  backgroundColor: isActive ? '#e5002a' : 'transparent', color: isActive ? 'white' : '#9ca3af',
                  border: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: '500'
                }}
              >
                <Icon size={20} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main-content">
        {/* Header */}
        <header className="admin-header">
          <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
            <button 
              style={{padding: '8px', border: 'none', background: 'none', cursor: 'pointer'}}
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} color="#6b7280" />
            </button>
            <h2 style={{fontSize: '18px', fontWeight: 'bold', color: '#1f2937', margin: 0}}>
              {menuItems.find(m => m.id === activeTab)?.label}
            </h2>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
            <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-end'}}>
              <span style={{fontSize: '14px', fontWeight: 'bold', color: '#111827'}}>Administrator</span>
              <span style={{fontSize: '12px', color: '#6b7280'}}>admin@vgs.edu.vn</span>
            </div>
            <div style={{width: '40px', height: '40px', backgroundColor: '#800018', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold', fontSize: '14px'}}>
              AD
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="admin-content-area">
          {renderContent()}
        </div>
      </main>

    </div>
  );
}
