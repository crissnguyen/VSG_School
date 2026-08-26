import React, { useEffect, useRef } from "react";
import { useLanguage } from '../contexts/LanguageContext';

const VisitFormBlock = () => {
  const { lang } = useLanguage();
  return (
    <>
      <section className="relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0 bg-vgs-red"></div>
          <img
            alt=""
            loading="lazy"
            decoding="async"
            data-nimg="fill"
            className="absolute w-full h-full lg:h-auto inset-0 object-cover"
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
            sizes="100vw"
            src="https://vgs.edu.vn/visit-form-bg.png"
          />
        </div>
        <div className="section-content container relative z-10 flex flex-col items-center gap-10 px-4 lg:px-0" style={{ padding: "120px 0" }}>
          <div className="flex flex-col items-center gap-[2px] text-white text-center">
            <p className="font-vlg-sans text-base lg:text-[20px] leading-snug tracking-[0px]">
              {lang === 'VI' ? 'TRẢI NGHIỆM TRỰC TIẾP' : 'IN-PERSON EXPERIENCE'}
            </p>
            <h2 className="font-vlg-sans font-medium text-2xl md:text-[28px] lg:text-[32px] leading-tight tracking-[-0.2px] max-w-[684px]">
              {lang === 'VI' ? 'Tham gia các sự kiện sắp tới để khám phá cách bạn giải quyết thách thức thực tế và xây dựng tương lai tại Van Lang Global School' : 'Join upcoming events to discover how you can solve real-world challenges and build your future at Van Lang Global School'}
            </h2>
          </div>
          <div
            className="w-full max-w-[1142px] mx-auto flex flex-col lg:flex-row items-stretch rounded overflow-clip bg-vgs-light-gray"
            data-aos="zoom-in"
            data-aos-duration="500"
          >
            <div className="bg-vgs-bg-gray lg:w-[391px] lg:shrink-0 flex flex-col gap-5 lg:gap-8 overflow-clip ">
              <div className="pt-8 px-5 lg:px-10 ">
                <p className="font-vlg-sans font-medium text-base lg:text-[24px] leading-snug tracking-[-0.15px] text-vgs-text-dark">
                  {lang === 'VI' ? 'Đăng ký tuyển sinh 2026' : 'Admission Registration 2026'}
                </p>
              </div>
              <div className="flex flex-col">
                <button
                  type="button"
                  className="visit-form-tab group relative text-left overflow-clip border-b border-vgs-border-gray px-5 lg:px-10 py-5 transition-all duration-300 border-t bg-vgs-light-gray lg:pl-12 lg:pr-10 hover:bg-vgs-light-gray"
                >
                  <div
                    className="visit-form-tab-accent absolute bottom-[-32px] transition-all duration-300 left-[-67px] group-hover:left-[-67px]"
                    aria-hidden="true"
                  >
                    <div className="w-[95px] h-[136px] flex items-center justify-center">
                      <div className="-rotate-[23deg]">
                        <div className="bg-vgs-red w-[50px] h-[127px]"></div>
                      </div>
                    </div>
                  </div>
                  <p className="font-vlg-sans font-medium text-base lg:text-[24px] leading-snug tracking-[-0.15px] max-w-[311px] text-vgs-red">
                    {lang === 'VI' ? 'Nhận tư vấn' : 'Get Consultation'}
                  </p>
                  <p className="font-vlg-grotesk text-base lg:text-[18px] leading-normal tracking-[0.2px] text-vgs-text-dark mt-3 transition-all duration-300 overflow-hidden max-h-20 group-hover:max-h-20">
                    {lang === 'VI' ? 'Trải nghiệm theo Ngành và tham quan khuôn viên trường' : 'Experience by Major and campus tour'}
                  </p>
                </button>
              </div>
            </div>
            <div className="relative flex-1 px-6 py-6 lg:px-10 lg:py-8 overflow-hidden flex flex-col justify-between">
              <div
                className="absolute bottom-[-173px] right-[-137px] w-[477px] h-[410px] pointer-events-none"
                aria-hidden="true"
              >
                <img
                  alt=""
                  loading="lazy"
                  decoding="async"
                  data-nimg="fill"
                  className="block size-full opacity-30"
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
                  src="https://vgs.edu.vn/visit-form-watermark.svg"
                />
              </div>
              <div className="visit-form relative z-10">
                <h3 className="font-vlg-sans font-medium text-[24px] leading-[30px] tracking-[-0.15px] text-vgs-darker-red mb-6">
                  {lang === 'VI' ? 'Thông tin cá nhân' : 'Personal Information'}
                </h3>
                <div className="container lg:max-w-[48rem]">
                  <div className="p-4 lg:p-6 border border-border rounded-[0.8rem]">
                    <form id="2" className="form flex flex-col">
                      <div className="mb-4 last:mb-0">
                        <div className="field mb-6 last:mb-0">
                          <div style={{ maxWidth: "50%" }}>
                            <label
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              htmlFor="Họ "
                            >
                              {lang === 'VI' ? 'Họ' : 'Last Name'}
                              <span className="required">
                                * <span className="sr-only">(required)</span>
                              </span>
                            </label>
                            <input
                              data-slot="input"
                              className="border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground aria-invalid:outline-destructive/60 aria-invalid:ring-destructive/20 ring-ring/10 outline-ring/50 aria-invalid:border-destructive/60 flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-4 focus-visible:outline-1 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:focus-visible:ring-[3px] aria-invalid:focus-visible:outline-none md:text-sm"
                              type="text"
                              id="Họ "
                              name="Họ "
                            />
                          </div>
                        </div>
                        <div className="field mb-6 last:mb-0">
                          <div style={{ maxWidth: "50%" }}>
                            <label
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              htmlFor="Tên"
                            >
                              {lang === 'VI' ? 'Tên' : 'First Name'}
                              <span className="required">
                                * <span className="sr-only">(required)</span>
                              </span>
                            </label>
                            <input
                              data-slot="input"
                              className="border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground aria-invalid:outline-destructive/60 aria-invalid:ring-destructive/20 ring-ring/10 outline-ring/50 aria-invalid:border-destructive/60 flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-4 focus-visible:outline-1 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:focus-visible:ring-[3px] aria-invalid:focus-visible:outline-none md:text-sm"
                              type="text"
                              id="Tên"
                              name="Tên"
                            />
                          </div>
                        </div>
                        <div className="field mb-6 last:mb-0">
                          <div style={{ maxWidth: "50%" }}>
                            <label
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              htmlFor="Số Điện Thoại"
                            >
                              {lang === 'VI' ? 'Số Điện Thoại' : 'Phone Number'}
                              <span className="required">
                                * <span className="sr-only">(required)</span>
                              </span>
                            </label>
                            <input
                              data-slot="input"
                              className="border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground aria-invalid:outline-destructive/60 aria-invalid:ring-destructive/20 ring-ring/10 outline-ring/50 aria-invalid:border-destructive/60 flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-4 focus-visible:outline-1 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:focus-visible:ring-[3px] aria-invalid:focus-visible:outline-none md:text-sm"
                              type="text"
                              id="Số Điện Thoại"
                              name="Số Điện Thoại"
                            />
                          </div>
                        </div>
                        <div className="field mb-6 last:mb-0">
                          <div style={{ maxWidth: "50%" }}>
                            <label
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              htmlFor="Email"
                            >
                              Email
                              <span className="required">
                                * <span className="sr-only">(required)</span>
                              </span>
                            </label>
                            <input
                              data-slot="input"
                              className="border-input file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground aria-invalid:outline-destructive/60 aria-invalid:ring-destructive/20 ring-ring/10 outline-ring/50 aria-invalid:border-destructive/60 flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:ring-4 focus-visible:outline-1 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:focus-visible:ring-[3px] aria-invalid:focus-visible:outline-none md:text-sm"
                              type="text"
                              id="Email"
                              name="Email"
                            />
                          </div>
                        </div>
                        <div className="field mb-6 last:mb-0">
                          <div>
                            <label
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              htmlFor="Địa chỉ"
                            >
                              {lang === 'VI' ? 'Địa chỉ' : 'Address'}
                              <span className="required">
                                * <span className="sr-only">(required)</span>
                              </span>
                            </label>
                            <button
                              type="button"
                              role="combobox"
                              aria-controls="radix-_R_amalauautpfivb_"
                              aria-expanded="false"
                              aria-autocomplete="none"
                              dir="ltr"
                              data-state="closed"
                              data-placeholder=""
                              data-slot="select-trigger"
                              className="border-input data-[placeholder]:text-muted-foreground aria-invalid:border-destructive ring-ring/10 outline-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground flex h-9 items-center justify-between rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] focus-visible:ring-4 focus-visible:outline-1 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:focus-visible:ring-0 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&>span]:line-clamp-1 w-full"
                              id="Địa chỉ"
                            >
                              <span data-slot="select-value" style={{ pointerEvents: "none" }}>
                                {lang === 'VI' ? 'Địa chỉ' : 'Address'}
                              </span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-chevron-down size-4 opacity-50"
                                aria-hidden="true"
                              >
                                <path d="m6 9 6 6 6-6" />
                              </svg>
                            </button>
                            <select
                              aria-hidden="true"
                              tabIndex="-1"
                              style={{
                                position: "absolute",
                                border: "0",
                                width: "1px",
                                height: "1px",
                                padding: "0",
                                margin: "-1px",
                                overflow: "hidden",
                                clip: "rect(0, 0, 0, 0)",
                                whiteSpace: "nowrap",
                                wordWrap: "normal",
                              }}
                            >
                              <option value=""></option>
                            </select>
                          </div>
                        </div>
                        <div className="field mb-6 last:mb-0">
                          <div style={{ maxWidth: "50%" }}>
                            <label
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              htmlFor="Field of Interest"
                            >
                              {lang === 'VI' ? 'Ngành nghề bạn quan tâm' : 'Field of Interest'}
                              <span className="required">
                                * <span className="sr-only">(required)</span>
                              </span>
                            </label>
                            <button
                              type="button"
                              role="combobox"
                              aria-controls="radix-_R_b6alauautpfivb_"
                              aria-expanded="false"
                              aria-autocomplete="none"
                              dir="ltr"
                              data-state="closed"
                              data-placeholder=""
                              data-slot="select-trigger"
                              className="border-input data-[placeholder]:text-muted-foreground aria-invalid:border-destructive ring-ring/10 outline-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground flex h-9 items-center justify-between rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] focus-visible:ring-4 focus-visible:outline-1 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:focus-visible:ring-0 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&>span]:line-clamp-1 w-full"
                              id="Field of Interest"
                            >
                              <span data-slot="select-value" style={{ pointerEvents: "none" }}>
                                {lang === 'VI' ? 'Ngành nghề bạn quan tâm' : 'Field of Interest'}
                              </span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-chevron-down size-4 opacity-50"
                                aria-hidden="true"
                              >
                                <path d="m6 9 6 6 6-6" />
                              </svg>
                            </button>
                            <select
                              aria-hidden="true"
                              tabIndex="-1"
                              style={{
                                position: "absolute",
                                border: "0",
                                width: "1px",
                                height: "1px",
                                padding: "0",
                                margin: "-1px",
                                overflow: "hidden",
                                clip: "rect(0, 0, 0, 0)",
                                whiteSpace: "nowrap",
                                wordWrap: "normal",
                              }}
                            >
                              <option value=""></option>
                            </select>
                          </div>
                        </div>
                        <div className="field mb-6 last:mb-0">
                          <div style={{ maxWidth: "50%" }}>
                            <label
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                              htmlFor="Trình độ học vấn"
                            >
                              {lang === 'VI' ? 'Trình độ học vấn' : 'Education Level'}
                              <span className="required">
                                * <span className="sr-only">(required)</span>
                              </span>
                            </label>
                            <button
                              type="button"
                              role="combobox"
                              aria-controls="radix-_R_bmalauautpfivb_"
                              aria-expanded="false"
                              aria-autocomplete="none"
                              dir="ltr"
                              data-state="closed"
                              data-placeholder=""
                              data-slot="select-trigger"
                              className="border-input data-[placeholder]:text-muted-foreground aria-invalid:border-destructive ring-ring/10 outline-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground flex h-9 items-center justify-between rounded-md border bg-transparent px-3 py-2 text-sm shadow-xs transition-[color,box-shadow] focus-visible:ring-4 focus-visible:outline-1 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:focus-visible:ring-0 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&>span]:line-clamp-1 w-full"
                              id="Trình độ học vấn"
                            >
                              <span data-slot="select-value" style={{ pointerEvents: "none" }}>
                                {lang === 'VI' ? 'Trình độ học vấn' : 'Education Level'}
                              </span>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="lucide lucide-chevron-down size-4 opacity-50"
                                aria-hidden="true"
                              >
                                <path d="m6 9 6 6 6-6" />
                              </svg>
                            </button>
                            <select
                              aria-hidden="true"
                              tabIndex="-1"
                              style={{
                                position: "absolute",
                                border: "0",
                                width: "1px",
                                height: "1px",
                                padding: "0",
                                margin: "-1px",
                                overflow: "hidden",
                                clip: "rect(0, 0, 0, 0)",
                                whiteSpace: "nowrap",
                                wordWrap: "normal",
                              }}
                            >
                              <option value=""></option>
                            </select>
                          </div>
                        </div>
                      </div>
                      <button
                        data-slot="button"
                        className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-[color,box-shadow] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 [&_svg]:shrink-0 ring-ring/10 outline-ring/50 focus-visible:ring-4 focus-visible:outline-1 aria-invalid:focus-visible:ring-0 bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80 h-10 px-4 py-2 has-[>svg]:px-3 bg-vgs-red! w-full px-1!"
                        form="2"
                        type="submit"
                      >
                        {lang === 'VI' ? 'Nộp' : 'Submit'}
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <template id="B:1"></template>
      <title>Van Lang Global School | Chuẩn mực Toàn cầu, Tinh hoa Thực tiễn</title>
      <meta
        name="description"
        content="Van Lang Global School - Được thiết kế cho thế giới mà Việt Nam đang bước vào.
International by Curriculum. Industry by Design"
      />
      <link rel="canonical" href="https://vgs.edu.vn/vi" />
      <link rel="alternate" hreflang="en" href="https://vgs.edu.vn/en" />
      <link rel="alternate" hreflang="vi" href="https://vgs.edu.vn/vi" />
      <link rel="alternate" hreflang="x-default" href="https://vgs.edu.vn/vi" />
      <meta
        property="og:title"
        content="Van Lang Global School | Chuẩn mực Toàn cầu, Tinh hoa Thực tiễn"
      />
      <meta
        property="og:description"
        content="Van Lang Global School - Được thiết kế cho thế giới mà Việt Nam đang bước vào.
International by Curriculum. Industry by Design"
      />
      <meta property="og:url" content="https://vgs.edu.vn/vi" />
      <meta property="og:site_name" content="VGS - Van Lang Global School" />
      <meta
        property="og:image"
        content="https://vgs.edu.vn/api/media/file/Thumbnail-1200x630.png"
      />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:title"
        content="Van Lang Global School | Chuẩn mực Toàn cầu, Tinh hoa Thực tiễn"
      />
      <meta
        name="twitter:description"
        content="Van Lang Global School - Được thiết kế cho thế giới mà Việt Nam đang bước vào.
International by Curriculum. Industry by Design"
      />
      <meta
        name="twitter:image"
        content="https://vgs.edu.vn/api/media/file/Thumbnail-1200x630.png"
      />
      <div hidden="" id="S:1"></div>
      <div hidden="" id="S:0"></div>
    </>
  );
};

export default VisitFormBlock;
