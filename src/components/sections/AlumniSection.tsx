import Image from "next/image";

const VIDEO_STORIES = [
  {
    left: 318.5,
    src: "/figma/alumni-video-1.png",
    name: "Amish Baskaran",
    role: "Data Analyst",
    contain: false,
  },
  {
    left: 899.5,
    src: "/figma/alumni-video-2.png",
    name: "Gagan Goavi",
    role: "Associate Consultant",
    contain: true,
  },
];

function VideoStory({ story }: { story: (typeof VIDEO_STORIES)[number] }) {
  return (
    <div
      className="lift group absolute top-[86.31px] h-[570.555px] w-[272.5px] rounded-[18px] overflow-hidden cursor-pointer"
      style={{
        left: story.left,
        backgroundImage:
          "linear-gradient(142.69deg, rgb(27, 48, 82) 8.486%, rgb(11, 31, 58) 91.514%)",
      }}
    >
      <div className="absolute inset-0 opacity-[0.78] overflow-hidden">
        <div className="absolute left-[-149.02px] top-0 size-[570.555px] overflow-hidden">
          <Image
            src={story.src}
            alt={story.name}
            width={571}
            height={571}
            className={
              story.contain
                ? "absolute inset-0 size-full max-w-none object-contain"
                : "absolute left-[-0.02%] top-[-0.08%] h-[101.38%] w-[81.14%] max-w-none"
            }
          />
        </div>
      </div>
      <div className="absolute left-[106.25px] top-[249.27px] size-[60px] rounded-[30px] bg-white/[0.22] border border-white/60 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-white/[0.35]">
        <span className="text-[16px] leading-[25.6px] text-white text-center">▶</span>
      </div>
      <p className="absolute left-[24.24px] top-[496.87px] font-semibold text-[18px] leading-[28.8px] text-white whitespace-nowrap">
        {story.name}
      </p>
      <p className="absolute left-[23.88px] top-[525.67px] text-[13px] leading-[20.8px] text-[#7fd8ff] whitespace-nowrap">
        {story.role}
      </p>
    </div>
  );
}

