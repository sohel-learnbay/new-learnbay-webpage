import Image from "next/image";

/** Shared bento card shell — 20px radius, hairline border, 24.8px padding. */
function FeatureCard({
  className,
  style,
  icon,
  title,
  description,
  dark = false,
  children,
}: {
  className?: string;
  style?: React.CSSProperties;
  icon: string;
  title: string;
  description: string;
  dark?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`lift absolute rounded-[20px] border-[0.5px] border-[rgba(15,23,42,0.06)] drop-shadow-[0px_4px_6px_rgba(15,23,42,0.05)] hover:drop-shadow-[0px_18px_30px_rgba(15,23,42,0.12)] p-[24.8px] flex flex-col items-start ${
        dark ? "bg-[#0047e0]" : "bg-white"
      } ${className ?? ""}`}
      style={style}
    >
      <div className="h-[36px] pb-[14px] shrink-0">
        <Image src={icon} alt="" width={22} height={22} className="size-[22px]" />
      </div>
      <h3
        className={`h-[31px] pb-[8px] shrink-0 font-semibold text-[17px] leading-[22.1px] tracking-[-0.425px] whitespace-nowrap ${
          dark ? "text-white" : "text-[#111827]"
        }`}
      >
        {title}
      </h3>
      <p
        className={`shrink-0 text-[13.5px] leading-[21.6px] tracking-[-0.0675px] ${
          dark ? "text-white" : "text-[#6b7280]"
        }`}
      >
        {description}
      </p>
      <div className="flex-1 min-h-px w-full flex flex-col items-start justify-end">
        {children}
      </div>
    </div>
  );
}

const LAB_BARS = [
  { left: 12.8, top: 35.2, h: 20, w: 76.296, color: "#3b82f6", opacity: 0.75 },
  { left: 94.1, top: 27.2, h: 28, w: 76.304, color: "#6366f1", opacity: 0.95 },
  { left: 175.4, top: 38.2, h: 17, w: 76.296, color: "#3b82f6", opacity: 0.75 },
  { left: 256.7, top: 20.2, h: 35, w: 76.304, color: "#06b6d4", opacity: 0.95 },
  { left: 338, top: 31.2, h: 24, w: 76.296, color: "#3b82f6", opacity: 0.75 },
  { left: 419.3, top: 15.2, h: 40, w: 76.304, color: "#6366f1", opacity: 0.95 },
  { left: 500.6, top: 25.2, h: 30, w: 76.296, color: "#06b6d4", opacity: 0.75 },
  { left: 581.9, top: 19.2, h: 36, w: 76.304, color: "#3b82f6", opacity: 0.95 },
];

const LAB_LABELS = [
  { label: "Rag", left: 51, top: 18.8, upper: true },
  { label: "LLM", left: 132, top: 9.8, upper: true },
  { label: "SLM", left: 214, top: 22.8, upper: true },
  { label: "AIOps", left: 295, top: 3.8, upper: false },
  { label: "MLOps", left: 376, top: 14.8, upper: false },
  { label: "LLMOps", left: 457.5, top: -0.2, upper: false },
  { label: "MLFlow", left: 539, top: 7.8, upper: false },
  { label: "AI", left: 620.5, top: 2.8, upper: false },
];

const MENTORS = [
  { initials: "SR", bg: "#eff6ff", color: "#3b82f6", left: -0.23 },
  { initials: "KP", bg: "#f5f3ff", color: "#8b5cf6", left: 25.77 },
  { initials: "AM", bg: "#f0fdf4", color: "#22c55e", left: 51.77 },
  { initials: "JL", bg: "#fff7ed", color: "#f97316", left: 77.77 },
  { initials: "+8", bg: "#f3f4f6", color: "#9ca3af", left: 103.77 },
];

const PLACEMENT_ROLES = [
  { company: "Google", role: "ML Engineer", accent: "#3b82f6" },
  { company: "Amazon", role: "Data Scientist", accent: "#f97316" },
  { company: "Microsoft", role: "AI Researcher", accent: "#6366f1" },
  { company: "Stripe", role: "Analytics Lead", accent: "#7c3aed" },
];

