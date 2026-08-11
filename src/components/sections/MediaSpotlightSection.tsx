"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Media Spotlight — Figma node 46:19654.
 *
 * A scroll-snapped rail rather than a transform carousel: the browser keeps
 * pointer, trackpad and keyboard scrolling working for free, and the arrows and
 * dots drive the same `scrollTo` the user could reach by dragging. That also
 * means the cards stay in the document for crawlers instead of living behind a
 * translated track.
 *
 * Each outlet's wordmark is set in its own brand colours, so they are inline
 * markup rather than one shared style.
 */
type Article = {
  outlet: React.ReactNode;
  date: string;
  tag: string;
  tagColor: string;
  tagBg: string;
  headline: React.ReactNode;
  href: string;
};

const WORDMARK = "font-display text-[15px] font-extrabold leading-none tracking-[-0.15px]";

const ARTICLES: Article[] = [
  {
    outlet: (
      <span className={WORDMARK}>
        <span className="text-[#00539b]">FINANCIAL </span>
        <span className="text-[#e4002b]">EXPRESS</span>
      </span>
    ),
    date: "12 JULY",
    tag: "GROWTH & HIRING",
    tagColor: "#10b981",
    tagBg: "rgba(16,185,129,0.09)",
    headline: (
      <>
        Learnbay achieves{" "}
        <span className="font-extrabold text-[#2563eb]">300% surge</span>; to expand workforce
        amidst impressive job market recognition
      </>
    ),
    href: "#",
  },
  {
    outlet: (
      /* The frame sets this wordmark in Lora; Instrument Serif is the serif the
         project already loads, so it stands in rather than adding a font. */
      <span className="font-serif text-base font-bold leading-none tracking-[-0.16px] text-[#c8102e]">
        Business Standard
      </span>
    ),
    date: "20 NOVEMBER",
    tag: "PARTNERSHIPS",
    tagColor: "#7c3aed",
    tagBg: "rgba(124,58,237,0.09)",
    headline:
      "Learnbay collaborates with Woolf to launch Master's Degree in Computer Science & Data Science specializations",
    href: "#",
  },
  {
    outlet: (
      <span className={WORDMARK}>
        <span className="text-[#c8102e]">Manufacturing</span>
        <span className="font-normal text-[#0f172a]">Today</span>
      </span>
    ),
    date: "25 MAY",
    tag: "INDUSTRY OUTLOOK",
    tagColor: "#2563eb",
    tagBg: "rgba(37,99,235,0.09)",
    headline: "The rising horizon: Data Science and AI in the EdTech 2.0 era",
    href: "#",
  },
  {
    outlet: <span className={`${WORDMARK} text-[#d0021b]`}>DATAQUEST</span>,
    date: "13 JANUARY",
    tag: "DOMAIN INSIGHT",
    tagColor: "#f97316",
    tagBg: "rgba(249,115,22,0.09)",
    headline: "How data science can disrupt the fintech industry?",
    href: "#",
  },
];

const ALSO_FEATURED = [
  "Financial Express",
  "Business Standard",
  "Manufacturing Today",
  "DataQuest",
  "Your Story",
  "Analytics India",
  "The Print",
  "CXO Today",
];

