"use client";

import Image from "next/image";
import { useState } from "react";
import { COURSE_CATALOGUE, FOOTER_COLUMNS, OFFICES } from "@/data/offices";

const SOCIALS = [
  { src: "/figma/social-facebook.png", alt: "Facebook" },
  { src: "/figma/social-twitter.png", alt: "X" },
  { src: "/figma/social-github.png", alt: "GitHub" },
  { src: "/figma/social-youtube.png", alt: "YouTube" },
  { src: "/figma/social-linkedin.png", alt: "LinkedIn" },
  { src: "/figma/social-instagram.png", alt: "Instagram" },
];

const SEO_GROUPS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Flagship Programs",
    body: "GenAI & Agentic AI Master Program, Advanced Data Science and GenAI Master Certification Program, AI Powered Cloud and DevOps Engineering Masters Certification Program, SDE Master Program Generative AI and Agentic AI",
  },
  { title: "All Courses", body: COURSE_CATALOGUE.join(", ") },
  {
    title: "AI Courses",
    body: (
      <>
        <span className="font-bold">
          Domain Specializations For Tech Professionals (With Python Coding):{" "}
        </span>
        Generative AI and Agentic AI Program — For Managers and Leaders, For Cloud and DevOps
        Professionals, For QA and Test Engineers, For Software Developers, For BFSI Professionals,
        For Healthcare &amp; Pharma Professionals, For HR Professionals, For Retail &amp; ecommerce
        Professionals, For Manufacturing &amp; supply chain Professionals
        <br />
        <span className="font-bold">
          Domain Specialization For Non Tech professionals (With No-Code / Low-Code):{" "}
        </span>
        Applied AI Practitioner Program — For Sales &amp; Marketing Professionals, For BFSI
        Professionals, For Healthcare &amp; Life Sciences Professionals, For Manufacturing &amp;
        Supply Chain Professionals, For Product Management Professionals, For Process Management
        Professionals, For Telecom Professionals
      </>
    ),
  },
  {
    title: "Data Science Courses",
    body: "Advanced Data Science and GenAI Master Certification Program, Data Science and GenAI Program",
  },
  {
    title: "Cloud Computing and DevOps Courses",
    body: (
      <>
        AI Powered Cloud and DevOps Engineering Program —{" "}
        <span className="font-bold">Domain Specialization:</span> For Network Professionals, For
        System Admins, For IT Support, For Database Admins, For QA &amp; Test Engineers
      </>
    ),
  },
  {
    title: "Analytics Courses",
    body: "Data Analytics and Business Analytics with Generative AI, Applied AI Practitioner Program",
  },
  { title: "Resources", body: "Python, AWS, Cloud Computing, DevOps, MLOps, LLMOps" },
  { title: "Projects", body: "AI Agents" },
  { title: "Career Advices", body: "Roadmaps" },
  { title: "Reports", body: "Job Reports" },
];

const LEGAL_LINKS = ["Terms & Conditions", "Refund/Cancellation policy", "Privacy Policy"];

