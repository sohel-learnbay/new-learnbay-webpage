"use client";

import Image from "next/image";
import { useState } from "react";
import { PROJECTS, PROJECT_PILLARS } from "@/data/projects";

const HEADLINE_CHIPS = [
  { label: "95% industry relevance", color: "#f97316", bg: "rgba(249,115,22,0.1)" },
  { label: "22+ tools and modules", color: "#2563eb", bg: "rgba(37,99,235,0.1)" },
  { label: "100% real-world experience", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
];

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const project = PROJECTS[active];

  return (
    <section className="section-y w-full bg-[#f8fafc]">
      <div className="shell">
        {/* Header */}
        <div className="reveal mx-auto max-w-[1000px] text-center">
          <p className="font-space-mono text-[13px] uppercase leading-normal tracking-[0.2em] text-[#f97316]">
            Real projects. Real skills. Real impact.
          </p>
          <h2 className="mt-5 font-display text-section font-extrabold tracking-[-0.01em] text-[#0f172a]">
            Build Real-World AI Projects That Showcase{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(to right, #2563eb, #4f46e5)" }}
            >
              Your Skills
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-[600px] text-body text-[#64748b]">
            Focus on projects involving real-world business challenges. Create a portfolio that
            showcases practical skills to boost your success in job interviews.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {HEADLINE_CHIPS.map((chip) => (
              <span
                key={chip.label}
                className="whitespace-nowrap rounded-full px-[18px] py-2 font-display text-[13.5px] font-semibold leading-none"
                style={{ backgroundColor: chip.bg, color: chip.color }}
              >
                {chip.label}
              </span>
            ))}
          </div>
        </div>

        {/* Tab rail + detail panel */}
        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
          <div role="tablist" aria-label="Industry projects" className="flex flex-col gap-2.5">
            {PROJECTS.map((item, i) => {
              const selected = i === active;
              return (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActive(i)}
                  className={`relative flex items-center gap-3.5 overflow-hidden rounded-2xl border bg-white px-[19px] py-[17px] text-left transition-all duration-300 ${
                    selected
                      ? "border-[#2563eb] shadow-[0_8px_24px_rgba(37,99,235,0.12)]"
                      : "border-[#e2e8f0] hover:border-[#cbd5e1]"
                  }`}
                >
                  <span
                    className="absolute inset-y-0 left-0 w-[3px] transition-opacity duration-300"
                    style={{
                      backgroundImage: "linear-gradient(90deg, #2563eb, #4f46e5)",
                      opacity: selected ? 1 : 0,
                    }}
                    aria-hidden
                  />
                  <span className="relative block size-9 shrink-0 overflow-hidden rounded-[9px]">
                    <Image
                      src={item.logo}
                      alt=""
                      width={36}
                      height={36}
                      className={`absolute max-w-none object-cover ${
                        item.logoInner ?? "inset-0 size-full"
                      }`}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-[14.5px] font-bold leading-5 text-[#0f172a]">
                      {item.title}
                    </span>
                    <span className="mt-1.5 block truncate font-space-mono text-[9.5px] uppercase leading-none tracking-[1.14px] text-[#94a3b8]">
                      {item.inspiredBy}
                    </span>
                  </span>
                  <Image
                    src={selected ? "/figma/arrow-right-blue.svg" : "/figma/arrow-right-gray.svg"}
                    alt=""
                    width={12}
                    height={10}
                    className="h-[10px] w-3 shrink-0"
                  />
                </button>
              );
            })}
          </div>

          {/* Detail */}
          <div className="flex flex-col gap-8 rounded-[20px] border border-[#e2e8f0] bg-white p-6 drop-shadow-[0_1px_1.5px_rgba(15,23,42,0.06)] sm:p-9 lg:flex-row">
            <div className="flex min-w-0 flex-1 flex-col">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-space-mono text-[11px] uppercase leading-none tracking-[1.32px] text-[#94a3b8]">
                  AI Project
                </span>
                <span className="whitespace-nowrap rounded-full bg-[rgba(37,99,235,0.08)] px-3 py-1 font-display text-xs font-semibold leading-none text-[#2563eb]">
                  {project.category}
                </span>
              </div>

              <h3 className="mt-4 font-display text-h4 font-extrabold leading-[1.2] tracking-[-0.01em] text-[#0f172a]">
                {project.title}
              </h3>

              <p className="mt-4 text-[15px] leading-[1.65] text-[#64748b]">
                {project.description}
              </p>

              <p className="mt-6 font-space-mono text-[10px] uppercase leading-none tracking-[1.6px] text-[#94a3b8]">
                Tools &amp; Stack
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="whitespace-nowrap rounded-full bg-[#f1f5f9] px-3.5 py-1.5 font-display text-[12.5px] font-semibold leading-none text-[#1e293b]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex gap-2.5 rounded-xl bg-[rgba(16,185,129,0.07)] px-4 py-3.5 pt-6 lg:pt-3.5">
                <span className="mt-px flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[rgba(16,185,129,0.15)] font-display text-[11px] font-bold text-[#10b981]">
                  ✓
                </span>
                <span className="min-w-0">
                  <span className="block font-space-mono text-[10px] uppercase leading-4 tracking-[1.2px] text-[#10b981]">
                    Outcome
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-[1.55] text-[#1e293b]">
                    {project.outcome}
                  </span>
                </span>
              </div>
            </div>

            {/* Terminal */}
            <div className="flex w-full shrink-0 flex-col overflow-hidden rounded-2xl bg-[#0f172a] shadow-[0_20px_40px_rgba(15,23,42,0.25)] lg:w-[300px]">
              <div className="flex items-center gap-2 border-b border-white/[0.06] bg-[#0b1120] px-3.5 py-3">
                <span className="size-[9px] shrink-0 rounded-full bg-[#ff5f57]" />
                <span className="size-[9px] shrink-0 rounded-full bg-[#febc2e]" />
                <span className="size-[9px] shrink-0 rounded-full bg-[#28c840]" />
                <span className="ml-1.5 truncate font-space-mono text-[9.5px] leading-none tracking-[0.76px] text-[#94a3b8]">
                  {project.terminal.file}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-3 p-4">
                <p className="font-space-mono text-[11px] leading-[1.5] break-words text-[#94a3b8]">
                  &gt; <span className="text-[#93b4f8]">{project.terminal.command}</span>
                </p>

                <div className="mt-auto pt-24">
                  <span className="block h-1 w-full rounded-full bg-white/[0.08]" aria-hidden />
                </div>

                <div className="flex items-center gap-2 pt-2.5">
                  <span className="animate-pulse-ring size-2 shrink-0 rounded-full bg-[#10b981]" />
                  <span className="font-space-mono text-[10px] uppercase leading-none tracking-[1px] text-[#6ee7b7]">
                    {project.terminal.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Learn-by-shipping strip */}
        <div className="reveal mt-12 flex flex-col items-start gap-8 rounded-3xl bg-[#0f172a] px-6 py-9 drop-shadow-[0_24px_24px_rgba(15,23,42,0.25)] sm:px-11 xl:flex-row xl:items-center xl:justify-between">
          <div className="min-w-0 xl:min-w-[260px]">
            <p className="font-space-mono text-[11px] uppercase leading-none tracking-[2.2px] text-[#94a3b8]">
              Learn by shipping
            </p>
            <p className="mt-2.5 font-display text-2xl font-extrabold leading-[1.25] text-white">
              Gain practical experience with real-world projects
            </p>
          </div>

          <div className="flex flex-wrap items-start gap-7">
            {PROJECT_PILLARS.map((pillar) => (
              <div key={pillar.glyph} className="flex flex-col items-center gap-2">
                <span
                  className="flex size-[38px] shrink-0 items-center justify-center rounded-[10px] text-[15px]"
                  style={{ backgroundColor: pillar.bg, color: pillar.color }}
                  aria-hidden
                >
                  {pillar.glyph}
                </span>
                <p className="text-center font-space-mono text-[9.5px] uppercase leading-[1.5] tracking-[0.95px] text-[#94a3b8]">
                  {pillar.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <a
            href="#"
            className="sheen group flex items-center gap-2.5 rounded-xl px-7 py-4 drop-shadow-[0_8px_12px_rgba(37,99,235,0.35)] transition-transform duration-300 hover:-translate-y-1"
            style={{ backgroundImage: "linear-gradient(90deg, #2563eb, #4f46e5)" }}
          >
            <span className="whitespace-nowrap font-display text-[15px] font-semibold text-white">
              Explore All Projects
            </span>
            <span className="text-white transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>

        {/* Footnote */}
        <p className="mt-10 text-center text-[13px] leading-[1.6] text-[#64748b]">
          <span className="font-space-mono text-[11px] uppercase tracking-[1.32px] text-[#f97316]">
            Important note:
          </span>{" "}
          Program components are subject to final confirmation before the cohort starts.{" "}
          <a href="#" className="font-semibold text-[#2563eb] underline">
            Check your eligibility
          </a>{" "}
          for complete details
        </p>
      </div>
    </section>
  );
}
