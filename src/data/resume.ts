export const profile = {
  name: "Muhammad Mohtashim",
  role: "Full Stack & AI Engineer",
  title: "Software Engineer | Full Stack & AI Engineer",
  location: "Gujranwala, Pakistan",
  email: "mohtashimbhatti425@gmail.com",
  phone: "+92 331 4204094",
  photo: "/mohtashim.jpeg",
  github: "https://github.com/mohtashim42",
  githubUsername: "mohtashim42",
  linkedin: "https://linkedin.com/in/themohtashimafzal",
  linkedinUsername: "themohtashimafzal",
  summary:
    "Software Engineer with 3+ years of experience building web applications, enterprise microservices, and multi-model AI integrations. Work across JavaScript, TypeScript (React, Next.js, Node.js, NestJS), Python (FastAPI, Flask), React Native, and AI workflows including multi-LLM gateways and WhatsApp AI bots. Hands-on experience shipping over 15 production e-commerce platforms and SaaS systems with focused attention on clean code, efficient database design, and high API performance.",
};

export const stackGroups = [
  {
    label: "core & architecture",
    items: [
      "Software Engineering",
      "Full Stack Development",
      "E-Commerce Systems",
      "System Design",
      "REST APIs",
      "Microservices",
    ],
  },
  {
    label: "languages & frameworks",
    items: [
      "JavaScript (ES6+)",
      "TypeScript",
      "Python",
      "Node.js",
      "Express.js",
      "NestJS",
      "FastAPI",
      "Flask",
    ],
  },
  {
    label: "frontend & mobile",
    items: [
      "React.js",
      "Next.js",
      "React Native (Expo)",
      "Redux Toolkit",
      "Zustand",
      "Tailwind CSS",
      "Material-UI",
      "Shadcn UI",
      "HTML5 / CSS3",
    ],
  },
  {
    label: "ai & intelligent systems",
    items: [
      "LLM API Integration",
      "Multi-LLM Orchestration",
      "SSE Streaming",
      "Async Fan-out",
      "WhatsApp AI Integration",
      "RAG Workflows",
      "Prompt Engineering",
    ],
  },
  {
    label: "databases & devops",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Oracle DB",
      "SQL Server",
      "Redis",
      "AWS (EC2, S3)",
      "Docker",
      "CI/CD",
      "Git / GitHub",
    ],
  },
];

// usage-meter style proficiency, out of 100 — used for the animated skill bars
export const skillMeters = [
  { label: "React / Next.js", value: 96 },
  { label: "TypeScript / JavaScript", value: 94 },
  { label: "Node.js / Express / NestJS", value: 92 },
  { label: "AI & Multi-LLM Orchestration", value: 90 },
  { label: "MongoDB / PostgreSQL / Databases", value: 90 },
  { label: "Python & FastAPI", value: 88 },
  { label: "React Native (Expo Mobile)", value: 86 },
  { label: "Docker & AWS / DevOps", value: 84 },
];

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  liveUrl?: string;
  displayUrl?: string;
  githubUrl?: string;
  category: "E-Commerce" | "Agency / Tech" | "Healthcare" | "AI & Systems";
  tags: string[];
  highlights: string[];
  isFeatured?: boolean;
}

export const projects: ProjectItem[] = [
  {
    id: "cerova",
    title: "Cerova",
    subtitle: "Kitchen & Home Accessories E-Commerce Platform",
    description:
      "Full-stack production e-commerce store engineered for home and kitchen accessories with custom UIs for Admin Dashboard, Customer Storefront, and Client Portal. Implemented product catalog management, order processing, real-time inventory tracking, and payment gateway integration.",
    liveUrl: "https://cerova.pk",
    displayUrl: "cerova.pk",
    category: "E-Commerce",
    tags: ["Node.js", "Express", "React", "Next.js", "TypeScript", "MongoDB", "Tailwind CSS", "Docker"],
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
    tags: ["Next.js", "React", "Node.js", "TypeScript", "Tailwind CSS", "Payment Gateways"],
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
    tags: ["React", "Next.js", "Tailwind CSS", "TypeScript", "E-Commerce", "UI/UX Design"],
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
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "REST APIs", "Cloud Deployments"],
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
    tags: ["Healthcare / B2B", "React", "Next.js", "TypeScript", "Catalog Architecture", "Inquiry Engine"],
    highlights: [
      "Surgical Instruments Index",
      "B2B Inquiry System",
      "Technical Specs Showcase",
      "Live Global Platform",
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
    tags: ["FastAPI", "Python", "asyncio.gather", "SSE Streaming", "Multi-LLM", "React Dashboard"],
    highlights: [
      "9 LLM Concurrent Gateway",
      "Latency & Cost Benchmarking",
      "LLM Judge Synthesizer",
      "Real-Time SSE Stream",
    ],
    isFeatured: true,
  },
];

export const experience = [
  {
    id: "7b1e83d",
    role: "MERN Stack Developer",
    org: "SyncOps",
    location: "Gujranwala, Pakistan",
    period: "Jul 2023 — Sep 2025",
    branch: "main",
    diff: [
      "Developed REST APIs and backend microservices using Node.js, Express, and FastAPI, keeping response times under 200ms on core endpoints.",
      "Built real-time messaging and notification features using WebSockets (Socket.io) and Redis pub/sub.",
      "Integrated LLM APIs (OpenAI, Gemini, Claude) into client web products to handle structured data extraction and automated workflows.",
      "Containerized application environments using Docker and set up automated deployments on AWS (EC2/S3), Vercel, and Render.",
    ],
  },
  {
    id: "1c6a4f0",
    role: "Software Engineer & Full Stack Developer",
    org: "Upwork (Top-Rated Freelance)",
    location: "Remote",
    period: "Aug 2021 — Present",
    branch: "freelance",
    diff: [
      "Delivered full-stack web applications, e-commerce stores, and custom client portals independently while maintaining a 5-star feedback rating.",
      "Handled end-to-end development including UI implementation, backend setup, database structure, and live production deployment.",
      "Built and launched over 15+ high-performance e-commerce and full-stack platforms across international client requirements.",
    ],
  },
];

export const accomplishments = [
  {
    id: "01",
    title: "15+ Production Platforms",
    detail:
      "Built and launched 15+ full-stack and e-commerce platforms for client production environments.",
    status: "shipped",
  },
  {
    id: "02",
    title: "5-Star Rating & 100% Satisfaction",
    detail:
      "Maintained 100% Client Satisfaction & 5-Star Rating on Upwork delivering robust web, mobile, and AI solutions.",
    status: "live",
  },
  {
    id: "03",
    title: "Active Open-Source Contributor",
    detail:
      "Active GitHub contributor maintaining public projects covering web applications, automation scripts, and full-stack modules.",
    status: "active",
  },
];

export const education = [
  {
    school: "University of Sialkot",
    degree: "Bachelor of Science in Computer Science",
    location: "Sialkot, Pakistan",
    period: "Sep 2021 — Nov 2025",
  },
];

export const languages = ["English", "Urdu", "Punjabi"];
