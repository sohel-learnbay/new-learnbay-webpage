import Image from "next/image";

const LINK_COLUMNS = [
  {
    title: "Programs",
    left: 368,
    links: [
      "GenAI & Agentic AI",
      "Data Science",
      "SDE & Cloud",
      "For Managers",
      "MSc Degree",
    ],
  },
  {
    title: "Company",
    left: 592,
    links: ["About Us", "Faculty", "Blog", "Careers", "Press"],
  },
  {
    title: "Resources",
    left: 816,
    links: [
      "Curriculum",
      "Reviews",
      "Comparison",
      "Free Webinars",
      "Community",
      "Demo Videos",
    ],
  },
  {
    title: "Support",
    left: 1040,
    links: [
      "Free Counselling",
      "Student Login",
      "Placement Support",
      "Contact Us",
    ],
  },
];

const CITIES = [
  "Bengaluru",
  "Mumbai",
  "Delhi NCR",
  "Hyderabad",
  "Pune",
  "Chennai",
  "Kolkata",
];

const SOCIALS = [
  { src: "/figma/social-facebook.png", alt: "Facebook" },
  { src: "/figma/social-twitter.png", alt: "X" },
  { src: "/figma/social-github.png", alt: "GitHub" },
  { src: "/figma/social-youtube.png", alt: "YouTube" },
  { src: "/figma/social-linkedin.png", alt: "LinkedIn" },
  { src: "/figma/social-instagram.png", alt: "Instagram" },
];

const SEO_GROUPS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Flagship Programs",
    body: (
      <>
        GenAI &amp; Agentic AI Master Program, Advanced Data Science and GenAI
        Master Certification Program, AI Powered Cloud and DevOps Engineering
        Masters Certification Program,
        <br />
        SDE Master Program Generative AI and Agentic AI
      </>
    ),
  },
  {
    title: "Trending Courses",
    body: "GenAI & Agentic AI Master Program, AI Powered Cloud and DevOps Engineering Masters Certification Program, Applied AI Practitioner Program, AI Engineering Master Program",
  },
  {
    title: "AI Courses",
    body: (
      <>
        <span className="font-bold">
          Domain Specializations For Tech Professionals (With Python Coding):{" "}
        </span>
        Generative AI and Agentic AI Program
        <br />
        For Managers and Leaders, For Cloud and DevOps Professionals, For QA and
        Test Engineers, For Software Developers, For BFSI Professionals, For
        Healthcare &amp; Pharma Professionals,
        <br />
        For HR Professionals, For Retail &amp; ecommerce Professionals, For
        Manufacturing &amp; supply chain Professionals
        <br />
        <span className="font-bold">
          Domain Specialization For Non Tech professionals (With No-Code /
          Low-Code):{" "}
        </span>
        Applied AI Practitioner Program
        <br />
        For Sales &amp; Marketing Professionals, For BFSI Professionals, For
        Healthcare &amp; Life Sciences Professionals, For Manufacturing &amp;
        Supply Chain Professionals,
        <br />
        For Product Management Professionals, For Process Management
        Professionals, For Telecom Professionals
      </>
    ),
  },
  {
    title: "Data Science Courses",
    body: "Advanced Data Science and GenAI Master Certification Program, Data Science and GenAI Program",
  },
  {
    title: "Cloud Computing and DevOps Courses",
    body: (
      <>
        AI Powered Cloud and DevOps Engineering Program
        <br />
        <span className="font-bold">Domain Specialization:</span> For Network
        Professionals, For System Admins, For IT Support, For Database Admins,
        For QA &amp; Test Engineers
      </>
    ),
  },
  {
    title: "Analytics Courses",
    body: "Data Analytics and Business Analytics with Generative AI, Applied AI Practitioner Program",
  },
  {
    title: "Resources",
    body: "Python, AWS, Cloud Computing, DevOps, MLOps, LLMOps",
  },
  { title: "Projects", body: "AI Agents," },
  { title: "Career Advices", body: "Roadmaps" },
  { title: "Reports ", body: "Job Reports" },
];

