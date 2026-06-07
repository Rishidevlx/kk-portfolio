export interface CoreInfo {
  name: string;
  role: string;
  tagline: string;
  focusHighlights: string;
}

export interface Experience {
  role: string;
  company?: string;
  duration?: string;
  description: string;
}

export interface ExpertiseCategory {
  title: string;
  items: string[];
}

export interface AudienceHelp {
  title: string;
  description: string;
  listLabel: string;
  listItems: string[];
  advisoryLabel: string;
  advisoryItems: string[];
}

export interface EngagementModel {
  title: string;
  bestFor?: string;
  duration?: string;
  includes: string[];
}

export interface ValueProp {
  title: string;
  description: string;
}

export const coreInfo: CoreInfo = {
  name: "Karunakaran Vijayaraghavan",
  role: "Technical Advisor for Academics, Startups & Growing Businesses",
  tagline: "Helping institutions, founders, and organizations transform ideas into scalable technology solutions through strategic advisory, enterprise systems expertise, and modern AI-driven innovation.",
  focusHighlights: "From Higher Education Systems to Product Strategy, ERP, Integrations, and AI Enablement.",
};

export const shortIntro = {
  quote: "Technology is no longer just about software—it is about making the right decisions at the right time.",
  paragraphs: [
    "I help academic institutions, startups, and businesses navigate technology challenges, evaluate solutions, optimize operations, and build scalable digital products.",
    "With professional experience spanning enterprise consulting, ERP ecosystems, integrations, software development, and emerging AI technologies, I work as a trusted advisor for organizations looking to align technology with business outcomes.",
    "Currently working as Banner Saas Developer, with prior experience as an Associate Consultant at Ellucian, supporting higher education institutions and enterprise technology initiatives."
  ]
};

export const experiences: Experience[] = [
  {
    role: "Banner SaaS Developer",
    description: "Supporting higher education technology ecosystems, enterprise applications, integrations, automation, and operational improvements."
  },
  {
    role: "Associate Consultant",
    company: "Ellucian",
    duration: "2.8 Years",
    description: "Worked closely with higher education institutions on enterprise systems, ERP processes, integrations, implementation support, and technical consulting initiatives."
  },
  {
    role: "RPA Developer",
    company: "Clasys technology",
    duration: "6 Months",
    description: "Focused on automation, workflow optimization, and process efficiency through Robotic Process Automation solutions."
  }
];

export const expertise: ExpertiseCategory[] = [
  {
    title: "Higher Education Technology",
    items: [
      "Banner ERP",
      "Student Information Systems",
      "Academic Process Automation",
      "Integration Architecture",
      "Institutional Digital Transformation"
    ]
  },
  {
    title: "Enterprise Systems & ERP",
    items: [
      "ERP Strategy",
      "Business Process Optimization",
      "System Modernization",
      "Data Integration",
      "Technology Assessments"
    ]
  },
  {
    title: "Product Advisory",
    items: [
      "Product Discovery",
      "MVP Planning",
      "Technical Feasibility Validation",
      "Product Architecture Guidance",
      "Scalability Planning"
    ]
  },
  {
    title: "AI & Innovation",
    items: [
      "Generative AI",
      "Agentic AI",
      "LLM Applications",
      "Retrieval-Augmented Generation (RAG)",
      "AI Adoption Strategy",
      "AI-Enabled Workflows"
    ]
  },
  {
    title: "Solution Architecture",
    items: [
      "API Strategy",
      "Enterprise Integrations",
      "Cloud Architecture",
      "Automation Frameworks",
      "Technology Roadmaps"
    ]
  }
];

