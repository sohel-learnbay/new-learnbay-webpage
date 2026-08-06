import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Cloud & DevOps Programs | Learnbay",
  description:
    "Kubernetes, CI/CD and AIOps — ship and run AI-ready infrastructure that scales.",
};

export default function CloudDevOpsCategoryPage() {
  return (
    <div className="relative w-full">
      <Nav />
      <main>
        {/* Placeholder until the Cloud & DevOps category design lands. */}
        <section className="flex w-full items-center bg-[#0b1120] pb-24 pt-40 lg:min-h-[70vh]">
          <div className="shell">
            <p className="font-space-mono text-[12.5px] uppercase leading-relaxed tracking-[0.2em] text-[#f97316]">
              Cloud &amp; DevOps
            </p>
            <h1 className="mt-6 max-w-[820px] font-display text-hero font-extrabold tracking-[-0.015em] text-[#f8fafc]">
              Kubernetes, CI/CD and AIOps
            </h1>
            <p className="mt-6 max-w-[600px] text-lead text-[#94a3b8]">
              Ship and run AI-ready infrastructure that scales. This program page is coming soon.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
