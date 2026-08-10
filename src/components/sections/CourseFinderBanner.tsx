/** Three value props between the copy and the CTA (145:932–145:946). */
const FEATURES = [
  {
    glyph: "◎",
    bg: "rgba(37,99,235,0.17)",
    color: "#93b4f8",
    lines: ["Personalized", "learning path"],
  },
  {
    glyph: "▥",
    bg: "rgba(16,185,129,0.17)",
    color: "#6ee7b7",
    lines: ["Salary insights"],
    note: "Indicative · Role-wise",
  },
  {
    glyph: "⌗",
    bg: "rgba(249,115,22,0.17)",
    color: "#fdba74",
    lines: ["Career outcome", "mapping"],
  },
];

const COUNSELLORS = [
  { initials: "RS", color: "#2563eb" },
  { initials: "AP", color: "#7c3aed" },
  { initials: "VK", color: "#f97316" },
];

export default function CourseFinderBanner() {
  return (
    <section className="w-full bg-[#f8fafc] py-16">
      {/* This strip is wider than the standard `shell`: Figma draws the card
          1328px inside a 1440 frame (145:923), so it gets its own container. */}
      <div className="mx-auto w-full max-w-[1424px] px-5 sm:px-8 lg:px-12">
        <div className="reveal flex flex-col gap-10 rounded-3xl bg-[#0f172a] px-6 py-10 shadow-[0_24px_48px_rgba(15,23,42,0.25)] sm:px-11 xl:flex-row xl:items-center xl:justify-between xl:gap-8">
          {/* Copy */}
          <div className="flex min-w-0 flex-col items-start gap-3.5 xl:w-[360px] xl:shrink-0">
            <span className="flex items-center gap-2 rounded-full border border-[rgba(37,99,235,0.35)] bg-[rgba(37,99,235,0.12)] px-3.5 py-[7px]">
              <span className="text-[11px] leading-none text-[#f97316]" aria-hidden>
                ✦
              </span>
              <span className="whitespace-nowrap font-space-mono text-[11px] uppercase leading-none tracking-[1.76px] text-[#93b4f8]">
                AI-powered course finder
              </span>
            </span>

            <h2 className="font-display text-h4 font-extrabold leading-[1.15] tracking-[-0.01em] text-white">
              Not sure which program suits you?
            </h2>

            <p className="text-[15px] leading-[1.6] text-[#94a3b8]">
              We&apos;ll help you choose the best learning path tailored to your experience,
              career goals, salary potential, and future opportunities.
            </p>
          </div>

          <span className="hidden h-[110px] w-px shrink-0 bg-white/[0.08] xl:block" aria-hidden />

          {/* Features — one row, columns sized by their own content as in
              Figma (126 / 180 / 147px), not split evenly. Each column carries
              its own divider so they stay aligned despite the middle column's
              extra note line. */}
          <div className="no-scrollbar flex items-stretch justify-center overflow-x-auto xl:shrink-0">
            {FEATURES.map((feature, i) => (
              <div
                key={feature.glyph}
                className={`flex shrink-0 flex-col items-center gap-2.5 px-3 sm:px-[22px] ${
                  i > 0 ? "border-l border-white/[0.08]" : ""
                }`}
              >
                <span
                  className="flex size-10 shrink-0 items-center justify-center rounded-[11px] font-display text-2xl font-bold"
                  style={{ backgroundColor: feature.bg, color: feature.color }}
                  aria-hidden
                >
                  {feature.glyph}
                </span>
                {/* Line breaks come from the data, so the labels must never
                    re-wrap on their own — that is what pushed them to three
                    lines and stacked the columns */}
                <p className="text-center font-display text-[13px] font-semibold leading-[1.45] text-[#e2e8f0]">
                  {feature.lines.map((line) => (
                    <span key={line} className="block whitespace-nowrap">
                      {line}
                    </span>
                  ))}
                </p>
                {feature.note && (
                  <p className="whitespace-nowrap text-center font-space-mono text-[8.5px] uppercase leading-none tracking-[1.02px] text-[#94a3b8]">
                    {feature.note}
                  </p>
                )}
              </div>
            ))}
          </div>

          <span className="hidden h-[110px] w-px shrink-0 bg-white/[0.08] xl:block" aria-hidden />

          {/* Proof + CTA */}
          <div className="flex min-w-0 flex-col items-start gap-3.5 xl:w-[298px] xl:shrink-0">
            <div className="flex items-center gap-3">
              <span className="flex items-center">
                {COUNSELLORS.map((person, i) => (
                  <span
                    key={person.initials}
                    className={`flex size-[34px] shrink-0 items-center justify-center rounded-full border-2 border-[#0f172a] font-display text-[11px] font-bold text-white ${
                      i === 0 ? "" : "-ml-2"
                    }`}
                    style={{ backgroundColor: person.color }}
                  >
                    {person.initials}
                  </span>
                ))}
              </span>
              <span className="min-w-0">
                <span className="block font-display text-sm font-extrabold leading-none text-white">
                  2,000+
                </span>
                <span className="mt-0.5 block max-w-[200px] text-[12.5px] leading-[1.45] text-[#94a3b8]">
                  career conversations booked this month
                </span>
              </span>
            </div>

            <a
              href="#"
              className="sheen group flex items-center gap-2.5 rounded-[13px] px-[26px] py-4 shadow-[0_8px_24px_rgba(37,99,235,0.4)] transition-transform duration-300 hover:-translate-y-1"
              style={{ backgroundImage: "linear-gradient(90deg, #2563eb 0%, #4f46e5 100%)" }}
            >
              <span aria-hidden>🎧</span>
              <span className="whitespace-nowrap font-display text-[15px] font-semibold text-white">
                Talk to a Counselor
              </span>
              <span className="text-white transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>

            <p className="flex items-center gap-2">
              <span className="font-display text-xs font-extrabold text-[#10b981]" aria-hidden>
                ✓
              </span>
              <span className="text-[12.5px] leading-none text-[#94a3b8]">
                Free guidance · No obligation
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
