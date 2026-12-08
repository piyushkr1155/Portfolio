export type SkillBadgeItem = {
  label: string;
  accent: string;
  textColor?: string;
  iconKey:
    | "python"
    | "fastapi"
    | "nextjs"
    | "supabase"
    | "pgvector"
    | "langflow"
    | "gemini"
    | "postgres"
    | "tailwind"
    | "typescript"
    | "whatsapp"
    | "vercel"
    | "github";
};

export const SKILL_MARQUEE_ROWS: {
  direction: "left" | "right";
  duration: string;
  items: SkillBadgeItem[];
}[] = [
  {
    direction: "left",
    duration: "28s",
    items: [
      { label: "PYTHON", accent: "#FFD400", textColor: "#111111", iconKey: "python" },
      { label: "FASTAPI", accent: "#22C55E", textColor: "#111111", iconKey: "fastapi" },
      { label: "NEXT.JS", accent: "#FFFFFF", textColor: "#111111", iconKey: "nextjs" },
      { label: "SUPABASE", accent: "#22C55E", textColor: "#111111", iconKey: "supabase" },
      { label: "PGVECTOR", accent: "#25A9F4", textColor: "#111111", iconKey: "pgvector" },
    ],
  },
  {
    direction: "right",
    duration: "32s",
    items: [
      { label: "LANGFLOW", accent: "#E64937", textColor: "#FFFFFF", iconKey: "langflow" },
      { label: "GEMINI AI", accent: "#156BF5", textColor: "#FFFFFF", iconKey: "gemini" },
      { label: "POSTGRESQL", accent: "#25A9F4", textColor: "#111111", iconKey: "postgres" },
      { label: "TAILWIND", accent: "#FFD400", textColor: "#111111", iconKey: "tailwind" },
      { label: "TYPESCRIPT", accent: "#156BF5", textColor: "#FFFFFF", iconKey: "typescript" },
    ],
  },
  {
    direction: "left",
    duration: "25s",
    items: [
      { label: "WHATSAPP API", accent: "#22C55E", textColor: "#111111", iconKey: "whatsapp" },
      { label: "VERCEL", accent: "#FFFFFF", textColor: "#111111", iconKey: "vercel" },
      { label: "GITHUB", accent: "#FFD400", textColor: "#111111", iconKey: "github" },
      { label: "PYTHON", accent: "#25A9F4", textColor: "#111111", iconKey: "python" },
      { label: "NEXT.JS", accent: "#E64937", textColor: "#FFFFFF", iconKey: "nextjs" },
    ],
  },
  {
    direction: "right",
    duration: "30s",
    items: [
      { label: "FASTAPI", accent: "#FFD400", textColor: "#111111", iconKey: "fastapi" },
      { label: "GEMINI AI", accent: "#25A9F4", textColor: "#111111", iconKey: "gemini" },
      { label: "PGVECTOR", accent: "#22C55E", textColor: "#111111", iconKey: "pgvector" },
      { label: "LANGFLOW", accent: "#FFFFFF", textColor: "#111111", iconKey: "langflow" },
      { label: "SUPABASE", accent: "#156BF5", textColor: "#FFFFFF", iconKey: "supabase" },
    ],
  },
  {
    direction: "left",
    duration: "27s",
    items: [
      { label: "TYPESCRIPT", accent: "#FFD400", textColor: "#111111", iconKey: "typescript" },
      { label: "POSTGRESQL", accent: "#FFFFFF", textColor: "#111111", iconKey: "postgres" },
      { label: "TAILWIND", accent: "#25A9F4", textColor: "#111111", iconKey: "tailwind" },
      { label: "WHATSAPP API", accent: "#22C55E", textColor: "#111111", iconKey: "whatsapp" },
      { label: "VERCEL", accent: "#E64937", textColor: "#FFFFFF", iconKey: "vercel" },
      { label: "GITHUB", accent: "#156BF5", textColor: "#FFFFFF", iconKey: "github" },
    ],
  },
];

