import React, { useEffect, useRef } from "react";

const StaffBlock = () => {
  return (
    <>
      <section className="relative bg-vgs-light-gray " id="section-staff-learning">
        <div className="lg:hidden flex flex-col">
          <div className="relative w-full aspect-[16/9]">
            <div>
              <picture className="">
                <img
                  alt=""
                  loading="lazy"
                  width="1440"
                  height="888"
                  decoding="async"
                  data-nimg="1"
                  className="object-cover w-full h-full"
                  sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                  src="https://vgs.edu.vn/api/media/file/staff-hero.jpg?2026-03-15T02%3A35%3A18.430Z"
                />
              </picture>
            </div>
          </div>
          <div className="flex flex-col gap-6 items-center text-center px-6 py-10">
            <p className="font-vlg-sans text-[20px] leading-6 tracking-[0px] text-vgs-text-dark">
              HỌC TẬP TRONG PHÒNG THÍ NGHIỆM
            </p>
            <h2 className="font-vlg-sans font-medium text-[28px] leading-[34px] tracking-[-0.2px] text-vgs-darker-red whitespace-pre-line">
              Trái tim của VGS là Trung tâm Tác động Toàn cầu &amp; Đổi mới Sáng tạo.
            </h2>
            <p className="font-vlg-grotesk text-[14px] leading-5 tracking-[0.2px] text-black max-w-[406px]">
              Một không gian liên ngành nơi sinh viên tạo mẫu giải pháp thực tế cho các thách thức
              thực tiễn. Ý tưởng không chỉ được đánh giá theo lý thuyết — mà còn theo tính khả thi,
              khả năng thực thi và tác động.
            </p>
          </div>
          <div className="px-6 pb-10">
            <div className="swiper">
              <div
                className="swiper-wrapper flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                  WebkitOverflowScrolling: "touch",
                }}
              >
                <div className="swiper-slide snap-start shrink-0 !w-auto !h-auto">
                  <div className="relative overflow-hidden rounded-sm shadow-sm group  w-[280px] h-[220px]">
                    <div>
                      <picture className="">
                        <img
                          alt=""
                          loading="lazy"
                          width="1450"
                          height="872"
                          decoding="async"
                          data-nimg="1"
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                          src="https://vgs.edu.vn/api/media/file/staff-gallery-1.jpg?2026-03-08T12%3A44%3A19.061Z"
                        />
                      </picture>
                    </div>
                    <div className="absolute -bottom-0.5 left-0 bg-[rgba(14,14,14,0.4)] px-3 py-1.5">
                      <p className="font-vlg-grotesk text-[14px] leading-normal tracking-[0.2px] text-white">
                        Cơ sở vật chất đạt chuẩn Quốc Tế
                      </p>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide !w-auto !h-auto">
                  <div className="relative overflow-hidden rounded-sm shadow-sm group  w-[280px] h-[220px]">
                    <div>
                      <picture className="">
                        <img
                          alt=""
                          loading="lazy"
                          width="261"
                          height="261"
                          decoding="async"
                          data-nimg="1"
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                          src="https://vgs.edu.vn/api/media/file/staff-gallery-2.jpg?2026-03-08T12%3A44%3A20.879Z"
                        />
                      </picture>
                    </div>
                    <div className="absolute -bottom-0.5 left-0 bg-[rgba(14,14,14,0.4)] px-3 py-1.5">
                      <p className="font-vlg-grotesk text-[14px] leading-normal tracking-[0.2px] text-white">
                        Thực hiện các dự án gắn liền với hoạt động thực tiễn của doanh nghiệp
                      </p>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide !w-auto !h-auto">
                  <div className="relative overflow-hidden rounded-sm shadow-sm group  w-[280px] h-[220px]">
                    <div>
                      <picture className="">
                        <img
                          alt=""
                          loading="lazy"
                          width="257"
                          height="343"
                          decoding="async"
                          data-nimg="1"
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                          src="https://vgs.edu.vn/api/media/file/staff-gallery-3.png?2026-03-08T13%3A00%3A05.096Z"
                        />
                      </picture>
                    </div>
                    <div className="absolute -bottom-0.5 left-0 bg-[rgba(14,14,14,0.4)] px-3 py-1.5">
                      <p className="font-vlg-grotesk text-[14px] leading-normal tracking-[0.2px] text-white">
                        Thực hành chuyên môn cùng với Giảng Viên{" "}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide !w-auto !h-auto">
                  <div className="relative overflow-hidden rounded-sm shadow-sm group  w-[280px] h-[220px]">
                    <div>
                      <picture className="">
                        <img
                          alt=""
                          loading="lazy"
                          width="261"
                          height="261"
                          decoding="async"
                          data-nimg="1"
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                          src="https://vgs.edu.vn/api/media/file/staff-gallery-5.jpg?2026-03-08T12%3A44%3A26.380Z"
                        />
                      </picture>
                    </div>
                    <div className="absolute -bottom-0.5 left-0 bg-[rgba(14,14,14,0.4)] px-3 py-1.5">
                      <p className="font-vlg-grotesk text-[14px] leading-normal tracking-[0.2px] text-white">
                        Tham gia các hội thảo chuyên môn hằng năm
                      </p>
                    </div>
                  </div>
                </div>
                <div className="swiper-slide !w-auto !h-auto">
                  <div className="relative overflow-hidden rounded-sm shadow-sm group  w-[280px] h-[220px]">
                    <div>
                      <picture className="">
                        <img
                          alt=""
                          loading="lazy"
                          width="440"
                          height="252"
                          decoding="async"
                          data-nimg="1"
                          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                          src="https://vgs.edu.vn/api/media/file/staff-gallery-4.jpg?2026-03-08T12%3A44%3A24.582Z"
                        />
                      </picture>
                    </div>
                    <div className="absolute -bottom-0.5 left-0 bg-[rgba(14,14,14,0.4)] px-3 py-1.5">
                      <p className="font-vlg-grotesk text-[14px] leading-normal tracking-[0.2px] text-white">
                        Làm việc liên ngành, Tham gia dự án thực tế từ doanh nghiệp
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg:block container ">
          <div className="relative w-full  mx-auto aspect-[1440/1178] overflow-hidden">
            <div
              className="absolute overflow-hidden left-[29.65%] top-[10.95%] w-[40.76%] h-[29.03%]"
              data-aos="zoom-in-up"
              data-aos-duration="200"
            >
              <div>
                <picture className="">
                  <img
                    alt=""
                    loading="lazy"
                    width="1440"
                    height="888"
                    decoding="async"
                    data-nimg="1"
                    className="object-cover w-full h-full"
                    sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                    src="https://vgs.edu.vn/api/media/file/staff-hero.jpg?2026-03-15T02%3A35%3A18.430Z"
                  />
                </picture>
              </div>
            </div>
            <div className="absolute flex flex-col gap-6 items-center text-center left-[29.65%] top-[46.86%] w-[40.7%]">
              <div className="flex flex-col gap-0.5 items-center">
                <p className="font-vlg-sans text-[20px] leading-6 tracking-[0px] text-vgs-text-dark">
                  HỌC TẬP TRONG PHÒNG THÍ NGHIỆM
                </p>
                <h2 className="font-vlg-sans font-medium text-[32px] leading-[38px] tracking-[-0.2px] text-vgs-darker-red whitespace-pre-line">
                  Trái tim của VGS là Trung tâm Tác động Toàn cầu &amp; Đổi mới Sáng tạo.
                </h2>
              </div>
              <p className="font-vlg-grotesk text-[14px] leading-5 tracking-[0.2px] text-black max-w-[406px]">
                Một không gian liên ngành nơi sinh viên tạo mẫu giải pháp thực tế cho các thách thức
                thực tiễn. Ý tưởng không chỉ được đánh giá theo lý thuyết — mà còn theo tính khả
                thi, khả năng thực thi và tác động.
              </p>
            </div>
            <div
              gallery-id="gallery-0"
              data-aos="zoom-in-up"
              data-aos-once="false"
              data-aos-duration="800"
              data-aos-mirror="true"
              data-aos-delay="0"
              className="gallery-item absolute left-[4.93%] top-[20.54%] w-[17.85%] h-[29.03%]"
            >
              <div className="relative overflow-hidden rounded-sm shadow-sm group  block h-auto min-h-20 bg-blue-300">
                <div>
                  <picture className="">
                    <img
                      alt=""
                      loading="lazy"
                      width="1450"
                      height="872"
                      decoding="async"
                      data-nimg="1"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/staff-gallery-1.jpg?2026-03-08T12%3A44%3A19.061Z"
                    />
                  </picture>
                </div>
                <div className="absolute -bottom-0.5 left-0 bg-[rgba(14,14,14,0.4)] px-3 py-1.5">
                  <p className="font-vlg-grotesk text-[14px] leading-normal tracking-[0.2px] text-white">
                    Cơ sở vật chất đạt chuẩn Quốc Tế
                  </p>
                </div>
              </div>
            </div>
            <div
              gallery-id="gallery-1"
              data-aos="zoom-in-up"
              data-aos-once="false"
              data-aos-duration="800"
              data-aos-mirror="true"
              data-aos-delay="150"
              className="gallery-item absolute left-[77.15%] top-[24.70%] w-[18.13%] h-[22.16%]"
            >
              <div className="relative overflow-hidden rounded-sm shadow-sm group  block h-auto min-h-20 bg-blue-300">
                <div>
                  <picture className="">
                    <img
                      alt=""
                      loading="lazy"
                      width="261"
                      height="261"
                      decoding="async"
                      data-nimg="1"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/staff-gallery-2.jpg?2026-03-08T12%3A44%3A20.879Z"
                    />
                  </picture>
                </div>
                <div className="absolute -bottom-0.5 left-0 bg-[rgba(14,14,14,0.4)] px-3 py-1.5">
                  <p className="font-vlg-grotesk text-[14px] leading-normal tracking-[0.2px] text-white">
                    Thực hiện các dự án gắn liền với hoạt động thực tiễn của doanh nghiệp
                  </p>
                </div>
              </div>
            </div>
            <div
              gallery-id="gallery-2"
              data-aos="zoom-in-up"
              data-aos-once="false"
              data-aos-duration="800"
              data-aos-mirror="true"
              data-aos-delay="300"
              className="gallery-item absolute left-[8.54%] top-[58.74%] w-[18.13%] h-[22.16%]"
            >
              <div className="relative overflow-hidden rounded-sm shadow-sm group  block h-auto min-h-20 bg-blue-300">
                <div>
                  <picture className="">
                    <img
                      alt=""
                      loading="lazy"
                      width="257"
                      height="343"
                      decoding="async"
                      data-nimg="1"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/staff-gallery-3.png?2026-03-08T13%3A00%3A05.096Z"
                    />
                  </picture>
                </div>
                <div className="absolute -bottom-0.5 left-0 bg-[rgba(14,14,14,0.4)] px-3 py-1.5">
                  <p className="font-vlg-grotesk text-[14px] leading-normal tracking-[0.2px] text-white">
                    Thực hành chuyên môn cùng với Giảng Viên{" "}
                  </p>
                </div>
              </div>
            </div>
            <div
              gallery-id="gallery-3"
              data-aos="zoom-in-up"
              data-aos-once="false"
              data-aos-duration="800"
              data-aos-mirror="true"
              data-aos-delay="450"
              className="gallery-item absolute left-[73.33%] top-[55.26%] w-[17.85%] h-[29.03%]"
            >
              <div className="relative overflow-hidden rounded-sm shadow-sm group  block h-auto min-h-20 bg-blue-300">
                <div>
                  <picture className="">
                    <img
                      alt=""
                      loading="lazy"
                      width="261"
                      height="261"
                      decoding="async"
                      data-nimg="1"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/staff-gallery-5.jpg?2026-03-08T12%3A44%3A26.380Z"
                    />
                  </picture>
                </div>
                <div className="absolute -bottom-0.5 left-0 bg-[rgba(14,14,14,0.4)] px-3 py-1.5">
                  <p className="font-vlg-grotesk text-[14px] leading-normal tracking-[0.2px] text-white">
                    Tham gia các hội thảo chuyên môn hằng năm
                  </p>
                </div>
              </div>
            </div>
            <div
              gallery-id="gallery-4"
              data-aos="zoom-in-up"
              data-aos-once="false"
              data-aos-duration="800"
              data-aos-mirror="true"
              data-aos-delay="600"
              className="gallery-item absolute left-[34.72%] bottom-16 top-auto top22-[68.25%] w-[30.56%] h2-[21.31%]"
            >
              <div className="relative overflow-hidden rounded-sm shadow-sm group  block h-auto min-h-20 bg-blue-300">
                <div>
                  <picture className="">
                    <img
                      alt=""
                      loading="lazy"
                      width="440"
                      height="252"
                      decoding="async"
                      data-nimg="1"
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/staff-gallery-4.jpg?2026-03-08T12%3A44%3A24.582Z"
                    />
                  </picture>
                </div>
                <div className="absolute -bottom-0.5 left-0 bg-[rgba(14,14,14,0.4)] px-3 py-1.5">
                  <p className="font-vlg-grotesk text-[14px] leading-normal tracking-[0.2px] text-white">
                    Làm việc liên ngành, Tham gia dự án thực tế từ doanh nghiệp
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StaffBlock;
