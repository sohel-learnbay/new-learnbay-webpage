/** Ambient chips that drift over the dark backdrop (145:8–145:19). */
const FLOAT_CHIPS = [
  { label: "GenAI", color: "#2563eb", className: "left-[47%] top-[11%]", delay: 0 },
  { label: "Agentic AI", color: "#7c3aed", className: "right-[6%] top-[12%]", delay: 1.1 },
  { label: "LLMOps", color: "#06b6d4", className: "left-[52%] bottom-[9%]", delay: 2.2 },
  { label: "RAG", color: "#f97316", className: "right-[9%] bottom-[7%]", delay: 3.3 },
];

/** Credential pills under the CTAs (145:37–145:45). */
const CREDENTIAL_PILLS = [
  {
    dot: "#2563eb",
    body: (
      <>
        <span className="text-[#2563eb]">IBM</span> &amp;{" "}
        <span className="text-[#ffd700]">Microsoft</span> certified
      </>
    ),
  },
  {
    dot: "#f97316",
    body: (
      <>
        IIT Patna · <span className="text-[#8359ff]">Vishlesan i-Hub</span>
      </>
    ),
  },
  { dot: "#10b981", body: <>4.7★ learner-rated (Course Report)</> },
];

/** The five pipeline stages inside the studio card (145:84–145:116). */
const PIPELINE = [
  { step: "01", label: "Prompt" },
  { step: "02", label: "LLM" },
  { step: "03", label: "Tools" },
  { step: "04", label: "Agent" },
  { step: "05", label: "Deploy" },
];

const PIPELINE_TAGS = [
  "Prompt Eng",
  "RAG",
  "Fine-tuning",
  "Vector DBs",
  "CrewAI",
  "AutoGen",
  "LLMOps",
];

const MATCH_TAGS = [
  { label: "5 months · live", color: "#7c3aed", bg: "rgba(124,58,237,0.08)" },
  { label: "IBM certification", color: "#10b981", bg: "rgba(16,185,129,0.09)" },
  { label: "Real startup projects", color: "#f97316", bg: "rgba(249,115,22,0.09)" },
];

const STUDIO_STATS = [
  { value: "6", suffix: "", label: "Live programs" },
  { value: "15", suffix: "+", label: "Domain projects" },
  { value: "9", suffix: " mo", label: "Master track" },
];

function Blob({ className, color }: { className: string; color: string }) {
  return (
    <div
      className={`pointer-events-none absolute rounded-full ${className}`}
      style={{ background: `radial-gradient(closest-side, ${color} 0%, transparent 60%)` }}
      aria-hidden
    />
  );
}

