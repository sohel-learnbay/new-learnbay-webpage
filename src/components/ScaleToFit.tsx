"use client";

import { useEffect, useRef, useState } from "react";

const DESIGN_WIDTH = 1440;

/**
 * Renders the fixed 1440px design canvas and scales it down proportionally
 * so it always fits the viewport width. The outer box mirrors the scaled
 * height so page flow and scrolling stay correct.
 */
export default function ScaleToFit({
  children,
}: {
  children: React.ReactNode;
}) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [scaledHeight, setScaledHeight] = useState<number | undefined>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const update = () => {
      const next = Math.min(1, window.innerWidth / DESIGN_WIDTH);
      setScale(next);
      // offsetHeight is the untransformed layout height.
      setScaledHeight(canvas.offsetHeight * next);
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(canvas);
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return (
    <div
      className="w-full overflow-hidden"
      style={scaledHeight ? { height: scaledHeight } : undefined}
    >
      <div
        ref={canvasRef}
        className="w-[1440px] origin-top-left"
        style={{ transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}
