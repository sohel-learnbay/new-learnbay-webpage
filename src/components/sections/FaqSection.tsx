"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { FAQS, FAQ_PREVIEW_COUNT } from "@/data/faqs";

const HELPFUL_LINKS = [
  "Program Brochures",
  "Curriculum Download",
  "Free Counselling",
  "Student Reviews",
];

export default function FaqSection() {
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(5);
  const [expanded, setExpanded] = useState(false);

  const searching = query.trim().length > 0;

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FAQS;
    return FAQS.filter((faq) =>
      [faq.question, ...faq.answer, ...(faq.bullets ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  const visible = searching || expanded ? matches : matches.slice(0, FAQ_PREVIEW_COUNT);
  const hiddenCount = matches.length - visible.length;

  return (
    <section className="section-y w-full bg-white">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,368px)_minmax(0,1fr)] lg:gap-16 xl:gap-20">
          {/* Left column */}
          <div className="flex min-w-0 flex-col items-start">
            <div className="flex items-center gap-2">
              <span className="h-px w-5 bg-[#ff8a3d]" />
              <span className="font-mono text-eyebrow font-bold uppercase tracking-[0.15em] text-[#ff8a3d]">
                FAQ
              </span>
            </div>

            <h2 className="mt-5 font-display text-[clamp(1.875rem,1.2rem+2.4vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#0f172a]">
              Frequently asked questions
            </h2>

            <div className="mt-6 flex h-12 w-full items-center gap-2.5 rounded-2xl border-[1.5px] border-[#e8edf5] bg-[#f8fafc] px-4 transition-colors duration-200 focus-within:border-[#2563eb] focus-within:bg-white">
              <Image
                src="/figma/icon-search.svg"
                alt=""
                width={16}
                height={16}
                className="size-4 shrink-0"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search FAQ…"
                aria-label="Search frequently asked questions"
                className="min-w-0 flex-1 bg-transparent text-sm text-[#0f172a] outline-none placeholder:text-[rgba(15,23,42,0.5)]"
              />
              {searching && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="shrink-0 cursor-pointer text-base leading-none text-[#94a3b8] transition-colors hover:text-[#0f172a]"
                >
                  ×
                </button>
              )}
            </div>

            {searching && (
              <p className="mt-3 font-mono text-[11px] leading-4 text-[#64748b]">
                {matches.length} {matches.length === 1 ? "result" : "results"}
              </p>
            )}

            <div className="mt-8 w-full">
              <p className="font-mono text-[11px] uppercase leading-4 tracking-[0.08em] text-[#64748b]">
                Helpful Links
              </p>
              <div className="mt-4">
                {HELPFUL_LINKS.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="group flex items-center gap-2 border-b border-[#e8edf5] py-3"
                  >
                    <Image
                      src="/figma/chevron-right-blue.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    />
                    <span className="text-sm font-semibold leading-5 text-[#1e293b] transition-colors duration-300 group-hover:text-[#2563eb]">
                      {link}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Accordion */}
          <div className="flex min-w-0 flex-col items-stretch">
            {visible.length === 0 && (
              <p className="py-6 text-[15px] leading-6 text-[#64748b]">
                No questions match “{query.trim()}”. Try a different keyword, or{" "}
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="cursor-pointer font-semibold text-[#2563eb] underline underline-offset-2"
                >
                  clear the search
                </button>
                .
              </p>
            )}

            {visible.map((faq) => {
              const index = FAQS.indexOf(faq);
              const open = openIndex === index;
              return (
                <div key={faq.question} className="border-b border-[#e8edf5]">
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left sm:py-6"
                  >
                    <span className="font-display text-[clamp(0.9375rem,0.85rem+0.4vw,1.125rem)] font-bold leading-[1.3] text-[#0f172a] transition-colors duration-200 group-hover:text-[#2563eb]">
                      {faq.question}
                    </span>
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-250 ${
                        open ? "bg-[#2563eb]" : "bg-[#f8fafc] group-hover:bg-[#e8effc]"
                      }`}
                    >
                      <Image
                        src={
                          open
                            ? "/figma/chevron-down-white.svg"
                            : "/figma/chevron-down-slate.svg"
                        }
                        alt=""
                        width={16}
                        height={16}
                        className={`size-4 transition-transform duration-300 ${
                          open ? "rotate-180" : ""
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    className="grid transition-[grid-template-rows,opacity] duration-350 ease-out"
                    style={{
                      gridTemplateRows: open ? "1fr" : "0fr",
                      opacity: open ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <div className="flex flex-col gap-2.5 pb-6">
                        {faq.answer.map((paragraph) => (
                          <p key={paragraph} className="text-[15px] leading-[25.5px] text-[#64748b]">
                            {paragraph}
                          </p>
                        ))}
                        {faq.bullets && (
                          <ul className="flex list-disc flex-col gap-0.5 pl-5">
                            {faq.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="text-[15px] leading-[25.5px] text-[#64748b]"
                              >
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

            {!searching && (hiddenCount > 0 || expanded) && (
              <button
                type="button"
                onClick={() => setExpanded((value) => !value)}
                className="mt-4 cursor-pointer self-end text-[15px] font-semibold leading-6 text-[#2563eb] underline-offset-4 hover:underline"
              >
                {expanded ? "View less−" : `View more+ (${hiddenCount})`}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
