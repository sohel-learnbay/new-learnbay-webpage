import Image from "next/image";

const TRUST_ITEMS = [
  { label: "EU Credit System Recognised", badgeLeft: 76.88, textLeft: 102.88 },
  { label: "Earn Certification From Tech Leaders", divider: 310.59, badgeLeft: 14, textLeft: 39.88 },
  { label: "National Skill Framework Aligned", divider: 605.34, badgeLeft: 14.25, textLeft: 40.18 },
];

function CheckPill() {
  return (
    <span className="size-[18px] rounded-[9px] bg-[#e4f7ec] flex items-center justify-center">
      <span className="font-extrabold italic text-[11px] leading-[17.6px] text-[#16a06b] text-center">
        ✓
      </span>
    </span>
  );
}

function CardTab({
  icon,
  label,
  iconWidth = 17,
}: {
  icon: string;
  label: string;
  iconWidth?: number;
}) {
  return (
    <div
      className="absolute left-[16.97px] top-[-13px] h-[43.586px] w-[329.359px] rounded-[11px] drop-shadow-[0px_5px_6px_rgba(30,95,214,0.14)] flex items-center justify-center gap-[8px]"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgb(234,241,253) 0%, rgb(231,239,253) 20%, rgb(228,237,252) 40%, rgb(225,236,252) 60%, rgb(222,234,251) 80%, rgb(219,232,251) 100%)",
      }}
    >
      <Image
        src={icon}
        alt=""
        width={iconWidth}
        height={17}
        className="size-[17px] shrink-0"
      />
      <span className="font-grotesk font-bold text-[13.4px] leading-[21.6px] text-[#0b1f3a] text-center whitespace-nowrap">
        {label}
      </span>
      <span className="absolute left-[313.36px] top-[43.59px] h-0 w-0 border-l-[7px] border-l-transparent border-t-[6px] border-t-[#dbe8fb]" />
    </div>
  );
}

function BulletRow({
  top,
  tint,
  icon,
  textLeft,
  width,
  children,
}: {
  top: number;
  tint: string;
  icon: string;
  textLeft: number;
  width: number;
  children: React.ReactNode;
}) {
  return (
    <>
      <span
        className="absolute left-[24px] size-[26px] rounded-[8px] flex items-center justify-center"
        style={{ top, backgroundColor: tint }}
      >
        <Image src={icon} alt="" width={14} height={14} className="size-[14px]" />
      </span>
      <p
        className="absolute text-[13px] leading-[18.85px] text-[#0a1a33]"
        style={{ left: textLeft, top: top + 0.9, width }}
      >
        {children}
      </p>
    </>
  );
}

