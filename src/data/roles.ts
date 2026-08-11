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
  /** Potential salary for this specific role, shown beside it in the list. */
  salary?: string;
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
 * NOTE: these are the verified AI Engineer numbers, and the client has asked
 * for them to be shown for every role until per-role data is supplied. When
 * that data arrives, move these fields onto each `Role` and read them from the
 * selected role instead of this shared constant.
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
        description:
          "You write code. Now add LLMs, vector DBs, agent frameworks, and MLOps to ship production-grade AI systems.",
      },
      {
        id: "ml-engineer",
        title: "ML Engineer",
        salary: "₹34L",
        description:
          "You've perfected your Machine Learning skills. Now, create AI agents, LLM-driven applications, RAG systems, and enterprise-ready AI solutions using cutting-edge AI frameworks.",
      },
      {
        id: "llmops-specialist",
        title: "LLMOps Specialist",
        salary: "₹35L",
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
        description:
          "Using no-code generative AI and agent tools, you can easily automate tasks such as analysis, reporting, and workflow in your field. These tools also help you prioritize your most important tasks by eliminating labor-intensive processes.",
      },
      {
        id: "business-analyst-ai",
        title: "Business Analyst (AI)",
        description:
          "Take advantage of AI to optimize your reporting, discover insights, and enable data-driven decisions using Generative AI and AI copilots.",
      },
      {
        id: "analytic-consultant",
        title: "Analytic Consultant",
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
        description:
          "Implement GenAI and agentic AI to automate workflows, boost productivity, and improve decision-making across your team.",
      },
      {
        id: "ai-adoption-manager",
        title: "AI Adoption Manager",
        description:
          "Identify the best opportunities to integrate AI effectively, start automating business workflows, and expand the use of GenAI and agentic AI across teams.",
      },
      {
        id: "ai-product-manager",
        title: "AI Product Manager",
        description:
          "Incorporate Generative AI, AI agents, and automation into your product roadmap to build AI-powered solutions and offer your users an experience with greater intelligence, as well as provide higher business value.",
      },
      {
        id: "ai-transformation-lead",
        title: "AI Transformation Lead",
        description:
          "Drive AI-centric changes in your organization by finding significant areas where AI can be used, applying Generative AI along with Agentic AI solutions, and creating innovation that brings a clear business advantage.",
      },
      {
        id: "chief-ai-officer",
        title: "Chief AI Officer (CAIO)",
        description:
          "Formulating an enterprise AI strategy involves leading organization-wide AI adoption and transforming the business with Generative AI, agentic AI, and responsible AI governance.",
      },
      {
        id: "vp-ai-initiatives",
        title: "VP – AI Initiatives",
        description:
          "Lead enterprise AI efforts by establishing AI strategy, expanding Generative AI usage, and fostering organization-wide change through smart automation and innovation.",
      },
    ],
  },
];
