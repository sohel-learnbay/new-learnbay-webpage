import Image from "next/image";
import CountUp from "@/components/CountUp";

type MarqueeItem =
  | { kind: "text"; label: string }
  | {
      kind: "image";
      label: string;
      src: string;
      /** Design width at a 30px logo height — used to keep the aspect ratio fluid. */
      ratio: number;
      /** Inner crop geometry captured from the Figma image fill. */
      inner: string;
      dim?: boolean;
    };

const MARQUEE: MarqueeItem[] = [
  { kind: "text", label: "Google" },
  { kind: "text", label: "Microsoft" },
  { kind: "text", label: "Amazon" },
  { kind: "text", label: "IBM" },
  { kind: "text", label: "Adobe" },
  { kind: "image", label: "Salesforce", src: "/figma/brand-salesforce.png", ratio: 144 / 30, inner: "h-[512.82%] left-[-3.74%] top-[-203.42%] w-[106.95%]" },
  { kind: "image", label: "Oracle", src: "/figma/brand-oracle.png", ratio: 127 / 30, inner: "h-[250%] left-[-2.29%] top-[-75%] w-[104.58%]" },
  { kind: "image", label: "Accenture", src: "/figma/brand-accenture.png", ratio: 93 / 30, inner: "inset-0 size-full object-cover" },
  { kind: "image", label: "Flipkart", src: "/figma/brand-flipkart.png", ratio: 105 / 30, inner: "h-[350.68%] left-0 top-[-124.66%] w-full", dim: false },
  { kind: "image", label: "Razorpay", src: "/figma/brand-razorpay.png", ratio: 127 / 30, inner: "h-[423.14%] left-0 top-[-160.33%] w-full", dim: false },
  { kind: "image", label: "Freshworks", src: "/figma/brand-freshworks.png", ratio: 132 / 30, inner: "h-[476.19%] left-[-2.7%] top-[-192.86%] w-[108.11%]" },
  { kind: "image", label: "Meesho", src: "/figma/brand-meesho.png", ratio: 128 / 30, inner: "h-[426.67%] left-0 top-[-165%] w-full" },
  { kind: "image", label: "Google", src: "/figma/brand-google.png", ratio: 92 / 30, inner: "inset-0 size-full object-cover" },
  { kind: "image", label: "Microsoft", src: "/figma/brand-microsoft.png", ratio: 134 / 30, inner: "h-[538.46%] left-[-10.69%] top-[-220%] w-[120.69%]" },
  { kind: "text", label: "Amazon" },
  { kind: "text", label: "IBM" },
  { kind: "text", label: "Adobe" },
  { kind: "text", label: "Salesforce" },
  { kind: "text", label: "Oracle" },
  { kind: "text", label: "Accenture" },
  { kind: "text", label: "Flipkart" },
  { kind: "text", label: "Razorpay" },
  { kind: "text", label: "Freshworks" },
  { kind: "text", label: "Meesho" },
];

const STATS = [
  { value: 89, suffix: "%", label: "Report career success" },
  { value: 25914, suffix: "+", label: "Careers transitioned" },
  { value: 129, suffix: "%", label: "Average salary hike" },
  { value: 450, suffix: "+", label: "Hiring partners" },
];

function MarqueeLogo({ item, index }: { item: MarqueeItem; index: number }) {
  if (item.kind === "text") {
    return (
      <span className="shrink-0 whitespace-nowrap font-display text-lg font-extrabold leading-[30px] tracking-[-0.4px] text-[#0f172a] opacity-35 sm:text-xl">
        {item.label}
      </span>
    );
  }
  return (
    <span
      className={`relative block h-[22px] shrink-0 overflow-hidden transition-opacity duration-300 hover:opacity-100 sm:h-[30px] ${
        item.dim === false ? "" : "opacity-35"
      }`}
      style={{ aspectRatio: item.ratio }}
    >
      <Image
        src={item.src}
        alt={item.label}
        width={160}
        height={30}
        priority={index < 6}
        className={`pointer-events-none absolute max-w-none ${item.inner}`}
      />
    </span>
  );
}

export default function TrustSection() {
  return (
    <section className="section-y w-full overflow-hidden bg-white">
      <div className="shell">
        <div className="reveal text-center">
          <p className="font-mono text-eyebrow font-bold uppercase tracking-[0.15em] text-[#ff8a3d]">
            Trusted by professionals
          </p>
          <p className="mx-auto mt-3 max-w-[42ch] font-display text-lead font-medium text-[#64748b]">
            With Over 35,000 Alumni Now Employed at Leading Companies.
          </p>
        </div>

        {/* Logo marquee */}
        <div className="marquee-host mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] lg:mt-14">
          <div className="animate-marquee flex w-max">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex items-center gap-10 pr-10 sm:gap-[60px] sm:pr-[60px]"
              >
                {MARQUEE.map((item, i) => (
                  <MarqueeLogo
                    key={`${copy}-${item.label}-${i}`}
                    item={item}
                    index={copy === 0 ? i : 99}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Stat counters */}
        <div className="reveal mt-14 grid grid-cols-2 gap-x-6 gap-y-10 lg:mt-[72px] lg:grid-cols-4">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              {/* text-stat sits on the row so the suffix's 0.72em resolves
                  against the number, not against the inherited body size */}
              <p className="flex items-end justify-center gap-0.5 font-display text-stat font-extrabold tracking-[-0.04em]">
                <CountUp value={stat.value} className="text-[#0f172a]" />
                <span className="text-[0.72em] leading-[1.35] text-[#d96a18]">
                  {stat.suffix}
                </span>
              </p>
              <p className="mt-2 text-sm text-[#64748b]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
