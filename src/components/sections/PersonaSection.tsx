import Image from "next/image";

const TABS = ["Techie", "Non-Tech Pro", "Manager / Leader"];

const OUTCOMES = [
  { role: "AI Engineer", salary: "₹38L", active: true },
  { role: "ML Engineer", salary: "₹34L", active: false },
  { role: "LLMOps Specialist", salary: "₹35L", active: false },
];

const MARKET_STATS = [
  { value: "94/100", color: "#2ee6a8", label: "Demand" },
  { value: "4,200+", color: "#f0913c", label: "Open Jobs" },
  { value: "HIGH", color: "#3ed3e8", label: "AI Confidence" },
];

export default function PersonaSection() {
  return (
    <section className="w-[1440px] shrink-0 bg-white px-[100px] py-[20px]">
      <div className="relative w-[1240px] h-[1159px]">
        {/* Section heading */}
        <p className="absolute left-1/2 -translate-x-1/2 top-[33.75px] -translate-y-1/2 w-[422.174px] font-mono font-medium text-[12px] tracking-[4.2px] uppercase text-[#98a2b3] text-center">
          Who is this for · Salary Intelligence
        </p>
        <h2 className="absolute left-1/2 -translate-x-1/2 top-[83px] -translate-y-1/2 font-manrope font-extrabold text-[60px] tracking-[-2px] text-[#101828] text-center whitespace-nowrap">
          AI Programs Built for Your Career
        </h2>
        <p className="absolute left-1/2 -translate-x-1/2 top-[192px] -translate-y-1/2 w-[614.02px] text-[20px] leading-[32px] text-[#667085] text-center">
          Discover AI-ready skills compensation in your role with
          industry-verified salary data from over 50 companies, updated
          quarterly from our placement database.
        </p>

        {/* Persona tabs */}
        <div className="absolute left-1/2 -translate-x-1/2 top-[283.75px] h-[60px] w-[442px] rounded-[999px] bg-white drop-shadow-[0px_4px_9px_rgba(16,24,40,0.06)] flex items-center p-[6px] gap-[6px]">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              type="button"
              className={
                i === 0
                  ? "h-[48px] w-[111.41px] rounded-[999px] bg-[#2563eb] shadow-[0px_8px_18px_-6px_rgba(37,99,235,0.6)] font-manrope font-bold text-[16px] text-white text-center shrink-0"
                  : "h-[48px] flex-1 rounded-[999px] font-manrope font-bold text-[16px] text-[#475467] text-center whitespace-nowrap"
              }
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Persona card */}
        <div className="absolute left-[40px] right-[40px] top-[388px] h-[708px] rounded-[28px] bg-[#fbfbfc] border border-[#eef0f4] drop-shadow-[0px_6px_15px_rgba(16,24,40,0.04)]">
          {/* Match badge */}
          <div className="absolute left-[64px] right-[953.83px] top-[64px] h-[35px] rounded-[999px] bg-[#e8effc] flex items-center">
            <span className="absolute left-[18px] font-mono font-bold text-[12.5px] tracking-[1.75px] text-[#2563eb]">
              ✦ 97% MATCH
            </span>
          </div>

          <h3 className="absolute left-[64px] right-[585px] top-[173.75px] -translate-y-1/2 font-manrope font-extrabold text-[44px] leading-[49.28px] tracking-[-1.4px] text-[#101828]">
            Level up from Developer
            <br />
            to AI engineer
          </h3>

          <p className="absolute left-[64px] right-[646.22px] top-[287.72px] -translate-y-1/2 text-[18px] leading-[29.7px] text-[#667085]">
            You develop code. Now incorporate LLMs, vector databases, agent
            frameworks, and MLOps to deploy production-ready AI systems.
          </p>

          {/* Recommended path */}
          <div className="absolute left-[64px] right-[595.12px] top-[362.6px] h-[86px] rounded-[16px] bg-white border border-[#eaecf0]">
            <Image
              src="/figma/icon-book.svg"
              alt=""
              width={26}
              height={26}
              className="absolute left-[26px] top-1/2 -translate-y-1/2 size-[26px]"
            />
            <p className="absolute left-[70px] top-[calc(50%-15px)] -translate-y-1/2 font-mono text-[11px] tracking-[2.75px] uppercase text-[#98a2b3]">
              Recommended Path
            </p>
            <p className="absolute left-[70px] top-[calc(50%+9px)] -translate-y-1/2 font-manrope font-extrabold text-[19px] text-[#101828]">
              GenAI + Agentic AI Master Program
            </p>
          </div>

          {/* CTA */}
          <a
            href="#"
            className="absolute left-[64px] right-[817.27px] top-[482.6px] h-[54px] rounded-[999px] bg-[#2563eb] shadow-[0px_10px_24px_-8px_rgba(37,99,235,0.55)] flex items-center"
          >
            <span className="absolute left-[30px] font-manrope font-bold text-[16px] text-white">
              Explore Techie Programs
            </span>
            <span className="absolute left-[230.73px] font-manrope font-bold text-[16px] text-white">
              →
            </span>
          </a>

          {/* Salary range panel */}
          <div
            className="absolute left-[618.88px] right-[64.01px] top-[64px] h-[284px] rounded-[20px]"
            style={{
              backgroundImage:
                "linear-gradient(120deg, rgb(14, 24, 48) 0%, rgb(11, 31, 51) 65%, rgb(10, 39, 64) 100%)",
            }}
          >
            <p className="absolute left-[30px] top-[38px] -translate-y-1/2 font-mono text-[11px] tracking-[2.75px] uppercase text-[#8494ad]">
              Salary Range After Learnbay
            </p>

            <p className="absolute left-[30px] top-[68.5px] -translate-y-1/2 text-[14px] text-[#94a3b8]">
              Current avg.
            </p>
            <p className="absolute left-[30px] top-[106.5px] -translate-y-1/2 font-manrope font-extrabold text-[40px] text-white">
              ₹14L
            </p>

            <p className="absolute left-[231.59px] top-[95.5px] -translate-y-1/2 text-[22px] text-[#3ed3e8]">
              📈
            </p>

            <p className="absolute right-[29.1px] top-[68.5px] -translate-y-1/2 text-[14px] text-[#94a3b8] text-right">
              Potential
            </p>
            <p className="absolute right-[29.66px] top-[106.5px] -translate-y-1/2 font-manrope font-extrabold text-[40px] text-[#f0913c] text-right">
              ₹38L
            </p>
            <p className="absolute right-[29.65px] top-[165.5px] -translate-y-1/2 font-manrope font-extrabold text-[17px] text-[#2ee6a8]">
              +171%
            </p>

            <div className="absolute left-[30px] right-[93.69px] top-[163px] h-[5px] rounded-[99px] bg-[#26334c] overflow-hidden">
              <div className="absolute inset-[0_52%_0_0] rounded-[99px] bg-gradient-to-r from-[#2563eb] to-[#3ed3e8]" />
            </div>

            <div className="absolute left-[30px] right-[30px] top-[197px] h-[61px] border-t border-[#223252] grid grid-cols-3">
              {MARKET_STATS.map((stat) => (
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

          {/* Career outcomes */}
          <div className="absolute left-[618.88px] right-[64.01px] top-[366px] h-[276px] rounded-[20px] bg-white border border-[#eaecf0]">
            <p className="absolute left-[30px] top-[40px] -translate-y-1/2 font-mono text-[11px] tracking-[2.75px] uppercase text-[#98a2b3]">
              Career Outcomes · tap a role
            </p>

            {OUTCOMES.map((outcome, i) => (
              <button
                key={outcome.role}
                type="button"
                className={`absolute left-[30px] right-[30px] rounded-[12px] text-left ${
                  outcome.active ? "bg-[#e8effc]" : ""
                } ${i === 1 ? "border-b border-[#f1f3f6]" : ""}`}
                style={{
                  top: [58, 125, 192][i],
                  height: i === 2 ? 54 : 67,
                }}
              >
                <span
                  className="absolute left-[14px] size-[34px] rounded-[10px] bg-[#e8effc] flex items-center justify-center font-manrope font-bold text-[15px] text-[#2563eb]"
                  style={{ top: i === 2 ? "calc(50% + 6px)" : "50%", transform: "translateY(-50%)" }}
                >
                  ✓
                </span>
                <span
                  className="absolute left-[64px] font-manrope font-bold text-[18px] text-black"
                  style={{ top: i === 2 ? "calc(50% + 6px)" : "50%", transform: "translateY(-50%)" }}
                >
                  {outcome.role}
                </span>
                <span
                  className="absolute right-[13px] font-mono font-bold text-[13px]"
                  style={{
                    top: i === 2 ? "calc(50% + 6px)" : "50%",
                    transform: "translateY(-50%)",
                    color: outcome.active ? "#2563eb" : "#98a2b3",
                  }}
                >
                  {outcome.salary}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
