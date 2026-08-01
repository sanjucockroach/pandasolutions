export type Audience = "schools-edtech" | "software-business";
export type Accent = "orange" | "teal" | "blue" | "green" | "violet";

export type Service = {
  id: string;
  number: `0${1 | 2 | 3 | 4 | 5}`;
  audience: Audience;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  capabilities: readonly [string, string, string];
  outcome: string;
  accent: Accent;
  image: { src: string; alt: string; focalPoint?: string };
  ctaLabel: string;
  whatsappTopic: string;
};

export const schoolServices: readonly Service[] = [
  {
    id: "ncert-deck",
    number: "01",
    audience: "schools-edtech",
    name: "NCERT Deck",
    eyebrow: "Classes 6-10",
    summary: "Structured learning support for Classes 6-10.",
    description:
      "NCERT Deck gives schools a structured, classroom-ready format that supports concept clarity, quick learning and chapter-wise revision. It is designed to complement teacher-led instruction, with product coverage and deployment discussed directly with each institution.",
    capabilities: ["Concept clarity", "Quick learning", "Chapter-wise revision"],
    outcome: "A practical format that can sit alongside teacher-led instruction.",
    accent: "orange",
    image: {
      src: "/images/ncert-deck/ncert-deck-class-8.webp",
      alt: "NCERT Class 8 Deck product boxes with illustrated subject revision cards",
    },
    ctaLabel: "Ask about NCERT Deck",
    whatsappTopic: "NCERT Deck",
  },
  {
    id: "content-development",
    number: "02",
    audience: "schools-edtech",
    name: "Classroom Content Development and Interactive E-books",
    eyebrow: "Learning content",
    summary: "Clear, visual and engaging digital learning experiences.",
    description:
      "Turn curriculum and institutional knowledge into content that is easier to explain, explore and revisit. PANDA shapes visual explanations, interactive pages and structured digital journeys around the teaching context and the people who will use them.",
    capabilities: ["Visual explanations", "Interactive pages", "Structured learning journeys"],
    outcome: "Learning content organised for clarity, interaction and repeat use.",
    accent: "teal",
    image: {
      src: "/images/schools/content-development.webp",
      alt: "Educator developing interactive learning content on a tablet",
    },
    ctaLabel: "Discuss content development",
    whatsappTopic: "Classroom content development and interactive e-books",
  },
  {
    id: "lms-erp",
    number: "03",
    audience: "schools-edtech",
    name: "School LMS and ERP",
    eyebrow: "School systems",
    summary: "Connect learning delivery with everyday school administration.",
    description:
      "PANDA can shape an LMS or ERP requirement around how the institution teaches and operates. The scope may bring learning delivery, student records, attendance, fees and reporting into a clearer system without implying a one-size-fits-all product.",
    capabilities: ["Learning delivery", "Student records", "Attendance, fees and reporting"],
    outcome: "A clearer system shaped around the school’s actual workflows.",
    accent: "blue",
    image: {
      src: "/images/schools/lms-erp.webp",
      alt: "School administrator and teacher reviewing an operational system",
    },
    ctaLabel: "Discuss an LMS or ERP requirement",
    whatsappTopic: "School LMS or ERP",
  },
  {
    id: "school-websites",
    number: "04",
    audience: "schools-edtech",
    name: "Website Development and Integration",
    eyebrow: "Digital experience",
    summary: "A credible school website connected to the systems people use.",
    description:
      "Create a responsive digital front door for families, staff and prospective students. PANDA plans admissions and enquiry journeys, presents the institution clearly and integrates the website with approved existing systems where the operating context requires it.",
    capabilities: ["Responsive experience", "Admissions journeys", "System integration"],
    outcome: "A school website that supports communication, enquiry and connection.",
    accent: "green",
    image: {
      src: "/images/schools/website-integration.webp",
      alt: "School team planning a responsive admissions website",
    },
    ctaLabel: "Discuss a school website",
    whatsappTopic: "School website development and integration",
  },
  {
    id: "school-ai",
    number: "05",
    audience: "schools-edtech",
    name: "AI Automation and Support",
    eyebrow: "Human-led automation",
    summary: "Support repetitive workflows while keeping people in control.",
    description:
      "Use AI to assist with routine enquiries, follow-ups and information routing while preserving human hand-off. PANDA maps the workflow, identifies the right points for oversight and shapes automation around the school’s communication responsibilities.",
    capabilities: ["Enquiry handling", "Follow-up workflows", "Human hand-off"],
    outcome: "More consistent support with visible human oversight.",
    accent: "violet",
    image: {
      src: "/images/schools/ai-support.webp",
      alt: "School office staff handling an enquiry with a colleague available to assist",
    },
    ctaLabel: "Discuss school automation",
    whatsappTopic: "AI automation and support for schools",
  },
] as const;

