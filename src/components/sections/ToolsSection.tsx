import Image from "next/image";

type Tool = {
  name: string;
  category: string;
  src: string;
  /** Backing colour behind the 30px logo box, where Figma paints one. */
  box?: string;
  /** Inner crop geometry captured from the Figma image fill. */
  inner: string;
};

/** 145:1359–145:1418 — order matches the 5x3 Figma grid, row by row. */
const TOOLS: Tool[] = [
  { name: "TensorFlow", category: "ML & DL", src: "/figma/tool-tensorflow.png", box: "#000000", inner: "inset-0 size-full object-cover" },
  { name: "Jupyter", category: "Notebooks", src: "/figma/tool-jupyter.png", inner: "left-[-50%] top-0 h-full w-[200%]" },
  { name: "Excel", category: "Analytics", src: "/figma/tool-excel.png", inner: "inset-0 size-full object-cover" },
  { name: "PyTorch", category: "ML & DL", src: "/figma/tool-pytorch.png", box: "#000000", inner: "left-1/2 top-1/2 h-[25px] w-[21px] -translate-x-1/2 -translate-y-1/2 object-contain" },
  { name: "Keras", category: "ML & DL", src: "/figma/tool-keras.png", inner: "left-[-1.84%] top-[-1.84%] size-[103.69%]" },
  { name: "NumPy", category: "Data", src: "/figma/tool-numpy.png", inner: "inset-0 size-full object-cover" },
  { name: "pandas", category: "Data", src: "/figma/tool-pandas.png", inner: "left-[-5.56%] top-[-5.56%] size-[111.11%]" },
  { name: "ChatGPT", category: "GenAI", src: "/figma/tool-chatgpt.png", inner: "inset-0 size-full object-cover" },
  { name: "Midjourney", category: "GenAI", src: "/figma/tool-midjourney.png", box: "#ee4c2c", inner: "left-1/2 top-1/2 size-[25px] -translate-x-1/2 -translate-y-1/2 object-contain" },
  { name: "Matplotlib", category: "Visualization", src: "/figma/tool-matplotlib.png", box: "#fd7909", inner: "left-1/2 top-1/2 size-[25px] -translate-x-1/2 -translate-y-1/2 object-contain" },
  { name: "MongoDB", category: "Databases", src: "/figma/tool-mongodb.png", inner: "inset-0 size-full object-cover" },
  { name: "Seaborn", category: "Visualization", src: "/figma/tool-seaborn.png", box: "#00aaff", inner: "inset-0 size-full object-cover" },
  { name: "Hadoop", category: "Big Data", src: "/figma/tool-hadoop.png", box: "#000000", inner: "left-1/2 top-1/2 size-[25px] -translate-x-1/2 -translate-y-1/2 object-contain" },
  { name: "AWS", category: "Cloud", src: "/figma/tool-aws.png", inner: "inset-0 size-full object-cover" },
];

function ToolTile({ tool }: { tool: Tool }) {
  return (
    <div className="lift flex items-center justify-center gap-2.5 rounded-xl border border-[#e2e8f0] bg-white px-3 py-4 hover:border-[#cbd5e1]">
      {/* 30px outer box; the leaf keeps its own designed geometry inside it */}
      <span
        className="relative block size-[30px] shrink-0 overflow-hidden rounded-[7px]"
        style={tool.box ? { backgroundColor: tool.box } : undefined}
      >
        <Image
          src={tool.src}
          alt=""
          width={30}
          height={30}
          className={`absolute max-w-none ${tool.inner}`}
        />
      </span>
      <span className="min-w-0">
        <span className="block truncate font-display text-[15px] font-semibold leading-tight text-[#0f172a]">
          {tool.name}
        </span>
        <span className="mt-1 block truncate font-space-mono text-[9px] uppercase leading-none tracking-[0.72px] text-[#94a3b8]">
          {tool.category}
        </span>
      </span>
    </div>
  );
}

export default function ToolsSection() {
  return (
    <section className="section-y w-full bg-white">
      <div className="shell">
        <div className="reveal text-center">
          <p className="font-space-mono text-xs font-bold uppercase leading-none tracking-[0.2em] text-[#f97316]">
            Curricular Content, Languages &amp; Tools
          </p>
          <h2 className="mt-10 font-display text-section font-extrabold tracking-[-0.01em] text-[#0f172a]">
            Master the Tools{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(to right, #2563eb, #4f46e5)" }}
            >
              Employers Value
            </span>
          </h2>
          <p className="mx-auto mt-10 max-w-[572px] text-body text-[#64748b]">
            Support over 15 languages, frameworks, and platforms, from notebooks to production.
            Focus on your projects, not your syllabus.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {TOOLS.map((tool) => (
            <ToolTile key={tool.name} tool={tool} />
          ))}

          <a
            href="#"
            className="lift flex items-center justify-center rounded-xl border border-[#e2e8f0] bg-white px-3 py-4 font-display text-[15px] font-semibold text-[#0f172a] hover:border-[#cbd5e1]"
          >
            View more +
          </a>
        </div>

        <p className="mt-10 text-center font-display text-xs font-bold leading-normal">
          <span className="text-[#f97316]">+</span>{" "}
          <span className="font-space-mono uppercase tracking-[1.54px] text-[#94a3b8]">
            LangChain · CrewAI · AutoGen · LlamaIndex and more in the GenAI &amp; Agentic AI track
          </span>
        </p>
      </div>
    </section>
  );
}
