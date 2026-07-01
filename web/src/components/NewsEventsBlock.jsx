import React, { useEffect, useRef, useState } from "react";
import { newsApi } from '../services/api';

const defaultNews = [
  { id: 1, title: 'CÔNG BỐ HỌC BỔNG TINH HOA ELITE PROGRAM 2026', category: 'Admissions', date: '18/06/2026', status: 'Published', thumbnail: 'https://vgs.edu.vn/api/media/file/VGS.KV.Ho%CC%A3cBo%CC%82%CC%89ng.Option1-4.png?2026-06-01T13%3A05%3A46.899Z', titleColor: '#000', titleStyle: { bold: true, uppercase: true } },
  { id: 2, title: 'VGS MỞ RỘNG KẾT NỐI TOÀN CẦU CÙNG KLOOK: MANG NGÀNH DU LỊCH SỐ VÀ AI ĐẾN GẦN HƠN VỚI SINH VIÊN', category: 'Academics', date: '17/06/2026', status: 'Published', thumbnail: 'https://vgs.edu.vn/api/media/file/Screenshot%202026-06-17%20at%2021.17.19.png?2026-06-17T14%3A17%3A40.069Z', titleColor: '#000', titleStyle: { bold: true, uppercase: true } },
  { id: 3, title: 'Tổng Lãnh sự quán Việt Nam tại Thượng Hải và đoàn giảng viên, sinh viên Trường Đại học Văn Lang thăm Đại học Giao thông Thượng Hải', category: 'Events', date: '16/06/2026', status: 'Published', thumbnail: 'https://vgs.edu.vn/api/media/file/20260611100700-DSC03152_5035603079-4695355422%20(1).jpg?2026-06-18T09%3A01%3A11.042Z', titleColor: '#000', titleStyle: { bold: false, uppercase: false } },
];

const NewsEventsBlock = ({ onNavigateNews }) => {
  const [newsList, setNewsList] = useState([]);

  useEffect(() => {
    newsApi.getAll().then(data => setNewsList(data)).catch(console.error);
  }, []);

  // Filter only published news, sort by newest, get latest 3
  const publishedNews = [...newsList]
    .filter(n => n.status !== 'Draft')
    .sort((a, b) => b.id - a.id)
    .slice(0, 3);

  const displayNews = publishedNews.length > 0 ? publishedNews : defaultNews;

  return (
    <>
      <section className="pt-5 pb-15" id="section-news-events">
        <div className="container w-full mx-auto max-w-6xl! section-container flex flex-col gap-6 lg:gap-8 xl:gap-10">
          <p className="font-vlg-sans font-normal text-[20px] leading-6 tracking-[0px] text-vgs-text-dark text-center">
            TIN TỨC &amp; SỰ KIỆN
          </p>
          <div className="mx-auto flex flex-col lg:flex-row gap-8 items-center">
            {displayNews.map((news) => (
              <a
                key={news.id}
                onClick={(e) => {
                  e.preventDefault();
                  if (onNavigateNews) onNavigateNews();
                }}
                href="#"
                className="group flex flex-col gap-2 items-start overflow-hidden relative w-full lg:w-[320px] shrink-0"
              >
                <div className="absolute left-0 top-0 w-[27px] h-[41px] z-10 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]">
                  <div className="-scale-y-100 flex-none">
                    <svg
                      className="block w-[27px] h-[41px]"
                      viewBox="0 0 27 41"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M0 41H27L0 0V41Z" className="fill-vgs-red" />
                    </svg>
                  </div>
                </div>
                <div className="relative w-full aspect-[320/215] overflow-hidden bg-gray-100 flex items-center justify-center">
                  <div>
                    {news.thumbnail ? (
                      <picture className="">
                        <img
                          alt={news.title}
                          loading="lazy"
                          decoding="async"
                          className="object-cover w-full h-full"
                          src={news.thumbnail}
                        />
                      </picture>
                    ) : (
                      <span className="text-gray-400 font-medium">No Image</span>
                    )}
                  </div>
                </div>
                <div className="flex flex-col gap-4 w-full">
                  <p 
                    className="font-vlg-sans text-[20px] leading-6 tracking-[0px] transition-colors duration-300 w-full line-clamp-2"
                    style={{
                      color: news.titleColor || '#000',
                      fontWeight: news.titleStyle?.bold ? 'bold' : '500',
                      fontStyle: news.titleStyle?.italic ? 'italic' : 'normal',
                      textTransform: news.titleStyle?.uppercase ? 'uppercase' : 'none'
                    }}
                  >
                    {news.title}
                  </p>
                  <div className="flex items-center w-full">
                    <div className="flex gap-1 items-center flex-wrap">
                      <span className="bg-vgs-bg-gray flex items-center justify-center text-vgs-text-dark font-vlg-grotesk font-medium text-[10px] min-h-[18px] tracking-[0px] px-2 py-1 rounded-xs">
                        {news.category || 'Tuyển sinh'}
                      </span>
                    </div>
                    <span className="ml-auto flex items-center justify-center text-vgs-text-dark font-vlg-grotesk font-medium text-[10px] leading-3 tracking-[0px] px-2 pt-[2px] pb-1 rounded-sm shrink-0">
                      {news.date}
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
          <div data-aos="zoom-in" className="w-auto mx-auto">
            <a
              onClick={(e) => e.preventDefault()}
              href="https://vgs.edu.vn/vi/tin-tuc-vgs"
              className="group/btn relative flex items-center justify-center min-w-20 px-4 h-10 rounded-sm overflow-hidden border transition-colors duration-300 border-vgs-red"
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
              <span className="relative px-4 py-1 whitespace-nowrap font-vlg-grotesk text-base font-semibold leading-none tracking-[-0.18px] transition-colors duration-300 text-center h-full flex items-center justify-center text-vgs-red group-hover/btn:text-white">
                Xem thêm
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default NewsEventsBlock;
