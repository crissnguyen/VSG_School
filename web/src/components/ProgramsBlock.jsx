import React, { useState } from "react";
import { useLanguage } from '../contexts/LanguageContext';

const PROGRAMS_VI = [
  {
    id: 1,
    title: "Global Standard Program",
    image:
      "https://vgs.edu.vn/api/media/file/32a048fea10df2ffabd7427a5f1797bcfec11a47.jpg?2026-03-08T12%3A42%3A57.293Z",
    link: "https://vgs.edu.vn/vi/academics-program-Global-Standard-Program-vi",
    content: (
      <>
        <p>Chương trình đào tạo đối chuẩn quốc tế:</p>
        <p>• 70% giảng dạy bằng tiếng Anh</p>
        <p>• Chuẩn đầu ra quốc tế</p>
        <p>• Cơ hội trao đổi sinh viên</p>
        <p>• Nền tảng học thuật vững chắc kết hợp trải nghiệm thực tế</p>
        <p>
          <br />
        </p>
        <p>
          Dành cho sinh viên tìm kiếm nền giáo dục quốc tế nghiêm túc với cơ hội nghề nghiệp rộng
          mở.
        </p>
      </>
    ),
  },
  {
    id: 2,
    title: "Global Elite Program",
    image:
      "https://vgs.edu.vn/api/media/file/7241ed0e4e11316ac8feeb9e6f97fc286ca3dbc9.jpg?2026-03-08T12%3A42%3A59.345Z",
    link: "https://vgs.edu.vn/vi/academics-program-Global-Elite-Program-vi",
    content: (
      <>
        <p>
          Chương trình chọn lọc, đào tạo chuyên sâu phối hợp cùng đối tác doanh nghiệp chiến lược.
        </p>
        <p>• Chương trình đồng thiết kế với doanh nghiệp</p>
        <p>• Giảng viên và cố vấn cấp C-level</p>
        <p>• Đồ án tốt nghiệp thực tế bắt buộc</p>
        <p>• Thử thách thực tế hàng năm</p>
        <p>• Tiêu chuẩn đối chuẩn quốc tế</p>
        <p>
          <br />
        </p>
        <p>Dành cho sinh viên khát khao cạnh tranh ở đẳng cấp cao — trong khu vực và toàn cầu.</p>
      </>
    ),
  },
  {
    id: 3,
    title: "Global Partnership Program",
    image:
      "https://vgs.edu.vn/api/media/file/1fd7a2f1ebaefcc5caf17fbe2f10f8fe501d75aa.jpg?2026-03-08T12%3A43%3A01.386Z",
    link: "https://vgs.edu.vn/vi/academics-program-Global-Partnership-Program-vi",
    content: (
      <>
        <p>Chương trình hợp tác với các đại học và tổ chức quốc tế hàng đầu.</p>
        <p>Sinh viên được hưởng lợi từ:</p>
        <p>• Tiếp xúc kép hai nền giáo dục</p>
        <p>• Lộ trình trao đổi sinh viên</p>
        <p>• Nghiên cứu và dự án chung</p>
        <p>• Giảng viên quốc tế tham gia giảng dạy</p>
        <p>
          <br />
        </p>
        <p>Dành cho những ai muốn trải nghiệm toàn cầu sâu sắc và kinh nghiệm xuyên biên giới.</p>
      </>
    ),
  },
];

