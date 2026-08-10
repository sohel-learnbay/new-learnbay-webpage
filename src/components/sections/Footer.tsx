"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  FOOTER_DIRECTORY,
  FOOTER_NAV,
  LABS,
  linkCount,
  type DirectoryGroup,
} from "@/data/footer-directory";

/**
 * Footer / Learnbay — Figma node 256:334.
 *
 * Sizes, colours and spacing come straight from that frame, so the literals
 * below are deliberate rather than magic: they are the design's values at its
 * 1440 artboard. Everything is laid out in flow (the reference is absolutely
 * positioned) and collapses to a single column below `lg`.
 *
 * Icons are the frame's own exported assets under /public/figma/ft-*, not
 * redrawn equivalents — several carry brand colour (Git #DE4C36, Pinterest
 * #CB1F27) that a monochrome glyph would lose.
 */

const A = "/figma/ft-";

/** Shared chrome for the small bordered tiles: contact icons, socials, pills. */
const TILE = "border border-white/[0.09] bg-white/[0.05]";
const RULE = "border-white/[0.09]";

const SOCIALS = [
  { file: "linkedin.svg", alt: "LinkedIn", w: 18, h: 18 },
  { file: "youtube.svg", alt: "YouTube", w: 26, h: 18 },
  { file: "instagram.png", alt: "Instagram", w: 18, h: 18 },
  { file: "facebook.svg", alt: "Facebook", w: 18, h: 18 },
  { file: "x.png", alt: "X", w: 20, h: 18 },
  { file: "pinterest.svg", alt: "Pinterest", w: 18, h: 18 },
  { file: "git.svg", alt: "Git", w: 18, h: 18 },
];

const CONTACT = [
  { icon: "phone.svg", href: "tel:+917795687988", lines: ["+91 77956 87988"] },
  { icon: "envelope.svg", href: "mailto:contacts@learnbay.co", lines: ["contacts@learnbay.co"] },
  {
    icon: "at.svg",
    lines: ["#1090, 1st Floor, 18th Cross Road,", "Sector 3, HSR Layout, Bengaluru 560102"],
  },
];

const POLICIES = ["Terms & Conditions", "Refund / Cancellation Policy", "Privacy Policy", "Sitemap"];

/** Card networks ship as artwork; the other two pair a glyph with a label. */
const PAY_MARKS = [
  { file: "visa.svg", alt: "Visa", w: 43, h: 14 },
  { file: "mastercard.svg", alt: "Mastercard", w: 18, h: 14 },
  { file: "upi.svg", alt: "UPI", w: 28, h: 14 },
];

const PAY_METHODS = [
  { file: "bank.svg", label: "Net Banking" },
  { file: "creditcard.svg", label: "No-Cost EMI" },
];

/* ------------------------------------------------------------------ pieces */

