"use client";

import { useEffect, useRef, useState } from "react";

/** Deterministic thousands separator — avoids any server/client ICU mismatch. */
const format = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/**
 * Counts up to `value` the first time it scrolls into view.
 *
 * The final number is rendered on the server, so it is present without JS and
 * for crawlers. An invisible in-flow sizer holds the final width while the live
 * value is painted over it out of flow — a mid-count value can be wider than
 * the final one with proportional digits, and this keeps the row from shifting.
 */
export default function CountUp({
  value,
  duration = 1600,
  className,
}: {
  value: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      setDisplay(0);
      const t0 = performance.now();
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 4); // easeOutQuart, as elsewhere
        setDisplay(Math.round(value * eased));
        if (p < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    // The bottom rootMargin arms it just before it scrolls in, so the reset to
    // zero happens off-screen rather than as a visible flash.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            start();
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px 120px 0px" },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={`relative inline-block tabular-nums ${className ?? ""}`}>
      <span aria-hidden className="invisible">
        {format(value)}
      </span>
      <span className="absolute left-1/2 top-0 -translate-x-1/2">{format(display)}</span>
    </span>
  );
}
