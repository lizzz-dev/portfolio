export type ProjectCategory = "All" | "Applied AI" | "Full-Stack" | "Frontend / 3D";

export interface SystemFlowStep {
  label: string;
  detail: string;
}

export interface VerifiedMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  slug: string;
  index: string;
  title: string;
  context: string;
  year: string;
  isLive: boolean;
  categories: Exclude<ProjectCategory, "All">[];
  summary: string;
  shortNote: string;
  stackLabel: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  role: string;
  problem: string;
  systemFlow: SystemFlowStep[];
  whatIBuilt: string[];
  verifiedMetrics: VerifiedMetric[];
  imageSrc: string;
  imageAlt: string;
  imageAspect: "wide" | "tall" | "landscape" | "editorial";
}

export interface StackCategory {
  title: string;
  note: string;
  items: string[];
}

export interface CredentialItem {
  title: string;
  organization: string;
  period: string;
  detail: string;
  credentialId?: string;
  verifyUrl?: string;
  verifyLabel?: string;
  featured?: boolean;
}

export const SITE_META = {
  name: "Leeza Nawaz",
  roleLine: "FULL-STACK AI DEVELOPER · SIALKOT, PAKISTAN",
  headline:
    "Full-stack web apps and applied AI tools — from U.S. FDA export compliance to vision-based ingredient auditing.",
  supportingLine:
    "7th-semester BS IT student & Pak Angels Cohort 11 Top Performer building end to end across frontend, APIs, databases, and applied AI.",
  heroImageSrc: "/images/hero-sculpture.jpg",
  heroImageAlt:
    "Warm editorial still life of a matte espresso ceramic arch, unbleached archival paper, and bronze sphere in morning light",
  email: "leezanawaz9@gmail.com",
  location: "Sialkot, Pakistan",
  copyright: "Leeza Nawaz — Sialkot, Pakistan · © 2026",
  github: "https://github.com/lizzz-dev",
  linkedin: "https://www.linkedin.com/in/leeza-nawaz-a25284406/",
  education: {
    degree: "BS Information Technology (7th Semester)",
    institution: "University of Management and Technology, Sialkot",
    expected: "Expected 2027",
    cgpa: "3.43 / 4.00",
  },
  bio: [
    "I am a 7th-semester BS Information Technology student at the University of Management and Technology, Sialkot (Expected 2027, CGPA 3.43/4.00).",
    "As a solo end-to-end builder, I work across the full lifecycle of a product — interface architecture, backend APIs, relational data modeling, and applied AI pipelines grounded in real verification workflows.",
    "I am currently seeking a Full-Stack AI or Software Engineering internship where I can ship reliable systems with thoughtful engineering teams.",
  ],
} as const;

