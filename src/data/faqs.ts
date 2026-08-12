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

  {
    id: "domain-specialization",
    title: "Domain Specialization",
    tagline: "How domain expertise fits into your track.",
    groups: [
      {
        faqs: [
          {
            question: "What is domain specialization?",
            answer: [
              "Domain specialization refers to the process of gaining expertise in a specific subject or area of interest within an industry. Domain-specific learning is vital for experts who want to advance their careers and secure enhanced benefits (hikes, bonuses, promotions, etc.).",
            ],
          },
          {
            question: "Does Learnbay provide domain-specific courses?",
            answer: [
              "Yes. Learnbay provides domain-specific programs to help professionals refine existing knowledge. The trending domains that you can find here are –",
            ],
            bullets: [
              "BFSI (Banking, Financial Services, Insurance) specialization",
              "Healthcare analytics domain elective",
              "Retail and e-commerce specialization",
              "Manufacturing domain learning",
              "Technology sector specialization",
              "Consulting domain specialization",
            ],
          },
          {
            question: "Is domain-specific training optional or built into every track?",
            answer: [
              "Domain specialization is typically offered as an elective or track-specific module within the broader curriculum, allowing learners to align their projects with their industry of interest.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "mentorship-career",
    title: "Mentorship & Career Guidance",
    tagline: "Who teaches you, and how they help.",
    groups: [
      {
        faqs: [
          {
            question: "Can I choose my mentor, or does Learnbay allocate them?",
            answer: [
              "Yes. Learnbay allocates experienced mentors for your chosen course. However, if you're not satisfied with the training methods, you can request a change with a specific reason.",
            ],
          },
          {
            question: "What is career counselling at Learnbay?",
            answer: [
              "Career counselling at Learnbay helps learners choose the program that best aligns with their career goals. Our counsellor provides a comprehensive report to help you choose the right program.",
            ],
          },
          {
            question: "How reliable are our mentors?",
            answer: [
              "Learnbay appoints industry experts as mentors with 6–8 years of real-world industry experience. Additionally, in some courses, you will get trained by IIT experts with relevant expertise. Hence, you can learn from reliable mentors who will empower you to tackle industry challenges.",
            ],
          },
          {
            question: "What does a mentor's role look like at Learnbay?",
            answer: ["A mentor at Learnbay has diversified roles and responsibilities, such as –"],
            bullets: [
              "Training learners with respect to enrolled courses",
              "Making learners aware of the real-time industry insights",
              "Supporting throughout the live project handling sessions",
              "Helping learners clear their course and project doubts",
              "Assisting learners through placement support",
            ],
          },
          {
            question: "Do mentors take live training sessions or play recorded modules?",
            answer: [
              "Mentors at Learnbay provide 100% live training sessions to help learners grasp real-time knowledge. Even if you choose hybrid training sessions, our mentors offer live online classes to enhance understanding.",
            ],
          },
          {
            question: "How long can I access the mentorship program at Learnbay?",
            answer: [
              "Once you enrol in a course, you can avail the mentorship program till you land a promising job. Additionally, you can opt for a 3-year flexible subscription that provides mentorship benefits and lifetime access to course materials.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "projects-colab",
    title: "Projects & AI Co-Lab",
    tagline: "Where you build, and on what.",
    groups: [
      {
        faqs: [
          {
            question: "How to get real-time project experience?",
            answer: [
              "Anyone enrolling in data science, Generative AI, or other courses will participate in a live learning experience. Here, learners will work on real-time projects, case studies, and group projects to refine their skills. Each term of your course module will guide you through some practical exercises.",
            ],
          },
          {
            question: "What are real-world projects/capstone projects?",
            answer: [
              "Capstone projects serve as a means of assessing a learner's practical knowledge when working with real-world datasets. Such projects are developed in a specialised domain or field to help you gain the ability to tackle real cases. You work on the given projects under your mentors' guidance and refine their skills.",
            ],
          },
          {
            question: "What are domain-specific projects?",
            answer: [
              "Domain-specific projects are tailored to real-world cases or datasets designed to address a domain-specific problem. It allows learners from different domains to work on live cases and refine their existing domain knowledge.",
            ],
          },
          {
            question: "What is AI Co-Lab?",
            answer: [
              "AI Co-Lab is a unique learning platform that enables you to work together with AI startups on real-world cases. Learners get a platform to tackle real-time GenAI and Agentic AI problems and co-create better solutions with concerned AI startups.",
            ],
          },
          {
            question: "Why does working at AI Co-Lab matter to you?",
            answer: [
              "AI Co-Lab offers you real-world experience that today's recruiters mostly search for among professionals. Project handling with AI Co-Labs enables you to gain real-world insights into industry problems and tackle them.",
            ],
          },
          {
            question: "Will working at AI Co-Lab help me as a working professional?",
            answer: [
              "Yes. Working on projects at AI Co-Lab will give you hands-on experience with cutting-edge GenAI and Agentic AI tools. You will gain firsthand experience with AI startups and earn relevant certifications to support significant career growth.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "placements-certifications",
    title: "Placements And Certifications",
    tagline: "What you walk away with.",
    groups: [
      {
        label: "Placement Assistance",
        faqs: [
          {
            question:
              "What is Learnbay's reliable placement assistance for working professionals?",
            answer: [
              "Placement assistance is an after-learning service offered by Learnbay that prepares professionals to meet upcoming career challenges. At Learnbay, you'll get –",
            ],
            bullets: [
              "1:1 doubt-clearing assistance",
              "1:1 mock interview sessions",
              "Resume Buildup",
              "Endless interview calls with feedback and support",
            ],
          },
          {
            question: "When can I access placement assistance?",
            answer: [
              "You can access placement assistance once you have completed the coursework and project tasks.",
            ],
          },
          {
            question: "Who is eligible for the job assistance program at Learnbay?",
            answer: [
              "Learners with a minimum of 70% marks in coursework and projects are eligible to take part in our career support services.",
            ],
          },
          {
            question: "How many interview calls will I receive during the assistance period?",
            answer: [
              "You will get endless interview calls from our 350+ allied industry partners until you land a job.",
            ],
          },
          {
            question: "Which companies hire Learnbay learners?",
            answer: [
              "Our 350+ allied industry partners hire Learnbay learners with attractive perks. Some notable hires come from Amazon, IBM, TCS, Accenture, Capgemini, and KPMG.",
            ],
          },
        ],
      },
      {
        label: "Certifications",
        faqs: [
          {
            question: "What is an industry-recognized certification?",
            answer: [
              "An industry-recognized certification validates your skills and empowers you to crack promising roles in your domain. Professionals with relevant certifications can demonstrate their domain expertise and prove their ability to tackle business challenges effectively. Additionally, such certifications enhance your chances of securing a job at top-tier companies.",
            ],
          },
          {
            question: "What certifications can I earn after completing my course?",
            answer: ["Once you complete a course, you can earn –"],
            bullets: [
              "Course completion certificate",
              "Project certification",
              "AI startup certificate (In specific courses, not all)",
              "GenAI certificate (In specific programs, not all)",
            ],
          },
          {
            question:
              "Who are the major collaborators with the certifications provided by Learnbay?",
            answer: [
              "IBM, Microsoft, IITs, NASSCOM, and AI Startups are the major collaborators that provide industry-recognized certifications.",
            ],
          },
          {
            question: "Is the IBM Certification worth it?",
            answer: [
              "Yes. IBM certifications are crucial for professionals to lead a rewarding career in Data Science or Generative AI. These certifications are promising, given IBM's global position, which creates numerous opportunities.",
            ],
          },
          {
            question: "Are IIT-backed certifications applicable for definite career growth?",
            answer: [
              "Yes. Learning from the prestigious IITs can be expensive. However, we offer IIT-backed certifications that drive growth. Professionals learn directly from IIT experts and validate their skills via their certifications.",
            ],
          },
          {
            question: "What is the uniqueness of an AI startup certificate?",
            answer: [
              "We offer an AI startup certificate when you work directly with emerging AI startup projects. Such certifications validate your real-time work experience, enabling a seamless career transition in your domain.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "support-payment",
    title: "Support And Payment",
    tagline: "Support, admissions, fees and payment options.",
    groups: [
      {
        label: "Support",
        faqs: [
          {
            question: "How can I contact Learnbay support?",
            answer: [
              // TODO(learnbay): the supplied copy carried a placeholder number
              // ("+91 xxxxxx"); using the number already published in the footer.
              "You can email us at contacts@learnbay.co or call us at +91 77956 87988. Our technical support team is available 7 days a week.",
            ],
          },
          {
            question: "What is the response time for technical support queries?",
            answer: [
              "Our 24/7 learner support system will reach out to you within 15–20 minutes of receiving your query ticket. Our experts are here to provide you with the most feasible solutions.",
            ],
          },
          {
            question: "How can I contact Learnbay for course-related questions?",
            answer: [
              "You can raise your queries through our Learnbay app, and our 24/7 learner support system will resolve your course-related questions within a few minutes.",
            ],
          },
        ],
      },
      {
        label: "Admissions",
        faqs: [
          {
            question: "What is the admission procedure at Learnbay?",
            answer: [
              "We have a 3-step admission process that assesses your eligibility, helps you select the right course through career counselling, and completes your enrollment. In short, it is a continuous process that goes through an evaluation call, a screening call, and blocking your seat.",
            ],
          },
          {
            question: "Can I get a demo class before finalizing and blocking my seat?",
            answer: [
              "Yes. You can request a demo class for your preferred course to assess its relevance to today's work environment.",
            ],
          },
        ],
      },
      {
        label: "Fees & Payment",
        faqs: [
          {
            question: "How much do data science courses cost?",
            answer: [
              "The data science course fees in India have a different cost structure. However, it costs between INR 75,000 and INR 3,25,000 plus 18% GST at Learnbay.",
            ],
          },
          {
            question:
              "Are there any special offers or discounts available when enrolling in a course?",
            answer: [
              "We offer a 15%–20% discount to early birds on special occasions. Yet, a group discount is available for learners who join with one or more friends.",
            ],
            bullets: [
              "Group of 2: 5% extra discount",
              "Group of 3: 8% additional discount",
              "Group of 4+: Max 10% discount",
            ],
          },
          {
            question: "What payment options are available?",
            answer: [
              "We offer multiple payment options, including debit/credit cards, no-cost EMI plans, UPI payments, and interest-free loans.",
            ],
          },
          {
            question: "What is the no-cost EMI option?",
            answer: [
              "There are promising no-cost EMI options available at Learnbay to help learners afford a career transition. It means that you can pay course fees without incurring any additional interest.",
            ],
          },
          {
            question: "What are the alternatives to no-cost EMI?",
            answer: [
              "As an alternative to no-cost EMI, learners can opt for interest-free loans with minimal documentation.",
            ],
          },
          {
            question: "What is the eligibility for a scholarship?",
            answer: [
              "Anyone enrolling in a course can be eligible for a scholarship. Career counsellors will assess your skills, expertise, and industry experience to determine next steps. Hence, eligible learners will get a 25% scholarship.",
            ],
          },
          {
            question: "Is there any refund policy if I wish to withdraw from a course?",
            answer: [
              "Yes. Learners opting for any program at Learnbay are advised to review the Refund/Cancellation Policy before enrolling.",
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
