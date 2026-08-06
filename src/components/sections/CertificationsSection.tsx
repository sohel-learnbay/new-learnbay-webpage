"use client";

import Image from "next/image";
import { useState } from "react";

const ISSUERS = ["IBM", "Microsoft", "IIT Patna", "Woolf / NASSCOM"];

/** 145:1144–145:1164 — the four proof points beside the certificate. */
const POINTS = [
  {
    glyph: "⛨",
    bg: "rgba(37,99,235,0.18)",
    color: "#2563eb",
    title: "94% recruiter acceptance",
    body: "Employers accept IBM-class credentials at 94% — vs 62% for unknown issuers (NACE).",
  },
  {
    glyph: "in",
    bg: "rgba(16,185,129,0.18)",
    color: "#10b981",
    title: "Auto-verified on LinkedIn",
    body: "LinkedIn now verifies certificates directly in your profile — recruiter-searchable from day one.",
  },
  {
    glyph: "★",
    bg: "rgba(249,115,22,0.18)",
    color: "#f97316",
    title: "Strengthens your application",
    body: "88% of employers say a professional certificate strengthens a candidate’s application.",
  },
  {
    glyph: "⏱",
    bg: "rgba(124,58,237,0.18)",
    color: "#7c3aed",
    title: "Yours within 90 days",
    body: "Issued after course completion — no extra exams, no extra fees.",
  },
];

const STATS = [
  { value: "35,000", suffix: "+", label: "Alumni certified" },
  { value: "450", suffix: "+", label: "Hiring partners recognise it" },
  { value: "88", suffix: "%", label: "Employers say certificates strengthen applications" },
  { value: "1", suffix: "- click", label: "Verified LinkedIn addition" },
];

export default function CertificationsSection() {
  const [issuer, setIssuer] = useState(ISSUERS[0]);

  return (
    <section className="section-y w-full bg-[#0f172a]">
      <div className="shell">
        <div className="reveal flex flex-col items-center gap-5 text-center">
          <p className="font-space-mono text-[13px] uppercase leading-normal tracking-[0.2em] text-[#f97316]">
            Industry-Recognized Certifications • Valued by Employers
          </p>
          <h2 className="font-display text-section font-extrabold tracking-[-0.01em] text-white">
            Learn here to Certify <span className="text-[#f97316]">Your Potential</span>
          </h2>
          <p className="max-w-[640px] text-body text-[#94a3b8]">
            Earn industry certifications to showcase expertise and advance your career.
          </p>
        </div>

        {/* Issuer tabs */}
        <div className="mt-14 flex justify-center">
          <div
            role="tablist"
            aria-label="Certificate issuer"
            className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full border border-white/[0.08] bg-white/[0.05] p-1.5"
          >
            {ISSUERS.map((name) => {
              const active = name === issuer;
              return (
                <button
                  key={name}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setIssuer(name)}
                  className={`whitespace-nowrap rounded-full px-6 py-2.5 text-[14.5px] leading-normal transition-colors duration-300 ${
                    active
                      ? "bg-white font-bold text-[#0f172a]"
                      : "text-[#94a3b8] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[minmax(0,520px)_minmax(0,560px)] lg:gap-16">
          {/* Proof points */}
          <div className="flex min-w-0 flex-col gap-6">
            <p className="font-space-mono text-[11px] uppercase leading-none tracking-[1.76px] text-[#93b4f8]">
              ✦ Issued upon graduation
            </p>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <h3 className="max-w-[400px] font-display text-h4 font-extrabold leading-[1.22] text-white">
                Course Completion Certificate from
              </h3>
              {/* 103x42 clip window over the 110.68%-wide source, per 145:1141 */}
              <span className="relative block h-[42px] w-[103px] shrink-0 overflow-hidden">
                <Image
                  src="/figma/cert-ibm-wordmark.png"
                  alt={issuer}
                  width={114}
                  height={42}
                  className="absolute left-0 top-[-0.06%] h-[100.13%] w-[110.68%] max-w-none"
                />
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {POINTS.map((point) => (
                <div
                  key={point.title}
                  className="flex flex-col gap-2.5 rounded-[14px] border border-white/[0.08] bg-white/[0.04] p-4"
                >
                  <span
                    className="flex size-8 shrink-0 items-center justify-center rounded-[9px] font-display text-[13px] font-bold"
                    style={{ backgroundColor: point.bg, color: point.color }}
                    aria-hidden
                  >
                    {point.glyph}
                  </span>
                  <p className="font-display text-sm font-bold leading-tight text-white">
                    {point.title}
                  </p>
                  <p className="text-[12.5px] leading-[1.55] text-[#94a3b8]">{point.body}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certificate stage */}
          <div className="relative min-w-0">
            <Image
              src="/figma/cert-genai-preview.png"
              alt={`${issuer} course completion certificate`}
              width={560}
              height={365}
              className="w-full rounded-[14px] shadow-[4px_4px_10px_rgba(0,0,0,0.25)]"
            />

            {/* Add-to-LinkedIn chip sits over the certificate's bottom-right corner */}
            <span className="absolute bottom-3 right-4 flex items-center gap-2 rounded-full bg-white px-[15px] py-2 shadow-[0_10px_26px_rgba(2,6,23,0.4)]">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-[5px] bg-[#0a66c2] font-display text-[11px] font-extrabold text-white">
                in
              </span>
              <span className="whitespace-nowrap font-display text-xs font-bold text-[#0f172a]">
                Add to LinkedIn
              </span>
            </span>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              <span className="flex items-center gap-2">
                <Image
                  src="/figma/cert-verified-dot.svg"
                  alt=""
                  width={8}
                  height={8}
                  className="size-2 shrink-0"
                />
                <span className="font-display text-[13px] font-bold text-white">
                  Verified credential
                </span>
                <span className="text-[13px] text-[#94a3b8]">· Fortune 500 recognised</span>
              </span>
              <span className="rounded-full border border-[rgba(37,99,235,0.35)] bg-[rgba(37,99,235,0.12)] px-4 py-2 font-space-mono text-[11px] uppercase leading-none tracking-[1.1px] text-[#93b4f8]">
                Verify by QR
              </span>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="reveal mt-14 flex flex-col gap-8 rounded-[20px] border border-white/[0.08] bg-white/[0.04] px-2.5 py-6 sm:flex-row">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex min-w-0 flex-1 flex-col items-center gap-1 px-4 ${
                i === 0 ? "" : "sm:border-l sm:border-white/[0.08]"
              }`}
            >
              <p className="flex items-baseline gap-0.5 font-display font-extrabold">
                <span className="text-[32px] leading-none tracking-[-0.32px] text-white">
                  {stat.value}
                </span>
                <span className="text-2xl leading-none text-[#f97316]">{stat.suffix}</span>
              </p>
              <p className="text-center text-[13px] leading-snug text-[#94a3b8]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
