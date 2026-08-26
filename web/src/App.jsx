import React, { useState, useEffect } from 'react';
import VGSCover from './VGSCover';
import NewsPage from './pages/NewsPage/NewsPage';
import AdminLayout from './pages/AdminPage/AdminLayout';
import { LanguageProvider } from './contexts/LanguageContext';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [newsKey, setNewsKey] = useState(0); // increment to force NewsPage remount

  useEffect(() => {
    const path = window.location.pathname;
    if (path.startsWith('/admin')) {
      setCurrentPage('admin');
    } else if (path.startsWith('/news')) {
      setCurrentPage('news');
    }
  }, []);

  return (
    <LanguageProvider>
      {currentPage === 'home' && (
        <div className="relative">
          <VGSCover 
            onNavigateNews={() => {
              window.history.pushState({}, '', '/news');
              setNewsKey(k => k + 1); // force fresh read from localStorage
              setCurrentPage('news');
            }} 
            onNavigateAdmin={() => {
              window.history.pushState({}, '', '/admin');
              setCurrentPage('admin');
            }}
          />
        </div>
      )}
      
      {currentPage === 'news' && (
        <NewsPage key={newsKey} onNavigateHome={() => {
          window.history.pushState({}, '', '/');
          setCurrentPage('home');
        }} />
      )}

      {currentPage === 'admin' && (
        <AdminLayout onNavigateHome={() => {
          window.history.pushState({}, '', '/');
          setCurrentPage('home');
        }} />
      )}
    </LanguageProvider>
  );
}

export default App;
