import ScrollFx from "@/components/ScrollFx";
import Hero from "@/components/sections/Hero";
import TrustSection from "@/components/sections/TrustSection";
import PersonaSection from "@/components/sections/PersonaSection";
import ProgramsSection from "@/components/sections/ProgramsSection";
import WhyLearnbaySection from "@/components/sections/WhyLearnbaySection";
import CoLabSection from "@/components/sections/CoLabSection";
import PlacementSection from "@/components/sections/PlacementSection";
import AiReadyStrip from "@/components/sections/AiReadyStrip";
import AlumniSection from "@/components/sections/AlumniSection";
import CredentialsSection from "@/components/sections/CredentialsSection";
import MediaSpotlightSection from "@/components/sections/MediaSpotlightSection";
import BlogSection from "@/components/sections/BlogSection";
import FaqSection from "@/components/sections/FaqSection";

export default function Home() {
  return (
    <div className="relative w-full">
      <ScrollFx />
      <main>
        <Hero />
        <TrustSection />
        <PersonaSection />
        <ProgramsSection />
        <WhyLearnbaySection />
        <CoLabSection />
        <PlacementSection />
        <AiReadyStrip />
        <AlumniSection />
        <CredentialsSection />
        <MediaSpotlightSection />
        <BlogSection />
        <FaqSection />
      </main>
    </div>
  );
}
