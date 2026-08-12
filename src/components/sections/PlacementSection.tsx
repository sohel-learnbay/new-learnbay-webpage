"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    step: "STEP 01",
    title: "Resume Rewrite",
    body: "Resume built with your new AI skill stack, tailored for ATS.",
    icon: "/figma/journey-01.svg",
    color: "#2563eb",
    tint: "#e3ebfd",
    border: "#5b8bf3",
    glow: "rgba(59,110,240,0.35)",
  },
  {
    step: "STEP 02",
    title: "Portfolio Build",
    body: "A GitHub profile and project portfolio curated by career coaches.",
    icon: "/figma/journey-02.svg",
    color: "#7c3aed",
    tint: "#efe8fd",
    border: "#9d75f0",
    glow: "rgba(139,92,246,0.30)",
  },
  {
    step: "STEP 03",
    title: "Capstone Project",
    body: "An industry-partnered project that will be the centrepiece of your portfolio.",
    icon: "/figma/journey-03.svg",
    color: "#06b6d4",
    tint: "#e2f7fb",
    border: "#3ec9df",
    glow: "rgba(34,193,220,0.30)",
  },
  {
    step: "STEP 04",
    title: "Mock Interviews",
    body: "Five interview rounds with industry experts covering technical skills, system design, and HR.",
    icon: "/figma/journey-04.svg",
    color: "#f59e0b",
    tint: "#fdf3e0",
    border: "#f0b357",
    glow: "rgba(242,165,22,0.30)",
  },
  {
    step: "STEP 05",
    title: "Job Applications",
    body: "1,200+ applications through our automated placement pipeline.",
    icon: "/figma/journey-05.svg",
    color: "#10b981",
    tint: "#e4f8ee",
    border: "#41cd8c",
    glow: "rgba(18,183,106,0.30)",
  },
  {
    step: "STEP 06",
    title: "Offer & Placement",
    body: "6 weeks on average to your first offer letter post-graduation.",
    icon: "/figma/journey-06.svg",
    color: "#f97316",
    tint: "#fdeee2",
    border: "#f0913c",
    glow: "rgba(232,119,46,0.35)",
  },
];

const SUMMARY = [
  { value: "5 Months", label: "Be Industry-Ready in 5 Months", color: "#2563eb" },
  { value: "450+", label: "Hiring partners", color: "#7c3aed" },
  { value: "89%", label: "Placement rate", color: "#10b981" },
  { value: "₹29LPA", label: "Average package", color: "#f59e0b" },
];

export default function PlacementSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  /**
   * Walks the six steps on a loop so the journey reads as a sequence without
   * needing a pointer. Driven off an IntersectionObserver so it only runs while
   * the row is on screen, and skipped entirely for reduced-motion.
   */
  useEffect(() => {
    const el = railRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => {
      if (timer) clearInterval(timer);
      timer = undefined;
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !timer) {
          timer = setInterval(() => setActive((i) => (i + 1) % STEPS.length), 1400);
        } else if (!entry.isIntersecting) {
          stop();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      stop();
    };
  }, []);

  return (
    <section className="section-y w-full bg-white">
      <div className="shell">
        {/* Heading */}
        <div className="reveal mx-auto max-w-[640px] text-center">
          <p className="font-mono text-eyebrow font-bold uppercase tracking-[0.15em] text-[#ff8a3d]">
            Placement Journey
          </p>
          <h2 className="mt-5 font-display text-section font-extrabold tracking-[-0.04em] text-[#0f172a]">
            From enrolled to employed
          </h2>
          <p className="mt-5 text-lead text-[#64748b]">
            A structured 6-step journey that starts on day one of your program.
          </p>
        </div>

        {/* Journey timeline */}
        <div className="relative mt-14 lg:mt-[72px]">
          {/* Connector rail — spans medallion centre to medallion centre */}
          <div
            className="absolute left-[8.333%] right-[8.333%] top-[44px] hidden h-0.5 rounded-full lg:block"
            aria-hidden
            style={{
              backgroundImage:
                "linear-gradient(to right, #3b82f6 0%, #8b5cf6 20%, #22c1dc 40%, #f2a516 60%, #12b76a 80%, #e8772e 100%)",
            }}
          />

          <div
            ref={railRef}
            className="fx-stagger relative grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-6"
          >
            {STEPS.map((s, i) => (
              <div key={s.step} className="group flex min-w-0 flex-col items-center text-center">
                <div
                  className={`relative flex size-[76px] shrink-0 items-center justify-center rounded-[26px] border-2 transition-[transform,box-shadow] duration-500 ease-out group-hover:-translate-y-1.5 group-hover:scale-105 sm:size-[88px] ${
                    i === active ? "-translate-y-1.5 scale-105" : ""
                  }`}
                  style={{
                    backgroundColor: s.tint,
                    borderColor: s.border,
                    boxShadow: i === active ? `0 0 46px ${s.glow}` : `0 0 34px ${s.glow}`,
                  }}
                >
                  <Image
                    src={s.icon}
                    alt=""
                    width={34}
                    height={34}
                    className="size-[30px] object-contain sm:size-[34px]"
                  />
                </div>
                <p className="mt-6 font-mono text-[11px] uppercase leading-4 tracking-[0.25em] text-[#98a2b3] sm:text-xs">
                  {s.step}
                </p>
                {/* two lines reserved so every description starts on the same baseline */}
                <h3 className="mt-2.5 flex min-h-[2.5em] items-start justify-center font-display text-[clamp(1rem,0.82rem+0.5vw,1.25rem)] font-extrabold leading-[1.25] text-[#0f172a]">
                  {s.title}
                </h3>
                <p className="mt-2.5 max-w-[26ch] text-[clamp(0.8125rem,0.75rem+0.25vw,0.9375rem)] leading-[1.55] text-[#64748b]">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary strip */}
        <div className="reveal mt-14 grid grid-cols-2 gap-x-6 gap-y-8 rounded-3xl border border-[#e8edf5] bg-[#f8fafc] px-6 py-8 lg:mt-16 lg:grid-cols-4 lg:px-8">
          {SUMMARY.map((item) => (
            <div key={item.label} className="text-center">
              <p
                className="font-display text-[clamp(1.5rem,1rem+1.6vw,2.25rem)] font-extrabold leading-tight tracking-[-0.03em]"
                style={{ color: item.color }}
              >
                {item.value}
              </p>
              <p className="mt-1 text-[13px] leading-5 text-[#64748b]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
