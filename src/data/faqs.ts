export type Faq = {
  question: string;
  /** Plain paragraphs. */
  answer: string[];
  /** Optional bullet list rendered after the paragraphs. */
  bullets?: string[];
};

/** A labelled run of questions inside a category, e.g. "Data Science Courses". */
export type FaqGroup = {
  label?: string;
  faqs: Faq[];
};

export type FaqCategory = {
  id: string;
  title: string;
  /** Sits under the category title as a one-line description. */
  tagline: string;
  groups: FaqGroup[];
};

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "courses-curriculum",
    title: "Courses & Curriculum",
    tagline: "All you need to know about the course and curriculum.",
    groups: [
      {
        label: "General Queries",
        faqs: [
          {
            question: "How is Learnbay's course curriculum designed?",
            answer: [
              "Learnbay's course modules are designed by industry experts who have relevant years of experience. The modules cover theoretical and practical concepts, tailored for both freshers and professionals. Additionally, it follows industry advancements to update the course modules.",
            ],
          },
          {
            question:
              "Does Learnbay's course curriculum include the latest topics, such as Generative AI and Agentic AI?",
            answer: [
              "Yes. Various data science programs offer Generative AI and Agentic AI modules, enabling professionals to keep pace with the latest trends.",
            ],
          },
          {
            question: "Is the course curriculum relevant to industry practices and demands?",
            answer: [
              "Learnbay's online training programs align with industry practices, making them relevant to aspirants. The course curriculum is made industry-relevant through updated modules, domain-specific projects and mentor guidance, placements, and certifications.",
            ],
          },
          {
            question: "How long do I have access to Learnbay courses?",
            answer: [
              "Learnbay offers a 3-year flexible subscription to have lifetime access to course materials.",
            ],
          },
        ],
      },
      {
        label: "Data Science Courses",
        faqs: [
          {
            question: "Does Learnbay offer a data science certification course online?",
            answer: [
              "Yes. Learnbay offers industry-driven online data science courses for tech and non-technical professionals across domains.",
            ],
          },
          {
            question: "Can professionals with no coding experience join data science courses?",
            answer: [
              "Yes. Anyone from a non-IT background can join data science courses at Learnbay, even without coding experience. However, coding is essential for data science professionals; therefore, they will learn everything from scratch.",
            ],
          },
          {
            question: "What is Learnbay's data science course eligibility criteria?",
            answer: [
              "Learnbay's data science courses have different eligibility criteria for various learners. However, some basic requirements are –",
            ],
            bullets: [
              "Technical or non-technical professionals with a minimum of 6 months of work experience",
              "Freshers with good academics",
              "Anyone with basic knowledge of statistics and applied mathematics",
              "Anyone with sound domain knowledge",
            ],
          },
          {
            question: "Should I learn Python for data science training at Learnbay?",
            answer: [
              "Python is not a mandatory prerequisite for enrolling in a data science certification course online. Anyone with or without Python knowledge can join trending programs and learn everything from scratch.",
            ],
          },
          {
            question:
              "What is the minimum work experience required for pursuing a data science course?",
            answer: [
              "Different data science courses have varying job-experience requirements. However, anyone enrolling in such courses must have at least 6 months to 1 year of experience. Furthermore, the minimum work experience required for the courses varies by profession, ranging from technical to non-technical.",
            ],
          },
          {
            question: "Do data science courses cover Generative AI and Agentic AI modules?",
            answer: [
              "Yes. Our data science programs align with industry trends and practices, empowering aspirants to learn and lead in the digital space. Our modules cover trending GenAI and Agentic AI concepts for insightful growth.",
            ],
          },
          {
            question: "Are Learnbay's data science programs domain-aligned?",
            answer: [
              "Yes. We recognise the value of domain-specific expertise in today's data-driven world. Therefore, anyone from BFSI, healthcare, marketing, HR, and other technical fields can pursue a data science domain elective course.",
            ],
          },
          {
            question: "Is the Freshers' Data Science program available at Learnbay?",
            answer: [
              "Yes. Learnbay empowers thousands of freshers from different educational backgrounds to master data science. Freshers can pursue a data science foundation program to build foundational skills and lead in the data-driven space.",
            ],
          },
          {
            question:
              "What is the difference between the data science foundation program and the advanced program?",
            answer: [
              "If you're stressed about the foundation program vs. advanced program, let's clarify the facts. Freshers eager to master data science can pursue a foundation course. On the other hand, experienced professionals can opt for advanced programs to strengthen their expertise.",
            ],
          },
        ],
      },
      {
        label: "Generative AI Courses",
        faqs: [
          {
            question: "Is a Generative AI course worth it?",
            answer: [
              "Yes. Our generative AI certification courses empower professionals to master trending frameworks and models to lead in the future. Learners can gain theoretical and practical knowledge of GenAI to tackle business problems and gain a competitive edge.",
            ],
          },
          {
            question:
              "What is the USP of pursuing an advanced Gen AI certification program?",
            answer: [
              "Anyone enrolling in our advanced Generative AI course will reap the benefits of –",
            ],
            bullets: [
              "Mastering leading-edge GenAI frameworks, such as LangChain, HuggingFace, OpenAI, etc",
              "Agentic AI modules integration with core concepts",
              "Instructor-led sessions from IIT experts",
              "IIT-backed certifications",
              "Placement assistance to get into MNCs, MAANG, & FAANG",
            ],
          },
          {
            question: "How can the Agentic AI course help senior leaders and managers?",
            answer: [
              "Our Generative AI and Agentic AI course enables leaders/managers to make strategic business decisions. It also allows them to analyse data patterns and identify industry trends for better business decisions.",
            ],
          },
          {
            question:
              "Can I enhance my domain knowledge through a Gen AI certification program?",
            answer: [
              "Yes. Learners from any domain can master the intricacies of GenAI to refine their domain expertise and lead the upcoming shifts.",
            ],
          },
        ],
      },
      {
        label: "Software Development Program",
        faqs: [
          {
            question:
              "How is our software development certification course different from others?",
            answer: [
              "We offer a software dev course for professionals with GenAI-focused modules. Software developers and other tech experts can learn proven methods for integrating GenAI and Agentic AI models into their workflows.",
            ],
          },
          {
            question:
              "What are the key modules that a full-stack software development program online offers?",
            answer: [
              "A full-stack software development program online helps you acquire expertise in –",
            ],
            bullets: [
              "Object-oriented programming",
              "DSA",
              "Computing basics",
              "System design",
              "GenAI models and frameworks",
              "Product management",
              "Full-stack (MERN)",
              "DevOps",
            ],
          },
          {
            question:
              "What are the key modules that a DSA system design course certification offers?",
            answer: [
              "A DSA system design course certification enables learners to gain mastery in –",
            ],
            bullets: [
              "Programming fundamentals (from data types to object-oriented programming)",
              "DSA",
            ],
          },
          {
            question:
              "Who is eligible for the software development certification course at Learnbay?",
            answer: [
              "If you're a fresher or a student, you can enrol in our DSA Course with Placement Prep. Next, if you're an experienced tech professional, you can pursue our Full-stack Software Development Master Certification program.",
            ],
          },
        ],
      },
      {
        label: "Cloud & DevOps Courses",
        faqs: [
          {
            question: "Is Cloud & DevOps learning worth it at Learnbay?",
            answer: [
              "Yes. Pursuing a Cloud DevOps certification course is a notable investment that you can make. It equips you with proven GenAI expertise while working with diverse cloud platforms. Learners can acquire specialised skills, earn reputable certifications, and get placed with top firms.",
            ],
          },
          {
            question:
              "What specialised knowledge will I get through the Advanced Cloud & DevOps certification course?",
            answer: [
              "The advanced Cloud DevOps certification course at Learnbay will help you gain proven knowledge of –",
            ],
            bullets: [
              "Cloud and Linux essentials",
              "Python",
              "AWS cloud mastery",
              "Microsoft Azure",
              "Google Cloud Platform basics",
              "Server and application virtualisation",
              "Data migration",
              "DevOps mastery",
              "Advanced security principles & DevSecOps",
              "GenAI essentials",
            ],
          },
          {
            question: "Who is eligible for the advanced Cloud & DevOps certification course?",
            answer: [
              "Any working professional with a minimum of 6 months to 1 year of work experience and who is eager to make a fulfilling career in Cloud & DevOps, can join the course.",
            ],
          },
        ],
      },
      {
        label: "Cybersecurity Courses",
        faqs: [
          {
            question: "Who is eligible for the cyber security certification course at Learnbay?",
            answer: [
              "Early- to mid-level professionals with at least 1 year of work experience can enrol in the cyber security certification course at Learnbay.",
            ],
          },
          {
            question:
              "Which professional roles are well-suited to pursuing a cyber security certification course at Learnbay?",
            answer: [
              "Professionals in software development, security analysis, IT engineering, risk consulting, and management can pursue this course.",
            ],
          },
          {
            question: "Why is an advanced cybersecurity course beneficial for professionals?",
            answer: [
              "Pursuing an advanced cybersecurity course can empower professionals to work effortlessly with GenAI frameworks. Learning from GenAI mentors equips you to validate your skills and land promising roles in cybersecurity.",
            ],
          },
        ],
      },
      {
        label: "Data Analytics & Business Analytics Courses",
        faqs: [
          {
            question:
              "Who is eligible to pursue the Data Analytics & Business Analytics master's program in Learnbay?",
            answer: [
              "IT/non-IT professionals with at least 1 year of relevant experience in any domain can pursue this master's program.",
            ],
          },
          {
            question:
              "Do I need to know how to code to join the Data Analytics & Business Analytics course at Learnbay?",
            answer: [
              "No. Professionals without coding skills enrol on the course because we will train you on everything from scratch.",
            ],
          },
          {
            question: "What is the minimum work experience required for joining the course?",
            answer: [
              "At least 1 year of industry experience is essential for professionals to join the course.",
            ],
          },
          {
            question: "How long will it take to complete this master's program?",
            answer: [
              "You will take 8 – 9 months to complete this master's program, including project work.",
            ],
          },
          {
            question:
              "Which modules will be covered in the Data Analytics & Business Analytics master's program?",
            answer: ["The master's program will cover –"],
            bullets: [
              "Excel",
              "R language for Statistical functions",
              "Data visualisation & analysis",
              "Business analytics plus deployment",
              "Generative AI",
            ],
          },
        ],
      },
    ],
  },

  /*
   * The five categories below hold the questions the site already answered,
   * sorted into the headings the design introduces. Only "Courses & Curriculum"
   * has been supplied as authored copy — these groupings are a best fit for the
   * existing answers and are worth a review pass.
   */
  {
    id: "domain-specialization",
    title: "Domain Specialization",
    tagline: "How Learnbay maps AI skills onto the industry you already work in.",
    groups: [
      {
        faqs: [
          {
            question: "What are the possible domains of specialization in Learnbay?",
            answer: [
              "Learnbay offers various domains of specialization in BFSI, healthcare/pharma, retail/ecommerce, manufacturing/supply chain, telecom, and Product/Process Management, among several others. This approach targets real-world applications of AI and data science within their profession and builds contextual solutions, rather than providing learners with general or abstract solutions to help them learn.",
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
            question: "Do I require a coding background to enroll in Learnbay's AI courses?",
            answer: [
              "Not at all! Learnbay's coding and no-code/low-code learning tracks are available to all enrollees. Tech specialists, such as developers and engineers, may enrol in the Python-based GenAI and Agentic AI tracks. Non-tech specialists in sales, HR, BFSI, and healthcare may enrol in the no-coding-required Applied AI Practitioner track.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "mentorship-career",
    title: "Mentorship & Career Guidance",
    tagline: "Who teaches you, and how they help you move.",
    groups: [
      {
        faqs: [
          {
            question: "Who are the mentors and faculty at Learnbay?",
            answer: [
              "Mentors at Learnbay include professionals from Google, Amazon, and Microsoft, as well as faculty from IIT Patna's Vishlesan i-Hub. Mentorship includes building technical skills, resume assistance, salary negotiation, and a personalized career roadmap.",
            ],
          },
          {
            question: "Can you build a career in AI or Data Science with Learnbay?",
            answer: [
              "Learnbay is designed for career switchers with industry-specific, domain-focused tracks (e.g., BFSI, healthcare, manufacturing) that integrate newly acquired AI skills into the learner's former industry, eliminating the need to start from scratch. All tracks include built-in career coaching and portfolio work.",
            ],
          },
          {
            question: "In what way is Learnbay a unique online learning platform?",
            answer: [
              "Learnbay focuses on domain-specific upskilling and is built on a foundation of real-time projects to prepare for high-paying roles. This is unlike general courses, which are targeted to the masses. Unlike self-paced courses, the learning structure is built on live cohorts, industry capstone projects, and dedicated career support.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "projects-colab",
    title: "Projects & AI Co-Lab",
    tagline: "The build environment and the infrastructure behind it.",
    groups: [
      {
        faqs: [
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
        ],
      },
    ],
  },
  {
    id: "placements-certifications",
    title: "Placements And Certifications",
    tagline: "What you walk away with, and the support that gets you there.",
    groups: [
      {
        faqs: [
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
            question: "What is included in Learnbay's placement support?",
            answer: [
              "Placement support includes help with resumes, interview preparation, and portfolio creation through guided live projects with Learnbay's industry partners. The placement team offers one-on-one mock interviews, unlimited job calls, and ongoing support during negotiations.",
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
            question: "What is the Advanced Data Science and GenAI Master Certification Program?",
            answer: [
              "This is a 13-month, working-professional-friendly flagship program at Learnbay that incorporates the foundational elements of the Data Science domain with applied GenAI and Agentic AI. It includes live cohorts, domain-specific capstone projects, and career support, and is offered at ₹1,59,000 + GST.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "support-payment",
    title: "Support And Payment",
    tagline: "Schedules, formats, fees and how they fit around a full-time job.",
    groups: [
      {
        faqs: [
          {
            question:
              "What is the cost of Learnbay's courses? Do they offer flexible payment schemes?",
            answer: [
              "The price varies by course; the flagship course, the Advanced Data Science and GenAI Master Certification Program, is fixed at ₹1,59,000 + GST. To get a detailed overview of the courses, contact the career counsellors.",
            ],
          },
          {
            question: "What is the training mode for Learnbay?",
            answer: [
              "Committing to Learnbay means you have complete autonomy over your timetable. You may choose either 100% live online classes or a hybrid training program without needing to resign from your full-time employment.",
            ],
          },
          {
            question: "Is Learnbay compatible with full-time employment?",
            answer: [
              "Yes. Learnbay's programs are specifically tailored for full-time working professionals. They include live weekend sessions, recorded content for further study, and flexible assignment deadlines, allowing students to continue their full-time jobs without interruption.",
            ],
          },
          {
            question: "Are Learnbay programs available in online and in-person formats?",
            answer: [
              "Learnbay programs are available in both online and hybrid formats. In-person offerings are available in Bengaluru, with additional presence in Mumbai, Delhi NCR, Hyderabad, Pune, Chennai, and Kolkata. Most full-time professionals choose the online live-cohort format, which provides access to the same mentors and project support as the hybrid cohorts.",
            ],
          },
          {
            question: "In what timeframe does Learnbay complete the AI and Data Science courses?",
            answer: [
              "This will vary by track; however, courses may span 12–18 months for the globally accredited MSc pathway. Overall, advanced courses for working professionals are designed to be completed alongside a full-time job.",
            ],
          },
        ],
      },
    ],
  },
];

/** Flat list across every category — used by search. */
export const ALL_FAQS: (Faq & { category: string })[] = FAQ_CATEGORIES.flatMap((category) =>
  category.groups.flatMap((group) =>
    group.faqs.map((faq) => ({ ...faq, category: category.title })),
  ),
);

/** How many questions show before the visitor expands the list. */
export const FAQ_PREVIEW_COUNT = 6;
