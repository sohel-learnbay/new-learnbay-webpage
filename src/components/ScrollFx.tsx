"use client";

import { useEffect } from "react";

/**
 * Drives the scroll-triggered CSS effects:
 *  - `.reveal` elements fade/rise in once, staggered within their container
 *  - `.grow-chart` columns grow every time they scroll into view
 *
 * The `.fx-ready` flag is only added once this runs, so nothing is ever hidden
 * when JS is blocked or fails. A timed failsafe reveals everything regardless.
 */
export default function ScrollFx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.documentElement;

    // Opt grid children into the reveal, staggered by position.
    document.querySelectorAll<HTMLElement>(".fx-stagger").forEach((group) => {
      [...group.children].forEach((child, i) => {
        const el = child as HTMLElement;
        el.classList.add("reveal");
        el.style.setProperty("--d", `${Math.min(i % 6, 5) * 0.07}s`);
      });
    });

    const reveals = [...document.querySelectorAll<HTMLElement>(".reveal")];
    const charts = [...document.querySelectorAll<HTMLElement>(".grow-chart")];

    root.classList.add("fx-ready");

    const revealAll = () => reveals.forEach((el) => el.classList.add("in"));

    if (!("IntersectionObserver" in window)) {
      revealAll();
      charts.forEach((el) => el.classList.add("grown"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    reveals.forEach((el) => revealObserver.observe(el));

    // Charts replay, so these stay observed rather than being unobserved.
    const growObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("grown", entry.isIntersecting);
        }
      },
      { threshold: 0.35 },
    );
    charts.forEach((el) => growObserver.observe(el));

    // Failsafe: never leave content stuck at opacity 0.
    const failsafe = window.setTimeout(revealAll, 3000);

    return () => {
      revealObserver.disconnect();
      growObserver.disconnect();
      window.clearTimeout(failsafe);
      root.classList.remove("fx-ready");
    };
  }, []);

  return null;
}
