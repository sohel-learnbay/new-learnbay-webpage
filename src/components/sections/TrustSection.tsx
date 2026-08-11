import Image from "next/image";
import CountUp from "@/components/CountUp";

/**
 * Every hiring partner shows as its own logo — no name-in-text fallbacks.
 *
 * The `mark-*.png` files are the brand exports trimmed to their content box, so
 * each one can simply `object-contain` into its slot instead of carrying the
 * hand-tuned inner-crop percentages the padded originals needed.
 *
 * `w` is the slot width at a 30px slot height, carried over from the Figma
 * frame. It is the optical balance, not the logo's own aspect ratio: a mark
 * wider than its slot (Salesforce, Oracle) contains down to a shorter height,
 * which is what keeps a long wordmark from towering over a compact one.
 */
type Brand = { label: string; src: string; w: number };

const BRANDS: Brand[] = [
  { label: "Google", src: "/figma/mark-google.png", w: 92 },
  { label: "Microsoft", src: "/figma/mark-microsoft.png", w: 134 },
  { label: "IBM", src: "/figma/mark-ibm.png", w: 76 },
  { label: "Oracle", src: "/figma/mark-oracle.png", w: 127 },
  { label: "Salesforce", src: "/figma/mark-salesforce.png", w: 144 },
  { label: "Accenture", src: "/figma/mark-accenture.png", w: 93 },
  { label: "Flipkart", src: "/figma/mark-flipkart.png", w: 105 },
  { label: "Razorpay", src: "/figma/mark-razorpay.png", w: 127 },
  { label: "Freshworks", src: "/figma/mark-freshworks.png", w: 132 },
  { label: "Meesho", src: "/figma/mark-meesho.png", w: 128 },
];

const STATS = [
  { value: 89, suffix: "%", label: "Report career success" },
  { value: 25914, suffix: "+", label: "Careers transitioned" },
  { value: 129, suffix: "%", label: "Average salary hike" },
  { value: 450, suffix: "+", label: "Hiring partners" },
];

function MarqueeLogo({ brand, eager }: { brand: Brand; eager: boolean }) {
  return (
    <span
      className="relative block h-5.5 shrink-0 opacity-70 transition-opacity duration-300 hover:opacity-100 sm:h-7.5"
      style={{ aspectRatio: brand.w / 30 }}
    >
      <Image
        src={brand.src}
        alt={brand.label}
        fill
        sizes="160px"
        priority={eager}
        className="pointer-events-none object-contain"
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

        {/* Logo marquee — sharp through the middle, blurring out to both edges */}
        <div className="relative mt-12 lg:mt-[60px]">
          <div
            className="marquee-host overflow-hidden mask-[linear-gradient(to_right,transparent,#000_7%,#000_93%,transparent)]"
            style={{ "--marquee-duration": "19s" } as React.CSSProperties}
          >
            <div className="animate-marquee flex w-max">
              {[0, 1].map((copy) => (
                <div
                  key={copy}
                  className="flex items-center gap-10 pr-10 sm:gap-15 sm:pr-15"
                >
                  {BRANDS.map((brand) => (
                    <MarqueeLogo
                      key={`${copy}-${brand.label}`}
                      brand={brand}
                      eager={copy === 0}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/*
            Real depth-of-field rather than a plain fade: each overlay blurs the
            marquee behind it, and its own mask ramps that blur from full at the
            outer edge to nothing by the time it reaches the middle. Kept as
            siblings of the masked track — nesting a backdrop-filter inside the
            masked element makes it sample its own already-masked layer.
          */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-[24%] backdrop-blur-[5px] mask-[linear-gradient(to_right,#000,#000_18%,transparent)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-[24%] backdrop-blur-[5px] mask-[linear-gradient(to_left,#000,#000_18%,transparent)]"
          />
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
