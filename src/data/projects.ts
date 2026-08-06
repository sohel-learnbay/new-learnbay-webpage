export type Project = {
  title: string;
  inspiredBy: string;
  logo: string;
  /** Inner crop geometry captured from the Figma image fill (145:1018). */
  logoInner?: string;
  category: string;
  description: string;
  tools: string[];
  outcome: string;
  terminal: {
    /** Window title in the terminal chrome (145:1066). */
    file: string;
    /** Command after the `>` prompt (145:1069). */
    command: string;
    status: string;
  };
};

/**
 * Only the first entry is specified end-to-end in Figma (145:1035–145:1085);
 * the rest follow the same card contract so every tab has a full panel.
 */
export const PROJECTS: Project[] = [
  {
    title: "Social Media Feed System",
    inspiredBy: "Inspired by X / Twitter",
    logo: "/figma/proj-x.png",
    category: "Social Platforms",
    description:
      "A real-time notification feed management system — lightning-fast updates and access under high-volume data loads, every second.",
    tools: ["Python", "Git"],
    outcome: "Effective data sharding and caching technique implementation.",
    terminal: {
      file: "learnbay — xtwitter-project",
      command: "python feed_engine.py --shards 8 --cache redis",
      status: "Feed live · sharded",
    },
  },
  {
    title: "Hotel Room Booking System",
    inspiredBy: "Inspired by OYO",
    logo: "/figma/proj-oyo.png",
    category: "Travel & Hospitality",
    description:
      "An inventory and pricing engine that holds rooms under contention, prices them dynamically, and settles bookings without double-allocation.",
    tools: ["Python", "PostgreSQL"],
    outcome: "Concurrency-safe inventory locking with dynamic pricing.",
    terminal: {
      file: "learnbay — oyo-booking",
      command: "python pricing_engine.py --city blr --surge auto",
      status: "Inventory locked · priced",
    },
  },
  {
    title: "Food Ordering Platform",
    inspiredBy: "Inspired by Swiggy",
    logo: "/figma/proj-swiggy.png",
    category: "Marketplaces",
    description:
      "A demand-forecasting and dispatch pipeline that matches live orders to riders while keeping delivery estimates honest at peak hours.",
    tools: ["Python", "Kafka"],
    outcome: "ETA prediction and rider-matching under peak-hour load.",
    terminal: {
      file: "learnbay — swiggy-dispatch",
      command: "python dispatch.py --zone hsr --model eta_v3",
      status: "Dispatch live · matched",
    },
  },
  {
    title: "Content Streaming Service",
    inspiredBy: "Inspired by Netflix",
    logo: "/figma/proj-netflix.png",
    category: "Recommendations",
    description:
      "A recommendation stack that blends watch history and embeddings to rank a personalised catalogue for every profile on the account.",
    tools: ["Python", "PyTorch"],
    outcome: "Hybrid collaborative and content-based ranking at scale.",
    terminal: {
      file: "learnbay — stream-recsys",
      command: "python rank.py --profiles 4 --embed openai",
      status: "Ranking served · cached",
    },
  },
  {
    title: "End-to-End Shopping Cart",
    inspiredBy: "Inspired by Flipkart",
    logo: "/figma/proj-flipkart.png",
    logoInner: "h-[111.52%] left-[-5.56%] top-[-5.58%] w-[111.11%]",
    category: "E-commerce",
    description:
      "A checkout flow that survives flash sales — cart state, stock reservation, and payment retries stay consistent when traffic spikes.",
    tools: ["Python", "Redis"],
    outcome: "Idempotent checkout with reliable stock reservation.",
    terminal: {
      file: "learnbay — cart-checkout",
      command: "python checkout.py --sale flash --retries idempotent",
      status: "Checkout stable · consistent",
    },
  },
  {
    title: "Property Booking System",
    inspiredBy: "Inspired by MakeMyTrip",
    logo: "/figma/proj-makemytrip.png",
    category: "Search & Ranking",
    description:
      "A multi-supplier search layer that fans out to property feeds, reconciles conflicting availability, and ranks results by intent.",
    tools: ["Python", "Elasticsearch"],
    outcome: "Federated supplier search with intent-ranked results.",
    terminal: {
      file: "learnbay — property-search",
      command: "python search.py --suppliers 12 --rank intent",
      status: "Search live · reconciled",
    },
  },
];

/** Outcome pillars in the dark closing strip (145:1093–145:1112). */
export const PROJECT_PILLARS = [
  { glyph: "⚒", bg: "rgba(37,99,235,0.2)", color: "#93b4f8", lines: ["Practical", "Skills"] },
  { glyph: "↻", bg: "rgba(249,115,22,0.18)", color: "#fdba74", lines: ["Project", "Life Cycle"] },
  { glyph: "⚑", bg: "rgba(16,185,129,0.16)", color: "#6ee7b7", lines: ["Lead a", "Team"] },
  { glyph: "◈", bg: "rgba(124,58,237,0.2)", color: "#c4b5fd", lines: ["Industry", "Knowledge"] },
];