export type ProjectItem = {
  id: string;
  title: string;
  tag: string;
  accentColor: string;
  summary: string;
  architecture: string[];
  techTags: string[];
  liveUrl: string;
  githubUrl: string;
  metrics: string;
  mockupType: "mallmatrix" | "whatsapp" | "sih" | "finance";
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "mallmatrix",
    title: "MallMatrix",
    tag: "MULTI-AGENT AI • RETAIL OPS",
    accentColor: "#FFD400",
    summary:
      "Multi-agent mall & supermarket inventory platform using Langflow orchestrator agents, Python preprocessing, Supabase, and Next.js.",
    architecture: [
      "Langflow multi-agent orchestrator routing demand forecasting, anomaly detection, and reorder proposals.",
      "Python ETL & SKU normalization pipeline ingesting POS CSV/API streams with automated shelf-alert scoring.",
      "Supabase PostgreSQL + Realtime subscriptions powering live multi-aisle inventory dashboards in Next.js.",
      "Role-aware store manager workflows for approving automated purchase orders in one click.",
    ],
    techTags: ["Next.js", "Langflow", "Python", "Supabase", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://mallmatrix.vercel.app",
    githubUrl: "https://github.com/piyushkumar-dev/mallmatrix",
    metrics: "3 Orchestrated Agents • Real-Time SKU Sync",
    mockupType: "mallmatrix",
  },
  {
    id: "whatsapp-ai",
    title: "WhatsApp AI Automation Engine",
    tag: "RAG PIPELINE • MULTI-TENANT SAAS",
    accentColor: "#22C55E",
    summary:
      "Multi-tenant WhatsApp Business platform with FastAPI, Supabase pgvector RAG retrieval, Google Gemini, Meta Cloud API, and Next.js broadcast dashboard.",
    architecture: [
      "FastAPI webhook ingestion engine verifying Meta Cloud API signatures and isolating tenant state.",
      "Supabase pgvector semantic chunking & retrieval pipeline grounding Gemini replies in verified business docs.",
      "Next.js broadcast command deck for campaign templates, lead tagging, and human handoff overrides.",
      "Low-latency asynchronous worker queue keeping p95 reply turnaround snappy under concurrent customer spikes.",
    ],
    techTags: ["FastAPI", "Gemini AI", "pgvector", "Meta Cloud API", "Next.js", "Supabase"],
    liveUrl: "https://wa-ai-engine.vercel.app",
    githubUrl: "https://github.com/piyushkumar-dev/whatsapp-ai-automation",
    metrics: "pgvector RAG • Multi-Tenant Webhooks",
    mockupType: "whatsapp",
  },
  {
    id: "sih-surveillance",
    title: "SIH Surveillance",
    tag: "SMART MONITORING • ANALYTICS",
    accentColor: "#E64937",
    summary:
      "Real-time smart monitoring & analytics web application built for Smart India Hackathon workflows and deployed on Vercel.",
    architecture: [
      "Real-time incident & zone telemetry console built to surface priority alerts across camera nodes.",
      "Modular alert triage pipeline categorizing event severity, timestamps, and responder dispatch status.",
      "Responsive dark command-room UI with zero-clutter status indicators and rapid filter controls.",
      "Production-ready Vercel deployment pipeline optimized for instant hackathon demos and field testing.",
    ],
    techTags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel", "Analytics UI"],
    liveUrl: "https://sih-surveillance.vercel.app",
    githubUrl: "https://github.com/piyushkumar-dev/sih-surveillance",
    metrics: "Smart India Hackathon • Live on Vercel",
    mockupType: "sih",
  },
  {
    id: "finance-assistant",
    title: "Finance Assistant",
    tag: "FINTECH • EXPENSE INTELLIGENCE",
    accentColor: "#25A9F4",
    summary:
      "Intelligent personal finance tracker and analytics web app for clean budgeting and expense insights.",
    architecture: [
      "Clean transaction categorization engine turning raw daily spend into clear monthly burn-rate views.",
      "Interactive category budget guardrails highlighting recurring subscriptions and savings runway.",
      "Data-rich vector chart visualizations built for immediate mobile and desktop legibility.",
      "Fast local-first state transitions paired with structured persistent ledger storage.",
    ],
    techTags: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Data Viz"],
    liveUrl: "https://finance-assistant-pk.vercel.app",
    githubUrl: "https://github.com/piyushkumar-dev/finance-assistant",
    metrics: "Smart Budgets • Expense Analytics",
    mockupType: "finance",
  },
];

export type MilestoneItem = {
  id: string;
  period: string;
  title: string;
  subtitle: string;
  badge: string;
  accent: string;
};

