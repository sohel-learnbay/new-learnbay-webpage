"use client";

import Image from "next/image";
import { useState } from "react";
import StarRating from "@/components/StarRating";
import {
  AUDIENCE_TABS,
  CATEGORY_PROGRAMS,
  type Audience,
  type CategoryProgram,
} from "@/data/categoryPrograms";

function MetaChip({ icon, label }: { icon: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#f8fafc] px-2.5 py-1 font-mono text-[10px] leading-[15px] tracking-[0.6px] text-[#64748b]">
      <span aria-hidden>{icon}</span>
      {label}
    </span>
  );
}

function ProgramCard({
  program,
  expanded,
  onActivate,
}: {
  program: CategoryProgram;
  expanded: boolean;
  onActivate: () => void;
}) {
  const { wide, badge } = program;

  return (
    <article
      onMouseEnter={onActivate}
      onFocus={onActivate}
      className={`program-card group relative z-10 flex min-w-0 flex-col overflow-hidden rounded-[28px] border bg-white hover:z-30 focus-within:z-30 ${
        expanded
          ? "border-[#dbe4f2] p-6 shadow-[0_28px_60px_-12px_rgba(2,6,23,0.55)] sm:p-8 md:col-span-2 lg:col-span-1 lg:p-10"
          : "border-[#e8edf5] p-6 shadow-[0_2px_12px_rgba(15,23,42,0.04)] sm:p-7"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <span
          className="program-card__bar h-[3px] rounded-sm"
          style={{ width: expanded ? 163 : 108, backgroundColor: program.accent }}
        />
        {badge && (
          <span
            className="-mt-1.5 shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-mono text-[10px] font-bold leading-[15px] tracking-[0.6px]"
            style={{ backgroundColor: badge.bg, color: badge.color }}
          >
            {badge.label}
          </span>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span
          className="whitespace-nowrap rounded-md px-2.5 py-1 font-mono text-[10px] font-bold leading-[15px] tracking-[0.6px]"
          style={{ backgroundColor: `${program.accent}14`, color: program.accent }}
        >
          {program.level}
        </span>
        <MetaChip icon="🗎" label={program.format} />
        <MetaChip icon="◷" label={program.duration} />
      </div>

      {/* leading is pinned so only font-size interpolates — one moving value */}
      <h3
        className={`program-card__title mt-4 font-display font-extrabold leading-[1.15] tracking-[-0.025em] text-[#0f172a] ${
          expanded ? "text-h4" : "text-xl"
        }`}
      >
        {program.title}
      </h3>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <StarRating />
        <span className="font-mono text-[11px] leading-4 text-[#64748b]">{program.rating}</span>
        <span className="text-xs leading-[18px] text-[#64748b]">{program.faculty}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {program.skills.map((skill) => (
          <span
            key={skill}
            className="whitespace-nowrap rounded-lg bg-[#f8fafc] px-2.5 py-1.5 text-xs font-medium leading-[18px] text-[#1e293b]"
          >
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-auto flex items-end justify-between gap-4 pt-5">
        <a
          href="#"
          className="flex items-center gap-1 font-display text-[13px] font-semibold leading-5 text-[#2563eb]"
        >
          View program
          <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </a>

        {wide ? (
          <Image
            src="/figma/badge-ibm-robot.png"
            alt="IBM"
            width={77}
            height={18}
            className="h-[18px] w-[77px] shrink-0 object-contain"
          />
        ) : (
          <span className="flex shrink-0 items-center gap-2.5">
            <Image
              src="/figma/logo-ibm.png"
              alt="IBM"
              width={40}
              height={16}
              className="h-4 w-10 shrink-0 object-contain"
            />
            <Image
              src="/figma/cred-ms-squares.svg"
              alt="Microsoft"
              width={14}
              height={14}
              className="size-3.5 shrink-0"
            />
          </span>
        )}
      </div>
    </article>
  );
}

/**
 * One row of up to three cards. The hovered/focused card takes the wide track
 * and its rowmates give way — the same mechanic as the home page's
 * "Choose Your Path". Tracks are built from the row's own length so a trailing
 * partial row (e.g. the 4-card Manager tab) still lays out correctly.
 */
function ProgramRow({ programs }: { programs: CategoryProgram[] }) {
  // The card Figma draws wide is the one that starts expanded.
  const initial = Math.max(
    0,
    programs.findIndex((p) => p.wide),
  );
  const [active, setActive] = useState(initial);

  // Pad a trailing partial row out to three tracks so its cards keep the same
  // width as a full row instead of stretching across the whole shell.
  const tracks = [
    ...programs.map((_, i) => (i === active ? "minmax(0, 1.5fr)" : "minmax(0, 1fr)")),
    ...Array.from({ length: Math.max(0, 3 - programs.length) }, () => "minmax(0, 1fr)"),
  ].join(" ");

  return (
    <div
      className="program-grid"
      style={{ "--program-cols": tracks } as React.CSSProperties}
      onMouseLeave={() => setActive(initial)}
    >
      {programs.map((program, i) => (
        <ProgramCard
          key={`${program.title}-${i}`}
          program={program}
          expanded={i === active}
          onActivate={() => setActive(i)}
        />
      ))}
    </div>
  );
}

function chunk(programs: CategoryProgram[], size: number) {
  const rows: CategoryProgram[][] = [];
  for (let i = 0; i < programs.length; i += size) rows.push(programs.slice(i, i + size));
  return rows;
}

export default function CategoryProgramsSection() {
  const [audience, setAudience] = useState<Audience>("techie");
  const programs = CATEGORY_PROGRAMS.filter((p) => p.audiences.includes(audience));
  const rows = chunk(programs, 3);

  return (
    <section id="programs" className="section-y relative w-full overflow-hidden bg-[#0f172a]">
      <div
        className="pointer-events-none absolute left-1/2 top-[-200px] size-[800px] -translate-x-1/2 rounded-full"
        style={{
          background: "radial-gradient(closest-side, rgba(37,99,235,0.16) 0%, transparent 70%)",
        }}
        aria-hidden
      />

      <div className="shell relative">
        <div className="reveal mx-auto max-w-[1000px] text-center">
          <p className="font-mono text-eyebrow font-bold uppercase tracking-[0.15em] text-[#7fd8ff]">
            Our Programs
          </p>
          <h2 className="mt-6 font-display text-section font-extrabold tracking-[-0.04em] text-white">
            Find the Right AI Program for{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(to right, #f97316 76%, #a57bff 100%)" }}
            >
              Your Career
            </span>
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-lead text-white/55">
            Identify the programs that best align with your background, experience, and career
            objectives.
          </p>
        </div>

        {/* Audience switch */}
        <div className="mt-12 flex justify-center">
          <div
            role="tablist"
            aria-label="Program audience"
            className="no-scrollbar flex max-w-full gap-0.5 overflow-x-auto rounded-full border border-[#e8edf5] bg-[#f97316] p-[5px] drop-shadow-[0_2px_6px_rgba(15,23,42,0.07)]"
          >
            {AUDIENCE_TABS.map((tab) => {
              const active = tab.id === audience;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setAudience(tab.id)}
                  className={`whitespace-nowrap rounded-full px-[22px] py-2 font-display text-[13.5px] font-semibold leading-[20.25px] tracking-[-0.1px] text-white transition-colors duration-300 ${
                    active
                      ? "drop-shadow-[0_2px_6px_rgba(37,99,235,0.3)]"
                      : "hover:bg-white/15"
                  }`}
                  style={
                    active
                      ? {
                          backgroundImage:
                            "linear-gradient(156.72deg, #2563eb 0%, #1d4ed8 100%)",
                          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2)",
                        }
                      : undefined
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Card rows — keyed by audience so each tab's rows reset their own
            active card instead of inheriting the previous tab's index */}
        <div className="mt-14 flex flex-col gap-6">
          {rows.map((row, i) => (
            <ProgramRow key={`${audience}-${i}`} programs={row} />
          ))}
        </div>
      </div>
    </section>
  );
}
