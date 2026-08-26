import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from '../contexts/LanguageContext';
const SLIDES_VI = [
  {
    src: "https://vgs.edu.vn/api/media/file/news-slider-1.jpg?2026-03-08T12%3A43%3A18.154Z",
    caption: "Trao đổi sinh viên đa quốc gia",
    width: 2048,
    height: 1365,
  },
  {
    src: "https://vgs.edu.vn/api/media/file/news-slider-2.jpg?2026-03-14T14%3A14%3A00.491Z",
    caption: "Giao lưu văn hóa & hội thảo quốc tế",
    width: 2048,
    height: 1226,
  },
  {
    src: "https://vgs.edu.vn/api/media/file/news-slider-3.jpg?2026-03-08T12%3A43%3A23.071Z",
    caption: "Cộng đồng học thuật toàn cầu tại VGS",
    width: 2400,
    height: 1600,
  },
];

const SLIDES_EN = [
  {
    src: "https://vgs.edu.vn/api/media/file/news-slider-1.jpg?2026-03-08T12%3A43%3A18.154Z",
    caption: "Multinational student exchange",
    width: 2048,
    height: 1365,
  },
  {
    src: "https://vgs.edu.vn/api/media/file/news-slider-2.jpg?2026-03-14T14%3A14%3A00.491Z",
    caption: "Cultural exchange & international seminars",
    width: 2048,
    height: 1226,
  },
  {
    src: "https://vgs.edu.vn/api/media/file/news-slider-3.jpg?2026-03-08T12%3A43%3A23.071Z",
    caption: "Global academic community at VGS",
    width: 2400,
    height: 1600,
  },
];

const TypewriterHeading = ({ text, className }) => {
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsTyping(true);
        observer.disconnect();
      }
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isTyping && displayedText.length < text.length) {
      const t = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, 50);
      return () => clearTimeout(t);
    }
  }, [isTyping, displayedText, text]);

  return (
    <h2 ref={ref} className={className}>
      {displayedText}
      {isTyping && displayedText.length < text.length && <span className="animate-pulse">|</span>}
    </h2>
  );
};

