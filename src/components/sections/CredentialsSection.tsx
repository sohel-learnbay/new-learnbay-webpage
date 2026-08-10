import Image from "next/image";

const TRUST_ITEMS = [
  "EU Credit System Recognised",
  "Earn Certification From Tech Leaders",
  "National Skill Framework Aligned",
];

function CheckPill() {
  return (
    <span className="flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#e4f7ec]">
      <span className="text-[11px] font-extrabold italic leading-none text-[#16a06b]">✓</span>
    </span>
  );
}

function CardTab({ icon, label }: { icon: string; label: string }) {
  return (
    <div
      className="relative -mt-[13px] mb-5 flex h-[43px] items-center justify-center gap-2 rounded-[11px] px-4 drop-shadow-[0_7px_14px_rgba(30,95,214,0.26)]"
      style={{
        backgroundImage: "linear-gradient(180deg, #eaf1fd 0%, #e4edfc 50%, #dbe8fb 100%)",
      }}
    >
      <Image src={icon} alt="" width={17} height={17} className="size-[17px] shrink-0" />
      <span className="truncate font-grotesk text-[13px] font-bold leading-5 text-[#0b1f3a]">
        {label}
      </span>
    </div>
  );
}

function Bullet({
  tint,
  icon,
  children,
}: {
  tint: string;
  icon: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="flex size-[26px] shrink-0 items-center justify-center rounded-lg"
        style={{ backgroundColor: tint }}
      >
        <Image src={icon} alt="" width={14} height={14} className="size-3.5" />
      </span>
      <p className="text-[13px] leading-[18.85px] text-[#0a1a33]">{children}</p>
    </li>
  );
}

