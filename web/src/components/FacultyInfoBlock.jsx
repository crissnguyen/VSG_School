import React, { useState } from "react";
import { useLanguage } from '../contexts/LanguageContext';

const ITEMS_VI = [
  {
    label: "Học giả đào tạo quốc tế",
    img: "https://vgs.edu.vn/api/media/file/faculty-info-bg1.jpg?2026-03-08T12%3A44%3A05.274Z",
  },
  {
    label: "Lãnh đạo doanh nghiệp & chuyên gia đầu ngành",
    img: "https://vgs.edu.vn/api/media/file/faculty-info-bg2.jpg?2026-03-08T12%3A44%3A07.718Z",
  },
  {
    label: "Giáo sư\u00a0 quốc tế",
    img: "https://vgs.edu.vn/api/media/file/faculty-info-bg3.jpg?2026-03-08T12%3A44%3A10.224Z",
  },
  {
    label: "Cố vấn nghiên cứu chuyên sâu",
    img: "https://vgs.edu.vn/api/media/file/faculty-info-bg4.jpg?2026-03-08T12%3A44%3A12.177Z",
  },
];

const ITEMS_EN = [
  {
    label: "Internationally trained scholars",
    img: "https://vgs.edu.vn/api/media/file/faculty-info-bg1.jpg?2026-03-08T12%3A44%3A05.274Z",
  },
  {
    label: "Business leaders & industry experts",
    img: "https://vgs.edu.vn/api/media/file/faculty-info-bg2.jpg?2026-03-08T12%3A44%3A07.718Z",
  },
  {
    label: "International\u00a0 professors",
    img: "https://vgs.edu.vn/api/media/file/faculty-info-bg3.jpg?2026-03-08T12%3A44%3A10.224Z",
  },
  {
    label: "In-depth research advisors",
    img: "https://vgs.edu.vn/api/media/file/faculty-info-bg4.jpg?2026-03-08T12%3A44%3A12.177Z",
  },
];

// left% stagger following the diagonal edge (right-to-left as items go down)
const ITEM_LEFT = ["43.4%", "38.5%", "33.3%", "28.6%"];
const ITEM_TOP = ["21%", "40%", "59%", "78%"];

const FacultyInfoBlock = () => {
  const { lang } = useLanguage();
  const ITEMS = lang === 'VI' ? ITEMS_VI : ITEMS_EN;
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <>
      {/* Section background is solid dark red; photo confined to left 47% */}
      <section
        className="relative bg-vgs-dark-red w-full overflow-hidden"
        style={{ height: "600px" }}
      >
        <div className="relative h-full w-full">
          {/* ── Photo container: LEFT 47% only ── */}
          <div
            className="absolute top-0 left-0 overflow-hidden pointer-events-none"
            aria-hidden="true"
            style={{ width: "47%", height: "100%" }}
          >
            {ITEMS.map((item, i) => (
              <div
                key={i}
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  opacity: hoveredIndex === i || (hoveredIndex === null && i === 0) ? 1 : 0,
                }}
              >
                <img
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="object-cover w-full h-full"
                  src={item.img}
                  style={{
                    position: "absolute",
                    height: "100%",
                    width: "100%",
                    inset: "0px",
                    color: "transparent",
                  }}
                />
              </div>
            ))}
            {/* Dark-red tint over photo */}
            <div className="absolute inset-0" style={{ backgroundColor: "rgba(133,0,28,0.45)" }} />
          </div>

          {/* ── Diagonal SVG 1 (small triangle top area) ── */}
          <svg
            className="absolute pointer-events-none"
            viewBox="0 0 395 316"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ inset: "0px 56.82% 54% 15.75%" }}
          >
            <path
              d="M384.808 10.312L209.641 316L0 0L395 0.199062L384.808 10.312Z"
              fill="url(#fib-grad1)"
            />
            <defs>
              <linearGradient
                id="fib-grad1"
                x1="201.127"
                y1="0"
                x2="476.555"
                y2="435.89"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.025" stopColor="#85001C" stopOpacity="0" />
                <stop offset="0.818" stopColor="#910022" />
              </linearGradient>
            </defs>
          </svg>

          {/* ── Diagonal SVG 2 (large diagonal overlap) ── */}
          <svg
            className="absolute pointer-events-none"
            viewBox="0 0 1054.63 1179"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            style={{ inset: "0px 14.54% -71.62% 12.22%" }}
          >
            <path
              d="M1054.63 0L272.528 1179L0 768.279L272.528 292.779L440.34 0H1054.63Z"
              fill="url(#fib-grad2)"
            />
            <defs>
              <linearGradient
                id="fib-grad2"
                x1="587.5"
                y1="277.5"
                x2="-9"
                y2="808.5"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.327" stopColor="#85001C" />
                <stop offset="0.821" stopColor="#D50032" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>

          {/* ── Label top-left ── */}
          <div
            className="absolute font-vlg-sans text-white whitespace-pre-wrap"
            style={{
              top: "60px",
              left: "60px",
              fontSize: "15px",
              lineHeight: "22px",
              opacity: 0.9,
            }}
          >
            <p className="mb-0">{lang === 'VI' ? 'GIẢNG VIÊN:' : 'FACULTY:'}</p>
            <p>{lang === 'VI' ? 'HỌC GIẢ, CHUYÊN GIA, KIẾN TẠO' : 'SCHOLARS, EXPERTS, CREATORS'}</p>
          </div>

          {/* ── Title (right section) ── */}
          <p
            className="absolute font-vlg-sans font-semibold text-white"
            style={{
              top: "60px",
              left: "48.6%",
              right: "4%",
              fontSize: "32px",
              lineHeight: "42px",
              letterSpacing: "-0.3px",
            }}
          >
            {lang === 'VI' ? 'Mô hình giảng viên của chúng tôi kết hợp:' : 'Our faculty model combines:'}
          </p>

          {/* ── Interactive items ── */}
          {ITEMS.map((item, i) => {
            const isHovered = hoveredIndex === i;
            return (
              <div
                key={i}
                className="absolute flex flex-col items-start cursor-pointer"
                style={{ top: ITEM_TOP[i], left: ITEM_LEFT[i], right: "4%", height: "85px" }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className="relative flex items-center w-full overflow-hidden"
                  style={{ paddingLeft: "44px", height: "100%" }}
                >
                  {/* Arrow indicator — slides in on hover */}
                  <div
                    className="absolute flex items-center transition-all duration-300"
                    style={{
                      left: isHovered ? "4px" : "-36px",
                      opacity: isHovered ? 1 : 0,
                      top: "50%",
                      transform: "translateY(-50%)",
                    }}
                  >
                    <img
                      alt=""
                      loading="lazy"
                      width="28"
                      height="28"
                      decoding="async"
                      src="https://vgs.edu.vn/icons/arrow-indicator.svg"
                      style={{ color: "transparent" }}
                    />
                  </div>

                  {/* Item text with bottom border */}
                  <span
                    className="font-vlg-sans w-full transition-colors duration-300 border-b"
                    style={{
                      display: "block",
                      color: isHovered ? "#ffffff" : "rgba(255,200,200,0.85)",
                      borderColor: isHovered ? "rgba(255,255,255,0.5)" : "rgba(255,180,180,0.35)",
                      fontSize: "28px",
                      lineHeight: "38px",
                      letterSpacing: "-0.3px",
                      paddingBottom: "12px",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default FacultyInfoBlock;
