import StarRating from "@/components/StarRating";

type Program = {
  title: string;
  description: React.ReactNode;
  faculty: string;
  tags: string[];
  cta: string;
  accent: string;
  accentBg: string;
  accentWidth: number;
};

const FEATURED: Program = {
  title: "GenAI & Agentic AI ",
  description:
    "Build GenAI apps, RAG pipelines and multi-agent systems - the deepest, most in-demand AI track",
  faculty: "· IIT Patna + IBM Faculty",
  tags: ["RAG", "LLMOps", "Agents"],
  cta: "View program",
  accent: "#2563eb",
  accentBg: "rgba(37, 99, 235, 0.08)",
  accentWidth: 163.313,
};

const SECONDARY: Program[] = [
  {
    title: "Cloud & DevOps",
    description: (
      <>
        Kubernetes, CI/CD and AIOps Ship and run
        <br />
        AI-ready infrastructure that scales.
      </>
    ),
    faculty: "· Executive Faculty",
    tags: ["K8s", "CI/CD", "AIOps"],
    cta: "Enter Track",
    accent: "#10b981",
    accentBg: "rgba(16, 185, 129, 0.08)",
    accentWidth: 107.531,
  },
  {
    title: "SDE Track",
    description:
      "System Design and AI engineering for developers who ship production software.",
    faculty: "· Executive Faculty",
    tags: ["DSA", "AI SDE", "Platform Eng"],
    cta: "Enter Track",
    accent: "#10b981",
    accentBg: "rgba(16, 185, 129, 0.08)",
    accentWidth: 107.531,
  },
];

function Tag({ label }: { label: string }) {
  return (
    <span className="h-[28px] rounded-[8px] bg-[#f8fafc] px-[10px] py-[5px] font-medium text-[12px] leading-[18px] text-[#1e293b] whitespace-nowrap">
      {label}
    </span>
  );
}

function CtaLink({ label }: { label: string }) {
  return (
    <a
      href="#"
      className="group/cta flex items-center gap-[4px] font-display font-semibold text-[13px] leading-[19.5px] text-[#2563eb] whitespace-nowrap"
    >
      {label}
      <span className="transition-transform duration-300 group-hover/cta:translate-x-1">→</span>
    </a>
  );
}

