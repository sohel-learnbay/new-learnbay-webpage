export type PersonaId = "techie" | "non-tech" | "leader";

export type Role = {
  id: string;
  /** Shown in the Career Outcomes list. */
  title: string;
  /**
   * Headline on the persona card. The design writes these as a transition
   * ("Level up from developer to AI engineer") rather than the bare role name;
   * roles without one supplied fall back to `title`.
   */
  headline?: string;
  /** Potential salary for this role — drives both the list and the dark panel. */
  salary?: string;
  /** Per-role market figures. Falls back to SALARY_SNAPSHOT where unsupplied. */
  demand?: string;
  openJobs?: string;
  confidence?: string;
  description: string;
};

export type Persona = {
  id: PersonaId;
  tab: string;
  cta: string;
  /** Course recommended for this persona, from the Learnbay catalogue. */
  recommendedPath: string;
  roles: Role[];
};

/**
 * Salary and market figures shown in the dark panel.
 *
 * NOTE: `current` is the shared baseline. `potential`/`hike`/`progress` are now
 * derived per role from `Role.salary`; the market stats fall back to these until
 * per-role figures are supplied. Original note follows:
 * these are the verified AI Engineer numbers, and the client has asked
 * for them to be shown for every role until per-role data is supplied. When
 * that data arrives, move these fields onto each `Role` and read them from the
 * selected role instead of this shared constant.
 */
/*
 * ── PROVISIONAL FIGURES ──────────────────────────────────────────────────
 * Only the three Techie roles carry numbers from the design (AI Engineer ₹38L,
 * ML Engineer ₹34L, LLMOps ₹35L). Every other `salary`/`demand`/`openJobs`/
 * `confidence` below is a placeholder so each role reads distinctly — they are
 * NOT verified data, and the section's copy claims they are. Replace before
 * launch.
 * ────────────────────────────────────────────────────────────────────────
 */
export const SALARY_SNAPSHOT = {
  currentLabel: "Current avg.",
  current: "₹14L",
  potentialLabel: "Potential",
  potential: "₹38L",
  hike: "+171%",
  /** Fraction of the track the gradient bar fills. */
  progress: 0.48,
  stats: [
    { value: "94/100", color: "#2ee6a8", label: "Demand" },
    { value: "4,200+", color: "#f0913c", label: "Open Jobs" },
    { value: "HIGH", color: "#3ed3e8", label: "AI Confidence" },
  ],
};

export const PERSONAS: Persona[] = [
  {
    id: "techie",
    tab: "Techie",
    cta: "Explore Techie Programs",
    recommendedPath: "GenAI + Agentic AI Master Program",
    roles: [
      {
        id: "ai-engineer",
        title: "AI Engineer",
        headline: "Level up from developer to AI engineer",
        salary: "₹38L",
        demand: "94/100",
        openJobs: "4,200+",
        confidence: "HIGH",
        description:
          "You write code. Now add LLMs, vector DBs, agent frameworks, and MLOps to ship production-grade AI systems.",
      },
      {
        id: "ml-engineer",
        title: "ML Engineer",
        salary: "₹34L",
        demand: "90/100",
        openJobs: "3,800+",
        confidence: "HIGH",
        description:
          "You've perfected your Machine Learning skills. Now, create AI agents, LLM-driven applications, RAG systems, and enterprise-ready AI solutions using cutting-edge AI frameworks.",
      },
      {
        id: "llmops-specialist",
        title: "LLMOps Specialist",
        salary: "₹35L",
        demand: "87/100",
        openJobs: "2,900+",
        confidence: "HIGH",
        description:
          "Take LLMs from prototype to production. Learn RAG pipelines, AI agents, vector databases, evaluation, monitoring, and cloud-native LLMOps.",
      },
    ],
  },
  {
    id: "non-tech",
    tab: "Non-Tech Pro",
    cta: "Explore Non-Tech Programs",
    recommendedPath: "Applied AI Practitioner Program",
    roles: [
      {
        id: "ai-practitioner",
        title: "AI Practitioner",
        salary: "₹28L",
        demand: "88/100",
        openJobs: "3,100+",
        confidence: "HIGH",
        description:
          "Using no-code generative AI and agent tools, you can easily automate tasks such as analysis, reporting, and workflow in your field. These tools also help you prioritize your most important tasks by eliminating labor-intensive processes.",
      },
      {
        id: "business-analyst-ai",
        title: "Business Analyst (AI)",
        salary: "₹26L",
        demand: "84/100",
        openJobs: "2,700+",
        confidence: "HIGH",
        description:
          "Take advantage of AI to optimize your reporting, discover insights, and enable data-driven decisions using Generative AI and AI copilots.",
      },
      {
        id: "analytic-consultant",
        title: "Analytic Consultant",
        salary: "₹24L",
        demand: "80/100",
        openJobs: "2,200+",
        confidence: "MEDIUM",
        description:
          "Harness no-code Gen AI and agentic AI tools to automate analytics, reporting, and workflows, uncover deeper insights, improve client outcomes, and boost confidence in data-driven actions.",
      },
    ],
  },
  {
    id: "leader",
    tab: "Manager / Leader",
    cta: "Explore Leadership Programs",
    recommendedPath: "GenAI & Agentic AI Course for Managers & Leaders",
    roles: [
      {
        id: "ai-led-manager",
        title: "AI-led Manager",
        salary: "₹42L",
        demand: "91/100",
        openJobs: "1,900+",
        confidence: "HIGH",
        description:
          "Implement GenAI and agentic AI to automate workflows, boost productivity, and improve decision-making across your team.",
      },
      {
        id: "ai-adoption-manager",
        title: "AI Adoption Manager",
        salary: "₹38L",
        demand: "86/100",
        openJobs: "1,400+",
        confidence: "HIGH",
        description:
          "Identify the best opportunities to integrate AI effectively, start automating business workflows, and expand the use of GenAI and agentic AI across teams.",
      },
      {
        id: "ai-product-manager",
        title: "AI Product Manager",
        salary: "₹40L",
        demand: "89/100",
        openJobs: "1,650+",
        confidence: "HIGH",
        description:
          "Incorporate Generative AI, AI agents, and automation into your product roadmap to build AI-powered solutions and offer your users an experience with greater intelligence, as well as provide higher business value.",
      },
    ],
  },
];