const PROGRAMS_EN = [
  {
    id: 1,
    title: "Global Standard Program",
    image:
      "https://vgs.edu.vn/api/media/file/32a048fea10df2ffabd7427a5f1797bcfec11a47.jpg?2026-03-08T12%3A42%3A57.293Z",
    link: "https://vgs.edu.vn/vi/academics-program-Global-Standard-Program-vi",
    content: (
      <>
        <p>International standard training program:</p>
        <p>• 70% taught in English</p>
        <p>• International learning outcomes</p>
        <p>• Student exchange opportunities</p>
        <p>• Solid academic foundation combined with practical experience</p>
        <p>
          <br />
        </p>
        <p>
          For students seeking a serious international education with broad career opportunities.
        </p>
      </>
    ),
  },
  {
    id: 2,
    title: "Global Elite Program",
    image:
      "https://vgs.edu.vn/api/media/file/7241ed0e4e11316ac8feeb9e6f97fc286ca3dbc9.jpg?2026-03-08T12%3A42%3A59.345Z",
    link: "https://vgs.edu.vn/vi/academics-program-Global-Elite-Program-vi",
    content: (
      <>
        <p>
          Selective, intensive training program in collaboration with strategic business partners.
        </p>
        <p>• Co-designed program with enterprises</p>
        <p>• C-level instructors and mentors</p>
        <p>• Mandatory practical graduation project</p>
        <p>• Annual real-world challenges</p>
        <p>• International standard benchmarks</p>
        <p>
          <br />
        </p>
        <p>For students eager to compete at the highest level — regionally and globally.</p>
      </>
    ),
  },
  {
    id: 3,
    title: "Global Partnership Program",
    image:
      "https://vgs.edu.vn/api/media/file/1fd7a2f1ebaefcc5caf17fbe2f10f8fe501d75aa.jpg?2026-03-08T12%3A43%3A01.386Z",
    link: "https://vgs.edu.vn/vi/academics-program-Global-Partnership-Program-vi",
    content: (
      <>
        <p>Partnership program with top global universities and international organizations.</p>
        <p>Students benefit from:</p>
        <p>• Dual exposure to two educational systems</p>
        <p>• Student exchange pathways</p>
        <p>• Joint research and projects</p>
        <p>• International lecturers participating in teaching</p>
        <p>
          <br />
        </p>
        <p>For those who desire a profound global experience and cross-border expertise.</p>
      </>
    ),
  },
];

