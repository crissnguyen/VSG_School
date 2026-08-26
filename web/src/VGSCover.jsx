import React, { useEffect, Suspense, lazy } from "react";
import "./VGSCover.css";
import "aos/dist/aos.css";
import AOS from "aos";

// Critical above-the-fold — load immediately
import HeaderBlock from "./components/HeaderBlock";
import HeroBlock from "./components/HeroBlock";
import MissionBlock from "./components/MissionBlock";

// Below-the-fold — lazy load to speed up initial render
const FacultyInfoBlock = lazy(() => import("./components/FacultyInfoBlock"));
const StaffBlock = lazy(() => import("./components/StaffBlock"));
const StatsBlock = lazy(() => import("./components/StatsBlock"));
const ProgramsBlock = lazy(() => import("./components/ProgramsBlock"));
const FieldsOfStudyBlock = lazy(() => import("./components/FieldsOfStudyBlock"));
const NewsCultureBlock = lazy(() => import("./components/NewsCultureBlock"));
const NewsEventsBlock = lazy(() => import("./components/NewsEventsBlock"));
const CampusGalleryBlock = lazy(() => import("./components/CampusGalleryBlock"));
const ScholarshipBlock = lazy(() => import("./components/ScholarshipBlock"));
const VisitFormBlock = lazy(() => import("./components/VisitFormBlock"));
const FooterBlock = lazy(() => import("./components/FooterBlock"));

// Minimal skeleton placeholder while lazy components load
const SectionSkeleton = () => (
  <div style={{ minHeight: "200px", background: "transparent" }} />
);

const VGSCover = ({ onNavigateNews, onNavigateAdmin }) => {
  useEffect(() => {
    AOS.init({
      duration: 600,   // Reduced from 1000ms → faster, snappier
      once: true,      // Animate only once — no re-trigger on scroll up
      mirror: false,   // Disable mirror — saves CPU on scroll
      offset: 60,      // Start animation a bit earlier
    });
  }, []);

  return (
    <div className="vgs-page">
      {/* Above-the-fold: load immediately */}
      <HeaderBlock 
        onNavigateNews={onNavigateNews} 
        onNavigateAdmin={onNavigateAdmin} 
        onNavigateHome={() => window.scrollTo(0, 0)} 
      />
      <HeroBlock />
      <MissionBlock />

      {/* Below-the-fold: lazy loaded */}
      <Suspense fallback={<SectionSkeleton />}>
        <FacultyInfoBlock />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <StaffBlock />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <StatsBlock />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <ProgramsBlock />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <FieldsOfStudyBlock />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <NewsCultureBlock />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <NewsEventsBlock onNavigateNews={onNavigateNews} />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <CampusGalleryBlock />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <ScholarshipBlock />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <VisitFormBlock />
      </Suspense>
      <Suspense fallback={<SectionSkeleton />}>
        <FooterBlock />
      </Suspense>
    </div>
  );
};

export default VGSCover;
