import React, { useState, useEffect, useMemo, useCallback } from "react";
import HeaderBlock from "../../components/HeaderBlock";
import FooterBlock from "../../components/FooterBlock";
import { newsApi } from '../../services/api';
import NewsContent from "./NewsContent";
import { useLanguage } from '../../contexts/LanguageContext';

const NewsPage = ({ onNavigateHome }) => {
  const { t } = useLanguage();
  const [newsList, setNewsList] = useState([]);
  const [selectedNews, setSelectedNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);

    newsApi.getAll()
      .then(data => setNewsList(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  // Memoize derived data to avoid re-computing on every render
  const publishedNews = useMemo(() =>
    [...newsList]
      .filter(n => n.status !== 'Draft')
      .sort((a, b) => b.id - a.id),
    [newsList]
  );
  const featuredNews = publishedNews[0] || null;
  const sideNews = publishedNews.slice(1, 5);
  const relatedNews = useMemo(() =>
    publishedNews.filter((n) => n.id !== selectedNews?.id),
    [publishedNews, selectedNews]
  );

  const handleSelectNews = useCallback((news) => {
    setSelectedNews(news);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBack = useCallback(() => {
    setSelectedNews(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="vgs-page">
      <HeaderBlock onNavigateHome={onNavigateHome} isSolid={true} />



      <main className="mt-14 lg:mt-15 bg-vgs-off-white min-h-screen">
        {selectedNews ? (
          <article className="py-4 lg:py-8 xl:py-14 bg-vgs-off-white">
            {/* Back button */}
            <div className="container mx-auto max-w-4xl px-3 mb-4">
              <button
                onClick={handleBack}
                className="flex items-center gap-1.5 text-sm font-vlg-grotesk font-medium text-gray-500 hover:text-vgs-darker-red transition-colors group"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:-translate-x-0.5">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                {t('news.categoryNews')}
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
                      {selectedNews.category || t('news.categoryNews')}
                    </span>
                  </div>
                </div>

                <h1 
                  className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug text-vgs-darker-red mb-2 max-w-3xl"
                  style={{
                    color: selectedNews.titleColor || '#690013',
                    fontWeight: selectedNews.titleStyle?.bold ? '700' : '600',
                    fontStyle: selectedNews.titleStyle?.italic ? 'italic' : 'normal',
                    textTransform: selectedNews.titleStyle?.uppercase ? 'uppercase' : 'none'
                  }}
                >
                  {selectedNews.title}
                </h1>
              </div>

              {/* Hero Image */}
              <div className="w-full mx-auto px-4 mt-6 mb-6" style={{ maxWidth: "800px" }}>
                <div className="relative border border-gray-100 shadow-md rounded-2xl overflow-hidden aspect-[16/9.5]">
                    {selectedNews.thumbnail ? (
                      <img
                        src={selectedNews.thumbnail}
                        alt={selectedNews.title}
                        className="w-full h-full object-cover object-center opacity-0 transition-opacity duration-500"
                        onLoad={(e) => e.target.classList.remove('opacity-0')}
                        fetchpriority="high"
                        decoding="async"
                      />
                    ) : (
                    <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                      {t('news.noImage')}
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
                      .news-content-wrapper img {
                        max-width: 100% !important;
                        height: auto !important;
                        border-radius: 12px !important;
                        margin: 2rem auto !important;
                        display: block !important;
                        box-shadow: 0 4px 20px rgba(0,0,0,0.06) !important;
                      }
                      .news-content-wrapper p {
                        margin-bottom: 1.25rem !important;
                        font-size: 1.1rem !important;
                        line-height: 1.8 !important;
                      }
                      .news-content-wrapper h2, .news-content-wrapper h3 {
                        margin-top: 2rem !important;
                        margin-bottom: 1rem !important;
                        font-weight: 700 !important;
                        color: #161616 !important;
                      }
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
                    {t('news.tags')}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-sm font-vlg-grotesk text-vgs-text-dark underline underline-offset-2">
                      {selectedNews.category || t('news.categoryNews')}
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
                      {t('news.readMore')}
                    </strong>
                    <div className="flex flex-col gap-6 mt-3">
                      {relatedNews.slice(0, 2).map((relatedItem) => (
                        <a 
                          key={relatedItem.id} 
                          className="group block" 
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            setSelectedNews(relatedItem);
                            window.scrollTo(0, 0);
                          }}
                        >
                          <div className="relative rounded-sm overflow-hidden mb-3 aspect-[16/10]">
                            {relatedItem.thumbnail ? (
                              <img
                                src={relatedItem.thumbnail}
                                alt=""
                                className="object-cover w-full h-full transition-all duration-500 group-hover:scale-105 opacity-0"
                                onLoad={(e) => e.target.classList.remove('opacity-0')}
                                decoding="async"
                              />
                            ) : (
                              <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs">{t('news.noImage')}</div>
                            )}
                          </div>
                          <h6 className="text-black group-hover:text-vgs-darker-red font-medium transition-colors mb-2 line-clamp-2 text-sm">
                            {relatedItem.title}
                          </h6>
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="px-2.5 py-0.5 bg-gray-100 rounded-full text-[10px] leading-4 font-vlg-grotesk font-medium text-gray-500">
                              {relatedItem.category || t('news.categoryNews')}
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
        ) : loading ? (
          /* Skeleton Loading */
          <section className="py-8 lg:py-12">
            <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
              <div className="h-8 bg-gray-200 rounded-lg w-64 mb-6 animate-pulse" />
              <div style={{ display: "flex", gap: "32px", alignItems: "flex-start" }}>
                {/* Featured skeleton */}
                <div style={{ flex: "0 0 56%" }}>
                  <div style={{ width: "100%", aspectRatio: "16/9", borderRadius: "16px", background: "#e5e7eb" }} className="animate-pulse" />
                  <div className="mt-3 space-y-2">
                    <div className="h-3 bg-gray-200 rounded w-24 animate-pulse" />
                    <div className="h-5 bg-gray-200 rounded w-full animate-pulse" />
                    <div className="h-5 bg-gray-200 rounded w-4/5 animate-pulse" />
                  </div>
                </div>
                {/* Side skeleton */}
                <div style={{ flex: "0 0 44%", display: "flex", flexDirection: "column", gap: "14px" }}>
                  {[1,2,3,4].map(i => (
                    <div key={i} style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                      <div style={{ width: "120px", aspectRatio: "4/3", borderRadius: "10px", background: "#e5e7eb", flexShrink: 0 }} className="animate-pulse" />
                      <div style={{ flex: 1 }} className="space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-20 animate-pulse" />
                        <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />
                        <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        ) : (
            <section className="py-8 lg:py-12">
              <div className="container mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between gap-6 mb-6 pb-4 border-b border-gray-100">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-vlg-sans font-extrabold tracking-tight text-[#111827]">
                    {t('news.title')}
                  </h1>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                    className="hidden md:block text-right text-[1.2rem] lg:text-[1.5rem] leading-[1.05] font-vlg-sans font-bold tracking-[-0.03em] text-[#161616] hover:text-vgs-red transition-colors max-w-[360px]"
                  >
                    {t('news.viewAll')}
                  </button>
                </div>

                {featuredNews ? (
                  <div style={{ display: "flex", gap: "32px", alignItems: "flex-start" }}>
                    <a
                      href="#"
                      onClick={(e) => {
                        e.preventDefault();
                        handleSelectNews(featuredNews);
                      }}
                      style={{ flex: "0 0 56%", minWidth: 0, display: "block", textDecoration: "none" }}
                      className="group"
                    >
                      <div style={{ width: "100%", aspectRatio: "16/9", overflow: "hidden", borderRadius: "16px", background: "#f3f4f6" }}>
                        {featuredNews.thumbnail ? (
                          <img
                            src={featuredNews.thumbnail}
                            alt={featuredNews.title}
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.6s ease, opacity 0.5s ease" }}
                            className="group-hover:scale-[1.04] opacity-0"
                            onLoad={(e) => e.target.classList.remove('opacity-0')}
                            fetchpriority="high"
                            decoding="async"
                          />
                        ) : (
                          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", fontSize: "13px" }}>
                            {t('news.noImage')}
                          </div>
                        )}
                      </div>

                      <div style={{ padding: "12px 4px 4px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                          <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#e31d33" }}>
                            {featuredNews.category || t('news.categoryNews')}
                          </span>
                          <span style={{ color: "#d1d5db" }}>•</span>
                          <time style={{ fontSize: "11px", color: "#6b7280", fontWeight: 500 }}>{featuredNews.date}</time>
                        </div>
                        <h2
                          style={{
                            fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                            fontWeight: featuredNews.titleStyle?.bold ? '700' : '700',
                            lineHeight: 1.35,
                            letterSpacing: "-0.02em",
                            color: featuredNews.titleColor || '#111827',
                            fontStyle: featuredNews.titleStyle?.italic ? 'italic' : 'normal',
                            textTransform: featuredNews.titleStyle?.uppercase ? 'uppercase' : 'none',
                            margin: 0,
                            transition: "color 0.25s"
                          }}
                          className="group-hover:text-vgs-red"
                        >
                          {featuredNews.title}
                        </h2>
                      </div>
                    </a>

                    <div style={{ flex: "0 0 44%", minWidth: 0, display: "flex", flexDirection: "column" }}>
                      {sideNews.map((news, index) => (
                        <div
                          key={news.id}
                          style={{ borderTop: index === 0 ? "none" : "1px solid #f3f4f6", padding: index === 0 ? "0 0 24px" : "24px 0" }}
                        >
                          <a
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleSelectNews(news);
                            }}
                            style={{ display: "flex", gap: "20px", alignItems: "center", textDecoration: "none" }}
                            className="group"
                          >
                            <div style={{ width: "160px", aspectRatio: "4/3", borderRadius: "10px", overflow: "hidden", background: "#f3f4f6", flexShrink: 0 }}>
                              {news.thumbnail ? (
                                <img
                                  src={news.thumbnail}
                                  alt={news.title}
                                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s ease, opacity 0.5s ease" }}
                                  className="group-hover:scale-105 opacity-0"
                                  onLoad={(e) => e.target.classList.remove('opacity-0')}
                                  decoding="async"
                                />
                              ) : (
                                <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", fontSize: "11px" }}>
                                  {t('news.noImage')}
                                </div>
                              )}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px", flexWrap: "wrap" }}>
                                <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#e31d33" }}>
                                  {news.category || t('news.categoryAdmissions')}
                                </span>
                                <span style={{ color: "#d1d5db", fontSize: "11px" }}>•</span>
                                <time style={{ fontSize: "11px", color: "#9ca3af", fontWeight: 500 }}>{news.date}</time>
                              </div>
                              <h3
                                style={{
                                  fontSize: "15px",
                                  fontWeight: 700,
                                  lineHeight: 1.5,
                                  color: news.titleColor || '#111827',
                                  fontStyle: news.titleStyle?.italic ? 'italic' : 'normal',
                                  textTransform: news.titleStyle?.uppercase ? 'uppercase' : 'none',
                                  margin: 0,
                                  display: "-webkit-box",
                                  WebkitLineClamp: 2,
                                  WebkitBoxOrient: "vertical",
                                  overflow: "hidden",
                                  transition: "color 0.25s"
                                }}
                                className="group-hover:text-vgs-red"
                              >
                                {news.title}
                              </h3>
                            </div>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-gray-300 bg-white/70 px-6 py-16 text-center text-gray-500">
                    {t('news.noNews')}
                  </div>
                )}

                {publishedNews.length > 4 ? (
                  <div className="mt-10 lg:hidden">
                    <button
                      type="button"
                      onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' })}
                      className="text-left text-xl leading-tight font-vlg-sans font-bold tracking-[-0.03em] text-[#161616] hover:text-vgs-red transition-colors"
                    >
                      {t('news.viewAll')}
                    </button>
                  </div>
                ) : null}
              </div>
            </section>
        )}
      </main>

      <FooterBlock />
    </div>
  );
};

// Share Widget Component
const ShareWidget = () => {
  const { t } = useLanguage();
  return (
    <aside className="w-full shrink-0 flex flex-col gap-5 items-center lg:items-start">
    <div className="flex flex-col gap-2 items-start">
      <p className="text-base w-full text-center lg:text-left font-vlg-grotesk font-medium text-vgs-text-dark uppercase tracking-[-0.18px]">
        {t('news.share')}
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
};

export default NewsPage;
