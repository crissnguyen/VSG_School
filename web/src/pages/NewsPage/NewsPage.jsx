import React, { useState, useEffect } from "react";
import HeaderBlock from "../../components/HeaderBlock";
import FooterBlock from "../../components/FooterBlock";
import { newsApi } from '../../services/api';
import NewsContent from "./NewsContent";

// Same default data as AdminNewsManagement — single source of truth
const DEFAULT_NEWS = [
  { id: 1, title: 'CÔNG BỐ HỌC BỔNG TINH HOA ELITE PROGRAM 2026', category: 'Admissions', date: '18/06/2026', status: 'Published', thumbnail: 'https://vgs.edu.vn/api/media/file/VGS.KV.Ho%CC%A3cBo%CC%82%CC%89ng.Option1-4.png?2026-06-01T13%3A05%3A46.899Z', titleColor: '#000', titleStyle: { bold: true, uppercase: true }, content: '' },
  { id: 2, title: 'VGS MỞ RỘNG KẾT NỐI TOÀN CẦU CÙNG KLOOK: MANG NGÀNH DU LỊCH SỐ VÀ AI ĐẾN GẦN HƠN VỚI SINH VIÊN', category: 'Academics', date: '17/06/2026', status: 'Published', thumbnail: 'https://vgs.edu.vn/api/media/file/Screenshot%202026-06-17%20at%2021.17.19.png?2026-06-17T14%3A17%3A40.069Z', titleColor: '#000', titleStyle: { bold: true, uppercase: true }, content: '' },
  { id: 3, title: 'Tổng Lãnh sự quán Việt Nam tại Thượng Hải và đoàn giảng viên, sinh viên Trường Đại học Văn Lang thăm Đại học Giao thông Thượng Hải', category: 'Events', date: '16/06/2026', status: 'Published', thumbnail: 'https://vgs.edu.vn/api/media/file/20260611100700-DSC03152_5035603079-4695355422%20(1).jpg?2026-06-18T09%3A01%3A11.042Z', titleColor: '#000', titleStyle: { bold: false, uppercase: false }, content: '' },
];

