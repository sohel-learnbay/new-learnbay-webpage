"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const FEATURES = [
  { icon: "/figma/colab-icon-terminal.svg", label: "Prompt Engineering Lab" },
  {
    icon: "/figma/colab-icon-branch.svg",
    label: "Agent Orchestration Workshop",
  },
  {
    icon: "/figma/colab-icon-box.svg",
    label: "Deploy to production with AWS / GCP",
  },
];

const FRAMEWORKS = [
  { src: "/figma/fw-langchain.svg", alt: "LangChain", ratio: 122.219 / 22.117 },
  {
    src: "/figma/fw-llamaindex.svg",
    alt: "LlamaIndex",
    ratio: 135.594 / 20.664,
  },
  { src: "/figma/fw-crewai.svg", alt: "CrewAI", ratio: 82.93 / 28.438 },
  { src: "/figma/fw-openai.png", alt: "OpenAI", ratio: 108.031 / 29.367 },
];

const PIPELINE = [
  {
    icon: "/figma/step-prompt.svg",
    label: "Prompt",
    accent: "#2563eb",
    border: "rgba(37,99,235,0.19)",
  },
  {
    icon: "/figma/step-model.svg",
    label: "Model",
    accent: "#7c3aed",
    border: "rgba(124,58,237,0.19)",
  },
  {
    icon: "/figma/step-agent.svg",
    label: "Agent",
    accent: "#06b6d4",
    border: "rgba(6,182,212,0.19)",
  },
  {
    icon: "/figma/step-output.svg",
    label: "Output",
    accent: "#10b981",
    border: "rgba(16,185,129,0.19)",
  },
  {
    icon: "/figma/step-deploy.svg",
    label: "Deploy",
    accent: "#f59e0b",
    border: "rgba(245,158,11,0.19)",
  },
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
  const [lines, setLines] = useState(0);
  const [running, setRunning] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const pipelineRef = useRef<HTMLDivElement>(null);
  /** Cleared the moment someone picks a stage — their choice outranks the loop. */
  const [autoPlay, setAutoPlay] = useState(true);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  /**
   * Walk the stages on their own, Prompt → Deploy, looping.
   *
   * Driven off an IntersectionObserver rather than mount so the sequence is
   * actually on screen when it plays — this section sits well down the page,
   * and a loop that ran on load would be over before anyone scrolled to it.
   */
  useEffect(() => {
    const el = pipelineRef.current;
    if (!el || !autoPlay) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => {
      if (timer) clearInterval(timer);
      timer = undefined;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !timer) {
          timer = setInterval(
            () => setActiveStep((step) => (step + 1) % PIPELINE.length),
            900,
          );
        } else if (!entry.isIntersecting) {
          stop();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      stop();
    };
  }, [autoPlay]);

  const run = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setLines(0);
    setRunning(true);
    RUN_LOG.forEach((_, i) => {
      timers.current.push(
        setTimeout(
          () => {
            setLines(i + 1);
            if (i === RUN_LOG.length - 1) setRunning(false);
          },
          420 * (i + 1),
        ),
      );
    });
  };

  return (
    <section className="section-y w-full bg-[#f8fafc]">
      <div className="shell">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
          {/* Left column */}
          <div className="reveal min-w-0">
            <div className="flex items-center gap-2.5">
              <span
                className="flex size-[22px] shrink-0 items-center justify-center rounded-[7px] drop-shadow-[0_2px_4px_rgba(37,99,235,0.3)]"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)",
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
              <span className="font-mono text-[10px] leading-4 tracking-[0.5px] text-[#94a3b8]">
                Build • Test • Deploy AI
              </span>
            </div>

            <h2
              className="mt-6 bg-clip-text font-display text-section font-extrabold tracking-[-0.04em] text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(99.61deg, #355ceb 14%, #584bec 34%)",
              }}
            >
              AI Co-Lab
            </h2>

            <p className="mt-4 font-mono text-[10px] font-bold leading-4 tracking-[0.5px] text-[#94a3b8]">
              Build AI instead of just studying it.
            </p>

            <p className="mt-5 max-w-[52ch] text-lead text-[#64748b]">
              Hands-on AI workspace where you ship production-grade projects
              using real frameworks - LangChain, LlamaIndex, CrewAI, AutoGen,
              and more.
            </p>

            <div className="mt-9 flex flex-col gap-3.5">
              {FEATURES.map((feature) => (
                <div
                  key={feature.label}
                  className="group flex items-center gap-3.5"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[rgba(37,99,235,0.1)] transition-all duration-300 group-hover:scale-110 group-hover:bg-[rgba(37,99,235,0.18)]">
                    <Image
                      src={feature.icon}
                      alt=""
                      width={16}
                      height={16}
                      className="size-4"
                    />
                  </span>
                  <span className="text-[15px] font-semibold leading-6 text-[#0f172a] transition-colors duration-300 group-hover:text-[#2563eb]">
                    {feature.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              {FRAMEWORKS.map((fw) => (
                <span
                  key={fw.alt}
                  className="relative block h-5 shrink-0 opacity-80 transition-opacity duration-300 hover:opacity-100 sm:h-[22px]"
                  style={{ aspectRatio: fw.ratio }}
                >
                  <Image
                    src={fw.src}
                    alt={fw.alt}
                    fill
                    sizes="140px"
                    className="object-contain"
                  />
                </span>
              ))}
            </div>
          </div>

          {/* Terminal */}
          <div className="flex w-full min-w-0 flex-col overflow-hidden rounded-3xl border border-[rgba(255,255,255,0.06)] bg-[#0d1117] p-px shadow-[0_44px_110px_rgba(15,23,42,0.38)]">
            <div className="flex items-center gap-2 border-b border-[rgba(255,255,255,0.05)] bg-[#161b22] px-4 py-3.5 sm:px-5">
              <span className="size-2.5 shrink-0 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 shrink-0 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 shrink-0 rounded-full bg-[#28c840]" />
              <span className="ml-2 truncate font-mono text-[11px] leading-4 text-white/30">
                learnbay — AI Co-Lab Terminal
              </span>
            </div>

            <div className="flex flex-col p-4 sm:p-6">
              <p className="font-mono text-[11px] leading-4 text-white/30">
                {"// Describe what you want to build"}
              </p>
              <div className="mt-2 rounded-xl border border-[rgba(37,99,235,0.25)] bg-[rgba(37,99,235,0.1)] px-4 py-3.5 transition-colors duration-300 hover:border-[rgba(37,99,235,0.5)]">
                <p className="font-mono text-[12px] leading-[20.8px] text-[#7dd3fc] sm:text-[13px]">
                  &gt; Build a RAG pipeline with LangChain and OpenAI, ingest
                  PDF docs, and expose a FastAPI endpoint
                  <span className="animate-caret ml-0.5 inline-block w-[7px] border-b-2 border-[#7dd3fc] align-middle" />
                </p>
              </div>

              {/* Pipeline */}
              <div
                ref={pipelineRef}
                className="mt-5 flex items-center gap-1.5"
                role="tablist"
                aria-label="Co-Lab pipeline stages"
              >
                {PIPELINE.map((step, i) => {
                  const active = i === activeStep;
                  return (
                    <div
                      key={step.label}
                      className="flex min-w-0 flex-1 items-center gap-1.5"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          setAutoPlay(false);
                          setActiveStep(i);
                        }}
                        className="flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 transition-all duration-300 hover:-translate-y-0.5 sm:px-3"
                        style={{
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
                          className="size-3.5 shrink-0"
                        />
                        <span
                          className="truncate font-mono text-[8px] leading-[13.5px] tracking-[0.04em] transition-colors duration-300 sm:text-[9px]"
                          style={{
                            color: active
                              ? step.accent
                              : "rgba(255,255,255,0.4)",
                          }}
                        >
                          {step.label}
                        </span>
                      </button>
                      {i < PIPELINE.length - 1 && (
                        <span
                          className="hidden h-px w-3 shrink-0 transition-colors duration-300 sm:block"
                          style={{
                            backgroundColor:
                              i < activeStep
                                ? step.accent
                                : "rgba(255,255,255,0.1)",
                          }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Output */}
              <div className="mt-5 flex min-h-[120px] flex-col overflow-hidden rounded-xl bg-black/30 px-4 py-4 sm:px-5">
                <p className="font-mono text-[11px] leading-4 text-white/25">
                  {"// Output"}
                </p>
                {lines === 0 ? (
                  <p className="mt-2.5 font-mono text-xs leading-[18px] text-white/20">
                    Click Run to execute…
                  </p>
                ) : (
                  <div className="mt-1.5 flex flex-col">
                    {RUN_LOG.slice(0, lines).map((line) => (
                      <p
                        key={line.text}
                        className={`animate-[reveal-up_0.25s_ease-out_both] font-mono text-[11px] leading-[18px] sm:text-xs ${TONE_CLASS[line.tone]}`}
                      >
                        {line.text}
                      </p>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={run}
                disabled={running}
                className="sheen mt-4 flex h-11 cursor-pointer items-center justify-center gap-2 self-start rounded-xl px-6 drop-shadow-[0_8px_12px_rgba(37,99,235,0.3)] transition-all duration-300 hover:-translate-y-0.5 disabled:translate-y-0 disabled:cursor-wait disabled:opacity-70"
                style={{
                  backgroundImage:
                    "linear-gradient(176.5deg, #2563eb 7.38%, #7c3aed 92.62%)",
                }}
              >
                <Image
                  src="/figma/icon-sparkle-run.svg"
                  alt=""
                  width={14}
                  height={14}
                  className={`size-3.5 shrink-0 ${running ? "animate-spin" : ""}`}
                />
                <span className="whitespace-nowrap font-mono text-[13px] font-bold leading-5 text-white">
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
