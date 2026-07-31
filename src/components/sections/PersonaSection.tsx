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

  const selectPersona = (index: number) => {
    setPersonaIndex(index);
    setRoleIndex(0);
  };

  return (
    <section className="w-[1440px] shrink-0 bg-white px-[100px] pt-[20px] pb-[60px]">
      <div className="relative w-[1240px]">
        {/* Section heading */}
        <div className="reveal flex flex-col items-center">
          <p className="mt-[26px] w-[422.174px] font-mono font-medium text-[12px] tracking-[4.2px] uppercase text-[#98a2b3] text-center">
            Who is this for · Salary Intelligence
          </p>
          <h2 className="mt-[26px] font-manrope font-extrabold text-[60px] leading-[72px] tracking-[-2px] text-[#101828] text-center whitespace-nowrap">
            AI Programs Built for Your Career
          </h2>
          <p className="mt-[24px] w-[614.02px] text-[20px] leading-[32px] text-[#667085] text-center">
            Discover AI-ready skills compensation in your role with
            industry-verified salary data from over 50 companies, updated
            quarterly from our placement database.
          </p>
        </div>

        {/* Persona tabs */}
        <div
          role="tablist"
          aria-label="Choose your background"
          className="mt-[52px] mx-auto h-[60px] w-[442px] rounded-[999px] bg-white drop-shadow-[0px_4px_9px_rgba(16,24,40,0.06)] flex items-center p-[6px] gap-[6px]"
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
                className={`h-[48px] flex-1 rounded-[999px] font-manrope font-bold text-[16px] text-center whitespace-nowrap transition-all duration-300 ease-out cursor-pointer ${
                  active
                    ? "bg-[#2563eb] text-white shadow-[0px_8px_18px_-6px_rgba(37,99,235,0.6)]"
                    : "text-[#475467] hover:text-[#101828] hover:bg-[#f2f5fa]"
                }`}
              >
                {item.tab}
              </button>
            );
          })}
        </div>

        {/* Persona card */}
        <div
          id={`${tabsId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-tab-${persona.id}`}
          className="mt-[44px] mx-[40px] min-h-[708px] rounded-[28px] bg-[#fbfbfc] border border-[#eef0f4] drop-shadow-[0px_6px_15px_rgba(16,24,40,0.04)] flex items-start gap-[36px] p-[64px]"
        >
          {/* Left column */}
          <div className="w-[500px] shrink-0 flex flex-col items-start">
            <span className="h-[35px] rounded-[999px] bg-[#e8effc] px-[18px] flex items-center font-mono font-bold text-[12.5px] tracking-[1.75px] text-[#2563eb] whitespace-nowrap">
              ✦ 97% MATCH
            </span>

            {/* Re-keyed so the copy re-animates on every selection */}
            <div
              key={role.id}
              className="w-full animate-[reveal-up_0.4s_ease-out_both]"
            >
              <h3 className="mt-[20px] font-manrope font-extrabold text-[44px] leading-[49.28px] tracking-[-1.4px] text-[#101828]">
                {role.title}
              </h3>
              <p className="mt-[19px] w-[450px] text-[18px] leading-[29.7px] text-[#667085]">
                {role.description}
              </p>
            </div>

            <div className="mt-[35px] min-h-[86px] w-[437px] rounded-[16px] bg-white border border-[#eaecf0] px-[26px] py-[18px] flex items-center gap-[18px] transition-shadow duration-300 hover:shadow-[0px_8px_20px_rgba(16,24,40,0.08)]">
              <Image
                src="/figma/icon-book.svg"
                alt=""
                width={26}
                height={26}
                className="size-[26px] shrink-0"
              />
              <div className="min-w-px">
                <p className="font-mono text-[11px] leading-[16px] tracking-[2.75px] uppercase text-[#98a2b3]">
                  Recommended Path
                </p>
                <p className="mt-[3px] font-manrope font-extrabold text-[19px] leading-[24px] text-[#101828]">
                  {persona.recommendedPath}
                </p>
              </div>
            </div>

            <a
              href="#"
              className="sheen group mt-[34px] h-[54px] rounded-[999px] bg-[#2563eb] shadow-[0px_10px_24px_-8px_rgba(37,99,235,0.55)] flex items-center gap-[10px] px-[30px] transition-all duration-300 hover:bg-[#1d4fd7] hover:shadow-[0px_14px_30px_-8px_rgba(37,99,235,0.7)] hover:-translate-y-0.5"
            >
              <span className="font-manrope font-bold text-[16px] text-white whitespace-nowrap">
                {persona.cta}
              </span>
              <span className="font-manrope font-bold text-[16px] text-white transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          {/* Right column */}
          <div className="flex-1 min-w-px flex flex-col">
            {/* Salary range */}
            <div
              className="relative h-[284px] rounded-[20px] overflow-hidden"
              style={{
                backgroundImage:
                  "linear-gradient(120deg, rgb(14, 24, 48) 0%, rgb(11, 31, 51) 65%, rgb(10, 39, 64) 100%)",
              }}
            >
              <p className="absolute left-[30px] top-[38px] -translate-y-1/2 font-mono text-[11px] tracking-[2.75px] uppercase text-[#8494ad]">
                Salary Range After Learnbay
              </p>

              <p className="absolute left-[30px] top-[68.5px] -translate-y-1/2 text-[14px] text-[#94a3b8]">
                {SALARY_SNAPSHOT.currentLabel}
              </p>
              <p className="absolute left-[30px] top-[106.5px] -translate-y-1/2 font-manrope font-extrabold text-[40px] text-white">
                {SALARY_SNAPSHOT.current}
              </p>

              <p className="absolute left-[231.59px] top-[95.5px] -translate-y-1/2 text-[22px] text-[#3ed3e8]">
                📈
              </p>

              <p className="absolute right-[29.1px] top-[68.5px] -translate-y-1/2 text-[14px] text-[#94a3b8] text-right">
                {SALARY_SNAPSHOT.potentialLabel}
              </p>
              <p className="absolute right-[29.66px] top-[106.5px] -translate-y-1/2 font-manrope font-extrabold text-[40px] text-[#f0913c] text-right">
                {SALARY_SNAPSHOT.potential}
              </p>
              <p className="absolute right-[29.65px] top-[165.5px] -translate-y-1/2 font-manrope font-extrabold text-[17px] text-[#2ee6a8]">
                {SALARY_SNAPSHOT.hike}
              </p>

              <div className="absolute left-[30px] right-[93.69px] top-[163px] h-[5px] rounded-[99px] bg-[#26334c] overflow-hidden">
                <div
                  className="h-full rounded-[99px] bg-gradient-to-r from-[#2563eb] to-[#3ed3e8] transition-[width] duration-700 ease-out"
                  style={{ width: `${SALARY_SNAPSHOT.progress * 100}%` }}
                />
              </div>

              <div className="absolute left-[30px] right-[30px] top-[197px] h-[61px] border-t border-[#223252] grid grid-cols-3">
                {SALARY_SNAPSHOT.stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col items-center">
                    <p
                      className="mt-[19px] font-manrope font-extrabold text-[18px] leading-[24px]"
                      style={{ color: stat.color }}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-[4px] font-mono text-[10px] leading-[13px] tracking-[1.8px] uppercase text-[#8494ad]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Career outcomes — tap a role */}
            <div className="mt-[18px] rounded-[20px] bg-white border border-[#eaecf0] px-[30px] pt-[33px] pb-[24px]">
              <p className="font-mono text-[11px] tracking-[2.75px] uppercase text-[#98a2b3]">
                Career Outcomes · tap a role
              </p>

              <div className="mt-[11px] flex flex-col">
                {persona.roles.map((item, i) => {
                  const active = i === roleIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRoleIndex(i)}
                      className={`h-[67px] shrink-0 rounded-[12px] flex items-center text-left transition-colors duration-200 cursor-pointer ${
                        active ? "bg-[#e8effc]" : "hover:bg-[#f6f8fc]"
                      } ${
                        i < persona.roles.length - 1
                          ? "border-b border-[#f1f3f6]"
                          : ""
                      }`}
                    >
                      <span
                        className={`ml-[14px] size-[34px] shrink-0 rounded-[10px] flex items-center justify-center font-manrope font-bold text-[15px] transition-colors duration-200 ${
                          active
                            ? "bg-[#2563eb] text-white"
                            : "bg-[#e8effc] text-[#2563eb]"
                        }`}
                      >
                        ✓
                      </span>
                      <span className="ml-[16px] font-manrope font-bold text-[18px] text-black">
                        {item.title}
                      </span>
                      <span
                        className={`ml-auto mr-[13px] font-mono font-bold text-[13px] transition-colors duration-200 ${
                          active ? "text-[#2563eb]" : "text-[#98a2b3]"
                        }`}
                      >
                        {SALARY_SNAPSHOT.potential}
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
