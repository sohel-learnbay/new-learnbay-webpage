/**
 * Footer content: the four link columns, the Project Innovation Lab addresses,
 * and the "All programs & resources" directory rendered as a numbered accordion.
 *
 * Everything here is a link target, so it stays as structured data rather than
 * prose — an `href` can be filled in per item without touching the markup.
 */

/* ---------------------------------------------------------------- columns */

export type FooterColumn = {
  title: string;
  /** Colour of the small rule that sits left of the column heading. */
  accent: string;
  links: { label: string; badge?: string }[];
};

export const FOOTER_NAV: FooterColumn[] = [
  {
    title: "Programs",
    accent: "#8b5cf6",
    links: [
      { label: "GenAI & Agentic AI", badge: "New" },
      { label: "Data Science" },
      { label: "SDE & DSA" },
      { label: "Cloud & DevOps" },
      { label: "Data Analytics" },
      { label: "For Managers & Leaders" },
      { label: "MSc Degree (Woolf)" },
    ],
  },
  {
    title: "Company",
    accent: "#3b82f6",
    links: [
      { label: "About Us" },
      { label: "Faculty & Mentors" },
      { label: "AI Co-Lab" },
      { label: "Blog" },
      { label: "Careers" },
      { label: "Hire From Us" },
      { label: "Press" },
    ],
  },
  {
    title: "Resources",
    accent: "#06b6d4",
    links: [
      { label: "Curriculum" },
      { label: "Alumni Reviews" },
      { label: "Program Comparison" },
      { label: "Free Webinars" },
      { label: "Community" },
      { label: "Demo Videos" },
      { label: "Job Reports" },
    ],
  },
  {
    title: "Support",
    accent: "#f97316",
    links: [
      { label: "Free Counselling" },
      { label: "Student Login" },
      { label: "Placement Support" },
      { label: "Contact Us" },
      { label: "Terms & Conditions" },
      { label: "Refund / Cancellation" },
      { label: "Privacy Policy" },
    ],
  },
];

/* ------------------------------------------------------------------- labs */

export type Lab = {
  city: string;
  address: string;
  /** Bengaluru carries an "HQ" chip beside its name. */
  hq?: boolean;
};

/** Ordered as the design lays the grid out, reading left-to-right. */
export const LABS: Lab[] = [
  {
    city: "Bangalore",
    hq: true,
    address:
      "1090, 1st Floor, 18th Cross Road, Above Sangam Sweets, Sector 3, HSR Layout, Bengaluru, Karnataka 560102",
  },
  {
    city: "Pune",
    address:
      "Ofc No. 408, 4th Floor, City Space, Opp To Fiserv, Viman Nagar, Pune, Maharashtra 411014",
  },
  {
    city: "Mumbai",
    address:
      "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai, Maharashtra 400020",
  },
  {
    city: "Delhi (NCR)",
    address:
      "Office Number 3, Ground Floor, Building Number D13, Sector 3, Noida, Uttar Pradesh 201301",
  },
  {
    city: "Hyderabad",
    address: "C9WH+W92, HUDA Techno Enclave, HITEC City, Hyderabad, Telangana 500081",
  },
  {
    city: "Kolkata",
    address: "Ambuja Neotia EcoCentre, 15th Floor, EM-4, EM-Block, Sector 5, Kolkata 700091",
  },
  {
    city: "Chennai",
    address:
      "Apeejay Business Centre, Phone Booth, 1st Floor, Apeejay House, 39/12 Haddows Road, Nungambakkam, Chennai 600006",
  },
];

/* -------------------------------------------------------------- directory */

export type DirectorySection = {
  /** Bold lead-in above the items. Omitted when the group needs no sub-heading. */
  label?: string;
  items: string[];
};

export type DirectoryGroup = {
  title: string;
  sections: DirectorySection[];
};

export const FOOTER_DIRECTORY: DirectoryGroup[] = [
  {
    title: "Flagship Programs",
    sections: [
      {
        items: [
          "GenAI & Agentic AI Master Program",
          "Advanced Data Science & GenAI Master Certification",
          "AI-Powered Cloud & DevOps Engineering Masters",
          "SDE Master Program",
        ],
      },
    ],
  },
  {
    title: "Trending Courses",
    sections: [
      {
        items: [
          "GenAI & Agentic AI Master Program",
          "AI Powered Cloud and DevOps Engineering Masters Certification Program",
          "Applied AI Practitioner Program",
          "AI Engineering Master Program",
        ],
      },
    ],
  },
  {
    title: "AI Courses — Domain Specializations",
    sections: [
      {
        label: "For Tech Professionals (With Python Coding)",
        items: [
          "Generative AI and Agentic AI Program",
          "For Managers and Leaders",
          "For Cloud and DevOps Professionals",
          "For QA and Test Engineers",
          "For Software Developers",
          "For BFSI Professionals",
          "For Healthcare & Pharma Professionals",
          "For HR Professionals",
          "For Retail & ecommerce Professionals",
          "For Manufacturing & supply chain Professionals",
        ],
      },
      {
        label: "For Non Tech Professionals (With No-Code / Low-Code)",
        items: [
          "Applied AI Practitioner Program",
          "For Sales & Marketing Professionals",
          "For BFSI Professionals",
          "For Healthcare & Life Sciences Professionals",
          "For Manufacturing & Supply Chain Professionals",
          "For Product Management Professionals",
          "For Process Management Professionals",
          "For Telecom Professionals",
        ],
      },
    ],
  },
  {
    title: "Data Science Courses",
    sections: [
      {
        items: [
          "Advanced Data Science and GenAI Master Certification Program",
          "Data Science and GenAI Program",
        ],
      },
    ],
  },
  {
    title: "Cloud Computing & DevOps Courses",
    sections: [
      { items: ["AI Powered Cloud and DevOps Engineering Program"] },
      {
        label: "Domain Specialization",
        items: [
          "For Network Professionals",
          "For System Admins",
          "For IT Support",
          "For Database Admins",
          "For QA & Test Engineers",
        ],
      },
    ],
  },
  {
    title: "Analytics Courses",
    sections: [
      {
        items: [
          "Data Analytics and Business Analytics with Generative AI",
          "Applied AI Practitioner Program",
        ],
      },
    ],
  },
  {
    title: "Free Resources",
    sections: [
      { items: ["Python", "AWS", "Cloud Computing", "DevOps", "MLOps", "LLMOps"] },
    ],
  },
  {
    title: "Projects, Roadmaps & Reports",
    sections: [
      { label: "Projects", items: ["AI Agents"] },
      { label: "Career Advice", items: ["Roadmaps"] },
      { label: "Reports", items: ["Job Reports"] },
    ],
  },
];

/** Badge count on each accordion row — derived so it can never drift from the data. */
export const linkCount = (group: DirectoryGroup) =>
  group.sections.reduce((total, section) => total + section.items.length, 0);
