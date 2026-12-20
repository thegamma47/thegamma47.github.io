import syncedRepos from "./synced-repos.json";

export interface ProjectItem {
  slug: string;
  name: string;
  eyebrow: string;
  category:
    | "AI & RAG"
    | "Full-Stack"
    | "Security & R&D"
    | "Agents & Tools";
  shortDesc: string;
  longDesc: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
  stars?: number;
  language: string;
  architecture?: string[];
  metrics?: { label: string; value: string }[];
}

export const PROFILE = {
  name: "Abhay Rajpoot",
  brandUpper: "ABHAY RAJPOOT",
  handle: "thegamma47",
  roleEyebrow: "AI & FULL-STACK ENGINEER · B.TECH AI (2026)",
  headline: "Abhay Rajpoot",
  intro:
    "B.Tech AI graduate (2026, CGPA: 8.0) building LLM applications with RAG, embeddings, and model evaluation. Deployed live AI systems (CodeSentinel, EvalLab) and completed an R&D internship at DRDO Kanpur.",
  location: "Greater Noida, UP",
  university: "Gautam Buddha University, Greater Noida, UP",
  degree: "B.Tech in Artificial Intelligence (CGPA: 8.0 · 2022–2026)",
  phone: "+91 7380544147",
  email: "abhayrajput11104@gmail.com",
  github: "https://github.com/thegamma47",
  linkedin: "https://www.linkedin.com/in/abhayrajpoot7380/",
  domain: "https://thegamma47.github.io",
  availability: "Seeking entry-level AI Engineer & Full-Stack roles",
};

export const KEY_METRICS = [
  {
    value: "8.0",
    label: "B.Tech AI CGPA · Gautam Buddha University (2026)",
  },
  {
    value: "2 Live",
    label: "Production AI apps deployed (CodeSentinel & EvalLab)",
  },
  {
    value: "DRDO",
    label: "Full-Stack & Cryptography R&D Intern · DMSRDE Kanpur",
  },
  {
    value: "58%",
    label: "Embedding RAM cut (815 MB → ~340 MB) in CodeSentinel",
  },
];

export const TECH_STACK = [
  "Python",
  "TypeScript",
  "JavaScript",
  "FastAPI",
  "React.js",
  "Node.js",
  "Express.js",
  "LangChain",
  "ChromaDB",
  "Pinecone",
  "RAG Pipelines",
  "Groq API",
  "OpenRouter",
  "Gemini 2.5 Flash",
  "MongoDB",
  "SQL",
  "TailwindCSS",
  "DaisyUI",
  "Docker",
  "Jest",
  "Vercel",
  "Render",
  "Linux",
];

export const FOCUS_AREAS = [
  {
    title: "RAG & Vector Search Systems",
    description:
      "Designing embedding and retrieval pipelines with ChromaDB, Pinecone, ONNX runtime, commit-SHA caching, and human-in-the-loop feedback loops.",
    icon: "sparkles",
  },
  {
    title: "LLM Evaluation & Benchmarking",
    description:
      "Engineering parallel dual-LLM evaluation playgrounds, exact-match test suites, latency telemetry, and MongoDB daily quota guards.",
    icon: "cpu",
  },
  {
    title: "Full-Stack MERN & FastAPI",
    description:
      "Building React, Node.js, Express, FastAPI, and MongoDB Atlas applications hardened with HTTP-only JWT cookies, bcrypt, and Jest/Supertest.",
    icon: "layers",
  },
  {
    title: "Applied Cryptography & Security",
    description:
      "Translating cryptography papers into working code—including LSB image steganography with Sharp and one-time recovery keys at DRDO.",
    icon: "terminal",
  },
];

