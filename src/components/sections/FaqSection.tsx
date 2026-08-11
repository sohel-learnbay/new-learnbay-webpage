"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import {
  ALL_FAQS,
  FAQ_CATEGORIES,
  FAQ_PREVIEW_COUNT,
  type Faq,
} from "@/data/faqs";
import { KeyboardArrowDown, KeyboardArrowRight } from "@/components/icons/Chevron";

/**
 * Rows are flattened so a sub-heading and its questions share one list, which
 * lets the preview cut fall anywhere without stranding a heading above nothing.
 */
type Row =
  | { kind: "heading"; label: string; key: string }
  | { kind: "faq"; faq: Faq; key: string };

function AnswerBody({ faq }: { faq: Faq }) {
  return (
    <div className="flex flex-col gap-2.5 pb-6">
      {faq.answer.map((paragraph) => (
        <p key={paragraph} className="text-[15px] leading-[25.5px] text-[#64748b]">
          {paragraph}
        </p>
      ))}
      {faq.bullets && (
        <ul className="flex list-disc flex-col gap-0.5 pl-5">
          {faq.bullets.map((bullet) => (
            <li key={bullet} className="text-[15px] leading-[25.5px] text-[#64748b]">
              {bullet}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function FaqSection() {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState(FAQ_CATEGORIES[0].id);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);

  const searching = query.trim().length > 0;
  const category =
    FAQ_CATEGORIES.find((c) => c.id === categoryId) ?? FAQ_CATEGORIES[0];

  /** Search spans every category — a visitor shouldn't have to guess the tab. */
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_FAQS.filter((faq) =>
      [faq.question, ...faq.answer, ...(faq.bullets ?? [])]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [query]);

  const rows: Row[] = useMemo(() => {
    if (searching) {
      return matches.map((faq, i) => ({
        kind: "faq" as const,
        faq,
        key: `s-${i}-${faq.question}`,
      }));
    }
    return category.groups.flatMap((group, gi) => {
      const heading: Row[] = group.label
        ? [{ kind: "heading", label: group.label, key: `h-${gi}` }]
        : [];
      return [
        ...heading,
        ...group.faqs.map((faq, i) => ({
          kind: "faq" as const,
          faq,
          key: `${category.id}-${gi}-${i}`,
        })),
      ];
    });
  }, [searching, matches, category]);

  // Cut the list after N questions, not N rows, so headings don't eat the preview.
  const visible = useMemo(() => {
    if (searching || expanded) return rows;
    let count = 0;
    const out: Row[] = [];
    for (const row of rows) {
      if (row.kind === "faq") {
        if (count >= FAQ_PREVIEW_COUNT) break;
        count += 1;
      }
      out.push(row);
    }
    // never end on a dangling heading
    while (out.length && out[out.length - 1].kind === "heading") out.pop();
    return out;
  }, [rows, searching, expanded]);

  const totalFaqs = rows.filter((r) => r.kind === "faq").length;
  const hiddenCount = totalFaqs - visible.filter((r) => r.kind === "faq").length;

  const selectCategory = (id: string) => {
    setCategoryId(id);
    setOpenKey(null);
    setExpanded(false);
    setQuery("");
  };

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
                onChange={(event) => {
                  setQuery(event.target.value);
                  setOpenKey(null);
                }}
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
                {matches.length} {matches.length === 1 ? "result" : "results"} across all topics
              </p>
            )}

            <div className="mt-8 w-full">
              {/* The frame's label is the active category's tagline — "All you
                  need to know." is simply Courses & Curriculum's. */}
              <p className="font-mono text-[11px] uppercase leading-4 tracking-[0.08em] text-[#64748b]">
                {category.tagline}
              </p>
              <div className="mt-4">
                {FAQ_CATEGORIES.map((item) => {
                  const active = !searching && item.id === category.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectCategory(item.id)}
                      aria-current={active}
                      className="group flex w-full cursor-pointer items-center gap-2 border-b border-[#e8edf5] py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]"
                    >
                      <KeyboardArrowRight
                        className={`size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1 ${
                          active ? "translate-x-1 text-[#2563eb]" : "text-[#2563eb]"
                        }`}
                      />
                      <span
                        className={`text-sm font-semibold leading-5 transition-colors duration-300 ${
                          active ? "text-[#2563eb]" : "text-[#1e293b] group-hover:text-[#2563eb]"
                        }`}
                      >
                        {item.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Answers */}
          <div className="flex min-w-0 flex-col items-stretch">
            {searching && matches.length === 0 && (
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

            {visible.map((row) =>
              row.kind === "heading" ? (
                <p
                  key={row.key}
                  className="mt-7 pb-1 font-mono text-[11px] uppercase leading-4 tracking-[0.12em] text-[#94a3b8] first:mt-0"
                >
                  {row.label}
                </p>
              ) : (
                <div key={row.key} className="border-b border-[#e8edf5]">
                  <button
                    type="button"
                    aria-expanded={openKey === row.key}
                    onClick={() => setOpenKey(openKey === row.key ? null : row.key)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left sm:py-6"
                  >
                    <span className="font-display text-[clamp(0.9375rem,0.85rem+0.4vw,1.125rem)] font-bold leading-[1.3] text-[#0f172a] transition-colors duration-200 group-hover:text-[#2563eb]">
                      {row.faq.question}
                    </span>
                    {/* Rotating the down glyph 180° gives the exact up glyph —
                        the two Material arrows are vertical mirrors — so the
                        swap stays animated instead of cutting between files. */}
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-250 ${
                        openKey === row.key
                          ? "bg-[#2563eb]"
                          : "bg-[#f1f5f9] group-hover:bg-[#e8effc]"
                      }`}
                    >
                      <KeyboardArrowDown
                        className={`size-5 transition-transform duration-300 ${
                          openKey === row.key
                            ? "rotate-180 text-white"
                            : "text-[#475467] group-hover:text-[#2563eb]"
                        }`}
                      />
                    </span>
                  </button>

                  <div
                    className="grid transition-[grid-template-rows,opacity] duration-350 ease-out"
                    style={{
                      gridTemplateRows: openKey === row.key ? "1fr" : "0fr",
                      opacity: openKey === row.key ? 1 : 0,
                    }}
                  >
                    <div className="overflow-hidden">
                      <AnswerBody faq={row.faq} />
                    </div>
                  </div>
                </div>
              ),
            )}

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
