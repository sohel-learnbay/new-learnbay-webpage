import Image from "next/image";

const PANEL_AVATARS = [
  { initials: "RS", color: "#2563eb" },
  { initials: "AP", color: "#7c3aed" },
  { initials: "VK", color: "#f97316" },
  { initials: "SM", color: "#10b981" },
  { initials: "+9", color: "#0f172a" },
];

const OPEN_ROLES = [
  {
    role: "Data Scientist · Amazon",
    meta: "Bengaluru · 4-7 yrs",
    badge: "AZ",
    badgeColor: "#f97316",
  },
  {
    role: "ML Engineer · Microsoft",
    meta: "Hyderabad · 3-6 yrs",
    logo: "/figma/cred-ms-squares.svg",
  },
  {
    role: "AI Engineer · Flipkart",
    meta: "Bengaluru · 2-5 yrs",
    badge: "FK",
    badgeColor: "#7c3aed",
  },
];

const COACHING_PLAN = [
  "Target roles & companies mapped",
  "Salary negotiation playbook",
  "Weekly progress check-ins",
];

const REFERRAL_NETWORK = [
  "Amazon",
  "Microsoft",
  "Flipkart",
  "Razorpay",
  "Freshworks",
  "Meesho",
];

const TIMELINE = ["Offer", "Month 3 · onboarding", "Month 12 · growth review", "Month 24 · community"];

function CardIcon({ glyph, bg, color }: { glyph: string; bg: string; color: string }) {
  return (
    <span
      className="flex size-10 shrink-0 items-center justify-center rounded-xl text-[17px]"
      style={{ backgroundColor: bg, color }}
      aria-hidden
    >
      {glyph}
    </span>
  );
}

function PanelLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-space-mono text-[9.5px] uppercase leading-none tracking-[1.52px] text-[#94a3b8]">
      {children}
    </p>
  );
}

function BentoCard({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <article
      className={`lift flex min-w-0 flex-col gap-5 rounded-[20px] border border-[#e2e8f0] bg-white p-6 sm:p-[27px] ${className}`}
    >
      {children}
    </article>
  );
}

