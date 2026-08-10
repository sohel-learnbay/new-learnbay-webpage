"use client";

import Link from "next/link";
import { useState } from "react";
import StarRating from "@/components/StarRating";

type Program = {
  title: string;
  description: string;
  faculty: string;
  tags: string[];
  cta: string;
  /** Category page the whole card links to. */
  href: string;
  accent: string;
  accentBg: string;
};

const PROGRAMS: Program[] = [
  {
    title: "GenAI & Agentic AI",
    description:
      "Build GenAI apps, RAG pipelines and multi-agent systems - the deepest, most in-demand AI track",
    faculty: "· IIT Patna + IBM Faculty",
    tags: ["RAG", "LLMOps", "Agents"],
    cta: "View program",
    href: "/genai-agentic-ai",
    accent: "#2563eb",
    accentBg: "rgba(37, 99, 235, 0.08)",
  },
  {
    title: "Cloud & DevOps",
    description:
      "Kubernetes, CI/CD and AIOps Ship and run AI-ready infrastructure that scales.",
    faculty: "· Executive Faculty",
    tags: ["K8s", "CI/CD", "AIOps"],
    cta: "Enter Track",
    href: "/cloud-devops",
    accent: "#10b981",
    accentBg: "rgba(16, 185, 129, 0.08)",
  },
  {
    title: "SDE Track",
    description:
      "System Design and AI engineering for developers who ship production software.",
    faculty: "· Executive Faculty",
    tags: ["DSA", "AI SDE", "Platform Eng"],
    cta: "Enter Track",
    href: "/sde-track",
    accent: "#10b981",
    accentBg: "rgba(16, 185, 129, 0.08)",
  },
];

/** Grid tracks for each active index — the active card gets the wide one. */
const TRACKS = PROGRAMS.map((_, active) =>
  PROGRAMS.map((__, i) => (i === active ? "minmax(0, 1.5fr)" : "minmax(0, 1fr)")).join(" "),
);

function ProgramCard({
  program,
  expanded,
  onActivate,
}: {
  program: Program;
  expanded: boolean;
  onActivate: () => void;
}) {
  return (
    <Link
      href={program.href}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={`program-card group relative z-10 flex min-w-0 flex-col items-start overflow-hidden rounded-[28px] border bg-white hover:z-30 focus-visible:z-30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb] ${
        expanded
          ? "border-[#dbe4f2] p-6 shadow-[0_28px_60px_-12px_rgba(2,6,23,0.55)] sm:p-8 md:col-span-2 lg:col-span-1 lg:p-10"
          : "border-[#e8edf5] p-6 shadow-[0_4px_16px_rgba(15,23,42,0.10)] sm:p-7"
      }`}
    >
      <div
        className="program-card__bar h-[3px] rounded-sm"
        style={{ width: expanded ? 163 : 108, backgroundColor: program.accent }}
      />

      <span
        className="mt-5 inline-flex items-center rounded-md px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.6px]"
        style={{ backgroundColor: program.accentBg, color: program.accent }}
      >
        Advanced
      </span>

      {/* leading is pinned so only font-size interpolates — one moving value */}
      <h3
        className={`program-card__title mt-4 font-display font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0f172a] ${
          expanded ? "text-h4" : "text-xl"
        }`}
      >
        {program.title}
      </h3>

      <p className="mt-3 text-xs leading-[18px] text-[#64748b]">{program.description}</p>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <StarRating />
        <span className="font-mono text-[11px] leading-4 text-[#64748b]">4.9</span>
        <span className="text-xs leading-[18px] text-[#64748b]">{program.faculty}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {program.tags.map((tag) => (
          <span
            key={tag}
            className="whitespace-nowrap rounded-lg bg-[#f8fafc] px-2.5 py-1.5 text-xs font-medium leading-[18px] text-[#1e293b]"
          >
            {tag}
          </span>
        ))}
      </div>

      <span className="mt-5 flex items-center gap-1 font-display text-[13px] font-semibold leading-5 text-[#2563eb]">
        {program.cta}
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}

export default function ProgramsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-y w-full bg-[#0f172a]">
      <div className="shell">
        <div className="reveal mx-auto max-w-[640px] text-center">
          <p className="font-mono text-eyebrow font-bold uppercase tracking-[0.15em] text-[#7fd8ff]">
            Our Programs
          </p>
          <h2 className="mt-5 font-display text-section font-extrabold tracking-[-0.04em] text-white">
            Choose{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(to right, #f97316 60%, #a57bff 100%)" }}
            >
              Your Path
            </span>
          </h2>
          <p className="mt-5 text-lead text-white/55">
            Hover over any track to bring it to the front and view details immediately without
            needing to sign up.
          </p>
        </div>

        <div
          className="program-grid fx-stagger mt-12 lg:mt-14"
          style={{ "--program-cols": TRACKS[active] } as React.CSSProperties}
          onMouseLeave={() => setActive(0)}
        >
          {PROGRAMS.map((program, i) => (
            <ProgramCard
              key={program.title}
              program={program}
              expanded={i === active}
              onActivate={() => setActive(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
