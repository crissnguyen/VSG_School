import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from '../contexts/LanguageContext';

const SLIDES_VI = [
  { src: "/image/gpt.png", alt: "Học bổng dành cho Tân Sinh Viên 2026" },
  { src: "/image/gt2.png", alt: "Học bổng Tinh Hoa 2026" },
];

const SLIDES_EN = [
  { src: "/image/gpt.png", alt: "Scholarship for Freshmen 2026" },
  { src: "/image/gt2.png", alt: "Elite Scholarship 2026" },
];

const HeroBlock = () => {
  const { lang } = useLanguage();
  const SLIDES = lang === 'VI' ? SLIDES_VI : SLIDES_EN;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);
  const intervalRef = useRef(null);

  // Auto-advance only when visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isVisible) {
      intervalRef.current = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
      }, 5000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isVisible]);

  const goTo = (index) => {
    clearInterval(intervalRef.current);
    setCurrentIndex(index);
  };

  return (
    <>
      <div
        ref={sectionRef}
        className="relative -mt-3 lg:-mt-[10.4rem] flex items-center justify-center text-white aspect-[2/3] lg:aspect-video overflow-hidden"
        data-hero="true"
      >
        {/* Slideshow images */}
        {SLIDES.map((slide, i) => (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out"
            style={{ opacity: i === currentIndex ? 1 : 0, zIndex: 0 }}
            loading={i === 0 ? "eager" : "lazy"}
            decoding="async"
          />
        ))}

        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-black/30" style={{ zIndex: 1 }} />

        {/* Dot indicators */}
        <div 
          className="absolute left-1/2 -translate-x-1/2 z-20 flex gap-2"
          style={{ bottom: "12%" }}
        >
          {SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              aria-label={`Slide ${i + 1}`}
              className="transition-all duration-300"
              style={{
                width: i === currentIndex ? "24px" : "8px",
                height: "8px",
                borderRadius: "4px",
                background: i === currentIndex ? "white" : "rgba(255,255,255,0.5)",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            />
          ))}
        </div>

        {/* Scroll down indicator */}
        <div 
          className="absolute left-1/2 -translate-x-1/2 z-20"
          style={{ bottom: "3%" }}
        >
          <a
            onClick={(e) => e.preventDefault()}
            href="#section-our-statement"
            title="Click here to scroll down"
            className="block lg:scale-125 2xl:scale-150 animate-bounce cursor-pointer"
          >
            <img
              alt="Scroll down indicator"
              loading="lazy"
              width="32"
              height="32"
              decoding="async"
              style={{ color: "transparent" }}
              src="https://vgs.edu.vn/icons/scroll-down.svg"
            />
          </a>
        </div>

        {/* Bottom wave */}
        <div
          className="absolute bottom-0 left-0 right-0 h-20 3xl:h-40 pointer-events-none z-[1]"
          aria-hidden="true"
        >
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1440 80"
            fill="none"
            preserveAspectRatio="none"
          >
            <path d="M0 0L720 57L1440 0V80H0V0Z" fill="#E0E6EB" />
          </svg>
        </div>
      </div>
    </>
  );
};

export default HeroBlock;
