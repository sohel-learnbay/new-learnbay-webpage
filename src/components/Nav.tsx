import Image from "next/image";

const NAV_LINKS = [
  { label: "Programs", hasChevron: true },
  { label: "Enterprise", hasChevron: false },
  { label: "Hire From Us", hasChevron: false },
  { label: "Blog", hasChevron: false },
];

export default function Nav() {
  return (
    <div className="absolute left-1/2 -translate-x-1/2 top-4 z-50 w-[1280px]">
      <nav className="h-[70px] rounded-[20px] border border-[#e8edf5] bg-white/75 backdrop-blur-md px-[29px] flex items-center gap-[40px] transition-shadow duration-300 hover:shadow-[0px_8px_30px_rgba(15,23,42,0.08)]">
        {/* Logo — 146x30 clip window over a 159.664x74.773 source, per design */}
        <div className="relative h-[30px] w-[146px] shrink-0 overflow-hidden">
          <Image
            src="/figma/learnbay-logo.png"
            alt="Learnbay"
            width={160}
            height={75}
            priority
            className="absolute h-[74.773px] w-[159.664px] max-w-none left-[-7.48px] top-[-23.73px] object-cover"
          />
        </div>

        <div className="flex items-center gap-[6px]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href="#"
              className="group relative h-[37px] rounded-[10px] px-[14px] py-[8px] flex items-center gap-[4px] text-[14px] font-medium leading-[21px] text-[#1e293b] whitespace-nowrap hover:bg-slate-100/70 hover:text-[#2563eb] transition-colors"
            >
              {link.label}
              <span className="pointer-events-none absolute left-[14px] right-[14px] bottom-[4px] h-[2px] origin-left scale-x-0 rounded-full bg-[#2563eb] transition-transform duration-300 group-hover:scale-x-100" />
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

        <div className="ml-auto flex items-center gap-[12px]">
          <a
            href="#"
            className="text-[14px] font-semibold leading-[21px] text-[#0f172a] whitespace-nowrap"
          >
            Log in
          </a>
          <a
            href="#"
            className="sheen group/cta h-[41px] w-[142px] rounded-[999px] bg-[#2563eb] shadow-[0px_4px_8px_0px_rgba(37,99,235,0.3)] flex items-center justify-center gap-[6px] text-[14px] font-semibold leading-[21px] text-white whitespace-nowrap hover:bg-[#1d4fd7] hover:shadow-[0px_8px_18px_0px_rgba(37,99,235,0.45)] transition-all duration-300"
          >
            Get Started
            <span className="relative size-[13px] shrink-0 transition-transform duration-300 group-hover/cta:translate-x-1">
              <span className="absolute inset-[20.82%_20.81%_20.84%_20.85%]">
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
      </nav>
    </div>
  );
}
