import React, { useEffect, useRef } from "react";
import { useLanguage } from '../contexts/LanguageContext';

const StatsBlock = () => {
  const { lang } = useLanguage();
  const swiperRef = useRef(null);

  const scrollLeft = () => {
    if (swiperRef.current) {
      swiperRef.current.scrollBy({ left: -340, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (swiperRef.current) {
      swiperRef.current.scrollBy({ left: 340, behavior: "smooth" });
    }
  };

  return (
    <>
      <section className="relative w-full overflow-hidden pt-20 lg:pt-32 xl:pt-40 pb-20 lg:pb-32 xl:pb-40 px-4 sm:px-8 lg:px-[72px]">
        <div className="flex flex-col gap-6 lg:gap-10 items-center">
          <div className="flex flex-col gap-[2px] items-center text-center w-full px-2">
            <p className="font-vlg-sans text-base lg:text-[20px] leading-5 lg:leading-[24px] text-vgs-text-dark">
              {lang === 'VI' ? 'SỐ LIỆU THỰC TẾ' : 'FACTS & FIGURES'}
            </p>
            <p className="font-vlg-sans font-medium text-[24px] sm:text-[28px] lg:text-[32px] leading-[30px] sm:leading-[34px] lg:leading-[38px] tracking-[-0.2px] text-vgs-darker-red max-w-[644px]">
              {lang === 'VI'
                ? 'Những con số phản ánh một cộng đồng sinh viên đa dạng, thân thiện và luôn đồng hành cùng bạn.'
                : 'Numbers reflecting a diverse, friendly student community that is always with you.'}
            </p>
          </div>
          <div className="flex flex-col gap-4 items-end w-full">
            <div className="swiper w-full">
              <div
                ref={swiperRef}
                className="swiper-wrapper flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  WebkitOverflowScrolling: "touch",
                }}
              >
                <div className="swiper-slide snap-start !w-auto !h-auto">
                  <div className="relative bg-vgs-red flex flex-col gap-[111px] items-start h-[394px] w-[280px] sm:w-[310px] lg:w-[340px] shrink-0 rounded-sm overflow-clip px-5 py-4">
                    <div
                      className="absolute left-[40px] top-[191px] w-[287px] h-[247px] opacity-30 pointer-events-none"
                      aria-hidden="true"
                    >
                      <svg
                        className="absolute block size-full "
                        fill="none"
                        preserveAspectRatio="none"
                        viewBox="0 0 735.85 630.93"
                      >
                        <path
                          d="M456.268 3.03021L368.948 155.335C368.487 156.129 367.358 156.129 366.922 155.335L279.602 3.2096C278.243 0.826243 275.448 -0.326996 272.781 0.390575L4.43582 73.7878C0.486548 74.8642 -1.25728 79.5028 0.99944 82.9112L362.896 628.239C365.281 631.827 370.564 631.827 372.923 628.239L734.845 82.7318C737.102 79.3234 735.384 74.6848 731.409 73.6084L463.064 0.211182C460.422 -0.506389 457.602 0.64685 456.242 3.03021H456.268Z"
                          fill="white"
                        />
                        <path
                          d="M596.236 156.898L355.382 216.815C354.613 217.02 354.228 217.891 354.638 218.583L379.155 261.023C379.437 261.509 380.052 261.714 380.565 261.458L436.547 234.78L372.615 345.414L320.018 254.154C315.53 246.389 309.094 239.931 301.323 235.446L257.522 210.178L381.334 424.501C381.77 425.269 382.899 425.269 383.335 424.501L498.402 225.247C503.711 216.072 511.327 208.435 520.533 203.13L597.083 159.025C598.237 158.359 597.518 156.565 596.211 156.898H596.236Z"
                          className="fill-vgs-border-gray"
                        />
                        <path
                          d="M241.418 201.054L164.663 156.847C163.689 156.283 162.586 157.385 163.15 158.359L199.155 220.659C204.464 229.859 212.516 236.933 221.928 241.11L262.446 311.227C267.652 320.222 275.448 327.193 284.577 331.396L311.197 377.397C315.684 385.137 322.095 391.569 329.84 396.028L366.435 417.145L241.443 201.029L241.418 201.054Z"
                          className="fill-vgs-border-gray"
                        />
                      </svg>
                    </div>
                    <div className="relative z-10 flex flex-col gap-1 items-start text-white w-full max-w-[280px]">
                      <h4 className="font-vlg-sans font-semibold leading-tight tracking-[-0.2px] min-w-full">
                        {lang === 'VI' ? 'Chương trình 100% được thiết kế theo tiêu chuẩn quốc tế' : '100% programs designed to international standards'}
                      </h4>
                      <p className="font-vlg-sans text-[24px] leading-[30px] tracking-[-0.15px] w-full max-w-[269px]"></p>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide snap-start !w-auto !h-auto">
                  <div className="relative flex flex-col items-start h-[394px] w-[280px] sm:w-[310px] lg:w-[340px] shrink-0 rounded-sm overflow-clip px-5 py-4">
                    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                      <picture className="">
                        <img
                          alt=""
                          loading="lazy"
                          decoding="async"
                          data-nimg="fill"
                          className="object-cover w-full h-full"
                          sizes="(max-width: 1920px) 3840w"
                          src="https://vgs.edu.vn/api/media/file/stats-card-image2.jpg?2026-03-08T12%3A43%3A51.591Z"
                        />
                      </picture>
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.4) 40%, transparent 70%)",
                        }}
                      ></div>
                    </div>
                    <div className="relative z-10 flex flex-col gap-2">
                      <h4 className="font-vlg-sans font-bold text-[22px] leading-[26px] tracking-[-0.3px] text-white">
                        {lang === 'VI' ? 'Hơn 300 đối tác' : 'Over 300 partners'}
                      </h4>
                      <p className="font-vlg-sans text-[14px] leading-[18px] text-white/90">
                        {lang === 'VI' ? 'đồng kiến tạo chương trình học' : 'co-creating academic programs'}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide snap-start !w-auto !h-auto">
                  <div
                    className="flex flex-col justify-around h-[394px] w-[280px] sm:w-[310px] lg:w-[341px] shrink-0 rounded-sm overflow-clip px-5 py-5"
                    style={{ backgroundColor: "#FFD6D8" }}
                  >
                    <div className="pb-4">
                      <h4
                        className="font-vlg-sans font-semibold text-[20px] leading-[24px] tracking-[-0.2px]"
                        style={{ color: "#B91C1C" }}
                      >
                        {lang === 'VI' ? '95% sinh viên có việc làm sau tốt nghiệp' : '95% employed after graduation'}
                      </h4>
                    </div>
                    <div className="py-4" style={{ borderTop: "1px solid #B91C1C" }}>
                      <h4
                        className="font-vlg-sans font-semibold text-[20px] leading-[24px] tracking-[-0.2px]"
                        style={{ color: "#B91C1C" }}
                      >
                        {lang === 'VI' ? '6000+ sinh viên quốc tế' : '6000+ international students'}
                      </h4>
                    </div>
                    <div className="pt-4" style={{ borderTop: "1px solid #B91C1C" }}>
                      <h4
                        className="font-vlg-sans font-semibold text-[20px] leading-[24px] tracking-[-0.2px]"
                        style={{ color: "#B91C1C" }}
                      >
                        {lang === 'VI' ? '50% Sinh viên làm cho các công ty toàn cầu và đa quốc gia' : '50% students working for global/MNCs'}
                      </h4>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide !w-auto !h-auto">
                  <div className="relative bg-vgs-red flex flex-col gap-3 items-start h-[394px] w-[280px] sm:w-[310px] lg:w-[340px] shrink-0 rounded-sm overflow-clip px-5 py-4">
                    <img
                      src="https://vgs.edu.vn/stats-graphic.svg"
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                    />
                    <p className="relative z-10 font-vlg-sans text-[24px] leading-[30px] tracking-[-0.15px] text-white w-full max-w-[291px]">
                      {lang === 'VI' ? 'Khối ngành đẳng cấp quốc tế' : 'World-class faculties'}
                    </p>
                    <div className="relative z-10 flex flex-col items-start w-full ">
                      <h4 className="font-vlg-sans font-semibold leading-tight tracking-[-0.2px] text-white w-full whitespace-pre-wrap">
                        Performing Arts TOP 51 - 100
                      </h4>
                    </div>
                    <div className="relative z-10 flex flex-col items-start w-full border-t-[0.5px] border-white pt-3">
                      <h4 className="font-vlg-sans font-semibold leading-tight tracking-[-0.2px] text-white w-full whitespace-pre-wrap">
                        {lang === 'VI' ? 'Art & Design #69 Thế Giới' : 'Art & Design #69 Worldwide'}
                      </h4>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide !w-auto !h-auto">
                  <div className="relative flex flex-col items-start h-[394px] w-[280px] sm:w-[310px] lg:w-[340px] shrink-0 rounded-sm overflow-clip px-5 py-4 ">
                    <div
                      className="absolute inset-0 pointer-events-none rounded-sm overflow-hidden"
                      aria-hidden="true"
                    >
                      <img
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 object-cover object-left-top w-full h-full"
                        src="https://vgs.edu.vn/api/media/file/stats-card-image6.jpg?2026-03-08T12%3A44%3A00.685Z"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.7) 100%)",
                        }}
                      ></div>
                    </div>
                    <div className="relative z-10 flex flex-col gap-5 pt-2">
                      <div className="flex flex-col gap-1 items-start text-white w-full max-w-[280px]">
                        <h4 className="font-vlg-sans font-bold text-[24px] leading-tight tracking-[-0.2px] w-full">
                          {lang === 'VI' ? 'Hơn 200 phòng học' : 'Over 200 classrooms'}
                        </h4>
                        <h6 className="font-vlg-sans text-[15px] leading-snug tracking-[-0.15px] w-full max-w-[269px]"
                          dangerouslySetInnerHTML={{ __html: lang === 'VI' ? 'với hội trường sức chứa gần<br/>2000 người' : 'with halls capacity nearly<br/>2000 people' }}>
                        </h6>
                      </div>
                      <div className="flex flex-col gap-2 items-start text-white w-full max-w-[280px] border-t-[0.5px] border-white/50 pt-5">
                        <h4 className="font-vlg-sans font-bold text-[24px] leading-tight tracking-[-0.2px] w-full"
                          dangerouslySetInnerHTML={{ __html: lang === 'VI' ? '400 phòng thực<br/>hành - sáng tạo' : '400 practice<br/>creative rooms' }}>
                        </h4>
                        <h6 className="font-vlg-sans text-[15px] leading-snug tracking-[-0.15px] w-full max-w-[269px]"
                          dangerouslySetInnerHTML={{ __html: lang === 'VI' ? 'phát huy thế mạnh cơ sở vật chất<br/>chuẩn quốc tế' : 'promoting strengths in<br/>international standard facilities' }}>
                        </h6>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide !w-auto !h-auto">
                  <div className="bg-vgs-bg-gray flex flex-col items-start justify-between h-[394px] w-[280px] sm:w-[310px] lg:w-[340px] shrink-0 rounded-sm overflow-clip px-5 py-4">
                    <div className="flex flex-col gap-1 items-start w-full max-w-[280px]">
                      <h4 className="font-vlg-sans font-semibold leading-snug tracking-[-0.2px] text-black min-w-full">
                        {lang === 'VI' ? 'Gần 1 thập kỷ' : 'Nearly 1 decade'}
                      </h4>
                      <h6 className="font-vlg-sans text-[24px] leading-snug tracking-[-0.15px] text-black w-full max-w-[269px]">
                        {lang === 'VI' ? 'phát triển và đạt được kiểm định chuẩn Quốc tế' : 'developing and achieving International accreditation'}
                      </h6>
                    </div>
                    <div className="relative w-full h-[142px] mix-blend-multiply">
                      <div>
                        <picture className="">
                          <img
                            alt=""
                            loading="lazy"
                            width="1218"
                            height="520"
                            decoding="async"
                            data-nimg="1"
                            className="object-contain w-full h-full"
                            sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                            src="https://vgs.edu.vn/api/media/file/Screenshot%202026-03-21%20at%2010.01.58-1.png?2026-03-21T07%3A12%3A11.964Z"
                          />
                        </picture>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide !w-auto !h-auto">
                  <div className="relative flex flex-col items-start h-[394px] w-[280px] sm:w-[310px] lg:w-[340px] shrink-0 rounded-sm overflow-clip px-5 py-4">
                    <div
                      className="absolute inset-0 pointer-events-none rounded-sm overflow-hidden"
                      aria-hidden="true"
                    >
                      <img
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 object-cover object-left-top w-full h-full"
                        src="https://vgs.edu.vn/api/media/file/stats-card-image4.jpg?2026-03-08T12%3A43%3A56.041Z"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.7) 100%)",
                        }}
                      ></div>
                    </div>
                    <div className="relative z-10 flex flex-col justify-between h-full w-full pt-2">
                      <div className="flex flex-col gap-1 items-start text-white w-full max-w-[280px]">
                        <h4 className="font-vlg-sans font-bold text-[24px] leading-tight tracking-[-0.2px] w-full">
                          {lang === 'VI' ? 'Hạng 7 tại Việt Nam' : 'Ranked 7th in Vietnam'}
                        </h4>
                        <h6 className="font-vlg-sans text-[15px] leading-snug tracking-[-0.15px] w-full max-w-[269px]">
                          {lang === 'VI' ? 'Đại học phát triển bền vững' : 'Sustainable development university'}
                        </h6>
                      </div>
                      <div className="flex gap-2 items-center text-white w-full max-w-[280px]">
                        <div className="relative shrink-0 w-8 h-8 rounded-sm overflow-hidden bg-[#f0a53b]">
                          <img
                            alt="QS"
                            loading="lazy"
                            className="object-cover w-full h-full"
                            src="https://vgs.edu.vn/api/media/file/stats-vgs-badge.jpg?2026-03-08T12%3A44%3A02.698Z"
                          />
                        </div>
                        <h4 className="font-vlg-sans font-bold text-[14px] leading-tight tracking-[-0.2px] w-full">
                          QS Sustainability 2026
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide !w-auto !h-auto">
                  <div className="relative flex flex-col items-start h-[394px] w-[280px] sm:w-[310px] lg:w-[340px] shrink-0 rounded-sm overflow-clip px-5 py-4">
                    <div
                      className="absolute inset-0 pointer-events-none rounded-sm overflow-hidden"
                      aria-hidden="true"
                    >
                      <img
                        alt=""
                        loading="lazy"
                        className="absolute inset-0 object-cover object-left-top w-full h-full"
                        src="https://vgs.edu.vn/api/media/file/stats-card-image5.jpg?2026-03-08T12%3A43%3A58.219Z"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 40%, rgba(0,0,0,0.7) 100%)",
                        }}
                      ></div>
                    </div>
                    <div className="relative z-10 flex flex-col justify-between h-full w-full pt-2">
                      <div className="flex flex-col gap-1 items-start text-white w-full max-w-[280px]">
                        <h4 className="font-vlg-sans font-bold text-[24px] leading-tight tracking-[-0.2px] w-full">
                          {lang === 'VI' ? 'Hạng 199 Châu Á' : 'Ranked 199 in Asia'}
                        </h4>
                        <h6 className="font-vlg-sans text-[15px] leading-snug tracking-[-0.15px] w-full max-w-[269px]"
                          dangerouslySetInnerHTML={{ __html: lang === 'VI' ? 'Đại học hàng đầu châu Á về Danh<br/>tiếng học thuật' : 'Top university in Asia for<br/>Academic reputation' }}>
                        </h6>
                      </div>
                      <div className="flex gap-2 items-center text-white w-full max-w-[280px]">
                        <div className="relative shrink-0 w-8 h-8 rounded-sm overflow-hidden bg-[#f0a53b]">
                          <img
                            alt="QS"
                            loading="lazy"
                            className="object-cover w-full h-full"
                            src="https://vgs.edu.vn/api/media/file/stats-vgs-badge.jpg?2026-03-08T12%3A44%3A02.698Z"
                          />
                        </div>
                        <h4 className="font-vlg-sans font-bold text-[14px] leading-tight tracking-[-0.2px] w-full">
                          QS Ranking 2026
                        </h4>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between w-16 ml-auto mt-2 mr-4 lg:mr-0">
                <button
                  onClick={scrollLeft}
                  type="button"
                  className="stats-swiper-prev h-[33px] w-[24px] flex items-center justify-center disabled:opacity-30 transition-opacity hover:opacity-70"
                  aria-label="Scroll left"
                >
                  <svg width="21" height="16" viewBox="0 0 21 16" fill="none" className="rotate-90">
                    <path
                      d="M9.38229 15.2639L0.277172 2.36502C-0.424207 1.3714 0.286396 0 1.50263 0H10.6754H19.7129C20.9291 0 21.6397 1.3714 20.9383 2.36502L11.8332 15.2639C11.2356 16.1106 9.97992 16.1106 9.38229 15.2639Z"
                      className="fill-vgs-border-gray"
                    />
                  </svg>
                </button>
                <button
                  onClick={scrollRight}
                  type="button"
                  className="stats-swiper-next h-[33px] w-[24px] flex items-center justify-center disabled:opacity-30 transition-opacity hover:opacity-70"
                  aria-label="Scroll right"
                >
                  <svg
                    width="21"
                    height="16"
                    viewBox="0 0 21 16"
                    fill="none"
                    className="-rotate-90"
                  >
                    <path
                      d="M9.38229 15.2639L0.277172 2.36502C-0.424207 1.3714 0.286396 0 1.50263 0H10.6754H19.7129C20.9291 0 21.6397 1.3714 20.9383 2.36502L11.8332 15.2639C11.2356 16.1106 9.97992 16.1106 9.38229 15.2639Z"
                      className="fill-vgs-border-gray"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StatsBlock;
