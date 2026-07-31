"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const FEATURES = [
  { icon: "/figma/colab-icon-terminal.svg", label: "Prompt Engineering Lab" },
  { icon: "/figma/colab-icon-branch.svg", label: "Agent Orchestration Workshop" },
  { icon: "/figma/colab-icon-box.svg", label: "Deploy to production with AWS / GCP" },
];

const FRAMEWORKS = [
  { src: "/figma/fw-langchain.svg", alt: "LangChain", width: 122.219, height: 22.117 },
  { src: "/figma/fw-llamaindex.svg", alt: "LlamaIndex", width: 135.594, height: 20.664 },
  { src: "/figma/fw-crewai.svg", alt: "CrewAI", width: 82.93, height: 28.438 },
  { src: "/figma/fw-openai.png", alt: "OpenAI", width: 108.031, height: 29.367 },
];

const PIPELINE = [
  { icon: "/figma/step-prompt.svg", label: "Prompt", accent: "#2563eb", border: "rgba(37,99,235,0.19)", width: 61.641 },
  { icon: "/figma/step-model.svg", label: "Model", accent: "#7c3aed", border: "rgba(124,58,237,0.19)", width: 55.703 },
  { icon: "/figma/step-agent.svg", label: "Agent", accent: "#06b6d4", border: "rgba(6,182,212,0.19)", width: 55.703 },
  { icon: "/figma/step-output.svg", label: "Output", accent: "#10b981", border: "rgba(16,185,129,0.19)", width: 61.641 },
  { icon: "/figma/step-deploy.svg", label: "Deploy", accent: "#f59e0b", border: "rgba(245,158,11,0.19)", width: 61.641 },
];

/** Scripted demo log — illustrative of an AI Co-Lab run, not a live execution. */
const RUN_LOG = [
  { text: "› loading documents from /data/handbook.pdf …", tone: "muted" },
  { text: "✓ 148 chunks embedded → pgvector", tone: "ok" },
  { text: "✓ retriever chain built (LangChain + OpenAI)", tone: "ok" },
  { text: "✓ FastAPI endpoint live on :8000/query", tone: "ok" },
  { text: "Run complete in 3.4s", tone: "accent" },
] as const;

const TONE_CLASS: Record<string, string> = {
  muted: "text-white/40",
  ok: "text-[#10b981]",
  accent: "text-[#7dd3fc]",
};

