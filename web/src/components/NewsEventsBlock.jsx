import React, { useEffect, useState } from "react";
import { newsApi } from "../services/api";
import { useLanguage } from '../contexts/LanguageContext';

const NewsEventsBlock = ({ onNavigateNews }) => {
  const { lang } = useLanguage();
  const [newsList, setNewsList] = useState([]);

  useEffect(() => {
    newsApi.getAll().then((data) => setNewsList(data)).catch(console.error);
  }, []);

  const publishedNews = [...newsList]
    .filter((n) => n.status !== "Draft")
    .sort((a, b) => b.id - a.id)
    .slice(0, 5);

  const featuredNews = publishedNews[0] || null;
  const sideNews = publishedNews.slice(1, 5);

  const handleOpenNews = (e) => {
    e.preventDefault();
    if (onNavigateNews) onNavigateNews();
  };

  return (
    <section
      className="bg-white"
      id="section-news-events"
      aria-label="Tin tức và Sự kiện nổi bật"
      style={{ paddingTop: "60px", paddingBottom: "80px" }}
    >
      <div style={{ maxWidth: "1536px", margin: "0 auto", padding: "0 24px" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid #f0f0f0" }}>
          <div>
            <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#e31d33", display: "block", marginBottom: "4px" }}>
              {lang === 'VI' ? 'Tin tức & Sự kiện' : 'News & Events'}
            </span>
            <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.25rem)", fontWeight: 800, color: "#111827", lineHeight: 1.2, margin: 0 }}>
              {lang === 'VI' ? 'Tin tức & Sự kiện nổi bật' : 'Featured News & Events'}
            </h2>
          </div>
          <a
            href="#"
            onClick={handleOpenNews}
            aria-label="Xem toàn bộ Tin tức & Sự kiện"
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", fontSize: "13px", fontWeight: 700, color: "#111827", textDecoration: "none", whiteSpace: "nowrap", flexShrink: 0 }}
            onMouseEnter={e => e.currentTarget.style.color = "#e31d33"}
            onMouseLeave={e => e.currentTarget.style.color = "#111827"}
          >
            <span>{lang === 'VI' ? 'Xem toàn bộ' : 'View All'}</span>
            <span style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "30px", height: "30px", borderRadius: "8px", background: "#e31d33", color: "white", flexShrink: 0 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        </div>

        {/* Main Grid */}
        {featuredNews ? (
          <div style={{ display: "flex", gap: "32px", alignItems: "flex-start" }}>

            {/* Left: Featured (60%) */}
            <div style={{ flex: "0 0 58%", minWidth: 0 }}>
              <a
                href="#"
                onClick={handleOpenNews}
                style={{ display: "block", textDecoration: "none" }}
              >
                {/* Featured Image */}
                <div style={{ width: "100%", aspectRatio: "16/9", overflow: "hidden", borderRadius: "16px", background: "#f3f4f6", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                  {featuredNews.thumbnail ? (
                    <img
                      src={featuredNews.thumbnail}
                      alt={featuredNews.title}
                      loading="lazy"
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.5s ease" }}
                      onMouseEnter={e => e.currentTarget.style.transform = "scale(1.04)"}
                      onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                    />
                  ) : (
                    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", fontSize: "13px" }}>
                      {lang === 'VI' ? 'Không có ảnh đại diện' : 'No thumbnail available'}
                    </div>
                  )}
                </div>

                {/* Featured Content */}
                <div style={{ padding: "14px 4px 4px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                    <span style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#e31d33" }}>
                      {featuredNews.category || (lang === 'VI' ? "TUYỂN SINH" : "ADMISSIONS")}
                    </span>
                    <span style={{ color: "#d1d5db", fontSize: "12px" }}>•</span>
                    <time style={{ fontSize: "11px", color: "#6b7280", fontWeight: 500 }}>
                      {featuredNews.date || "2026"}
                    </time>
                  </div>
                  <h3 style={{ fontSize: "clamp(1.25rem, 2vw, 1.75rem)", fontWeight: 700, color: "#111827", lineHeight: 1.35, margin: 0, transition: "color 0.25s" }}
                    onMouseEnter={e => e.currentTarget.style.color = "#e31d33"}
                    onMouseLeave={e => e.currentTarget.style.color = "#111827"}
                  >
                    {featuredNews.title}
                  </h3>
                </div>
              </a>
            </div>

            {/* Right: Side News List (42%) */}
            <div style={{ flex: "0 0 42%", minWidth: 0, display: "flex", flexDirection: "column" }}>
              {sideNews.map((news, index) => (
                <div
                  key={news.id || index}
                  style={{
                    borderTop: index === 0 ? "none" : "1px solid #f3f4f6",
                    padding: index === 0 ? "0 0 14px" : "14px 0",
                  }}
                >
                  <a
                    href="#"
                    onClick={handleOpenNews}
                    style={{ display: "flex", gap: "14px", alignItems: "center", textDecoration: "none" }}
                  >
                    {/* Thumbnail */}
                    <div style={{ width: "180px", aspectRatio: "4/3", borderRadius: "10px", overflow: "hidden", background: "#f3f4f6", flexShrink: 0, boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}>
                      {news.thumbnail ? (
                        <img
                          src={news.thumbnail}
                          alt={news.title}
                          loading="lazy"
                          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform 0.4s ease" }}
                          onMouseEnter={e => e.currentTarget.style.transform = "scale(1.06)"}
                          onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                        />
                      ) : (
                        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", color: "#9ca3af", fontSize: "11px" }}>
                          {lang === 'VI' ? 'Ảnh' : 'Image'}
                        </div>
                      )}
                    </div>

                    {/* Text */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "4px", flexWrap: "wrap" }}>
                        <span style={{ fontSize: "10px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#e31d33" }}>
                          {news.category || (lang === 'VI' ? "TUYỂN SINH" : "ADMISSIONS")}
                        </span>
                        <span style={{ color: "#d1d5db", fontSize: "10px" }}>•</span>
                        <time style={{ fontSize: "10px", color: "#9ca3af", fontWeight: 500 }}>
                          {news.date || "2026"}
                        </time>
                      </div>
                      <h4
                        style={{ fontSize: "15px", fontWeight: 700, color: "#111827", lineHeight: 1.4, margin: 0, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", transition: "color 0.25s" }}
                        onMouseEnter={e => e.currentTarget.style.color = "#e31d33"}
                        onMouseLeave={e => e.currentTarget.style.color = "#111827"}
                      >
                        {news.title}
                      </h4>
                    </div>
                  </a>
                </div>
              ))}
            </div>

          </div>
        ) : (
          <div style={{ border: "1px dashed #e5e7eb", borderRadius: "12px", padding: "48px", textAlign: "center", color: "#9ca3af", fontSize: "13px" }}>
            {lang === 'VI' ? 'Chưa có bài viết nào để hiển thị.' : 'No articles to display.'}
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsEventsBlock;
