import Image from "next/image";

const SIDE_POSTS = [
  {
    tag: "GenAI",
    title: "RAG vs Fine-tuning: Which should you master first?",
    readTime: "5 min read",
    image: "/figma/blog-rag.jpg",
  },
  {
    tag: "Salaries",
    title: "AI salary benchmarks India 2025: What 450+ hires tell us",
    readTime: "6 min read",
    image: "/figma/blog-salary.jpg",
  },
];

export default function BlogSection() {
  return (
    <section className="w-[1440px] shrink-0 bg-[#f8fafc] py-[120px] flex flex-col items-center">
      <div className="w-[1280px] max-w-[1280px] px-[48px] flex flex-col items-start">
        {/* Heading */}
        <div className="reveal w-[462px]">
          <div className="relative h-[25.25px]">
            <div className="absolute left-0 top-[8.75px] h-[16.5px] flex items-center gap-[8px]">
              <span className="h-px w-[20px] bg-[#2563eb]" />
              <span className="font-mono font-bold text-[11px] leading-[16.5px] tracking-[1.65px] uppercase text-[#2563eb] whitespace-nowrap">
                Insights
              </span>
            </div>
          </div>
          <div className="h-[96px] pt-[24px]">
            <h2 className="font-display font-extrabold text-[48px] leading-[72px] tracking-[-1.92px] text-[#0f172a] whitespace-nowrap">
              Latest from Learnbay
            </h2>
          </div>
        </div>

        {/* Posts */}
        <div className="w-full pt-[48px]">
          <div className="relative h-[383.5px] w-full">
            {/* Featured post */}
            <a href="#" className="lift group absolute left-0 top-0 h-[383.5px] w-[716.305px] rounded-[28px] bg-white border border-[#e8edf5] hover:border-[#c9d8ef] hover:shadow-[0px_24px_50px_-16px_rgba(15,23,42,0.22)] overflow-hidden p-px flex flex-col items-start">
              <div className="relative h-[240px] w-full bg-[#0f172a] shrink-0">
                <Image
                  src="/figma/blog-hero.jpg"
                  alt=""
                  width={714}
                  height={240}
                  className="h-[240px] w-[714.305px] object-cover opacity-70 transition-all duration-500 group-hover:opacity-90 group-hover:scale-105"
                />
                <span className="absolute left-[20px] top-[202.5px] h-[23px] w-[88px] rounded-[6px] bg-[#2563eb]">
                  <span className="absolute left-[10px] top-[4px] font-mono font-bold text-[10px] leading-[15px] tracking-[0.8px] text-white whitespace-nowrap">
                    AI Careers
                  </span>
                </span>
              </div>
              <div className="p-[28px] w-full flex flex-col items-start">
                <h3 className="w-[659px] font-display font-extrabold text-[22px] leading-[27.5px] tracking-[-0.44px] text-[#0f172a] transition-colors duration-300 group-hover:text-[#2563eb]">
                  How Agentic AI is reshaping the software engineering job market
                  in 2025
                </h3>
                <div className="h-[30.5px] pt-[14px] flex items-start gap-[16px]">
                  <span className="font-mono text-[11px] leading-[16.5px] text-[#64748b] whitespace-nowrap">
                    Jun 28, 2025
                  </span>
                  <span className="font-mono text-[11px] leading-[16.5px] text-[#64748b] whitespace-nowrap">
                    · 7 min read
                  </span>
                </div>
              </div>
            </a>

            {/* Side posts */}
            <div className="absolute left-[736px] top-[68.11px] h-[315px] w-[448px] flex flex-col gap-[40px] items-start">
              {SIDE_POSTS.map((post) => (
                <a
                  href="#"
                  key={post.title}
                  className="lift group h-[135.391px] w-full rounded-[24px] bg-white border border-[#e8edf5] hover:border-[#c9d8ef] hover:shadow-[0px_18px_36px_-14px_rgba(15,23,42,0.2)] overflow-hidden p-px flex items-start"
                >
                  <div className="relative h-full w-[120px] shrink-0 bg-[#f8fafc]">
                    <Image
                      src={post.image}
                      alt=""
                      width={120}
                      height={135}
                      className="absolute inset-0 size-full max-w-none object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="h-full w-[325.695px] shrink-0 p-[20px] flex flex-col items-start">
                    <div className="relative h-[24px] w-full">
                      <p className="absolute left-0 top-[5.5px] font-mono font-bold text-[9px] leading-[13.5px] tracking-[0.9px] uppercase text-[#2563eb] whitespace-nowrap">
                        {post.tag}
                      </p>
                    </div>
                    <h4 className="pt-[8px] w-[286px] font-display font-bold text-[14px] leading-[18.2px] tracking-[-0.14px] text-[#0f172a] transition-colors duration-300 group-hover:text-[#2563eb]">
                      {post.title}
                    </h4>
                    <p className="pt-[10px] font-mono text-[10px] leading-[15px] text-[#64748b] whitespace-nowrap">
                      {post.readTime}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