export default function CoLabSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [lines, setLines] = useState<number>(0);
  const [running, setRunning] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const run = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setLines(0);
    setRunning(true);

    RUN_LOG.forEach((_, i) => {
      timers.current.push(
        setTimeout(() => {
          setLines(i + 1);
          if (i === RUN_LOG.length - 1) setRunning(false);
        }, 420 * (i + 1)),
      );
    });
  };

  return (
    <section className="w-[1440px] shrink-0 bg-[#f8fafc] py-[120px] flex flex-col items-center">
      <div className="relative w-[1280px] max-w-[1280px] h-[503.633px]">
        {/* Left column */}
        <div className="reveal absolute left-[48px] top-0 flex flex-col items-start">
          <div className="h-[22px] w-[362px] flex items-center gap-[10px]">
            <span
              className="size-[22px] rounded-[7px] drop-shadow-[0px_2px_4px_rgba(37,99,235,0.3)] flex items-center justify-center shrink-0"
              style={{
                backgroundImage:
                  "linear-gradient(135deg, rgb(37, 99, 235) 0%, rgb(124, 58, 237) 100%)",
              }}
            >
              <Image
                src="/figma/colab-eyebrow.svg"
                alt=""
                width={11}
                height={11}
                className="size-[11px]"
              />
            </span>
            <span className="font-mono text-[10px] leading-[15px] tracking-[0.5px] text-[#94a3b8] whitespace-nowrap">
              Build • Test • Deploy AI
            </span>
          </div>

          <div className="py-[24px]">
            <h2
              className="w-[502px] font-display font-extrabold text-[52px] leading-[54.6px] tracking-[-2.08px] bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(99.61deg, rgb(53, 92, 235) 13.715%, rgb(88, 75, 236) 34.038%)",
              }}
            >
              AI Co-Lab
            </h2>
          </div>

          <p className="font-mono font-bold text-[10px] leading-[15px] tracking-[0.5px] text-[#94a3b8] whitespace-nowrap">
            Build AI instead of just studying it.
          </p>

          <p className="pt-[20px] w-[502px] text-[17px] leading-[28.9px] text-[#64748b]">
            A practical AI workspace designed for deploying production-level
            projects using real frameworks such as LangChain, LlamaIndex, CrewAI,
            AutoGen, and more.
          </p>

          <div className="pt-[36px] w-[501.813px] flex flex-col gap-[14px]">
            {FEATURES.map((feature) => (
              <div
                key={feature.label}
                className="group h-[36px] flex items-center gap-[14px]"
              >
                <span className="size-[36px] rounded-[10px] bg-[rgba(37,99,235,0.1)] flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-[rgba(37,99,235,0.18)] group-hover:scale-110">
                  <Image
                    src={feature.icon}
                    alt=""
                    width={16}
                    height={16}
                    className="size-[16px]"
                  />
                </span>
                <span className="font-semibold text-[15px] leading-[22.5px] text-[#0f172a] whitespace-nowrap transition-colors duration-300 group-hover:text-[#2563eb]">
                  {feature.label}
                </span>
              </div>
            ))}
          </div>

          <div className="pt-[36px] flex items-center gap-[17.734px]">
            {FRAMEWORKS.map((fw) => (
              <Image
                key={fw.alt}
                src={fw.src}
                alt={fw.alt}
                width={Math.round(fw.width)}
                height={Math.round(fw.height)}
                className="shrink-0 max-w-none opacity-80 transition-opacity duration-300 hover:opacity-100"
                style={{ width: fw.width, height: fw.height }}
              />
            ))}
          </div>
        </div>

        {/* Terminal */}
        <div className="absolute left-[629.8px] top-[18.52px] w-[602.188px] h-[466.594px] rounded-[24px] bg-[#0d1117] border border-[rgba(255,255,255,0.06)] shadow-[0px_40px_100px_0px_rgba(15,23,42,0.25)] overflow-hidden p-px flex flex-col items-start">
          <div className="h-[46px] w-[600.188px] bg-[#161b22] border-b border-[rgba(255,255,255,0.05)] px-[20px] pt-[14px] pb-[15px] flex items-center gap-[8px] shrink-0">
            <span className="size-[10px] rounded-[5px] bg-[#ff5f57]" />
            <span className="size-[10px] rounded-[5px] bg-[#febc2e]" />
            <span className="size-[10px] rounded-[5px] bg-[#28c840]" />
            <span className="pl-[8px] font-mono text-[11px] leading-[16.5px] text-white/30 whitespace-nowrap">
              learnbay — AI Co-Lab Terminal
            </span>
          </div>

          <div className="h-[419.594px] w-[600.188px] p-[24px] flex flex-col items-start">
            <p className="font-mono text-[11px] leading-[16.5px] text-white/30 whitespace-nowrap">
              {"// Describe what you want to build"}
            </p>
            <div className="pt-[8px] w-[552.188px]">
              <div className="h-[71.594px] rounded-[12px] bg-[rgba(37,99,235,0.1)] border border-[rgba(37,99,235,0.25)] relative transition-colors duration-300 hover:border-[rgba(37,99,235,0.5)]">
                <p className="absolute left-[19px] top-[15px] w-[515px] font-mono text-[13px] leading-[20.8px] text-[#7dd3fc]">
                  &gt; Build a RAG pipeline with LangChain and OpenAI, ingest PDF
                  docs, and expose a FastAPI endpoint
                  <span className="animate-caret ml-[2px] inline-block w-[7px] align-middle border-b-2 border-[#7dd3fc]" />
                </p>
              </div>
            </div>

            {/* Pipeline — click a stage to focus it */}
            <div
              className="pt-[20px] w-[552.188px] flex items-center gap-[6px]"
              role="tablist"
              aria-label="Co-Lab pipeline stages"
            >
              {PIPELINE.map((step, i) => {
                const active = i === activeStep;
                return (
                  <div key={step.label} className="flex items-center gap-[6px] shrink-0">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveStep(i)}
                      className="h-[55.5px] rounded-[12px] px-[13px] py-[11px] flex flex-col items-center gap-[6px] cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                      style={{
                        width: step.width,
                        border: `1px solid ${active ? step.accent : step.border}`,
                        backgroundColor: active
                          ? `color-mix(in srgb, ${step.accent} 16%, transparent)`
                          : "rgba(255,255,255,0.04)",
                        boxShadow: active
                          ? `0 6px 18px -8px ${step.accent}`
                          : "none",
                      }}
                    >
                      <Image
                        src={step.icon}
                        alt=""
                        width={14}
                        height={14}
                        className="size-[14px] shrink-0"
                      />
                      <span
                        className="font-mono text-[9px] leading-[13.5px] tracking-[0.54px] whitespace-nowrap transition-colors duration-300"
                        style={{ color: active ? step.accent : "rgba(255,255,255,0.4)" }}
                      >
                        {step.label}
                      </span>
                    </button>
                    {i < PIPELINE.length - 1 && (
                      <span
                        className="h-px w-[12px] shrink-0 transition-colors duration-300"
                        style={{
                          backgroundColor:
                            i < activeStep ? step.accent : "rgba(255,255,255,0.1)",
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Output */}
            <div className="pt-[20px] w-[552.188px]">
              <div className="h-[120px] min-h-[120px] rounded-[12px] bg-black/30 px-[20px] py-[16px] flex flex-col items-start overflow-hidden">
                <p className="font-mono text-[11px] leading-[16.5px] text-white/25 whitespace-nowrap">
                  {"// Output"}
                </p>
                {lines === 0 ? (
                  <p className="pt-[10px] font-mono text-[12px] leading-[18px] text-white/20 whitespace-nowrap">
                    Click Run to execute…
                  </p>
                ) : (
                  <div className="pt-[6px] flex flex-col">
                    {RUN_LOG.slice(0, lines).map((line) => (
                      <p
                        key={line.text}
                        className={`font-mono text-[12px] leading-[18px] whitespace-nowrap animate-[reveal-up_0.25s_ease-out_both] ${TONE_CLASS[line.tone]}`}
                      >
                        {line.text}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="pt-[16px]">
              <button
                type="button"
                onClick={run}
                disabled={running}
                className="sheen h-[43.5px] rounded-[12px] px-[24px] py-[12px] flex items-center gap-[8px] drop-shadow-[0px_8px_12px_rgba(37,99,235,0.3)] transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:translate-y-0 cursor-pointer disabled:cursor-wait"
                style={{
                  backgroundImage:
                    "linear-gradient(176.5deg, rgb(37, 99, 235) 7.38%, rgb(124, 58, 237) 92.62%)",
                }}
              >
                <Image
                  src="/figma/icon-sparkle-run.svg"
                  alt=""
                  width={14}
                  height={14}
                  className={`size-[14px] shrink-0 ${running ? "animate-spin" : ""}`}
                />
                <span className="font-mono font-bold text-[13px] leading-[19.5px] text-white text-center whitespace-nowrap">
                  {running ? "Running…" : "Run in Co-Lab"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