export default function CredentialsSection() {
  return (
    <section className="w-[1440px] shrink-0 bg-white py-[120px] flex flex-col items-center">
      <div className="relative h-[656.727px] w-[1200px]">
        {/* Heading */}
        <div className="reveal absolute left-[8px] top-[0.63px] w-[1184px] flex flex-col items-start">
          <div className="relative h-[25px] w-[1184px]">
            <p className="absolute left-[507.75px] top-[8.38px] font-mono font-bold text-[11px] leading-[16.5px] tracking-[1.65px] uppercase text-[#ff8a3d] text-center whitespace-nowrap">
              Industry recognized Credentials
            </p>
          </div>
          <div className="h-[102px] w-[1184px] pt-[24px] flex flex-col items-center">
            <h2 className="w-full font-display font-extrabold text-[52px] leading-[78px] tracking-[-2.08px] text-[#0f172a] text-center">
              Credentials That Actually Matter
            </h2>
          </div>
          <div className="h-[74px] w-[1184px] pt-[20px] flex flex-col items-center">
            <p className="w-[520px] text-[18px] leading-[27px] text-[#64748b] text-center">
              Earn industry-recognized AI certifications backed by real projects.
            </p>
          </div>
        </div>

        {/* Trust strip */}
        <div className="absolute left-[130px] top-[277.76px] h-[51.586px] w-[940px] rounded-[40px] bg-white border border-[#e4eaf2] drop-shadow-[0px_10px_20px_rgba(11,31,58,0.07)]">
          {TRUST_ITEMS.map((item) => (
            <div key={item.label} className="contents">
              {item.divider && (
                <span
                  className="absolute top-[13.79px] h-[22px] border-l border-[#e4eaf2]"
                  style={{ left: item.divider }}
                />
              )}
              <span
                className="absolute top-[15.8px]"
                style={{
                  left: item.divider
                    ? item.divider + item.badgeLeft
                    : item.badgeLeft,
                }}
              >
                <CheckPill />
              </span>
              <span
                className="absolute top-[16px] font-semibold text-[13.5px] leading-[21.6px] text-[#0b1f3a] whitespace-nowrap"
                style={{
                  left: item.divider
                    ? item.divider + item.textLeft
                    : item.textLeft,
                }}
              >
                {item.label}
              </span>
            </div>
          ))}
        </div>

        {/* Card 1 — IBM / Microsoft / nasscom */}
        <div className="lift absolute left-[28px] top-[379.36px] h-[235.375px] w-[365.336px] rounded-[16px] bg-white border border-[#e4eaf2] drop-shadow-[0px_10px_20px_rgba(11,31,58,0.07)] hover:drop-shadow-[0px_20px_36px_rgba(11,31,58,0.14)]">
          <CardTab
            icon="/figma/cred-tab-icon-1.svg"
            label="Industry-Recognized Certifications"
          />
          <div className="absolute left-[24px] top-[48px] h-[56px] w-[315.336px] border-b border-[#eef2f8]">
            <p className="absolute left-[12.56px] top-[-0.02px] font-grotesk font-bold text-[23px] leading-[36.8px] tracking-[0.92px] text-[#1f70c1] whitespace-nowrap">
              IBM
            </p>
            <span className="absolute left-[73.16px] top-[3.5px] h-[30px] w-px bg-[#e4eaf2]" />
            <Image
              src="/figma/cred-microsoft.svg"
              alt="Microsoft"
              width={21}
              height={21}
              className="absolute left-[90.16px] top-[7.98px] size-[21px]"
            />
            <span className="absolute left-[119.15px] top-[9.29px] font-semibold text-[14px] leading-[22.4px] text-[#5e5e5e] whitespace-nowrap">
              Microsoft
            </span>
            <span className="absolute left-[199.76px] top-[3.5px] h-[30px] w-px bg-[#e4eaf2]" />
            <p className="absolute left-[216.77px] top-[2.5px] font-grotesk font-bold text-[20px] leading-[32px] text-[#c8102e] whitespace-nowrap">
              nasscom
            </p>
          </div>
          <BulletRow
            top={122}
            tint="#eaf1fd"
            icon="/figma/cred-check-blue.svg"
            textLeft={61.22}
            width={230}
          >
            Joint certifications from{" "}
            <span className="font-semibold">IBM</span> and{" "}
            <span className="font-semibold">Microsoft</span>
          </BulletRow>
          <BulletRow
            top={171.68}
            tint="#eaf1fd"
            icon="/figma/cred-check-blue.svg"
            textLeft={61.04}
            width={242}
          >
            <span className="font-semibold">SSC–NASSCOM</span> aligned skill
            badges via <span className="font-semibold">FutureSkills Prime</span>
          </BulletRow>
        </div>

        {/* Card 2 — Woolf / IIT Patna */}
        <div className="lift absolute left-[417.33px] top-[379.36px] h-[235.375px] w-[365.336px] rounded-[16px] bg-white border border-[#e4eaf2] drop-shadow-[0px_10px_20px_rgba(11,31,58,0.07)] hover:drop-shadow-[0px_20px_36px_rgba(11,31,58,0.14)]">
          <CardTab
            icon="/figma/cred-tab-icon-2.svg"
            label="Globally Recognized Credentials"
          />
          <div className="absolute left-[24px] top-[48px] h-[56px] w-[315.336px] border-b border-[#eef2f8]">
            <p className="absolute left-[44.7px] top-[5.7px] font-extrabold text-[21px] leading-[33.6px] text-[#0a1a33] whitespace-nowrap">
              WOOLF/
            </p>
            <span className="absolute left-[146.57px] top-[3.5px] h-[30px] w-px bg-[#e4eaf2]" />
            <Image
              src="/figma/cred-globe.svg"
              alt=""
              width={26}
              height={26}
              className="absolute left-[163.57px] top-[5.5px] size-[26px]"
            />
            <p className="absolute left-[197.32px] top-[5.4px] font-bold text-[12.5px] leading-[13.75px] text-[#0b1f3a] whitespace-nowrap">
              IIT Patna
            </p>
            <p className="absolute left-[197.8px] top-[19.15px] font-semibold text-[9.5px] leading-[10.45px] text-[#5c6b80] whitespace-nowrap">
              Vishlesan i-Hub
            </p>
          </div>
          <BulletRow
            top={120.73}
            tint="#e5f6f2"
            icon="/figma/cred-check-teal.svg"
            textLeft={60.67}
            width={255}
          >
            EU-credit accredited, globally recognized MSc from{" "}
            <span className="font-semibold">Woolf University</span>
          </BulletRow>
          <BulletRow
            top={171.68}
            tint="#e5f6f2"
            icon="/figma/cred-check-teal.svg"
            textLeft={61.19}
            width={271}
          >
            Learn through the{" "}
            <span className="font-semibold">Vishlesan i-Hub, IIT Patna</span>{" "}
            academic framework
          </BulletRow>
        </div>

        {/* Card 3 — AI CoLab partners */}
        <div className="lift absolute left-[806.66px] top-[379.36px] h-[235.375px] w-[365.344px] rounded-[16px] bg-white border border-[#e4eaf2] drop-shadow-[0px_10px_20px_rgba(11,31,58,0.07)] hover:drop-shadow-[0px_20px_36px_rgba(11,31,58,0.14)]">
          <CardTab
            icon="/figma/cred-tab-icon-3.svg"
            label="Co-Designed with Industry Leaders"
          />
          <div className="absolute left-[24px] top-[48px] h-[56px] w-[315.344px] border-b border-[#eef2f8]">
            <Image
              src="/figma/cred-ms-squares.svg"
              alt="Microsoft"
              width={24}
              height={24}
              className="absolute left-[1.36px] top-[6.5px] size-[24px]"
            />
            <Image
              src="/figma/cred-netflix.svg"
              alt="Netflix"
              width={13}
              height={22}
              className="absolute left-[43.36px] top-[7.5px] h-[22px] w-[13px]"
            />
            {[
              { ch: "G", left: 74.48, color: "#4285f4" },
              { ch: "o", left: 96.05, color: "#ea4335" },
              { ch: "o", left: 115.33, color: "#fbbc05" },
              { ch: "g", left: 134.78, color: "#4285f4" },
              { ch: "l", left: 154.52, color: "#34a853" },
              { ch: "e", left: 167.36, color: "#ea4335" },
            ].map((g, i) => (
              <span
                key={i}
                className="absolute top-[6.29px] font-bold text-[19px] leading-[30.4px] tracking-[-0.38px]"
                style={{ left: g.left, color: g.color }}
              >
                {g.ch}
              </span>
            ))}
            <p className="absolute left-[196.05px] top-[5px] font-extrabold text-[16px] leading-[16px] text-[#232f3e] whitespace-nowrap">
              amazon
            </p>
            <Image
              src="/figma/cred-amazon-smile.svg"
              alt=""
              width={50}
              height={10}
              className="absolute left-[202.07px] top-[22px] h-[10px] w-[50px]"
            />
            <Image
              src="/figma/cred-meta.svg"
              alt="Meta"
              width={38}
              height={18}
              className="absolute left-[275.98px] top-[9.5px] h-[18px] w-[38px]"
            />
            <p className="absolute left-0 top-[36px] font-semibold text-[9.5px] leading-[11px] text-[#5c6b80] whitespace-nowrap">
              AI-CoLab partnered with 30+ real AI startups
            </p>
          </div>
          <BulletRow
            top={121.73}
            tint="#f0ecff"
            icon="/figma/cred-check-purple.svg"
            textLeft={61}
            width={255}
          >
            Work on live{" "}
            <span className="font-semibold">AI CoLab projects</span> with startup
            founders and industry experts.
          </BulletRow>
          <BulletRow
            top={173.73}
            tint="#f0ecff"
            icon="/figma/cred-check-purple.svg"
            textLeft={61}
            width={255}
          >
            Earn a joint <span className="font-semibold">AI CoLab</span>{" "}
            certification backed by practical AI project experience.
          </BulletRow>
        </div>
      </div>
    </section>
  );
}
