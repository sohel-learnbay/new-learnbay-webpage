export default function AiReadyStrip() {
  return (
    <section className="w-full bg-white py-10 lg:py-[60px]">
      <div className="shell">
        <div
          className="reveal flex flex-col gap-6 overflow-hidden rounded-[18px] px-6 py-7 sm:px-9 md:flex-row md:items-center md:justify-between md:py-6"
          style={{
            backgroundImage:
              "radial-gradient(120% 260% at 90% -40%, #16386a 0%, #112c52 35%, #0b1f3a 70%)",
          }}
        >
          <div className="min-w-0">
            <p className="font-space-mono text-[11.5px] font-bold uppercase leading-[18.4px] tracking-[0.2em] text-[#7fd8ff]">
              2 minutes · free
            </p>
            <p className="mt-1.5 font-grotesk text-[clamp(1.25rem,1rem+0.9vw,1.425rem)] font-bold leading-tight tracking-[-0.02em] text-white">
              How AI-Ready Is Your Profile?
            </p>
          </div>

          <a
            href="#"
            className="sheen flex h-13 shrink-0 items-center justify-center rounded-[9px] bg-[#1e5fd6] px-6 py-4 text-center text-[15px] font-semibold leading-6 text-white drop-shadow-[0_8px_11px_rgba(30,95,214,0.26)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2a6ce6]"
          >
            Unlock My Score →
          </a>
        </div>
      </div>
    </section>
  );
}
