"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import VideoLightbox from "@/components/VideoLightbox";

/** Explicit lg placement so the two tall video cards land in columns 2 and 4. */
type Placed = { place: string };

type OutcomeCard = Placed & {
  kind: "outcome";
  hike: string;
  name: string;
  role: string;
  before: string;
  now: string;
  cta: string;
  tone: "white" | "tint";
};

type QuoteCard = Placed & {
  kind: "quote";
  quote: string;
  name: string;
  role: string;
  tone: "white" | "tint";
};

type VideoCard = Placed & {
  kind: "video";
  src: string;
  name: string;
  role: string;
  /** YouTube id opened in the lightbox. */
  youtubeId: string;
  /** The Figma fill is a square crop offset inside the tall card. */
  contain: boolean;
};

type Card = OutcomeCard | QuoteCard | VideoCard;

const CARDS: Card[] = [
  {
    kind: "outcome",
    place: "lg:col-start-1 lg:row-start-1",
    hike: "214",
    name: "Amish Baskaran",
    role: "Computer Scientist · Adobe",
    before: "Backend Engineer",
    now: "Data Analyst, Intervue",
    cta: "3 offers · Explore →",
    tone: "white",
  },
  {
    kind: "quote",
    place: "lg:col-start-1 lg:row-start-2",
    quote:
      "A remarkable combination of practical projects and real-world artificial intelligence work — it prepared me to make contributions from the very first day.",
    name: "Amish Baskaran",
    role: "Data Analyst · Intervue",
    tone: "tint",
  },
  {
    kind: "video",
    place: "lg:col-start-2 lg:row-start-1 lg:row-span-2",
    src: "/figma/alumni-video-1.png",
    youtubeId: "oBAVbqKybCo",
    name: "Amish Baskaran",
    role: "Data Analyst",
    contain: false,
  },
  {
    kind: "quote",
    place: "lg:col-start-3 lg:row-start-1",
    quote:
      "The domain projects made a significant impact. I approached interviews with a portfolio that genuinely aligned with the requirements of the position.",
    name: "Gagan Goavi",
    role: "Associate Consultant · Amazon",
    tone: "tint",
  },
  {
    kind: "outcome",
    place: "lg:col-start-3 lg:row-start-2",
    hike: "142",
    name: "Gagan Goavi",
    role: "Data Engineer · Amazon",
    before: "Analyst",
    now: "Associate Consultant, Amazon",
    cta: "View offer letter →",
    tone: "white",
  },
  {
    kind: "video",
    place: "lg:col-start-4 lg:row-start-1 lg:row-span-2",
    src: "/figma/alumni-video-2.png",
    // TODO(learnbay): confirm — taken from the id mapped to this card in the
    // reference page you shared. Replace if this testimonial differs.
    youtubeId: "-TBQx69gCak",
    name: "Gagan Goavi",
    role: "Associate Consultant",
    contain: true,
  },
];

function VideoStory({
  card,
  onPlay,
}: {
  card: VideoCard;
  onPlay: (card: VideoCard) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onPlay(card)}
      aria-label={`Play ${card.name}'s video testimonial`}
      className={`lift group relative min-h-[380px] min-w-0 cursor-pointer overflow-hidden rounded-[18px] text-left sm:min-h-[440px] lg:min-h-0 ${card.place}`}
      style={{
        backgroundImage: "linear-gradient(142.69deg, #1b3052 8.5%, #0b1f3a 91.5%)",
      }}
    >
      <Image
        src={card.src}
        alt={card.name}
        fill
        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
        className="object-cover object-top opacity-[0.78]"
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b1f3a] to-transparent" />
      <div className="absolute left-1/2 top-1/2 flex size-15 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/[0.22] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-white/[0.35]">
        <span className="text-base text-white">▶</span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6">
        <p className="text-lg font-semibold leading-7 text-white">{card.name}</p>
        <p className="mt-1 text-[13px] leading-5 text-[#7fd8ff]">{card.role}</p>
      </div>
    </button>
  );
}

function OutcomeStory({ card }: { card: OutcomeCard }) {
  return (
    <div className={`lift flex min-w-0 flex-col rounded-[18px] border border-[#e4eaf2] bg-white p-6 hover:border-[#c7d7f0] hover:shadow-[0_18px_40px_-12px_rgba(11,31,58,0.18)] ${card.place}`}>
      <p className="flex items-baseline gap-1">
        <span className="font-grotesk text-[clamp(2rem,1.4rem+1.6vw,2.35rem)] font-bold leading-none tracking-[-0.04em] text-[#ff8a3d]">
          {card.hike}
        </span>
        <span className="font-grotesk text-[15px] font-bold tracking-[-0.04em] text-[#5c6b80]">
          % hike
        </span>
      </p>
      <p className="mt-4 font-grotesk text-base font-bold leading-6 text-[#0a1a33]">{card.name}</p>
      <p className="mt-0.5 text-[13px] leading-5 text-[#5c6b80]">{card.role}</p>
      <div className="mt-4 border-t border-[#eef2f8] pt-4">
        <p className="text-[12.5px] leading-[21.25px]">
          <span className="font-bold text-[#0a1a33]">Before:</span>{" "}
          <span className="text-[#5c6b80]">{card.before}</span>
        </p>
        <p className="text-[12.5px] leading-[21.25px]">
          <span className="font-bold text-[#0a1a33]">Now:</span>{" "}
          <span className="text-[#5c6b80]">{card.now}</span>
        </p>
      </div>
      <p className="mt-4 text-[12.5px] font-semibold leading-5 text-[#1e5fd6]">{card.cta}</p>
    </div>
  );
}

function QuoteStory({ card }: { card: QuoteCard }) {
  return (
    <div className={`lift flex min-w-0 flex-col rounded-[18px] border border-[#e4eaf2] bg-[#f1f5fb] p-6 hover:border-[#c7d7f0] hover:shadow-[0_18px_40px_-12px_rgba(11,31,58,0.18)] ${card.place}`}>
      <p className="text-[14.5px] leading-[23.2px] text-[#0a1a33]">{card.quote}</p>
      <p className="mt-auto pt-5 text-sm leading-6 text-[#ff8a3d]">★★★★★</p>
      <p className="mt-2 text-[15px] font-semibold leading-6 text-[#0a1a33]">{card.name}</p>
      <p className="mt-0.5 text-[12.5px] leading-5 text-[#5c6b80]">{card.role}</p>
    </div>
  );
}

export default function AlumniSection() {
  const [playing, setPlaying] = useState<VideoCard | null>(null);
  const close = useCallback(() => setPlaying(null), []);

  return (
    <section className="section-y w-full bg-[#f8fafc]">
      <div className="shell">
        <div className="reveal mx-auto max-w-[640px] text-center">
          <p className="font-mono text-eyebrow font-bold uppercase tracking-[0.15em] text-[#ff8a3d]">
            Success Stories
          </p>
          <h2 className="mt-5 font-display text-section font-extrabold tracking-[-0.04em] text-[#0f172a]">
            Real People, Real Impact
          </h2>
        </div>

        <div className="fx-stagger mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {CARDS.map((card, i) => {
            if (card.kind === "video")
              return <VideoStory key={i} card={card} onPlay={setPlaying} />;
            if (card.kind === "outcome") return <OutcomeStory key={i} card={card} />;
            return <QuoteStory key={i} card={card} />;
          })}
        </div>
      </div>

      <VideoLightbox
        videoId={playing?.youtubeId ?? null}
        title={playing ? `${playing.name} — ${playing.role}` : ""}
        onClose={close}
      />
    </section>
  );
}
