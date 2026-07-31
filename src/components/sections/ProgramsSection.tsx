import StarRating from "@/components/StarRating";

type Program = {
  title: string;
  description: React.ReactNode;
  faculty: string;
  tags: string[];
  cta: string;
  accent: string;
  accentBg: string;
  featured?: boolean;
};

const PROGRAMS: Program[] = [
  {
    title: "GenAI & Agentic AI",
    description:
      "Build GenAI apps, RAG pipelines and multi-agent systems - the deepest, most in-demand AI track",
    faculty: "· IIT Patna + IBM Faculty",
    tags: ["RAG", "LLMOps", "Agents"],
    cta: "View program",
    accent: "#2563eb",
    accentBg: "rgba(37, 99, 235, 0.08)",
    featured: true,
  },
  {
    title: "Cloud & DevOps",
    description:
      "Kubernetes, CI/CD and AIOps Ship and run AI-ready infrastructure that scales.",
    faculty: "· Executive Faculty",
    tags: ["K8s", "CI/CD", "AIOps"],
    cta: "Enter Track",
    accent: "#10b981",
    accentBg: "rgba(16, 185, 129, 0.08)",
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
  },
];

function ProgramCard({ program }: { program: Program }) {
  const featured = program.featured;
  return (
    <article
      className={`lift group relative z-10 flex min-w-0 flex-col items-start overflow-hidden rounded-[28px] border border-[#e8edf5] bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.04)] hover:z-30 hover:shadow-[0_28px_60px_-12px_rgba(2,6,23,0.55)] sm:p-7 lg:hover:scale-[1.03] ${
        featured ? "md:col-span-2 lg:col-span-1 lg:p-10" : ""
      }`}
    >
      <div
        className="h-[3px] rounded-sm"
        style={{ width: featured ? 163 : 108, backgroundColor: program.accent }}
      />

      <span
        className="mt-5 inline-flex items-center rounded-md px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.6px]"
        style={{ backgroundColor: program.accentBg, color: program.accent }}
      >
        Advanced
      </span>

      <h3
        className={`mt-4 font-display font-extrabold tracking-[-0.025em] text-[#0f172a] ${
          featured ? "text-h4" : "text-xl leading-[1.15]"
        }`}
      >
        {program.title}
      </h3>

      <p className="mt-3 text-xs leading-[18px] text-[#64748b]">{program.description}</p>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <StarRating />
        <span className="font-mono text-[11px] leading-4 text-[#64748b]">4.9</span>
        <span className="text-xs leading-[18px] text-[#64748b]">{program.faculty}</span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        {program.tags.map((tag) => (
          <span
            key={tag}
            className="whitespace-nowrap rounded-lg bg-[#f8fafc] px-2.5 py-1.5 text-xs font-medium leading-[18px] text-[#1e293b]"
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        href="#"
        className="mt-5 flex items-center gap-1 font-display text-[13px] font-semibold leading-5 text-[#2563eb]"
      >
        {program.cta}
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </a>
    </article>
  );
}

export default function ProgramsSection() {
  return (
    <section className="section-y w-full bg-[#0f172a]">
      <div className="shell">
        <div className="reveal mx-auto max-w-[640px] text-center">
          <p className="font-mono text-eyebrow font-bold uppercase tracking-[0.15em] text-[#7fd8ff]">
            Our Programs
          </p>
          <h2 className="mt-5 font-display text-section font-extrabold tracking-[-0.04em] text-white">
            Choose{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(to right, #f97316 60%, #a57bff 100%)" }}
            >
              Your Path
            </span>
          </h2>
          <p className="mt-5 text-lead text-white/55">
            Hover over any track to bring it to the front and view details immediately without
            needing to sign up.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-[1.5fr_1fr_1fr]">
          {PROGRAMS.map((program) => (
            <ProgramCard key={program.title} program={program} />
          ))}
        </div>
      </div>
    </section>
  );
}