export const PROJECT_FILTERS: ProjectCategory[] = [
  "All",
  "Applied AI",
  "Full-Stack",
  "Frontend / 3D",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "export-ready",
    index: "I",
    title: "Export Ready",
    context: "Final Year Project",
    year: "2026–Present",
    isLive: false,
    categories: ["Applied AI", "Full-Stack"],
    shortNote:
      "U.S. FDA Import Alert 76-01 decision support and unified 21-field compliance schema for surgical instrument manufacturers.",
    summary:
      "Regulatory compliance decision-support platform for Pakistani surgical instrument manufacturers targeting U.S. FDA requirements. Stream Lead for FDA Import Alert 76-01 (DWPE, Green List exemption, 19 QSR audit elements), unified 21-field JSON/CSV schema for ontology and RAG ingestion.",
    stackLabel: "TypeScript · React · Decision Support · RAG",
    stack: ["TypeScript", "React", "Decision Support", "RAG"],
    repoUrl: "https://github.com/lizzz-dev/EXPORT-READY",
    role: "Stream Lead — FDA Import Alert 76-01 & Schema Design",
    problem:
      "Surgical instrument exporters in Sialkot navigate complex U.S. FDA compliance documentation where Detention Without Physical Examination (DWPE) rules, Green List exemption pathways, and QSR audit requirements are fragmented across dense regulatory text.",
    systemFlow: [
      {
        label: "Regulatory Sources",
        detail: "FDA Import Alert 76-01, DWPE & Green List exemption criteria",
      },
      {
        label: "Unified Schema",
        detail:
          "21-field JSON/CSV regulatory normalization across 19 QSR audit elements",
      },
      {
        label: "Ontology & RAG Layer",
        detail:
          "Structured ingestion pipeline prepared for grounded regulatory retrieval",
      },
      {
        label: "Decision Support UI",
        detail:
          "React & TypeScript interface surfacing actionable compliance readiness",
      },
    ],
    whatIBuilt: [
      "Led the FDA Import Alert 76-01 regulatory stream covering DWPE triggers, Green List exemption requirements, and 19 QSR audit elements.",
      "Designed a unified 21-field JSON/CSV data schema tailored for ontology mapping and downstream RAG ingestion.",
      "Built the React and TypeScript decision-support interface to translate regulatory rules into clear compliance workflows for manufacturers.",
    ],
    verifiedMetrics: [
      { value: "76-01", label: "FDA Import Alert Stream" },
      { value: "19", label: "QSR Audit Elements" },
      { value: "21", label: "Unified JSON/CSV Fields" },
    ],
    imageSrc: "/images/project-export-ready.jpg",
    imageAlt:
      "Brushed stainless steel surgical instruments arranged with precision on warm unbleached linen paper beside dark walnut wood",
    imageAspect: "wide",
  },
  {
    slug: "taqwalens",
    index: "II",
    title: "TaqwaLens",
    context: "Pak Angels Final Hackathon",
    year: "2026",
    isLive: true,
    categories: ["Applied AI", "Full-Stack"],
    shortNote:
      "Multi-model vision ingredient & E-code auditor backed by a 720+ entry reference database.",
    summary:
      "Agentic food ingredient & E-code compliance auditor backed by a 720+ E-code reference database. Multi-model vision pipeline using Llama 3.2 11B Vision via Groq LPU with Gemini Flash fallback.",
    stackLabel:
      "Next.js 14 · TypeScript · Tailwind CSS · FastAPI · Groq LPU · Gemini Flash",
    stack: [
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Groq LPU",
      "Gemini Flash",
    ],
    repoUrl: "https://github.com/lizzz-dev/taqwalens",
    liveUrl: "https://taqwalens.vercel.app/#gateway",
    role: "Full-Stack & Applied AI Builder",
    problem:
      "Reading dense packaged-food ingredient labels and decoding numeric E-code additives manually is error-prone and slow, especially when relying on a single vision model that can hit rate limits or extraction uncertainty.",
    systemFlow: [
      {
        label: "Label Capture",
        detail: "Food ingredient image uploaded via Next.js 14 frontend",
      },
      {
        label: "Primary Vision",
        detail: "Llama 3.2 11B Vision executed via Groq LPU inference",
      },
      {
        label: "Resilient Fallback",
        detail: "Automatic routing to Gemini Flash on extraction fallback",
      },
      {
        label: "Reference Audit",
        detail: "FastAPI matches parsed ingredients against 720+ E-code entries",
      },
    ],
    whatIBuilt: [
      "Engineered a multi-model vision pipeline combining Llama 3.2 11B Vision via Groq LPU with automatic Gemini Flash fallback.",
      "Backed the agentic auditor with a structured 720+ E-code compliance reference database exposed through FastAPI.",
      "Built and deployed the Next.js 14, TypeScript, and Tailwind CSS web interface live on Vercel.",
    ],
    verifiedMetrics: [
      { value: "720+", label: "E-Code Reference Entries" },
      { value: "11B", label: "Llama 3.2 Vision Model" },
      { value: "2-Tier", label: "Groq LPU → Gemini Flash" },
    ],
    imageSrc: "/images/project-taqwalens.jpg",
    imageAlt:
      "Precision brass-rimmed optical magnifying glass over botanical spices, grains, and amber apothecary glass on warm travertine",
    imageAspect: "tall",
  },
  {
    slug: "rescueai",
    index: "III",
    title: "RescueAI",
    context: "HEC-NCEAC & PEC Cohort 11 Midterm Hackathon",
    year: "2026",
    isLive: true,
    categories: ["Applied AI", "Full-Stack", "Frontend / 3D"],
    shortNote:
      "Multi-agent emergency command center with 3D terrain view, RAG SOP guidance, and commander approval gate.",
    summary:
      "Multi-agent emergency operations and disaster response command center with 3D geospatial visualization, RAG-powered SOP guidance, human-in-the-loop commander approval, and immutable audit trail.",
    stackLabel: "Python · FastAPI · React · Docker · Multi-Agent AI",
    stack: ["Python", "FastAPI", "React", "Docker", "Multi-Agent AI"],
    repoUrl: "https://github.com/lizzz-dev/RescueAI",
    liveUrl: "https://rescue-ai-mocha.vercel.app",
    role: "End-to-End Architecture & Command Center Build",
    problem:
      "Disaster response teams require rapid coordination across situational data, standard operating procedures, and resource dispatch — without handing autonomous execution over to unverified AI decisions.",
    systemFlow: [
      {
        label: "Incident Intake",
        detail: "Live geospatial context rendered inside the 3D command surface",
      },
      {
        label: "Multi-Agent Triage",
        detail: "Specialized agents analyze conditions and query RAG-powered SOPs",
      },
      {
        label: "Commander Gate",
        detail: "Human-in-the-loop approval required before operational action",
      },
      {
        label: "Audit Trail",
        detail: "Immutable log records recommendations, approvals, and actions",
      },
    ],
    whatIBuilt: [
      "Architected a multi-agent emergency operations backend in Python, FastAPI, and Docker.",
      "Integrated RAG-powered SOP guidance paired with a strict human-in-the-loop commander approval checkpoint.",
      "Built the React command center with 3D geospatial visualization and an immutable operational audit trail.",
    ],
    verifiedMetrics: [
      { value: "3D", label: "Geospatial Command View" },
      { value: "HITL", label: "Commander Approval Gate" },
      { value: "SOP", label: "RAG-Grounded Guidance" },
    ],
    imageSrc: "/images/project-rescueai.jpg",
    imageAlt:
      "Sculpted matte plaster and warm clay topographic contour relief terrain model lit by low golden side light",
    imageAspect: "landscape",
  },
  {
    slug: "mindbridge-rag",
    index: "IV",
    title: "MindBridge-RAG",
    context: "RAG Evaluation Prototype",
    year: "2026",
    isLive: false,
    categories: ["Applied AI"],
    shortNote:
      "Safety-aware RAG evaluation benchmark achieving 4.87/5 faithfulness, 5.00/5 safety, and 0 unsafe flags.",
    summary:
      "Safety-aware RAG evaluation system using 30 corpus chunks from 5 sources, 60 benchmark questions, and 45 human-evaluated responses. S2 achieved 4.87/5 faithfulness, 5.00/5 safety, and 0 unsafe flags.",
    stackLabel: "Python · LangChain · Gemini API · Streamlit · Pandas",
    stack: ["Python", "LangChain", "Gemini API", "Streamlit", "Pandas"],
    repoUrl: "https://github.com/lizzz-dev/MindBridge-RAG",
    role: "Creator — Corpus Curation, Pipeline & Evaluation",
    problem:
      "Retrieval-augmented generation prototypes in sensitive domains cannot rely on subjective spot checks alone; they require reproducible benchmark corpora, safety rubrics, and human-evaluated scoring.",
    systemFlow: [
      {
        label: "Curated Corpus",
        detail: "30 structured chunks indexed from 5 verified source documents",
      },
      {
        label: "RAG Pipeline",
        detail: "LangChain retrieval and Gemini API synthesis with safety framing",
      },
      {
        label: "Benchmark Suite",
        detail: "60 evaluation questions run across system configurations",
      },
      {
        label: "Human Review",
        detail: "45 human-evaluated responses logged and analyzed with Pandas",
      },
    ],
    whatIBuilt: [
      "Assembled an evaluation corpus of 30 chunks from 5 sources paired with 60 structured benchmark questions.",
      "Implemented the retrieval and synthesis prototype using Python, LangChain, Gemini API, and Streamlit.",
      "Conducted structured analysis across 45 human-evaluated responses in Pandas, reaching S2 results of 4.87/5 faithfulness, 5.00/5 safety, and 0 unsafe flags.",
    ],
    verifiedMetrics: [
      { value: "4.87/5", label: "S2 Faithfulness" },
      { value: "5.00/5", label: "S2 Safety Score" },
      { value: "0", label: "Unsafe Flags (S2)" },
      { value: "45", label: "Human-Evaluated Responses" },
    ],
    imageSrc: "/images/project-mindbridge.jpg",
    imageAlt:
      "Cotton-rag archival index cards fanned beside an open cream notebook and matte espresso pen in morning shadow",
    imageAspect: "editorial",
  },
  {
    slug: "kroma-roasters",
    index: "V",
    title: "Kroma Roasters",
    context: "DataCrumbs Bootcamp Capstone",
    year: "2026",
    isLive: true,
    categories: ["Frontend / 3D"],
    shortNote:
      "Interactive specialty coffee showcase with a Three.js 3D asset, dynamic roast slider, and waitlist modal.",
    summary:
      "Interactive specialty coffee platform featuring a 3D coffee asset, dynamic roast explorer slider, and premiere waitlist modal (prototyped with Lovable).",
    stackLabel: "React · TypeScript · Three.js · Tailwind CSS · Framer Motion",
    stack: ["React", "TypeScript", "Three.js", "Tailwind CSS", "Framer Motion"],
    repoUrl: "https://github.com/lizzz-dev/kroma-roasters-lizz",
    liveUrl: "https://kroma-roasters-lizz.lovable.app",
    role: "Interactive Frontend & 3D Experience (Prototyped with Lovable)",
    problem:
      "Specialty coffee brands online often flatten origin character and roast nuance into generic storefront grids rather than tactile exploration.",
    systemFlow: [
      {
        label: "3D Presentation",
        detail: "Interactive coffee asset integrated via Three.js",
      },
      {
        label: "Roast Explorer",
        detail: "Dynamic slider controlling roast progression and visual cues",
      },
      {
        label: "Motion Layer",
        detail: "Tactile transitions orchestrated with Framer Motion & Tailwind CSS",
      },
      {
        label: "Waitlist Capture",
        detail: "Premiere waitlist modal flow for release signups",
      },
    ],
    whatIBuilt: [
      "Built an interactive specialty coffee showcase featuring a Three.js 3D coffee asset (prototyped with Lovable).",
      "Created a dynamic roast explorer slider paired with Framer Motion transitions.",
      "Implemented the premiere waitlist modal and responsive React/TypeScript storefront layout.",
    ],
    verifiedMetrics: [
      { value: "Three.js", label: "Interactive 3D Asset" },
      { value: "Live", label: "Deployed on Lovable" },
    ],
    imageSrc: "/images/project-kroma.jpg",
    imageAlt:
      "Matte dark espresso ceramic pour-over carafe, tasting cup, and gradient scatter of roasted coffee beans on cream limestone",
    imageAspect: "tall",
  },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    title: "Languages",
    note: "Typed foundations & query craft",
    items: [
      "Python",
      "TypeScript",
      "JavaScript",
      "SQL",
      "HTML5",
      "CSS3",
      "Java",
    ],
  },
  {
    title: "Frontend & Motion",
    note: "Editorial interfaces, WebGL & choreography",
    items: [
      "React",
      "Next.js 14",
      "Tailwind CSS",
      "Vite",
      "Three.js (WebGL)",
      "Framer Motion",
      "GSAP",
      "Lenis",
      "Streamlit",
    ],
  },
  {
    title: "Backend & Databases",
    note: "APIs, relational modeling & access control",
    items: [
      "FastAPI",
      "REST APIs",
      "PostgreSQL",
      "MySQL",
      "Oracle Database (PL/SQL, RBAC)",
      "SQLite",
    ],
  },
  {
    title: "Applied AI & ML",
    note: "Grounded retrieval, vision & agentic pipelines",
    items: [
      "RAG",
      "Multi-Agent Systems",
      "Vision LLMs",
      "LangChain",
      "Gemini API",
      "Groq LPU",
      "Pandas",
    ],
  },
  {
    title: "DevOps & Tools",
    note: "Packaging, version control & deployment",
    items: [
      "Docker",
      "Docker Compose",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Vercel",
      "LaTeX",
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    title: "Pak Angels Gen AI — Top Performer",
    organization: "Cohort 11 · Aspire Pakistan",
    period: "Aug–Oct 2026",
    detail:
      "Recognized as a Top Performer in the national Generative AI fellowship across applied AI engineering sprints and capstone hackathons.",
    credentialId: "PAGAI-TP-0177",
    verifyUrl:
      "https://aspirepk.org/hub/certificate/d7c115a8-d68f-4fcb-ae8e-58b7aafd3856/",
    verifyLabel: "Verify Certificate",
    featured: true,
  },
  {
    title: "Google AI Essentials",
    organization: "Google via HEC Pakistan",
    period: "Jul–Sep 2026",
    detail:
      "All 3 courses completed: Intro to AI, Maximize Productivity With AI Tools, Discover the Art of Prompting.",
  },
  {
    title: "DataCrumbs AI & Data Science Bootcamp",
    organization: "DataCrumbs",
    period: "2026–Present",
    detail:
      "Hands-on track spanning data workflows, applied modeling, and full-stack capstone delivery (Kroma Roasters).",
  },
  {
    title: "CreateX AI Application Competition",
    organization: "UMT CS Society & Patronecs",
    period: "2026",
    detail: "Presented StudyMate AI in the live application competition.",
  },
];

export const FOOTER_LINKS = [
  { label: "GitHub", href: "https://github.com/lizzz-dev" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/leeza-nawaz-a25284406/",
  },
  {
    label: "RescueAI Live",
    href: "https://rescue-ai-mocha.vercel.app",
  },
  {
    label: "TaqwaLens Live",
    href: "https://taqwalens.vercel.app/#gateway",
  },
  {
    label: "Kroma Roasters Live",
    href: "https://kroma-roasters-lizz.lovable.app",
  },
] as const;

export const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Credentials", href: "#credentials" },
  { label: "Contact", href: "#contact" },
] as const;
