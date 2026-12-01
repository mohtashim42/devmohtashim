export const profile = {
  name: "Muhammad Mohtashim",
  role: "Software Engineer",
  title: "Software Engineer | Full-Stack, Real-Time & AI Systems",
  location: "Gujranwala, Punjab, Pakistan",
  email: "mohtashimbhatti425@gmail.com",
  phone: "+92 331 4204094",
  photo: "/mohtashim.jpeg",
  github: "https://github.com/mohtashim42",
  githubUsername: "mohtashim42",
  githubContributions: "2,600+",
  linkedin: "https://linkedin.com/in/themohtashimafzal",
  linkedinUsername: "themohtashimafzal",
  summary:
    "Software Engineer specializing in scalable enterprise web/mobile systems, high-throughput backend APIs, and real-time distributed architectures. Experienced in building air-gapped systems, WebRTC video/audio pipelines, multi-agent AI copilot platforms, and resilient database workflows across MERN, PostgreSQL, and Oracle ecosystems.",
};

export const stackGroups = [
  {
    label: "frontend & mobile",
    items: [
      "React.js",
      "Next.js",
      "React Native",
      "Expo",
      "Electron",
      "React Native for Web",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "NativeWind",
      "Zustand",
      "Redux",
    ],
  },
  {
    label: "backend & real-time",
    items: [
      "Node.js",
      "Express.js",
      "Python",
      "FastAPI",
      "NestJS",
      "Socket.io (WebSockets)",
      "Redis Pub/Sub",
      "LiveKit WebRTC SFU",
      "Server-Sent Events (SSE)",
      "REST APIs",
    ],
  },
  {
    label: "databases & systems",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Oracle DB (Connection Pooling)",
      "Microservices",
      "Dual-Topology (LAN/WAN)",
      "Monorepos",
    ],
  },
  {
    label: "ai & devops",
    items: [
      "Autonomous AI Agents",
      "Context RAG",
      "Multi-LLM Orchestration",
      "Prompt Engineering",
      "Docker",
      "Git",
      "GitHub Actions",
      "AWS",
      "Vercel",
      "Render",
    ],
  },
  {
    label: "core & architecture",
    items: [
      "Enterprise Systems",
      "Air-Gapped LAN/WAN",
      "Full-Stack Architecture",
      "E-Commerce Platforms",
      "Corporate ACL Security",
      "Stripe Payments",
    ],
  },
];

// usage-meter style proficiency, out of 100 — used for the animated skill bars
export const skillMeters = [
  { label: "React / Next.js / TypeScript", value: 96 },
  { label: "Node.js / Express / NestJS", value: 94 },
  { label: "React Native (Expo) / Electron", value: 92 },
  { label: "Autonomous AI Agents & Context RAG", value: 91 },
  { label: "PostgreSQL / MongoDB / Oracle DB", value: 90 },
  { label: "WebSockets / Redis Pub/Sub / LiveKit WebRTC", value: 90 },
  { label: "Python & FastAPI Microservices", value: 89 },
  { label: "Docker / GitHub Actions / AWS", value: 86 },
];

