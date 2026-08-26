import React, { useEffect, useRef, useState } from "react";
import { useLanguage } from '../contexts/LanguageContext';

const HeaderBlock = ({ onNavigateNews, onNavigateAdmin, onNavigateHome, isSolid }) => {
  const { lang, changeLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(isSolid || false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const langRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isSolid) return; // If forced solid, don't change on scroll

    const handleScroll = () => {
      const hero = document.querySelector('[data-hero="true"]');
      if (hero) {
        // The header is about 60px tall. The hero has a light gray wave at the bottom (up to 160px tall).
        // Trigger the white background earlier so white text doesn't vanish on the light wave.
        setIsScrolled(hero.getBoundingClientRect().bottom <= 150);
      } else {
        setIsScrolled(window.scrollY > 50);
      }
    };
    window.addEventListener("scroll", handleScroll);
    // Also trigger on mount to set initial state
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isSolid]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 shadow-sm ${isScrolled ? "bg-white" : "bg-white lg:bg-white/0 lg:shadow-none"}`}
      >
        <div className="flex items-center lg:items-start justify-between h-14 lg:h-15 max-w-[1440px] mx-auto px-4 lg:px-8 xl:px-12 relative">
          <div className="hidden lg:flex items-start flex-1 gap-4 lg:gap-6 xl:gap-[28px] pt-[19px]">
            <a
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateHome) onNavigateHome();
              }}
              className="group/nav flex flex-col items-center justify-between shrink-0 cursor-pointer h-[41px] "
              href="#"
            >
              <div className="flex items-start justify-center">
                <span
                  className={`font-vlg-grotesk font-semibold text-[16px] leading-[22px] tracking-[-0.18px] text-center transition-colors duration-300 ${isScrolled ? "text-black" : "text-white"}`}
                >
                  {t('header.about')}
                </span>
              </div>
              <div className="flex items-center justify-center w-full">
                <div className="bg-vgs-red h-[2px] transition-all duration-300 w-0 group-hover/nav:w-full"></div>
              </div>
            </a>
            <a
              onClick={(e) => e.preventDefault()}
              className="group/nav flex flex-col items-center justify-between shrink-0 cursor-pointer h-[41px] "
              href="https://vgs.edu.vn/vi/academics"
            >
              <div className="flex items-start justify-center">
                <span
                  className={`font-vlg-grotesk font-semibold text-[16px] leading-[22px] tracking-[-0.18px] text-center transition-colors duration-300 ${isScrolled ? "text-black" : "text-white"}`}
                >
                  {t('header.academics')}
                </span>
              </div>
              <div className="flex items-center justify-center w-full">
                <div className="bg-vgs-red h-[2px] transition-all duration-300 w-0 group-hover/nav:w-full"></div>
              </div>
            </a>
            <a
              onClick={(e) => e.preventDefault()}
              className="group/nav flex flex-col items-center justify-between shrink-0 cursor-pointer h-[41px] "
              href="https://vgs.edu.vn/vi/tuyen-sinh-vi"
            >
              <div className="flex items-start justify-center">
                <span
                  className={`font-vlg-grotesk font-semibold text-[16px] leading-[22px] tracking-[-0.18px] text-center transition-colors duration-300 ${isScrolled ? "text-black" : "text-white"}`}
                >
                  {t('header.admissions')}
                </span>
              </div>
              <div className="flex items-center justify-center w-full">
                <div className="bg-vgs-red h-[2px] transition-all duration-300 w-0 group-hover/nav:w-full"></div>
              </div>
            </a>
            <a
              onClick={(e) => e.preventDefault()}
              className="group/nav flex flex-col items-center justify-between shrink-0 cursor-pointer h-[41px] "
              href="https://vgs.edu.vn/vi/global-partner-vi"
            >
              <div className="flex items-start justify-center">
                <span
                  className={`font-vlg-grotesk font-semibold text-[16px] leading-[22px] tracking-[-0.18px] text-center transition-colors duration-300 ${isScrolled ? "text-black" : "text-white"}`}
                >
                  {t('header.partners')}
                </span>
              </div>
              <div className="flex items-center justify-center w-full">
                <div className="bg-vgs-red h-[2px] transition-all duration-300 w-0 group-hover/nav:w-full"></div>
              </div>
            </a>
          </div>
          <div className="flex lg:hidden items-center justify-center p-1 shrink-0">
            <button className="shrink-0 cursor-pointer" aria-label="Search">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path
                  d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z"
                  className="transition-[fill] duration-300"
                  fill="black"
                />
              </svg>
            </button>
          </div>
          <div className="absolute left-1/2 -translate-x-1/2 top-0 flex items-start justify-center pt-[8px] shrink-0 z-10">
            <a 
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateHome) onNavigateHome();
              }} 
              className="block cursor-pointer" 
              href="/"
            >
              <img
                src="https://vgs.edu.vn/logo-red.svg"
                alt="VGS"
                className="hidden lg:block transition-all duration-500 ease-in-out"
                style={{
                  width: "73px",
                  height: "109px",
                  clipPath: isScrolled ? "inset(45px 0px -100px 0px)" : "inset(0px 0px -100px 0px)",
                  transform: isScrolled ? "translateY(-42px)" : "none",
                }}
              />
              <img
                src="https://vgs.edu.vn/logo-red.svg"
                alt="VGS"
                className="lg:hidden transition-all duration-500 mt-14"
                style={{
                  width: "72px",
                  height: "108px",
                  objectFit: "cover",
                  objectPosition: "center bottom",
                }}
              />
            </a>
          </div>
          <div className="hidden lg:flex items-start justify-end flex-1 gap-4 lg:gap-6 xl:gap-[28px] pt-[9px]">
            <a
              onClick={(e) => e.preventDefault()}
              className="group/nav flex flex-col items-center justify-between shrink-0 cursor-pointer h-full pt-[10px]"
              href="https://vgs.edu.vn/vi/scientific-research"
            >
              <div className="flex items-start justify-center">
                <span
                  className={`font-vlg-grotesk font-semibold text-[16px] leading-[22px] tracking-[-0.18px] text-center transition-colors duration-300 ${isScrolled ? "text-black" : "text-white"}`}
                >
                  {t('header.research')}
                </span>
              </div>
              <div className="flex items-center justify-center w-full">
                <div className="bg-vgs-red h-[2px] transition-all duration-300 w-0 group-hover/nav:w-full"></div>
              </div>
            </a>
            <a
              onClick={(e) => e.preventDefault()}
              className="group/nav flex flex-col items-center justify-between shrink-0 cursor-pointer h-full pt-[10px]"
              href="https://vgs.edu.vn/vi/life-vgs-vi"
            >
              <div className="flex items-start justify-center">
                <span
                  className={`font-vlg-grotesk font-semibold text-[16px] leading-[22px] tracking-[-0.18px] text-center transition-colors duration-300 ${isScrolled ? "text-black" : "text-white"}`}
                >
                  {t('header.life')}
                </span>
              </div>
              <div className="flex items-center justify-center w-full">
                <div className="bg-vgs-red h-[2px] transition-all duration-300 w-0 group-hover/nav:w-full"></div>
              </div>
            </a>
            <a
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateNews) onNavigateNews();
              }}
              className="group/nav flex flex-col items-center justify-between shrink-0 cursor-pointer h-full pt-[10px]"
              href="https://vgs.edu.vn/vi/tin-tuc-vgs"
            >
              <div className="flex items-start justify-center">
                <span
                  className={`font-vlg-grotesk font-semibold text-[16px] leading-[22px] tracking-[-0.18px] text-center transition-colors duration-300 ${isScrolled ? "text-black" : "text-white"}`}
                >
                  {t('header.news')}
                </span>
              </div>
              <div className="flex items-center justify-center w-full">
                <div className="bg-vgs-red h-[2px] transition-all duration-300 w-0 group-hover/nav:w-full"></div>
              </div>
            </a>
            <div className="relative flex items-center pt-[10px] shrink-0" ref={langRef}>
              <button 
                className="flex items-center cursor-pointer" 
                aria-label="Switch language"
                onClick={() => setIsLangOpen(!isLangOpen)}
              >
                <span
                  className={`font-vlg-grotesk font-semibold text-[16px] leading-[20px] tracking-[0.2px] transition-colors duration-300 ${isScrolled ? "text-black" : "text-white"}`}
                >
                  {lang}
                </span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="shrink-0">
                  <path
                    d="M6 7.4L0 1.4L1.4 0L6 4.6L10.6 0L12 1.4L6 7.4Z"
                    className={`transition-all duration-300 ${isLangOpen ? 'rotate-180' : ''}`}
                    fill={isScrolled ? "black" : "white"}
                    transform="translate(6 8.3)"
                  />
                </svg>
              </button>
              {isLangOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white shadow-lg rounded-md overflow-hidden min-w-[80px] border border-gray-100 z-50">
                  <button 
                    className={`w-full text-center px-4 py-2 text-sm font-vlg-grotesk hover:bg-gray-50 transition-colors ${lang === 'VI' ? 'font-bold text-vgs-red' : 'text-gray-700'}`}
                    onClick={() => { changeLanguage('VI'); setIsLangOpen(false); }}
                  >
                    VI
                  </button>
                  <button 
                    className={`w-full text-center px-4 py-2 text-sm font-vlg-grotesk hover:bg-gray-50 transition-colors ${lang === 'EN' ? 'font-bold text-vgs-red' : 'text-gray-700'}`}
                    onClick={() => { changeLanguage('EN'); setIsLangOpen(false); }}
                  >
                    EN
                  </button>
                </div>
              )}
            </div>
            <div className="relative flex items-center py-[10px] shrink-0" ref={searchRef}>
              <div className={`overflow-hidden transition-all duration-300 flex items-center ${isSearchOpen ? 'w-48 md:w-56 opacity-100 mr-3' : 'w-0 opacity-0'}`}>
                <input 
                  type="text" 
                  placeholder={t('header.search')}
                  className={`w-full px-4 py-1.5 text-sm border rounded-full focus:outline-none transition-colors ${isScrolled ? 'border-gray-200 bg-white text-black focus:border-vgs-red' : 'border-white/40 bg-white/10 text-white placeholder:text-white/70 focus:border-white'}`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      setIsSearchOpen(false);
                      setSearchQuery("");
                    }
                  }}
                />
              </div>
              <button 
                className="shrink-0 cursor-pointer" 
                aria-label="Search"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M15.5 14H14.71L14.43 13.73C15.41 12.59 16 11.11 16 9.5C16 5.91 13.09 3 9.5 3C5.91 3 3 5.91 3 9.5C3 13.09 5.91 16 9.5 16C11.11 16 12.59 15.41 13.73 14.43L14 14.71V15.5L19 20.49L20.49 19L15.5 14ZM9.5 14C7.01 14 5 11.99 5 9.5C5 7.01 7.01 5 9.5 5C11.99 5 14 7.01 14 9.5C14 11.99 11.99 14 9.5 14Z"
                    className="transition-[fill] duration-300"
                    fill={isScrolled ? "black" : "white"}
                  />
                </svg>
              </button>
            </div>
          </div>
          <button
            className="lg:hidden flex items-center justify-center h-[60px] px-2"
            aria-label="Open menu"
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
              <path
                d="M3 6H21M3 12H21M3 18H21"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
        <div className="hidden lg:block overflow-hidden transition-all duration-300 ease-in-out max-h-0 opacity-0"></div>
        <div className="hidden lg:block overflow-hidden transition-all duration-300 ease-in-out backdrop-blur-[12px] bg-vgs-light-gray/90 max-h-0 opacity-0"></div>
      </nav>
    </>
  );
};

export default HeaderBlock;
