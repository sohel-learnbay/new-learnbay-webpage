import Image from "next/image";

/** Inner crop geometry captured from each Figma image fill (145:2273–2277). */
const PARTNER_LOGOS = [
  {
    src: "/figma/logo-nasscom.png",
    alt: "nasscom",
    left: 22,
    width: 178,
    inner: "inset-0 size-full object-cover",
  },
  {
    src: "/figma/logo-ibm.png",
    alt: "IBM",
    left: 250,
    width: 80,
    inner: "inset-0 size-full object-cover",
  },
  {
    src: "/figma/logo-woolf.png",
    alt: "Woolf",
    left: 380,
    width: 138,
    inner: "h-[241.02%] left-0 top-[-72.6%] w-full",
  },
  {
    src: "/figma/logo-microsoft.png",
    alt: "Microsoft",
    left: 568,
    width: 122,
    inner: "h-[479.45%] left-[-9.09%] top-[-190.41%] w-[117.85%]",
  },
  {
    src: "/figma/logo-iitpatna.png",
    alt: "IIT Patna",
    left: 740,
    width: 104,
    inner: "inset-0 size-full object-cover",
  },
];

const GLASS_CHIPS = [
  { label: "GenAI", color: "#2563eb", left: 638, top: 120.19, width: 75, delay: 0 },
  { label: "Agentic AI", color: "#7c3aed", left: 1288.8, top: 116.7, width: 108, delay: 1.2 },
  { label: "LLMOps", color: "#06b6d4", left: 733.8, top: 985.19, width: 82, delay: 2.4 },
];

const SKILL_BARS = [
  { label: "Prompt Eng.", pct: "92%", width: 189.516, color: "#2563eb" },
  { label: "LLMOps", pct: "78%", width: 160.68, color: "#7c3aed" },
  { label: "Agents", pct: "65%", width: 133.898, color: "#06b6d4" },
];

const MENTOR_AVATARS = [
  { initial: "A", color: "#3b82f6" },
  { initial: "B", color: "#8b5cf6" },
  { initial: "R", color: "#10b981" },
  { initial: "+8", color: "#f59e0b" },
];

const HIRING_PARTNERS = [
  "Google",
  "Microsoft",
  "Amazon",
  "IBM",
  "Adobe",
  "Salesforce",
  "450+",
];

/** Soft ambient gradient blob — reproduces Figma's blurred radial fills. */
function Blob({
  className,
  color,
}: {
  className: string;
  color: string;
}) {
  return (
    <div
      className={`absolute rounded-full pointer-events-none ${className}`}
      style={{
        background: `radial-gradient(closest-side, ${color} 0%, transparent 100%)`,
      }}
    />
  );
}

function GlassChip({
  label,
  color,
  left,
  top,
  width,
  delay,
}: (typeof GLASS_CHIPS)[number]) {
  return (
    <div
      className="animate-float absolute h-[33px] rounded-[999px] bg-white/82 shadow-[0px_4px_20px_0px_rgba(15,23,42,0.07)] flex items-center gap-[6px] pl-[15px] backdrop-blur-sm"
      style={{
        left,
        top,
        width,
        border: `1px solid ${color}30`,
        animationDelay: `${delay}s`,
      }}
    >
      <span
        className="size-[6px] rounded-[3px] shrink-0"
        style={{ backgroundColor: color }}
      />
      <span
        className="font-mono font-bold text-[11px] leading-[16.5px] whitespace-nowrap"
        style={{ color }}
      >
        {label}
      </span>
    </div>
  );
}