export const howIHelp: { [key: string]: AudienceHelp } = {
  academics: {
    title: "For Academic Institutions",
    description: "Helping universities and colleges improve operational efficiency through better use of ERP platforms, integrations, automation, and digital transformation initiatives.",
    listLabel: "Common Challenges",
    listItems: [
      "Fragmented systems",
      "Manual processes",
      "Integration bottlenecks",
      "Data inconsistencies",
      "Legacy technology limitations"
    ],
    advisoryLabel: "Advisory Areas",
    advisoryItems: [
      "ERP Optimization",
      "Banner Ecosystem Guidance",
      "Integration Planning",
      "Process Automation",
      "Technology Modernization"
    ]
  },
  startups: {
    title: "For Startups & Founders",
    description: "Many founders have great ideas but need technical clarity before investing time and money. I help founders answer critical questions.",
    listLabel: "Critical Questions",
    listItems: [
      "Is this idea technically feasible?",
      "What should the MVP include?",
      "Which technology stack should we choose?",
      "How much effort will it take?",
      "How can the product scale?",
      "How should the architecture be designed?"
    ],
    advisoryLabel: "Startup Advisory Services",
    advisoryItems: [
      "Product Strategy",
      "MVP Planning",
      "Technical Architecture Reviews",
      "AI Product Consultation",
      "Technology Selection",
      "Engineering Roadmap Planning"
    ]
  },
  businesses: {
    title: "For Businesses",
    description: "Technology should create business value—not complexity. I work with leadership teams to identify opportunities for automation, optimization, modernization, and digital growth.",
    listLabel: "Common Bottlenecks Avoided",
    listItems: [
      "Over-engineered stacks",
      "Unoptimized, expensive vendor contracts",
      "Underutilized system automation",
      "Misaligned agency/engineering roadmaps"
    ],
    advisoryLabel: "Engagement Areas",
    advisoryItems: [
      "Digital Transformation",
      "ERP Advisory",
      "Automation Opportunities",
      "AI Adoption Strategy",
      "Integration Assessments",
      "Technical Due Diligence"
    ]
  }
};

export const engagementModels: EngagementModel[] = [
  {
    title: "Advisory Session",
    bestFor: "Technical discussions, Architecture reviews, Product validation, Technology recommendations",
    duration: "60–90 Minutes",
    includes: [
      "One-on-one video call",
      "Immediate expert diagnostic & review",
      "Actionable technology stack recommendations",
      "Follow-up brief outlining top suggestions"
    ]
  },
  {
    title: "Strategic Consulting",
    bestFor: "Organizations requiring continuous guidance",
    duration: "Ongoing Engagement",
    includes: [
      "Regular advisory sessions",
      "Technical reviews & milestone planning",
      "Strategic digital transformation roadmap",
      "Ongoing architectural recommendations"
    ]
  },
  {
    title: "Product Advisory",
    bestFor: "Founders building active digital products",
    duration: "Launch-focused Support",
    includes: [
      "Interactive product discovery sessions",
      "MVP scope definition & feature pruning",
      "Technical roadmap creation & timing estimates",
      "AI opportunity audit & feasibility tests"
    ]
  },
  {
    title: "Technology Transformation Advisory",
    bestFor: "Institutions & businesses planning modernization",
    duration: "Assessment-driven Support",
    includes: [
      "Current-state system review & gap analysis",
      "Legacy integration hazard audit",
      "Target state transformation blueprint",
      "Implementation & vendor vetting suggestions"
    ]
  }
];

export const whyWorkWithMe: ValueProp[] = [
  {
    title: "Business-First Thinking",
    description: "Technology decisions are aligned with organizational goals and measurable outcomes."
  },
  {
    title: "Higher Education Expertise",
    description: "Deep exposure to academic systems, ERP ecosystems, and institutional technology operations."
  },
  {
    title: "Practical Guidance",
    description: "Recommendations are implementation-focused, not theoretical."
  },
  {
    title: "Independent Perspective",
    description: "Vendor-neutral advice based on what works best for the organization."
  },
  {
    title: "Continuous Learning",
    description: "Actively exploring emerging technologies, AI capabilities, automation frameworks, and innovation trends."
  }
];

export const testimonials = [
  {
    quote: "Karunakaran has the rare ability to understand both business requirements and technical complexities. His recommendations consistently help teams make informed decisions.",
    author: "Enterprise Client",
    role: "Digital Director"
  },
  {
    quote: "His experience in enterprise systems, integrations, and higher education technology brings clarity to challenging projects.",
    author: "Higher Ed Stakeholder",
    role: "Project sponsor"
  },
  {
    quote: "A reliable advisor who focuses on practical outcomes rather than unnecessary complexity.",
    author: "Startup Founder",
    role: "CEO & Co-founder"
  }
];

export const contactMeta = {
  email: "kk123karuna@gmail.com",
  subdomain: "techadvisor.lykspire.com",
  location: "Coimbatore, India",
  availability: {
    weekends: "Available only on weekends",
    weekdays: "Weekdays availability: 2 hours per day! After 2pm IST, 6pm AEST"
  },
  workingPhilosophy: "Technology should simplify complexity, accelerate growth, and create meaningful outcomes. My role is not just to recommend technology—but to help organizations make confident decisions that support long-term success.",
  tagline: "Bridging Academia, Business, and Technology Through Strategic Advisory."
};