export default function Footer() {
  const [officeIndex, setOfficeIndex] = useState(0);
  const office = OFFICES[officeIndex];

  return (
    <footer className="w-full bg-[#0f172a] pt-16 lg:pt-20">
      <div className="shell">
        {/* CTA banner */}
        <div
          className="reveal flex flex-col gap-8 overflow-hidden rounded-[28px] p-8 drop-shadow-[0_24px_30px_rgba(37,99,235,0.3)] sm:p-12 lg:flex-row lg:items-center lg:justify-between lg:p-14"
          style={{
            backgroundImage: "linear-gradient(177.64deg, #2563eb 6.7%, #7c3aed 93.3%)",
          }}
        >
          <div className="min-w-0 max-w-[540px]">
            <p className="font-mono text-eyebrow uppercase leading-4 tracking-[0.12em] text-white/65">
              Start your AI career
            </p>
            <p className="mt-2.5 font-display text-[clamp(1.75rem,1.2rem+2.2vw,2.5rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-white">
              Ready to become AI-ready?
            </p>
            <p className="mt-3 max-w-[440px] text-base leading-6 text-white/75">
              Talk to an expert and find the right program for your background, goals, and timeline.
            </p>
          </div>
          <a
            href="#"
            className="sheen group flex h-[54px] shrink-0 items-center justify-center gap-2.5 rounded-full bg-white px-8 drop-shadow-[0_8px_12px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:-translate-y-1"
          >
            <span className="whitespace-nowrap font-display text-[15px] font-extrabold text-[#2563eb]">
              Book Free Counselling
            </span>
            <Image
              src="/figma/arrow-right-blue.svg"
              alt=""
              width={14}
              height={14}
              className="size-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Link columns */}
        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-[minmax(0,288px)_repeat(4,minmax(0,1fr))] lg:gap-8">
          <div className="flex flex-col items-start gap-4">
            <span className="relative block h-[34px] w-[166px] overflow-hidden">
              <Image
                src="/figma/footer-logo.png"
                alt="Learnbay"
                width={190}
                height={95}
                className="absolute left-[-5.01%] top-[-83.92%] h-[256.57%] w-[105.26%] max-w-none object-cover"
              />
            </span>

            <div className="flex flex-col gap-3.5">
              <a href="tel:+917795687988" className="group flex items-center gap-2.5">
                <Image src="/figma/icon-phone.svg" alt="" width={24} height={24} className="size-6" />
                <span className="text-[13.5px] leading-6 text-white transition-colors group-hover:text-[#7fd8ff]">
                  +917795687988
                </span>
              </a>
              <a href="mailto:contacts@learnbay.co" className="group flex items-center gap-2.5">
                <Image src="/figma/icon-envelope.svg" alt="" width={24} height={24} className="size-6" />
                <span className="break-all text-[13.5px] leading-6 text-white transition-colors group-hover:text-[#7fd8ff]">
                  contacts@learnbay.co
                </span>
              </a>
              <div className="flex items-start gap-2.5">
                <Image src="/figma/icon-mappin.svg" alt="" width={24} height={24} className="size-6 shrink-0" />
                <p className="text-[13.5px] leading-6 text-white">
                  #1090, 1st Floor, 18th Cross Road, Sector 3, HSR Layout, Bengaluru 560102
                </p>
              </div>
            </div>

            <p className="text-[13.5px] leading-6 text-white/40">
              Enroll in Learnbay&apos;s AI-tech courses to gain high-demand skills like Gen AI,
              Agentic AI, Data Science, Cloud &amp; DevOps, SDE, and Data Analytics, with live
              classes and career support.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="flex flex-col items-start">
              <p className="font-display text-[13px] font-bold leading-5 text-white">{col.title}</p>
              <div className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-[13px] leading-5 text-white/45 transition-colors duration-200 hover:text-white"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-start lg:justify-end">
          <Image
            src="/figma/footer-app-qr.png"
            alt="Download our app on Google Play"
            width={229}
            height={73}
            className="h-[73px] w-[229px] object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        {/* Project Innovation Labs — pick a city to see its address */}
        <div className="mt-10 border-t border-white/[0.08] pt-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 flex-1">
              <div
                role="tablist"
                aria-label="Project Innovation Lab locations"
                className="flex flex-wrap items-center gap-2"
              >
                {OFFICES.map((item, i) => {
                  const active = i === officeIndex;
                  return (
                    <button
                      key={item.city}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setOfficeIndex(i)}
                      className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 transition-all duration-250 ${
                        active
                          ? "bg-white/[0.12] text-white"
                          : "text-white/60 hover:bg-white/[0.06] hover:text-white"
                      }`}
                    >
                      <Image
                        src="/figma/icon-globe-sm.svg"
                        alt=""
                        width={11}
                        height={11}
                        className="size-[11px]"
                      />
                      <span className="whitespace-nowrap text-xs leading-[18px]">{item.city}</span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-4 text-xs leading-[18px] text-white">
                Project Innovation Lab — innovate with AI at our Project Innovation Labs across
                India.
              </p>
              <p
                key={office.city}
                className="mt-1 max-w-[760px] animate-[reveal-up_0.3s_ease-out_both] text-xs leading-[18px] text-white/45"
              >
                <span className="font-semibold text-white/70">{office.city}:</span> {office.address}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              {SOCIALS.map((social) => (
                <a
                  key={social.alt}
                  href="#"
                  aria-label={social.alt}
                  className="transition-transform duration-250 hover:-translate-y-1"
                >
                  <Image
                    src={social.src}
                    alt={social.alt}
                    width={30}
                    height={30}
                    className="size-[30px] object-cover"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Legal */}
        <div className="mt-6 flex flex-col gap-4 border-t border-white/[0.08] py-6 sm:flex-row sm:items-start sm:justify-between">
          <p className="text-xs leading-[18px] text-white/30">
            © 2015-2026 Learnbay by Learnvista Pvt Ltd. All rights reserved. · NASSCOM Member
          </p>
          <div className="flex flex-col gap-1 text-xs leading-[18px] text-[#7b808a] sm:text-right">
            {LEGAL_LINKS.map((item) => (
              <a key={item} href="#" className="transition-colors hover:text-white">
                {item}
              </a>
            ))}
          </div>
        </div>

        {/* SEO directory */}
        <div className="flex flex-col gap-4 border-t border-white/[0.08] py-8">
          {SEO_GROUPS.map((group) => (
            <div key={group.title}>
              <p className="font-display text-[13px] font-bold leading-5 text-white">
                {group.title}
              </p>
              <p className="text-[13px] leading-5 text-white/45">{group.body}</p>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
