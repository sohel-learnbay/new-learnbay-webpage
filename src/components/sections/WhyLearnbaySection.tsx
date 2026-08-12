import Image from "next/image";

/** Shared bento card shell. `span` controls how many grid columns it fills. */
function FeatureCard({
  span = false,
  icon,
  title,
  description,
  dark = false,
  hoverBlue = false,
  children,
}: {
  span?: boolean;
  icon: string;
  title: string;
  description: string;
  dark?: boolean;
  hoverBlue?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`lift flex min-w-0 flex-col items-start rounded-[20px] border-[0.5px] border-[rgba(15,23,42,0.06)] p-5 drop-shadow-[0_6px_14px_rgba(15,23,42,0.12)] hover:drop-shadow-[0_22px_40px_rgba(15,23,42,0.22)] sm:p-[24.8px] ${
        dark ? "bg-[#0047e0]" : "bg-white"
      } ${hoverBlue ? "b-hoverblue" : ""} ${span ? "md:col-span-2" : ""}`}
    >
      <Image src={icon} alt="" width={22} height={22} className="b-icon size-[22px]" />
      <h3
        className={`mt-3.5 text-[17px] font-semibold leading-[22.1px] tracking-[-0.425px] ${
          dark ? "text-white" : "text-[#111827]"
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-2 text-[13.5px] leading-[21.6px] tracking-[-0.0675px] ${
          dark ? "text-white" : "text-[#6b7280]"
        }`}
      >
        {description}
      </p>
      {children && <div className="mt-5 w-full">{children}</div>}
    </div>
  );
}

const LAB_BARS = [
  { label: "RAG", h: 20, color: "#6b9af7" },
  { label: "LLM", h: 33, color: "#6a5cf0" },
  { label: "SLM", h: 19, color: "#6b9af7" },
  { label: "AIOps", h: 40, color: "#18c2ce" },
  { label: "MLOps", h: 23, color: "#6b9af7" },
  { label: "LLMOps", h: 45, color: "#6a5cf0" },
  { label: "MLFlow", h: 35, color: "#54c8dd" },
  { label: "AI", h: 39, color: "#3b7af5" },
];

const MENTORS = [
  { initials: "SR", bg: "#eff6ff", color: "#3b82f6" },
  { initials: "KP", bg: "#f5f3ff", color: "#8b5cf6" },
  { initials: "AM", bg: "#f0fdf4", color: "#22c55e" },
  { initials: "JL", bg: "#fff7ed", color: "#f97316" },
  { initials: "+8", bg: "#f3f4f6", color: "#9ca3af" },
];

const PLACEMENT_ROLES = [
  { company: "Google", role: "ML Engineer", accent: "#3b82f6" },
  { company: "Amazon", role: "Data Scientist", accent: "#f97316" },
  { company: "Microsoft", role: "AI Researcher", accent: "#6366f1" },
  { company: "Stripe", role: "Analytics Lead", accent: "#7c3aed" },
];

/** Heights are % of the chart box so the grow-in animation scales with it. */
const PLACEMENT_BARS = [
  { label: "Capstone Projects", h: "10%", color: "#6ba3f8" },
  { label: "Domain Specialization", h: "26%", color: "#6a5cf0" },
  { label: "Resume Preparation", h: "47%", color: "#f5990b" },
  { label: "Mock Interviews", h: "66%", color: "#fdd41c" },
  { label: "Job Referrals", h: "81%", color: "#55d33b" },
];

const REACH_STATS = [
  { label: "Graduates", value: "12,000+", dot: "#3b82f6" },
  { label: "Placed", value: "94%", dot: "#22c55e" },
  { label: "Partners", value: "450+", dot: "#6366f1" },
];