export default function MediaSpotlightSection() {
  const railRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  /** Derive the active dot from real scroll position so dragging stays in sync. */
  const syncIndex = useCallback(() => {
    const rail = railRef.current;
    if (!rail) return;
    const card = rail.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 20;
    setIndex(Math.round(rail.scrollLeft / step));
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    rail.addEventListener("scroll", syncIndex, { passive: true });
    return () => rail.removeEventListener("scroll", syncIndex);
  }, [syncIndex]);

  const scrollTo = (i: number) => {
    const rail = railRef.current;
    const card = rail?.firstElementChild as HTMLElement | null;
    if (!rail || !card) return;
    const clamped = Math.max(0, Math.min(i, ARTICLES.length - 1));
    rail.scrollTo({ left: clamped * (card.offsetWidth + 20), behavior: "smooth" });
  };

  return (
    <section className="section-y w-full bg-[#f8fafc]">
      <div className="shell">
        {/* Head */}
        <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <p className="font-space-mono text-[10px] uppercase leading-none tracking-[0.28em] text-[#ff8a3d]">
              Media Spotlight · Featured In
            </p>
            <h2 className="mt-4 font-display text-section font-extrabold tracking-[-0.04em] text-[#0f172a]">
              Not our words. <span className="text-[#2563eb]">Theirs.</span>
            </h2>
            <p className="mt-4 max-w-[46ch] text-[15px] leading-6 text-[#64748b]">
              National business and technology media covering Learnbay&apos;s programs,
              partnerships and learner outcomes.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            {[-1, 1].map((dir) => (
              <button
                key={dir}
                type="button"
                onClick={() => scrollTo(index + dir)}
                aria-label={dir < 0 ? "Previous articles" : "Next articles"}
                disabled={dir < 0 ? index === 0 : index >= ARTICLES.length - 1}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-[#e2e8f0] bg-white text-[#0f172a] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#2563eb] hover:text-[#2563eb] disabled:cursor-default disabled:opacity-40 disabled:hover:translate-y-0 disabled:hover:border-[#e2e8f0] disabled:hover:text-[#0f172a]"
              >
                {dir < 0 ? "←" : "→"}
              </button>
            ))}
          </div>
        </div>

        {/* Rail */}
        <div
          ref={railRef}
          className="-mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-1 no-scrollbar sm:mx-0 sm:px-0"
        >
          {ARTICLES.map((article, i) => (
            <a
              key={article.date}
              href={article.href}
              className={`group flex min-h-[300px] w-[300px] shrink-0 snap-start flex-col gap-[15px] rounded-[20px] border bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-12px_rgba(15,23,42,0.18)] sm:w-[356px] ${
                i === index ? "border-[#2563eb]/35" : "border-[#e2e8f0]"
              }`}
            >
              <span className="flex w-full items-center justify-between gap-3">
                {article.outlet}
                <span className="shrink-0 font-space-mono text-[9.5px] leading-none tracking-[0.12em] text-[#94a3b8]">
                  {article.date}
                </span>
              </span>

              <span
                className="w-max rounded-full px-2.5 py-1 font-space-mono text-[9px] leading-none tracking-[0.12em]"
                style={{ color: article.tagColor, backgroundColor: article.tagBg }}
              >
                {article.tag}
              </span>

              <span className="font-display text-[17px] font-bold leading-[1.4] text-[#0f172a]">
                {article.headline}
              </span>

              <span className="mt-auto w-full border-t border-[#e2e8f0] pt-3.5 font-space-mono text-[10px] leading-none tracking-[0.1em] text-[#64748b] transition-colors duration-300 group-hover:text-[#2563eb]">
                READ ARTICLE ↗
              </span>
            </a>
          ))}
        </div>

        {/* Dots */}
        <div className="mt-8 flex items-center justify-center gap-1.5">
          {ARTICLES.map((article, i) => (
            <button
              key={article.date}
              type="button"
              onClick={() => scrollTo(i)}
              aria-label={`Go to article ${i + 1}`}
              aria-current={i === index}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                i === index ? "w-6 bg-[#2563eb]" : "w-1.5 bg-[#cbd5e1] hover:bg-[#94a3b8]"
              }`}
            />
          ))}
        </div>

        {/* Also featured in */}
        <div className="mt-8 flex flex-col items-center gap-3.5">
          <p className="font-space-mono text-[9.5px] uppercase leading-none tracking-[0.16em] text-[#94a3b8]">
            Also featured in
          </p>
          <div
            className="marquee-host w-full overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white py-6 mask-[linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]"
            style={{ "--marquee-duration": "26s" } as React.CSSProperties}
          >
            <div className="animate-marquee flex w-max">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex items-center gap-14 pr-14">
                  {ALSO_FEATURED.map((name) => (
                    <span
                      key={`${copy}-${name}`}
                      className="whitespace-nowrap font-display text-[15px] font-extrabold leading-none tracking-[-0.15px] text-[#94a3b8]"
                    >
                      {name}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
