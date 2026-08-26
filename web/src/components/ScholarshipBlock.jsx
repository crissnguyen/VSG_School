import React, { useEffect, useRef } from "react";
import { useLanguage } from '../contexts/LanguageContext';

const ScholarshipBlock = () => {
  const { lang } = useLanguage();
  return (
    <>
      <section className="relative overflow-hidden bg-vgs-red lg:h-[490px]">
        <img
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          data-nimg="fill"
          className="pointer-events-none absolute top-0 max-h-[300px] lg:relative lg:max-h-none object-cover "
          style={{
            position: "absolute",
            height: "100%",
            width: "100%",
            left: "0",
            top: "0",
            right: "0",
            bottom: "0",
            color: "transparent",
          }}
          src="https://vgs.edu.vn/overlay-147.svg"
        />
        <div className="section-content container relative lg:h-[490px] flex flex-col lg:flex-row ">
          <div
            className="relative left-1/2 -translate-x-2/3 h-[300px] z-[3] lg:absolute lg:translate-x-0 lg:left-[266px] lg:w-[559px] lg:h-[703px]"
            data-aos="fade-right"
            data-aos-duration="500"
          >
            <div>
              <picture className="">
                <img
                  alt=""
                  loading="lazy"
                  width="1567"
                  height="1972"
                  decoding="async"
                  data-nimg="1"
                  className="object-cover w-auto mx-auto h-[300px] lg:h-[703px]"
                  sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                  src="https://vgs.edu.vn/api/media/file/e73499d47d7cddb14000824fe3d7e85793270280.png?2026-03-08T13%3A12%3A00.753Z"
                />
              </picture>
            </div>
          </div>
          <div className="lg:hidden relative z-10 flex flex-col gap-5 px-4 py-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-0.5">
                <p className="font-vlg-grotesk text-base leading-6 tracking-[0.2px] text-white">
                  {lang === 'VI' ? 'HỌC BỔNG VGS' : 'VGS SCHOLARSHIPS'}
                </p>
                <h2 className="font-vlg-sans font-medium text-xl leading-7 tracking-[-0.2px] text-white">
                  {lang === 'VI' ? 'VGS cung cấp Học bổng Tài năng Toàn cầu và Học bổng Thành tích cho thế hệ sinh viên tài năng' : 'VGS offers Global Talent and Merit Scholarships for the next generation of talented students'}
                </h2>
              </div>
              <p className="font-vlg-grotesk text-sm leading-5 tracking-[0.2px] text-white">
                {lang === 'VI' ? 'Chúng tôi tìm kiếm sinh viên có tiềm năng học thuật, năng lực tiếng Anh, tố chất lãnh đạo, sự tò mò trí tuệ và cam kết tạo tác động' : 'We look for students with academic potential, English proficiency, leadership qualities, intellectual curiosity, and a commitment to making an impact'}
              </p>
            </div>
            <a
              onClick={(e) => e.preventDefault()}
              href="https://vgs.edu.vn/vi/news/cng-b-hc-bng-tinh-hoa-elite-program-2026"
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
                {lang === 'VI' ? 'Đăng ký ngay' : 'Apply Now'}
              </span>
            </a>
          </div>
          <div
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 flex-col gap-8 items-start pt-7 pb-8 px-8 w-[584px] z-10"
            data-aos="slide-up"
            data-aos-duration="500"
          >
            <div className="flex flex-col gap-6 text-white w-[454px]">
              <div className="flex flex-col gap-0.5">
                <p className="font-vlg-grotesk text-lg leading-7 tracking-[0.2px]">{lang === 'VI' ? 'HỌC BỔNG VGS' : 'VGS SCHOLARSHIPS'}</p>
                <h2 className="font-vlg-sans font-medium text-[32px] leading-[38px] tracking-[-0.2px] whitespace-pre-line">
                  {lang === 'VI' ? 'VGS cung cấp Học bổng Tài năng Toàn cầu và Học bổng Thành tích cho thế hệ sinh viên tài năng' : 'VGS offers Global Talent and Merit Scholarships for the next generation of talented students'}
                </h2>
              </div>
              <p className="font-vlg-grotesk text-sm leading-5 tracking-[0.2px] w-[437px] whitespace-pre-wrap">
                {lang === 'VI' ? 'Chúng tôi tìm kiếm sinh viên có tiềm năng học thuật, năng lực tiếng Anh, tố chất lãnh đạo, sự tò mò trí tuệ và cam kết tạo tác động' : 'We look for students with academic potential, English proficiency, leadership qualities, intellectual curiosity, and a commitment to making an impact'}
              </p>
            </div>
            <a
              onClick={(e) => e.preventDefault()}
              href="https://vgs.edu.vn/vi/news/cng-b-hc-bng-tinh-hoa-elite-program-2026"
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
                {lang === 'VI' ? 'Đăng ký ngay' : 'Apply Now'}
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default ScholarshipBlock;
