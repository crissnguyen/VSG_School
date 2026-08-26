import React, { useEffect, useRef } from "react";
import { useLanguage } from '../contexts/LanguageContext';

const FooterBlock = () => {
  const { t } = useLanguage();
  return (
    <>
      <footer className="bg-[#85001C] w-full" data-name="vgs-footer">
        <div className="lg:hidden flex flex-col items-start px-4 py-5">
          <div className="flex flex-col items-center justify-center w-full">
            <div className="flex items-center justify-center pb-5 w-full">
              <p className="font-vlg-display font-black text-[24px] leading-[32px] tracking-[-0.4px] text-[#FFD6D8] text-center">
                {t('footer.slogan')}
              </p>
            </div>
            <div className="flex flex-col gap-6 items-center w-full">
              <div className="flex gap-4 items-start w-full">
                <div className="border-t border-[#FFD6D8] flex-1 h-[52px]"></div>
                <img
                  src="https://vgs.edu.vn/logo-white.svg"
                  alt="VGS Logo"
                  className="shrink-0 w-[99px] h-[150px]"
                  draggable="false"
                />
                <div className="border-t border-[#FFD6D8] flex-1 h-[52px]"></div>
              </div>
              <div className="flex flex-col gap-2 font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white w-full">
                <div className="flex gap-6 items-start">
                  <span className="shrink-0 w-[70px]">{t('footer.contact')}</span>
                  <div>
                    <p className="mb-0">vgs.edu.vn</p>
                    <p className="mb-0">v.gs@vlu.edu.vn</p>
                    <p>028.7105.9999</p>
                  </div>
                </div>
                <div className="flex gap-6 items-start">
                  <span className="shrink-0 w-[70px]">{t('footer.address')}</span>
                  <p className="whitespace-pre-line">
                    {t('footer.addressText')}
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start w-full">
                <div className="flex flex-1 flex-col gap-2 items-start">
                  <a
                    onClick={(e) => e.preventDefault()}
                    className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                    href="https://vgs.edu.vn/vi/contact"
                  >
                    {t('footer.contact')}
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                    href="https://vgs.edu.vn/vi/student-hub"
                  >
                    {t('footer.studentHub')}
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                    href="https://vgs.edu.vn/vi/courses"
                  >
                    {t('footer.courses')}
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                    href="https://vgs.edu.vn/vi/jobs"
                  >
                    {t('footer.jobs')}
                  </a>
                </div>
                <div className="flex flex-1 flex-col gap-2 items-start">
                  <a
                    onClick={(e) => e.preventDefault()}
                    className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                    href="https://vgs.edu.vn/vi/privacy-policy"
                  >
                    {t('footer.privacy')}
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                    href="https://vgs.edu.vn/vi/accessibility"
                  >
                    {t('footer.accessibility')}
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                    href="https://vgs.edu.vn/vi/trademark-notice"
                  >
                    {t('footer.trademark')}
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                    href="https://vgs.edu.vn/vi/copyright"
                  >
                    {t('footer.copyright')}
                  </a>
                </div>
              </div>
              <div className="flex flex-col gap-3 items-start w-full">
                <div className="flex gap-6 items-center w-full">
                  <a
                    onClick={(e) => e.preventDefault()}
                    href="https://www.facebook.com/vgs.vanlangglobalschool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-sm"
                    aria-label="facebook"
                  >
                    <img
                      alt="facebook"
                      loading="lazy"
                      width="24"
                      height="24"
                      decoding="async"
                      data-nimg="1"
                      className="invert"
                      style={{ color: "transparent" }}
                      src="https://vgs.edu.vn/icons/facebook.svg"
                    />
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    href="https://instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-sm"
                    aria-label="instagram"
                  >
                    <img
                      alt="instagram"
                      loading="lazy"
                      width="24"
                      height="24"
                      decoding="async"
                      data-nimg="1"
                      className="invert"
                      style={{ color: "transparent" }}
                      src="https://vgs.edu.vn/icons/instagram.svg"
                    />
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    href="https://zalo.me/vanlangglobalschool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-sm"
                    aria-label="zalo"
                  >
                    <img
                      alt="zalo"
                      loading="lazy"
                      width="24"
                      height="24"
                      decoding="async"
                      data-nimg="1"
                      className="invert"
                      style={{ color: "transparent" }}
                      src="https://vgs.edu.vn/icons/zalo.svg"
                    />
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    href="https://youtube.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-sm"
                    aria-label="youtube"
                  >
                    <img
                      alt="youtube"
                      loading="lazy"
                      width="24"
                      height="24"
                      decoding="async"
                      data-nimg="1"
                      className="invert"
                      style={{ color: "transparent" }}
                      src="https://vgs.edu.vn/icons/youtube.svg"
                    />
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    href="https://tiktok.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-sm"
                    aria-label="tiktok"
                  >
                    <img
                      alt="tiktok"
                      loading="lazy"
                      width="24"
                      height="24"
                      decoding="async"
                      data-nimg="1"
                      className="invert"
                      style={{ color: "transparent" }}
                      src="https://vgs.edu.vn/icons/tiktok.svg"
                    />
                  </a>
                </div>
                <p className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-[#FFD6D8]">
                  {t('footer.rights')}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="hidden lg:block">
          <div className="max-w-[1440px] mx-auto px-8 xl:px-[60px] py-10">
            <div className="flex items-center justify-center pb-10">
              <p className="font-vlg-display font-black text-[56px] leading-[68px] tracking-[-0.4px] text-[#FFD6D8] text-center">
                {t('footer.slogan')}
              </p>
            </div>
            <div className="flex gap-8 items-start">
              <div className="flex-1 flex flex-col pt-8 relative border-t border-[#FFD6D8] min-w-0">
                <div className="flex flex-col gap-2 font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white">
                  <div className="flex gap-6 items-start">
                    <span className="w-[70px] shrink-0">{t('footer.contact')}</span>
                    <div>
                      <p className="mb-0">vgs.edu.vn</p>
                      <p className="mb-0">v.gs@vlu.edu.vn</p>
                      <p>028.7105.9999</p>
                    </div>
                  </div>
                  <div className="flex gap-6 items-start">
                    <span className="w-[70px] shrink-0">{t('footer.address')}</span>
                    <p className="whitespace-pre-line">
                      {t('footer.addressText')}
                    </p>
                  </div>
                </div>
                <p className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-[#FFD6D8] pt-4 mt-auto">
                  {t('footer.rights')}
                </p>
              </div>
              <div className="shrink-0 flex justify-center items-start">
                <img
                  src="https://vgs.edu.vn/logo-white.svg"
                  alt="VGS Logo"
                  className="w-[136px] h-[206px]"
                  draggable="false"
                />
              </div>
              <div className="flex-1 flex flex-col pt-6 relative border-t border-[#FFD6D8] min-w-0 items-end">
                <div className="flex gap-8 justify-end">
                  <div className="flex flex-col gap-2 items-end">
                    <a
                      onClick={(e) => e.preventDefault()}
                      className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                      href="https://vgs.edu.vn/vi/contact"
                    >
                      {t('footer.contact')}
                    </a>
                    <a
                      onClick={(e) => e.preventDefault()}
                      className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                      href="https://vgs.edu.vn/vi/student-hub"
                    >
                      {t('footer.studentHub')}
                    </a>
                    <a
                      onClick={(e) => e.preventDefault()}
                      className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                      href="https://vgs.edu.vn/vi/courses"
                    >
                      {t('footer.courses')}
                    </a>
                    <a
                      onClick={(e) => e.preventDefault()}
                      className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                      href="https://vgs.edu.vn/vi/jobs"
                    >
                      {t('footer.jobs')}
                    </a>
                  </div>
                  <div className="flex flex-col gap-2 items-end">
                    <a
                      onClick={(e) => e.preventDefault()}
                      className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                      href="https://vgs.edu.vn/vi/privacy-policy"
                    >
                      {t('footer.privacy')}
                    </a>
                    <a
                      onClick={(e) => e.preventDefault()}
                      className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                      href="https://vgs.edu.vn/vi/accessibility"
                    >
                      {t('footer.accessibility')}
                    </a>
                    <a
                      onClick={(e) => e.preventDefault()}
                      className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                      href="https://vgs.edu.vn/vi/trademark-notice"
                    >
                      {t('footer.trademark')}
                    </a>
                    <a
                      onClick={(e) => e.preventDefault()}
                      className="font-vlg-grotesk font-medium text-[14px] leading-[20px] tracking-[0.2px] text-white hover:text-[#FFD6D8] transition-colors"
                      href="https://vgs.edu.vn/vi/copyright"
                    >
                      {t('footer.copyright')}
                    </a>
                  </div>
                </div>
                <div className="flex gap-6 items-center pt-4 mt-auto">
                  <a
                    onClick={(e) => e.preventDefault()}
                    href="https://www.facebook.com/vgs.vanlangglobalschool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-sm"
                    aria-label="facebook"
                  >
                    <img
                      alt="facebook"
                      loading="lazy"
                      width="24"
                      height="24"
                      decoding="async"
                      data-nimg="1"
                      className="invert"
                      style={{ color: "transparent" }}
                      src="https://vgs.edu.vn/icons/facebook.svg"
                    />
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    href="https://instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-sm"
                    aria-label="instagram"
                  >
                    <img
                      alt="instagram"
                      loading="lazy"
                      width="24"
                      height="24"
                      decoding="async"
                      data-nimg="1"
                      className="invert"
                      style={{ color: "transparent" }}
                      src="https://vgs.edu.vn/icons/instagram.svg"
                    />
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    href="https://zalo.me/vanlangglobalschool"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-sm"
                    aria-label="zalo"
                  >
                    <img
                      alt="zalo"
                      loading="lazy"
                      width="24"
                      height="24"
                      decoding="async"
                      data-nimg="1"
                      className="invert"
                      style={{ color: "transparent" }}
                      src="https://vgs.edu.vn/icons/zalo.svg"
                    />
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    href="https://youtube.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-sm"
                    aria-label="youtube"
                  >
                    <img
                      alt="youtube"
                      loading="lazy"
                      width="24"
                      height="24"
                      decoding="async"
                      data-nimg="1"
                      className="invert"
                      style={{ color: "transparent" }}
                      src="https://vgs.edu.vn/icons/youtube.svg"
                    />
                  </a>
                  <a
                    onClick={(e) => e.preventDefault()}
                    href="https://tiktok.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded-sm"
                    aria-label="tiktok"
                  >
                    <img
                      alt="tiktok"
                      loading="lazy"
                      width="24"
                      height="24"
                      decoding="async"
                      data-nimg="1"
                      className="invert"
                      style={{ color: "transparent" }}
                      src="https://vgs.edu.vn/icons/tiktok.svg"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default FooterBlock;