export const JOURNEY_MILESTONES: MilestoneItem[] = [
  {
    id: "hit-2025",
    period: "2025",
    title: "Started B.Tech CSE (Data Science)",
    subtitle: "Haldia Institute of Technology — building CS fundamentals, data pipelines & full-stack craft.",
    badge: "ORIGIN",
    accent: "#FFD400",
  },
  {
    id: "ecell-2026",
    period: "Mid 2026",
    title: "E-Cell Web & Campus Initiatives",
    subtitle: "Shipped E-Cell web experiences, campus tools & scalable neo-brutalist UI/UX systems.",
    badge: "LEADERSHIP",
    accent: "#FFFFFF",
  },
  {
    id: "hackathons-2026",
    period: "Late 2026",
    title: "Hacktoberfest 2026, MLH & Tata Challenge",
    subtitle: "Open-source PRs, MLH Builders sprints, and competing in the Tata Imagination Challenge.",
    badge: "COMMUNITY",
    accent: "#E64937",
  },
  {
    id: "now-ai",
    period: "Now",
    title: "Multi-Agent AI & Full-Stack SaaS",
    subtitle: "Architecting MallMatrix & WhatsApp RAG Automation platforms that turn complex ops into clean UX.",
    badge: "BUILDING",
    accent: "#22C55E",
  },
];

export type ServiceItem = {
  id: string;
  title: string;
  stack: string;
  description: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  stickerText: string;
  stickerRotate: string;
  iconKey: "globe" | "bot" | "server" | "message" | "palette";
};

export const SERVICES: ServiceItem[] = [
  {
    id: "fullstack",
    title: "Full-Stack Web Apps",
    stack: "Next.js • TypeScript • Tailwind",
    description:
      "Production web applications from App Router architecture and auth to responsive, tactile user interfaces.",
    badge: "WEB SYSTEMS",
    badgeBg: "#156BF5",
    badgeText: "#FFFFFF",
    stickerText: "SSR + EDGE",
    stickerRotate: "-rotate-6",
    iconKey: "globe",
  },
  {
    id: "ai-agents",
    title: "AI Agents & RAG Systems",
    stack: "Langflow • Gemini • pgvector",
    description:
      "Multi-agent orchestrators and citation-grounded RAG pipelines engineered for accuracy, speed, and control.",
    badge: "AI ENGINEERING",
    badgeBg: "#FFD400",
    badgeText: "#111111",
    stickerText: "VECTOR RAG",
    stickerRotate: "rotate-6",
    iconKey: "bot",
  },
  {
    id: "backend-apis",
    title: "Backend & APIs",
    stack: "Python • FastAPI • Supabase",
    description:
      "High-throughput REST APIs, PostgreSQL schemas, async workers, and clean data preprocessing pipelines.",
    badge: "CORE INFRA",
    badgeBg: "#22C55E",
    badgeText: "#111111",
    stickerText: "ASYNC PYTHON",
    stickerRotate: "-rotate-3",
    iconKey: "server",
  },
  {
    id: "whatsapp-automation",
    title: "WhatsApp & Workflow Automation",
    stack: "Meta Cloud API • Webhooks",
    description:
      "Multi-tenant messaging bots, verified webhook handlers, broadcast dashboards, and automated CRM triggers.",
    badge: "AUTOMATION",
    badgeBg: "#25A9F4",
    badgeText: "#111111",
    stickerText: "24/7 FLOWS",
    stickerRotate: "rotate-3",
    iconKey: "message",
  },
  {
    id: "ui-prototyping",
    title: "UI Prototyping & Product Design",
    stack: "Minimal Dark/Neo-Brutalist UI",
    description:
      "Distinctive design systems, scrollytelling layouts, interactive SVG illustrations, and kinetic prototypes.",
    badge: "PRODUCT CRAFT",
    badgeBg: "#E64937",
    badgeText: "#FFFFFF",
    stickerText: "TACTILE UI",
    stickerRotate: "-rotate-6",
    iconKey: "palette",
  },
];

export const CONTACT_NEEDS = [
  "Full-Stack App",
  "AI Agent / RAG",
  "Automation Bot",
  "Freelance / Internship",
] as const;

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    handle: "@piyushkr1155",
    href: "https://github.com/piyushkr1155",
    key: "github",
  },
  {
    label: "LinkedIn",
    handle: "in/piyushkr1135",
    href: "https://www.linkedin.com/in/piyushkr1135",
    key: "linkedin",
  },
  {
    label: "X / Twitter",
    handle: "@piyushkr1155",
    href: "https://x.com/piyushkr1155",
    key: "twitter",
  },
  {
    label: "Email",
    handle: "piyush970938@gmail.com",
    href: "mailto:piyush970938@gmail.com",
    key: "email",
  },
] as const;
