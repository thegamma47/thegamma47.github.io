export interface ExhibitionLink {
  label: string;
  href: string;
  tag?: "case" | "live" | "repo";
  external?: boolean;
}

export type SculptureKind =
  | "monolith"
  | "graph"
  | "rings"
  | "slabs"
  | "vault"
  | "funnel"
  | "planes"
  | "prism"
  | "orbit";

export interface ExhibitionStop {
  id: string;
  index: string;
  railLabel: string;
  year: string;
  role: string;
  title: string;
  summary: string;
  whatIDid: string[];
  chips: string[];
  links: ExhibitionLink[];
  roomTheme: "dark" | "light";
  sculpture: SculptureKind;
  projectSlug?: string;
}

export const PROFILE = {
  name: "Abhay Rajpoot",
  upper: "ABHAY RAJPOOT",
  handle: "thegamma47",
  role: "AI & Full-Stack Engineer.",
  subline:
    "B.Tech AI graduate (2026, CGPA 8.0) building LLM applications with RAG, embeddings, and model evaluation. Completed R&D internship at DRDO.",
  location: "Greater Noida, UP",
  university: "Gautam Buddha University, Greater Noida",
  degree: "B.Tech in Artificial Intelligence · CGPA: 8.0",
  phone: "+91 7380544147",
  email: "abhayrajput11104@gmail.com",
  github: "https://github.com/thegamma47",
  linkedin: "https://www.linkedin.com/in/abhayrajpoot7380/",
  availability: "Seeking entry-level AI & Full-Stack Engineer roles",
};

export const EXPERIENCE_DATA = [
  {
    role: "Full Stack Development Intern",
    org: "DMSRDE, DRDO, Kanpur",
    period: "June 2025",
    bullets: [
      "Built and deployed a secure messaging platform (React, Express, MongoDB) for 30+ government test users.",
      "Built an LSB image steganography module (Sharp) that generates a one-time recovery key per message.",
      "Turned cryptography research papers into working code in a government R&D environment.",
    ],
  },
  {
    role: "MERN Developer Intern",
    org: "Fameweb",
    period: "Jul 2025 – Oct 2025",
    bullets: [
      "Built REST APIs (Node.js, Express, MongoDB Atlas) and the frontend for a Spotify-inspired music platform.",
      "Added JWT authentication with HTTP-only cookies and custom Express middleware for route protection.",
      "Added request validation (Express Validator) and automated tests with Jest and Supertest.",
    ],
  },
];

export const EDUCATION_DATA = [
  {
    school: "Gautam Buddha University, Greater Noida, UP",
    credential: "B.Tech in Artificial Intelligence · CGPA: 8.0",
    period: "2022 – 2026",
  },
  {
    school: "Government Inter College, Jhansi",
    credential: "Class XII (UP Board) · 70%",
    period: "2021",
  },
  {
    school: "Blue Bells Public School, Jhansi",
    credential: "Class X (CBSE) · 75%",
    period: "2019",
  },
];

export const CERTIFICATIONS = [
  "Deep Learning Specialization",
  "Meta Frontend Developer Certificate",
];

export const SKILLS_GROUPS = [
  { label: "Languages", items: "JavaScript, TypeScript, Python" },
  {
    label: "AI / GenAI",
    items: "LangChain, RAG Pipelines, Embeddings & Vector Search, LLM APIs (Groq, OpenRouter, Gemini), Prompt Engineering, LLM Evaluation",
  },
  {
    label: "Backend",
    items: "Node.js, Express.js, FastAPI, REST APIs, JWT Authentication, WebSockets",
  },
  {
    label: "Databases",
    items: "MongoDB, SQL, ChromaDB, Pinecone (Vector DBs)",
  },
  {
    label: "Frontend",
    items: "React.js, TailwindCSS, DaisyUI, React Router, HTML5, CSS3",
  },
  {
    label: "DevOps / Tools",
    items: "Docker, Git, Postman, Jest, Vercel, Render, Linux",
  },
  {
    label: "Concepts",
    items: "Data Structures & Algorithms (DSA), OOP, ML Fundamentals, Applied Cryptography",
  },
];