export default function Footer() {
  return (
    <footer className="w-[1440px] shrink-0 bg-[#0f172a] pt-[80px] flex flex-col items-start">
      {/* CTA banner */}
      <div className="h-[312.5px] w-[1440px] flex flex-col items-center">
        <div className="w-[1280px] max-w-[1280px] px-[48px] pb-[72px]">
          <div
            className="relative h-[240.5px] w-[1184px] rounded-[28px] drop-shadow-[0px_24px_30px_rgba(37,99,235,0.3)]"
            style={{
              backgroundImage:
                "linear-gradient(177.64deg, rgb(37, 99, 235) 6.727%, rgb(124, 58, 237) 93.273%)",
            }}
          >
            <div className="absolute left-[56px] top-[48px] w-[526.922px] flex flex-col items-start">
              <p className="h-[16.5px] font-mono text-[11px] leading-[16.5px] tracking-[1.32px] uppercase text-white/65 whitespace-nowrap">
                Start your AI career
              </p>
              <div className="h-[70px] pt-[10px]">
                <p className="font-display font-extrabold text-[40px] leading-[60px] tracking-[-1.2px] text-white whitespace-nowrap">
                  Ready to become AI-ready?
                </p>
              </div>
              <div className="h-[58px] w-[440px] pt-[10px]">
                <p className="w-[440px] text-[16px] leading-[24px] text-white/75">
                  Talk to an expert and find the right program for your
                  background, goals, and timeline.
                </p>
              </div>
            </div>
            <a
              href="#"
              className="absolute left-[872.29px] top-[93px] h-[54.5px] w-[255.711px] rounded-[999px] bg-white drop-shadow-[0px_8px_12px_rgba(0,0,0,0.2)] flex items-center justify-center gap-[10px]"
            >
              <span className="font-display font-extrabold text-[15px] leading-[22.5px] text-[#2563eb] text-center whitespace-nowrap">
                Book Free Counselling
              </span>
              <Image
                src="/figma/arrow-right-blue.svg"
                alt=""
                width={14}
                height={14}
                className="size-[14px] shrink-0"
              />
            </a>
          </div>
        </div>
      </div>

      {/* Link columns */}
      <div className="h-[296px] w-[1440px] flex flex-col items-center">
        <div className="relative h-[296px] w-[1280px]">
          <div className="absolute left-[48px] top-[0.5px] w-[288px] flex flex-col gap-[8px] items-start">
            <div className="relative h-[37px] w-[180px] overflow-hidden">
              <Image
                src="/figma/footer-logo.png"
                alt="Learnbay"
                width={190}
                height={95}
                className="absolute left-[-9.02px] top-[-31.05px] h-[94.93px] w-[189.461px] max-w-none object-cover"
              />
            </div>

            <div className="w-[258px] flex flex-col gap-[15px] items-start">
              <div className="flex items-end gap-[10px]">
                <Image src="/figma/icon-phone.svg" alt="" width={24} height={24} className="size-[24px]" />
                <span className="text-[13.5px] leading-[22.95px] text-white whitespace-nowrap">
                  +917795687988
                </span>
              </div>
              <div className="flex items-end gap-[10px]">
                <Image src="/figma/icon-envelope.svg" alt="" width={24} height={24} className="size-[24px]" />
                <span className="text-[13.5px] leading-[22.95px] text-white whitespace-nowrap">
                  contacts@learnbay.co
                </span>
              </div>
              <div className="relative h-[69px] w-full">
                <Image
                  src="/figma/icon-mappin.svg"
                  alt=""
                  width={24}
                  height={24}
                  className="absolute left-0 top-0 size-[24px]"
                />
                <p className="absolute left-[34px] top-0 text-[13.5px] leading-[22.95px] text-white whitespace-nowrap">
                  #1090, 1st Floor, 18th Cross Road,
                  <br />
                  Sector 3, HSR Layout, Bengaluru
                  <br />
                  560102
                </p>
              </div>
            </div>

            <p className="h-[92px] w-[288px] text-[13.5px] leading-[22.95px] text-white/40">
              Enroll in Learnbay&apos;s AI-tech courses to gain high-demand skills
              like Gen AI, Agentic AI, Data Science, Cloud &amp; DevOps, SDE,
              &amp; Data Analytics, with live classes &amp; career support.
            </p>
          </div>

          {LINK_COLUMNS.map((col) => (
            <div
              key={col.title}
              className="absolute top-0 h-[205.273px] w-[192px] flex flex-col items-start"
              style={{ left: col.left }}
            >
              <p className="h-[19.5px] font-display font-bold text-[13px] leading-[19.5px] text-white whitespace-nowrap">
                {col.title}
              </p>
              {col.links.map((link, i) => (
                <a
                  key={link}
                  href="#"
                  className={`w-[192px] text-[13px] leading-[19.5px] text-white/45 whitespace-nowrap hover:text-white transition-colors ${
                    i === 0 ? "h-[46px] pt-[21px] pb-[5px]" : "h-[29.5px] py-[5px]"
                  }`}
                >
                  {link}
                </a>
              ))}
            </div>
          ))}

          <Image
            src="/figma/footer-app-qr.png"
            alt="Download our app on Google Play"
            width={229}
            height={73}
            className="absolute left-[1051px] top-[214px] h-[73px] w-[229px] object-cover"
          />
        </div>
      </div>

      {/* Cities + socials */}
      <div className="h-[75px] w-[1440px] flex flex-col items-center">
        <div className="relative h-[75px] w-[1280px] max-w-[1280px] border-t border-white/[0.08]">
          <div className="absolute left-[47px] top-[20px] flex items-center gap-[32px]">
            {CITIES.map((city) => (
              <span key={city} className="flex items-center gap-[6px] shrink-0">
                <Image
                  src="/figma/icon-globe-sm.svg"
                  alt=""
                  width={11}
                  height={11}
                  className="size-[11px]"
                />
                <span className="text-[12px] leading-[18px] text-white whitespace-nowrap">
                  {city}
                </span>
              </span>
            ))}
          </div>
          <p className="absolute left-[48px] top-[47px] text-[12px] leading-[18px] text-white whitespace-nowrap">
            Project Innovation Lab (Innovate with AI at our Projects Labs across
            India.
          </p>
          <div className="absolute left-[1046px] top-1/2 -translate-y-1/2 flex items-center gap-[10px]">
            {SOCIALS.map((social) => (
              <a key={social.alt} href="#" aria-label={social.alt}>
                <Image
                  src={social.src}
                  alt={social.alt}
                  width={30}
                  height={30}
                  className="size-[30px] object-cover"
                />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Legal */}
      <div className="h-[59px] w-[1440px] flex flex-col items-center">
        <div className="relative h-[59px] w-[1280px] max-w-[1280px] border-t border-white/[0.08]">
          <p className="absolute left-[48px] top-[21px] text-[12px] leading-[18px] text-white/30 whitespace-nowrap">
            © 2015-2026 Learnbay by Learnvista Pvt Ltd. All rights reserved. ·
            NASSCOM Member
          </p>
          <div className="absolute left-[1109px] top-0 w-[171px] text-[12px] leading-[18px] text-[#7b808a]">
            <p>Terms &amp; Conditions</p>
            <p>Refund/Cancellation policy</p>
            <p>Privacy Policy</p>
          </div>
        </div>
      </div>

      {/* SEO directory */}
      <div className="min-h-[376px] w-[1440px] pb-[24px] flex flex-col items-center">
        <div className="w-[1176px] flex flex-col items-start">
          {SEO_GROUPS.map((group) => (
            <div key={group.title} className="flex flex-col items-start">
              <p className="h-[19.5px] w-[192px] font-display font-bold text-[13px] leading-[19.5px] text-white whitespace-nowrap">
                {group.title}
              </p>
              <div className="w-[1156px] overflow-hidden">
                <p className="w-full text-[13px] leading-[19.5px] text-white/45">
                  {group.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