/** Overlapping certificate stack. `z` is the resting order, bottom to top. */
const CERTIFICATES = [
  {
    src: "/figma/cert-iitpatna.png",
    alt: "IIT Patna certificate",
    width: 132,
    height: 93,
    left: "53%",
    top: "2%",
    w: "43.4%",
    z: "z-10",
  },
  {
    src: "/figma/cert-azure.png",
    alt: "Azure AI Fundamentals certificate",
    width: 148,
    height: 98,
    left: "1%",
    top: "20%",
    w: "49%",
    z: "z-20",
  },
  {
    src: "/figma/cert-dataanalytics.png",
    alt: "Data Analytics with Generative AI certificate",
    width: 131,
    height: 96,
    left: "32%",
    top: "33%",
    w: "43.2%",
    z: "z-30",
  },
];

const CERT_BADGES = [
  { src: "/figma/badge-ibm.svg", alt: "IBM" },
  {
    src: "/figma/badge-microsoft.png",
    alt: "Microsoft",
    crop: "h-[189.26%] left-[-72.36%] top-[-21.49%] w-[243.9%]",
  },
  {
    src: "/figma/badge-iitpatna-hub.png",
    alt: "IIT Patna Vishlesan i-Hub",
    tint: "#dfd2ff",
  },
  { src: "/figma/badge-mediakit.png", alt: "Accreditation partner" },
];

