import React, { useEffect, useRef } from "react";

const NewsCultureBlock = () => {
  const mobileSwiperRef = useRef(null);
  const desktopSwiperRef = useRef(null);

  useEffect(() => {
    const autoScroll = (ref) => {
      if (ref.current) {
        const el = ref.current;
        const maxScroll = el.scrollWidth - el.clientWidth;
        // If we are at the end, scroll back to the start
        if (el.scrollLeft >= maxScroll - 10) {
          el.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          // Otherwise, scroll by the width of the container (one slide)
          el.scrollBy({ left: el.clientWidth, behavior: "smooth" });
        }
      }
    };

    const intervalId = setInterval(() => {
      autoScroll(mobileSwiperRef);
      autoScroll(desktopSwiperRef);
    }, 4000); // Auto scroll every 4 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      <section className="">
        <div className="lg:hidden flex flex-col p-4">
          <div className="relative w-full aspect-video">
            <div className="absolute inset-0 overflow-hidden">
              <div className="swiper size-full">
                <div
                  ref={mobileSwiperRef}
                  className="swiper-wrapper flex overflow-x-auto snap-x snap-mandatory scroll-smooth"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    WebkitOverflowScrolling: "touch",
                  }}
                >
                  <div className="swiper-slide snap-start shrink-0 !w-full">
                    <div className="relative size-full">
                      <div>
                        <picture className="">
                          <img
                            alt=""
                            loading="lazy"
                            width="2048"
                            height="1365"
                            decoding="async"
                            data-nimg="1"
                            className="object-cover w-full h-full"
                            sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                            src="https://vgs.edu.vn/api/media/file/news-slider-1.jpg?2026-03-08T12%3A43%3A18.154Z"
                          />
                        </picture>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide snap-start shrink-0 !w-full">
                    <div className="relative size-full">
                      <div>
                        <picture className="">
                          <img
                            alt=""
                            loading="lazy"
                            width="2048"
                            height="1226"
                            decoding="async"
                            data-nimg="1"
                            className="object-cover w-full h-full"
                            sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                            src="https://vgs.edu.vn/api/media/file/news-slider-2.jpg?2026-03-14T14%3A14%3A00.491Z"
                          />
                        </picture>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide snap-start shrink-0 !w-full">
                    <div className="relative size-full">
                      <div>
                        <picture className="">
                          <img
                            alt=""
                            loading="lazy"
                            width="2400"
                            height="1600"
                            decoding="async"
                            data-nimg="1"
                            className="object-cover w-full h-full"
                            sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                            src="https://vgs.edu.vn/api/media/file/news-slider-3.jpg?2026-03-08T12%3A43%3A23.071Z"
                          />
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 right-3 sm:right-5 z-10 flex flex-col gap-3">
              <div className="news-culture-bullets-mobile flex flex-col gap-3"></div>
            </div>
          </div>
          <div className="bg-vgs-darker-red flex flex-col gap-3 p-3 sm:gap-4 sm:p-4 lg:p-6 lg:gap-6">
            <div className="flex flex-col gap-4 sm:gap-6">
              <div className="flex flex-col gap-2">
                <p className="font-vlg-grotesk text-[16px] sm:text-[18px] leading-6 sm:leading-7 tracking-[0.2px] text-vgs-pink-text">
                  VĂN HÓA TOÀN CẦU
                </p>
                <h2 className="font-vlg-sans font-medium text-[24px] sm:text-[32px] leading-[30px] sm:leading-[38px] tracking-[-0.2px] whitespace-pre-line text-white">
                  Tại VGS, chuẩn quốc tế không chỉ nằm trong chương trình đào tạo, mà còn trong đời
                  sống và trải nghiệm thực tiễn
                </h2>
              </div>
              <p className="font-vlg-grotesk text-[14px] leading-5 tracking-[0.2px] text-white">
                Tiếng Anh là ngôn ngữ học thuật. Đa dạng toàn cầu là môi trường học tập. Sinh viên
                của chúng tôi không chỉ sẵn sàng làm việc ở nước ngoài — mà còn tư duy vượt biên
                giới.
              </p>
            </div>
            <a
              href="#"
              className="group/btn relative flex items-center justify-center min-w-20 px-4 h-10 rounded-sm overflow-hidden border transition-colors duration-300 border-white hover:border-transparent"
            >
              <span
                className="absolute inset-x-[-1px] h-[107px] -top-[108px] transition-[top] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover/btn:-top-px pointer-events-none"
                aria-hidden="true"
              >
                <img
                  src="https://vgs.edu.vn/fields-btn-wave-white.svg"
                  alt=""
                  className="w-full h-full"
                  draggable="false"
                />
              </span>
              <span className="relative px-4 py-1 whitespace-nowrap font-vlg-grotesk text-base font-semibold leading-none tracking-[-0.18px] transition-colors duration-300 text-center h-full flex items-center justify-center text-white group-hover/btn:text-black">
                Khám phá Văn hóa
              </span>
            </a>
          </div>
        </div>
        <div className="hidden lg:block max-w-[1440px] mx-auto overflow-hidden">
          <div className="relative w-full h-[600px] xl:h-[691px]">
            <div className="absolute top-8 bottom-8 left-[30%] xl:left-[28%] right-0 overflow-hidden rounded-sm">
              <div className="swiper size-full">
                <div
                  ref={desktopSwiperRef}
                  className="swiper-wrapper flex overflow-x-auto snap-x snap-mandatory scroll-smooth"
                  style={{
                    scrollbarWidth: "none",
                    msOverflowStyle: "none",
                    WebkitOverflowScrolling: "touch",
                  }}
                >
                  <div className="swiper-slide snap-start shrink-0 !w-full">
                    <div className="relative size-full">
                      <div>
                        <picture className="">
                          <img
                            alt=""
                            loading="lazy"
                            width="2048"
                            height="1365"
                            decoding="async"
                            data-nimg="1"
                            className="object-cover w-full h-full"
                            sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                            src="https://vgs.edu.vn/api/media/file/news-slider-1.jpg?2026-03-08T12%3A43%3A18.154Z"
                          />
                        </picture>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide snap-start shrink-0 !w-full">
                    <div className="relative size-full">
                      <div>
                        <picture className="">
                          <img
                            alt=""
                            loading="lazy"
                            width="2048"
                            height="1226"
                            decoding="async"
                            data-nimg="1"
                            className="object-cover w-full h-full"
                            sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                            src="https://vgs.edu.vn/api/media/file/news-slider-2.jpg?2026-03-14T14%3A14%3A00.491Z"
                          />
                        </picture>
                      </div>
                    </div>
                  </div>
                  <div className="swiper-slide snap-start shrink-0 !w-full">
                    <div className="relative size-full">
                      <div>
                        <picture className="">
                          <img
                            alt=""
                            loading="lazy"
                            width="2400"
                            height="1600"
                            decoding="async"
                            data-nimg="1"
                            className="object-cover w-full h-full"
                            sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                            src="https://vgs.edu.vn/api/media/file/news-slider-3.jpg?2026-03-08T12%3A43%3A23.071Z"
                          />
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 -translate-y-1/2 right-5 z-10">
                <div className="news-culture-bullets-desktop flex flex-col gap-4"></div>
              </div>
            </div>
            <div className="absolute bottom-[72px] left-8 z-[2] flex items-end">
              <div className="bg-vgs-darker-red flex flex-col gap-8 items-start justify-center py-8 pl-6 xl:pl-10 pr-0 lg:py-8">
                <div className="flex flex-col gap-4 items-start">
                  <div className="flex flex-col gap-2 items-start">
                    <p className="font-vlg-grotesk text-[18px] leading-7 tracking-[0.2px] text-vgs-pink-text">
                      VĂN HÓA TOÀN CẦU
                    </p>
                    <h4 className="font-vlg-sans font-medium leading-[120%] tracking-[-0.2px] whitespace-pre-line max-w-[300px] xl:max-w-[346px] text-white">
                      Tại VGS, chuẩn quốc tế không chỉ nằm trong chương trình đào tạo, mà còn trong
                      đời sống và trải nghiệm thực tiễn
                    </h4>
                  </div>
                  <p className="font-vlg-grotesk text-[14px] leading-5 tracking-[0.2px] max-w-[280px] xl:max-w-[325px] whitespace-pre-wrap text-white">
                    Tiếng Anh là ngôn ngữ học thuật. Đa dạng toàn cầu là môi trường học tập. Sinh
                    viên của chúng tôi không chỉ sẵn sàng làm việc ở nước ngoài — mà còn tư duy vượt
                    biên giới.
                  </p>
                </div>
                <a
                  href="#"
                  className="group/btn relative flex items-center justify-center min-w-20 px-4 h-10 rounded-sm overflow-hidden border transition-colors duration-300 border-white hover:border-transparent"
                >
                  <span
                    className="absolute inset-x-[-1px] h-[107px] -top-[108px] transition-[top] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] group-hover/btn:-top-px pointer-events-none"
                    aria-hidden="true"
                  >
                    <img
                      src="https://vgs.edu.vn/fields-btn-wave.svg"
                      alt=""
                      className="w-full h-full"
                      draggable="false"
                    />
                  </span>
                  <span className="relative px-4 py-1 whitespace-nowrap font-vlg-grotesk text-base font-semibold leading-none tracking-[-0.18px] transition-colors duration-300 text-center h-full flex items-center justify-center text-white">
                    Khám phá Văn hóa
                  </span>
                </a>
              </div>
              <div className="self-stretch w-[220px] xl:w-[240px] shrink-0 absolute left-[90%] top-0 bottom-0 z-[-1]">
                <svg
                  className="absolute inset-0 block size-full"
                  fill="none"
                  preserveAspectRatio="none"
                  viewBox="0 0 472 384"
                  aria-hidden="true"
                >
                  <path d="M0 0L0 384H472L210 0H0Z" className="fill-vgs-red" />
                  <path d="M0 0L0 384H400L140 0H0Z" className="fill-vgs-darker-red" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default NewsCultureBlock;