const NewsPage = ({ onNavigateHome }) => {
  const [newsList, setNewsList] = useState([]);
  const [selectedNews, setSelectedNews] = useState(null);

  // Fetch from backend (API first, fallback to localStorage in api.js)
  useEffect(() => {
    newsApi.getAll().then(data => setNewsList(data)).catch(console.error);
  }, []);

  // Filter only published news, sort by newest (highest id)
  const publishedNews = [...newsList]
    .filter(n => n.status !== 'Draft')
    .sort((a, b) => b.id - a.id);

  const displayNews = publishedNews.length > 0 ? publishedNews : DEFAULT_NEWS;

  return (
    <div className="vgs-page">
      <HeaderBlock onNavigateHome={onNavigateHome} isSolid={true} />



      <main className="mt-14 lg:mt-15 bg-vgs-off-white min-h-screen">
        {selectedNews ? (
          <article className="py-4 lg:py-8 xl:py-14 bg-vgs-off-white">
            {/* Back button */}
            <div className="container mx-auto max-w-4xl px-3 mb-4">
              <button
                onClick={() => { setSelectedNews(null); window.scrollTo(0, 0); }}
                className="flex items-center gap-1.5 text-sm font-vlg-grotesk font-medium text-gray-500 hover:text-vgs-darker-red transition-colors group"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:-translate-x-0.5">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Tin tức
              </button>
            </div>

            {/* Post Header */}
            <div className="post-header">
              <div className="container mx-auto max-w-4xl flex flex-col gap-4 items-center text-center px-3">
                <div className="post-meta">
                  <time className="text-[10px] lg:text-xs leading-4 font-vlg-grotesk font-medium text-vgs-text-dark">
                    {selectedNews.date}
                  </time>
                  <div className="flex flex-wrap justify-center gap-2 mt-3">
                    <span className="px-3 py-1 bg-vgs-bg-gray rounded-full text-[10px] leading-4 font-vlg-grotesk font-medium text-vgs-text-dark">
                      {selectedNews.category || 'Tin Tức'}
                    </span>
                  </div>
                </div>

                <h1 
                  className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-vgs-darker-red mb-4"
                  style={{
                    color: selectedNews.titleColor || '#690013', // default vgs-darker-red
                    fontWeight: selectedNews.titleStyle?.bold ? '700' : '600',
                    fontStyle: selectedNews.titleStyle?.italic ? 'italic' : 'normal',
                    textTransform: selectedNews.titleStyle?.uppercase ? 'uppercase' : 'none'
                  }}
                >
                  {selectedNews.title}
                </h1>
                
                {/* We don't have an excerpt field, so we omit the summary paragraph or use a default one */}
              </div>

              {/* Hero Image */}
              <div className="max-w-[960px] mx-auto px-4 mb-4">
                <div className="relative border shadow-sm rounded-sm overflow-hidden aspect-video">
                  {selectedNews.thumbnail ? (
                    <img
                      src={selectedNews.thumbnail}
                      alt={selectedNews.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">
                      Không có ảnh đại diện
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Divider Logo */}
            <div className="flex mx-auto justify-center py-8 w-20">
              <img
                src="/logo-bg.svg"
                alt=""
                className="object-contain w-full"
                draggable="false"
              />
            </div>

            {/* Main Body */}
            <div className="container mx-auto max-w-[1340px] px-4 flex flex-col lg:flex-row gap-5 lg:gap-8 xl:gap-10">
              {/* Mobile Share (Hidden on Desktop) */}
              <div className="order-1 lg:hidden">
                <ShareWidget />
              </div>

              {/* Main Content Payload */}
              <div className="flex-1 min-w-0 order-2">
                {selectedNews.content ? (
                  <div className="relative">
                    <style>{`
                      .news-content-wrapper b, .news-content-wrapper strong { color: inherit !important; }
                    `}</style>
                    <div 
                      className="prose prose-lg max-w-none news-content-wrapper"
                      style={{ lineHeight: '1.75', color: '#111827' }}
                      dangerouslySetInnerHTML={{ __html: selectedNews.content }}
                    />
                  </div>
                ) : (
                  <NewsContent />
                )}

                <div className="mt-10 pt-6 border-t border-gray-200">
                  <p className="text-[10px] leading-4 font-vlg-grotesk font-medium text-gray-400 uppercase tracking-widest mb-3">
                    Thẻ bài viết
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-sm font-vlg-grotesk text-vgs-text-dark underline underline-offset-2">
                      {selectedNews.category || 'Tin Tức'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Sidebar (Desktop Share & Related News) */}
              <div className="w-full lg:max-w-xs lg:w-1/4 lg:sticky lg:top-20 py-6 z-10 order-3 flex flex-col gap-8 self-start">
                <div className="hidden lg:block">
                  <ShareWidget />
                </div>

                <aside className="w-full shrink-0">
                  <div className="border-t border-gray-200 pt-4">
                    <strong className="text-base font-vlg-grotesk font-medium text-gray-400 uppercase tracking-widest">
                      BÀI ĐỌC THÊM
                    </strong>
                    <div className="flex flex-col gap-6 mt-3">
                      {/* Related News Card */}
                      {displayNews.filter(n => n.id !== selectedNews.id).slice(0, 2).map((relatedNews) => (
                        <a 
                          key={relatedNews.id} 
                          className="group block" 
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedNews(relatedNews);
                            window.scrollTo(0, 0);
                          }}
                        >
                          <div className="relative rounded-sm overflow-hidden mb-3 aspect-[16/10]">
                            {relatedNews.thumbnail ? (
                              <img
                                src={relatedNews.thumbnail}
                                alt=""
                                className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs">Không có ảnh</div>
                            )}
                          </div>
                          <h6 className="text-black group-hover:text-vgs-darker-red font-medium transition-colors mb-2 line-clamp-2 text-sm">
                            {relatedNews.title}
                          </h6>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="px-2.5 py-0.5 bg-gray-100 rounded-full text-[10px] leading-4 font-vlg-grotesk font-medium text-gray-500">
                              {relatedNews.category || 'Tin Tức'}
                            </span>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </article>
        ) : (
          <>
            {/* Header Section */}
            <section className="bg-vgs-darker-red text-white py-16 lg:py-24 text-center">
              <div className="container mx-auto px-4">
                <h1 className="text-4xl md:text-5xl font-bold font-vlg-sans mb-4">
                  Tin Tức & Sự Kiện
                </h1>
                <p className="text-lg opacity-80 font-vlg-grotesk max-w-2xl mx-auto">
                  Cập nhật những thông tin mới nhất về tuyển sinh, học thuật và các hoạt động phong trào tại Van Lang Global School.
                </p>
              </div>
            </section>

            {/* News Grid Section */}
            <section className="py-12 lg:py-20">
              <div className="container mx-auto max-w-7xl px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {displayNews.map((news) => (
                    <a
                      key={news.id}
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedNews(news);
                        window.scrollTo(0, 0);
                      }}
                      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 group flex flex-col h-full"
                    >
                      <div className="relative aspect-video overflow-hidden bg-gray-100 flex-shrink-0">
                        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                          <span className="text-white font-medium px-4 py-2 border-2 border-white rounded-full">Đọc tiếp</span>
                        </div>
                        {news.thumbnail ? (
                          <img
                            src={news.thumbnail}
                            alt={news.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400 font-medium">
                            Không có ảnh
                          </div>
                        )}
                      </div>
                      
                      <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="bg-vgs-red/10 text-vgs-red px-3 py-1 rounded-full text-xs font-bold font-vlg-grotesk uppercase tracking-wider">
                            {news.category || 'Tin Tức'}
                          </span>
                          <span className="text-gray-500 text-sm font-vlg-grotesk">
                            {news.date}
                          </span>
                        </div>
                        
                        <h3 
                          className="text-xl leading-snug mb-4 group-hover:text-vgs-red transition-colors line-clamp-3"
                          style={{
                            color: news.titleColor || '#111827',
                            fontWeight: news.titleStyle?.bold ? '700' : '500',
                            fontStyle: news.titleStyle?.italic ? 'italic' : 'normal',
                            textTransform: news.titleStyle?.uppercase ? 'uppercase' : 'none'
                          }}
                        >
                          {news.title}
                        </h3>
                        
                        <div className="mt-auto">
                          <div className="w-12 h-1 bg-gray-200 group-hover:bg-vgs-red transition-colors duration-300"></div>
                        </div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      <FooterBlock />
    </div>
  );
};

// Share Widget Component
const ShareWidget = () => (
  <aside className="w-full shrink-0 flex flex-col gap-5 items-center lg:items-start">
    <div className="flex flex-col gap-2 items-start">
      <p className="text-base w-full text-center lg:text-left font-vlg-grotesk font-medium text-vgs-text-dark uppercase tracking-[-0.18px]">
        CHIA SẺ BÀI VIẾT
      </p>
      <div className="flex items-center gap-1">
        <button className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
          <svg
            className="w-4 h-4 text-gray-600"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </button>
        <button className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
          <svg
            className="w-4 h-4 text-gray-600"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </button>
        <button className="flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors">
          <svg
            className="w-4 h-4 text-gray-600"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
          </svg>
        </button>
      </div>
    </div>
  </aside>
);

export default NewsPage;
