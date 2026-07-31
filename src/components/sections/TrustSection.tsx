import Image from "next/image";

type MarqueeItem =
  | { kind: "text"; label: string }
  | {
      kind: "image";
      label: string;
      src: string;
      width: number;
      /** Inner crop geometry captured from the Figma image fill. */
      inner: string;
      dim?: boolean;
    };

/** Logo track, in the order authored in Figma (145:2512). */
const MARQUEE: MarqueeItem[] = [
  { kind: "text", label: "Google" },
  { kind: "text", label: "Microsoft" },
  { kind: "text", label: "Amazon" },
  { kind: "text", label: "IBM" },
  { kind: "text", label: "Adobe" },
  {
    kind: "image",
    label: "Salesforce",
    src: "/figma/brand-salesforce.png",
    width: 144,
    inner: "h-[512.82%] left-[-3.74%] top-[-203.42%] w-[106.95%]",
  },
  {
    kind: "image",
    label: "Oracle",
    src: "/figma/brand-oracle.png",
    width: 127,
    inner: "h-[250%] left-[-2.29%] top-[-75%] w-[104.58%]",
  },
  {
    kind: "image",
    label: "Accenture",
    src: "/figma/brand-accenture.png",
    width: 93,
    inner: "inset-0 size-full object-cover",
  },
  {
    kind: "image",
    label: "Flipkart",
    src: "/figma/brand-flipkart.png",
    width: 105,
    inner: "h-[350.68%] left-0 top-[-124.66%] w-full",
    dim: false,
  },
  {
    kind: "image",
    label: "Razorpay",
    src: "/figma/brand-razorpay.png",
    width: 127,
    inner: "h-[423.14%] left-0 top-[-160.33%] w-full",
    dim: false,
  },
  {
    kind: "image",
    label: "Freshworks",
    src: "/figma/brand-freshworks.png",
    width: 132,
    inner: "h-[476.19%] left-[-2.7%] top-[-192.86%] w-[108.11%]",
  },
  {
    kind: "image",
    label: "Meesho",
    src: "/figma/brand-meesho.png",
    width: 128,
    inner: "h-[426.67%] left-0 top-[-165%] w-full",
  },
  {
    kind: "image",
    label: "Google",
    src: "/figma/brand-google.png",
    width: 92,
    inner: "inset-0 size-full object-cover",
  },
  {
    kind: "image",
    label: "Microsoft",
    src: "/figma/brand-microsoft.png",
    width: 134,
    inner: "h-[538.46%] left-[-10.69%] top-[-220%] w-[120.69%]",
  },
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
  { value: "89", suffix: "%", label: "Report career success" },
  { value: "25,914", suffix: "+", label: "Careers transitioned" },
  { value: "129", suffix: "%", label: "Average salary hike" },
  { value: "450", suffix: "+", label: "Hiring partners" },
];

function MarqueeLogo({ item, index }: { item: MarqueeItem; index: number }) {
  if (item.kind === "text") {
    return (
      <span className="opacity-35 shrink-0 font-display font-extrabold text-[20px] leading-[30px] tracking-[-0.4px] text-[#0f172a] whitespace-nowrap">
        {item.label}
      </span>
    );
  }
  return (
    <span
      className={`relative block h-[30px] shrink-0 overflow-hidden transition-opacity duration-300 hover:opacity-100 ${
        item.dim === false ? "" : "opacity-35"
      }`}
      style={{ width: item.width }}
    >
      <Image
        src={item.src}
        alt={item.label}
        width={item.width}
        height={30}
        priority={index < 6}
        className={`absolute max-w-none pointer-events-none ${item.inner}`}
      />
    </span>
  );
}

export default function TrustSection() {
  return (
    <section className="w-[1440px] shrink-0 bg-white py-[81px] overflow-hidden">
      <div className="w-full flex flex-col items-center">
        <div className="w-[1280px] max-w-[1280px] px-[48px] flex flex-col items-start">
          {/* Heading */}
          <div className="w-[1184px]">
            <div className="relative h-[25.25px] w-full">
              <p className="absolute left-1/2 -translate-x-1/2 top-[8.75px] font-mono font-bold text-[11px] leading-[16.5px] tracking-[1.65px] uppercase text-[#ff8a3d] text-center whitespace-nowrap">
                Trusted by professionals
              </p>
            </div>
            <div className="relative h-[37px] w-full">
              <p className="absolute left-1/2 -translate-x-1/2 top-[10px] font-display font-medium text-[18px] leading-[27px] text-[#64748b] text-center whitespace-nowrap">
                With Over 35,000 Alumni Now Employed at Leading Companies.
              </p>
            </div>
          </div>

          {/* Logo marquee */}
          <div className="w-[1184px] pt-[60px]">
            <div className="marquee-host h-[30px] w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              <div className="flex w-max animate-marquee">
                {[0, 1].map((copy) => (
                  <div key={copy} className="flex items-center gap-[60px] pr-[60px]">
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
          </div>

          {/* Stat counters */}
          <div className="reveal w-[1184px] pt-[72px]">
            <div className="relative h-[85px] w-full">
              {STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  className="absolute top-0 h-[85px] w-[266px] flex flex-col items-start"
                  style={{ left: i * 306 }}
                >
                  <div className="h-[56px] w-[266px] flex items-end justify-center gap-[2px]">
                    <p className="font-display font-extrabold text-[56px] leading-[56px] tracking-[-2.24px] text-[#0f172a] text-center whitespace-nowrap">
                      {stat.value}
                    </p>
                    <p className="font-display font-extrabold text-[40px] leading-[40px] tracking-[-2.24px] text-[#d96a18] text-center whitespace-nowrap">
                      {stat.suffix}
                    </p>
                  </div>
                  <div className="h-[29px] w-[266px] pt-[8px] flex flex-col items-center">
                    <p className="text-[14px] leading-[21px] text-[#64748b] text-center whitespace-nowrap">
                      {stat.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
