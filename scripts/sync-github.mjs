import fs from "node:fs";
import path from "node:path";

const USERNAME = process.env.GITHUB_USERNAME || "thegamma47";
const OUTPUT_PATH = path.resolve(process.cwd(), "src/data/synced-repos.json");

const IGNORED_REPOS = new Set([
  USERNAME.toLowerCase(),
  `${USERNAME.toLowerCase()}.github.io`,
  "portfolio",
  "mentora",
]);

async function fetchRepos() {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "gamma-portfolio-sync-bot",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const url = `https://api.github.com/users/${USERNAME}/repos?per_page=100&sort=updated`;
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

function toTitle(name) {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function toSlug(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function inferCategory(repo) {
  const text = `${repo.name} ${repo.description || ""} ${(repo.topics || []).join(" ")}`.toLowerCase();
  if (/(rag|llm|ai|ml|eval|langchain|pinecone|chroma|agent|gemini|groq)/.test(text)) {
    return "AI & RAG";
  }
  if (/(crypto|stego|security|auth|jwt|hue)/.test(text)) {
    return "Security & R&D";
  }
  if (/(react|next|mern|express|mongo|api|node|tinder|full)/.test(text)) {
    return "Full-Stack";
  }
  return "Agents & Tools";
}

async function main() {
  const raw = await fetchRepos();

  const repos = raw
    .filter(
      (r) =>
        !r.private &&
        !r.fork &&
        !IGNORED_REPOS.has(r.name.toLowerCase())
    )
    .map((r) => {
      const language = r.language || "Software";
      const liveUrl =
        typeof r.homepage === "string" && r.homepage.startsWith("http")
          ? r.homepage
          : undefined;
      const topics = Array.isArray(r.topics) ? r.topics : [];
      const stack = Array.from(
        new Set([language, ...topics.slice(0, 4).map(toTitle)])
      ).filter(Boolean);

      return {
        slug: toSlug(r.name),
        repoName: r.name,
        name: toTitle(r.name),
        category: inferCategory(r),
        shortDesc:
          (r.description && r.description.trim()) ||
          `Open-source ${language} repository (${r.name}) on GitHub.`,
        stack,
        githubUrl: r.html_url,
        ...(liveUrl ? { liveUrl } : {}),
        stars: r.stargazers_count || 0,
        language,
        pushedAt: r.pushed_at,
      };
    })
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt));

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(repos, null, 2) + "\n", "utf8");
  console.log(`Synced ${repos.length} public repositories for ${USERNAME} -> ${OUTPUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