export type ProjectCategory =
  | "Enterprise"
  | "AI & Systems"
  | "E-Commerce"
  | "Agency / Tech"
  | "Healthcare";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  liveUrl?: string;
  displayUrl?: string;
  githubUrl?: string;
  category: ProjectCategory;
  tags: string[];
  highlights: string[];
  isFeatured?: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: "rajcotalk",
    title: "RajcoTalk (RT)",
    subtitle: "Dual-Topology Unified Communication System",
    description:
      "Enterprise unified communication platform engineered to run on both air-gapped offline LAN (zero-internet) and public WAN cloud topologies with compile-time build switching. Delivers full cross-platform parity with LiveKit SFU calling, Redis pub/sub messaging, and a FastAPI Generative UI microservice.",
    liveUrl: "https://rajcotalk.tech",
    displayUrl: "rajcotalk.tech",
    category: "Enterprise",
    tags: [
      "React Native",
      "Electron",
      "Node.js",
      "Redis",
      "LiveKit WebRTC",
      "FastAPI",
    ],
    highlights: [
      "Air-Gapped LAN & Cloud WAN Build Switching",
      "iOS, Android, Electron & Web PWA Parity",
      "LiveKit SFU Calling & Native CallKeep Dialers",
      "Generative UI Widgets for Live ERP Lookups",
    ],
    isFeatured: true,
  },
  {
    id: "rajco-copilot",
    title: "Rajco Copilot",
    subtitle: "Autonomous Multi-Agent AI System",
    description:
      "Enterprise agentic copilot featuring multi-engine LLM switching, token-conservation guardrails, and automated failover for continuous operations. Integrates context-aware RAG pipelines with Oracle HR and inventory databases for natural language query resolution and automated PDF reporting.",
    liveUrl: "https://copilot.rajcoapps.top",
    displayUrl: "copilot.rajcoapps.top",
    category: "AI & Systems",
    tags: [
      "Python",
      "FastAPI",
      "RAG Memory",
      "Oracle DB",
      "WebSockets",
      "LLM Orchestration",
    ],
    highlights: [
      "Multi-Engine LLM Switching & Failover",
      "Token-Conservation Guardrails",
      "Oracle HR & Inventory Context RAG",
      "Automated Real-Time PDF Reporting",
    ],
    isFeatured: true,
  },
  {
    id: "orchestrator-ai",
    title: "Orchestrator AI",
    subtitle: "Multi-LLM Gateway & Evaluation System",
    description:
      "High-throughput AI gateway using FastAPI and asyncio.gather to dispatch user prompts concurrently to 9 LLM providers (GPT-4o, Claude, Gemini, Grok, DeepSeek, etc.). Features a normalization pipeline for latency, token cost logging, and a 10th LLM 'Judge' model streaming real-time synthesized evaluations via SSE.",
    githubUrl: "https://github.com/mohtashim42",
    displayUrl: "github.com/mohtashim42",
    category: "AI & Systems",
    tags: [
      "FastAPI",
      "Python",
      "asyncio.gather",
      "SSE Streaming",
      "Multi-LLM",
      "React Dashboard",
    ],
    highlights: [
      "9 LLM Concurrent Gateway",
      "Latency & Cost Benchmarking",
      "LLM Judge Synthesizer",
      "Real-Time SSE Stream",
    ],
    isFeatured: true,
  },
  {
    id: "cerova",
    title: "Cerova",
    subtitle: "Kitchen & Home Accessories E-Commerce Platform",
    description:
      "Full-stack production e-commerce store engineered for home and kitchen accessories with custom UIs for Admin Dashboard, Customer Storefront, and Client Portal. Implemented product catalog management, order processing, real-time inventory tracking, and payment gateway integration.",
    liveUrl: "https://cerova.pk",
    displayUrl: "cerova.pk",
    category: "E-Commerce",
    tags: [
      "Node.js",
      "Express",
      "React",
      "Next.js",
      "TypeScript",
      "MongoDB",
      "Tailwind CSS",
      "Docker",
    ],
    highlights: [
      "Admin Dashboard & Storefront",
      "Inventory & Order Tracking",
      "Payment Gateway Integration",
      "Live Production Store",
    ],
    isFeatured: true,
  },
  {
    id: "maffs-mobile",
    title: "Maffs Mobile",
    subtitle: "Mobile Devices & Tech Gadgets E-Commerce Store",
    description:
      "Dynamic e-commerce platform for smartphones, mobile accessories, and gadgets. Features interactive category navigation, real-time cart and checkout workflows, responsive mobile-first UI, and high-performance product indexing.",
    liveUrl: "https://maffsmobile.com",
    displayUrl: "maffsmobile.com",
    category: "E-Commerce",
    tags: [
      "Next.js",
      "React",
      "Node.js",
      "TypeScript",
      "Tailwind CSS",
      "Payment Gateways",
    ],
    highlights: [
      "Mobile & Accessories Catalog",
      "Dynamic Cart & Fast Checkout",
      "Optimized Mobile Experience",
      "Live Production Platform",
    ],
    isFeatured: true,
  },
  {
    id: "flex-armour",
    title: "Flex Armour",
    subtitle: "Sports Apparel & Athletic Activewear Brand",
    description:
      "High-energy sportswear and athletic activewear e-commerce storefront. Designed with sleek dark aesthetics, product filtering, dynamic sizing guides, responsive media grids, and a frictionless shopping experience.",
    liveUrl: "https://flex-armour.com",
    displayUrl: "flex-armour.com",
    category: "E-Commerce",
    tags: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "TypeScript",
      "E-Commerce",
      "UI/UX Design",
    ],
    highlights: [
      "Sportswear & Gear Catalog",
      "Modern Product Showcase",
      "Responsive Visual Grids",
      "Live Brand Portal",
    ],
    isFeatured: true,
  },
  {
    id: "syncops",
    title: "SyncOps Tech",
    subtitle: "Tech House & Digital Engineering Agency Platform",
    description:
      "Official corporate web portal for SyncOps tech house, highlighting full-stack engineering services, enterprise microservices, AI capabilities, client project case studies, and automated client consultation onboarding pipelines.",
    liveUrl: "https://www.syncops.tech",
    displayUrl: "syncops.tech",
    category: "Agency / Tech",
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "REST APIs",
      "Cloud Deployments",
    ],
    highlights: [
      "Tech Agency Showcase",
      "Interactive Solutions Catalog",
      "Client Lead Onboarding",
      "Live Production Platform",
    ],
    isFeatured: true,
  },
  {
    id: "lykaven",
    title: "Lykaven",
    subtitle: "Surgical Instruments & Medical Supplies Platform",
    description:
      "Precision healthcare and surgical instruments catalogue and supply platform. Engineered for B2B/B2C healthcare procurement with comprehensive instrument specifications, structured inquiry management, and international order workflows.",
    liveUrl: "https://lykaven.com",
    displayUrl: "lykaven.com",
    category: "Healthcare",
    tags: [
      "Healthcare / B2B",
      "React",
      "Next.js",
      "TypeScript",
      "Catalog Architecture",
      "Inquiry Engine",
    ],
    highlights: [
      "Surgical Instruments Index",
      "B2B Inquiry System",
      "Technical Specs Showcase",
      "Live Global Platform",
    ],
    isFeatured: true,
  },
];