const CURATED_PROJECTS: ProjectItem[] = [
  {
    slug: "code-sentinel",
    name: "CodeSentinel: AI Code Review with RAG",
    eyebrow: "PYTHON / FASTAPI / CHROMADB / RAG",
    category: "AI & RAG",
    shortDesc:
      "Paste any public GitHub repository URL and get an automated senior-developer code review citing exact file paths and line numbers using ChromaDB, ONNX embeddings, and OpenRouter.",
    longDesc:
      "CodeSentinel indexes public GitHub repositories into ChromaDB using lightweight ONNX embeddings and runs four specialized review lenses plus a verification pass. Tested across ~10 repositories, it flagged a critical authentication vulnerability inside EvalLab which was immediately fixed.",
    highlights: [
      "Four specialized code-review lenses + verification pass citing exact file paths and line numbers",
      "Tested on ~10 repositories; caught and fixed a real critical auth bug in EvalLab",
      "Async job queue, rate limits, daily budget cap, and commit-SHA caching cutting memory from 815 MB to ~340 MB",
    ],
    stack: ["Python", "FastAPI", "React", "Docker", "ChromaDB", "ONNX", "OpenRouter"],
    githubUrl: "https://github.com/thegamma47/code-sentinel",
    liveUrl: "https://code-sentinel-steel.vercel.app",
    featured: true,
    stars: 1,
    language: "Python",
    metrics: [
      { label: "Memory Cut", value: "815→340 MB" },
      { label: "Review Lenses", value: "4 + Verify" },
      { label: "Repos Audited", value: "~10" },
    ],
    architecture: [
      "Commit-SHA repository cache skips redundant parsing and embedding on unchanged trees",
      "Switched heavy embedding weights to ONNX runtime, cutting container RAM by ~58%",
      "Async worker pipeline enforces per-request rate limits and a daily LLM budget ceiling",
    ],
  },
  {
    slug: "evallab",
    name: "EvalLab: LLM Evaluation Playground",
    eyebrow: "REACT / EXPRESS / MONGODB / GROQ API",
    category: "AI & RAG",
    shortDesc:
      "Side-by-side LLM evaluation playground that executes a prompt across two models in parallel and scores outputs against custom test cases with PASS/FAIL and latency tracking.",
    longDesc:
      "EvalLab helps engineers benchmark prompt iterations deterministically. Built with React + Vite on Vercel and Node.js + Express + MongoDB Atlas on Render, it runs parallel LLM requests via Groq API, authenticates users with JWT + bcrypt, and enforces daily per-user and global run limits.",
    highlights: [
      "Parallel dual-LLM prompt execution scored against custom test assertions (PASS/FAIL & latency)",
      "JWT + bcrypt authentication with per-user (40/day) and global (300/day) run limits stored in MongoDB",
      "Split production deployment: React + Vite client on Vercel and Express REST API on Render",
    ],
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB Atlas", "JWT", "Groq API"],
    githubUrl: "https://github.com/thegamma47/evallab",
    liveUrl: "https://evallab-vercel.vercel.app",
    featured: true,
    stars: 1,
    language: "JavaScript",
    metrics: [
      { label: "User Quota", value: "40 / day" },
      { label: "Global Pool", value: "300 / day" },
      { label: "Execution", value: "Parallel" },
    ],
    architecture: [
      "Concurrent Promise execution dispatches identical prompts to two LLM models simultaneously",
      "MongoDB Atlas atomic quota counters protect API keys against runaway usage",
      "Hardened JWT auth flow audited and verified using CodeSentinel's security lens",
    ],
  },
  {
    slug: "mentora",
    name: "Mentora: RAG University Chatbot",
    eyebrow: "FASTAPI / LANGCHAIN / GEMINI 2.5 / PINECONE",
    category: "AI & RAG",
    shortDesc:
      "Omnichannel RAG-based university assistant (team of 2) answering student queries across websites, WhatsApp, and emails with a human-in-the-loop Pinecone feedback cycle.",
    longDesc:
      "Mentora unifies university knowledge scattered across portals, WhatsApp announcements, and email threads into a fast WebSocket-enabled RAG assistant powered by LangChain, Gemini 2.5 Flash, FastAPI, and Pinecone.",
    highlights: [
      "Omnichannel RAG assistant ingesting university websites, WhatsApp messages, and emails",
      "Real-time WebSocket chat powered by LangChain, Gemini 2.5 Flash, and Pinecone vector search",
      "Feedback loop routing low-confidence answers to human review before indexing validated replies back into Pinecone",
    ],
    stack: ["Python", "FastAPI", "LangChain", "Gemini 2.5 Flash", "Pinecone", "React.js", "WebSockets"],
    githubUrl: "https://github.com/thegamma47/Mentora",
    featured: true,
    language: "TypeScript / Python",
    metrics: [
      { label: "Vector Store", value: "Pinecone" },
      { label: "LLM", value: "Gemini 2.5" },
      { label: "Team Size", value: "2 Engineers" },
    ],
    architecture: [
      "Confidence scoring flags uncertain retrievals for human-in-the-loop moderation",
      "Validated human responses are embedded and upserted back into Pinecone to eliminate repeat gaps",
      "FastAPI WebSocket server streams grounded answers to the React.js student interface",
    ],
  },
  {
    slug: "drdo-secure-messaging",
    name: "Secure Messaging & LSB Steganography",
    eyebrow: "DMSRDE, DRDO KANPUR / CRYPTOGRAPHY / SHARP",
    category: "Security & R&D",
    shortDesc:
      "Secure messaging platform built and deployed during my DRDO Kanpur internship for 30+ government test users, featuring a Sharp-based LSB image steganography module.",
    longDesc:
      "Developed during a government R&D internship at DMSRDE, DRDO (Kanpur), translating cryptography research papers into a working full-stack React, Express, and MongoDB messaging application.",
    highlights: [
      "Built and deployed a secure messaging platform (React, Express, MongoDB) for 30+ government test users",
      "Engineered an LSB image steganography module using Sharp generating a one-time recovery key per message",
      "Translated cryptography research papers into working production code in a government R&D environment",
    ],
    stack: ["React", "Express.js", "MongoDB", "Sharp", "Applied Cryptography"],
    githubUrl: "https://github.com/thegamma47/Hide_In_Hue_",
    featured: true,
    language: "JavaScript",
    metrics: [
      { label: "Test Users", value: "30+ Govt" },
      { label: "Stego Engine", value: "Sharp LSB" },
      { label: "Recovery", value: "One-Time Key" },
    ],
    architecture: [
      "Sharp pixel-buffer manipulation embeds encrypted payload bits into least-significant RGB channels",
      "Each embedded transmission issues a single-use cryptographic recovery key",
      "Full-stack MERN delivery tested under DMSRDE, DRDO Kanpur evaluation criteria",
    ],
  },
  {
    slug: "fameweb-music-platform",
    name: "Fameweb Music Streaming Platform",
    eyebrow: "MERN STACK / JWT COOKIES / JEST & SUPERTEST",
    category: "Full-Stack",
    shortDesc:
      "Spotify-inspired music platform built during my MERN Developer Internship at Fameweb, featuring HTTP-only JWT authentication, Express Validator rules, and Jest/Supertest API suites.",
    longDesc:
      "Engineered both backend REST APIs (Node.js, Express, MongoDB Atlas) and the React frontend over a 4-month internship (Jul–Oct 2025) with strict auth middleware and automated integration testing.",
    highlights: [
      "Designed REST APIs in Node.js, Express, and MongoDB Atlas alongside a Spotify-inspired React frontend",
      "Implemented JWT authentication using HTTP-only cookies and custom Express route-protection middleware",
      "Added Express Validator input schemas and automated endpoint tests with Jest and Supertest",
    ],
    stack: ["Node.js", "Express.js", "MongoDB Atlas", "React", "JWT", "Jest", "Supertest"],
    githubUrl: "https://github.com/thegamma47",
    featured: true,
    language: "JavaScript",
    metrics: [
      { label: "Auth", value: "HTTP-Only JWT" },
      { label: "Validation", value: "Express Validator" },
      { label: "Tests", value: "Jest + Supertest" },
    ],
    architecture: [
      "Stateless JWT verification via HTTP-only cookies prevents client-side XSS token theft",
      "Centralized Express validation middleware enforces strict payload contracts across all routes",
      "Automated Supertest suite verifies auth guards, error status codes, and MongoDB Atlas persistence",
    ],
  },
  {
    slug: "ai-research-agent",
    name: "AI Research Agent",
    eyebrow: "JAVASCRIPT / AGENTIC WORKFLOW",
    category: "Agents & Tools",
    shortDesc:
      "Autonomous JavaScript research assistant decomposing complex queries, gathering evidence, and synthesizing structured technical briefs.",
    longDesc:
      "An experimental agentic workflow built in JavaScript exploring multi-step query planning, tool invocation, and structured report generation.",
    highlights: [
      "Multi-step query decomposition and iterative evidence synthesis",
      "Clean modular JavaScript agent architecture hosted on GitHub",
    ],
    stack: ["JavaScript", "LLM APIs", "Agentic Workflows"],
    githubUrl: "https://github.com/thegamma47/ai-research-agent",
    featured: false,
    language: "JavaScript",
  },
  {
    slug: "devtinder",
    name: "DevTinder",
    eyebrow: "MERN STACK / DEVELOPER MATCHING",
    category: "Full-Stack",
    shortDesc:
      "Full-stack developer networking and matchmaking platform built with the MERN stack, authentication flows, and connection feeds.",
    longDesc:
      "A full-stack MERN social application connecting developers by technical stack, featuring secure authentication, profile discovery, and connection request APIs.",
    highlights: [
      "Full MERN architecture with user profiles, feed filtering, and connection requests",
      "Protected REST endpoints with cookie-based authentication",
    ],
    stack: ["MongoDB", "Express.js", "React", "Node.js"],
    githubUrl: "https://github.com/thegamma47/DevTinder",
    featured: false,
    language: "JavaScript",
  },
  {
    slug: "hide-in-hue",
    name: "Hide_In_Hue_",
    eyebrow: "APPLIED CRYPTOGRAPHY / STEGANOGRAPHY",
    category: "Security & R&D",
    shortDesc:
      "Image steganography and payload concealment implementation hiding encrypted messages inside RGB pixel channels.",
    longDesc:
      "Applied cryptography and LSB image steganography repository exploring lossless message embedding and recovery inside raster images.",
    highlights: [
      "Least-Significant-Bit (LSB) image encoding preserving visual fidelity",
      "Keyed extraction workflow preventing unauthorized payload decoding",
    ],
    stack: ["JavaScript", "Image Processing", "Cryptography"],
    githubUrl: "https://github.com/thegamma47/Hide_In_Hue_",
    featured: false,
    language: "JavaScript",
  },
];