export const businessServices: readonly Service[] = [
  {
    id: "applications",
    number: "01",
    audience: "software-business",
    name: "Web and Mobile Applications",
    eyebrow: "Digital products",
    summary: "Responsive products shaped around real users and priorities.",
    description:
      "PANDA supports product discovery and translates real user and business requirements into responsive web and mobile application experiences. The work starts with the operating context so the resulting product has a clear purpose and maintainable scope.",
    capabilities: ["Product discovery", "Responsive web applications", "Mobile application experiences"],
    outcome: "A product direction connected to users, workflows and business priorities.",
    accent: "blue",
    image: {
      src: "/images/business/applications.webp",
      alt: "Product team mapping a web and mobile application experience",
    },
    ctaLabel: "Discuss an application",
    whatsappTopic: "Web or mobile application",
  },
  {
    id: "ai-workflows",
    number: "02",
    audience: "software-business",
    name: "AI Workflow Agents",
    eyebrow: "Connected work",
    summary: "Connect tasks, systems and approvals through AI-supported workflows.",
    description:
      "Map multi-step work across the systems and people involved, then apply AI where it can reduce repetitive effort. PANDA keeps system hand-offs and human approvals visible so the workflow supports the operation rather than hiding it.",
    capabilities: ["Multi-step workflows", "System hand-offs", "Human approvals"],
    outcome: "Automation with human oversight at the points that matter.",
    accent: "violet",
    image: {
      src: "/images/business/ai-workflows.webp",
      alt: "Operations team mapping a multi-step workflow with connected cards",
    },
    ctaLabel: "Discuss an AI workflow",
    whatsappTopic: "AI workflow agents",
  },
  {
    id: "crm",
    number: "03",
    audience: "software-business",
    name: "CRM Implementation and Custom CRM Development",
    eyebrow: "Customer operations",
    summary: "Customer workflows organised around the way the team works.",
    description:
      "Implement a CRM platform or shape a custom system around the organisation’s sales and customer processes. PANDA can organise pipelines, customer-data workflows and operating views without committing the business to an unsuitable generic model.",
    capabilities: ["CRM implementation", "Custom pipelines", "Customer-data workflows"],
    outcome: "A clearer customer system aligned with the team’s working model.",
    accent: "teal",
    image: {
      src: "/images/business/crm.webp",
      alt: "Sales and operations colleagues reviewing a customer pipeline",
    },
    ctaLabel: "Discuss a CRM requirement",
    whatsappTopic: "CRM implementation or custom CRM development",
  },
  {
    id: "assistants",
    number: "04",
    audience: "software-business",
    name: "AI Voice and Customer Assistants",
    eyebrow: "Customer support",
    summary: "Support routine interactions with clear human escalation.",
    description:
      "Shape AI voice, customer-service and sales assistance around defined interactions and hand-off rules. PANDA focuses on the workflow around each assistant so customers can reach a person when judgement, context or accountability is required.",
    capabilities: ["AI voice agent", "Customer-service assistant", "Sales assistant"],
    outcome: "Assisted customer conversations with a clear path to a person.",
    accent: "orange",
    image: {
      src: "/images/business/assistants.webp",
      alt: "Customer-service professional supported by a supervising colleague",
    },
    ctaLabel: "Discuss an AI assistant",
    whatsappTopic: "AI voice, customer-service or sales assistant",
  },
  {
    id: "digital-growth",
    number: "05",
    audience: "software-business",
    name: "Social Media and SEO Optimisation",
    eyebrow: "Digital growth",
    summary: "A more consistent presence across content, search and performance.",
    description:
      "Build a practical system for social content, search visibility and ongoing performance improvement. PANDA connects planning and optimisation so the digital presence reflects the organisation clearly and can improve through measured use.",
    capabilities: ["Social-content systems", "Search visibility", "Performance optimisation"],
    outcome: "A repeatable digital presence that can improve with evidence.",
    accent: "green",
    image: {
      src: "/images/business/digital-growth.webp",
      alt: "Business team planning social content and search optimisation",
    },
    ctaLabel: "Discuss digital growth",
    whatsappTopic: "Social media and SEO optimisation",
  },
] as const;

export const audienceLabels: Record<Audience, string> = {
  "schools-edtech": "Schools & EdTech",
  "software-business": "Software & Business",
};