export const experience = [
  {
    id: "9f4c2a1",
    role: "Software Engineer",
    org: "Rajco Industries",
    location: "Sialkot, Pakistan",
    period: "Jun 2025 — Present",
    branch: "enterprise",
    diff: [
      "Architected and scaled enterprise web and cross-platform apps using React Native (Expo), Electron, Node.js, and TypeScript across production planning and order management workflows.",
      "Engineered resilient backend systems, low-latency WebSockets (Socket.io), and Redis Pub/Sub, integrating PostgreSQL and Oracle DB connection pools for high-throughput enterprise data.",
      "Implemented dual-topology network engines (air-gapped local LAN vs. cloud WAN), WebRTC video/voice pipelines via LiveKit SFU, and granular corporate ACL security.",
      "Integrated autonomous Python FastAPI microservices with context-aware RAG, LLM orchestration, and voice-assisted navigation to automate operational reporting.",
    ],
  },
  {
    id: "7b1e83d",
    role: "MERN Stack Developer",
    org: "Syncops",
    location: "Gujranwala, Pakistan",
    period: "Jul 2023 — Sep 2025",
    branch: "main",
    diff: [
      "Built and deployed full-stack web applications with Next.js, Node.js, and MongoDB, integrating Socket.io for low-latency live messaging and notifications.",
      "Engineered token-based authentication middleware, secure Stripe payment processing, and automated deployment pipelines on AWS and Vercel.",
    ],
  },
  {
    id: "1c6a4f0",
    role: "Full-Stack Engineer",
    org: "Freelance (Upwork)",
    location: "Remote",
    period: "Aug 2021 — Present",
    branch: "freelance",
    diff: [
      "Delivered 15+ full-stack web and mobile applications for global clients with a consistent 5.0 rating, covering architecture, database modeling, and deployment.",
    ],
  },
];

export const accomplishments = [
  {
    id: "01",
    title: "2,600+ GitHub Contributions",
    detail:
      "Maintained active consistency in repository commits, system architecture refactors, and continuous feature delivery.",
    status: "active",
  },
  {
    id: "02",
    title: "Top Rated Freelance Record",
    detail:
      "5-Star rated on Upwork with 15+ independently delivered full-stack production projects across SaaS and ERP domains.",
    status: "5.0 ★",
  },
  {
    id: "03",
    title: "Enterprise Real-Time & AI Systems",
    detail:
      "Shipped dual-topology unified comms (RajcoTalk) and autonomous multi-agent Oracle RAG copilots (Rajco Copilot) in production.",
    status: "shipped",
  },
];

export const education = [
  {
    school: "University of Sialkot",
    degree: "Bachelor of Science in Computer Science (BSCS)",
    location: "Sialkot, Pakistan",
    period: "Sep 2021 — Nov 2025",
  },
  {
    school: "Punjab Group of Colleges",
    degree: "Intermediate in Computer Science (ICS)",
    location: "Gujranwala, Pakistan",
    period: "Jan 2019 — Jan 2021",
  },
];

export const languages = ["English", "Urdu", "Punjabi"];