interface SyncedRepo {
  slug: string;
  repoName: string;
  name: string;
  category: ProjectItem["category"];
  shortDesc: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  stars: number;
  language: string;
  pushedAt: string;
}

const SYNCED_LIST = syncedRepos as SyncedRepo[];
const SYNCED_BY_URL = new Map(
  SYNCED_LIST.map((r) => [r.githubUrl.toLowerCase(), r])
);
const CURATED_URLS = new Set(
  CURATED_PROJECTS.map((p) => p.githubUrl.toLowerCase())
);

const AUTO_DISCOVERED_PROJECTS: ProjectItem[] = SYNCED_LIST.filter(
  (r) => !CURATED_URLS.has(r.githubUrl.toLowerCase())
).map((r) => ({
  slug: r.slug,
  name: r.name,
  eyebrow: `${r.language.toUpperCase()} / GITHUB SYNC`,
  category: r.category,
  shortDesc: r.shortDesc,
  longDesc: `${r.shortDesc} Automatically synced from github.com/thegamma47/${r.repoName}.`,
  highlights: [
    `Automatically discovered and synced from ${r.githubUrl}`,
    `Primary language: ${r.language}${r.stars ? ` · ★ ${r.stars} GitHub stars` : ""}`,
  ],
  stack: r.stack.length ? r.stack : [r.language],
  githubUrl: r.githubUrl,
  ...(r.liveUrl ? { liveUrl: r.liveUrl } : {}),
  featured: false,
  stars: r.stars,
  language: r.language,
}));

