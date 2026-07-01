import React, { useEffect, useRef } from "react";

const MissionBlock = () => {
  return (
    <>
      <section
        className="relative w-full overflow-hidden bg-vgs-bg-gray"
        data-name="Highlights"
        id="section-our-statement"
      >
        <div className="flex flex-col items-center justify-center size-full">
          <div className="relative flex flex-col items-center justify-center gap-8 lg:gap-[48px] size-full px-6 md:px-12 lg:px-[72px] py-12 md:py-16 lg:pt-[96px] lg:pb-[72px]">
            <div
              className="absolute inset-0 mx-auto max-w-80 lg:max-w-[720px] aspect-[736/633] opacity-30 pointer-events-none"
              aria-hidden="true"
            >
              <div className="absolute inset-[0_0.02%_0.33%_0]">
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
            </div>
            <div className="relative z-10 flex flex-col items-center justify-center gap-6 lg:gap-[28px] shrink-0">
              <div className="flex flex-col items-center gap-2 text-center whitespace-pre-wrap">
                <p className="font-vlg-grotesk text-[16px] leading-[24px] md:text-[18px] md:leading-[28px] tracking-[0.2px] text-vgs-text-dark">
                  TUYÊN BỐ SỨ MỆNH
                </p>
                <p
                  data-aos="fade-up"
                  className="font-vlg-sans font-medium text-[24px] leading-[32px] md:text-[32px] md:leading-[40px] lg:text-[40px] lg:leading-[48px] tracking-[-0.3px] text-black w-full max-w-[1046px] aos-init"
                >
                  Chuẩn bị cho thế hệ tiềm năng tiếp theo của Việt Nam năng lực cạnh tranh toàn cầu
                  trong kỷ nguyên mới, sẵn sàng cho tương lai - đồng thời giữ vững bản sắc và trách
                  nhiệm với cộng đồng.
                </p>
              </div>
              <a
                onClick={(e) => e.preventDefault()}
                href="#"
                className="group/btn relative flex items-center justify-center min-w-20 px-4 h-10 rounded-sm overflow-hidden border transition-colors duration-300 border-vgs-red bg-vgs-red w-[160px]"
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
                <span className="relative px-4 py-1 whitespace-nowrap font-vlg-grotesk text-base font-semibold leading-none tracking-[-0.18px] transition-colors duration-300 text-center h-full flex items-center justify-center text-white group-hover/btn:text-vgs-red">
                  Learn more
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MissionBlock;