export default function ProgramsSection() {
  return (
    <section className="relative w-[1440px] h-[785px] shrink-0 bg-[#0f172a]">
      <div className="absolute left-1/2 -translate-x-1/2 top-[calc(50%+0.5px)] -translate-y-1/2 w-[1280px] h-[598px] px-[48px]">
        {/* Heading */}
        <div className="reveal relative h-[25.25px] w-[1184px]">
          <p className="absolute left-[528.5px] top-[8.75px] font-mono font-bold text-[11px] leading-[16.5px] tracking-[1.65px] uppercase text-[#7fd8ff] text-center whitespace-nowrap">
            Our Programs
          </p>
        </div>
        <div className="h-[102px] w-[1184px] pt-[24px] flex flex-col items-center">
          <h2 className="font-display font-extrabold text-[52px] leading-[78px] tracking-[-2.08px] text-white text-center whitespace-pre">
            {"Choose  "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #f97316 75.962%, #a57bff 100%)",
              }}
            >
              Your Path
            </span>
          </h2>
        </div>
        <div className="h-[74px] w-[1184px] pt-[20px] flex flex-col items-center">
          <p className="w-[560px] text-[18px] leading-[27px] text-white/55 text-center">
            Hover over any track to bring it forward and access details
            instantly without signing up.
          </p>
        </div>

        {/* Program cards */}
        <div className="absolute left-[48px] top-[254px] w-[1184px] h-[299px]">
          {/* Featured card */}
          <div className="lift absolute left-0 top-0 z-10 w-[490.273px] h-[298.5px] rounded-[28px] bg-white border border-[#e8edf5] shadow-[0px_2px_12px_0px_rgba(15,23,42,0.04)] hover:z-30 hover:scale-[1.03] hover:shadow-[0px_28px_60px_-12px_rgba(2,6,23,0.55)] overflow-hidden px-[41px] py-[23px] flex flex-col items-start">
            <div
              className="h-[3px] rounded-[2px] shrink-0"
              style={{
                width: FEATURED.accentWidth,
                backgroundColor: FEATURED.accent,
              }}
            />
            <div className="pt-[28px]">
              <span
                className="inline-flex h-[23px] items-center rounded-[6px] px-[10px] font-mono font-bold text-[10px] leading-[15px] tracking-[0.6px]"
                style={{
                  backgroundColor: FEATURED.accentBg,
                  color: FEATURED.accent,
                }}
              >
                Advanced
              </span>
            </div>
            <h3 className="py-[16px] w-[409px] font-display font-extrabold text-[30px] leading-[34.5px] tracking-[-0.75px] text-[#0f172a]">
              {FEATURED.title}
            </h3>
            <div className="h-[30px] pt-[12px] flex items-center w-[408.273px]">
              <p className="w-[410px] text-[12px] leading-[18px] text-[#64748b]">
                {FEATURED.description}
              </p>
            </div>
            <div className="h-[30px] pt-[12px] flex items-center gap-[6px] w-[408.273px]">
              <StarRating />
              <span className="font-mono text-[11px] leading-[16.5px] text-[#64748b] whitespace-nowrap">
                4.9
              </span>
              <span className="text-[12px] leading-[18px] text-[#64748b] whitespace-nowrap">
                {FEATURED.faculty}
              </span>
            </div>
            <div className="h-[44px] pt-[16px] w-[408.273px] flex items-center gap-[6px]">
              {FEATURED.tags.map((tag) => (
                <Tag key={tag} label={tag} />
              ))}
            </div>
            <div className="h-[39.5px] pt-[20px] w-[408.273px]">
              <CtaLink label={FEATURED.cta} />
            </div>
          </div>

          {/* Secondary cards */}
          {SECONDARY.map((program, i) => (
            <div
              key={program.title}
              className="lift absolute top-[-0.25px] z-10 w-[327px] h-[299px] rounded-[28px] bg-white border border-[#e8edf5] shadow-[0px_2px_12px_0px_rgba(15,23,42,0.04)] hover:z-30 hover:scale-[1.03] hover:shadow-[0px_28px_60px_-12px_rgba(2,6,23,0.55)] overflow-hidden p-[29px] flex flex-col items-start"
              style={{ left: i === 0 ? 511 : 857 }}
            >
              <div
                className="h-[3px] rounded-[2px] shrink-0"
                style={{
                  width: program.accentWidth,
                  backgroundColor: program.accent,
                }}
              />
              <div className="pt-[20px]">
                <span
                  className="inline-flex h-[23px] items-center rounded-[6px] px-[10px] font-mono font-bold text-[10px] leading-[15px] tracking-[0.6px]"
                  style={{
                    backgroundColor: program.accentBg,
                    color: program.accent,
                  }}
                >
                  Advanced
                </span>
              </div>
              <h3 className="py-[12px] w-[269px] font-display font-extrabold text-[20px] leading-[23px] tracking-[-0.5px] text-[#0f172a]">
                {program.title}
              </h3>
              <div className="h-[30px] pt-[12px] flex items-center w-[268.852px]">
                <p className="w-[269px] text-[12px] leading-[18px] text-[#64748b]">
                  {program.description}
                </p>
              </div>
              <div className="h-[30px] pt-[12px] flex items-center gap-[6px] w-[268.852px]">
                <StarRating />
                <span className="font-mono text-[11px] leading-[16.5px] text-[#64748b] whitespace-nowrap">
                  4.9
                </span>
                <span className="text-[12px] leading-[18px] text-[#64748b] whitespace-nowrap">
                  {program.faculty}
                </span>
              </div>
              <div className="h-[44px] pt-[16px] w-[269px] flex items-center gap-[7px]">
                {program.tags.map((tag) => (
                  <Tag key={tag} label={tag} />
                ))}
              </div>
              <div className="h-[39.5px] pt-[20px] w-[269px] flex flex-col items-center">
                <div className="w-[265px]">
                  <CtaLink label={program.cta} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