export const PROJECTS: ProjectItem[] = [
  ...CURATED_PROJECTS.map((p) => {
    const liveMatch = SYNCED_BY_URL.get(p.githubUrl.toLowerCase());
    if (!liveMatch) return p;
    return {
      ...p,
      stars: liveMatch.stars || p.stars,
      liveUrl: liveMatch.liveUrl || p.liveUrl,
    };
  }),
  ...AUTO_DISCOVERED_PROJECTS,
];

export const ARTICLES = [
  {
    slug: "cutting-rag-memory-codesentinel",
    title: "Cutting RAG Embedding Memory from 815 MB to ~340 MB in CodeSentinel",
    date: "December 2026",
    readTime: "5 min read",
    summary:
      "How switching to ONNX embeddings, commit-SHA caching, and async worker queues let CodeSentinel audit full GitHub repositories within lean container budgets.",
    tags: ["Python", "FastAPI", "ChromaDB", "ONNX", "RAG"],
    content: [
      "Indexing an entire GitHub repository inside a containerized FastAPI service quickly hits memory limits when heavyweight transformer runtimes are loaded in-process. Early runs of CodeSentinel peaked at 815 MB of RAM during embedding generation.",
      "By migrating embedding inference to lightweight ONNX models paired with ChromaDB and introducing commit-SHA caching, unchanged repository trees skip re-embedding completely. Combined with an async job queue, rate limits, and a daily budget guard, memory usage dropped to ~340 MB.",
      "Testing CodeSentinel's four review lenses and verification pass across ~10 repositories even caught a real critical authentication bug inside my own EvalLab project—proving the value of grounded file-and-line citations.",
    ],
  },
  {
    slug: "designing-evallab-dual-llm-playground",
    title: "Designing EvalLab: Parallel Dual-LLM Evaluation & MongoDB Rate Quotas",
    date: "December 2026",
    readTime: "4 min read",
    summary:
      "Building a reliable side-by-side LLM test runner using Groq API, JWT + bcrypt auth, and atomic per-user and global daily limits.",
    tags: ["React", "Express", "MongoDB Atlas", "Groq API", "LLM Eval"],
    content: [
      "Comparing prompt changes across two language models by hand is slow and subjective. EvalLab runs a single prompt against two LLMs in parallel and scores both outputs deterministically against user-defined test cases, reporting PASS/FAIL status and millisecond latency.",
      "Because public LLM playgrounds can burn through API quotas rapidly, EvalLab enforces JWT + bcrypt user authentication alongside both per-user (40/day) and global (300/day) execution caps persisted in MongoDB Atlas.",
      "Splitting deployment between a fast React + Vite client on Vercel and a dedicated Express API on Render keeps cold UI loads instant while isolating backend quota enforcement.",
    ],
  },
  {
    slug: "lsb-steganography-sharp-drdo",
    title: "Turning Cryptography Papers into LSB Image Steganography at DRDO Kanpur",
    date: "July 2025",
    readTime: "5 min read",
    summary:
      "Lessons from building a secure messaging platform for 30+ government test users and embedding one-time recovery keys via Sharp.",
    tags: ["Applied Cryptography", "Sharp", "Node.js", "DRDO", "Security"],
    content: [
      "During my Full Stack Development Internship at DMSRDE, DRDO in Kanpur, the core challenge was translating academic cryptography literature into an intuitive messaging tool usable by 30+ government test users.",
      "Using Node.js and Sharp, I implemented a Least-Significant-Bit (LSB) image steganography module that conceals message data inside image pixel channels while generating a unique one-time recovery key per message.",
      "Working in a government R&D environment reinforced strict threat modeling, deterministic key handling, and clean MERN deployment practices.",
    ],
  },
];