function HeroDashboard() {
  return (
    <div className="lift absolute left-[832px] top-[217.19px] w-[552px] h-[758px] rounded-[28px] bg-white border border-[#e8edf5] p-px overflow-hidden shadow-[0px_40px_100px_0px_rgba(15,23,42,0.12),0px_8px_30px_0px_rgba(15,23,42,0.06)] hover:shadow-[0px_52px_120px_0px_rgba(15,23,42,0.18),0px_8px_30px_0px_rgba(15,23,42,0.06)] flex flex-col items-start">
      {/* Browser chrome */}
      <div className="w-[550px] bg-[#0f172a] px-[20px] py-[14px] flex items-center gap-[8px] shrink-0">
        <span className="size-[10px] rounded-[5px] bg-[#ff5f57] shrink-0" />
        <span className="size-[10px] rounded-[5px] bg-[#febc2e] shrink-0" />
        <span className="size-[10px] rounded-[5px] bg-[#28c840] shrink-0" />
        <div className="flex-1 min-w-px pl-[8px] flex items-start">
          <div className="w-[448px] rounded-[8px] bg-white/[0.08] px-[12px] py-[5px]">
            <p className="font-mono text-[11px] leading-[16.5px] text-white/50 whitespace-nowrap">
              dashboard.learnbay.co — AI Career Profile
            </p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="relative h-[615.5px] w-full shrink-0">
        {/* Salary growth projection */}
        <div
          className="absolute left-[24px] top-[24px] w-[502px] h-[161.5px] rounded-[20px] p-[20px] overflow-hidden flex flex-col items-start"
          style={{
            backgroundImage:
              "linear-gradient(162.17deg, rgb(15, 23, 42) 0%, rgb(30, 41, 59) 100%)",
          }}
        >
          <div
            className="absolute left-[402px] top-[-20px] size-[120px] rounded-[60px] bg-[rgba(37,99,235,0.3)] blur-[30px]"
            aria-hidden
          />
          <p className="relative font-mono text-[10px] leading-[15px] tracking-[1.2px] uppercase text-white/50 whitespace-nowrap">
            Salary Growth Projection
          </p>

          <div className="relative mt-[12px] w-[462px] flex items-center gap-[20px]">
            <div className="shrink-0 w-[58.32px]">
              <p className="font-mono text-[11px] leading-[16.5px] text-white/50 whitespace-nowrap">
                Current
              </p>
              <p className="font-display font-extrabold text-[26px] leading-[39px] text-white whitespace-nowrap">
                ₹12L
              </p>
            </div>
            <div className="relative flex-1 min-w-px h-[2px] rounded-[2px] bg-white/15">
              <div className="absolute left-[-0.22px] top-[-0.5px] h-[3px] w-[212px] rounded-[2px] bg-gradient-to-r from-[#2563eb] to-[#06b6d4]" />
              <Image
                src="/figma/spark-node.svg"
                alt=""
                width={16}
                height={16}
                className="absolute left-[274.09px] top-[-7px] size-[16px] max-w-none"
              />
            </div>
            <div className="shrink-0 w-[81.594px]">
              <p className="font-mono text-[11px] leading-[16.5px] text-white/50 whitespace-nowrap">
                Potential
              </p>
              <p className="font-display font-extrabold text-[26px] leading-[39px] text-[#06b6d4] whitespace-nowrap">
                ₹35L+
              </p>
            </div>
          </div>

          <div className="relative mt-[14px] w-[462px] flex items-start gap-[8px]">
            {["GenAI", "LLMOps", "Agentic AI"].map((chip) => (
              <span
                key={chip}
                className="rounded-[6px] border border-[rgba(6,182,212,0.25)] bg-[rgba(6,182,212,0.15)] px-[11px] py-[5px] font-mono font-bold text-[10px] leading-[15px] text-[#06b6d4] whitespace-nowrap"
              >
                {chip}
              </span>
            ))}
          </div>
        </div>

        {/* AI skill progress */}
        <div className="absolute left-[24px] top-[199.5px] w-[244px] h-[176.5px] rounded-[20px] bg-[#f8fafc] border border-[#e8edf5] p-[19px]">
          <p className="font-mono text-[10px] leading-[15px] tracking-[1px] uppercase text-[#64748b] whitespace-nowrap">
            AI Skill Progress
          </p>
          {SKILL_BARS.map((bar, i) => (
            <div key={bar.label} className={i === 0 ? "mt-[14px]" : "mt-[10px]"}>
              <div className="flex items-start justify-between h-[16.5px]">
                <span className="text-[11px] font-medium leading-[16.5px] text-[#0f172a] whitespace-nowrap">
                  {bar.label}
                </span>
                <span className="font-mono text-[10px] leading-[15px] text-[#64748b] whitespace-nowrap">
                  {bar.pct}
                </span>
              </div>
              <div className="mt-[4px] h-[6px] w-full rounded-[999px] bg-[#e8edf5]">
                <div
                  className="h-[6px] rounded-[999px]"
                  style={{ width: bar.width, backgroundColor: bar.color }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Live mentor session */}
        <div className="absolute left-[282px] top-[199.5px] w-[244px] h-[176.5px] rounded-[20px] bg-[#f8fafc] border border-[#e8edf5] p-[19px]">
          <div className="flex items-center gap-[8px]">
            <span className="animate-pulse-ring size-[8px] rounded-[4px] bg-[#10b981]" />
            <span className="font-mono font-bold text-[10px] leading-[15px] tracking-[1px] uppercase text-[#10b981] whitespace-nowrap">
              Live Now
            </span>
          </div>
          <p className="mt-[14px] font-display font-bold text-[14px] leading-[21px] text-[#0f172a] whitespace-nowrap">
            Mentor Session
          </p>
          <p className="mt-[4px] text-[12px] leading-[18px] text-[#64748b] whitespace-nowrap">
            Agentic AI — RAG Pipelines
          </p>
          <div className="mt-[14px] flex items-start">
            {MENTOR_AVATARS.map((avatar, i) => (
              <span
                key={avatar.initial}
                className={`size-[26px] rounded-[13px] border-2 border-white flex items-center justify-center font-mono font-bold text-[10px] leading-[15px] text-white shrink-0 ${
                  i === 0 ? "" : "ml-[-8px]"
                }`}
                style={{ backgroundColor: avatar.color }}
              >
                {avatar.initial}
              </span>
            ))}
          </div>
        </div>

        {/* IBM SkillsBuild certificate */}
        <div className="absolute left-[24px] top-[390px] rounded-[20px] bg-white border-2 border-[#e8edf5] p-[20px] flex items-center gap-[16px]">
          <Image
            src="/figma/ibm-skillsbuild.svg"
            alt="IBM SkillsBuild"
            width={48}
            height={48}
            className="size-[48px] shrink-0"
          />
          <div className="w-[364px] shrink-0">
            <p className="font-display font-bold text-[13px] leading-[19.5px] text-[#0f172a] whitespace-nowrap">
              IBM SkillsBuild Certificate
            </p>
            <p className="mt-[2px] text-[11px] leading-[16.5px] text-[#64748b] whitespace-nowrap">
              Applied AI Professional · Issued upon graduation
            </p>
          </div>
          <Image
            src="/figma/icon-award.svg"
            alt=""
            width={18}
            height={18}
            className="size-[18px] shrink-0"
          />
        </div>

        {/* Latest placement */}
        <div
          className="absolute left-[24px] top-[492px] w-[502px] h-[99.5px] rounded-[20px] border border-[rgba(37,99,235,0.15)] p-[19px]"
          style={{
            backgroundImage:
              "linear-gradient(168.79deg, rgba(37, 99, 235, 0.05) 0%, rgba(124, 58, 237, 0.05) 100%)",
          }}
        >
          <div className="flex items-center justify-between">
            <div className="w-[232.828px] shrink-0">
              <p className="font-mono text-[10px] leading-[15px] tracking-[1px] uppercase text-[#2563eb] whitespace-nowrap">
                Latest Placement
              </p>
              <p className="mt-[4px] font-display font-bold text-[15px] leading-[22.5px] text-[#0f172a] whitespace-nowrap">
                Offer Letter Received
              </p>
              <p className="mt-[2px] text-[12px] leading-[18px] text-[#64748b] whitespace-nowrap">
                Priya K. → Senior ML Engineer, Razorpay
              </p>
            </div>
            <span className="rounded-[999px] bg-[#10b981] px-[14px] py-[6px] font-mono font-bold text-[11px] leading-[16.5px] text-white whitespace-nowrap">
              ₹28L CTC
            </span>
          </div>
        </div>
      </div>

      {/* Hiring partners */}
      <div className="w-full border-t border-[#e8edf5] px-[24px] pt-[17px] pb-[24px] shrink-0">
        <p className="font-mono text-[10px] leading-[15px] tracking-[1px] uppercase text-[#64748b] whitespace-nowrap">
          Hiring Partners
        </p>
        <div className="mt-[12px] h-[18px] flex items-start gap-[12px]">
          {HIRING_PARTNERS.map((name) => (
            <span
              key={name}
              className="font-display font-bold text-[12px] leading-[18px] text-[#1e293b] opacity-60 whitespace-nowrap"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative w-[1440px] h-[1108px] shrink-0">
      <div className="absolute left-0 top-0 w-[1440px] h-[1101px] bg-[#f8fafc] overflow-hidden">
        {/* Ambient gradient blobs */}
        <Blob
          className="left-[620px] top-[-179.81px] size-[900px] blur-[50px]"
          color="rgba(37, 99, 235, 0.09)"
        />
        <Blob
          className="left-[-160px] top-[520.81px] size-[700px] blur-[70px]"
          color="rgba(124, 58, 237, 0.07)"
        />
        <Blob
          className="left-[648px] top-[462.45px] size-[460px] blur-[60px]"
          color="rgba(6, 182, 212, 0.05)"
        />
        <Blob
          className="left-[816.5px] top-[506.84px] size-[480px] blur-[48px]"
          color="rgba(37, 99, 235, 0.1)"
        />

        {/* Copy */}
        <div className="absolute left-[108px] top-[152px] w-[609px] pb-[20px] flex flex-col items-start">
          <div className="h-[53px] w-full relative">
            <p className="absolute left-[0.08px] top-[8.06px] font-mono font-bold text-[11.5px] leading-[17.25px] tracking-[2.07px] uppercase text-[#ff8a3d] whitespace-nowrap">
              AI Is Now a Core Workplace Skill
            </p>
          </div>

          <h1 className="w-full font-display font-extrabold text-[70px] leading-[70.56px] tracking-[-2.736px] text-[#0f172a]">
            Become{" "}
            <span
              className="text-[72px] bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(167.64deg, rgb(37, 99, 235) 0%, rgb(79, 70, 229) 50%, rgb(124, 58, 237) 100%)",
              }}
            >
              AI-Ready
            </span>
            <br />
            with industry-led, domain-specific training.
          </h1>

          <p className="mt-[26px] w-[608px] text-[18px] leading-[29.7px] text-[#64748b]">
            Achieve{" "}
            <span className="font-semibold text-[#0f172a]">AI readiness</span>{" "}
            with{" "}
            <span className="font-semibold text-[#0f172a]">
              Learnbay&apos;s AI-first
            </span>{" "}
            online courses designed for working professionals. Gain{" "}
            <span className="font-semibold text-[#0f172a]">domain-specific</span>{" "}
            expertise through industry-led training, live mentorship, hands-on
            projects, and real-world AI applications to build, deploy, and lead
            with AI.
          </p>
        </div>

        {/* Trust pill + CTAs */}
        <div className="absolute left-[108px] top-[652px] w-[609px] flex flex-col items-start">
          <div className="h-[78px] w-full relative">
            <div className="absolute left-0 top-0 h-[46px] w-[394px] rounded-[14px] bg-white/90 border border-[#e8edf5] shadow-[0px_4px_20px_0px_rgba(15,23,42,0.07)]">
              <span className="absolute left-[18.86px] top-[13px] font-bold text-[13.5px] leading-[20.25px] text-[#2563eb]">
                ▸
              </span>
              <p className="absolute left-[36px] top-[13px] font-bold text-[13.5px] leading-[20.25px] text-[#64748b] whitespace-nowrap">
                India&apos;s Leading{" "}
                <span className="text-[#2861eb]">
                  Project-Based AI Upskilling Platform
                </span>
              </p>
            </div>
          </div>

          <div className="h-[56px] w-full flex items-center gap-[12px]">
            <a
              href="#"
              className="sheen group h-[56px] px-[32px] rounded-[999px] flex items-center gap-[9px] drop-shadow-[0px_8px_14px_rgba(37,99,235,0.32)] transition-all duration-300 hover:-translate-y-1 hover:drop-shadow-[0px_14px_22px_rgba(37,99,235,0.42)]"
              style={{
                backgroundImage:
                  "linear-gradient(177.82deg, rgb(37, 99, 235) 6.57%, rgb(79, 70, 229) 93.43%)",
              }}
            >
              <span className="font-display font-bold text-[15px] leading-[22.5px] text-white whitespace-nowrap">
                Get a Free Expert Callback
              </span>
              <span className="size-[21px] rounded-[10.5px] bg-white/20 flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-1">
                <Image
                  src="/figma/arrow-right-white.svg"
                  alt=""
                  width={9}
                  height={9}
                  className="size-[8.667px] max-w-none"
                />
              </span>
            </a>

            <a
              href="#"
              className="group h-[56px] w-[200px] rounded-[999px] bg-white border-[1.5px] border-[#e8edf5] drop-shadow-[0px_2px_5px_rgba(15,23,42,0.05)] flex items-center justify-center gap-[8px] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563eb]"
            >
              <span className="font-display font-semibold text-[15px] leading-[22.5px] text-[#0f172a] whitespace-nowrap">
                Find My Program
              </span>
              <Image
                src="/figma/arrow-right-dark.svg"
                alt=""
                width={9}
                height={9}
                className="size-[8.667px] max-w-none shrink-0"
              />
            </a>
          </div>
        </div>

        <HeroDashboard />

        {/* Accreditation logos */}
        {PARTNER_LOGOS.map((logo) => (
          <span
            key={logo.alt}
            className="group/logo absolute top-[855px] block h-[30px] overflow-hidden"
            style={{ left: logo.left, width: logo.width }}
          >
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={30}
              className={`absolute max-w-none pointer-events-none grayscale opacity-70 transition duration-300 group-hover/logo:grayscale-0 group-hover/logo:opacity-100 ${logo.inner}`}
            />
          </span>
        ))}

        {GLASS_CHIPS.map((chip) => (
          <GlassChip key={chip.label} {...chip} />
        ))}
      </div>
    </section>
  );
}
