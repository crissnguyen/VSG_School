import React, { useRef, useEffect } from "react";
import { useLanguage } from '../contexts/LanguageContext';

const CampusGalleryBlock = () => {
  const { lang } = useLanguage();
  const swiperRef = useRef(null);

  const scrollLeft = () => {
    if (swiperRef.current) {
      swiperRef.current.scrollBy({ left: -400, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (swiperRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = swiperRef.current;
      // If we've reached the end, loop back to the start
      if (scrollLeft + clientWidth >= scrollWidth - 10) {
        swiperRef.current.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        swiperRef.current.scrollBy({ left: 400, behavior: "smooth" });
      }
    }
  };

  // Auto-play the slider
  useEffect(() => {
    const timer = setInterval(() => {
      scrollRight();
    }, 3000); // Auto-scroll every 3 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="bg-vgs-bg-gray pt-20 lg:pt-32 xl:pt-40 pb-24 lg:pb-32 xl:pb-48 overflow-hidden">
        <div className="flex flex-col items-center justify-center mx-auto w-full max-w-[454px] lg:max-w-2xl px-8">
          <div className="flex flex-col items-center gap-2 w-full" data-aos="fade-up">
            <p className="font-vlg-grotesk font-normal text-[18px] leading-[28px] tracking-[0.2px] text-vgs-text-dark">
              {lang === 'VI' ? 'CUỘC SỐNG KÝ TÚC XÁ: THÀNH PHỐ TRI THỨC' : 'DORMITORY LIFE: CITY OF KNOWLEDGE'}
            </p>
            <h2 className="font-vlg-sans font-medium text-[24px] leading-[32px] md:text-[32px] md:leading-[38px] tracking-[-0.2px] text-vgs-dark-red text-center whitespace-pre-wrap">
              {lang === 'VI' ? 'Nằm trong hệ sinh thái năng động của trường Đại học Văn Lang' : 'Located within the dynamic ecosystem of Van Lang University'}
            </h2>
          </div>
        </div>
        <div className="relative mt-[40px] px-8 campus-gallery-swiper" data-aos="fade-up" data-aos-delay="200">
          <div className="swiper">
            <div
              ref={swiperRef}
              className="swiper-wrapper flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                WebkitOverflowScrolling: "touch",
              }}
            >
              <div className="swiper-slide snap-start shrink-0 !w-auto !h-auto">
                <div className="relative rounded-[2px] overflow-hidden w-[265px] h-[212px] md:w-[425px] md:h-[340px]">
                  <div className="w-full h-full">
                    <picture className="block w-full h-full">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 640px) 280px, (max-width: 1024px) 450px, 500px"
                        src="https://vgs.edu.vn/api/media/file/Kinh%20doanh%20Quo%CC%82%CC%81c%20te%CC%82%CC%81.jpg?2026-03-19T05%3A47%3A54.301Z"
                      />
                    </picture>
                  </div>
                  <div className="absolute bottom-0 left-0 flex items-start justify-center h-[22px] bg-[rgba(14,14,14,0.4)] pt-1 px-2">
                    <p className="font-vlg-grotesk font-medium text-[10px] leading-[12px] tracking-[0px] text-white">
                      {lang === 'VI' ? 'Làm việc liên ngành, Tham gia dự án thực tế từ doanh nghiệp' : 'Interdisciplinary work, Participating in real projects from businesses'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide !w-auto !h-auto">
                <div className="relative rounded-[2px] overflow-hidden w-[210px] h-[262px] md:w-[336px] md:h-[420px]">
                  <div className="w-full h-full">
                    <picture className="block w-full h-full">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 640px) 280px, (max-width: 1024px) 450px, 500px"
                        src="https://vgs.edu.vn/api/media/file/VLU00261.jpg?2026-03-19T08%3A20%3A05.006Z"
                      />
                    </picture>
                  </div>
                  <div className="absolute bottom-0 left-0 flex items-start justify-center h-[22px] bg-[rgba(14,14,14,0.4)] pt-1 px-2">
                    <p className="font-vlg-grotesk font-medium text-[10px] leading-[12px] tracking-[0px] text-white">
                      {lang === 'VI' ? 'Cơ sở vật chất hiện đại' : 'Modern facilities'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide !w-auto !h-auto">
                <div className="relative rounded-[2px] overflow-hidden w-[265px] h-[212px] md:w-[425px] md:h-[340px]">
                  <div className="w-full h-full">
                    <picture className="block w-full h-full">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 640px) 280px, (max-width: 1024px) 450px, 500px"
                        src="https://vgs.edu.vn/api/media/file/24780f54394cac6897cad0d194a4c5199d3e74d6.jpg?2026-03-19T08%3A10%3A17.876Z"
                      />
                    </picture>
                  </div>
                  <div className="absolute bottom-0 left-0 flex items-start justify-center h-[22px] bg-[rgba(14,14,14,0.4)] pt-1 px-2">
                    <p className="font-vlg-grotesk font-medium text-[10px] leading-[12px] tracking-[0px] text-white">
                      {lang === 'VI' ? 'Môi trường học thuật quốc tế' : 'International academic environment'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide !w-auto !h-auto">
                <div className="relative rounded-[2px] overflow-hidden w-[210px] h-[262px] md:w-[336px] md:h-[420px]">
                  <div className="w-full h-full">
                    <picture className="block w-full h-full">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 640px) 280px, (max-width: 1024px) 450px, 500px"
                        src="https://vgs.edu.vn/api/media/file/c778b3f01788ff8901606770181fa6d00f8f0b28.jpg?2026-03-08T12%3A43%3A39.961Z"
                      />
                    </picture>
                  </div>
                  <div className="absolute bottom-0 left-0 flex items-start justify-center h-[22px] bg-[rgba(14,14,14,0.4)] pt-1 px-2">
                    <p className="font-vlg-grotesk font-medium text-[10px] leading-[12px] tracking-[0px] text-white">
                      {lang === 'VI' ? 'Không gian xanh và đời sống sinh viên' : 'Green spaces and student life'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide !w-auto !h-auto">
                <div className="relative rounded-[2px] overflow-hidden w-[280px] h-[187px] md:w-[449px] md:h-[300px]">
                  <div className="w-full h-full">
                    <picture className="block w-full h-full">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 640px) 280px, (max-width: 1024px) 450px, 500px"
                        src="https://vgs.edu.vn/api/media/file/44ac93840f76b67c002cc9288da30980a54bc88c.jpg?2026-04-01T02%3A54%3A15.884Z"
                      />
                    </picture>
                  </div>
                  <div className="absolute bottom-0 left-0 flex items-start justify-center h-[22px] bg-[rgba(14,14,14,0.4)] pt-1 px-2">
                    <p className="font-vlg-grotesk font-medium text-[10px] leading-[12px] tracking-[0px] text-white">
                      {lang === 'VI' ? 'Không gian hồ bơi hiện đại ngay trong khuôn viên trường.' : 'Modern swimming pool area right on campus.'}
                    </p>
                  </div>
                </div>
              </div>
              <div className="swiper-slide !w-auto !h-auto">
                <div className="relative rounded-[2px] overflow-hidden w-[280px] h-[187px] md:w-[449px] md:h-[300px]">
                  <div className="w-full h-full">
                    <picture className="block w-full h-full">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 640px) 280px, (max-width: 1024px) 450px, 500px"
                        src="https://vgs.edu.vn/api/media/file/a299b38aef50e8a5103ba970dfd7c697fff5f2cc.jpg?2026-03-08T12%3A43%3A45.120Z"
                      />
                    </picture>
                  </div>
                  <div className="absolute bottom-0 left-0 flex items-start justify-center h-[22px] bg-[rgba(14,14,14,0.4)] pt-1 px-2">
                    <p className="font-vlg-grotesk font-medium text-[10px] leading-[12px] tracking-[0px] text-white">
                      {lang === 'VI' ? 'Hợp tác sinh viên và học tập theo dự án' : 'Student collaboration and project-based learning'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={scrollLeft}
            type="button"
            className="campus-gallery-prev hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white/80 shadow-md hover:bg-white transition-colors absolute left-2 top-1/2 -translate-y-1/2 z-10"
            aria-label="Scroll left"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M12.5 15L7.5 10L12.5 5"
                className="stroke-vgs-text-dark"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            onClick={scrollRight}
            type="button"
            className="campus-gallery-next hidden md:flex items-center justify-center w-10 h-10 rounded-full bg-white/80 shadow-md hover:bg-white transition-colors absolute right-2 top-1/2 -translate-y-1/2 z-10"
            aria-label="Scroll right"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M7.5 5L12.5 10L7.5 15"
                className="stroke-vgs-text-dark"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </section>
    </>
  );
};

export default CampusGalleryBlock;