const PLACEMENT_BARS = [
  { label: ["Capstone", "Projects"], h: 24, color: "#3b82f6", opacity: 0.75 },
  { label: ["Domain Specialization"], h: 48, color: "#6366f1", opacity: 0.95 },
  { label: ["Resume", "Preparation"], h: 96, color: "#f59e0b", opacity: 0.95 },
  { label: ["Mock", "Interviews"], h: 192, color: "#ffd700", opacity: 0.95 },
  { label: ["Job", "Referrals"], h: 215, color: "#5edf2d", opacity: 0.95 },
];

const REACH_STATS = [
  { label: "Graduates", value: "12,000+", dot: "#3b82f6" },
  { label: "Placed", value: "94%", dot: "#22c55e" },
  { label: "Partners", value: "450+", dot: "#6366f1" },
];

const CERT_BADGES = [
  { src: "/figma/badge-ibm.svg", alt: "IBM", plain: true },
  { src: "/figma/badge-microsoft.png", alt: "Microsoft", crop: "h-[189.26%] left-[-72.36%] top-[-21.49%] w-[243.9%]" },
  { src: "/figma/badge-iitpatna-hub.png", alt: "IIT Patna Vishlesan i-Hub", tint: "#dfd2ff" },
  { src: "/figma/badge-mediakit.png", alt: "Accreditation partner", cover: true },
];