const ProgramsBlock = () => {
  const { t, lang } = useLanguage();
  const [hoveredId, setHoveredId] = useState(null);
  const PROGRAMS = lang === 'VI' ? PROGRAMS_VI : PROGRAMS_EN;

  return (
    <section className="flex flex-col gap-6 lg:gap-10 items-center pb-24 lg:pb-32 xl:pb-40 pt-20 lg:pt-32 xl:pt-40 w-full bg-vgs-bg-gray">
      <div className="section-content container px-3 xl:px-5">
        <h6 className="animate-in fade-in zoom-in font-vlg-sans font-normal text-[24px] sm:text-[28px] lg:text-[32px] leading-snug tracking-[-0.2px] text-vgs-text-dark text-center p-3">
          {lang === 'VI' ? 'Lộ trình Học thuật tại VGS' : 'Academic Pathways at VGS'}
        </h6>
        <h4 className="font-vlg-sans w-full mx-auto max-w-4xl font-medium text-vgs-darker-red tracking-[-0.2px] text-center mt-1 mb-8 lg:mb-12">
          {lang === 'VI' ? 'VGS kiến tạo môi trường học tập đa lĩnh vực với đa dạng chương trình đào tạo dành cho người học' : 'VGS creates a multidisciplinary learning environment with diverse training programs for learners'}
        </h4>

        <div className="flex flex-col lg:flex-row gap-4 lg:gap-6 xl:gap-8 items-stretch justify-center w-full md:overflow-x-auto">
          {PROGRAMS.map((program) => {
            const isHovered = hoveredId === program.id;

            return (
              <React.Fragment key={program.id}>
                {/* MOBILE VIEW */}
                <div className="lg:hidden flex flex-col w-full rounded-sm overflow-hidden">
                  <div className="relative w-full aspect-[4/3] sm:aspect-[16/9]">
                    <div>
                      <img
                        alt={program.title}
                        loading="lazy"
                        decoding="async"
                        className="object-cover w-full h-full absolute inset-0"
                        src={program.image}
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/50 from-[20%] to-transparent to-[51%]"></div>
                    <div className="absolute inset-0 flex items-start justify-between p-4 sm:p-5">
                      <p className="font-vlg-sans font-medium text-[24px] sm:text-[28px] leading-[30px] sm:leading-[34px] tracking-[-0.3px] text-white flex-1 whitespace-pre-wrap">
                        {program.title}
                      </p>
                      <p className="font-vlg-sans font-medium text-[24px] sm:text-[28px] leading-[30px] sm:leading-[34px] tracking-[-0.3px] text-white shrink-0 ml-4">
                        {program.id}
                      </p>
                    </div>
                  </div>
                  <div className="bg-vgs-light-gray flex flex-col gap-4 p-5 sm:p-6">
                    <div className="payload-richtext max-w-none font-vlg-grotesk text-[14px] sm:text-[16px] leading-[20px] sm:leading-[24px] tracking-[0.2px] text-black">
                      {program.content}
                    </div>
                    <a
                      onClick={(e) => e.preventDefault()}
                      href={program.link}
                      className="group/link flex items-center"
                    >
                      <span className="font-vlg-grotesk font-semibold text-[14px] sm:text-[16px] leading-[22px] tracking-[-0.18px] text-vgs-red underline">
                        {lang === 'VI' ? 'Tìm hiểu thêm về chương trình' : 'Learn more about the program'}
                      </span>
                      <span className="flex items-center justify-center w-6 h-6 transition-transform duration-300 group-hover/link:translate-x-1">
                        <svg
                          width="12"
                          height="8"
                          viewBox="0 0 12 7.4"
                          fill="none"
                          className="-rotate-90"
                        >
                          <path
                            d="M6 7.4L0 1.4L1.4 0L6 4.6L10.6 0L12 1.4L6 7.4Z"
                            className="fill-vgs-red"
                          />
                        </svg>
                      </span>
                    </a>
                  </div>
                </div>

                {/* DESKTOP VIEW */}
                <div
                  className="hidden lg:flex relative flex-col h-[583px] flex-1 min-w-0 items-start justify-between overflow-hidden rounded-sm cursor-pointer"
                  onMouseEnter={() => setHoveredId(program.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                    <div>
                      <img
                        alt={program.title}
                        loading="lazy"
                        decoding="async"
                        className="object-cover w-full h-full absolute inset-0"
                        src={program.image}
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/50 from-[20%] to-transparent to-[51%]"></div>
                  </div>

                  <div className="relative z-10 flex gap-4 lg:gap-5 xl:gap-6 items-start justify-between w-full p-5 2xl:p-7">
                    <h3 className="font-vlg-sans font-medium leading-snug tracking-[-0.3px] text-white flex-1 whitespace-pre-wrap">
                      {program.title}
                    </h3>
                    <h3 className="font-vlg-sans font-medium tracking-[-0.3px] text-white shrink-0 ml-4">
                      {program.id}
                    </h3>
                  </div>

                  <div className="relative z-10 h-[423px] w-full overflow-hidden">
                    <div
                      className="absolute left-0 right-0 bottom-0 flex flex-col h-[414px] items-start transition-transform duration-500 ease-in-out"
                      style={{
                        transform: isHovered ? "translateY(0px)" : "translateY(365px)",
                      }}
                    >
                      <div
                        className="relative shrink-0 w-full"
                        style={{ aspectRatio: "437 / 48.56" }}
                      >
                        <svg
                          className="absolute block w-full h-full"
                          viewBox="0 0 437 48.5556"
                          fill="none"
                          preserveAspectRatio="none"
                        >
                          <path
                            d="M0 41.6621L437 0V48.5556H0V41.6621Z"
                            className="fill-vgs-light-gray"
                          />
                        </svg>
                      </div>

                      <div className="bg-vgs-light-gray flex flex-col flex-1 items-start justify-between w-full min-h-0 pb-7 pt-6 px-8">
                        <div className="payload-richtext max-w-none font-vlg-grotesk text-[16px] leading-[24px] tracking-[0.2px] text-black">
                          {program.content}
                        </div>

                        <a
                          onClick={(e) => e.preventDefault()}
                          href={program.link}
                          className="group/link flex items-center overflow-hidden"
                        >
                          <span className="font-vlg-grotesk font-semibold text-[16px] leading-[22px] tracking-[-0.18px] text-vgs-red underline decoration-solid transition-colors duration-300 hover:text-vgs-dark-red">
                            {lang === 'VI' ? 'Tìm hiểu thêm về chương trình' : 'Learn more about the program'}
                          </span>
                          <span className="flex items-center justify-center w-6 h-6 transition-transform duration-300 group-hover/link:translate-x-1">
                            <svg
                              width="12"
                              height="8"
                              viewBox="0 0 12 7.4"
                              fill="none"
                              className="-rotate-90"
                            >
                              <path
                                d="M6 7.4L0 1.4L1.4 0L6 4.6L10.6 0L12 1.4L6 7.4Z"
                                className="fill-vgs-red transition-colors duration-300 hover:fill-vgs-dark-red"
                              />
                            </svg>
                          </span>
                        </a>
                      </div>

                      {/* Downward arrow toggle icon */}
                      <button
                        type="button"
                        className="absolute w-8 h-8 flex items-center justify-center z-20 transition-transform duration-300"
                        style={{
                          right: "24px",
                          top: "8px",
                          transform: isHovered ? "rotate(180deg)" : "rotate(0deg)",
                        }}
                        aria-label="Expand details"
                      >
                        <svg width="16" height="10" viewBox="0 0 16 9.86667" fill="none">
                          <path
                            d="M8 9.86667L0 1.86667L1.86667 0L8 6.13333L14.1333 0L16 1.86667L8 9.86667Z"
                            className="fill-vgs-red"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProgramsBlock;
