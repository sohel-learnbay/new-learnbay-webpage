"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { PERSONAS, SALARY_SNAPSHOT } from "@/data/roles";

export default function PersonaSection() {
  const [personaIndex, setPersonaIndex] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const tabsId = useId();

  const persona = PERSONAS[personaIndex];
  const role = persona.roles[roleIndex];

  /**
   * The dark panel reads from the selected role, not one shared block.
   *
   * `hike` and the bar fill are computed from current → potential rather than
   * stored, so they can never drift out of step with the salary shown in the
   * Career Outcomes list. The fill is scaled against the AI Engineer case the
   * frame specifies (+171% drawn at 48%), keeping every role on one scale.
   */
  const lakhs = (v: string) => Number(v.replace(/[^\d.]/g, "")) || 0;
  const current = lakhs(SALARY_SNAPSHOT.current);
  const potential = role.salary ?? SALARY_SNAPSHOT.potential;
  const hikePct = current ? Math.round(((lakhs(potential) - current) / current) * 100) : 0;
  const snapshot = {
    potential,
    hike: `+${hikePct}%`,
    progress: Math.max(0.12, Math.min(0.92, (hikePct / 171) * 0.48)),
    stats: [
      { value: role.demand ?? SALARY_SNAPSHOT.stats[0].value, color: "#2ee6a8", label: "Demand" },
      { value: role.openJobs ?? SALARY_SNAPSHOT.stats[1].value, color: "#f0913c", label: "Open Jobs" },
      { value: role.confidence ?? SALARY_SNAPSHOT.stats[2].value, color: "#3ed3e8", label: "AI Confidence" },
    ],
  };

  const selectPersona = (index: number) => {
    setPersonaIndex(index);
    setRoleIndex(0);
  };

  return (
    <section className="section-y w-full bg-white">
      <div className="shell">
        {/* Heading */}
        {/* The heading takes the full band so it stays on one line as drawn;
            only the paragraph is narrowed to the frame's 820px measure. */}
        <div className="reveal text-center">
          <p className="font-mono text-eyebrow font-medium uppercase tracking-[0.3em] text-[#98a2b3]">
            Who is this for · Salary Intelligence
          </p>
          <h2 className="mt-4 font-manrope text-section-lg font-extrabold tracking-[-0.033em] text-[#101828]">
            AI Programs Built for Your Career
          </h2>
          <p className="mx-auto mt-6 max-w-[820px] text-lead leading-8 text-[#667085]">
            Discover AI-ready skills compensation in your role with
            industry-verified salary data from over 50 companies, updated
            quarterly from our placement database.
          </p>
        </div>

        {/* Persona tabs — scrollable rail on narrow screens */}
        <div className="-mx-5 mt-6 overflow-x-auto px-5 no-scrollbar sm:mx-0 sm:px-0">
          <div
            role="tablist"
            aria-label="Choose your background"
            /* box-shadow, not drop-shadow: the filter renders from the composited
               alpha of the whole subtree, so it re-shadowed the active pill's blue
               glow and ringed it with grey. box-shadow follows only this element's
               border-box and radius. */
            className="mx-auto flex w-max items-center gap-1.5 rounded-full bg-white p-1.5 shadow-[0_4px_12px_rgba(16,24,40,0.10)]"
          >
            {PERSONAS.map((item, i) => {
              const active = i === personaIndex;
              return (
                <button
                  key={item.id}
                  id={`${tabsId}-tab-${item.id}`}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  aria-controls={`${tabsId}-panel`}
                  onClick={() => selectPersona(i)}
                  className={`h-11 cursor-pointer whitespace-nowrap rounded-full px-5 font-manrope text-[15px] font-bold transition-all duration-300 sm:h-12 sm:px-7 sm:text-base ${
                    active
                      ? "bg-[#2563eb] text-white shadow-[0_8px_18px_-6px_rgba(37,99,235,0.6)]"
                      : "text-[#475467] hover:bg-[#f2f5fa] hover:text-[#101828]"
                  }`}
                >
                  {item.tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Persona card */}
        <div
          id={`${tabsId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-tab-${persona.id}`}
          /* Centred rather than top-aligned: the two columns are driven by
             different content (copy vs. a role list that runs 3–6 rows), so
             whichever is shorter would otherwise leave a long tail of dead
             space under it. */
          className="mt-6 grid gap-8 rounded-3xl border border-[#eef0f4] bg-[#fbfbfc] p-6 shadow-[0_8px_20px_rgba(16,24,40,0.11)] sm:p-10 lg:grid-cols-2 lg:items-center lg:gap-9 lg:p-14 xl:gap-12 xl:p-16"
        >
          {/* Left column */}
          <div className="flex min-w-0 flex-col items-start">
            <span className="whitespace-nowrap rounded-full bg-[#e8effc] px-4 py-2 font-mono text-xs font-bold tracking-[1.75px] text-[#2563eb]">
              ✦ 97% MATCH
            </span>

            {/* Re-keyed so the copy re-animates on every selection */}
            <div
              key={role.id}
              className="w-full animate-[reveal-up_0.4s_ease-out_both]"
            >
              <h3 className="mt-5 font-manrope text-h3 font-extrabold tracking-[-0.032em] text-[#101828]">
                {role.headline ?? role.title}
              </h3>
              <p className="mt-4 max-w-[46ch] text-lead text-[#667085]">
                {role.description}
              </p>
            </div>

            <div className="mt-8 flex w-full max-w-[440px] items-center gap-4 rounded-2xl border border-[#eaecf0] bg-white px-5 py-4 transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(16,24,40,0.16)] sm:gap-[18px] sm:px-[26px]">
              <Image
                src="/figma/icon-book.svg"
                alt=""
                width={26}
                height={26}
                className="size-6 shrink-0 sm:size-[26px]"
              />
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase leading-4 tracking-[0.25em] text-[#98a2b3]">
                  Recommended Path
                </p>
                <p className="mt-0.5 font-manrope text-[17px] font-extrabold leading-6 text-[#101828] sm:text-[19px]">
                  {persona.recommendedPath}
                </p>
              </div>
            </div>

            <a
              href="#"
              className="sheen group mt-8 flex h-[54px] items-center gap-2.5 rounded-full bg-[#2563eb] px-7 shadow-[0_10px_24px_-8px_rgba(37,99,235,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1d4fd7] sm:px-[30px]"
            >
              <span className="whitespace-nowrap font-manrope text-[15px] font-bold text-white sm:text-base">
                {persona.cta}
              </span>
              <span className="font-manrope text-base font-bold text-white transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          {/* Right column */}
          <div className="flex min-w-0 flex-col gap-[18px]">
            {/* Salary range */}
            <div
              className="rounded-2xl p-5 sm:p-[30px]"
              style={{
                backgroundImage:
                  "linear-gradient(120deg, #0e1830 0%, #0b1f33 65%, #0a2740 100%)",
              }}
            >
              <p className="font-mono text-[10px] uppercase leading-4 tracking-[0.25em] text-[#8494ad]">
                Salary Range After Learnbay
              </p>

              <div className="mt-4 flex items-end justify-between gap-4">
                <div>
                  <p className="text-sm text-[#94a3b8]">
                    {SALARY_SNAPSHOT.currentLabel}
                  </p>
                  <p className="font-manrope text-[clamp(1.75rem,1rem+2.4vw,2.5rem)] font-extrabold leading-tight text-white">
                    {SALARY_SNAPSHOT.current}
                  </p>
                </div>
                <span className="pb-2 text-xl text-[#3ed3e8]">📈</span>
                <div className="text-right">
                  <p className="text-sm text-[#94a3b8]">
                    {SALARY_SNAPSHOT.potentialLabel}
                  </p>
                  <p
                    key={snapshot.potential}
                    className="animate-[reveal-up_0.35s_ease-out_both] font-manrope text-[clamp(1.75rem,1rem+2.4vw,2.5rem)] font-extrabold leading-tight text-[#f0913c]"
                  >
                    {snapshot.potential}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-3">
                <div className="h-[5px] min-w-0 flex-1 overflow-hidden rounded-full bg-[#26334c]">
                  <div
                    key={role.id}
                    className="bar-fill h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#3ed3e8]"
                    style={{ width: `${snapshot.progress * 100}%` }}
                  />
                </div>
                <span
                  key={snapshot.hike}
                  className="shrink-0 animate-[reveal-up_0.35s_ease-out_both] font-manrope text-[17px] font-extrabold text-[#2ee6a8]"
                >
                  {snapshot.hike}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-3 border-t border-[#223252] pt-4">
                {snapshot.stats.map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p
                      key={String(stat.value)}
                      className="animate-[reveal-up_0.3s_ease-out_both] font-manrope text-[17px] font-extrabold leading-6 sm:text-lg"
                      style={{ color: stat.color }}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[9px] uppercase leading-[13px] tracking-[0.18em] text-[#8494ad] sm:text-[10px]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Career outcomes — tap a role */}
            <div className="rounded-2xl border border-[#eaecf0] bg-white px-4 py-6 sm:px-[30px] sm:py-8">
              <p className="font-mono text-[10px] uppercase leading-4 tracking-[0.25em] text-[#98a2b3]">
                Career Outcomes · tap a role
              </p>

              <div className="mt-3 flex flex-col">
                {persona.roles.map((item, i) => {
                  const active = i === roleIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRoleIndex(i)}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-3.5 text-left transition-colors duration-200 sm:gap-4 sm:px-3.5 ${
                        active ? "bg-[#e8effc]" : "hover:bg-[#f6f8fc]"
                      } ${i < persona.roles.length - 1 ? "border-b border-[#f1f3f6]" : ""}`}
                    >
                      <span
                        className={`flex size-8 shrink-0 items-center justify-center rounded-[10px] font-manrope text-sm font-bold transition-colors duration-200 sm:size-[34px] sm:text-[15px] ${
                          active ? "bg-[#e8effc] text-[#2563eb]" : "bg-[#e8effc] text-[#2563eb]"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="min-w-0 flex-1 font-manrope text-[15px] font-bold text-black sm:text-lg">
                        {item.title}
                      </span>
                      <span
                        className={`shrink-0 font-mono text-xs font-bold transition-colors duration-200 sm:text-[13px] ${
                          active ? "text-[#2563eb]" : "text-[#98a2b3]"
                        }`}
                      >
                        {item.salary ?? SALARY_SNAPSHOT.potential}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
