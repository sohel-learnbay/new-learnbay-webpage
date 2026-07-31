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
    return FAQS.filter((faq) => {
      const haystack = [faq.question, ...faq.answer, ...(faq.bullets ?? [])]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  // While searching, show every hit. Otherwise honour the preview cap.
  const visible =
    searching || expanded ? matches : matches.slice(0, FAQ_PREVIEW_COUNT);
  const hiddenCount = matches.length - visible.length;

  return (
    <section className="w-[1440px] shrink-0 bg-white px-[80px] py-[94px] flex flex-col items-end">
      <div className="w-[1280px] flex items-start gap-[80px]">
        {/* Left column */}
        <div className="ml-[48px] w-[368px] shrink-0 flex flex-col items-start">
          <div className="flex items-center gap-[8px] h-[25.25px]">
            <span className="h-px w-[20px] bg-[#ff8a3d]" />
            <span className="font-mono font-bold text-[11px] leading-[16.5px] tracking-[1.65px] uppercase text-[#ff8a3d] whitespace-nowrap">
              FAQ
            </span>
          </div>

          <h2 className="mt-[24px] w-[368px] font-display font-extrabold text-[48px] leading-[50.4px] tracking-[-1.92px] text-[#0f172a]">
            Frequently asked questions
          </h2>

          <div className="mt-[20px] h-[48px] w-[368px] rounded-[16px] bg-[#f8fafc] border-[1.5px] border-[#e8edf5] px-[17.5px] flex items-center gap-[10px] transition-colors duration-200 focus-within:border-[#2563eb] focus-within:bg-white">
            <Image
              src="/figma/icon-search.svg"
              alt=""
              width={16}
              height={16}
              className="size-[16px] shrink-0"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search FAQ…"
              aria-label="Search frequently asked questions"
              className="flex-1 min-w-px bg-transparent text-[14px] text-[#0f172a] placeholder:text-[rgba(15,23,42,0.5)] outline-none"
            />
            {searching && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="shrink-0 text-[16px] leading-none text-[#94a3b8] hover:text-[#0f172a] transition-colors cursor-pointer"
              >
                ×
              </button>
            )}
          </div>

          {searching && (
            <p className="mt-[12px] font-mono text-[11px] leading-[16.5px] text-[#64748b]">
              {matches.length} {matches.length === 1 ? "result" : "results"}
            </p>
          )}

          <div className="mt-[32px] w-[368px]">
            <p className="font-mono text-[11px] leading-[16.5px] tracking-[0.88px] uppercase text-[#64748b]">
              Helpful Links
            </p>
            <div className="mt-[16px]">
              {HELPFUL_LINKS.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="group h-[42px] w-[368px] border-b border-[#e8edf5] flex items-center gap-[8px]"
                >
                  <Image
                    src="/figma/chevron-right-blue.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="size-[14px] shrink-0 transition-transform duration-250 group-hover:translate-x-1"
                  />
                  <span className="font-semibold text-[14px] leading-[21px] text-[#1e293b] transition-colors duration-250 group-hover:text-[#2563eb] whitespace-nowrap">
                    {link}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Accordion */}
        <div className="w-[736px] shrink-0 flex flex-col items-start">
          {visible.length === 0 && (
            <p className="py-[24px] text-[15px] leading-[25.5px] text-[#64748b]">
              No questions match “{query.trim()}”. Try a different keyword, or{" "}
              <button
                type="button"
                onClick={() => setQuery("")}
                className="font-semibold text-[#2563eb] underline underline-offset-2 cursor-pointer"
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
              <div
                key={faq.question}
                className="w-[736px] border-b border-[#e8edf5] shrink-0"
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="group w-full py-[24px] flex items-center justify-between gap-[24px] text-left cursor-pointer"
                >
                  <span className="font-display font-bold text-[18px] leading-[23.4px] text-[#0f172a] transition-colors duration-200 group-hover:text-[#2563eb]">
                    {faq.question}
                  </span>
                  <span
                    className={`size-[32px] shrink-0 rounded-[16px] flex items-center justify-center transition-colors duration-250 ${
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
                      className={`size-[16px] transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                {/* Height-animated answer panel */}
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-350 ease-out"
                  style={{
                    gridTemplateRows: open ? "1fr" : "0fr",
                    opacity: open ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <div className="pb-[24px] flex flex-col gap-[10px]">
                      {faq.answer.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-[15px] leading-[25.5px] text-[#64748b]"
                        >
                          {paragraph}
                        </p>
                      ))}
                      {faq.bullets && (
                        <ul className="list-disc pl-[20px] flex flex-col gap-[2px]">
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
              className="self-end mt-[16px] font-semibold text-[15px] leading-[25.5px] text-[#2563eb] hover:underline underline-offset-4 cursor-pointer"
            >
              {expanded ? "View less−" : `View more+ (${hiddenCount})`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
