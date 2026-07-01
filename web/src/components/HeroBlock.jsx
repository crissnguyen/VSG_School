import React, { useEffect, useRef } from "react";

const HeroBlock = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.play().catch((error) => console.log("Video auto-play failed", error));
    }
  }, []);

  return (
    <>
      <div
        className="relative -mt-3 lg:-mt-[10.4rem] flex items-center justify-center text-white aspect-[2/3] lg:aspect-video"
        data-hero="true"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover -z-10"
          aria-hidden="true"
        >
          <source
            src="https://vgs.edu.vn/api/media/file/VGS-Video%20For%20Website-9mb-New.mp4"
            type="video/mp4"
          />
        </video>
        <div className="absolute inset-0 bg-black/30 -z-[5]"></div>
        <div className="container z-10 relative flex flex-col items-center justify-center text-center">
          <div
            className="w-4/5 max-w-xs sm:max-w-xl lg:max-w-3xl 3xl:max-w-6xl aos-init aos-animate"
            data-aos="zoom-in"
            ata-aos-duration="300"
          >
            <div className="payload-richtext max-w-none mx-auto prose md:prose-md lg:prose-lg xl:prose-xl mb-6 [&_h1]:font-vlg-display [&_h1]:text-[42px] [&_h1]:lg:text-[64px] [&_h1]:3xl:text-8xl [&_h1]:font-black [&_h1]:leading-snug [&_h1]:tracking-[-0.4px] [&_h1]:whitespace-pre-wrap animate-in fade-in zoom-in">
              <h1>CHUẨN MỰC TOÀN CẦU TINH HOA THỰC TIỄN </h1>
              <h1>
                <strong> </strong>
              </h1>
            </div>
          </div>
        </div>
        <div className="">
          <a
            onClick={(e) => e.preventDefault()}
            href="#section-our-statement"
            title="Click here to scroll down"
            className="absolute bottom-16 xl:bottom-20 lg:scale-125 2xl:scale-150 left-1/2 -translate-x-1/2 z-20 animate-bounce cursor-pointer"
          >
            <img
              alt="Scroll down indicator"
              loading="lazy"
              width="32"
              height="32"
              decoding="async"
              data-nimg="1"
              style={{ color: "transparent" }}
              src="https://vgs.edu.vn/icons/scroll-down.svg"
            />
          </a>
        </div>
        <div
          className="absolute bottom-0 left-0 right-0 h-20 3xl:h-40  pointer-events-none z-[1]"
          aria-hidden="true"
        >
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 1440 80"
            fill="none"
            preserveAspectRatio="none"
          >
            <path d="M0 0L720 57L1440 0V80H0V0Z" fill="#E0E6EB" />
          </svg>
        </div>
      </div>
    </>
  );
};

export default HeroBlock;