const NewsCultureBlock = () => {
  const { lang } = useLanguage();
  const slides = lang === 'VI' ? SLIDES_VI : SLIDES_EN;
  const [current, setCurrent] = useState(0);

  const goTo = (idx) => { if (idx !== current) setCurrent(idx); };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* ══ MOBILE ══ */}
      <section
        className="lg:hidden bg-white py-20"
        id="section-news-culture"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-6 px-4">
          {/* Heading row removed per user request */}
          <div className="relative w-full overflow-hidden rounded-xl" style={{ aspectRatio: "16/9" }}>
            {slides.map((slide, i) => (
              <div key={i} className="absolute inset-0" style={{ opacity: i === current ? 1 : 0, transition: "opacity 0.6s ease", zIndex: i === current ? 1 : 0 }}>
                <img src={slide.src} alt={slide.caption} loading={i === 0 ? "eager" : "lazy"} decoding="async" className="w-full h-full" style={{ objectFit: "cover", position: "absolute", inset: 0 }} width={slide.width} height={slide.height} />
              </div>
            ))}
            <div className="absolute bottom-3 right-3 z-10 flex gap-1.5">
              {slides.map((_, i) => (
                <button key={i} onClick={() => goTo(i)} aria-label={`Slide ${i + 1}`} style={{ width: i === current ? "20px" : "8px", height: "8px", borderRadius: "9999px", background: i === current ? "#fff" : "rgba(255,255,255,0.45)", transition: "all 0.3s" }} />
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-vgs-darker-red flex flex-col gap-4 p-5">
            <p className="font-vlg-grotesk text-[13px] font-bold uppercase tracking-[0.18em] text-vgs-pink-text">{lang === 'VI' ? 'Văn hóa toàn cầu' : 'GLOBAL CULTURE'}</p>
            <p className="font-vlg-sans font-medium text-[1.35rem] leading-[130%] tracking-[-0.02em] text-white">{lang === 'VI' ? 'Tại VGS, chuẩn quốc tế không chỉ nằm trong chương trình đào tạo, mà còn trong đời sống và trải nghiệm thực tiễn' : 'At VGS, international standards are not only in the curriculum, but also in daily life and practical experiences'}</p>
            <p className="font-vlg-grotesk text-[13.5px] leading-[1.6] text-white/75">{lang === 'VI' ? 'Tiếng Anh là ngôn ngữ học thuật. Đa dạng toàn cầu là môi trường học tập. Sinh viên của chúng tôi không chỉ sẵn sàng làm việc ở nước ngoài — mà còn tư duy vượt biên giới.' : 'English is the academic language. Global diversity is the learning environment. Our students are not just ready to work abroad — they think beyond borders.'}</p>
            <a href="#" style={{ alignSelf: "flex-start", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 16px", height: "38px", border: "1px solid rgba(255,255,255,0.7)", borderRadius: "4px", color: "#fff", fontFamily: "inherit", fontSize: "14px", fontWeight: 600, textDecoration: "none", transition: "all 0.3s" }}>{lang === 'VI' ? 'Khám phá Văn hóa' : 'Discover Culture'}</a>
          </div>
        </div>
      </section>

      {/* ══ DESKTOP ══ */}
      <section
        className="hidden lg:block bg-white"
        id="section-news-culture-desktop"
        style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 0 20px 0" }}
      >
        <div className="w-full max-w-[1440px] mx-auto px-6 xl:px-8">
          {/* Heading row removed per user request */}

          {/* ─── Main showcase ─── */}
          <div style={{ position: "relative", width: "100%", height: "480px" }}>

            {/* Image panel: starts 24% from left, has top/bottom margin, rounded */}
            <div
              style={{
                position: "absolute",
                top: "16px",
                bottom: "16px",
                left: "24%",
                right: 0,
                overflow: "hidden",
                borderRadius: "16px",
              }}
            >
              {/* Slides */}
              {slides.map((slide, i) => (
                <img
                  key={i}
                  src={slide.src}
                  alt={slide.caption}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  width={slide.width}
                  height={slide.height}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    opacity: i === current ? 1 : 0,
                    transition: "opacity 0.7s ease",
                    zIndex: i === current ? 1 : 0,
                  }}
                />
              ))}

              {/* Caption removed per user request */}

              {/* Vertical dots — right side */}
              <div
                style={{
                  position: "absolute",
                  right: "16px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 20,
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px",
                }}
              >
                {slides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    aria-label={`Slide ${i + 1}`}
                    style={{
                      width: "8px",
                      height: i === current ? "22px" : "8px",
                      borderRadius: "9999px",
                      background: i === current ? "#fff" : "rgba(255,255,255,0.4)",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                      transition: "all 0.35s ease",
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Red panel — overlays left portion, with diagonal right edge via clip-path */}
            <div
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: 0,
                width: "44%",
                zIndex: 10,
                filter: "drop-shadow(6px 0px 16px rgba(0,0,0,0.15))",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  background: "linear-gradient(135deg, #a50018 0%, #c5001f 100%)",
                  clipPath: "polygon(0 0, calc(100% - 90px) 0, 100% 100%, 0 100%)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: "18px",
                  paddingLeft: "40px",
                  paddingRight: "80px",
                }}
              >
                <div style={{ maxWidth: "380px" }}>
                  <p style={{ fontFamily: "inherit", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.6)", marginBottom: "16px" }}>
                    {lang === 'VI' ? 'VĂN HÓA TOÀN CẦU' : 'GLOBAL CULTURE'}
                  </p>

                  <p style={{ fontFamily: "inherit", fontSize: "clamp(1.2rem, 1.6vw, 1.55rem)", fontWeight: 500, lineHeight: 1.3, letterSpacing: "-0.02em", color: "#fff", marginBottom: "16px" }}>
                    {lang === 'VI' ? 'Tại VGS, chuẩn quốc tế không chỉ nằm trong chương trình đào tạo, mà còn trong đời sống và trải nghiệm thực tiễn' : 'At VGS, international standards are not only in the curriculum, but also in daily life and practical experiences'}
                  </p>

                  <p style={{ fontFamily: "inherit", fontSize: "13px", lineHeight: 1.65, color: "rgba(255,255,255,0.75)", marginBottom: "24px" }}>
                    {lang === 'VI' ? 'Tiếng Anh là ngôn ngữ học thuật. Đa dạng toàn cầu là môi trường học tập. Sinh viên của chúng tôi không chỉ sẵn sàng làm việc ở nước ngoài — mà còn tư duy vượt biên giới.' : 'English is the academic language. Global diversity is the learning environment. Our students are not just ready to work abroad — they think beyond borders.'}
                  </p>

                  <a
                    href="#"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: "0 20px",
                      height: "40px",
                      border: "1px solid rgba(255,255,255,0.6)",
                      borderRadius: "4px",
                      color: "#fff",
                      fontFamily: "inherit",
                      fontSize: "14px",
                      fontWeight: 600,
                      letterSpacing: "-0.01em",
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "#fff";
                      e.currentTarget.style.color = "#a50018";
                      e.currentTarget.style.borderColor = "#fff";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = "transparent";
                      e.currentTarget.style.color = "#fff";
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.6)";
                    }}
                  >
                    {lang === 'VI' ? 'Khám phá Văn hóa' : 'Discover Culture'}
                  </a>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default NewsCultureBlock;