export default function WhyLearnbaySection() {
  return (
    <section className="section-y w-full bg-[#f8fafc]">
      <div className="shell">
        {/* Heading */}
        <div className="reveal mx-auto max-w-[1000px] text-center">
          <p className="text-eyebrow font-semibold uppercase tracking-[0.12em] text-[#9ca3af]">
            Why Learnbay
          </p>
          {/* Two lines from lg up, breaking after "Build," as drawn; below that
              the measure is too narrow to hold the second line, so it wraps
              naturally instead of leaving an orphan. */}
          <h2 className="mt-4 font-display text-[clamp(1.75rem,1.1rem+2.4vw,2.75rem)] font-extrabold leading-[1.15] tracking-[-0.04em] text-[#0f172a]">
            Everything You Need to Build,
            <br className="hidden lg:block" /> Deploy, and Lead with an AI-first approach.
          </h2>
        </div>

        {/* Bento grid — the frame insets this to 1090px inside the 1200 header band */}
        <div className="fx-stagger mx-auto mt-8 grid max-w-[1090px] gap-3.5 md:grid-cols-2 lg:mt-8 lg:grid-cols-3">
          {/* AI Labs Access */}
          <FeatureCard
            span
            icon="/figma/bento-icon-labs.svg"
            title="AI Labs Access"
            description="Utilize enterprise-grade GPU infrastructure for training, develop in cloud-based notebooks, experiment with cutting-edge AI models, and deploy AI applications ready for production."
          >
            <div className="flex h-24 items-end gap-[3px] rounded-xl border-[0.5px] border-[rgba(15,23,42,0.05)] bg-[#fafafa] px-3 pb-3">
              {LAB_BARS.map((bar, i) => (
                <div
                  key={bar.label}
                  className="gpu-bar flex min-w-0 flex-1 flex-col items-center gap-1"
                  style={{ "--d": `${i * 0.35}s` } as React.CSSProperties}
                >
                  <span className="truncate font-display text-[9px] font-medium uppercase leading-none tracking-[0.1em] text-[#9ca3af]">
                    {bar.label}
                  </span>
                  <i
                    className="block w-full rounded"
                    style={{ height: bar.h, backgroundColor: bar.color }}
                  />
                </div>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-0.5">
              <span className="text-[11px] leading-4 text-[#9ca3af]">Last 8 sessions</span>
              <span className="text-[11px] font-semibold leading-4 tracking-[-0.11px] text-[#3b82f6]">
                100+ GPU hrs available
              </span>
            </div>
          </FeatureCard>

          {/* 1:1 Career Coaching */}
          <FeatureCard
            icon="/figma/bento-icon-coaching.svg"
            title="1:1 Career Coaching"
            description="Professional mentorship provided by employees of Google, Amazon, and Microsoft. Obtain a resume review, salary negotiation advice, and a customized development plan."
          >
            <div className="flex items-center">
              {MENTORS.map((mentor, i) => (
                <span
                  key={mentor.initials}
                  className={`flex size-9 shrink-0 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold ${
                    i === 0 ? "" : "-ml-2.5"
                  }`}
                  style={{ backgroundColor: mentor.bg, color: mentor.color }}
                >
                  {mentor.initials}
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs leading-[18px] text-[#9ca3af]">
              12 mentors · ex-Google, Amazon, Microsoft
            </p>
          </FeatureCard>

          {/* IBM Certification */}
          <FeatureCard
            icon="/figma/bento-icon-cert.svg"
            title="IBM Certification"
            description="IBM's network and course completion with a prestigious certification valued by Fortune 500 companies."
          >
            {/* Each certificate keeps its own position; hovering one raises it
                above the others without moving it. */}
            <div className="cert-stack relative aspect-[303/163] w-full overflow-hidden">
              {CERTIFICATES.map((cert) => (
                <Image
                  key={cert.src}
                  src={cert.src}
                  alt={cert.alt}
                  width={cert.width}
                  height={cert.height}
                  sizes="(max-width: 768px) 90vw, 350px"
                  style={{ left: cert.left, top: cert.top, width: cert.w }}
                  className={`absolute shadow-[4px_4px_8px_rgba(0,0,0,0.25)] hover:z-40 hover:shadow-[8px_14px_28px_rgba(0,0,0,0.34)] ${cert.z}`}
                />
              ))}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {CERT_BADGES.map((badge) => (
                <div
                  key={badge.alt}
                  className="relative size-[38px] shrink-0 overflow-hidden rounded-[5px]"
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
              <div className="min-w-0 pl-1">
                <p className="text-xs font-semibold leading-[18px] tracking-[-0.12px] text-[#374151]">
                  Verified credential
                </p>
                <p className="text-[11px] leading-4 text-[#9ca3af]">Fortune 500 recognised</p>
              </div>
            </div>
          </FeatureCard>

          {/* Placement Support */}
          <FeatureCard
            span
            icon="/figma/bento-icon-placement.svg"
            title="Placement Support"
            description="From your resume build-up to interview preparation, we manage the entire process. Our dedicated placement team will continue their efforts until you are successfully employed."
          >
            <div className="grid gap-5 sm:grid-cols-[minmax(0,150px)_minmax(0,1fr)]">
              <div className="flex flex-col gap-1">
                {PLACEMENT_ROLES.map((item) => (
                  <div
                    key={item.company}
                    className="flex items-center gap-2.5 rounded-[10px] border-[0.5px] border-[rgba(15,23,42,0.04)] bg-[#fafafa] px-2.5 py-2"
                  >
                    <span
                      className="h-7 w-[3px] shrink-0 rounded-sm"
                      style={{ backgroundColor: item.accent }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-xs font-semibold leading-[18px] tracking-[-0.12px] text-[#111827]">
                        {item.company}
                      </span>
                      <span className="block truncate text-[11px] leading-4 text-[#9ca3af]">
                        {item.role}
                      </span>
                    </span>
                    <Image
                      src="/figma/arrow-right-gray.svg"
                      alt=""
                      width={9}
                      height={9}
                      className="size-2 max-w-none shrink-0"
                    />
                  </div>
                ))}
              </div>

              <div className="grow-chart flex h-[200px] items-stretch gap-1.5 sm:h-[240px] sm:gap-2">
                {PLACEMENT_BARS.map((bar) => (
                  <div
                    key={bar.label}
                    className="flex min-w-0 flex-1 flex-col justify-end gap-2"
                  >
                    <p className="text-[10px] font-bold leading-[13px] tracking-[-0.11px] text-[#6b7280] sm:text-[11px] sm:leading-4">
                      {bar.label}
                    </p>
                    <i
                      className="block w-full shrink-0 rounded"
                      style={{ "--h": bar.h, backgroundColor: bar.color } as React.CSSProperties}
                    />
                  </div>
                ))}
              </div>
            </div>
          </FeatureCard>

          {/* Real World Projects */}
          <FeatureCard
            hoverBlue
            icon="/figma/bento-icon-projects.svg"
            title="Real World Projects"
            description="Collaborate on real business issues with our partner companies. Your completed projects will attract the attention of potential employers."
          >
            <div className="flex flex-col gap-1.5">
              {[
                { name: "Churn Prediction", status: "Active", bg: "#f0fdf4", color: "#22c55e" },
                { name: "NLP Pipeline", status: "Review", bg: "#fffbeb", color: "#f59e0b" },
              ].map((project) => (
                <div
                  key={project.name}
                  className="b-panel flex items-center justify-between gap-2 rounded-[10px] border-[0.5px] border-[rgba(15,23,42,0.04)] bg-[#fafafa] px-3 py-2.5"
                >
                  <span className="text-xs font-semibold leading-[18px] tracking-[-0.12px] text-[#374151]">
                    {project.name}
                  </span>
                  <span
                    className="whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-semibold leading-4 tracking-[0.105px]"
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
            hoverBlue
            icon="/figma/bento-icon-interviews.svg"
            title="Mock Interviews"
            description="Participate in a live technical and behavioral interview with senior engineers and receive structured feedback after each round."
          >
            <div className="flex items-start gap-2">
              {[
                { label: "Interview Round", bg: "#f5f3ff", border: "rgba(124,58,237,0.13)", accent: "#7c3aed" },
                { label: "Coding Round", bg: "#ecfeff", border: "rgba(6,182,212,0.13)", accent: "#06b6d4" },
              ].map((block) => (
                <div
                  key={block.label}
                  className="b-panel flex min-w-0 flex-1 flex-col items-start rounded-xl px-3 py-2.5"
                  style={{ backgroundColor: block.bg, border: `0.5px solid ${block.border}` }}
                >
                  <span
                    className="h-[3px] w-5 shrink-0 rounded-sm"
                    style={{ backgroundColor: block.accent }}
                  />
                  <span className="mt-2 truncate text-xs font-bold leading-[15.6px] tracking-[-0.18px] text-[#111827]">
                    {block.label}
                  </span>
                </div>
              ))}
            </div>
          </FeatureCard>

          {/* Live Cohorts */}
          <FeatureCard
            hoverBlue
            icon="/figma/bento-icon-cohorts.svg"
            title="Live Cohorts"
            description="Participate in simultaneous lessons with your chosen peer group. Join us in the connected network for group activities and lessons on an ever-increasing basis."
          >
            <div className="b-panel flex flex-wrap items-center justify-between gap-3 rounded-xl border-[0.5px] border-[rgba(15,23,42,0.05)] bg-[#fafafa] px-3 py-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold leading-[18px] tracking-[-0.12px] text-[#111827]">
                  Upcoming Cohort
                </p>
                <p className="mt-0.5 text-[11px] leading-4 text-[#9ca3af]">Enrolling now</p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <div className="flex items-center">
                  <span className="relative block size-6 overflow-hidden rounded-full border-[1.5px] border-[#fafafa]">
                    <Image
                      src="/figma/cohort-avatar.png"
                      alt=""
                      width={24}
                      height={40}
                      className="absolute left-0 top-[1.4%] h-[165.16%] w-full max-w-none"
                    />
                  </span>
                  <span className="-ml-2 block size-6 rounded-full border-[1.5px] border-[#fafafa] bg-[#d5cdff]" />
                  <span className="-ml-2 block size-6 rounded-full border-[1.5px] border-[#fafafa] bg-[#bdffd1]" />
                  <span className="-ml-2 block size-6 rounded-full border-[1.5px] border-[#fafafa] bg-[#ffefb1]" />
                </div>
                <span className="whitespace-nowrap text-[11px] font-semibold leading-4 text-[#6b7280]">
                  28 members
                </span>
              </div>
            </div>
          </FeatureCard>

          {/* Global Recognized MSc Degree */}
          <FeatureCard
            span
            icon="/figma/bento-icon-degree.svg"
            title="Global Recognized MSc Degree"
            description="Pursue a fully online, internationally accredited Master's degree in Data Science or Artificial Intelligence at your convenience, while maintaining your employment."
          >
            <div className="rounded-xl border-[0.5px] border-[rgba(15,23,42,0.05)] bg-[#fafafa] p-3.5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase leading-4 tracking-[0.07em] text-[#9ca3af]">
                    Degree Programme
                  </p>
                  <p className="mt-1 text-[13px] font-bold leading-[16.9px] tracking-[-0.26px] text-[#111827]">
                    MSc in Data Science &amp; AI
                  </p>
                  <p className="mt-0.5 text-[11px] leading-4 text-[#9ca3af]">
                    Internationally accredited · 100% online
                  </p>
                </div>
                <span className="flex shrink-0 items-center gap-1.5 rounded-full border-[0.5px] border-[#bbf7d0] bg-[#f0fdf4] px-2.5 py-1.5">
                  <Image src="/figma/icon-check-green.svg" alt="" width={11} height={11} className="size-[11px] shrink-0" />
                  <span className="whitespace-nowrap text-[10.5px] font-bold leading-4 tracking-[0.105px] text-[#22c55e]">
                    Accredited
                  </span>
                </span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t-[0.5px] border-[rgba(15,23,42,0.05)] pt-2.5">
                <span className="flex items-center gap-1.5">
                  <Image src="/figma/icon-clock.svg" alt="" width={11} height={11} className="size-[11px] shrink-0" />
                  <span className="text-[11px] leading-4 text-[#9ca3af]">12–18 months</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Image src="/figma/icon-users.svg" alt="" width={11} height={11} className="size-[11px] shrink-0" />
                  <span className="text-[11px] leading-4 text-[#9ca3af]">Working professionals</span>
                </span>
                <span className="relative ml-auto block h-[17px] w-[78px] shrink-0 overflow-hidden">
                  <Image
                    src="/figma/logo-woolf-small.png"
                    alt="Woolf"
                    width={78}
                    height={41}
                    className="absolute left-0 top-[-72.6%] h-[241.02%] w-full max-w-none"
                  />
                </span>
              </div>
            </div>
          </FeatureCard>

          {/* Global reach */}
          <div className="lift flex min-w-0 flex-col rounded-[20px] border-[0.5px] border-[rgba(15,23,42,0.06)] bg-white p-5 drop-shadow-[0_6px_14px_rgba(15,23,42,0.12)] sm:p-[24.8px]">
            <p className="text-[11px] font-semibold uppercase leading-4 tracking-[0.1em] text-[#9ca3af]">
              Global reach
            </p>
            <p className="mt-3 font-serif text-[42px] italic leading-none tracking-[-0.05em] text-[#111827]">
              40+
            </p>
            <p className="mt-1 text-sm leading-5 tracking-[-0.14px] text-[#9ca3af]">
              countries represented
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              {REACH_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-center justify-between rounded-[10px] border-[0.5px] border-[rgba(15,23,42,0.04)] bg-[#fafafa] px-3 py-2"
                >
                  <span className="flex items-center gap-2">
                    <span className="size-1.5 rounded-sm" style={{ backgroundColor: stat.dot }} />
                    <span className="text-xs leading-[18px] text-[#6b7280]">{stat.label}</span>
                  </span>
                  <span className="text-[13px] font-bold leading-5 tracking-[-0.26px] text-[#111827]">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
