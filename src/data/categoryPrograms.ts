export type Audience = "techie" | "non-tech" | "manager";

export type CategoryProgram = {
  title: string;
  level: string;
  format: string;
  duration: string;
  rating: string;
  faculty: string;
  skills: string[];
  /** Accent bar + level-chip colour (145:287, 145:291). */
  accent: string;
  /** Wide cards take the 1.5fr track and carry the larger title. */
  wide?: boolean;
  badge?: { label: string; bg: string; color: string };
  /** Audience tabs this program is offered under. */
  audiences: Audience[];
};

export const AUDIENCE_TABS: { id: Audience; label: string }[] = [
  { id: "techie", label: "Techie" },
  { id: "non-tech", label: "Non-Tech" },
  { id: "manager", label: "Manager & Leader" },
];

/**
 * Card order matches the Figma grid (145:283): the two wide cards fill the
 * first column, the four compact ones fill columns two and three.
 */
export const CATEGORY_PROGRAMS: CategoryProgram[] = [
  {
    title: "GenAI & Agentic AI Master Program for Professionals",
    level: "Advanced",
    format: "Capstone Projects",
    duration: "9 months",
    rating: "4.9",
    faculty: "· IIT Patna + IBM Faculty",
    skills: ["RAG", "LLMOps", "Prompt Engineering"],
    accent: "#2563eb",
    wide: true,
    badge: { label: "Most Popular", bg: "#ff8a3d", color: "#ffffff" },
    audiences: ["techie"],
  },
  {
    title: "GenAI for Managers & Leaders",
    level: "Advanced",
    format: "Capstone",
    duration: "9 months",
    rating: "4.9",
    faculty: "· IIT Patna + IBM Faculty",
    skills: ["Head of AI", "CAIO"],
    accent: "#10b981",
    badge: { label: "Fast Track", bg: "#10b981", color: "#ffffff" },
    audiences: ["techie", "manager"],
  },
  {
    title: "GenAI for Managers & Leaders",
    level: "Advanced",
    format: "Capstone",
    duration: "9 months",
    rating: "4.9",
    faculty: "· IIT Patna + IBM Faculty",
    skills: ["Head of AI", "CAIO"],
    accent: "#10b981",
    badge: { label: "Fast Track", bg: "#10b981", color: "#ffffff" },
    audiences: ["techie", "manager", "non-tech"],
  },
  {
    title: "GenAI & Agentic AI Master Program for Professionals",
    level: "Advanced",
    format: "Capstone Projects",
    duration: "9 months",
    rating: "4.9",
    faculty: "· IIT Patna + IBM Faculty",
    skills: ["RAG", "LLMOps", "Prompt Engineering"],
    accent: "#2563eb",
    wide: true,
    badge: { label: "New", bg: "#7c3aed", color: "#ffffff" },
    audiences: ["techie", "non-tech"],
  },
  {
    title: "GenAI for Managers & Leaders",
    level: "Advanced",
    format: "Capstone",
    duration: "9 months",
    rating: "4.9",
    faculty: "· IIT Patna + IBM Faculty",
    skills: ["Head of AI", "CAIO"],
    accent: "#f97316",
    audiences: ["techie", "manager"],
  },
  {
    title: "GenAI for Managers & Leaders",
    level: "Advanced",
    format: "Capstone",
    duration: "9 months",
    rating: "4.9",
    faculty: "· IIT Patna + IBM Faculty",
    skills: ["Head of AI", "CAIO"],
    accent: "#10b981",
    audiences: ["techie", "non-tech", "manager"],
  },
];