export default function AlumniSection() {
  return (
    <section className="w-[1440px] shrink-0 bg-[#f8fafc] pt-[120px] pb-[144px] flex flex-col items-center">
      <div className="w-[1280px] max-w-[1280px] px-[48px] flex flex-col items-start">
        {/* Heading */}
        <div className="reveal h-[127.25px] w-[1184px]">
          <div className="relative h-[25.25px]">
            <p className="absolute left-[520.25px] top-[8.75px] font-mono font-bold text-[11px] leading-[16.5px] tracking-[1.65px] uppercase text-[#ff8a3d] text-center whitespace-nowrap">
              Success Stories
            </p>
          </div>
          <div className="h-[102px] pt-[24px] flex flex-col items-center">
            <h2 className="font-display font-extrabold text-[52px] leading-[78px] tracking-[-2.08px] text-[#0f172a] text-center whitespace-nowrap">
              Real People, Real Impact
            </h2>
          </div>
        </div>

        {/* Story grid */}
        <div className="relative h-[657px] w-[1200px]">
          {/* Outcome card — Amish */}
          <div className="lift absolute left-[28px] top-[86.31px] h-[276.273px] w-[272.5px] rounded-[18px] bg-white border border-[#e4eaf2] hover:border-[#c7d7f0] hover:shadow-[0px_18px_40px_-12px_rgba(11,31,58,0.18)]">
            <p className="absolute left-[26.19px] top-[25.9px] font-grotesk font-bold text-[37.1px] leading-[60.8px] tracking-[-1.14px] text-[#ff8a3d] whitespace-nowrap">
              214
            </p>
            <p className="absolute left-[88.36px] top-[54px] font-grotesk font-bold text-[14.6px] leading-[24px] tracking-[-1.14px] text-[#5c6b80] whitespace-nowrap">
              % hike
            </p>
            <p className="absolute left-[26.06px] top-[102.8px] font-grotesk font-bold text-[15.9px] leading-[25.6px] text-[#0a1a33] whitespace-nowrap">
              Amish Baskaran
            </p>
            <p className="absolute left-[26.03px] top-[126.29px] text-[13px] leading-[20.8px] text-[#5c6b80] whitespace-nowrap">
              Computer Scientist · Adobe
            </p>
            <div className="absolute left-[26px] top-[159.19px] h-[55.5px] w-[218.5px] border-t border-[#eef2f8]">
              <div className="absolute left-0 top-[15.13px] w-[194px]">
                <p className="text-[12.5px] leading-[21.25px] whitespace-nowrap">
                  <span className="font-bold text-[#0a1a33]">Before:</span>
                  <span className="text-[#5c6b80]"> Backend Engineer</span>
                </p>
                <p className="text-[12.5px] leading-[21.25px] whitespace-nowrap">
                  <span className="font-bold text-[#0a1a33]">Now:</span>
                  <span className="text-[#5c6b80]">&nbsp; Data Analyst, Intervue</span>
                </p>
              </div>
            </div>
            <p className="absolute left-[25.8px] top-[226.69px] font-semibold text-[12.5px] leading-[20px] text-[#1e5fd6] whitespace-nowrap">
              3 offers · Explore →
            </p>
          </div>

          {/* Quote card — Gagan */}
          <div className="lift absolute left-[609px] top-[86.09px] h-[276.273px] w-[272.5px] rounded-[18px] bg-[#f1f5fb] border border-[#e4eaf2] hover:border-[#c7d7f0] hover:shadow-[0px_18px_40px_-12px_rgba(11,31,58,0.18)]">
            <p className="absolute left-[26.22px] top-[28.77px] w-[208px] text-[14.5px] leading-[23.2px] text-[#0a1a33]">
              The domain projects made a significant impact. I approached
              interviews with a portfolio that genuinely aligned with the
              requirements of the position.
            </p>
            <p className="absolute left-[26px] top-[169px] text-[14px] leading-[22.4px] text-[#ff8a3d] whitespace-nowrap">
              ★★★★★
            </p>
            <p className="absolute left-[25.84px] top-[204.29px] font-semibold text-[15px] leading-[24px] text-[#0a1a33] whitespace-nowrap">
              Gagan Goavi
            </p>
            <p className="absolute left-[26.24px] top-[228.29px] text-[12.5px] leading-[20px] text-[#5c6b80] whitespace-nowrap">
              Associate Consultant · Amazon
            </p>
          </div>

          {/* Quote card — Amish */}
          <div className="lift absolute left-[28px] top-[380.61px] h-[276.273px] w-[272.5px] rounded-[18px] bg-[#f1f5fb] border border-[#e4eaf2] hover:border-[#c7d7f0] hover:shadow-[0px_18px_40px_-12px_rgba(11,31,58,0.18)]">
            <p className="absolute left-[25.9px] top-[28.77px] w-[207px] text-[14.5px] leading-[23.2px] text-[#0a1a33]">
              A remarkable combination of practical projects and real-world
              artificial intelligence work it prepared me to make contributions
              from the very first day.
            </p>
            <p className="absolute left-[26.11px] top-[169.25px] text-[14px] leading-[22.4px] text-[#ff8a3d] whitespace-nowrap">
              ★★★★★
            </p>
            <p className="absolute left-[26.12px] top-[204.27px] font-semibold text-[15px] leading-[24px] text-[#0a1a33] whitespace-nowrap">
              Amish Baskaran
            </p>
            <p className="absolute left-[26.12px] top-[228.27px] text-[12.5px] leading-[20px] text-[#5c6b80] whitespace-nowrap">
              Data Analyst · Intervue
            </p>
          </div>

          {/* Outcome card — Gagan */}
          <div className="lift absolute left-[609px] top-[380.61px] h-[276.273px] w-[272.5px] rounded-[18px] bg-white border border-[#e4eaf2] hover:border-[#c7d7f0] hover:shadow-[0px_18px_40px_-12px_rgba(11,31,58,0.18)]">
            <p className="absolute left-[26.03px] top-[25.9px] font-semibold text-[38px] leading-[60.8px] tracking-[-1.14px] text-[#ff8a3d] whitespace-nowrap">
              142
            </p>
            <p className="absolute left-[89.41px] top-[55px] font-semibold text-[15px] leading-[24px] tracking-[-1.14px] text-[#5c6b80] whitespace-nowrap">
              % hike
            </p>
            <p className="absolute left-[25.82px] top-[102.8px] font-semibold text-[16px] leading-[25.6px] text-[#0a1a33] whitespace-nowrap">
              Gagan Goavi
            </p>
            <p className="absolute left-[25.9px] top-[126.3px] text-[13px] leading-[20.8px] text-[#5c6b80] whitespace-nowrap">
              Data Engineer · Amazon
            </p>
            <div className="absolute left-[26px] top-[159.19px] h-[55.5px] w-[218.5px] border-t border-[#eef2f8]">
              <div className="absolute left-0 top-[15.13px] w-[173px]">
                <p className="text-[12.5px] leading-[21.25px] whitespace-nowrap">
                  <span className="font-bold text-[#0a1a33]">Before:</span>
                  <span className="text-[#5c6b80]"> Analyst</span>
                </p>
                <p className="text-[12.5px] leading-[21.25px] text-[#5c6b80] whitespace-nowrap">
                  <span className="font-bold">Now:</span> Associate Consultant,
                  Amazon
                </p>
              </div>
            </div>
            <p className="absolute left-[26.03px] top-[226.69px] font-semibold text-[12.5px] leading-[20px] text-[#1e5fd6] whitespace-nowrap">
              View offer letter →
            </p>
          </div>

          {VIDEO_STORIES.map((story) => (
            <VideoStory key={story.name} story={story} />
          ))}
        </div>
      </div>
    </section>
  );
}