function DirectoryRow({
  group,
  index,
  open,
  onToggle,
}: {
  group: DirectoryGroup;
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const panelId = `footer-dir-${index}`;

  return (
    <div
      className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
        open ? "border-white/[0.14] bg-white/[0.04]" : `${RULE} bg-white/[0.02] hover:bg-white/[0.035]`
      }`}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full cursor-pointer items-center gap-[13px] px-[18px] py-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2563eb]"
        >
          <span className="shrink-0 font-space-mono text-[9px] leading-none tracking-[0.9px] text-[#6b748a]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1 font-display text-[14px] font-bold leading-snug tracking-[-0.07px] text-white">
            {group.title}
          </span>
          <span className="hidden shrink-0 rounded-full bg-white/[0.05] px-[9px] py-1 font-space-mono text-[9px] leading-none tracking-[0.72px] text-[#6b748a] sm:block">
            {linkCount(group)} LINKS
          </span>
          <span
            className={`flex size-[22px] shrink-0 items-center justify-center rounded-full border bg-white/[0.05] transition-colors duration-300 ${
              open ? "border-[#2563eb]" : `${RULE} group-hover:border-white/25`
            }`}
          >
            <Image
              src={`${A}${open ? "caret-open.svg" : "caret.svg"}`}
              alt=""
              width={12}
              height={12}
              className={`size-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            />
          </span>
        </button>
      </h3>

      {/*
        The panel collapses with a 0fr→1fr grid row rather than unmounting, so
        every course link stays in the markup for crawlers while hidden. `inert`
        is what keeps a collapsed panel out of the tab order — without it, focus
        lands on links nobody can see.
      */}
      <div
        id={panelId}
        inert={!open}
        className="grid transition-[grid-template-rows,opacity] duration-350 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
      >
        <div className="overflow-hidden">
          <div className="flex flex-col gap-3 px-[18px] pb-[18px] pt-0.5 sm:pl-[51px]">
            {group.sections.map((section, i) => (
              <div key={section.label ?? i}>
                {section.label && (
                  <p className="mb-1.5 font-space-mono text-[9px] uppercase leading-none tracking-[0.9px] text-[#6b748a]">
                    {section.label}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-y-1.5">
                  {section.items.map((item, j) => (
                    <span key={item} className="flex items-center gap-3 py-[3px] pr-3 last:pr-0">
                      <a
                        href="#"
                        className="font-display text-[12.5px] leading-snug text-[#8a94a8] transition-colors duration-200 hover:text-white"
                      >
                        {item}
                      </a>
                      {j < section.items.length - 1 && (
                        <span aria-hidden className="h-[11px] w-px shrink-0 bg-white/[0.09]" />
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function LabCard({ lab }: { lab: (typeof LABS)[number] }) {
  return (
    <div className="flex min-w-0 flex-col bg-[#1e293b] px-[22px] py-6">
      <div className="flex items-center gap-[9px]">
        <p className="font-display text-[15px] font-extrabold leading-snug tracking-[-0.15px] text-white">
          {lab.city}
        </p>
        {lab.hq && (
          <span className="rounded-[20px] border border-[#2563eb]/[0.28] bg-[#2563eb]/[0.08] px-2 py-[3px] font-space-mono text-[8.5px] leading-none tracking-[1.19px] text-[#06b6d4]">
            HQ
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-[13px] font-medium leading-[1.65] text-[#94a3b8]">
        {lab.address}
      </p>
      <a
        href="#"
        className="group mt-auto flex items-center gap-px pt-4 font-space-mono text-[9.5px] font-bold leading-none tracking-[0.95px] text-[#06b6d4] transition-opacity duration-200 hover:opacity-80"
      >
        GET DIRECTIONS
        <Image
          src={`${A}arrow-right.svg`}
          alt=""
          width={14}
          height={14}
          className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
        />
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ footer */

export default function Footer() {
  // Keyed by title rather than index so reordering the data can't silently open
  // the wrong group. The frame shows the first category expanded.
  const [openGroup, setOpenGroup] = useState<string | null>(FOOTER_DIRECTORY[0].title);

  return (
    <footer className="relative w-full overflow-hidden bg-[#0b1120]">
      {/* Frame's "Top Glow" — decorative, sits behind the CTA banner */}
      <Image
        src={`${A}topglow.svg`}
        alt=""
        aria-hidden
        width={1100}
        height={520}
        priority={false}
        className="pointer-events-none absolute left-1/2 top-[-160px] h-[520px] w-[1100px] max-w-none -translate-x-1/2 select-none"
      />

      <div className="relative">
        {/* ---------------------------------------------------------- CTA */}
        <div className="footer-shell pt-16">
          <div
            className="relative overflow-hidden rounded-3xl shadow-[0_24px_60px_0_rgba(79,70,229,0.34)]"
            style={{
              backgroundImage:
                "linear-gradient(147.68deg, #2563eb 0%, #4f46e5 39.344%, #7c3aed 81.967%)",
            }}
          >
            <Image
              src={`${A}sheen.svg`}
              alt=""
              aria-hidden
              width={700}
              height={700}
              className="pointer-events-none absolute left-[740px] top-[60px] size-[700px] max-w-none select-none"
            />
            <div className="relative flex flex-col items-start gap-8 px-8 py-10 sm:px-11 sm:py-[38px] lg:h-[196px] lg:flex-row lg:items-center lg:justify-between lg:gap-6">
              <div className="min-w-0 flex-1">
                <p className="font-space-mono text-[10.5px] leading-none tracking-[2.1px] text-white/75">
                  START YOUR AI CAREER
                </p>
                <p className="mt-[11px] font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.125rem)] font-extrabold leading-[1.12] tracking-[-0.748px] text-white">
                  Ready to become AI-ready?
                </p>
                <p className="mt-[9px] max-w-[440px] font-display text-[14.5px] leading-[1.6] text-white/[0.82]">
                  Talk to an expert and find the right program for your background, goals and
                  timeline.
                </p>
              </div>
              <a
                href="#"
                className="group flex shrink-0 items-center gap-2 rounded-full bg-white px-[30px] py-[17px] shadow-[0_12px_30px_0_rgba(2,6,23,0.24)] transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="whitespace-nowrap font-display text-[15.5px] font-bold leading-none text-[#2563eb]">
                  Book Free Counselling
                </span>
                <span
                  aria-hidden
                  className="font-display text-[15.5px] leading-none text-[#2563eb] transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* -------------------------------------------------- main grid */}
        <div className="footer-shell flex flex-col gap-10 pb-11 pt-[60px] sm:flex-row sm:flex-wrap lg:flex-nowrap">
          <div className="flex w-full flex-col gap-[18px] sm:w-full lg:w-[367px] lg:shrink-0">
            <Link href="/" aria-label="Learnbay — go to homepage" className="block w-max">
              <span className="relative block h-[34px] w-[150px] overflow-hidden">
                <Image
                  src="/figma/footer-logo.png"
                  alt="Learnbay"
                  width={190}
                  height={95}
                  className="absolute left-[-4.77%] top-[-79.49%] h-[243.41%] w-[110.38%] max-w-none object-cover"
                />
              </span>
            </Link>

            <div className="flex flex-col gap-[13px]">
              {CONTACT.map((row) => {
                const body = (
                  <>
                    <span
                      className={`flex size-[30px] shrink-0 items-center justify-center rounded-[9px] ${TILE}`}
                    >
                      <Image src={`${A}${row.icon}`} alt="" width={16} height={16} className="size-4" />
                    </span>
                    <span className="min-w-0 pt-[5px] font-display text-[14px] leading-[1.55] text-[#c3cad9]">
                      {row.lines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </span>
                  </>
                );
                return row.href ? (
                  <a
                    key={row.icon}
                    href={row.href}
                    className="flex items-start gap-3 transition-opacity duration-200 hover:opacity-80"
                  >
                    {body}
                  </a>
                ) : (
                  <div key={row.icon} className="flex items-start gap-3">
                    {body}
                  </div>
                );
              })}
            </div>

            <p className="font-display text-[12.5px] leading-[1.75] text-[#6b748a]">
              Enroll in Learnbay&apos;s AI-tech courses to gain high-demand skills like GenAI,
              Agentic AI, Data Science, Cloud &amp; DevOps, SDE and Data Analytics with live classes
              and career support.
            </p>

            <div className="flex max-w-[345px] flex-wrap gap-2">
              {SOCIALS.map((s) => (
                <a
                  key={s.alt}
                  href="#"
                  aria-label={s.alt}
                  className={`flex size-9 items-center justify-center rounded-[10px] transition-transform duration-250 hover:-translate-y-1 ${TILE}`}
                >
                  <Image
                    src={`${A}${s.file}`}
                    alt={s.alt}
                    width={s.w}
                    height={s.h}
                    style={{ width: s.w, height: s.h }}
                    className="object-contain"
                  />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_NAV.map((col) => (
            <nav
              key={col.title}
              aria-label={col.title}
              className={`flex min-w-0 flex-col ${
                col.title === "Programs"
                  ? "sm:w-[calc(50%-1.25rem)] lg:w-[155px] lg:shrink-0"
                  : col.title === "Support"
                    ? "sm:w-[calc(50%-1.25rem)] lg:w-[180px] lg:shrink-0"
                    : "sm:w-[calc(50%-1.25rem)] lg:w-auto lg:flex-1"
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="h-[13px] w-[3px] shrink-0 rounded-sm"
                  style={{ backgroundColor: col.accent }}
                />
                <p className="font-display text-[14px] font-extrabold leading-none tracking-[-0.07px] text-white">
                  {col.title}
                </p>
              </div>

              <div className="mt-4 flex flex-col gap-[11px]">
                {col.links.map((link) => (
                  <a
                    key={link.label}
                    href="#"
                    /* The frame sets these nowrap and lets a long label run past
                       its 155px column; only do that once the columns exist. */
                    className="flex items-center gap-1.5 font-display text-[13.5px] leading-snug text-[#8a94a8] transition-colors duration-200 hover:text-white lg:whitespace-nowrap"
                  >
                    {link.label}
                    {link.badge && (
                      <span className="rounded-full bg-[#10b981]/[0.12] px-[7px] py-[3px] font-space-mono text-[7.5px] uppercase leading-none tracking-[0.75px] text-[#10b981]">
                        {link.badge}
                      </span>
                    )}
                  </a>
                ))}
              </div>

              {col.title === "Support" && (
                <div className="mt-6 flex flex-col gap-3">
                  <p className="font-space-mono text-[9px] leading-none tracking-[1.26px] text-[#6b748a]">
                    DOWNLOAD OUR APP
                  </p>
                  <a
                    href="#"
                    className={`flex items-center gap-3 rounded-[14px] border border-white/[0.09] bg-white/[0.04] p-3 transition-colors duration-200 hover:border-white/20`}
                  >
                    <Image
                      src={`${A}qr.png`}
                      alt="Scan to download the Learnbay app"
                      width={56}
                      height={56}
                      className="size-14 shrink-0 rounded-[5px] object-cover"
                    />
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="font-space-mono text-[8px] leading-none tracking-[0.64px] text-[#6b748a]">
                        GET IT ON
                      </span>
                      <span className="whitespace-nowrap font-display text-[14px] font-extrabold leading-none tracking-[-0.14px] text-white">
                        Google Play
                      </span>
                    </span>
                  </a>
                </div>
              )}
            </nav>
          ))}
        </div>

        {/* ------------------------------------------------ lab addresses */}
        <div className={`border-t ${RULE}`}>
          <div className="footer-shell flex flex-col gap-8 py-14">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span
                  className={`flex size-8 shrink-0 items-center justify-center rounded-[9px] border border-white/[0.09] bg-white/[0.04]`}
                >
                  <Image src={`${A}mappin.svg`} alt="" width={16} height={16} className="size-4" />
                </span>
                <h2 className="font-display text-[19px] font-extrabold leading-snug tracking-[-0.19px] text-white">
                  Project Innovation Lab addresses
                </h2>
              </div>
              <p className="font-space-mono text-[11px] leading-none tracking-[1.76px] text-white">
                7 LABS ACROSS INDIA · CAPSTONE &amp; PROJECT SESSIONS
              </p>
            </div>

            {/* The 1px grid gap over a tinted background draws every hairline —
                no per-cell nth-child rules to rewrite at each breakpoint. */}
            <div
              className={`grid gap-px overflow-hidden rounded-2xl border ${RULE} bg-white/10 sm:grid-cols-2 lg:grid-cols-4`}
            >
              {LABS.map((lab) => (
                <LabCard key={lab.city} lab={lab} />
              ))}

              <div className="flex min-w-0 flex-col bg-[#253145] px-[22px] py-6">
                <p className="font-display text-[14px] font-extrabold leading-snug tracking-[-0.14px] text-white">
                  More locations
                </p>
                <p className="mt-1.5 font-display text-[12.5px] font-medium leading-[1.6] text-[#94a3b8]">
                  Project sessions also run in additional cities by cohort.
                </p>
                <a
                  href="#"
                  className="group mt-auto flex w-max items-center gap-[9px] rounded-[10px] border border-white/20 px-[18px] py-[11px] pt-[11px] font-display text-[13px] font-bold leading-none text-white transition-colors duration-200 hover:border-white/40"
                >
                  View more
                  <Image
                    src={`${A}arrow-down.svg`}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* --------------------------------------- all programs (SEO) */}
        <div className={`border-t bg-[#080d18] ${RULE}`}>
          <div className="footer-shell pb-2.5 pt-[34px]">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-space-mono text-[10px] leading-none tracking-[1.8px] text-[#6b748a]">
                ALL PROGRAMS &amp; RESOURCES
              </p>
              <p className="font-display text-[12px] leading-none text-[#6b748a]">
                Expand a category to browse every program
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              {FOOTER_DIRECTORY.map((group, i) => (
                <DirectoryRow
                  key={group.title}
                  group={group}
                  index={i}
                  open={openGroup === group.title}
                  onToggle={() =>
                    setOpenGroup((current) => (current === group.title ? null : group.title))
                  }
                />
              ))}
            </div>
          </div>
        </div>

        {/* ------------------------------------------------------- legal */}
        <div className={`border-t bg-[#080d18] ${RULE}`}>
          <div className="footer-shell pb-[26px] pt-[22px]">
            <div className="flex flex-wrap items-center justify-between gap-y-3">
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
                <p className="font-display text-[12.5px] leading-none text-[#6b748a]">
                  © 2015–2026 Learnbay by Learnvista Pvt. Ltd. All rights reserved.
                </p>
                <span
                  className={`flex items-center gap-[7px] rounded-full border border-white/[0.09] bg-white/[0.04] px-3 py-[5px]`}
                >
                  <Image src={`${A}dot.svg`} alt="" width={6} height={6} className="size-1.5" />
                  <span className="font-space-mono text-[8.5px] leading-none tracking-[1.02px] text-[#c3cad9]">
                    NASSCOM MEMBER
                  </span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-y-2">
                {POLICIES.map((item, i) => (
                  <a
                    key={item}
                    href="#"
                    className={`px-3.5 font-display text-[12.5px] leading-none text-[#8a94a8] transition-colors duration-200 first:pl-0 last:pr-0 hover:text-white ${
                      i > 0 ? `border-l ${RULE}` : ""
                    }`}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>

            <div className={`mt-[18px] flex flex-wrap items-center gap-x-2.5 gap-y-2 border-t pt-[18px] ${RULE}`}>
              <span className="font-space-mono text-[8.5px] leading-none tracking-[1.19px] text-[#6b748a]">
                WE ACCEPT
              </span>
              {PAY_MARKS.map((m) => (
                <span
                  key={m.alt}
                  className={`flex items-center rounded-[7px] px-[11px] py-1.5 ${TILE}`}
                >
                  <Image
                    src={`${A}${m.file}`}
                    alt={m.alt}
                    width={m.w}
                    height={m.h}
                    style={{ width: m.w, height: m.h }}
                    className="object-contain"
                  />
                </span>
              ))}
              {PAY_METHODS.map((m) => (
                <span
                  key={m.label}
                  className={`flex items-center gap-[5px] rounded-[7px] px-[11px] py-1.5 ${TILE}`}
                >
                  <Image src={`${A}${m.file}`} alt="" width={14} height={14} className="size-3.5" />
                  <span className="whitespace-nowrap font-display text-[11px] font-bold leading-none text-[#c3cad9]">
                    {m.label}
                  </span>
                </span>
              ))}
              <span className="flex items-center gap-1.5 rounded-[7px] border border-[#10b981]/30 bg-[#10b981]/[0.08] px-[11px] py-1.5">
                <Image src={`${A}lock.svg`} alt="" width={14} height={14} className="size-3.5" />
                <span className="whitespace-nowrap font-display text-[11px] font-bold leading-none text-[#6ee7b7]">
                  100% secure payments
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