export const EXHIBITION_STOPS: ExhibitionStop[] = [
  {
    id: "intro",
    index: "00",
    railLabel: "Intro",
    year: "2022—26",
    role: "AI ENGINEER · FULL-STACK MERN",
    title: "LLM systems with RAG, embeddings, and deterministic evaluation.",
    summary:
      "B.Tech AI graduate (CGPA 8.0) who shipped CodeSentinel & EvalLab live, built Mentora RAG, and completed an R&D internship at DRDO Kanpur.",
    whatIDid: [
      "Deployed CodeSentinel (RAG code reviewer) & EvalLab (LLM evaluator)",
      "Completed Full-Stack R&D internship at DMSRDE, DRDO, Kanpur",
      "Engineered MERN REST APIs, JWT cookie auth & Jest suites at Fameweb",
    ],
    chips: ["Python", "FastAPI", "React", "LangChain", "ChromaDB", "MongoDB"],
    links: [
      { label: "Start at 01 DRDO ↓", href: "#stop-drdo" },
      { label: "Archive & Map", href: "/gallery", tag: "case" },
    ],
    roomTheme: "dark",
    sculpture: "monolith",
  },
  {
    id: "drdo",
    index: "01",
    railLabel: "DRDO",
    year: "JUN 2025",
    role: "FULL STACK INTERN · DMSRDE, DRDO KANPUR",
    title: "Secure Messaging & LSB Steganography.",
    summary:
      "Translated applied cryptography research papers into production software for 30+ government test users inside a defence R&D environment.",
    whatIDid: [
      "Built & deployed a secure messaging platform (React, Express, MongoDB)",
      "Engineered LSB image steganography module (Sharp) with per-message recovery keys",
      "Converted cryptography research papers into working code at DMSRDE",
    ],
    chips: ["React", "Express", "MongoDB", "Sharp", "Cryptography"],
    links: [
      { label: "Lab Breakdown", href: "/lab", tag: "case" },
      { label: "Resume CV", href: "/resume", tag: "case" },
    ],
    roomTheme: "dark",
    sculpture: "vault",
  },
  {
    id: "fameweb",
    index: "02",
    railLabel: "Fameweb",
    year: "JUL—OCT 25",
    role: "MERN DEVELOPER INTERN · FAMEWEB",
    title: "Spotify-Inspired Music Platform & Auth.",
    summary:
      "Architected REST APIs, hardened route protection with HTTP-only JWT cookies, and shipped automated backend verification suites.",
    whatIDid: [
      "Built REST APIs (Node.js, Express, MongoDB Atlas) & music streaming UI",
      "Added JWT authentication with HTTP-only cookies & custom route middleware",
      "Implemented Express Validator rules + Jest & Supertest test coverage",
    ],
    chips: ["Node.js", "Express", "MongoDB Atlas", "JWT", "Jest"],
    links: [
      { label: "GitHub Profile", href: "https://github.com/thegamma47", tag: "repo", external: true },
      { label: "Resume CV", href: "/resume", tag: "case" },
    ],
    roomTheme: "dark",
    sculpture: "rings",
  },
  {
    id: "codesentinel",
    index: "03",
    railLabel: "CodeSentinel",
    year: "2026",
    role: "PYTHON · FASTAPI · CHROMADB · RAG",
    title: "CodeSentinel: AI Code Review with RAG.",
    summary:
      "Paste any public GitHub repo URL and receive senior-engineer code reviews citing exact files and line numbers via ONNX embeddings and OpenRouter.",
    whatIDid: [
      "Four specialized review lenses + verification pass across ~10 tested repos",
      "Flagged & fixed a critical auth vulnerability inside EvalLab itself",
      "Async jobs, daily budgets & commit-SHA caching cutting memory 815 MB → ~340 MB",
    ],
    chips: ["Python", "FastAPI", "ChromaDB", "ONNX", "Docker", "OpenRouter"],
    links: [
      { label: "CodeSentinel Live", href: "https://code-sentinel-steel.vercel.app", tag: "live", external: true },
      { label: "GitHub Repo", href: "https://github.com/thegamma47/code-sentinel", tag: "repo", external: true },
      { label: "Memory Lab", href: "/lab", tag: "case" },
    ],
    roomTheme: "light",
    sculpture: "graph",
    projectSlug: "code-sentinel",
  },
  {
    id: "evallab",
    index: "04",
    railLabel: "EvalLab",
    year: "2026",
    role: "REACT · NODE · MONGODB · GROQ API",
    title: "EvalLab: Dual-LLM Evaluation Playground.",
    summary:
      "Benchmark prompts side-by-side across two LLMs in parallel, scoring exact-match PASS/FAIL results and latency against custom test suites.",
    whatIDid: [
      "Parallel dual-LLM execution scored against user test cases (PASS/FAIL, ms)",
      "JWT + bcrypt auth with per-user (40/day) & global (300/day) MongoDB quotas",
      "Deployed React + Vite client on Vercel and Express API on Render",
    ],
    chips: ["React", "Vite", "Express", "MongoDB", "Groq API", "JWT"],
    links: [
      { label: "EvalLab Live", href: "https://evallab-vercel.vercel.app", tag: "live", external: true },
      { label: "GitHub Repo", href: "https://github.com/thegamma47/evallab", tag: "repo", external: true },
      { label: "Eval Simulator", href: "/lab", tag: "case" },
    ],
    roomTheme: "dark",
    sculpture: "slabs",
    projectSlug: "evallab",
  },
  {
    id: "mentora",
    index: "05",
    railLabel: "Mentora",
    year: "2025—26",
    role: "LANGCHAIN · GEMINI 2.5 FLASH · PINECONE",
    title: "Mentora: RAG University Chatbot.",
    summary:
      "Team-of-2 omnichannel RAG assistant answering student queries across web, WhatsApp, and email with a human-in-the-loop Pinecone feedback cycle.",
    whatIDid: [
      "Built omnichannel RAG pipeline over university websites, WhatsApp & emails",
      "Orchestrated LangChain, Gemini 2.5 Flash & Pinecone vector retrieval",
      "Routed low-confidence answers to human review & re-indexed validated fixes",
    ],
    chips: ["Python", "FastAPI", "LangChain", "Gemini 2.5", "Pinecone", "WebSockets"],
    links: [
      { label: "GitHub Repo", href: "https://github.com/thegamma47/Mentora", tag: "repo", external: true },
      { label: "RAG Lab", href: "/lab", tag: "case" },
    ],
    roomTheme: "light",
    sculpture: "planes",
    projectSlug: "mentora",
  },
  {
    id: "research-agent",
    index: "06",
    railLabel: "Agents",
    year: "2025",
    role: "AUTONOMOUS RESEARCH & FRONTEND SYSTEMS",
    title: "AI Research Agent & Web Foundations.",
    summary:
      "Multi-step JavaScript AI research agent paired with modern React/TailwindCSS interfaces and full-stack engineering experiments.",
    whatIDid: [
      "Built autonomous ai-research-agent workflow in JavaScript",
      "Completed Meta Frontend Developer Certificate & Deep Learning Specialization",
      "Maintained clean public repositories under github.com/thegamma47",
    ],
    chips: ["JavaScript", "TypeScript", "TailwindCSS", "DaisyUI", "Linux"],
    links: [
      { label: "AI Research Agent", href: "https://github.com/thegamma47/ai-research-agent", tag: "repo", external: true },
      { label: "All Projects", href: "/gallery", tag: "case" },
    ],
    roomTheme: "dark",
    sculpture: "funnel",
    projectSlug: "ai-research-agent",
  },
  {
    id: "education",
    index: "07",
    railLabel: "Education",
    year: "2022—26",
    role: "GAUTAM BUDDHA UNIVERSITY · CGPA 8.0",
    title: "B.Tech in Artificial Intelligence.",
    summary:
      "Graduating in 2026 from Gautam Buddha University, Greater Noida, backed by Deep Learning Specialization and Meta Frontend certifications.",
    whatIDid: [
      "B.Tech Artificial Intelligence (2022–2026) · CGPA: 8.0",
      "Certifications: Deep Learning Specialization · Meta Frontend Developer",
      "Core CS: DSA, OOP, ML Fundamentals & Applied Cryptography",
    ],
    chips: ["AI / ML", "DSA", "Cryptography", "Docker", "Postman"],
    links: [
      { label: "Full Resume", href: "/resume", tag: "case" },
      { label: "Archive Map", href: "/gallery", tag: "case" },
    ],
    roomTheme: "dark",
    sculpture: "prism",
  },
  {
    id: "contact",
    index: "08",
    railLabel: "Contact",
    year: "NOW",
    role: "GREATER NOIDA · OPEN TO AI ENGINEER ROLES",
    title: "Available for AI Engineer & Full-Stack Roles.",
    summary:
      "Reach out directly for entry-level AI Engineer, GenAI/RAG, or MERN full-stack engineering opportunities.",
    whatIDid: [
      "Email: abhayrajput11104@gmail.com",
      "Phone: +91 7380544147",
      "GitHub: github.com/thegamma47 · LinkedIn: abhayrajpoot7380",
    ],
    chips: ["RAG", "FastAPI", "MERN", "Python", "TypeScript"],
    links: [
      { label: "Email Abhay", href: "mailto:abhayrajput11104@gmail.com", tag: "live", external: true },
      { label: "GitHub", href: "https://github.com/thegamma47", tag: "repo", external: true },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/abhayrajpoot7380/", tag: "repo", external: true },
      { label: "Printable Resume", href: "/resume", tag: "case" },
    ],
    roomTheme: "dark",
    sculpture: "orbit",
  },
];

