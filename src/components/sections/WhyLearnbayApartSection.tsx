"use client";

import { useState } from "react";

const BACKGROUNDS = ["BFSI", "Healthcare", "Marketing & HR", "Supply Chain", "Retail"];

/** Each background maps to the role the morph row resolves to (145:1230). */
const SWITCH_OUTCOMES: Record<string, { today: string; after: string }> = {
  BFSI: { today: "6 yrs in BFSI", after: "Data Scientist · BFSI" },
  Healthcare: { today: "6 yrs in Healthcare", after: "AI Analyst · Healthcare" },
  "Marketing & HR": { today: "6 yrs in Marketing", after: "GenAI Lead · Marketing" },
  "Supply Chain": { today: "6 yrs in Supply Chain", after: "ML Engineer · Logistics" },
  Retail: { today: "6 yrs in Retail", after: "Data Scientist · Retail" },
};

const CITIES = ["Bengaluru", "Pune", "Mumbai", "Delhi", "Kolkata", "Hyderabad", "Chennai"];

const CITY_LABS: Record<string, string> = {
  Bengaluru: "HSR Layout Lab, Bengaluru",
  Pune: "Baner Lab, Pune",
  Mumbai: "Andheri Lab, Mumbai",
  Delhi: "Nehru Place Lab, Delhi NCR",
  Kolkata: "Salt Lake Lab, Kolkata",
  Hyderabad: "Gachibowli Lab, Hyderabad",
  Chennai: "Guindy Lab, Chennai",
};

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
/** Indices lit up per batch (145:1277 widget). */
const BATCH_DAYS: Record<string, number[]> = {
  "Weekday batch": [0, 2, 4],
  "Weekend batch": [5, 6],
};

const MENTORS = [
  { initials: "RS", color: "#2563eb", name: "Rahul S. · ex-Google", slot: "Tomorrow · 7:00 PM" },
  { initials: "AP", color: "#7c3aed", name: "Ananya P. · ex-Amazon", slot: "Thu · 8:30 PM" },
];

const TABLE_STAKES = [
  "IIT Patna faculty framework",
  "IBM & Microsoft certificates included",
  "Mentors from Google, Amazon & Microsoft",
  "Placement support until you land the role",
];

function Card({
  index,
  kicker,
  title,
  body,
  children,
}: {
  index: string;
  kicker: string;
  title: string;
  body: string;
  children: React.ReactNode;
}) {
  return (
    <article className="lift flex flex-col gap-3.5 rounded-[20px] border border-[#e2e8f0] bg-white p-6 shadow-[0_1px_3px_rgba(15,23,42,0.06)] sm:p-[30px]">
      <p className="font-space-mono text-[10.5px] uppercase leading-none tracking-[1.68px] text-[#2563eb]">
        {index} · <span className="font-bold">{kicker}</span>
      </p>
      <h3 className="font-display text-[22px] font-extrabold leading-[1.25] tracking-[-0.22px] text-[#0f172a]">
        {title}
      </h3>
      <p className="text-sm leading-[1.6] text-[#64748b]">{body}</p>
      <div className="mt-auto flex flex-col gap-3 rounded-[14px] border border-[#e2e8f0] bg-[#f8fafc] p-4">
        {children}
      </div>
    </article>
  );
}

function WidgetLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-space-mono text-[9.5px] uppercase leading-none tracking-[1.52px] text-[#94a3b8]">
      {children}
    </p>
  );
}

function Chip({
  active,
  onClick,
  children,
  activeBg = "#0f172a",
  activeColor = "#ffffff",
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  activeBg?: string;
  activeColor?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`whitespace-nowrap rounded-full border px-3.5 py-[7px] font-display text-xs font-semibold leading-none transition-colors duration-300 ${
        active ? "" : "border-[#e2e8f0] bg-white text-[#64748b] hover:border-[#cbd5e1]"
      }`}
      style={
        active
          ? { backgroundColor: activeBg, borderColor: activeBg, color: activeColor }
          : undefined
      }
    >
      {children}
    </button>
  );
}