function FloatChip({ label, color, className, delay }: (typeof FLOAT_CHIPS)[number]) {
  return (
    <div
      className={`animate-float absolute z-10 hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 backdrop-blur-[2px] md:flex ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden
    >
      <span className="size-[7px] shrink-0 rounded-full" style={{ backgroundColor: color }} />
      <span
        className="whitespace-nowrap font-space-mono text-xs leading-none"
        style={{ color }}
      >
        {label}
      </span>
    </div>
  );
}

/** learnbay.co/genai-agentic-ai — AI Career Studio (145:46). */
function CareerStudio() {
  return (
    <div className="lift w-full overflow-hidden rounded-[22px] bg-white shadow-[0_34px_90px_rgba(2,6,23,0.55),0_0_0_1px_rgba(255,255,255,0.08),0_0_110px_rgba(124,58,237,0.28)]">
      {/* Browser chrome */}
      <div className="flex h-[54px] items-center gap-2 bg-[#0f172a] px-4">
        <span className="size-2.5 shrink-0 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 shrink-0 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 shrink-0 rounded-full bg-[#28c840]" />
        <div className="ml-1.5 min-w-0 flex-1 rounded-lg bg-white/[0.07] px-3 py-1.5">
          <p className="truncate font-space-mono text-[10.5px] leading-4 text-[#94a3b8]">
            learnbay.co/genai-agentic-ai — AI Career Studio
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-[14px] p-[18px]">
        {/* Agent pipeline */}
        <div className="rounded-2xl bg-[#0f172a] p-[18px]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-space-mono text-[10.5px] uppercase leading-4 tracking-[1.68px] text-[#cbd5e1]">
              Agent pipeline · what you&apos;ll build
            </p>
            <p className="font-space-mono text-[10.5px] uppercase leading-4 tracking-[1.68px] text-[#6ee7b7]">
              ● Running
            </p>
          </div>

          <ol className="mt-4 flex items-center">
            {PIPELINE.map((stage, i) => (
              <li key={stage.step} className="flex min-w-0 flex-1 items-center last:flex-none">
                <div className="flex shrink-0 flex-col items-start gap-2.5">
                  <span className="flex h-[38px] w-[42px] items-center justify-center rounded-[10px] bg-[#7c3aed] font-space-mono text-[11px] tracking-[0.44px] text-white drop-shadow-[0_4px_7px_rgba(124,58,237,0.35)]">
                    {stage.step}
                  </span>
                  <span className="font-display text-[11px] font-semibold leading-none tracking-[0.22px] text-[#e2e8f0]">
                    {stage.label}
                  </span>
                </div>
                {i < PIPELINE.length - 1 && (
                  <span className="mx-1.5 -mt-6 h-0.5 min-w-0 flex-1 bg-gradient-to-r from-[#7c3aed] to-[#06b6d4]" />
                )}
              </li>
            ))}
          </ol>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {PIPELINE_TAGS.map((tag) => (
              <span
                key={tag}
                className="whitespace-nowrap rounded-full border border-white/[0.14] bg-[#1e293b] px-3 py-1.5 font-space-mono text-[10px] uppercase leading-none tracking-[0.5px] text-[#cbd5e1]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Matched program */}
        <div className="rounded-2xl border border-[#e2e8f0] p-[18px]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-space-mono text-[9.5px] uppercase leading-4 tracking-[1.52px] text-[#7c3aed]">
              Matched · Developers
            </p>
            <p className="text-xs leading-4">
              <span className="font-display font-bold text-[#f97316]">★</span>{" "}
              <span className="font-display font-bold text-[#0f172a]">4.7</span>{" "}
              <span className="text-[10.5px] text-[#94a3b8]">· Course Report</span>
            </p>
          </div>

          <div className="mt-3 flex items-start gap-3">
            <h3 className="min-w-0 flex-1 font-display text-lg font-extrabold leading-[1.3] tracking-[-0.18px] text-[#0f172a]">
              GenAI &amp; Agentic AI for Software Developers
            </h3>
            <span className="shrink-0 text-sm leading-[1.3] text-[#7c3aed]">↗</span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {MATCH_TAGS.map((tag) => (
              <span
                key={tag.label}
                className="whitespace-nowrap rounded-full px-2.5 py-1 font-display text-[11.5px] font-semibold leading-none"
                style={{ backgroundColor: tag.bg, color: tag.color }}
              >
                {tag.label}
              </span>
            ))}
          </div>

          <p className="mt-3 border-t border-[#e2e8f0] pt-2.5 text-[11.5px] leading-4 text-[#64748b]">
            For developers with 1+ yr experience · Python, ML &amp; DL basics
          </p>
        </div>

        {/* Studio stats */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 rounded-[14px] border border-[#e2e8f0] bg-[#f8fafc] px-[18px] py-3">
          {STUDIO_STATS.map((stat, i) => (
            <div
              key={stat.label}
              className={`min-w-0 ${i === 0 ? "" : "border-l border-[#e2e8f0] pl-6"}`}
            >
              <p className="font-display text-base font-extrabold leading-tight text-[#0f172a]">
                {stat.value}
                <span className="text-[13px] text-[#f97316]">{stat.suffix}</span>
              </p>
              <p className="mt-0.5 text-[10.5px] leading-4 text-[#94a3b8]">{stat.label}</p>
            </div>
          ))}
          <div className="flex items-center gap-2 border-l border-[#e2e8f0] pl-6">
            <span className="animate-pulse-ring size-2 shrink-0 rounded-full bg-[#10b981]" />
            <span className="whitespace-nowrap font-space-mono text-[9.5px] uppercase leading-4 tracking-[0.95px] text-[#10b981]">
              Cohort enrolling
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CategoryHero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#0b1120] pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-36">
      <Blob
        className="left-[-160px] top-[-260px] size-[min(900px,120vw)]"
        color="rgba(124,58,237,0.2)"
      />
      <Blob
        className="bottom-[-300px] right-[-180px] size-[min(860px,115vw)]"
        color="rgba(6,182,212,0.14)"
      />

      {FLOAT_CHIPS.map((chip) => (
        <FloatChip key={chip.label} {...chip} />
      ))}

      <div className="shell relative">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,598px)_minmax(0,1fr)] lg:gap-14">
          {/* Copy */}
          <div className="min-w-0">
            <p className="font-space-mono text-[12.5px] uppercase leading-relaxed tracking-[0.2em] text-[#f97316]">
              Generative AI &amp; Agentic AI • 6 Month Live Programs • Tailored for All
              Professionals
            </p>

            {/* Figma sets 60px; text-hero tops out higher, so cap it from lg up */}
            <h1 className="mt-6 font-display text-hero font-extrabold leading-[1.06] tracking-[-0.015em] text-[#f8fafc] lg:text-[60px]">
              Master{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: "linear-gradient(90deg, #a78bfa 0%, #22d3ee 100%)" }}
              >
                GenAI &amp; Agentic AI
              </span>{" "}
              to Advance your Career
            </h1>

            <p className="mt-6 max-w-[600px] text-lead text-[#94a3b8]">
              Designed specifically for developers, data professionals, business leaders and
              individuals seeking career transitions, choose from six live, instructor-led
              programs.
            </p>

            {/* Featured program strip */}
            <a
              href="#programs"
              className="mt-7 flex items-center gap-3 rounded-[14px] border border-white/10 bg-white/[0.04] px-[18px] py-4 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.07]"
            >
              <span className="shrink-0 text-[11px] leading-none text-[#a78bfa]">▶</span>
              <span className="min-w-0 flex-1">
                <span className="block font-space-mono text-[9.5px] uppercase leading-4 tracking-[1.33px] text-[#94a3b8]">
                  For developers
                </span>
                <span className="mt-1 block text-[14.5px] leading-5">
                  <span className="font-display font-bold text-[#a78bfa]">
                    GenAI &amp; Agentic AI for Software Developers
                  </span>
                  <span className="text-[#94a3b8]"> — 5-9 months · IBM certified</span>
                </span>
              </span>
              <span className="hidden shrink-0 items-center gap-[5px] sm:flex" aria-hidden>
                <span className="h-1.5 w-4 rounded-full bg-[#a78bfa]" />
                <span className="size-1.5 rounded-full bg-white/[0.16]" />
                <span className="size-1.5 rounded-full bg-white/[0.16]" />
                <span className="size-1.5 rounded-full bg-white/[0.16]" />
              </span>
            </a>

            {/* CTAs */}
            <div className="mt-7 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <a
                href="#"
                className="sheen group flex h-[54px] w-full items-center justify-center gap-2.5 rounded-[14px] px-8 drop-shadow-[0_10px_13px_rgba(124,58,237,0.42)] transition-transform duration-300 hover:-translate-y-1 sm:w-auto"
                style={{ backgroundImage: "linear-gradient(90deg, #7c3aed 0%, #4f46e5 100%)" }}
              >
                <span className="whitespace-nowrap font-display text-[15.5px] font-semibold text-white">
                  Get a free expert callback
                </span>
                <span className="text-white transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <a
                href="#programs"
                className="whitespace-nowrap border-b border-white/25 pb-1 font-display text-[15.5px] font-semibold text-white transition-colors duration-300 hover:border-white"
              >
                Explore All 6 Programs
              </a>
            </div>

            {/* Credential pills */}
            <div className="mt-9 flex flex-wrap gap-2.5">
              {CREDENTIAL_PILLS.map((pill, i) => (
                <span
                  key={i}
                  className="flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-[15px] py-2"
                >
                  <span
                    className="size-[7px] shrink-0 rounded-full"
                    style={{ backgroundColor: pill.dot }}
                  />
                  <span className="font-display text-[12.5px] font-semibold leading-none text-[#cbd5e1]">
                    {pill.body}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Studio */}
          <div className="w-full min-w-0 lg:justify-self-end">
            <CareerStudio />
          </div>
        </div>
      </div>
    </section>
  );
}