export default function WhyLearnbaySection() {
  return (
    <section className="relative w-[1440px] h-[1703.09px] shrink-0 bg-[#f8fafc]">
      {/* Section heading */}
      <div className="reveal absolute left-[32px] top-[80px] w-[1376px] flex flex-col items-start">
        <div className="h-[16.5px] w-[1376px] flex flex-col items-center">
          <p className="font-semibold text-[11px] leading-[16.5px] tracking-[1.32px] uppercase text-[#9ca3af] text-center whitespace-nowrap">
            Why Learnbay
          </p>
        </div>
        <div className="h-[170px] w-[1376px] pt-[14px] flex flex-col items-center">
          {/* 520px box with nowrap lines that overflow evenly, as authored in Figma */}
          <h2 className="w-[520px] max-w-[520px] flex flex-col items-center font-display font-extrabold text-[52px] leading-[78px] tracking-[-2.08px] text-[#0f172a] text-center">
            <span className="whitespace-nowrap">
              Everything You Need to Build
            </span>
            <span className="whitespace-nowrap">
              Deploy, and Lead with an AI-first approach.
            </span>
          </h2>
        </div>
      </div>

      {/* Bento grid */}
      <div className="absolute left-[175px] top-[322.5px] w-[1090px] h-[1300.59px]">
        {/* AI Labs Access */}
        <FeatureCard
          className="left-0 top-0 w-[720.125px] h-[267px]"
          icon="/figma/bento-icon-labs.svg"
          title="AI Labs Access"
          description="Utilize enterprise-grade GPU infrastructure for training, develop in cloud-based notebooks, experiment with cutting-edge AI models, and deploy AI applications ready for production."
        >
          <div className="pt-[20px] w-[670.523px]">
            <div className="relative h-[64px] w-[671px] rounded-[12px] bg-[#fafafa] border-[0.5px] border-[rgba(15,23,42,0.05)]">
              {LAB_BARS.map((bar, i) => (
                <div
                  key={i}
                  className="absolute rounded-[4px]"
                  style={{
                    left: bar.left,
                    top: bar.top,
                    height: bar.h,
                    width: bar.w,
                    backgroundColor: bar.color,
                    opacity: bar.opacity,
                  }}
                />
              ))}
              {LAB_LABELS.map((l) => (
                <p
                  key={l.label}
                  className={`absolute -translate-x-1/2 font-display font-medium text-[10px] leading-[16.5px] tracking-[1.32px] text-[#9ca3af] text-center whitespace-nowrap ${
                    l.upper ? "uppercase" : ""
                  }`}
                  style={{ left: l.left, top: l.top }}
                >
                  {l.label}
                </p>
              ))}
            </div>
            <div className="h-[25px] pt-[8px] px-[2px] flex items-center justify-between">
              <span className="text-[11px] leading-[16.5px] text-[#9ca3af] whitespace-nowrap">
                Last 8 sessions
              </span>
              <span className="font-semibold text-[11px] leading-[16.5px] tracking-[-0.11px] text-[#3b82f6] whitespace-nowrap">
                100+ GPU hrs available
              </span>
            </div>
          </div>
        </FeatureCard>

        {/* 1:1 Career Coaching */}
        <FeatureCard
          className="left-[734.125px] top-0 w-[353.07px] h-[267px]"
          icon="/figma/bento-icon-coaching.svg"
          title="1:1 Career Coaching"
          description="Professional mentorship provided by employees of Google, Amazon, and Microsoft. Obtain a resume review, salary negotiation advice, and a customized development plan."
        >
          <div className="pt-[20px] w-[303.469px]">
            <div className="relative h-[36px] w-[303.469px]">
              {MENTORS.map((mentor) => (
                <div
                  key={mentor.initials}
                  className="absolute top-0 size-[36px] rounded-[18px] border-2 border-white flex items-center justify-center"
                  style={{ left: mentor.left, backgroundColor: mentor.bg }}
                >
                  <span
                    className="font-bold text-[11px] leading-[16.5px]"
                    style={{ color: mentor.color }}
                  >
                    {mentor.initials}
                  </span>
                </div>
              ))}
            </div>
            <p className="h-[26px] pt-[8px] text-[12px] leading-[18px] text-[#9ca3af] whitespace-nowrap">
              12 mentors · ex-Google, Amazon, Microsoft
            </p>
          </div>
        </FeatureCard>

        {/* IBM Certification */}
        <FeatureCard
          className="left-0 top-[281.4px] w-[353.063px] h-[399px]"
          icon="/figma/bento-icon-cert.svg"
          title="IBM Certification"
          description="IBM's network and course completion with a prestigious certification valued by Fortune 500 companies."
        >
          <div className="relative h-[163px] w-[303px] overflow-hidden shrink-0">
            <Image
              src="/figma/cert-iitpatna.png"
              alt="IIT Patna certificate"
              width={132}
              height={93}
              className="absolute left-[160.2px] top-[3.39px] h-[93px] w-[131.535px] object-cover shadow-[4px_4px_8px_0px_rgba(0,0,0,0.25)]"
            />
            <Image
              src="/figma/cert-azure.png"
              alt="Azure AI Fundamentals certificate"
              width={148}
              height={98}
              className="absolute left-[3.2px] top-[32.39px] h-[98.172px] w-[148.374px] object-cover shadow-[4px_4px_8px_0px_rgba(0,0,0,0.25)]"
            />
            <Image
              src="/figma/cert-dataanalytics.png"
              alt="Data Analytics with Generative AI certificate"
              width={131}
              height={96}
              className="absolute left-[97.2px] top-[53.39px] h-[96px] w-[131px] object-cover shadow-[4px_4px_10px_0px_rgba(0,0,0,0.25)]"
            />
          </div>
          <div className="h-[73px] pt-[20px] flex items-center gap-[8px] w-[303.461px]">
            {CERT_BADGES.map((badge) => (
              <div
                key={badge.alt}
                className="relative size-[38px] shrink-0 rounded-[5px] overflow-hidden"
                style={badge.tint ? { backgroundColor: badge.tint } : undefined}
              >
                <Image
                  src={badge.src}
                  alt={badge.alt}
                  width={38}
                  height={38}
                  className={
                    badge.crop
                      ? `absolute max-w-none ${badge.crop}`
                      : "absolute inset-0 size-full object-cover"
                  }
                />
              </div>
            ))}
            <div className="h-[53px] w-[119px] pl-[4px] shrink-0">
              <p className="font-semibold text-[12px] leading-[18px] tracking-[-0.12px] text-[#374151] whitespace-nowrap">
                Verified credential
              </p>
              <p className="pt-[2px] text-[11px] leading-[16.5px] text-[#9ca3af]">
                Fortune 500 recognised
              </p>
            </div>
          </div>
        </FeatureCard>

        {/* Placement Support */}
        <FeatureCard
          className="left-[367.05px] top-[281.4px] w-[720.133px] h-[399px]"
          icon="/figma/bento-icon-placement.svg"
          title="Placement Support"
          description="From your resume build-up to interview preparation, we manage the entire process. Our dedicated placement team will continue their efforts until you are successfully employed."
        >
          <div className="relative h-[240px] w-[670.531px] overflow-hidden">
            <div className="absolute left-[0.15px] top-[-36.4px] h-[276px] flex items-end gap-[103px]">
              <div className="flex flex-col gap-[4px] items-start w-[133.625px] shrink-0">
                {PLACEMENT_ROLES.map((item) => (
                  <div
                    key={item.company}
                    className="relative h-[52px] w-[134px] rounded-[10px] bg-[#fafafa] border-[0.5px] border-[rgba(15,23,42,0.04)] flex items-center gap-[10px] px-[10.8px] py-[8.8px]"
                  >
                    <span
                      className="h-[28px] w-[3px] rounded-[3px] shrink-0"
                      style={{ backgroundColor: item.accent }}
                    />
                    <span className="flex-1 min-w-px">
                      <span className="block font-semibold text-[12px] leading-[18px] tracking-[-0.12px] text-[#111827] whitespace-nowrap">
                        {item.company}
                      </span>
                      <span className="block text-[11px] leading-[16.5px] text-[#9ca3af] whitespace-nowrap">
                        {item.role}
                      </span>
                    </span>
                    <Image
                      src="/figma/arrow-right-gray.svg"
                      alt=""
                      width={9}
                      height={9}
                      className="size-[8.667px] shrink-0 max-w-none"
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-end gap-[5px] h-[276px] shrink-0">
                {PLACEMENT_BARS.map((bar) => (
                  <div
                    key={bar.label.join(" ")}
                    className="flex flex-col gap-[8px] items-start w-[76px] shrink-0"
                  >
                    <p className="w-full font-bold text-[11px] leading-[16.5px] tracking-[-0.11px] text-[#6b7280]">
                      {bar.label.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                    <div
                      className="w-full rounded-[4px]"
                      style={{
                        height: bar.h,
                        backgroundColor: bar.color,
                        opacity: bar.opacity,
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FeatureCard>

        {/* Real World Projects */}
        <FeatureCard
          dark
          className="left-0 top-[694.7px] w-[353.063px] h-[289px]"
          icon="/figma/bento-icon-projects.svg"
          title="Real World Projects"
          description="Collaborate on real business issues with our partner companies. Your completed projects will attract the attention of potential employers."
        >
          <div className="pt-[20px] w-[303.461px] flex flex-col gap-[6px]">
            {[
              { name: "Churn Prediction", status: "Active", bg: "#f0fdf4", color: "#22c55e" },
              { name: "NLP Pipeline", status: "Review", bg: "#fffbeb", color: "#f59e0b" },
            ].map((project) => (
              <div
                key={project.name}
                className="h-[41.344px] rounded-[10px] bg-[#fafafa] border-[0.5px] border-[rgba(15,23,42,0.04)] flex items-center justify-between px-[12.8px] py-[9.8px]"
              >
                <span className="font-semibold text-[12px] leading-[18px] tracking-[-0.12px] text-[#374151] whitespace-nowrap">
                  {project.name}
                </span>
                <span
                  className="rounded-[999px] px-[8px] py-[3px] font-semibold text-[10.5px] leading-[15.75px] tracking-[0.105px] whitespace-nowrap"
                  style={{ backgroundColor: project.bg, color: project.color }}
                >
                  {project.status}
                </span>
              </div>
            ))}
          </div>
        </FeatureCard>

        {/* Mock Interviews */}
        <FeatureCard
          className="left-[367.05px] top-[694.7px] w-[353.063px] h-[289px]"
          icon="/figma/bento-icon-interviews.svg"
          title="Mock Interviews"
          description="Participate in a live technical and behavioral interview with senior engineers and receive structured feedback after each round."
        >
          <div className="pt-[20px] w-[303px] flex items-start gap-[8px]">
            {[
              { label: "Interview Round", bg: "#f5f3ff", border: "rgba(124,58,237,0.13)", accent: "#7c3aed" },
              { label: "Coding Round", bg: "#ecfeff", border: "rgba(6,182,212,0.13)", accent: "#06b6d4" },
            ].map((block) => (
              <div
                key={block.label}
                className="flex-1 min-w-px h-[47px] rounded-[12px] px-[12.8px] py-[10.8px] flex flex-col items-start"
                style={{
                  backgroundColor: block.bg,
                  border: `0.5px solid ${block.border}`,
                }}
              >
                <span
                  className="h-[3px] w-[20px] rounded-[2px] shrink-0"
                  style={{ backgroundColor: block.accent }}
                />
                <span className="pt-[8px] font-bold text-[12px] leading-[15.6px] tracking-[-0.18px] text-[#111827] whitespace-nowrap">
                  {block.label}
                </span>
              </div>
            ))}
          </div>
        </FeatureCard>

        {/* Live Cohorts */}
        <FeatureCard
          className="left-[734.125px] top-[694.7px] w-[353.07px] h-[289px]"
          icon="/figma/bento-icon-cohorts.svg"
          title="Live Cohorts"
          description="Participate in simultaneous lessons with your chosen peer group. Join us in the connected network for group activities and lessons on an ever-increasing basis."
        >
          <div className="pt-[20px] w-[303.469px]">
            <div className="h-[58.594px] rounded-[12px] bg-[#fafafa] border-[0.5px] border-[rgba(15,23,42,0.05)] flex items-center justify-between px-[12.8px] py-[10.8px]">
              <div className="w-[98px] shrink-0">
                <p className="font-semibold text-[12px] leading-[18px] tracking-[-0.12px] text-[#111827] whitespace-nowrap">
                  Upcoming Cohort
                </p>
                <p className="pt-[2px] text-[11px] leading-[16.5px] text-[#9ca3af] whitespace-nowrap">
                  Enrolling now
                </p>
              </div>
              <div className="flex items-center gap-[6px] shrink-0">
                <div className="relative h-[24px] w-[75px]">
                  <div className="absolute left-0 top-0 size-[24px] rounded-[12px] border-[1.5px] border-[#fafafa] overflow-hidden">
                    <Image
                      src="/figma/cohort-avatar.png"
                      alt=""
                      width={24}
                      height={40}
                      className="absolute left-[-0.1%] top-[1.4%] h-[165.16%] w-full max-w-none"
                    />
                  </div>
                  <div className="absolute left-[17px] top-0 size-[24px] rounded-[12px] border-[1.5px] border-[#fafafa] bg-[#d5cdff]" />
                  <div className="absolute left-[34px] top-0 size-[24px] rounded-[12px] border-[1.5px] border-[#fafafa] bg-[#bdffd1]" />
                  <div className="absolute left-[51px] top-0 size-[24px] rounded-[12px] border-[1.5px] border-[#fafafa] bg-[#ffefb1]" />
                </div>
                <span className="font-semibold text-[11px] leading-[16.5px] text-[#6b7280] whitespace-nowrap">
                  28 members
                </span>
              </div>
            </div>
          </div>
        </FeatureCard>

        {/* Global Recognized MSc Degree */}
        <FeatureCard
          className="left-0 top-[997.9px] w-[720.125px] h-[303px]"
          icon="/figma/bento-icon-degree.svg"
          title="Global Recognized MSc Degree"
          description="Pursue a fully online, internationally accredited Master's degree in Data Science or Artificial Intelligence at your convenience, while maintaining your employment."
        >
          <div className="pt-[20px] w-[670.523px]">
            <div className="relative h-[124.094px] rounded-[12px] bg-[#fafafa] border-[0.5px] border-[rgba(15,23,42,0.05)] pt-[14.8px] pb-[12.8px] px-[14.8px]">
              <div className="flex items-start gap-[12px] h-[57.5px]">
                <div className="flex-1 min-w-px">
                  <p className="font-medium text-[11px] leading-[16.5px] tracking-[0.77px] uppercase text-[#9ca3af] whitespace-nowrap">
                    Degree Programme
                  </p>
                  <p className="pt-[4px] font-bold text-[13px] leading-[16.9px] tracking-[-0.26px] text-[#111827] whitespace-nowrap">
                    MSc in Data Science &amp; AI
                  </p>
                  <p className="pt-[3px] text-[11px] leading-[16.5px] text-[#9ca3af] whitespace-nowrap">
                    Internationally accredited · 100% online
                  </p>
                </div>
                <span className="h-[27.344px] rounded-[999px] bg-[#f0fdf4] border-[0.5px] border-[#bbf7d0] px-[10.8px] py-[5.8px] flex items-center gap-[5px] shrink-0">
                  <Image
                    src="/figma/icon-check-green.svg"
                    alt=""
                    width={11}
                    height={11}
                    className="size-[11px] shrink-0"
                  />
                  <span className="font-bold text-[10.5px] leading-[15.75px] tracking-[0.105px] text-[#22c55e] whitespace-nowrap">
                    Accredited
                  </span>
                </span>
              </div>
              <div className="mt-[12px] pt-[10.8px] border-t-[0.5px] border-[rgba(15,23,42,0.05)] flex items-center gap-[16px]">
                <span className="flex items-center gap-[5px]">
                  <Image
                    src="/figma/icon-clock.svg"
                    alt=""
                    width={11}
                    height={11}
                    className="size-[11px] shrink-0"
                  />
                  <span className="text-[11px] leading-[16.5px] text-[#9ca3af] whitespace-nowrap">
                    12–18 months
                  </span>
                </span>
                <span className="flex items-center gap-[5px]">
                  <Image
                    src="/figma/icon-users.svg"
                    alt=""
                    width={11}
                    height={11}
                    className="size-[11px] shrink-0"
                  />
                  <span className="text-[11px] leading-[16.5px] text-[#9ca3af] whitespace-nowrap">
                    Working professionals
                  </span>
                </span>
              </div>
              <div className="absolute left-[578.2px] top-[98.14px] h-[17px] w-[78px] overflow-hidden">
                <Image
                  src="/figma/logo-woolf-small.png"
                  alt="Woolf"
                  width={78}
                  height={41}
                  className="absolute left-0 top-[-72.6%] h-[241.02%] w-full max-w-none"
                />
              </div>
            </div>
          </div>
        </FeatureCard>

        {/* Global reach */}
        <div className="absolute left-[734.125px] top-[997.9px] w-[353.07px] h-[302.695px] rounded-[20px] bg-white border-[0.5px] border-[rgba(15,23,42,0.06)] drop-shadow-[0px_4px_6px_rgba(15,23,42,0.05)]">
          <div className="absolute left-[24.8px] top-[24.8px] w-[303.477px]">
            <p className="font-semibold text-[11px] leading-[16.5px] tracking-[1.1px] uppercase text-[#9ca3af] whitespace-nowrap">
              Global reach
            </p>
            <p className="pt-[12px] font-serif italic text-[42px] leading-[42px] tracking-[-2.1px] text-[#111827] whitespace-nowrap">
              40+
            </p>
            <p className="pt-[4px] text-[14px] leading-[21px] tracking-[-0.14px] text-[#9ca3af] whitespace-nowrap">
              countries represented
            </p>
          </div>
          <div className="absolute left-[24.8px] top-[126.6px] w-[303.469px] pt-[20px] flex flex-col gap-[10px]">
            {REACH_STATS.map((stat) => (
              <div
                key={stat.label}
                className="h-[37.094px] rounded-[10px] bg-[#fafafa] border-[0.5px] border-[rgba(15,23,42,0.04)] flex items-center justify-between px-[12.8px] py-[8.8px]"
              >
                <span className="flex items-center gap-[8px]">
                  <span
                    className="size-[6px] rounded-[3px]"
                    style={{ backgroundColor: stat.dot }}
                  />
                  <span className="text-[12px] leading-[18px] text-[#6b7280] whitespace-nowrap">
                    {stat.label}
                  </span>
                </span>
                <span className="font-bold text-[13px] leading-[19.5px] tracking-[-0.26px] text-[#111827] whitespace-nowrap">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
