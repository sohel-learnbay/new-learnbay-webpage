export default function AiReadyStrip() {
  return (
    <section className="w-[1440px] shrink-0 bg-white pb-[60px] flex flex-col items-center">
      <div
        className="reveal relative h-[109.53px] w-[1144px] rounded-[18px] overflow-hidden"
        style={{
          backgroundImage:
            "radial-gradient(700px 300px at 1029.6px -43.812px, rgb(22,56,106) 0%, rgb(17,44,82) 35%, rgb(11,31,58) 70%)",
        }}
      >
        <p className="absolute left-[36px] top-[calc(50%-11.65px)] -translate-y-1/2 font-space-mono font-bold text-[11.5px] leading-[18.4px] tracking-[2.3px] uppercase text-[#7fd8ff]">
          2 minutes · free
        </p>
        <p className="absolute left-[36px] top-[calc(50%+15.93px)] -translate-y-1/2 font-grotesk font-bold text-[22.8px] leading-[24.84px] tracking-[-0.46px] text-white">
          How AI-Ready Is Your Profile?
        </p>
        <a
          href="#"
          className="sheen absolute left-[914.19px] top-1/2 -translate-y-1/2 h-[52px] w-[193.81px] rounded-[9px] bg-[#1e5fd6] drop-shadow-[0px_8px_11px_rgba(30,95,214,0.26)] flex items-center justify-center font-semibold text-[15px] leading-[24px] text-white text-center transition-all duration-300 hover:bg-[#2a6ce6] hover:-translate-y-[calc(50%+2px)]"
        >
          Unlock My Score →
        </a>
      </div>
    </section>
  );
}
