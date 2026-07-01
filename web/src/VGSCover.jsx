import React, { useEffect } from "react";
import "./VGSCover.css";
import "aos/dist/aos.css";
import AOS from "aos";

import HeaderBlock from "./components/HeaderBlock";
import HeroBlock from "./components/HeroBlock";
import MissionBlock from "./components/MissionBlock";
import FacultyInfoBlock from "./components/FacultyInfoBlock";
import StaffBlock from "./components/StaffBlock";
import StatsBlock from "./components/StatsBlock";
import ProgramsBlock from "./components/ProgramsBlock";
import FieldsOfStudyBlock from "./components/FieldsOfStudyBlock";
import NewsCultureBlock from "./components/NewsCultureBlock";
import NewsEventsBlock from "./components/NewsEventsBlock";
import CampusGalleryBlock from "./components/CampusGalleryBlock";
import ScholarshipBlock from "./components/ScholarshipBlock";
import VisitFormBlock from "./components/VisitFormBlock";
import FooterBlock from "./components/FooterBlock";

const VGSCover = ({ onNavigateNews, onNavigateAdmin }) => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      mirror: true,
    });
  }, []);

  return (
    <div className="vgs-page">
      <HeaderBlock 
        onNavigateNews={onNavigateNews} 
        onNavigateAdmin={onNavigateAdmin} 
        onNavigateHome={() => window.scrollTo(0, 0)} 
      />
      <HeroBlock />
      <MissionBlock />
      <FacultyInfoBlock />
      <StaffBlock />
      <StatsBlock />
      <ProgramsBlock />
      <FieldsOfStudyBlock />
      <NewsCultureBlock />
      <NewsEventsBlock onNavigateNews={onNavigateNews} />
      <CampusGalleryBlock />
      <ScholarshipBlock />
      <VisitFormBlock />
      <FooterBlock />
    </div>
  );
};

export default VGSCover;