export interface ArchiveProject {
  slug: string;
  index: string;
  name: string;
  year: string;
  domain: "AI & RAG" | "Full-Stack" | "Security & R&D" | "Frontend & JS";
  stack: string[];
  aspect: number;
  summary: string;
  impact: string;
  liveUrl?: string;
  githubUrl: string;
  visualKind:
    | "node-graph"
    | "timeline"
    | "matrix"
    | "shield"
    | "pipeline"
    | "rag"
    | "radar"
    | "calendar"
    | "cli";
}

export const ARCHIVE_PROJECTS: ArchiveProject[] = [
  {
    slug: "code-sentinel",
    index: "01",
    name: "CodeSentinel (AI Code Review)",
    year: "2026",
    domain: "AI & RAG",
    stack: ["Python", "FastAPI", "ChromaDB", "React", "Docker", "OpenRouter"],
    aspect: 1.45,
    summary:
      "RAG code review agent: paste a GitHub repo URL, get senior-level reviews citing exact file paths and lines across 4 lenses.",
    impact: "Memory cut 815 MB → ~340 MB · ★ 1",
    liveUrl: "https://code-sentinel-steel.vercel.app",
    githubUrl: "https://github.com/thegamma47/code-sentinel",
    visualKind: "node-graph",
  },
  {
    slug: "evallab",
    index: "02",
    name: "EvalLab (LLM Eval Playground)",
    year: "2026",
    domain: "AI & RAG",
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "Groq API"],
    aspect: 1.32,
    summary:
      "Dual-LLM prompt evaluation playground running parallel calls scored against test cases with PASS/FAIL, latency & daily quota guards.",
    impact: "40/day user · 300/day global limits · ★ 1",
    liveUrl: "https://evallab-vercel.vercel.app",
    githubUrl: "https://github.com/thegamma47/evallab",
    visualKind: "matrix",
  },
  {
    slug: "mentora",
    index: "03",
    name: "Mentora (University RAG Bot)",
    year: "2026",
    domain: "AI & RAG",
    stack: ["Python", "FastAPI", "LangChain", "Gemini 2.5", "Pinecone", "WebSockets"],
    aspect: 1.42,
    summary:
      "Omnichannel RAG chatbot answering student queries from websites, WhatsApp & emails with human-in-the-loop Pinecone retraining.",
    impact: "Human feedback loop → Pinecone",
    githubUrl: "https://github.com/thegamma47/Mentora",
    visualKind: "rag",
  },
  {
    slug: "drdo-secure-messaging",
    index: "04",
    name: "DRDO Secure Messaging & LSB Stego",
    year: "2025",
    domain: "Security & R&D",
    stack: ["React", "Express", "MongoDB", "Sharp", "Cryptography"],
    aspect: 1.22,
    summary:
      "Government R&D messaging platform with Sharp-based LSB image steganography and one-time recovery key generation per message.",
    impact: "30+ DRDO Kanpur test users",
    githubUrl: "https://github.com/thegamma47",
    visualKind: "shield",
  },
  {
    slug: "fameweb-music-api",
    index: "05",
    name: "Fameweb Spotify-Inspired MERN",
    year: "2025",
    domain: "Full-Stack",
    stack: ["Node.js", "Express", "MongoDB Atlas", "JWT", "Jest", "Supertest"],
    aspect: 1.36,
    summary:
      "REST APIs and frontend for a Spotify-inspired streaming platform protected by HTTP-only JWT cookies and Express Validator.",
    impact: "Jest + Supertest automated suite",
    githubUrl: "https://github.com/thegamma47",
    visualKind: "timeline",
  },
  {
    slug: "ai-research-agent",
    index: "06",
    name: "AI Research Agent",
    year: "2025",
    domain: "AI & RAG",
    stack: ["JavaScript", "LLM APIs", "Agentic Flow"],
    aspect: 1.28,
    summary:
      "JavaScript autonomous research assistant chaining query decomposition, web/document synthesis, and structured brief output.",
    impact: "Multi-step agent pipeline",
    githubUrl: "https://github.com/thegamma47/ai-research-agent",
    visualKind: "pipeline",
  },
  {
    slug: "namaste-react",
    index: "07",
    name: "Namaste React Architecture",
    year: "2025",
    domain: "Frontend & JS",
    stack: ["React", "JavaScript", "HTML5", "CSS3"],
    aspect: 1.2,
    summary:
      "Component-driven React UI builds exploring routing, custom hooks, state management, and responsive layouts.",
    impact: "React component engineering",
    githubUrl: "https://github.com/thegamma47/namaste-react",
    visualKind: "radar",
  },
  {
    slug: "js-tutorial",
    index: "08",
    name: "Core JavaScript & DSA Notes",
    year: "2024",
    domain: "Frontend & JS",
    stack: ["JavaScript", "DSA", "OOP"],
    aspect: 1.35,
    summary:
      "Hands-on JavaScript foundations covering closures, async event loops, OOP patterns, and algorithmic problem solving.",
    impact: "Core JS & DSA reference",
    githubUrl: "https://github.com/thegamma47/js-tutorial",
    visualKind: "cli",
  },
];
