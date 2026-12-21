export interface ProjectLinkSet {
  live?: string;
  liveLabel?: string;
  liveSecondary?: string;
  liveSecondaryLabel?: string;
  github?: string;
  githubSecondary?: string;
  githubSecondaryLabel?: string;
  tests?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  label: string;
  url?: string;
}

export interface Project {
  slug: string;
  index: string;
  tag: string;
  title: string;
  subtitle: string;
  summary: string;
  overview: string;
  problem: string;
  approach: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  screenshots: ProjectScreenshot[];
  hasCustomVisual?: boolean;
  demoAccess?: string[];
  links: ProjectLinkSet;
  seoTitle: string;
  seoDescription: string;
}

export interface SkillGroup {
  key: string;
  label: string;
  skills: string[];
}

export const SITE_CONFIG = {
  name: "Hammad Khattak",
  handle: "hammad@portfolio",
  shortRole: "Full-Stack Developer · AI Integration · Technical SEO",
  role: "Full-Stack Developer (Next.js, Node.js) with AI Integration & Technical SEO",
  availability: "Available for Freelance & Full-Time",
  location: "Islamabad, Pakistan",
  email: "khattakhammad612@gmail.com",
  phone: "03356333998",
  github: "https://github.com/Hamadkhattak",
  githubHandle: "github.com/Hamadkhattak",
  cvUrl: "/Hammad_Khattak_CV.pdf",
  education: {
    degree: "Bachelor of Science in Computer Science",
    institution: "COMSATS University Islamabad",
    cgpa: "3.7 / 4.0",
    graduation: "Expected January 2027",
  },
  bio: "Computer Science student (CGPA 3.7, graduating January 2027) building full-stack web applications with React, Next.js, Node.js, and MongoDB. Experienced in authentication, real-time systems, Technical SEO, and AI-powered features with LLM APIs and RAG.",
};

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://hammadkhattak.vercel.app";
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    key: "frontend",
    label: "Frontend",
    skills: [
      "React.js",
      "Next.js (App Router)",
      "Server Components",
      "Server Actions",
      "TypeScript",
      "JavaScript",
      "HTML5 / CSS3",
      "Tailwind CSS",
      "Redux Toolkit",
    ],
  },
  {
    key: "backend",
    label: "Backend",
    skills: [
      "Node.js",
      "Express.js",
      "RESTful APIs",
      "Socket.IO",
      "Microservices",
      "FastAPI",
      "JWT & OAuth",
      "Python",
    ],
  },
  {
    key: "cloud_qa",
    label: "Databases, Cloud & Testing",
    skills: [
      "MongoDB",
      "Supabase",
      "Firebase",
      "Docker",
      "CI/CD",
      "Vercel",
      "Render",
      "Selenium WebDriver",
      "Mocha",
    ],
  },
  {
    key: "ai_ml",
    label: "AI & ML",
    skills: [
      "LLM API Integration",
      "Prompt Engineering",
      "Model Fine-Tuning",
      "Embeddings",
      "FAISS Semantic Search",
      "RAG",
    ],
  },
  {
    key: "seo",
    label: "Technical SEO",
    skills: [
      "Next.js Metadata API",
      "Sitemap & Robots",
      "JSON-LD Structured Data",
      "Core Web Vitals",
      "Lighthouse",
      "Google Search Console",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    slug: "muqayyim",
    index: "01",
    tag: "FYP · FULL-STACK AI MICROSERVICES",
    title: "Muqayyim",
    subtitle: "AI Career Guidance Platform",
    summary:
      "Production microservices AI career platform with CV parsing, semantic matching across 49 IT roles (O*NET 31.0 + curated roles) using bge-small + FAISS, Gemini quizzes, and an adaptive voice mock interviewer.",
    overview:
      "Muqayyim is my Final Year Project at COMSATS University Islamabad — a live, full-stack microservices platform built with Node.js, FastAPI, MongoDB Atlas, Gmail SMTP verification, and real AI pipelines to help students and graduates benchmark their skills against industry roles and prepare through adaptive quizzes and voice interviews.",
    problem:
      "Generic career portals rely on shallow keyword matching and static advice, leaving candidates unsure which exact skills are missing or how to practice realistic technical interviews.",
    approach:
      "I architected the platform as four real microservices packaged in a Docker container on Vercel: an Express API Gateway, CoreServices (Node.js + MongoDB Atlas + Gmail SMTP auth), AIServices (FastAPI + spaCy CV parser + ONNX bge-small-en-v1.5 + FAISS across 49 IT roles and 294 embedded skills + Gemini quizzes and learning paths), and InterviewService (FastAPI + Web Speech API + Gemini adaptive interviewer).",
    architecture: `[React + Vite Frontend (Vercel)] ──▶ [API Gateway (Express · Docker on Vercel)]
                                       ├──▶ [CoreServices (Node.js)] ──▶ [MongoDB Atlas (core_db) + Gmail SMTP]
                                       ├──▶ [AIServices (FastAPI)]   ──▶ [spaCy · bge-small ONNX · FAISS · O*NET 31.0 + 19 Curated Roles]
                                       │                                 └──▶ [Gemini API: Quizzes & Learning Paths · ai_db]
                                       └──▶ [InterviewService (FastAPI)] ──▶ [Web Speech + Gemini Adaptive Interviewer · interview_db]`,
    highlights: [
      "Architected 4 microservices (API Gateway, CoreServices, AIServices, InterviewService) deployed live in Docker on Vercel backed by database-per-service MongoDB Atlas (core_db, ai_db, interview_db) and Gmail SMTP 6-digit email verification.",
      "Implemented skill-by-skill semantic career matching using bge-small-en-v1.5 (384-dim ONNX) embeddings and a FAISS index across 49 active IT roles (30 O*NET 31.0 occupations + 19 curated modern IT roles, 294 embedded skills) with a benchmarked 0.73 similarity threshold.",
      "Built automated PDF/DOCX CV parsing (PyPDF2, python-docx, spaCy) paired with a structured profile builder and CV generator.",
      "Developed AI-generated skill verification quizzes (growing question bank + automated grading) and personalized Gemini learning paths recommending courses and videos.",
      "Built a separate adaptive voice mock interviewer microservice (Web Speech API + Gemini follow-up questions) plus an Admin Panel for user management, system monitoring, and versioned scoring weights.",
    ],
    stack: [
      "React",
      "Vite",
      "Node.js",
      "FastAPI",
      "Python",
      "MongoDB Atlas",
      "FAISS",
      "bge-small-en-v1.5",
      "O*NET 31.0",
      "Gemini API",
      "Docker",
      "Microservices",
    ],
    screenshots: [
      {
        src: "/screenshots/muqayyim.png",
        alt: "Muqayyim AI Career Guidance Platform screenshot",
        label: "muqayyim-opal.vercel.app",
        url: "https://muqayyim-opal.vercel.app",
      },
    ],
    hasCustomVisual: true,
    demoAccess: [
      "Live full-stack production app backed by MongoDB Atlas, Gmail SMTP verification, 49 IT roles (O*NET 31.0 + 19 curated roles), FAISS semantic matching, and Gemini AI.",
      "Click 'Create one' to register with your email (6-digit code sent via Gmail) and test CV parsing, career matching, AI quizzes, learning paths, and mock interviews.",
      "Note: Hosted on free scale-to-zero containers — the very first request after idle may take ~10 seconds to wake up.",
    ],
    links: {
      live: "https://muqayyim-opal.vercel.app",
      liveLabel: "Live App",
      github: "https://github.com/Hamadkhattak/muqayyim",
    },
    seoTitle: "Muqayyim — AI Career Guidance Platform (FYP)",
    seoDescription:
      "Case study of Muqayyim, a microservices AI career guidance platform using FAISS, bge-small embeddings, Gemini API, and an adaptive voice mock interviewer.",
  },
  {
    slug: "vision-estate",
    index: "02",
    tag: "FULL-STACK MARKETPLACE",
    title: "Vision Estate",
    subtitle: "MERN Real Estate Marketplace",
    summary:
      "Full-stack property marketplace with advanced multi-filter search, JWT & Google OAuth authentication, Redux Toolkit state, and Express serverless APIs on Vercel.",
    overview:
      "Vision Estate lets users browse, filter, list, and manage residential and rental properties end-to-end. It pairs a fast React + Tailwind CSS storefront with an Express REST API and flexible MongoDB or in-memory portfolio demo persistence.",
    problem:
      "Property shoppers need fast, combinable filtering (sale vs. rent, offers, furnished, parking, sort order, search term) while sellers need authenticated CRUD dashboards that persist across refreshes.",
    approach:
      "I implemented JWT httpOnly cookie authentication alongside Firebase Google OAuth, managed client auth state with Redux Toolkit, and exposed Express CRUD/search routes through a single Vercel serverless function backed by Node.js 22.",
    architecture: `[React + Vite + Redux Toolkit] ──▶ [Vercel Edge Rewrites]
                                     ├── /*       ──▶ [Static SPA Bundle]
                                     └── /api/*   ──▶ [Express Serverless API]
                                                        ├── /api/auth (JWT + OAuth)
                                                        ├── /api/listing (Filter/CRUD)
                                                        └── /api/user (Profile/Owned)`,
    highlights: [
      "Built a full-stack property marketplace where users list, browse, and manage properties with advanced multi-criteria search filters.",
      "Implemented JWT httpOnly-cookie and Google OAuth authentication with Redux Toolkit persisted state management.",
      "Delivered a responsive UI with Tailwind CSS and deployed full-stack on Vercel with Express serverless APIs on Node.js 22.",
    ],
    stack: [
      "MongoDB",
      "Express.js",
      "React",
      "Node.js",
      "Tailwind CSS",
      "Redux Toolkit",
      "JWT",
      "Google OAuth",
      "Firebase",
      "Vercel",
    ],
    screenshots: [
      {
        src: "/screenshots/vision-estate.png",
        alt: "Vision Estate live real estate marketplace homepage screenshot",
        label: "vision-estate-weld.vercel.app",
        url: "https://vision-estate-weld.vercel.app",
      },
    ],
    demoAccess: [
      "Live demo runs with pre-seeded sample listings (no external setup needed).",
      "Sign-in form is pre-filled: demo@visionestate.com / demo1234 — click Sign In.",
    ],
    links: {
      live: "https://vision-estate-weld.vercel.app",
      liveLabel: "Live Demo",
      github: "https://github.com/Hamadkhattak/vision-estate",
    },
    seoTitle: "Vision Estate — Full-Stack MERN Case Study",
    seoDescription:
      "Case study of Vision Estate, a full-stack property marketplace built with MongoDB, Express, React, Node.js, Redux Toolkit, JWT, Google OAuth, and Vercel.",
  },
  {
    slug: "the-wild-oasis",
    index: "03",
    tag: "DUAL APP ECOSYSTEM",
    title: "The Wild Oasis",
    subtitle: "Booking Platform & Admin Dashboard",
    summary:
      "Two companion hospitality applications: an SEO-friendly Next.js 14 guest booking platform (RSC & Server Actions) and a React + TanStack Query hotel admin dashboard.",
    overview:
      "The Wild Oasis models a real boutique cabin resort across two separate web apps — a public-facing Next.js booking site optimized for SSR and SEO, and an internal React operations dashboard for staff managing cabins, bookings, check-ins, and revenue.",
    problem:
      "Guest-facing booking platforms need fast server-rendered pages, crawlable metadata, and simple reservation flows, while internal hotel staff need a dense, reactive SPA with rich charts, filtering, and CRUD modals.",
    approach:
      "I separated concerns into two purpose-built apps: Next.js 14 App Router (Server Components, Server Actions, NextAuth.js) for guests, and Vite + React + TanStack Query + Styled Components + Recharts for staff operations.",
    architecture: `[Guest Booking Site — Next.js 14]      [Staff Admin Dashboard — React + Vite]
  ├── SSR / ISR Cabin Catalog              ├── TanStack Query Cache & Sync
  ├── Server Actions (Reservations)        ├── Recharts Revenue & Occupancy
  └── NextAuth.js Guest Area               └── Cabin CRUD & Check-in/out Flows`,
    highlights: [
      "Built a cabin booking platform with SEO-friendly server rendering, fast page loads, NextAuth.js authentication, and dynamic availability filtering.",
      "Created a guest profile area for managing reservations using React Server Components and Server Actions.",
      "Built a companion hotel management admin dashboard with React, TanStack Query, Styled Components, and Recharts for cabin CRUD, check-in/out workflows, and revenue analytics.",
    ],
    stack: [
      "Next.js 14",
      "React",
      "TanStack Query",
      "Tailwind CSS",
      "Styled Components",
      "NextAuth.js",
      "Recharts",
      "Supabase",
    ],
    screenshots: [
      {
        src: "/screenshots/wild-oasis-guest.png",
        alt: "The Wild Oasis guest booking website screenshot",
        label: "Guest Site · the-wild-oasis-website-rho-peach.vercel.app",
        url: "https://the-wild-oasis-website-rho-peach.vercel.app",
      },
      {
        src: "/screenshots/wild-oasis-admin.png",
        alt: "The Wild Oasis staff admin dashboard screenshot",
        label: "Admin Dashboard · the-wild-oasis-delta-azure.vercel.app",
        url: "https://the-wild-oasis-delta-azure.vercel.app",
      },
    ],
    demoAccess: [
      "Guest Site: open /login and click 'Continue as Demo Guest' to explore reservations & profile.",
      "Admin Dashboard: login form is pre-filled (john@example.com / john) — data persists in localStorage.",
    ],
    links: {
      live: "https://the-wild-oasis-website-rho-peach.vercel.app",
      liveLabel: "Guest Site",
      liveSecondary: "https://the-wild-oasis-delta-azure.vercel.app",
      liveSecondaryLabel: "Admin Dashboard",
      github: "https://github.com/Hamadkhattak/the-wild-oasis-website",
      githubSecondary: "https://github.com/Hamadkhattak/the-wild-oasis",
      githubSecondaryLabel: "Admin Repo",
    },
    seoTitle: "The Wild Oasis — Next.js & React Case Study",
    seoDescription:
      "Case study of The Wild Oasis: an SEO-first Next.js 14 cabin booking platform paired with a React, TanStack Query, and Recharts hotel admin dashboard.",
  },
  {
    slug: "nexuschat",
    index: "04",
    tag: "REAL-TIME + E2E TESTING",
    title: "NexusChat",
    subtitle: "Multi-Tenant Real-Time Chat Platform",
    summary:
      "Room-isolated multi-tenant messaging using Node.js, Express, Socket.IO, JWT auth, MongoDB, and Docker Compose — backed by Selenium WebDriver + Mocha E2E tests.",
    overview:
      "NexusChat is a multi-tenant business chat platform where every registered workspace communicates inside its own JWT-authenticated, room-isolated channel with persistent message history and automated browser-level test coverage.",
    problem:
      "Businesses sharing a messaging backend must guarantee strict tenant isolation across authentication, message storage, and real-time broadcasts — and regressions need automated end-to-end verification.",
    approach:
      "I enforced tenant scoping via JWT verification on both REST endpoints and Socket.IO handshakes, binding each socket strictly to `business:<id>`. I containerized the stack with Docker Compose, added a serverless HTTP live-polling fallback for instant Vercel demos, and wrote a Selenium WebDriver + Mocha test suite covering core flows.",
    architecture: `[Client UI (Vanilla JS / Terminal)] ──▶ [JWT Auth /api/auth/*]
                                          ├── Socket.IO (Local / Docker: business:<id>)
                                          └── HTTP Polling Fallback (Vercel Demo)
[QA Pipeline] ──▶ [Selenium WebDriver + Mocha Automated E2E Test Suite]`,
    highlights: [
      "Built a multi-tenant real-time chat platform with room-isolated messaging using Node.js, Express, Socket.IO, and MongoDB.",
      "Implemented JWT-based business registration, authentication, and persistent message history per workspace room.",
      "Containerized the stack with Docker and Docker Compose, and authored automated E2E tests with Selenium WebDriver and Mocha.",
    ],
    stack: [
      "Node.js",
      "Express.js",
      "Socket.IO",
      "MongoDB",
      "JWT",
      "Docker",
      "Selenium WebDriver",
      "Mocha",
    ],
    screenshots: [
      {
        src: "/screenshots/nexuschat.png",
        alt: "NexusChat real-time multi-tenant messaging app screenshot",
        label: "nexuschat-app-nine.vercel.app",
        url: "https://nexuschat-app-nine.vercel.app",
      },
    ],
    demoAccess: [
      "Click '⚡ Quick Demo Login & Join' to enter the pre-seeded Acme Support room immediately.",
      "To verify tenant isolation, login as nebula@nexuschat.io / demo1234 in another tab.",
    ],
    links: {
      live: "https://nexuschat-app-nine.vercel.app",
      liveLabel: "Live Demo",
      github: "https://github.com/Hamadkhattak/nexuschat-app",
      tests: "https://github.com/Hamadkhattak/nexuschat-selenium-tests",
    },
    seoTitle: "NexusChat — Socket.IO, Docker & Selenium Case Study",
    seoDescription:
      "Case study of NexusChat, a multi-tenant real-time chat platform built with Node.js, Socket.IO, JWT, MongoDB, Docker, and Selenium WebDriver E2E tests.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
