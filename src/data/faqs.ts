export type Faq = {
  question: string;
  /** Plain paragraphs. */
  answer: string[];
  /** Optional bullet list rendered after the paragraphs. */
  bullets?: string[];
};

export const FAQS: Faq[] = [
  {
    question: "Do I require a coding background to enroll in Learnbay's AI courses?",
    answer: [
      "Not at all! Learnbay's coding and no-code/low-code learning tracks are available to all enrollees. Tech specialists, such as developers and engineers, may enrol in the Python-based GenAI and Agentic AI tracks. Non-tech specialists in sales, HR, BFSI, and healthcare may enrol in the no-coding-required Applied AI Practitioner track.",
    ],
  },
  {
    question: "What is the training mode for Learnbay?",
    answer: [
      "Committing to Learnbay means you have complete autonomy over your timetable. You may choose either 100% live online classes or a hybrid training program without needing to resign from your full-time employment.",
    ],
  },
  {
    question: "What do I earn after completion of the Learnbay course?",
    answer: [
      "After the course, learners will receive a Learnbay program completion certificate and full access to skill credentials in their desired industries through Learnbay's academic and industry guests.",
      "(Note: Learners will need to wait for the current contract restrictions on partner-issued certificates (IBM, Microsoft, Woolf University Credentials, etc.) to be lifted before these become available. Until then, these will appear as illustrative/partner marks on the page.)",
    ],
  },
  {
    question: "Is job placement after the course guaranteed?",
    answer: [
      "Learnbay offers a 100% reliable job placement assistance program for eligible learners, helping them make a hassle-free career change. The services include –",
    ],
    bullets: [
      "Mock interview preparation course",
      "Resume-building career services",
      "1:1 doubt-clearing sessions availability",
      "Endless job calls from MNCs",
    ],
  },
  {
    question: "In what timeframe does Learnbay complete the AI and Data Science courses?",
    answer: [
      "This will vary by track; however, courses may span 12–18 months for the globally accredited MSc pathway. Overall, advanced courses for working professionals are designed to be completed alongside a full-time job.",
    ],
  },
  {
    question: "Is Learnbay compatible with full-time employment?",
    answer: [
      "Yes. Learnbay's programs are specifically tailored for full-time working professionals. They include live weekend sessions, recorded content for further study, and flexible assignment deadlines, allowing students to continue their full-time jobs without interruption.",
    ],
  },
  {
    question: "What is the Advanced Data Science and GenAI Master Certification Program?",
    answer: [
      "This is a 13-month, working-professional-friendly flagship program at Learnbay that incorporates the foundational elements of the Data Science domain with applied GenAI and Agentic AI. It includes live cohorts, domain-specific capstone projects, and career support, and is offered at ₹1,59,000 + GST.",
    ],
  },
  {
    question: "Can you build a career in AI or Data Science with Learnbay?",
    answer: [
      "Learnbay is designed for career switchers with industry-specific, domain-focused tracks (e.g., BFSI, healthcare, manufacturing) that integrate newly acquired AI skills into the learner's former industry, eliminating the need to start from scratch. All tracks include built-in career coaching and portfolio work.",
    ],
  },
  {
    question: "Are Learnbay programs available in online and in-person formats?",
    answer: [
      "Learnbay programs are available in both online and hybrid formats. In-person offerings are available in Bengaluru, with additional presence in Mumbai, Delhi NCR, Hyderabad, Pune, Chennai, and Kolkata. Most full-time professionals choose the online live-cohort format, which provides access to the same mentors and project support as the hybrid cohorts.",
    ],
  },
  {
    question: "What is Learnbay's AI Co-Lab?",
    answer: [
      "The AI Co-Lab is a build environment that is focused on learning by doing and offers the opportunity to work with real frameworks (LangChain, LlamaIndex, CrewAI, AutoGen) for building, testing, and deploying GenAI applications and tools for RAG and agent workflows, thereby moving beyond the traditional approach of learning through slide decks.",
    ],
  },
  {
    question: "Does Learnbay provide GPU or cloud infrastructure for training?",
    answer: [
      "Yes. With Learnbay's AI CoLab, learners can access GPU cloud infrastructure to run notebooks, work with cutting-edge models, and build production-level ML pipelines. This empowers learners to go beyond the limitations of working on a personal laptop.",
    ],
  },
  {
    question: "Who are the mentors and faculty at Learnbay?",
    answer: [
      "Mentors at Learnbay include professionals from Google, Amazon, and Microsoft, as well as faculty from IIT Patna's Vishlesan i-Hub. Mentorship includes building technical skills, resume assistance, salary negotiation, and a personalized career roadmap.",
    ],
  },
  {
    question:
      "Does Learnbay offer programs for non-technical professionals like managers, HR, or sales teams?",
    answer: [
      "Yes. Learnbay's Applied AI Practitioner track is a no-code/low-code program for non-technical professionals, including those working in sales and marketing, HR, BFSI, healthcare, and manufacturing. This program focuses on applying AI in their respective fields.",
    ],
  },
  {
    question: "What is included in Learnbay's placement support?",
    answer: [
      "Placement support includes help with resumes, interview preparation, and portfolio creation through guided live projects with Learnbay's industry partners. The placement team offers one-on-one mock interviews, unlimited job calls, and ongoing support during negotiations.",
    ],
  },
  {
    question:
      "What is the cost of Learnbay's courses? Do they offer flexible payment schemes?",
    answer: [
      "The price varies by course; the flagship course, the Advanced Data Science and GenAI Master Certification Program, is fixed at ₹1,59,000 + GST. To get a detailed overview of the courses, contact the career counsellors.",
    ],
  },
  {
    question: "What are the possible domains of specialization in Learnbay?",
    answer: [
      "Learnbay offers various domains of specialization in BFSI, healthcare/pharma, retail/ecommerce, manufacturing/supply chain, telecom, and Product/Process Management, among several others. This approach targets real-world applications of AI and data science within their profession and builds contextual solutions, rather than providing learners with general or abstract solutions to help them learn.",
    ],
  },
  {
    question: "In what way is Learnbay a unique online learning platform?",
    answer: [
      "Learnbay focuses on domain-specific upskilling and is built on a foundation of real-time projects to prepare for high-paying roles. This is unlike general courses, which are targeted to the masses. Unlike self-paced courses, the learning structure is built on live cohorts, industry capstone projects, and dedicated career support.",
    ],
  },
];

/** How many questions show before the visitor expands the list. */
export const FAQ_PREVIEW_COUNT = 6;
