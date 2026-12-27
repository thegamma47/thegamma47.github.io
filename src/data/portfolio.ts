import syncedRepos from "./synced-repos.json";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface ProjectItem {
  slug: string;
  name: string;
  /** One plain sentence: what it does for the person using it. */
  tagline: string;
  shortDesc: string;
  /** The problem the project solves, for its case study. */
  problem?: string;
  highlights: string[];
  /** Engineering decisions, for its case study. */
  decisions?: { title: string; body: string }[];
  facts?: { value: string; label: string }[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
  /** Shown beside the live link, e.g. a slow first load on free hosting. */
  liveNote?: string;
  images?: ProjectImage[];
  /** "spotlight" leads the home page; "selected" is listed under it; the rest only on /projects. */
  tier: "spotlight" | "selected" | "other";
  onResume?: boolean;
  language: string;
}

export const PROFILE = {
  name: "Abhay Rajpoot",
  handle: "thegamma47",
  role: "Full-stack and AI developer",
  intro:
    "Full-stack and AI developer with a B.Tech in Artificial Intelligence (2026, CGPA 8.0). I build and deploy web apps and LLM tools end to end, including Hide In Hue and CodeSentinel, and have interned at DRDO Kanpur and Fameweb.",
  description:
    "Abhay Rajpoot is a full-stack and AI developer, open to full-time roles and freelance projects. See Hide In Hue, encrypted messages hidden in photos, and CodeSentinel, AI code review for GitHub repositories.",
  location: "Greater Noida, India",
  university: "Gautam Buddha University, Greater Noida, UP",
  degree: "B.Tech in Artificial Intelligence (CGPA: 8.0 · 2022–2026)",
  email: "abhayrajput11104@gmail.com",
  github: "https://github.com/thegamma47",
  linkedin: "https://www.linkedin.com/in/abhayrajpoot7380/",
  domain: "https://abhayrajpoot47.vercel.app",
  availability: "Open to full-time roles and freelance projects",
};

export const SERVICES = [
  {
    title: "Web apps, start to finish",
    description:
      "Accounts, dashboards, APIs and a database behind a clean interface. Built in React or Next.js with Node.js or FastAPI, then deployed.",
    proof: { label: "Hide In Hue", slug: "hide-in-hue" },
  },
  {
    title: "AI features that use your own data",
    description:
      "Chatbots, document search and review tools that answer from your content and show where the answer came from, with limits so the API bill stays under control.",
    proof: { label: "CodeSentinel", slug: "code-sentinel" },
  },
  {
    title: "Security and private data",
    description:
      "Login systems, encryption, rate limits and per-user access checks, added to a new product or an existing one.",
    proof: { label: "DRDO secure messaging", slug: "drdo-secure-messaging" },
  },
  {
    title: "Fixing and extending existing code",
    description:
      "Bugs, missing features, slow or memory-hungry services, tests and deployment for a codebase you already have.",
    proof: { label: "Fameweb music platform", slug: "fameweb-music-platform" },
  },
];

export const PROCESS = [
  {
    title: "You describe the project",
    body: "A few lines about what you need, any deadline and your budget. Rough is fine.",
  },
  {
    title: "We agree on scope",
    body: "I reply with questions, then a written list of what will be built, the price and the timeline.",
  },
  {
    title: "You see it as it grows",
    body: "I work in small stages and share a link you can open and comment on.",
  },
  {
    title: "You own the result",
    body: "I deploy it and hand over the source code with instructions for running it.",
  },
];

export const TECH_GROUPS = [
  { name: "Frontend", items: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"] },
  { name: "Backend", items: ["Python", "FastAPI", "Node.js", "Express", "PostgreSQL", "MongoDB"] },
  { name: "AI", items: ["RAG pipelines", "LangChain", "ChromaDB", "Pinecone", "OpenRouter", "Groq", "Gemini"] },
  { name: "Delivery", items: ["Docker", "GitHub Actions", "Vercel", "Render", "Jest", "Linux"] },
];

const CURATED_PROJECTS: ProjectItem[] = [
  {
    slug: "hide-in-hue",
    name: "Hide In Hue",
    tagline: "Send a private message inside an ordinary photo.",
    shortDesc:
      "A messaging app that encrypts your words and hides them in the pixels of a picture. The photo looks the same, and only the person you send it to can read it.",
    problem:
      "Encrypted messages are private, but they still look like secrets. Hide In Hue makes the message invisible as well: it encrypts the text in the browser, then spreads it across a photo's pixels so there is nothing to notice. It also had to be simple enough that nobody needs to understand any of that to use it.",
    highlights: [
      "Encryption and hiding happen in the browser, so the server never sees a message",
      "Four hiding methods, including one that survives JPEG compression down to quality 60",
      "Works without an account, on phones, and in light and dark mode",
    ],
    facts: [
      { value: "1 in 256", label: "the most any colour value changes with the default methods" },
      { value: "4", label: "hiding methods, each measured for quality and detectability" },
      { value: "AES-256", label: "authenticated encryption before anything is hidden" },
    ],
    decisions: [
      {
        title: "The server can't read anything",
        body: "Each account has its own key pair, made on the device. A message is locked to the recipient's public key (ECDH P-256) and encrypted with AES-256-GCM before upload. The server stores a finished picture and a private key it cannot open.",
      },
      {
        title: "One engine, two languages",
        body: "The hiding engine exists in Python for research and the command line, and in TypeScript for the browser. Tests check that the two produce bit-exact results, so a picture made in one opens in the other.",
      },
      {
        title: "Measured, not assumed",
        body: "A research bench runs every method through JPEG compression, noise and steganalysis detectors. The default method leaves a standard detector close to guessing, with an error rate of 0.49 where 0.5 is a coin toss.",
      },
      {
        title: "One image to deploy",
        body: "The website and API ship as a single Docker image. GitHub Actions runs the engine, API and browser tests on every push.",
      },
    ],
    stack: ["React", "TypeScript", "FastAPI", "Python", "PostgreSQL", "WebCrypto", "Docker"],
    githubUrl: "https://github.com/thegamma47/Hide_In_Hue",
    liveUrl: "https://hideinhue.onrender.com",
    liveNote: "Free hosting: the first load can take about 30 seconds.",
    images: [
      { src: "/work/hide-in-hue-landing.webp", alt: "Hide In Hue home page with the headline “Your image. Another story.” beside a scatter of photos", width: 1440, height: 900 },
      { src: "/work/hide-in-hue-message.webp", alt: "A received message opened next to the cat photo that carried it", width: 1440, height: 900 },
      { src: "/work/hide-in-hue-compose.webp", alt: "Writing a new message and choosing how to hide it in a photo", width: 1440, height: 900 },
    ],
    tier: "spotlight",
    onResume: true,
    language: "TypeScript",
  },
  {
    slug: "code-sentinel",
    name: "CodeSentinel",
    tagline: "Paste a GitHub link, get a code review.",
    shortDesc:
      "An AI reviewer that reads a whole repository and reports bugs, security issues and improvements, each with the file, the line numbers and a suggested fix.",
    problem:
      "A codebase is usually far bigger than what a language model can read at once, and a model that guesses is worse than no review. CodeSentinel finds the relevant code first, reviews only what it retrieved, and then checks its more serious findings against the full file before reporting them.",
    highlights: [
      "Reviews for security, bugs, quality and strengths, then verifies the serious findings",
      "Found a critical authentication bug in EvalLab, another of my projects, which I then fixed",
      "Rate limits, a daily budget and caching keep the AI costs capped",
    ],
    facts: [
      { value: "815 → 340 MB", label: "peak memory after tuning the embedding step" },
      { value: "4 + 1", label: "review passes, then a second pass to verify findings" },
      { value: "0", label: "repeat AI calls for a repository that hasn't changed" },
    ],
    decisions: [
      {
        title: "Answers come from the code",
        body: "Files are split into overlapping pieces that remember their line numbers, embedded locally and stored in ChromaDB. The model may only use the pieces retrieved for each question, which is how every finding can point to a file and line.",
      },
      {
        title: "Fits in 512 MB",
        body: "Running the embedding model through ONNX instead of PyTorch, in small batches, cut peak memory from 815 MB to about 340 MB. At most two reviews run at once.",
      },
      {
        title: "Costs can't run away",
        body: "Reviews run as background jobs behind a per-visitor rate limit and a daily budget. Reports are cached by commit, so an unchanged repository costs nothing to open again.",
      },
      {
        title: "Untrusted code stays untrusted",
        body: "Repositories are read through the GitHub API and never executed. Their contents are treated as data, and the model's output is validated and retried if it's malformed.",
      },
    ],
    stack: ["Python", "FastAPI", "React", "TypeScript", "ChromaDB", "ONNX", "Docker"],
    githubUrl: "https://github.com/thegamma47/code-sentinel",
    liveUrl: "https://code-sentinel-steel.vercel.app",
    liveNote: "Open the sample report for an instant look. A live review can take a few minutes.",
    images: [
      { src: "/work/code-sentinel-findings.webp", alt: "CodeSentinel findings list with one warning expanded to show the file, lines, problem and suggested fix", width: 1440, height: 900 },
      { src: "/work/code-sentinel-report.webp", alt: "CodeSentinel report summary: 27 files reviewed, 0 critical issues, 5 warnings, 5 minor issues and 5 strengths", width: 1440, height: 900 },
    ],
    tier: "spotlight",
    onResume: true,
    language: "Python",
  },
  {
    slug: "evallab",
    name: "EvalLab",
    tagline: "Test one prompt on two AI models, side by side.",
    shortDesc:
      "Runs a prompt against two models at the same time and marks each answer pass or fail against your own test cases, with response times.",
    highlights: [
      "Runs both models in parallel and scores every case by exact match",
      "Accounts with JWT and bcrypt; datasets and runs are private to each user",
      "Daily limits per user (40) and overall (300), stored in MongoDB, protect the API key",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Groq"],
    githubUrl: "https://github.com/thegamma47/evallab",
    liveUrl: "https://evallab-vercel.vercel.app",
    liveNote: "Free hosting: the first request can take up to 50 seconds.",
    images: [
      { src: "/work/evallab.webp", alt: "EvalLab results: two models answering the same questions, each marked pass with its response time", width: 1440, height: 996 },
    ],
    tier: "selected",
    onResume: true,
    language: "JavaScript",
  },
  {
    slug: "beforeyoubuy",
    name: "BeforeYouBuy",
    tagline: "See what a purchase will really cost over the years.",
    shortDesc:
      "Adds up price, electricity, repairs, financing and resale value for things like phones, appliances and vehicles, built for the Indian market.",
    highlights: [
      "Compares ownership over 1, 2, 3 and 5 years, with charts and buy-versus-rent",
      "Separate calculators for resale value, electricity and cost per use",
      "Exports the full cost breakdown as PDF or CSV, with no account needed",
    ],
    stack: ["TypeScript", "React", "Node.js", "MongoDB", "Recharts"],
    githubUrl: "https://github.com/thegamma47/beforeyoubuy",
    liveUrl: "https://buycost.vercel.app",
    images: [
      { src: "/work/beforeyoubuy-home.webp", alt: "BeforeYouBuy home page showing that a ₹42,000 air conditioner costs ₹76,964 to own over three years", width: 1440, height: 900 },
      { src: "/work/beforeyoubuy-rent.webp", alt: "BeforeYouBuy comparing the cost of buying and renting a car over four years, with a chart", width: 1440, height: 900 },
    ],
    tier: "selected",
    onResume: true,
    language: "TypeScript",
  },
  {
    slug: "reviewshield-ai",
    name: "ReviewShield AI",
    tagline: "Spot customer reviews that look fake, and see why.",
    shortDesc:
      "Scores reviews for signs of being generated, deceptive, promotional or duplicated, and highlights the words behind each score.",
    highlights: [
      "Uses trained machine-learning models, with no paid AI service",
      "Checks up to 5,000 reviews at once from CSV, Excel, JSON or text",
      "Explains every result with the exact features that drove it",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Python"],
    githubUrl: "https://github.com/thegamma47/reviewshield-ai",
    liveUrl: "https://reviewshield-ai-18rr.vercel.app",
    facts: [
      { value: "0.947", label: "F1 score on the public dataset's test reviews" },
      { value: "5.1%", label: "of genuine test reviews wrongly flagged" },
      { value: "6,059", label: "reviews held back to test the model" },
    ],
    images: [
      { src: "/work/reviewshield-bulk.webp", alt: "ReviewShield results for a file of 67 reviews, with charts of each label and the spread of risk scores", width: 1440, height: 900 },
      { src: "/work/reviewshield-single.webp", alt: "ReviewShield marking one review as promotional spam and highlighting the phrases that gave it away", width: 1440, height: 900 },
      { src: "/work/reviewshield-home.webp", alt: "ReviewShield home page with the headline “Find fake, generated and spam reviews, and see why”", width: 1440, height: 900 },
    ],
    tier: "selected",
    onResume: true,
    language: "TypeScript",
  },
  {
    slug: "drdo-secure-messaging",
    name: "DRDO secure messaging",
    tagline: "A secure messaging platform for a government research lab.",
    shortDesc:
      "Built during my internship at DMSRDE, DRDO Kanpur, and used by more than 30 government test users. It was the starting point for Hide In Hue.",
    highlights: [
      "Built and deployed with React, Express and MongoDB",
      "Hid messages in images and issued a one-time recovery key for each",
      "Turned cryptography research papers into working code",
    ],
    stack: ["React", "Express", "MongoDB", "Sharp"],
    tier: "other",
    onResume: true,
    language: "JavaScript",
  },
  {
    slug: "fameweb-music-platform",
    name: "Fameweb music platform",
    tagline: "A Spotify-inspired music streaming app.",
    shortDesc:
      "Built during my four-month MERN internship at Fameweb, covering both the REST APIs and the React frontend.",
    highlights: [
      "Login with JWTs in HTTP-only cookies and protected routes",
      "Every request validated before it reaches the database",
      "Automated API tests with Jest and Supertest",
    ],
    stack: ["Node.js", "Express", "MongoDB", "React", "Jest"],
    tier: "other",
    onResume: true,
    language: "JavaScript",
  },
  {
    slug: "ai-research-agent",
    name: "AI Research Agent",
    tagline: "An experiment in multi-step research with AI.",
    shortDesc:
      "Breaks a question into steps, gathers evidence and writes a structured brief.",
    highlights: ["Plans a question as smaller steps", "Combines the findings into one structured report"],
    stack: ["JavaScript", "LLM APIs"],
    githubUrl: "https://github.com/thegamma47/ai-research-agent",
    tier: "other",
    language: "JavaScript",
  },
];

interface SyncedRepo {
  slug: string;
  repoName: string;
  name: string;
  shortDesc: string;
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  language: string;
}

const CURATED_URLS = new Set(
  CURATED_PROJECTS.flatMap((p) => (p.githubUrl ? [p.githubUrl.toLowerCase()] : []))
);
const CURATED_SLUGS = new Set(CURATED_PROJECTS.map((p) => p.slug));

/** New public repos found by scripts/sync-github.mjs that have no curated entry yet. */
const AUTO_DISCOVERED_PROJECTS: ProjectItem[] = (syncedRepos as SyncedRepo[])
  .filter(
    (r) => !CURATED_URLS.has(r.githubUrl.toLowerCase()) && !CURATED_SLUGS.has(r.slug)
  )
  .map((r) => ({
    slug: r.slug,
    name: r.name,
    tagline: r.shortDesc,
    shortDesc: "",
    highlights: [],
    stack: r.stack.length ? r.stack : [r.language],
    githubUrl: r.githubUrl,
    ...(r.liveUrl ? { liveUrl: r.liveUrl } : {}),
    tier: "other" as const,
    language: r.language,
  }));

export const PROJECTS: ProjectItem[] = [...CURATED_PROJECTS, ...AUTO_DISCOVERED_PROJECTS];

export const ARTICLES = [
  {
    slug: "cutting-rag-memory-codesentinel",
    title: "Cutting RAG Embedding Memory from 815 MB to ~340 MB in CodeSentinel",
    date: "December 2026",
    readTime: "5 min read",
    summary:
      "How small embedding batches and an ONNX runtime let CodeSentinel review full GitHub repositories inside a 512 MB container.",
    tags: ["Python", "FastAPI", "ChromaDB", "ONNX", "RAG"],
    content: [
      "Indexing an entire GitHub repository inside a containerized FastAPI service quickly hits memory limits when heavyweight transformer runtimes are loaded in-process. Early runs of CodeSentinel peaked at 815 MB of RAM during embedding generation.",
      "Running the embedding model through ONNX instead of PyTorch and embedding in small batches brought the peak down to ~340 MB. Reports are also cached by commit SHA, so an unchanged repository never costs another LLM call, and an async job queue, rate limits and a daily budget guard keep the service predictable.",
      "Testing CodeSentinel's four review lenses and verification pass across ~10 repositories even caught a real critical authentication bug inside my own EvalLab project, proving the value of grounded file-and-line citations.",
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
      "Built CodeSentinel, Hide In Hue, EvalLab, BeforeYouBuy and ReviewShield AI.",
      "Certifications: Deep Learning Specialization & Meta Frontend Developer Certificate.",
      "Prior education: Class XII UP Board (70%, Jhansi 2021) · Class X CBSE (75%, Jhansi 2019).",
    ],
  },
];
