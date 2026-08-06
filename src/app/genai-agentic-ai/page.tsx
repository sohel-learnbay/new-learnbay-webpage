import type { Metadata } from "next";
import Nav from "@/components/Nav";
import ScrollFx from "@/components/ScrollFx";
import CategoryHero from "@/components/sections/CategoryHero";
import TrustSection from "@/components/sections/TrustSection";
import CategoryProgramsSection from "@/components/sections/CategoryProgramsSection";
import CourseFinderBanner from "@/components/sections/CourseFinderBanner";
import ProjectsSection from "@/components/sections/ProjectsSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import WhyLearnbayApartSection from "@/components/sections/WhyLearnbayApartSection";
import ToolsSection from "@/components/sections/ToolsSection";
import CoLabSection from "@/components/sections/CoLabSection";
import PlacementBentoSection from "@/components/sections/PlacementBentoSection";
import AiReadyStrip from "@/components/sections/AiReadyStrip";
import AlumniSection from "@/components/sections/AlumniSection";
import BlogSection from "@/components/sections/BlogSection";
import FaqSection from "@/components/sections/FaqSection";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "GenAI & Agentic AI Programs | Learnbay",
  description:
    "Six live, instructor-led Generative AI and Agentic AI programs for developers, data professionals, business leaders and career switchers — IBM certified, IIT Patna faculty, real startup projects.",
};

export default function GenAiAgenticAiCategoryPage() {
  return (
    <div className="relative w-full">
      <ScrollFx />
      <Nav />
      <main>
        <CategoryHero />
        <TrustSection />
        <CategoryProgramsSection />
        <CourseFinderBanner />
        <ProjectsSection />
        <CertificationsSection />
        <WhyLearnbayApartSection />
        <ToolsSection />
        <CoLabSection />
        <PlacementBentoSection />
        <AiReadyStrip />
        <AlumniSection />
        <BlogSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
