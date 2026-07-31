import Nav from "@/components/Nav";
import ScaleToFit from "@/components/ScaleToFit";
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
import BlogSection from "@/components/sections/BlogSection";
import FaqSection from "@/components/sections/FaqSection";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="w-full bg-white">
      <ScaleToFit>
        <div className="relative w-[1440px] flex flex-col items-start">
          <Nav />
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
          <BlogSection />
          <FaqSection />
          <Footer />
        </div>
      </ScaleToFit>
    </main>
  );
}
