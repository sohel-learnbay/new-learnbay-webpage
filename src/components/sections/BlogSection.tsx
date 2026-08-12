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
    <section className="section-y w-full bg-[#f8fafc]">
      <div className="shell">
        {/* Heading */}
        <div className="reveal">
          <div className="flex items-center gap-2">
            <span className="h-px w-5 bg-[#2563eb]" />
            <span className="font-mono text-eyebrow font-bold uppercase tracking-[0.15em] text-[#2563eb]">
              Insights
            </span>
          </div>
          <h2 className="mt-5 font-display text-section font-extrabold tracking-[-0.04em] text-[#0f172a]">
            Latest from Learnbay
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-stretch">
          {/* Featured post */}
          <a
            href="#"
            className="lift group flex min-w-0 flex-col overflow-hidden rounded-[28px] border border-[#e8edf5] bg-white hover:border-[#c9d8ef] hover:shadow-[0_24px_50px_-16px_rgba(15,23,42,0.22)]"
          >
            <div className="relative aspect-[716/240] w-full overflow-hidden bg-[#0f172a]">
              <Image
                src="/figma/blog-hero.jpg"
                alt=""
                fill
                sizes="(max-width: 1024px) 92vw, 60vw"
                className="object-cover opacity-70 transition-all duration-500 group-hover:scale-105 group-hover:opacity-90"
              />
              <span className="absolute bottom-4 left-5 rounded-md bg-[#2563eb] px-2.5 py-1 font-mono text-[10px] font-bold leading-4 tracking-[0.08em] text-white">
                AI Careers
              </span>
            </div>
            <div className="p-6 sm:p-7">
              <h3 className="font-display text-[clamp(1.125rem,0.95rem+0.6vw,1.375rem)] font-extrabold leading-[1.25] tracking-[-0.02em] text-[#0f172a] transition-colors duration-300 group-hover:text-[#2563eb]">
                How Agentic AI is reshaping the software engineering job market in 2025
              </h3>
              <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                <span className="font-mono text-[11px] leading-4 text-[#64748b]">Jun 28, 2025</span>
                <span className="font-mono text-[11px] leading-4 text-[#64748b]">· 7 min read</span>
              </div>
            </div>
          </a>

          {/* Side posts */}
          <div className="flex flex-col gap-6 sm:flex-row lg:h-full lg:flex-col lg:gap-6">
            {SIDE_POSTS.map((post) => (
              <a
                href="#"
                key={post.title}
                className="lift group flex min-w-0 flex-1 overflow-hidden rounded-3xl border border-[#e8edf5] bg-white hover:border-[#c9d8ef] hover:shadow-[0_18px_36px_-14px_rgba(15,23,42,0.2)]"
              >
                <div className="relative w-[110px] shrink-0 self-stretch overflow-hidden bg-[#f8fafc] sm:w-[120px]">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1 p-5">
                  <p className="font-mono text-[9px] font-bold uppercase leading-4 tracking-[0.1em] text-[#2563eb]">
                    {post.tag}
                  </p>
                  <h4 className="mt-2 font-display text-sm font-bold leading-[18.2px] tracking-[-0.14px] text-[#0f172a] transition-colors duration-300 group-hover:text-[#2563eb]">
                    {post.title}
                  </h4>
                  <p className="mt-2.5 font-mono text-[10px] leading-4 text-[#64748b]">
                    {post.readTime}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