export default function CredentialsSection() {
  return (
    <section className="section-y w-full bg-white">
      <div className="shell">
        {/* Heading */}
        <div className="reveal mx-auto max-w-[640px] text-center">
          <p className="font-mono text-eyebrow font-bold uppercase tracking-[0.15em] text-[#ff8a3d]">
            Industry recognized Credentials
          </p>
          <h2 className="mt-5 font-display text-section font-extrabold tracking-[-0.04em] text-[#0f172a]">
            Credentials That Actually Matter
          </h2>
          <p className="mt-5 text-lead text-[#64748b]">
            Earn industry-recognized AI certifications backed by real projects.
          </p>
        </div>

        {/* Trust strip */}
        <div className="mx-auto mt-10 flex max-w-[940px] flex-col divide-y divide-[#e4eaf2] rounded-3xl border border-[#e4eaf2] bg-white px-6 py-3 drop-shadow-[0_12px_26px_rgba(11,31,58,0.15)] sm:flex-row sm:divide-x sm:divide-y-0 sm:rounded-full sm:py-0">
          {TRUST_ITEMS.map((label) => (
            <div
              key={label}
              className="flex flex-1 items-center justify-center gap-2 px-4 py-3 text-center"
            >
              <CheckPill />
              <span className="text-[13.5px] font-semibold leading-6 text-[#0b1f3a]">{label}</span>
            </div>
          ))}
        </div>

        {/* Credential cards */}
        <div className="fx-stagger mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1 */}
          <div className="lift min-w-0 rounded-2xl border border-[#e4eaf2] bg-white px-6 pb-6 drop-shadow-[0_12px_26px_rgba(11,31,58,0.15)] hover:drop-shadow-[0_24px_46px_rgba(11,31,58,0.24)]">
            <CardTab icon="/figma/cred-tab-icon-1.svg" label="Industry-Recognized Certifications" />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#eef2f8] pb-4">
              <span className="font-grotesk text-[23px] font-bold leading-9 tracking-[0.04em] text-[#1f70c1]">
                IBM
              </span>
              <span className="hidden h-[30px] w-px bg-[#e4eaf2] sm:block" />
              <span className="flex items-center gap-2">
                <Image
                  src="/figma/cred-microsoft.svg"
                  alt=""
                  width={21}
                  height={21}
                  className="size-[21px]"
                />
                <span className="text-sm font-semibold leading-6 text-[#5e5e5e]">Microsoft</span>
              </span>
              <span className="hidden h-[30px] w-px bg-[#e4eaf2] sm:block" />
              <span className="font-grotesk text-xl font-bold leading-8 text-[#c8102e]">
                nasscom
              </span>
            </div>
            <ul className="mt-5 flex flex-col gap-4">
              <Bullet tint="#eaf1fd" icon="/figma/cred-check-blue.svg">
                Joint certifications from <span className="font-semibold">IBM</span> and{" "}
                <span className="font-semibold">Microsoft</span>
              </Bullet>
              <Bullet tint="#eaf1fd" icon="/figma/cred-check-blue.svg">
                <span className="font-semibold">SSC–NASSCOM</span> aligned skill badges via{" "}
                <span className="font-semibold">FutureSkills Prime</span>
              </Bullet>
            </ul>
          </div>

          {/* Card 2 */}
          <div className="lift min-w-0 rounded-2xl border border-[#e4eaf2] bg-white px-6 pb-6 drop-shadow-[0_12px_26px_rgba(11,31,58,0.15)] hover:drop-shadow-[0_24px_46px_rgba(11,31,58,0.24)]">
            <CardTab icon="/figma/cred-tab-icon-2.svg" label="Globally Recognized Credentials" />
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#eef2f8] pb-4">
              <span className="text-[21px] font-extrabold leading-9 text-[#0a1a33]">WOOLF/</span>
              <span className="hidden h-[30px] w-px bg-[#e4eaf2] sm:block" />
              <span className="flex items-center gap-2">
                <Image
                  src="/figma/cred-globe.svg"
                  alt=""
                  width={26}
                  height={26}
                  className="size-[26px]"
                />
                <span>
                  <span className="block text-[12.5px] font-bold leading-4 text-[#0b1f3a]">
                    IIT Patna
                  </span>
                  <span className="block text-[9.5px] font-semibold leading-3 text-[#5c6b80]">
                    Vishlesan i-Hub
                  </span>
                </span>
              </span>
            </div>
            <ul className="mt-5 flex flex-col gap-4">
              <Bullet tint="#e5f6f2" icon="/figma/cred-check-teal.svg">
                EU-credit accredited, globally recognized MSc from{" "}
                <span className="font-semibold">Woolf University</span>
              </Bullet>
              <Bullet tint="#e5f6f2" icon="/figma/cred-check-teal.svg">
                Learn through the <span className="font-semibold">Vishlesan i-Hub, IIT Patna</span>{" "}
                academic framework
              </Bullet>
            </ul>
          </div>

          {/* Card 3 */}
          <div className="lift min-w-0 rounded-2xl border border-[#e4eaf2] bg-white px-6 pb-6 drop-shadow-[0_12px_26px_rgba(11,31,58,0.15)] hover:drop-shadow-[0_24px_46px_rgba(11,31,58,0.24)] md:col-span-2 lg:col-span-1">
            <CardTab icon="/figma/cred-tab-icon-3.svg" label="Co-Designed with Industry Leaders" />
            <div className="border-b border-[#eef2f8] pb-4">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                <Image
                  src="/figma/cred-ms-squares.svg"
                  alt="Microsoft"
                  width={24}
                  height={24}
                  className="size-6"
                />
                <Image
                  src="/figma/cred-netflix.svg"
                  alt="Netflix"
                  width={13}
                  height={22}
                  className="h-[22px] w-[13px]"
                />
                <span className="text-[19px] font-bold leading-8 tracking-[-0.02em]">
                  <span className="text-[#4285f4]">G</span>
                  <span className="text-[#ea4335]">o</span>
                  <span className="text-[#fbbc05]">o</span>
                  <span className="text-[#4285f4]">g</span>
                  <span className="text-[#34a853]">l</span>
                  <span className="text-[#ea4335]">e</span>
                </span>
                <span className="relative pb-2.5">
                  <span className="text-base font-extrabold leading-4 text-[#232f3e]">amazon</span>
                  <Image
                    src="/figma/cred-amazon-smile.svg"
                    alt=""
                    width={50}
                    height={10}
                    className="absolute left-1 top-5 h-2.5 w-[50px]"
                  />
                </span>
                <Image
                  src="/figma/cred-meta.svg"
                  alt="Meta"
                  width={38}
                  height={18}
                  className="h-[18px] w-[38px]"
                />
              </div>
              <p className="mt-2 text-[9.5px] font-semibold leading-3 text-[#5c6b80]">
                AI-CoLab partnered with 30+ real AI startups
              </p>
            </div>
            <ul className="mt-5 flex flex-col gap-4">
              <Bullet tint="#f0ecff" icon="/figma/cred-check-purple.svg">
                Work on live <span className="font-semibold">AI CoLab projects</span> with startup
                founders and industry experts.
              </Bullet>
              <Bullet tint="#f0ecff" icon="/figma/cred-check-purple.svg">
                Earn a joint <span className="font-semibold">AI CoLab</span> certification backed by
                practical AI project experience.
              </Bullet>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
