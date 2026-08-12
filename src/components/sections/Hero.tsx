"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** Inner crop geometry captured from each Figma image fill (145:2273–2277). */
const PARTNER_LOGOS = [
  {
    src: "/figma/logo-ibm.png",
    alt: "IBM",
    ratio: 80 / 30,
    inner: "inset-0 size-full object-cover",
  },
  {
    src: "/figma/logo-microsoft.png",
    alt: "Microsoft",
    ratio: 122 / 30,
    inner: "h-[479.45%] left-[-9.09%] top-[-190.41%] w-[117.85%]",
  },
  {
    src: "/figma/logo-iitpatna.png",
    alt: "IIT Patna",
    ratio: 104 / 30,
    inner: "inset-0 size-full object-cover",
  },
  {
    src: "/figma/logo-woolf.png",
    alt: "Woolf",
    ratio: 138 / 30,
    inner: "h-[241.02%] left-0 top-[-72.6%] w-full",
  },
];

/**
 * Faces of the rotating credential cube. Wording follows the credentials copy
 * already on the page: IBM + Microsoft are the joint certifications, Woolf is
 * the EU-credit accredited MSc, IIT Patna is the Vishlesan i-Hub framework.
 */
const CREDENTIALS = [
  {
    logo: "/figma/ibm-skillsbuild.svg",
    alt: "IBM SkillsBuild",
    title: "IBM SkillsBuild Certificate",
    detail: "Applied AI Professional · Issued upon graduation",
  },
  {
    logo: "/figma/badge-microsoft.png",
    alt: "Microsoft",
    title: "Microsoft Certification",
    detail: "Azure AI Fundamentals · Industry-recognised",
  },
  {
    logo: "/figma/badge-iitpatna-hub.png",
    alt: "IIT Patna Vishlesan i-Hub",
    title: "IIT Patna Certification",
    detail: "Vishlesan i-Hub · Academic framework",
  },
  {
    logo: "/figma/logo-woolf-small.png",
    alt: "Woolf University",
    title: "Woolf University Credential",
    detail: "EU-credit accredited · Globally recognised MSc",
  },
];

/** Card height in px — the cube's face offset is half of this. */
const CUBE_H = 88;

const SKILL_BARS = [
  { label: "Prompt Eng.", pct: 92, color: "#2563eb" },
  { label: "LLMOps", pct: 78, color: "#7c3aed" },
  { label: "Agents", pct: 65, color: "#06b6d4" },
];

const MENTOR_AVATARS = [
  { initial: "A", color: "#3b82f6" },
  { initial: "B", color: "#8b5cf6" },
  { initial: "R", color: "#10b981" },
  { initial: "+8", color: "#f59e0b" },
];

const HIRING_PARTNERS = [
  "Google",
  "Microsoft",
  "Amazon",
  "IBM",
  "Adobe",
  "Salesforce",
  "450+",
];

/* Top offsets are fixed px (design y=117/120) so the chips always clear the
   nav card, which floats over the hero and is 1280px wide on desktop. */
const GLASS_CHIPS = [
  {
    label: "GenAI",
    color: "#2563eb",
    className: "left-[45.4%] top-[126px]",
    delay: 0,
  },
  {
    label: "Agentic AI",
    color: "#7c3aed",
    className: "right-[10.4%] top-[112px]",
    delay: 1.2,
  },
  {
    label: "NASSCOM",
    color: "#ff8a3d",
    className: "left-[48.5%] top-[590px]",
    delay: 1.8,
  },
  {
    label: "LLMOps",
    color: "#06b6d4",
    className: "left-[51.3%] bottom-[46px]",
    delay: 2.4,
  },
];

function Blob({ className, color }: { className: string; color: string }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={{
        background: `radial-gradient(closest-side, ${color} 0%, transparent 100%)`,
      }}
    />
  );
}

