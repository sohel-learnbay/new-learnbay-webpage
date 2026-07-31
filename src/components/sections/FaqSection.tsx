import Image from "next/image";

const HELPFUL_LINKS = [
  "Program Brochures",
  "Curriculum Download",
  "Free Counselling",
  "Student Reviews",
];

const QUESTIONS = [
  "Do I require a coding background to enroll in Learnbay's AI courses?",
  "What is the training mode for Learnbay?",
  "What do I earn after completion of the Learnbay course?",
  "Is job placement after the course guaranteed?",
  "In what timeframe does Learnbay complete the AI and Data Science courses?",
];

const OPEN_ANSWER =
  "Yes. Learnbay's programs are specifically tailored for full-time working professionals. They include live weekend sessions, recorded content for further study, and flexible assignment deadlines, allowing students to continue their full-time jobs without interruption";

export default function FaqSection() {
  return (
    <section className="w-[1440px] shrink-0 bg-white px-[80px] py-[94px] flex flex-col gap-px items-end">
      <div className="relative h-[561px] w-[1280px]">
        {/* Left column */}
        <div className="absolute left-[48px] top-0 h-[561px] w-[368px] flex flex-col items-start">
          <div className="relative h-[25.25px] w-[368px]">
            <div className="absolute left-0 top-[8.75px] h-[16.5px] flex items-center gap-[8px]">
              <span className="h-px w-[20px] bg-[#ff8a3d]" />
              <span className="font-mono font-bold text-[11px] leading-[16.5px] tracking-[1.65px] uppercase text-[#ff8a3d] whitespace-nowrap">
                FAQ
              </span>
            </div>
          </div>

          <div className="h-[124.797px] w-[368px] pt-[24px]">
            <h2 className="w-[368px] font-display font-extrabold text-[48px] leading-[50.4px] tracking-[-1.92px] text-[#0f172a]">
              Frequently asked questions
            </h2>
          </div>

          <div className="h-[68px] w-[368px] pt-[20px] flex flex-col items-center">
            <div className="h-[48px] w-[368px] rounded-[16px] bg-[#f8fafc] border-[1.5px] border-[#e8edf5] px-[17.5px] py-[13.5px] flex items-center gap-[10px]">
              <Image
                src="/figma/icon-search.svg"
                alt=""
                width={16}
                height={16}
                className="size-[16px] shrink-0"
              />
              <input
                type="search"
                placeholder="Search FAQ…"
                aria-label="Search FAQ"
                className="flex-1 min-w-px bg-transparent text-[14px] text-[#0f172a] placeholder:text-[rgba(15,23,42,0.5)] outline-none"
              />
            </div>
          </div>

          <div className="h-[233px] w-[368px] pt-[32px] flex flex-col items-start">
            <p className="h-[16.5px] font-mono text-[11px] leading-[16.5px] tracking-[0.88px] uppercase text-[#64748b] whitespace-nowrap">
              Helpful Links
            </p>
            <div className="pt-[16px] w-[368px]">
              {HELPFUL_LINKS.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="h-[42px] w-[368px] border-b border-[#e8edf5] flex items-center gap-[8px] pt-[10px] pb-[11px]"
                >
                  <Image
                    src="/figma/chevron-right-blue.svg"
                    alt=""
                    width={14}
                    height={14}
                    className="size-[14px] shrink-0"
                  />
                  <span className="font-semibold text-[14px] leading-[21px] text-[#1e293b] whitespace-nowrap">
                    {link}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Accordion */}
        <div className="absolute left-[496px] top-0 h-[561px] w-[736px] flex flex-col items-start">
          {QUESTIONS.map((question) => (
            <div
              key={question}
              className="h-[81px] w-[736px] border-b border-[#e8edf5] shrink-0"
            >
              <button
                type="button"
                className="h-[81px] w-full pt-[24px] pb-[25px] flex items-center justify-between text-left"
              >
                <span className="font-display font-bold text-[18px] leading-[23.4px] text-[#0f172a] whitespace-nowrap">
                  {question}
                </span>
                <span className="size-[32px] rounded-[16px] bg-[#f8fafc] flex items-center justify-center shrink-0">
                  <Image
                    src="/figma/chevron-down-slate.svg"
                    alt=""
                    width={16}
                    height={16}
                    className="size-[16px]"
                  />
                </span>
              </button>
            </div>
          ))}

          {/* Expanded item */}
          <div className="h-[156px] w-[736px] border-b border-[#e8edf5] shrink-0 flex flex-col items-start pb-px">
            <button
              type="button"
              className="h-[80px] w-[736px] py-[24px] flex items-center justify-between text-left"
            >
              <span className="font-display font-bold text-[18px] leading-[23.4px] text-[#0f172a] whitespace-nowrap">
                Is Learnbay compatible with full-time employment?
              </span>
              <span className="size-[32px] rounded-[16px] bg-[#2563eb] flex items-center justify-center shrink-0">
                <Image
                  src="/figma/chevron-down-white.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="size-[16px] rotate-180"
                />
              </span>
            </button>
            <div className="h-[75px] max-h-[200px] w-[736px] pb-[24px] overflow-hidden">
              <p className="w-[736px] text-[15px] leading-[25.5px] text-[#64748b]">
                {OPEN_ANSWER}
              </p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#"
        className="w-[143px] font-semibold text-[15px] leading-[25.5px] text-[#2563eb] text-right"
      >
        View more+
      </a>
    </section>
  );
}