export const EXPERIENCE_TIMELINE = [
  {
    period: "June 2025",
    role: "Full Stack Development Intern",
    organization: "DMSRDE, DRDO, Kanpur",
    location: "Kanpur, India",
    description:
      "Turned applied cryptography research papers into working production software inside a government defence R&D environment.",
    highlights: [
      "Built and deployed a secure messaging platform (React, Express, MongoDB) for 30+ government test users.",
      "Built an LSB image steganography module (Sharp) that generates a one-time recovery key per message.",
      "Turned cryptography research papers into working code in a government R&D environment.",
    ],
  },
  {
    period: "Jul 2025 – Oct 2025",
    role: "MERN Developer Intern",
    organization: "Fameweb",
    location: "Remote",
    description:
      "Engineered backend REST APIs, hardened route security, and built responsive frontend interfaces for a music streaming platform.",
    highlights: [
      "Built REST APIs (Node.js, Express, MongoDB Atlas) and the frontend for a Spotify-inspired music platform.",
      "Added JWT authentication with HTTP-only cookies and custom Express middleware for route protection.",
      "Added request validation (Express Validator) and automated tests with Jest and Supertest.",
    ],
  },
  {
    period: "2022 – 2026",
    role: "B.Tech in Artificial Intelligence (CGPA: 8.0)",
    organization: "Gautam Buddha University",
    location: "Greater Noida, UP",
    description:
      "Undergraduate specialization in Artificial Intelligence, Deep Learning, Data Structures & Algorithms, and Applied Cryptography.",
    highlights: [
      "Deployed two live AI applications (CodeSentinel & EvalLab) and built Mentora university RAG chatbot.",
      "Certifications: Deep Learning Specialization & Meta Frontend Developer Certificate.",
      "Prior education: Class XII UP Board (70%, Jhansi 2021) · Class X CBSE (75%, Jhansi 2019).",
    ],
  },
];
