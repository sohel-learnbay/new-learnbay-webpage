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
    left: 0,
  },
  {
    step: "STEP 02",
    title: "Portfolio Development",
    body: "A GitHub profile and project portfolio curated by career coaches.",
    icon: "/figma/journey-02.svg",
    color: "#7c3aed",
    tint: "rgba(124, 58, 237, 0.094)",
    shadow: "rgba(124,58,237,0.13)",
    left: 200.66,
  },
  {
    step: "STEP 03",
    title: "Capstone",
    body: "An industry-partnered project that will be the centrepiece of your portfolio.",
    icon: "/figma/journey-03.svg",
    color: "#06b6d4",
    tint: "rgba(6, 182, 212, 0.094)",
    shadow: "rgba(6,182,212,0.13)",
    left: 401.33,
  },
  {
    step: "STEP 04",
    title: "Mock Interviews",
    body: "Five interview rounds with industry experts covering technical skills, system design, and HR.",
    icon: "/figma/journey-04.svg",
    color: "#f59e0b",
    tint: "rgba(245, 158, 11, 0.094)",
    shadow: "rgba(245,158,11,0.13)",
    left: 602,
  },
  {
    step: "STEP 05",
    title: "Job Applications",
    body: "1,200+ applications through our automated placement pipeline.",
    icon: "/figma/journey-05.svg",
    color: "#10b981",
    tint: "rgba(16, 185, 129, 0.094)",
    shadow: "rgba(16,185,129,0.13)",
    left: 802.66,
  },
  {
    step: "STEP 06",
    title: "Offer & Placement",
    body: "6 weeks on average to your first offer letter post-graduation.",
    icon: "/figma/journey-06.svg",
    color: "#f97316",
    tint: "rgba(249, 115, 22, 0.094)",
    shadow: "rgba(249,115,22,0.13)",
    left: 1003.33,
  },
];

/** Gradient connectors between consecutive step medallions. */
const CONNECTORS = [
  { left: 129, from: "#2563eb", to: "#7c3aed" },
  { left: 330, from: "#7c3aed", to: "#06b6d4" },
  { left: 531, from: "#06b6d4", to: "#f59e0b" },
  { left: 732, from: "#f59e0b", to: "#10b981" },
  { left: 933, from: "#10b981", to: "#f97316" },
];

const SUMMARY = [
  { value: "5 Months", label: "Be Industry-Ready in 5 Months", color: "#2563eb" },
  { value: "450+", label: "Hiring partners", color: "#7c3aed" },
  { value: "89%", label: "Placement rate", color: "#10b981" },
  { value: "₹29LPA", label: "Average package", color: "#f59e0b" },
];

export default function PlacementSection() {
  return (
    <section className="w-[1440px] shrink-0 bg-white py-[120px] flex flex-col items-center">
      <div className="w-[1280px] max-w-[1280px] px-[48px] flex flex-col items-start">
        {/* Heading */}
        <div className="w-[1184px]">
          <div className="relative h-[25.25px]">
            <p className="absolute left-[507.88px] top-[8.75px] font-mono font-bold text-[11px] leading-[16.5px] tracking-[1.65px] uppercase text-[#ff8a3d] text-center whitespace-nowrap">
              Placement Journey
            </p>
          </div>
          <div className="h-[102px] pt-[24px] flex flex-col items-center">
            <h2 className="font-display font-extrabold text-[52px] leading-[78px] tracking-[-2.08px] text-[#0f172a] text-center whitespace-nowrap">
              From enrolled to employed
            </h2>
          </div>
          <div className="h-[74px] pt-[20px] flex flex-col items-center">
            <p className="w-[520px] text-[18px] leading-[27px] text-[#64748b] text-center">
              A structured 6-step journey that starts on day one of your program.
            </p>
          </div>
        </div>

        {/* Journey timeline */}
        <div className="w-[1184px] pt-[72px]">
          <div className="relative h-[211.5px] w-[1184px]">
            {CONNECTORS.map((c) => (
              <div
                key={c.left}
                className="absolute top-[39.87px] h-[2px] w-[123px] rounded-[2px]"
                style={{
                  left: c.left,
                  backgroundImage: `linear-gradient(to right, ${c.from} 14.904%, ${c.to} 96.154%)`,
                }}
              />
            ))}
            {STEPS.map((s) => (
              <div
                key={s.step}
                className="group absolute top-0 flex flex-col items-center"
                style={{ left: s.left }}
              >
                <div className="h-[100px] w-[80px] pb-[20px]">
                  <div
                    className="relative size-[80px] rounded-[24px] transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-105"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${s.tint} 0%, rgb(255, 255, 255) 100%)`,
                    }}
                  >
                    <div
                      className="absolute inset-0 rounded-[24px] border-2"
                      style={{
                        borderColor: s.color,
                        boxShadow: `0px 8px 24px 0px ${s.shadow}`,
                      }}
                    />
                    <Image
                      src={s.icon}
                      alt=""
                      width={26}
                      height={26}
                      className="absolute left-[27px] top-[27px] size-[26px]"
                    />
                  </div>
                </div>
                <div className="h-[21px] pb-[6px]">
                  <p className="font-mono text-[10px] leading-[15px] tracking-[1px] text-[#64748b] text-center whitespace-nowrap">
                    {s.step}
                  </p>
                </div>
                <div className="h-[30.5px] pb-[8px]">
                  <p className="font-display font-extrabold text-[15px] leading-[22.5px] tracking-[-0.15px] text-[#0f172a] text-center whitespace-nowrap">
                    {s.title}
                  </p>
                </div>
                <p className="w-[181px] text-[12.5px] leading-[20px] text-[#64748b] text-center">
                  {s.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Summary strip */}
        <div className="reveal w-[1184px] pt-[64px]">
          <div className="relative h-[163.5px] w-[1184px] rounded-[24px] bg-[#f8fafc] border border-[#e8edf5]">
            {SUMMARY.map((item, i) => (
              <div
                key={item.label}
                className="absolute top-[33px] h-[97.5px] w-[264.5px] py-[10px] flex flex-col items-center"
                style={{ left: [33, 317.5, 602, 886.5][i] }}
              >
                <p
                  className="h-[54px] font-display font-extrabold text-[36px] leading-[54px] tracking-[-1.08px] text-center whitespace-nowrap"
                  style={{ color: item.color }}
                >
                  {item.value}
                </p>
                <p className="pt-[4px] text-[13px] leading-[19.5px] text-[#64748b] text-center whitespace-nowrap">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