export default function PlacementBentoSection() {
  return (
    <section className="section-y w-full bg-[#f8fafc]">
      <div className="shell">
        <div className="reveal mx-auto max-w-[720px] text-center">
          <p className="font-space-mono text-[13px] uppercase leading-normal tracking-[0.2em] text-[#2563eb]">
            Placement assistance
          </p>
          <h2 className="mt-5 font-display text-section font-extrabold tracking-[-0.01em] text-[#0f172a]">
            Turning Potential Into <span className="text-[#2563eb]">Placement</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[560px] text-body text-[#64748b]">
            A dedicated team and proven system to help you find employment with globally
            recognized certifications.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {/* Mock interviews */}
          <BentoCard>
            <CardIcon glyph="▶" bg="rgba(37,99,235,0.1)" color="#2563eb" />
            <div>
              <h3 className="font-display text-lg font-extrabold leading-tight text-[#0f172a]">
                Mock Interview Preparation
              </h3>
              <p className="mt-3 text-sm leading-[1.6] text-[#64748b]">
                Enhance your technical and critical thinking abilities through industry-specific
                mock interviews and drills, fostering confidence and refining your interview
                skills.
              </p>
            </div>

            <div className="mt-auto rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
              <div className="flex items-center justify-between gap-2">
                <PanelLabel>Your interview panel</PanelLabel>
                <span className="font-space-mono text-[9.5px] leading-none text-[#94a3b8]">30</span>
              </div>
              <div className="mt-3 flex items-center">
                {PANEL_AVATARS.map((person, i) => (
                  <span
                    key={person.initials}
                    className={`flex size-[30px] shrink-0 items-center justify-center rounded-full border-2 border-white font-display text-[10px] font-bold text-white ${
                      i === 0 ? "" : "-ml-2"
                    }`}
                    style={{ backgroundColor: person.color }}
                  >
                    {person.initials}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-[13px] font-bold text-[#0f172a]">
                  System Design round
                </span>
                <span className="font-space-mono text-[9.5px] uppercase leading-none tracking-[0.95px] text-[#94a3b8]">
                  Thu · 7:00 PM
                </span>
              </div>
            </div>
          </BentoCard>

          {/* Job opportunities — spans the remaining two tracks */}
          <BentoCard className="lg:col-span-2">
            <CardIcon glyph="▤" bg="rgba(16,185,129,0.1)" color="#10b981" />
            <div>
              <h3 className="font-display text-lg font-extrabold leading-tight text-[#0f172a]">
                Job Opportunities Platform
              </h3>
              <p className="mt-3 text-sm leading-[1.6] text-[#64748b]">
                Access job postings and career opportunities from companies in your field via
                Learnbay&apos;s <span className="font-bold text-[#0f172a]">450+ hiring partners</span>{" "}
                and career services.
              </p>
            </div>

            <div className="mt-auto rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
              <div className="flex items-center justify-between gap-2">
                <PanelLabel>Live openings right now</PanelLabel>
                <span className="flex items-center gap-1.5 font-space-mono text-[9.5px] uppercase leading-none tracking-[0.95px] text-[#2563eb]">
                  <span className="animate-pulse-ring size-1.5 rounded-full bg-[#2563eb]" />
                  Live
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-4 md:flex-row md:items-center">
                <p className="flex shrink-0 items-baseline gap-1 font-display font-extrabold">
                  <span className="text-[34px] leading-none tracking-[-0.04em] text-[#0f172a]">
                    300
                  </span>
                  <span className="text-xl leading-none text-[#f97316]">+</span>
                  <span className="ml-1 text-[13px] font-normal leading-none text-[#64748b]">
                    open roles
                  </span>
                </p>

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  {OPEN_ROLES.map((item) => (
                    <div
                      key={item.role}
                      className="flex items-center gap-3 rounded-lg border border-[#e2e8f0] bg-white px-3 py-2.5"
                    >
                      {item.logo ? (
                        <Image
                          src={item.logo}
                          alt=""
                          width={22}
                          height={22}
                          className="size-[22px] shrink-0"
                        />
                      ) : (
                        <span
                          className="flex size-[22px] shrink-0 items-center justify-center rounded-md font-display text-[9px] font-bold text-white"
                          style={{ backgroundColor: item.badgeColor }}
                        >
                          {item.badge}
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-[13px] font-bold leading-tight text-[#0f172a]">
                          {item.role}
                        </span>
                        <span className="mt-0.5 block truncate text-[11.5px] leading-none text-[#64748b]">
                          {item.meta}
                        </span>
                      </span>
                      <span className="shrink-0 whitespace-nowrap rounded-full border border-[rgba(16,185,129,0.25)] bg-[rgba(16,185,129,0.08)] px-2.5 py-1 font-space-mono text-[9px] uppercase leading-none tracking-[0.9px] text-[#10b981]">
                        Hiring
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </BentoCard>

          {/* Resume */}
          <BentoCard>
            <CardIcon glyph="▦" bg="rgba(124,58,237,0.1)" color="#7c3aed" />
            <div>
              <h3 className="font-display text-lg font-extrabold leading-tight text-[#0f172a]">
                Resume &amp; LinkedIn Optimization
              </h3>
              <p className="mt-3 text-sm leading-[1.6] text-[#64748b]">
                Enhance your job market presentation by collaborating with industry experts in AI
                and tech to refine your professional documents and online profiles.
              </p>
            </div>

            <div className="mt-auto rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
              <PanelLabel>ATS readiness score</PanelLabel>
              <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-[13px] leading-none text-[#64748b]">After makeover</span>
                <span className="flex items-baseline gap-1.5">
                  <span className="font-space-mono text-[9.5px] leading-none text-[#94a3b8]">
                    42
                  </span>
                  <span className="font-display text-base font-extrabold leading-none text-[#0f172a]">
                    88 / 100
                  </span>
                </span>
              </div>
              <span className="mt-3 block h-1.5 w-full overflow-hidden rounded-full bg-[#eef2f7]">
                <span
                  className="block h-full w-[88%] rounded-full"
                  style={{ backgroundImage: "linear-gradient(90deg, #f97316, #10b981)" }}
                />
              </span>
            </div>
          </BentoCard>

          {/* Coaching */}
          <BentoCard>
            <CardIcon glyph="◎" bg="rgba(249,115,22,0.1)" color="#f97316" />
            <div>
              <h3 className="font-display text-lg font-extrabold leading-tight text-[#0f172a]">
                1:1 Career Coaching
              </h3>
              <p className="mt-3 text-sm leading-[1.6] text-[#64748b]">
                Consult a career coach to address career questions and enhance professional skills
                as well as job search strategies.
              </p>
            </div>

            <div className="mt-auto rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
              <PanelLabel>Your coaching plan</PanelLabel>
              <ul className="mt-3 flex flex-col gap-2.5">
                {COACHING_PLAN.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="flex size-[17px] shrink-0 items-center justify-center rounded-full bg-[rgba(16,185,129,0.15)] text-[10px] font-bold text-[#10b981]">
                      ✓
                    </span>
                    <span className="text-[13px] leading-none text-[#1e293b]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </BentoCard>

          {/* Referrals */}
          <BentoCard>
            <CardIcon glyph="⇄" bg="rgba(37,99,235,0.1)" color="#2563eb" />
            <div>
              <h3 className="font-display text-lg font-extrabold leading-tight text-[#0f172a]">
                Referral Support
              </h3>
              <p className="mt-3 text-sm leading-[1.6] text-[#64748b]">
                Leverage existing industry connections when they provide job referral support to
                enhance your opportunities.
              </p>
            </div>

            <div className="mt-auto rounded-xl border border-[#e2e8f0] bg-[#f8fafc] p-4">
              <PanelLabel>Referral network</PanelLabel>
              <div className="mt-3 flex flex-wrap gap-2">
                {REFERRAL_NETWORK.map((brand) => (
                  <span
                    key={brand}
                    className="whitespace-nowrap rounded-lg border border-[#e2e8f0] bg-white px-3 py-1.5 font-display text-xs font-semibold leading-none text-[#1e293b]"
                  >
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </BentoCard>

          {/* Post-program support — full width */}
          <BentoCard className="lg:col-span-3 lg:flex-row lg:items-center lg:gap-12">
            <div className="flex flex-col gap-5 lg:w-[348px] lg:shrink-0">
              <CardIcon glyph="♁" bg="rgba(16,185,129,0.1)" color="#10b981" />
              <div>
                <h3 className="font-display text-lg font-extrabold leading-tight text-[#0f172a]">
                  Post-Program Career Support
                </h3>
                <p className="mt-3 text-sm leading-[1.6] text-[#64748b]">
                  Leverage your network with Learnbay&apos;s community, specialists, &amp; mentors
                  after completing your program.
                </p>
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <PanelLabel>Support timeline after your offer</PanelLabel>
              <ol className="mt-5 flex items-start">
                {TIMELINE.map((stop, i) => (
                  <li
                    key={stop}
                    className={`flex min-w-0 items-start ${
                      i < TIMELINE.length - 1 ? "flex-1" : "shrink-0"
                    }`}
                  >
                    <div className="flex min-w-0 flex-col gap-2">
                      <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-[rgba(16,185,129,0.35)] bg-[rgba(16,185,129,0.1)] text-[10px] font-bold text-[#10b981]">
                        ✓
                      </span>
                      <span className="font-space-mono text-[9.5px] uppercase leading-none tracking-[0.95px] text-[#64748b]">
                        {stop}
                      </span>
                    </div>
                    {i < TIMELINE.length - 1 && (
                      <span
                        className="mt-2.5 h-0.5 min-w-0 flex-1 bg-[rgba(16,185,129,0.35)]"
                        aria-hidden
                      />
                    )}
                  </li>
                ))}
              </ol>
            </div>
          </BentoCard>
        </div>

        <p className="mt-10 text-center font-space-mono text-[10.5px] uppercase leading-normal tracking-[1.26px] text-[#94a3b8]">
          Placement assistance — support until you land the role, not a job guarantee
        </p>
      </div>
    </section>
  );
}
