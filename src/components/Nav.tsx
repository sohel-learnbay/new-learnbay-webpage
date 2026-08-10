"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Programs", hasChevron: true },
  { label: "Enterprise", hasChevron: false },
  { label: "Hire From Us", hasChevron: false },
  { label: "Blog", hasChevron: false },
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Lift the bar off the page once it starts overlapping content.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Close on Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-3 z-50 sm:top-4">
      <div className="shell-wide">
        <nav className={`relative flex h-16 items-center gap-6 rounded-2xl border border-[#e8edf5] px-4 backdrop-blur-md transition-[background-color,box-shadow] duration-300 sm:h-[70px] sm:rounded-[20px] sm:px-6 lg:gap-10 lg:px-[29px] ${
            scrolled
              ? "bg-white/90 shadow-[0_10px_34px_rgba(15,23,42,0.10)]"
              : "bg-white/80 hover:shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
          }`}>
          {/* Logo — 146x30 clip window over a 159.664x74.773 source, per design */}
          <Link
            href="/"
            aria-label="Learnbay — go to homepage"
            className="relative block h-[26px] w-[126px] shrink-0 overflow-hidden rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563eb] sm:h-[30px] sm:w-[146px]"
          >
            <Image
              src="/figma/learnbay-logo.png"
              alt="Learnbay"
              width={160}
              height={75}
              priority
              className="absolute left-[-5.12%] top-[-79.1%] h-[249.24%] w-[109.36%] max-w-none object-cover"
            />
          </Link>

          {/* Desktop links */}
          <div className="hidden items-center gap-1.5 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href="#"
                className="group relative flex h-[37px] items-center gap-1 whitespace-nowrap rounded-[10px] px-3.5 py-2 text-sm font-medium leading-[21px] text-[#1e293b] transition-colors hover:bg-slate-100/70 hover:text-[#2563eb]"
              >
                {link.label}
                <span className="pointer-events-none absolute inset-x-3.5 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-[#2563eb] transition-transform duration-300 group-hover:scale-x-100" />
                {link.hasChevron && (
                  <span className="relative size-[13px] shrink-0">
                    <span className="absolute left-1/4 right-1/4 top-[37.5%] bottom-[37.5%]">
                      <Image
                        src="/figma/chevron-down.svg"
                        alt=""
                        width={8}
                        height={5}
                        className="absolute inset-[-16.67%_-8.33%] block size-full max-w-none transition-transform duration-300 group-hover:rotate-180"
                      />
                    </span>
                  </span>
                )}
              </a>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="ml-auto hidden items-center gap-3 lg:flex">
            <a
              href="#"
              className="whitespace-nowrap text-sm font-semibold leading-[21px] text-[#0f172a] transition-colors hover:text-[#2563eb]"
            >
              Log in
            </a>
            <a
              href="#"
              className="sheen group/cta flex h-[41px] w-[142px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#2563eb] text-sm font-semibold leading-[21px] text-white shadow-[0_4px_8px_rgba(37,99,235,0.3)] transition-all duration-300 hover:bg-[#1d4fd7] hover:shadow-[0_8px_18px_rgba(37,99,235,0.45)]"
            >
              Get Started
              <span className="relative size-[13px] shrink-0 transition-transform duration-300 group-hover/cta:translate-x-1">
                <span className="absolute inset-[20.82%]">
                  <Image
                    src="/figma/arrow-right-white.svg"
                    alt=""
                    width={9}
                    height={9}
                    className="absolute inset-[-7.14%] block size-full max-w-none"
                  />
                </span>
              </span>
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-auto flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#e8edf5] bg-white text-[#0f172a] lg:hidden"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full rounded-full bg-current transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-0.5 w-full rounded-full bg-current transition-all duration-300 ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </nav>

        {/* Mobile drawer */}
        <div
          id="mobile-nav"
          aria-hidden={!open}
          className={`overflow-hidden rounded-2xl transition-[max-height,opacity,margin,visibility] duration-300 ease-out lg:hidden ${
            open
              ? "visible mt-2 max-h-[calc(100dvh-6rem)] opacity-100"
              : "invisible mt-0 max-h-0 opacity-0"
          }`}
        >
          <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain rounded-2xl border border-[#e8edf5] bg-white/95 p-3 shadow-[0_18px_40px_-16px_rgba(15,23,42,0.25)] backdrop-blur-md">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href="#"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-[15px] font-medium text-[#1e293b] transition-colors hover:bg-slate-100"
                  >
                    {link.label}
                    {link.hasChevron && (
                      <Image
                        src="/figma/chevron-down.svg"
                        alt=""
                        width={10}
                        height={6}
                        className="opacity-60"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 flex flex-col gap-2 border-t border-[#e8edf5] pt-3">
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-[15px] font-semibold text-[#0f172a] transition-colors hover:bg-slate-100"
              >
                Log in
              </a>
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#2563eb] text-[15px] font-semibold text-white shadow-[0_4px_8px_rgba(37,99,235,0.3)]"
              >
                Get Started
                <Image
                  src="/figma/arrow-right-white.svg"
                  alt=""
                  width={10}
                  height={10}
                  className="size-2.5"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