export default function WhyLearnbayApartSection() {
  const [background, setBackground] = useState(BACKGROUNDS[0]);
  const [mode, setMode] = useState("Offline Lab");
  const [city, setCity] = useState(CITIES[0]);
  const [batch, setBatch] = useState("Weekday batch");

  const outcome = SWITCH_OUTCOMES[background];
  const litDays = BATCH_DAYS[batch];

  return (
    <section className="section-y w-full bg-white">
      <div className="shell">
        <div className="reveal mx-auto max-w-[660px] text-center">
          <p className="font-space-mono text-[13px] uppercase leading-normal tracking-[0.2em] text-[#f97316]">
            Why Learnbay • Designed for Working Professionals
          </p>
          <h2 className="mt-5 font-display text-section font-extrabold tracking-[-0.01em] text-[#0f172a]">
            What Sets Learnbay <span className="text-[#2563eb]">Apart</span>
          </h2>
          <p className="mt-5 text-body text-[#64748b]">
            Four reasons professionals choose Learnbay for future-ready AI skills.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* 01 — domain specialization */}
          <Card
            index="01"
            kicker="Domain Specialization"
            title="Switch as a professional, not a fresher"
            body="Gain AI knowledge to enhance skills. Choose a specialization aligned with your expertise and apply your learning through case studies and projects."
          >
            <WidgetLabel>Pick your background</WidgetLabel>
            <div className="flex flex-wrap gap-2">
              {BACKGROUNDS.map((item) => (
                <Chip
                  key={item}
                  active={item === background}
                  onClick={() => setBackground(item)}
                >
                  {item}
                </Chip>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#e2e8f0] bg-white px-[15px] py-3">
              <span>
                <span className="block font-space-mono text-[8.5px] uppercase leading-none tracking-[1.02px] text-[#94a3b8]">
                  You today
                </span>
                <span className="mt-0.5 block font-display text-[13px] font-bold text-[#0f172a]">
                  {outcome.today}
                </span>
              </span>
              <span className="font-display text-sm font-extrabold text-[#2563eb]">→</span>
              <span>
                <span className="block font-space-mono text-[8.5px] uppercase leading-none tracking-[1.02px] text-[#94a3b8]">
                  You after Learnbay
                </span>
                <span className="mt-0.5 block font-display text-[13px] font-bold text-[#0f172a]">
                  {outcome.after}
                </span>
              </span>
            </div>

            <span className="block h-[5px] w-full overflow-hidden rounded-full bg-[#eef2f7]">
              <span className="block h-full w-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#4f46e5]" />
            </span>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] leading-none">
              <span className="text-[#64748b]">Experience counted toward your switch</span>
              <span className="font-display font-bold text-[#10b981]">✓ Switch-ready</span>
            </div>
          </Card>

          {/* 02 — hybrid format */}
          <Card
            index="02"
            kicker="Hybrid Learning Format"
            title="Learn through project-based, flexible classes."
            body="Attend live or in-person classes across cities for hands-on work, collaborate with mentors, gain real-world experience, and learn at your own pace."
          >
            <WidgetLabel>Choose your mode</WidgetLabel>
            <div className="flex flex-wrap gap-2">
              {["Offline Lab", "Online"].map((item) => (
                <Chip key={item} active={item === mode} onClick={() => setMode(item)}>
                  {item}
                </Chip>
              ))}
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-[#e2e8f0] bg-white px-[15px] py-3">
              <span className="mt-1.5 size-2 shrink-0 rounded-full bg-[#10b981]" />
              <span className="min-w-0">
                <span className="block font-display text-[13px] font-bold text-[#0f172a]">
                  {mode === "Online" ? "Live online cohort" : CITY_LABS[city]}
                </span>
                <span className="mt-0.5 block text-[11.5px] leading-none text-[#64748b]">
                  Capstone session · Sat 11:00 AM · Seat confirmed
                </span>
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CITIES.map((item) => {
                const active = item === city;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCity(item)}
                    aria-pressed={active}
                    className={`whitespace-nowrap rounded-md border px-2 py-1 font-space-mono text-[9px] uppercase leading-none tracking-[0.9px] transition-colors duration-300 ${
                      active
                        ? "border-[#f97316] bg-[rgba(249,115,22,0.1)] text-[#f97316]"
                        : "border-[#e2e8f0] bg-white text-[#94a3b8] hover:border-[#cbd5e1]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </Card>

          {/* 03 — flexi pass */}
          <Card
            index="03"
            kicker="Career Services Pro · Flexi Pass"
            title="Learn at your convenience for up to 3 years."
            body="Get up to 3 years of access to learning materials, with options to switch between weekday and weekend sessions."
          >
            <WidgetLabel>Your learning week</WidgetLabel>
            <div className="flex flex-wrap gap-2">
              {Object.keys(BATCH_DAYS).map((item) => (
                <Chip key={item} active={item === batch} onClick={() => setBatch(item)}>
                  {item}
                </Chip>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {DAYS.map((day, i) => {
                const lit = litDays.includes(i);
                return (
                  <span
                    key={`${day}-${i}`}
                    className={`flex h-11 items-center justify-center rounded-lg border font-display text-xs font-bold transition-colors duration-300 ${
                      lit
                        ? "border-[#2563eb] bg-[#2563eb] text-white"
                        : "border-[#e2e8f0] bg-white text-[#94a3b8]"
                    }`}
                  >
                    {day}
                  </span>
                );
              })}
            </div>

            <p className="text-[11.5px] leading-none text-[#64748b]">
              <span className="font-bold text-[#10b981]" aria-hidden>
                ✓
              </span>{" "}
              Full access till July 2029 — materials, live batches &amp; project sessions
            </p>
          </Card>

          {/* 04 — mentoring */}
          <Card
            index="04"
            kicker="Mentoring by Professionals"
            title="Industry expert-guided learning pathway"
            body="Receive personalized guidance from experts who help improve your skills, check your work, and offer advice based on their knowledge & experience."
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <WidgetLabel>Your mentor calendar</WidgetLabel>
              <p className="font-space-mono text-[9.5px] uppercase leading-none tracking-[1.52px] text-[#2563eb]">
                ✦ No session limit
              </p>
            </div>

            {MENTORS.map((mentor) => (
              <div
                key={mentor.initials}
                className="flex flex-wrap items-center gap-3 rounded-xl border border-[#e2e8f0] bg-white px-[15px] py-2.5"
              >
                <span
                  className="flex size-[30px] shrink-0 items-center justify-center rounded-full font-display text-[11px] font-bold text-white"
                  style={{ backgroundColor: mentor.color }}
                >
                  {mentor.initials}
                </span>
                <span className="min-w-0 flex-1 font-display text-[13px] font-bold text-[#0f172a]">
                  {mentor.name}
                </span>
                <span className="whitespace-nowrap text-[11.5px] leading-none text-[#64748b]">
                  {mentor.slot}
                </span>
                <span className="text-[11.5px] font-bold text-[#10b981]">✓</span>
              </div>
            ))}

            <a
              href="#"
              className="sheen flex items-center justify-center rounded-xl py-3 font-display text-[13px] font-semibold text-white transition-transform duration-300 hover:-translate-y-0.5"
              style={{ backgroundImage: "linear-gradient(90deg, #2563eb, #4f46e5)" }}
            >
              + Book a 1:1 session
            </a>
          </Card>
        </div>

        {/* Table-stakes strip */}
        <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 rounded-full border border-[#e2e8f0] bg-[#f8fafc] px-8 py-4">
          {TABLE_STAKES.map((item, i) => (
            <span key={item} className="flex items-center gap-4">
              {i > 0 && <span className="hidden h-4 w-px bg-[#e2e8f0] lg:block" aria-hidden />}
              <span className="flex items-center gap-2 text-[13px] leading-none text-[#1e293b]">
                <span className="font-bold text-[#10b981]" aria-hidden>
                  ✓
                </span>
                {item}
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
