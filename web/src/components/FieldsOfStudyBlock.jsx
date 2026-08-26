import React, { useEffect, useRef } from "react";
import { useLanguage } from '../contexts/LanguageContext';

const FieldsOfStudyBlock = () => {
  const { lang } = useLanguage();
  return (
    <>
      <style>{`
        .fields-wave {
          left: 0;
          transform: translateX(-809px);
          transition: transform 700ms cubic-bezier(0.25, 0.1, 0.25, 1);
          will-change: transform;
        }
        .group:hover .fields-wave {
          transform: translateX(-301px);
        }
      `}</style>
      <section className="bg-vgs-bg-gray">
        <div className="container flex flex-col items-center gap-6 lg:gap-10 pt-16 lg:pt-24 xl:pt-32 pb-16 lg:pb-32 xl:pb-40 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-0.5 text-center max-w-[670px] xl:max-w-4xl">
            <h6 className="font-vlg-sans text-base lg:text-xl leading-5 lg:leading-6 text-vgs-text-dark">
              {lang === 'VI' ? 'LĨNH VỰC ĐÀO TẠO' : 'FIELDS OF STUDY'}
            </h6>
            <h4 className="font-vlg-sans font-medium tracking-[-0.2px] text-vgs-darker-red">
              {lang === 'VI' ? 'VGS định hướng đào tạo liên ngành, gắn với nhu cầu toàn cầu và chiến lược phát triển của Việt Nam.' : 'VGS focuses on interdisciplinary training, associated with global needs and Vietnam\'s development strategy.'}
            </h4>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 w-full lg:gap-6">
            <div className="lg:hidden relative flex flex-col w-full overflow-hidden rounded-sm bg-white">
              <svg className="absolute top-0 left-0 w-4 h-6 z-10" fill="none" viewBox="0 0 16 24">
                <path d="M0 0H16L0 24V0Z" fill="#D50032" />
              </svg>
              <div className="flex items-center h-[148px] w-full">
                <div className="flex flex-col h-full justify-between pl-3 pr-2 py-2 w-1/2 max-w-96 shrink-0">
                  <h3 className="font-vlg-sans font-normal text-[24px] leading-[30px] tracking-[-0.3px] text-vgs-text-dark">
                    {lang === 'VI' ? 'Kinh doanh - Quản lý' : 'Business - Management'}
                  </h3>
                  <button type="button" className="flex items-center text-vgs-red">
                    <span className="font-vlg-grotesk font-bold text-[16px] leading-[22px] tracking-[-0.18px]">
                      See more
                    </span>
                    <svg
                      className="shrink-0 size-6 transition-transform duration-300 "
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M7 10L12 15L17 10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="relative flex-1 h-full min-w-0 overflow-hidden rounded-sm">
                  <div>
                    <picture className="">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                        src="https://vgs.edu.vn/api/media/file/GIK%20-02899.JPG?2026-03-18T16%3A22%3A50.601Z"
                      />
                    </picture>
                  </div>
                </div>
              </div>
              <div
                className="overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out grid"
                style={{ gridTemplateRows: "0fr" }}
              >
                <div className="min-h-0">
                  <div className="relative bg-vgs-darker-red px-5 py-4 flex flex-col gap-4 w-full">
                    <svg
                      className="absolute top-0 right-0 w-[55px] h-[83px]"
                      fill="none"
                      viewBox="0 0 55 83"
                    >
                      <path d="M55 0L55 83L0 0L55 0Z" fill="#D50032" />
                    </svg>
                    <p className="font-vlg-grotesk font-normal text-[14px] leading-[20px] tracking-[0.2px] text-white">
                      {lang === 'VI' ? 'Ươm mầm tinh thần doanh nhân, từ ý tưởng đến thực thi, với hệ sinh thái khởi nghiệp kết nối doanh nghiệp và nhà đầu tư.' : 'Nurturing entrepreneurship, from idea to execution, with a startup ecosystem connecting businesses and investors.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="hidden lg:flex group relative min-h-[288px] lg:aspect-[682/288] w-full overflow-hidden bg-white pl-6 cursor-pointer transition-colors duration-500 hover:bg-vgs-bg-gray"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="0"
            >
              <div className="absolute top-0 right-0 bottom-0 w-1/2 pointer-events-none z-[1]">
                <div className="w-full h-full">
                  <picture className="block w-full h-full">
                    <img
                      alt=""
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="object-cover w-full h-full"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/GIK%20-02899.JPG?2026-03-18T16%3A22%3A50.601Z"
                    />
                  </picture>
                </div>
              </div>
              <div
                className="fields-wave absolute top-0 h-[288px] w-[846px] pointer-events-none -scale-y-100 z-[2]"
                aria-hidden="true"
              >
                <img
                  src="https://vgs.edu.vn/fields-wave-hover.svg"
                  alt=""
                  className="absolute inset-0 w-full h-full"
                  draggable="false"
                />
              </div>
              <div className="relative flex flex-col gap-4 h-full items-start justify-end py-6 w-1/2 max-w-94 shrink-0 group-hover:justify-center z-[3]">
                <h3 className="font-vlg-sans text-3xl xl:text-4xl 2xl:text-[40px] max-w-[80%] group-hover:max-w-3/2 tracking-[-0.3px] text-vgs-text-dark transition-colors duration-500 group-hover:text-white text-balance">
                  {lang === 'VI' ? 'Kinh doanh - Quản lý' : 'Business - Management'}
                </h3>
                <div className="w-full overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] h-0 group-hover:h-[142px]">
                  <p className="font-vlg-grotesk text-[14px] leading-[20px] tracking-[0.2px] text-vgs-text-dark transition-colors duration-500 max-w-[307px] group-hover:text-white">
                    {lang === 'VI' ? 'Ươm mầm tinh thần doanh nhân, từ ý tưởng đến thực thi, với hệ sinh thái khởi nghiệp kết nối doanh nghiệp và nhà đầu tư.' : 'Nurturing entrepreneurship, from idea to execution, with a startup ecosystem connecting businesses and investors.'}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:hidden relative flex flex-col w-full overflow-hidden rounded-sm bg-white">
              <svg className="absolute top-0 left-0 w-4 h-6 z-10" fill="none" viewBox="0 0 16 24">
                <path d="M0 0H16L0 24V0Z" fill="#D50032" />
              </svg>
              <div className="flex items-center h-[148px] w-full">
                <div className="flex flex-col h-full justify-between pl-3 pr-2 py-2 w-1/2 max-w-96 shrink-0">
                  <h3 className="font-vlg-sans font-normal text-[24px] leading-[30px] tracking-[-0.3px] text-vgs-text-dark">
                    {lang === 'VI' ? 'Truyền Thông' : 'Communications'}
                  </h3>
                  <button type="button" className="flex items-center text-vgs-red">
                    <span className="font-vlg-grotesk font-bold text-[16px] leading-[22px] tracking-[-0.18px]">
                      See more
                    </span>
                    <svg
                      className="shrink-0 size-6 transition-transform duration-300 "
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M7 10L12 15L17 10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="relative flex-1 h-full min-w-0 overflow-hidden rounded-sm">
                  <div>
                    <picture className="">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                        src="https://vgs.edu.vn/api/media/file/_VLU1584.jpg?2026-05-28T07%3A33%3A29.364Z"
                      />
                    </picture>
                  </div>
                </div>
              </div>
              <div
                className="overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out grid"
                style={{ gridTemplateRows: "0fr" }}
              >
                <div className="min-h-0">
                  <div className="relative bg-vgs-darker-red px-5 py-4 flex flex-col gap-4 w-full">
                    <svg
                      className="absolute top-0 right-0 w-[55px] h-[83px]"
                      fill="none"
                      viewBox="0 0 55 83"
                    >
                      <path d="M55 0L55 83L0 0L55 0Z" fill="#D50032" />
                    </svg>
                    <p className="font-vlg-grotesk font-normal text-[14px] leading-[20px] tracking-[0.2px] text-white">
                      {lang === 'VI' ? 'Lĩnh vực đào tạo về sáng tạo nội dung, xây dựng thương hiệu, quảng bá hình ảnh và kết nối cộng đồng thông qua các nền tảng truyền thông hiện đại.' : 'Training field in content creation, branding, image promotion, and community connection through modern media platforms.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="hidden lg:flex group relative min-h-[288px] lg:aspect-[682/288] w-full overflow-hidden bg-white pl-6 cursor-pointer transition-colors duration-500 hover:bg-vgs-bg-gray"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="100"
            >
              <div className="absolute top-0 right-0 bottom-0 w-1/2 pointer-events-none z-[1]">
                <div className="w-full h-full">
                  <picture className="block w-full h-full">
                    <img
                      alt=""
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="object-cover w-full h-full"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/_VLU1584.jpg?2026-05-28T07%3A33%3A29.364Z"
                    />
                  </picture>
                </div>
              </div>
              <div
                className="fields-wave absolute top-0 h-[288px] w-[846px] pointer-events-none -scale-y-100 z-[2]"
                aria-hidden="true"
              >
                <img
                  src="https://vgs.edu.vn/fields-wave-hover.svg"
                  alt=""
                  className="absolute inset-0 w-full h-full"
                  draggable="false"
                />
              </div>
              <div className="relative flex flex-col gap-4 h-full items-start justify-end py-6 w-1/2 max-w-94 shrink-0 group-hover:justify-center z-[3]">
                <h3 className="font-vlg-sans text-3xl xl:text-4xl 2xl:text-[40px] max-w-[80%] group-hover:max-w-3/2 tracking-[-0.3px] text-vgs-text-dark transition-colors duration-500 group-hover:text-white text-balance">
                  {lang === 'VI' ? 'Truyền Thông' : 'Communications'}
                </h3>
                <div className="w-full overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] h-0 group-hover:h-[142px]">
                  <p className="font-vlg-grotesk text-[14px] leading-[20px] tracking-[0.2px] text-vgs-text-dark transition-colors duration-500 max-w-[307px] group-hover:text-white">
                    {lang === 'VI' ? 'Lĩnh vực đào tạo về sáng tạo nội dung, xây dựng thương hiệu, quảng bá hình ảnh và kết nối cộng đồng thông qua các nền tảng truyền thông hiện đại.' : 'Training field in content creation, branding, image promotion, and community connection through modern media platforms.'}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:hidden relative flex flex-col w-full overflow-hidden rounded-sm bg-white">
              <svg className="absolute top-0 left-0 w-4 h-6 z-10" fill="none" viewBox="0 0 16 24">
                <path d="M0 0H16L0 24V0Z" fill="#D50032" />
              </svg>
              <div className="flex items-center h-[148px] w-full">
                <div className="flex flex-col h-full justify-between pl-3 pr-2 py-2 w-1/2 max-w-96 shrink-0">
                  <h3 className="font-vlg-sans font-normal text-[24px] leading-[30px] tracking-[-0.3px] text-vgs-text-dark">
                    {lang === 'VI' ? 'Công Nghệ - Kỹ Thuật' : 'Technology - Engineering'}
                  </h3>
                  <button type="button" className="flex items-center text-vgs-red">
                    <span className="font-vlg-grotesk font-bold text-[16px] leading-[22px] tracking-[-0.18px]">
                      See more
                    </span>
                    <svg
                      className="shrink-0 size-6 transition-transform duration-300 "
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M7 10L12 15L17 10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="relative flex-1 h-full min-w-0 overflow-hidden rounded-sm">
                  <div>
                    <picture className="">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                        src="https://vgs.edu.vn/api/media/file/dd910d4e36ae6922536416bbca025898cf56b669.jpg?2026-03-08T12%3A43%3A08.727Z"
                      />
                    </picture>
                  </div>
                </div>
              </div>
              <div
                className="overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out grid"
                style={{ gridTemplateRows: "0fr" }}
              >
                <div className="min-h-0">
                  <div className="relative bg-vgs-darker-red px-5 py-4 flex flex-col gap-4 w-full">
                    <svg
                      className="absolute top-0 right-0 w-[55px] h-[83px]"
                      fill="none"
                      viewBox="0 0 55 83"
                    >
                      <path d="M55 0L55 83L0 0L55 0Z" fill="#D50032" />
                    </svg>
                    <p className="font-vlg-grotesk font-normal text-[14px] leading-[20px] tracking-[0.2px] text-white">
                      {lang === 'VI' ? 'Trang bị kiến thức công nghệ tiên tiến, từ trí tuệ nhân tạo đến khoa học dữ liệu, chuẩn bị cho nền kinh tế số toàn cầu.' : 'Equipping with advanced technology knowledge, from artificial intelligence to data science, preparing for the global digital economy.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="hidden lg:flex group relative min-h-[288px] lg:aspect-[682/288] w-full overflow-hidden bg-white pl-6 cursor-pointer transition-colors duration-500 hover:bg-vgs-bg-gray"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="200"
            >
              <div className="absolute top-0 right-0 bottom-0 w-1/2 pointer-events-none z-[1]">
                <div className="w-full h-full">
                  <picture className="block w-full h-full">
                    <img
                      alt=""
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="object-cover w-full h-full"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/dd910d4e36ae6922536416bbca025898cf56b669.jpg?2026-03-08T12%3A43%3A08.727Z"
                    />
                  </picture>
                </div>
              </div>
              <div
                className="fields-wave absolute top-0 h-[288px] w-[846px] pointer-events-none -scale-y-100 z-[2]"
                aria-hidden="true"
              >
                <img
                  src="https://vgs.edu.vn/fields-wave-hover.svg"
                  alt=""
                  className="absolute inset-0 w-full h-full"
                  draggable="false"
                />
              </div>
              <div className="relative flex flex-col gap-4 h-full items-start justify-end py-6 w-1/2 max-w-94 shrink-0 group-hover:justify-center z-[3]">
                <h3 className="font-vlg-sans text-3xl xl:text-4xl 2xl:text-[40px] max-w-[80%] group-hover:max-w-3/2 tracking-[-0.3px] text-vgs-text-dark transition-colors duration-500 group-hover:text-white text-balance">
                  {lang === 'VI' ? 'Công Nghệ - Kỹ Thuật' : 'Technology - Engineering'}
                </h3>
                <div className="w-full overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] h-0 group-hover:h-[142px]">
                  <p className="font-vlg-grotesk text-[14px] leading-[20px] tracking-[0.2px] text-vgs-text-dark transition-colors duration-500 max-w-[307px] group-hover:text-white">
                    {lang === 'VI' ? 'Trang bị kiến thức công nghệ tiên tiến, từ trí tuệ nhân tạo đến khoa học dữ liệu, chuẩn bị cho nền kinh tế số toàn cầu.' : 'Equipping with advanced technology knowledge, from artificial intelligence to data science, preparing for the global digital economy.'}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:hidden relative flex flex-col w-full overflow-hidden rounded-sm bg-white">
              <svg className="absolute top-0 left-0 w-4 h-6 z-10" fill="none" viewBox="0 0 16 24">
                <path d="M0 0H16L0 24V0Z" fill="#D50032" />
              </svg>
              <div className="flex items-center h-[148px] w-full">
                <div className="flex flex-col h-full justify-between pl-3 pr-2 py-2 w-1/2 max-w-96 shrink-0">
                  <h3 className="font-vlg-sans font-normal text-[24px] leading-[30px] tracking-[-0.3px] text-vgs-text-dark">
                    {lang === 'VI' ? 'Thiết Kế - Nghệ thuật' : 'Design - Arts'}
                  </h3>
                  <button type="button" className="flex items-center text-vgs-red">
                    <span className="font-vlg-grotesk font-bold text-[16px] leading-[22px] tracking-[-0.18px]">
                      See more
                    </span>
                    <svg
                      className="shrink-0 size-6 transition-transform duration-300 "
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M7 10L12 15L17 10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="relative flex-1 h-full min-w-0 overflow-hidden rounded-sm">
                  <div>
                    <picture className="">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                        src="https://vgs.edu.vn/api/media/file/454a06e489f6361774e34c2992be85478bdbc9d9.jpg?2026-03-08T12%3A43%3A10.982Z"
                      />
                    </picture>
                  </div>
                </div>
              </div>
              <div
                className="overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out grid"
                style={{ gridTemplateRows: "0fr" }}
              >
                <div className="min-h-0">
                  <div className="relative bg-vgs-darker-red px-5 py-4 flex flex-col gap-4 w-full">
                    <svg
                      className="absolute top-0 right-0 w-[55px] h-[83px]"
                      fill="none"
                      viewBox="0 0 55 83"
                    >
                      <path d="M55 0L55 83L0 0L55 0Z" fill="#D50032" />
                    </svg>
                    <p className="font-vlg-grotesk font-normal text-[14px] leading-[20px] tracking-[0.2px] text-white">
                      {lang === 'VI' ? 'Phát triển tư duy thiết kế sáng tạo, kỹ năng truyền thông đa phương tiện và khả năng kể chuyện bằng hình ảnh đẳng cấp quốc tế.' : 'Developing creative design thinking, multimedia communication skills, and world-class visual storytelling capabilities.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="hidden lg:flex group relative min-h-[288px] lg:aspect-[682/288] w-full overflow-hidden bg-white pl-6 cursor-pointer transition-colors duration-500 hover:bg-vgs-bg-gray"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="300"
            >
              <div className="absolute top-0 right-0 bottom-0 w-1/2 pointer-events-none z-[1]">
                <div className="w-full h-full">
                  <picture className="block w-full h-full">
                    <img
                      alt=""
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="object-cover w-full h-full"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/454a06e489f6361774e34c2992be85478bdbc9d9.jpg?2026-03-08T12%3A43%3A10.982Z"
                    />
                  </picture>
                </div>
              </div>
              <div
                className="fields-wave absolute top-0 h-[288px] w-[846px] pointer-events-none -scale-y-100 z-[2]"
                aria-hidden="true"
              >
                <img
                  src="https://vgs.edu.vn/fields-wave-hover.svg"
                  alt=""
                  className="absolute inset-0 w-full h-full"
                  draggable="false"
                />
              </div>
              <div className="relative flex flex-col gap-4 h-full items-start justify-end py-6 w-1/2 max-w-94 shrink-0 group-hover:justify-center z-[3]">
                <h3 className="font-vlg-sans text-3xl xl:text-4xl 2xl:text-[40px] max-w-[80%] group-hover:max-w-3/2 tracking-[-0.3px] text-vgs-text-dark transition-colors duration-500 group-hover:text-white text-balance">
                  {lang === 'VI' ? 'Thiết Kế - Nghệ thuật' : 'Design - Arts'}
                </h3>
                <div className="w-full overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] h-0 group-hover:h-[142px]">
                  <p className="font-vlg-grotesk text-[14px] leading-[20px] tracking-[0.2px] text-vgs-text-dark transition-colors duration-500 max-w-[307px] group-hover:text-white">
                    {lang === 'VI' ? 'Phát triển tư duy thiết kế sáng tạo, kỹ năng truyền thông đa phương tiện và khả năng kể chuyện bằng hình ảnh đẳng cấp quốc tế.' : 'Developing creative design thinking, multimedia communication skills, and world-class visual storytelling capabilities.'}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:hidden relative flex flex-col w-full overflow-hidden rounded-sm bg-white">
              <svg className="absolute top-0 left-0 w-4 h-6 z-10" fill="none" viewBox="0 0 16 24">
                <path d="M0 0H16L0 24V0Z" fill="#D50032" />
              </svg>
              <div className="flex items-center h-[148px] w-full">
                <div className="flex flex-col h-full justify-between pl-3 pr-2 py-2 w-1/2 max-w-96 shrink-0">
                  <h3 className="font-vlg-sans font-normal text-[24px] leading-[30px] tracking-[-0.3px] text-vgs-text-dark">
                    {lang === 'VI' ? 'Du lịch' : 'Tourism'}
                  </h3>
                  <button type="button" className="flex items-center text-vgs-red">
                    <span className="font-vlg-grotesk font-bold text-[16px] leading-[22px] tracking-[-0.18px]">
                      See more
                    </span>
                    <svg
                      className="shrink-0 size-6 transition-transform duration-300 "
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M7 10L12 15L17 10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="relative flex-1 h-full min-w-0 overflow-hidden rounded-sm">
                  <div>
                    <picture className="">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                        src="https://vgs.edu.vn/api/media/file/Du%20li%E2%95%A0u%CC%81ch%20-%20Lu%E2%95%A0%C2%A2%E2%95%A0a%CC%82%20ha%E2%95%A0C%CC%A7nh%203.jpg?2026-03-18T16%3A18%3A13.901Z"
                      />
                    </picture>
                  </div>
                </div>
              </div>
              <div
                className="overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out grid"
                style={{ gridTemplateRows: "0fr" }}
              >
                <div className="min-h-0">
                  <div className="relative bg-vgs-darker-red px-5 py-4 flex flex-col gap-4 w-full">
                    <svg
                      className="absolute top-0 right-0 w-[55px] h-[83px]"
                      fill="none"
                      viewBox="0 0 55 83"
                    >
                      <path d="M55 0L55 83L0 0L55 0Z" fill="#D50032" />
                    </svg>
                    <p className="font-vlg-grotesk font-normal text-[14px] leading-[20px] tracking-[0.2px] text-white">
                      {lang === 'VI' ? 'Phát triển theo chuẩn quốc tế, giúp sinh viên hiểu sâu về quản trị dịch vụ, trải nghiệm khách hàng và văn hóa toàn cầu, đồng thời rèn luyện kỹ năng thực tiễn để dẫn dắt ngành công nghiệp du lịch trong bối cảnh hội nhập.' : 'Developing to international standards, helping students deeply understand service management, customer experience, and global culture, while practicing practical skills to lead the tourism industry in the context of integration.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="hidden lg:flex group relative min-h-[288px] lg:aspect-[682/288] w-full overflow-hidden bg-white pl-6 cursor-pointer transition-colors duration-500 hover:bg-vgs-bg-gray"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="400"
            >
              <div className="absolute top-0 right-0 bottom-0 w-1/2 pointer-events-none z-[1]">
                <div className="w-full h-full">
                  <picture className="block w-full h-full">
                    <img
                      alt=""
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="object-cover w-full h-full"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/Du%20li%E2%95%A0u%CC%81ch%20-%20Lu%E2%95%A0%C2%A2%E2%95%A0a%CC%82%20ha%E2%95%A0C%CC%A7nh%203.jpg?2026-03-18T16%3A18%3A13.901Z"
                    />
                  </picture>
                </div>
              </div>
              <div
                className="fields-wave absolute top-0 h-[288px] w-[846px] pointer-events-none -scale-y-100 z-[2]"
                aria-hidden="true"
              >
                <img
                  src="https://vgs.edu.vn/fields-wave-hover.svg"
                  alt=""
                  className="absolute inset-0 w-full h-full"
                  draggable="false"
                />
              </div>
              <div className="relative flex flex-col gap-4 h-full items-start justify-end py-6 w-1/2 max-w-94 shrink-0 group-hover:justify-center z-[3]">
                <h3 className="font-vlg-sans text-3xl xl:text-4xl 2xl:text-[40px] max-w-[80%] group-hover:max-w-3/2 tracking-[-0.3px] text-vgs-text-dark transition-colors duration-500 group-hover:text-white text-balance">
                  {lang === 'VI' ? 'Du lịch' : 'Tourism'}
                </h3>
                <div className="w-full overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] h-0 group-hover:h-[142px]">
                  <p className="font-vlg-grotesk text-[14px] leading-[20px] tracking-[0.2px] text-vgs-text-dark transition-colors duration-500 max-w-[307px] group-hover:text-white">
                    {lang === 'VI' ? 'Phát triển theo chuẩn quốc tế, giúp sinh viên hiểu sâu về quản trị dịch vụ, trải nghiệm khách hàng và văn hóa toàn cầu, đồng thời rèn luyện kỹ năng thực tiễn để dẫn dắt ngành công nghiệp du lịch trong bối cảnh hội nhập.' : 'Developing to international standards, helping students deeply understand service management, customer experience, and global culture, while practicing practical skills to lead the tourism industry in the context of integration.'}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:hidden relative flex flex-col w-full overflow-hidden rounded-sm bg-white">
              <svg className="absolute top-0 left-0 w-4 h-6 z-10" fill="none" viewBox="0 0 16 24">
                <path d="M0 0H16L0 24V0Z" fill="#D50032" />
              </svg>
              <div className="flex items-center h-[148px] w-full">
                <div className="flex flex-col h-full justify-between pl-3 pr-2 py-2 w-1/2 max-w-96 shrink-0">
                  <h3 className="font-vlg-sans font-normal text-[24px] leading-[30px] tracking-[-0.3px] text-vgs-text-dark">
                    {lang === 'VI' ? 'Kiến trúc' : 'Architecture'}
                  </h3>
                  <button type="button" className="flex items-center text-vgs-red">
                    <span className="font-vlg-grotesk font-bold text-[16px] leading-[22px] tracking-[-0.18px]">
                      See more
                    </span>
                    <svg
                      className="shrink-0 size-6 transition-transform duration-300 "
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M7 10L12 15L17 10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="relative flex-1 h-full min-w-0 overflow-hidden rounded-sm">
                  <div>
                    <picture className="">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                        src="https://vgs.edu.vn/api/media/file/_VLU2093-1.jpg?2026-05-28T07%3A42%3A38.277Z"
                      />
                    </picture>
                  </div>
                </div>
              </div>
              <div
                className="overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out grid"
                style={{ gridTemplateRows: "0fr" }}
              >
                <div className="min-h-0">
                  <div className="relative bg-vgs-darker-red px-5 py-4 flex flex-col gap-4 w-full">
                    <svg
                      className="absolute top-0 right-0 w-[55px] h-[83px]"
                      fill="none"
                      viewBox="0 0 55 83"
                    >
                      <path d="M55 0L55 83L0 0L55 0Z" fill="#D50032" />
                    </svg>
                    <p className="font-vlg-grotesk font-normal text-[14px] leading-[20px] tracking-[0.2px] text-white">
                      {lang === 'VI' ? 'Phát triển tư duy sáng tạo, năng lực thiết kế bền vững và khả năng giải quyết các vấn đề đô thị toàn cầu thông qua học tập liên ngành và trải nghiệm thực tiễn.' : 'Developing creative thinking, sustainable design capabilities, and the ability to solve global urban problems through interdisciplinary learning and practical experience.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="hidden lg:flex group relative min-h-[288px] lg:aspect-[682/288] w-full overflow-hidden bg-white pl-6 cursor-pointer transition-colors duration-500 hover:bg-vgs-bg-gray"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="500"
            >
              <div className="absolute top-0 right-0 bottom-0 w-1/2 pointer-events-none z-[1]">
                <div className="w-full h-full">
                  <picture className="block w-full h-full">
                    <img
                      alt=""
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="object-cover w-full h-full"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/_VLU2093-1.jpg?2026-05-28T07%3A42%3A38.277Z"
                    />
                  </picture>
                </div>
              </div>
              <div
                className="fields-wave absolute top-0 h-[288px] w-[846px] pointer-events-none -scale-y-100 z-[2]"
                aria-hidden="true"
              >
                <img
                  src="https://vgs.edu.vn/fields-wave-hover.svg"
                  alt=""
                  className="absolute inset-0 w-full h-full"
                  draggable="false"
                />
              </div>
              <div className="relative flex flex-col gap-4 h-full items-start justify-end py-6 w-1/2 max-w-94 shrink-0 group-hover:justify-center z-[3]">
                <h3 className="font-vlg-sans text-3xl xl:text-4xl 2xl:text-[40px] max-w-[80%] group-hover:max-w-3/2 tracking-[-0.3px] text-vgs-text-dark transition-colors duration-500 group-hover:text-white text-balance">
                  {lang === 'VI' ? 'Kiến trúc' : 'Architecture'}
                </h3>
                <div className="w-full overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] h-0 group-hover:h-[142px]">
                  <p className="font-vlg-grotesk text-[14px] leading-[20px] tracking-[0.2px] text-vgs-text-dark transition-colors duration-500 max-w-[307px] group-hover:text-white">
                    {lang === 'VI' ? 'Phát triển tư duy sáng tạo, năng lực thiết kế bền vững và khả năng giải quyết các vấn đề đô thị toàn cầu thông qua học tập liên ngành và trải nghiệm thực tiễn.' : 'Developing creative thinking, sustainable design capabilities, and the ability to solve global urban problems through interdisciplinary learning and practical experience.'}
                  </p>
                </div>
              </div>
            </div>
            <div className="lg:hidden relative flex flex-col w-full overflow-hidden rounded-sm bg-white">
              <svg className="absolute top-0 left-0 w-4 h-6 z-10" fill="none" viewBox="0 0 16 24">
                <path d="M0 0H16L0 24V0Z" fill="#D50032" />
              </svg>
              <div className="flex items-center h-[148px] w-full">
                <div className="flex flex-col h-full justify-between pl-3 pr-2 py-2 w-1/2 max-w-96 shrink-0">
                  <h3 className="font-vlg-sans font-normal text-[24px] leading-[30px] tracking-[-0.3px] text-vgs-text-dark">
                    {lang === 'VI' ? 'Xã hội Nhân văn - Ngôn ngữ' : 'Humanities - Languages'}
                  </h3>
                  <button type="button" className="flex items-center text-vgs-red">
                    <span className="font-vlg-grotesk font-bold text-[16px] leading-[22px] tracking-[-0.18px]">
                      See more
                    </span>
                    <svg
                      className="shrink-0 size-6 transition-transform duration-300 "
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <path
                        d="M7 10L12 15L17 10"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                </div>
                <div className="relative flex-1 h-full min-w-0 overflow-hidden rounded-sm">
                  <div>
                    <picture className="">
                      <img
                        alt=""
                        loading="lazy"
                        decoding="async"
                        data-nimg="fill"
                        className="object-cover w-full h-full"
                        sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                        src="https://vgs.edu.vn/api/media/file/VLU00962%20(1).jpg?2026-03-18T16%3A20%3A13.295Z"
                      />
                    </picture>
                  </div>
                </div>
              </div>
              <div
                className="overflow-hidden transition-[grid-template-rows] duration-300 ease-in-out grid"
                style={{ gridTemplateRows: "0fr" }}
              >
                <div className="min-h-0">
                  <div className="relative bg-vgs-darker-red px-5 py-4 flex flex-col gap-4 w-full">
                    <svg
                      className="absolute top-0 right-0 w-[55px] h-[83px]"
                      fill="none"
                      viewBox="0 0 55 83"
                    >
                      <path d="M55 0L55 83L0 0L55 0Z" fill="#D50032" />
                    </svg>
                    <p className="font-vlg-grotesk font-normal text-[14px] leading-[20px] tracking-[0.2px] text-white">
                      {lang === 'VI' ? 'Phát triển tư duy phản biện, năng lực ngôn ngữ đa văn hóa và khả năng phân tích xã hội, sẵn sàng thích ứng và kết nối trong môi trường toàn cầu.' : 'Developing critical thinking, multicultural language capabilities, and social analysis skills, ready to adapt and connect in a global environment.'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="hidden lg:flex group relative min-h-[288px] lg:aspect-[682/288] w-full overflow-hidden bg-white pl-6 cursor-pointer transition-colors duration-500 hover:bg-vgs-bg-gray"
              data-aos="fade-up"
              data-aos-duration="500"
              data-aos-delay="600"
            >
              <div className="absolute top-0 right-0 bottom-0 w-1/2 pointer-events-none z-[1]">
                <div className="w-full h-full">
                  <picture className="block w-full h-full">
                    <img
                      alt=""
                      loading="lazy"
                      decoding="async"
                      data-nimg="fill"
                      className="object-cover w-full h-full"
                      sizes="(max-width: 1920px) 3840w, (max-width: 1536px) 3072w, (max-width: 1280px) 2560w, (max-width: 1024px) 2048w, (max-width: 768px) 1536w, (max-width: 640px) 1280w"
                      src="https://vgs.edu.vn/api/media/file/VLU00962%20(1).jpg?2026-03-18T16%3A20%3A13.295Z"
                    />
                  </picture>
                </div>
              </div>
              <div
                className="fields-wave absolute top-0 h-[288px] w-[846px] pointer-events-none -scale-y-100 z-[2]"
                aria-hidden="true"
              >
                <img
                  src="https://vgs.edu.vn/fields-wave-hover.svg"
                  alt=""
                  className="absolute inset-0 w-full h-full"
                  draggable="false"
                />
              </div>
              <div className="relative flex flex-col gap-4 h-full items-start justify-end py-6 w-1/2 max-w-94 shrink-0 group-hover:justify-center z-[3]">
                <h3 className="font-vlg-sans text-3xl xl:text-4xl 2xl:text-[40px] max-w-[80%] group-hover:max-w-3/2 tracking-[-0.3px] text-vgs-text-dark transition-colors duration-500 group-hover:text-white text-balance">
                  {lang === 'VI' ? 'Xã hội Nhân văn - Ngôn ngữ' : 'Humanities - Languages'}
                </h3>
                <div className="w-full overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] h-0 group-hover:h-[142px]">
                  <p className="font-vlg-grotesk text-[14px] leading-[20px] tracking-[0.2px] text-vgs-text-dark transition-colors duration-500 max-w-[307px] group-hover:text-white">
                    {lang === 'VI' ? 'Phát triển tư duy phản biện, năng lực ngôn ngữ đa văn hóa và khả năng phân tích xã hội, sẵn sàng thích ứng và kết nối trong môi trường toàn cầu.' : 'Developing critical thinking, multicultural language capabilities, and social analysis skills, ready to adapt and connect in a global environment.'}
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

export default FieldsOfStudyBlock;