function GlassChip({
  label,
  color,
  className,
  delay,
}: (typeof GLASS_CHIPS)[number]) {
  return (
    <div
      className={`animate-float absolute z-10 hidden items-center gap-1.5 rounded-full bg-white/80 px-4 py-2 shadow-[0_8px_24px_rgba(15,23,42,0.15)] backdrop-blur-sm md:flex ${className}`}
      style={{ border: `1px solid ${color}30`, animationDelay: `${delay}s` }}
    >
      <span
        className="size-1.5 shrink-0 rounded-sm"
        style={{ backgroundColor: color }}
      />
      <span
        className="whitespace-nowrap font-mono text-[11px] font-bold leading-4"
        style={{ color }}
      >
        {label}
      </span>
    </div>
  );
}

function HeroDashboard() {
  const [credential, setCredential] = useState(0);

  /* Faces advance on a timer; paused for reduced-motion so the card just rests
     on the first credential. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(
      () => setCredential((i) => (i + 1) % CREDENTIALS.length),
      3200,
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="lift w-full overflow-hidden rounded-3xl border border-[#e8edf5] bg-white shadow-[0_44px_110px_rgba(15,23,42,0.22),0_10px_34px_rgba(15,23,42,0.12)] hover:shadow-[0_56px_130px_rgba(15,23,42,0.30)]">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 bg-[#0f172a] px-4 py-3.5 sm:px-5">
        <span className="size-2.5 shrink-0 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 shrink-0 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 shrink-0 rounded-full bg-[#28c840]" />
        <div className="ml-2 min-w-0 flex-1 rounded-lg bg-white/[0.08] px-3 py-1">
          <p className="truncate font-mono text-[10px] leading-4 text-white/50 sm:text-[11px]">
            dashboard.learnbay.co — AI Career Profile
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4 sm:gap-5 sm:p-6">
        {/* Salary growth projection */}
        <div
          className="relative overflow-hidden rounded-2xl p-5"
          style={{
            backgroundImage:
              "linear-gradient(162.17deg, #0f172a 0%, #1e293b 100%)",
          }}
        >
          <div
            className="absolute -top-5 right-2 size-28 rounded-full bg-[rgba(37,99,235,0.3)] blur-[30px]"
            aria-hidden
          />
          <p className="relative font-mono text-[10px] uppercase leading-4 tracking-[1.2px] text-white/50">
            Salary Growth Projection
          </p>

          <div className="relative mt-3 flex items-center gap-3 sm:gap-5">
            <div className="shrink-0">
              <p className="font-mono text-[11px] leading-4 text-white/50">
                Current
              </p>
              <p className="font-display text-2xl font-extrabold leading-tight text-white sm:text-[26px]">
                ₹12L
              </p>
            </div>
            <div className="relative h-0.5 min-w-0 flex-1 rounded-full bg-white/15">
              {/* The arrow sits inside the fill, so it rides the end as it grows */}
              <div
                className="bar-fill absolute inset-y-0 left-0 w-[72%] rounded-full bg-gradient-to-r from-[#2563eb] to-[#06b6d4]"
                style={{ animationDelay: "220ms" }}
              >
                <Image
                  src="/figma/spark-node.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="absolute right-0 top-1/2 size-4 max-w-none -translate-y-1/2 translate-x-1/2"
                />
              </div>
            </div>
            <div className="shrink-0 text-right">
              <p className="font-mono text-[11px] leading-4 text-white/50">
                Potential
              </p>
              <p className="font-display text-2xl font-extrabold leading-tight text-[#06b6d4] sm:text-[26px]">
                ₹35L+
              </p>
            </div>
          </div>

          <div className="relative mt-3.5 flex flex-wrap items-start gap-2">
            {["GenAI", "LLMOps", "Agentic AI"].map((chip) => (
              <span
                key={chip}
                className="whitespace-nowrap rounded-md border border-[rgba(6,182,212,0.25)] bg-[rgba(6,182,212,0.15)] px-2.5 py-1 font-mono text-[10px] font-bold leading-4 text-[#06b6d4]"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* Skill progress + live session */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#e8edf5] bg-[#f8fafc] p-4 sm:p-[19px]">
            <p className="font-mono text-[10px] uppercase leading-4 tracking-[1px] text-[#64748b]">
              AI Skill Progress
            </p>
            {SKILL_BARS.map((bar, i) => (
              <div key={bar.label} className={i === 0 ? "mt-3.5" : "mt-2.5"}>
                <div className="flex items-start justify-between">
                  <span className="text-[11px] font-medium leading-4 text-[#0f172a]">
                    {bar.label}
                  </span>
                  <span className="font-mono text-[10px] leading-4 text-[#64748b]">
                    {bar.pct}%
                  </span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-[#e8edf5]">
                  <div
                    className="bar-fill h-1.5 rounded-full"
                    style={{
                      width: `${bar.pct}%`,
                      backgroundColor: bar.color,
                      animationDelay: `${380 + i * 130}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-[#e8edf5] bg-[#f8fafc] p-4 sm:p-[19px]">
            <div className="flex items-center gap-2">
              <span className="animate-pulse-ring size-2 rounded-full bg-[#10b981]" />
              <span className="font-mono text-[10px] font-bold uppercase leading-4 tracking-[1px] text-[#10b981]">
                Live Now
              </span>
            </div>
            <p className="mt-3.5 font-display text-sm font-bold leading-5 text-[#0f172a]">
              Mentor Session
            </p>
            <p className="mt-1 text-xs leading-[18px] text-[#64748b]">
              Agentic AI — RAG Pipelines
            </p>
            <div className="mt-3.5 flex items-start">
              {MENTOR_AVATARS.map((avatar, i) => (
                <span
                  key={avatar.initial}
                  className={`flex size-[26px] shrink-0 items-center justify-center rounded-full border-2 border-white font-mono text-[10px] font-bold text-white ${
                    i === 0 ? "" : "-ml-2"
                  }`}
                  style={{ backgroundColor: avatar.color }}
                >
                  {avatar.initial}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Credential cube — faces rotate on the X axis */}
        <div className="cube-3d" style={{ height: CUBE_H }}>
          <div
            className="cube-3d__inner"
            style={{ transform: `rotateX(${-90 * credential}deg)` }}
          >
            {CREDENTIALS.map((cred, i) => (
              <div
                key={cred.title}
                className="cube-3d__face"
                style={{ transform: `rotateX(${90 * i}deg) translateZ(${CUBE_H / 2}px)` }}
                aria-hidden={i !== credential}
              >
                <div className="flex h-full items-center gap-4 rounded-2xl border-2 border-[#e8edf5] bg-white p-4 sm:p-5">
                  <Image
                    src={cred.logo}
                    alt={cred.alt}
                    width={48}
                    height={48}
                    className="size-12 shrink-0 object-contain"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-[13px] font-bold leading-5 text-[#0f172a]">
                      {cred.title}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] leading-4 text-[#64748b]">
                      {cred.detail}
                    </p>
                  </div>
                  <Image
                    src="/figma/icon-award.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="size-[18px] shrink-0"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Hiring partners */}
      <div className="border-t border-[#e8edf5] px-4 pb-5 pt-4 sm:px-6">
        <p className="font-mono text-[10px] uppercase leading-4 tracking-[1px] text-[#64748b]">
          Hiring Partners
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          {HIRING_PARTNERS.map((name) => (
            <span
              key={name}
              className="font-display text-xs font-bold leading-[18px] text-[#1e293b] opacity-60"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#f8fafc] pb-10 pt-28 sm:pt-32 lg:pb-[46px] lg:pt-[157px]">
      {/* Ambient gradient blobs */}
      <Blob
        className="right-[-20%] top-[-30%] size-[min(900px,110vw)] blur-[50px]"
        color="rgba(37,99,235,0.09)"
      />
      <Blob
        className="bottom-[-10%] left-[-25%] size-[min(700px,90vw)] blur-[70px]"
        color="rgba(124,58,237,0.07)"
      />
      <Blob
        className="bottom-[10%] right-[10%] size-[min(480px,70vw)] blur-[48px]"
        color="rgba(37,99,235,0.1)"
      />

      {GLASS_CHIPS.map((chip) => (
        <GlassChip key={chip.label} {...chip} />
      ))}

      <div className="shell-wide relative">
        {/* Design insets the copy to x=108 and runs the dashboard out to x=1384,
            so the band is deliberately asymmetric on large screens. */}
        <div className="grid items-start gap-10 lg:-mr-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,552px)] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-0 lg:pl-7 xl:gap-x-[112px]">
          {/* Copy */}
          <div className="min-w-0 max-w-[620px] lg:col-start-1 lg:row-start-1">
            <p className="font-mono text-eyebrow font-bold uppercase tracking-[0.18em] text-[#ff8a3d]">
              AI Is Now a Core Workplace Skill
            </p>

            <h1 className="mt-7 font-display text-hero font-extrabold leading-[1.008] tracking-[-0.039em] text-[#0f172a]">
              Build{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(167.64deg, #2563eb 0%, #4f46e5 50%, #7c3aed 100%)",
                }}
              >
                AI-Ready
              </span>{" "}
              Skills with Domain-Specific Training
            </h1>

            <p className="mt-[26px] text-lead leading-[1.65] text-[#64748b]">
              Achieve{" "}
              <span className="font-semibold text-[#0f172a]">AI readiness</span>{" "}
              with{" "}
              <span className="font-semibold text-[#0f172a]">
                Learnbay&apos;s AI-first
              </span>{" "}
              online courses tailored for professionals.{" "}
              <span className="font-semibold text-[#0f172a]">
                Develop domain expertise
              </span>{" "}
              through industry-led training, mentorship, and real-world AI
              projects.
            </p>

            <div className="mt-5 inline-flex max-w-full items-center gap-2 rounded-[14px] border border-[#e8edf5] bg-white/90 px-4 py-3 shadow-[0_8px_24px_rgba(15,23,42,0.15)]">
              <span className="shrink-0 text-sm font-bold leading-5 text-[#2563eb]">
                ▸
              </span>
              <p className="text-[13.5px] font-bold leading-5 text-[#64748b]">
                India&apos;s Leading{" "}
                <span className="text-[#2861eb]">
                  Project-Based AI Upskilling Platform
                </span>
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#"
                className="sheen group flex h-14 items-center justify-center gap-2.5 rounded-full px-8 drop-shadow-[0_8px_14px_rgba(37,99,235,0.32)] transition-all duration-300 hover:-translate-y-1"
                style={{
                  backgroundImage:
                    "linear-gradient(177.82deg, #2563eb 6.57%, #4f46e5 93.43%)",
                }}
              >
                <span className="whitespace-nowrap font-display text-[15px] font-bold text-white">
                  Get a Free Expert Callback
                </span>
                <span className="flex size-[21px] shrink-0 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1">
                  <Image
                    src="/figma/arrow-right-white.svg"
                    alt=""
                    width={9}
                    height={9}
                    className="size-2 max-w-none"
                  />
                </span>
              </a>

              <a
                href="#"
                className="group flex h-14 items-center justify-center gap-2 rounded-full border-[1.5px] border-[#e8edf5] bg-white px-8 drop-shadow-[0_3px_8px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563eb]"
              >
                <span className="whitespace-nowrap font-display text-[15px] font-semibold text-[#0f172a]">
                  Find My Program
                </span>
                <Image
                  src="/figma/arrow-right-dark.svg"
                  alt=""
                  width={9}
                  height={9}
                  className="size-2 max-w-none shrink-0"
                />
              </a>
            </div>
          </div>

          {/* Dashboard — spans both rows so the logos tuck in beside it */}
          <div className="relative z-10 w-full min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:justify-self-end">
            <HeroDashboard />
          </div>

          {/* Accreditation logos — under the copy, beside the dashboard */}
          {/* Sized to fit the copy column at lg: the row is one line there, and
              the dashboard beside it is opaque, so anything wider than the
              column disappears underneath rather than wrapping. */}
          <div className="flex flex-wrap items-center gap-x-8 gap-y-6 sm:gap-x-12 lg:col-start-1 lg:row-start-2 lg:-ml-8 lg:mt-[69px] lg:gap-x-6 xl:w-max xl:flex-nowrap">
            {PARTNER_LOGOS.map((logo) => (
              <span
                key={logo.alt}
                className="relative block h-6 shrink-0 overflow-hidden sm:h-[30px]"
                style={{ aspectRatio: logo.ratio }}
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={200}
                  height={30}
                  className={`pointer-events-none absolute max-w-none ${logo.inner}`}
                />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
