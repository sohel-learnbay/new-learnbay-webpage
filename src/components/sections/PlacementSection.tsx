import Image from "next/image";

const STEPS = [
  {
    step: "STEP 01",
    title: "Resume Rewrite",
    body: "Resume built with your new AI skill stack, tailored for ATS.",
    icon: "/figma/journey-01.svg",
    color: "#2563eb",
    tint: "rgba(37, 99, 235, 0.094)",
    shadow: "rgba(37,99,235,0.13)",
  },
  {
    step: "STEP 02",
    title: "Portfolio Development",
    body: "A GitHub profile and project portfolio curated by career coaches.",
    icon: "/figma/journey-02.svg",
    color: "#7c3aed",
    tint: "rgba(124, 58, 237, 0.094)",
    shadow: "rgba(124,58,237,0.13)",
  },
  {
    step: "STEP 03",
    title: "Capstone",
    body: "An industry-partnered project that will be the centrepiece of your portfolio.",
    icon: "/figma/journey-03.svg",
    color: "#06b6d4",
    tint: "rgba(6, 182, 212, 0.094)",
    shadow: "rgba(6,182,212,0.13)",
  },
  {
    step: "STEP 04",
    title: "Mock Interviews",
    body: "Five interview rounds with industry experts covering technical skills, system design, and HR.",
    icon: "/figma/journey-04.svg",
    color: "#f59e0b",
    tint: "rgba(245, 158, 11, 0.094)",
    shadow: "rgba(245,158,11,0.13)",
  },
  {
    step: "STEP 05",
    title: "Job Applications",
    body: "1,200+ applications through our automated placement pipeline.",
    icon: "/figma/journey-05.svg",
    color: "#10b981",
    tint: "rgba(16, 185, 129, 0.094)",
    shadow: "rgba(16,185,129,0.13)",
  },
  {
    step: "STEP 06",
    title: "Offer & Placement",
    body: "6 weeks on average to your first offer letter post-graduation.",
    icon: "/figma/journey-06.svg",
    color: "#f97316",
    tint: "rgba(249, 115, 22, 0.094)",
    shadow: "rgba(249,115,22,0.13)",
  },
];

const SUMMARY = [
  { value: "5 Months", label: "Be Industry-Ready in 5 Months", color: "#2563eb" },
  { value: "450+", label: "Hiring partners", color: "#7c3aed" },
  { value: "89%", label: "Placement rate", color: "#10b981" },
  { value: "₹29LPA", label: "Average package", color: "#f59e0b" },
];

export default function PlacementSection() {
  return (
    <section className="section-y w-full bg-white">
      <div className="shell">
        {/* Heading */}
        <div className="reveal mx-auto max-w-[640px] text-center">
          <p className="font-mono text-eyebrow font-bold uppercase tracking-[0.15em] text-[#ff8a3d]">
            Placement Journey
          </p>
          <h2 className="mt-5 font-display text-section font-extrabold tracking-[-0.04em] text-[#0f172a]">
            From enrolled to employed
          </h2>
          <p className="mt-5 text-lead text-[#64748b]">
            A structured 6-step journey that starts on day one of your program.
          </p>
        </div>

        {/* Journey timeline */}
        <div className="relative mt-14 lg:mt-[72px]">
          {/* Connector rail — spans medallion centre to medallion centre */}
          <div
            className="absolute left-[8.333%] right-[8.333%] top-10 hidden h-0.5 rounded-full lg:block"
            aria-hidden
            style={{
              backgroundImage:
                "linear-gradient(to right, #2563eb 0%, #7c3aed 20%, #06b6d4 40%, #f59e0b 60%, #10b981 80%, #f97316 100%)",
            }}
          />

          <div className="relative grid gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
            {STEPS.map((s) => (
              <div key={s.step} className="group flex min-w-0 flex-col items-center text-center">
                <div
                  className="relative size-20 shrink-0 rounded-3xl transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-105"
                  style={{
                    backgroundImage: `linear-gradient(135deg, ${s.tint} 0%, #ffffff 100%)`,
                  }}
                >
                  <div
                    className="absolute inset-0 rounded-3xl border-2"
                    style={{ borderColor: s.color, boxShadow: `0 8px 24px ${s.shadow}` }}
                  />
                  <Image
                    src={s.icon}
                    alt=""
                    width={26}
                    height={26}
                    className="absolute left-1/2 top-1/2 size-[26px] -translate-x-1/2 -translate-y-1/2"
                  />
                </div>
                <p className="mt-5 font-mono text-[10px] leading-4 tracking-[0.1em] text-[#64748b]">
                  {s.step}
                </p>
                <p className="mt-1.5 font-display text-[15px] font-extrabold leading-6 tracking-[-0.15px] text-[#0f172a]">
                  {s.title}
                </p>
                <p className="mt-2 max-w-[28ch] text-[12.5px] leading-5 text-[#64748b]">{s.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary strip */}
        <div className="reveal mt-14 grid grid-cols-2 gap-x-6 gap-y-8 rounded-3xl border border-[#e8edf5] bg-[#f8fafc] px-6 py-8 lg:mt-16 lg:grid-cols-4 lg:px-8">
          {SUMMARY.map((item) => (
            <div key={item.label} className="text-center">
              <p
                className="font-display text-[clamp(1.5rem,1rem+1.6vw,2.25rem)] font-extrabold leading-tight tracking-[-0.03em]"
                style={{ color: item.color }}
              >
                {item.value}
              </p>
              <p className="mt-1 text-[13px] leading-5 text-[#64748b]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
