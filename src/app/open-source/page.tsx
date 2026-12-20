"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";

const FILTERS = ["All", "Python", "JavaScript", "TypeScript"] as const;

export default function OpenSourcePage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  const repos =
    filter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) =>
          p.language.toLowerCase().includes(filter.toLowerCase().split(" ")[0])
        );

  const copyClone = async (slug: string, url: string) => {
    try {
      await navigator.clipboard.writeText(`git clone ${url}.git`);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="space-y-4 border-b border-outline-variant/40 pb-10">
          <p className="text-label-caps text-on-surface-variant">
            OPEN SOURCE
          </p>
          <h1 className="text-headline-xl text-on-surface">
            GitHub Repositories
          </h1>
          <p className="text-base text-on-surface-variant max-w-2xl">
            Complete index of repositories under{" "}
            <a
              href="https://github.com/thegamma47"
              target="_blank"
              rel="noreferrer"
              className="underline text-on-surface"
            >
              github.com/thegamma47
            </a>{" "}
            with quick clone commands and live deployment links.
          </p>

          <div className="flex flex-wrap gap-2 pt-3">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`border px-3.5 py-1.5 font-mono text-xs cursor-pointer transition-colors ${
                  filter === f
                    ? "bg-primary text-on-primary border-primary font-semibold"
                    : "border-outline-variant text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </header>

        <div className="space-y-4">
          {repos.map((repo) => (
            <div
              key={repo.slug}
              className="border border-outline-variant/60 bg-surface-container-low p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-lg font-semibold text-on-surface">
                    {repo.name}
                  </h2>
                  <span className="border border-outline-variant px-2 py-0.5 font-mono text-[10px] text-on-surface-variant">
                    {repo.language}
                  </span>
                  {repo.stars ? (
                    <span className="font-mono text-xs text-amber-300">
                      ★ {repo.stars}
                    </span>
                  ) : null}
                </div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {repo.shortDesc}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => copyClone(repo.slug, repo.githubUrl)}
                  className="inline-flex items-center justify-between gap-3 border border-outline-variant bg-surface px-3 py-2 font-mono text-[11px] text-on-surface-variant hover:text-on-surface cursor-pointer"
                >
                  <span className="truncate max-w-[220px]">
                    git clone {repo.githubUrl.replace("https://", "")}.git
                  </span>
                  {copiedSlug === repo.slug ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 shrink-0" />
                  )}
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={repo.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 border border-outline-variant px-3.5 py-2 font-mono text-xs text-on-surface hover:bg-surface-container"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Repo
                  </a>
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 bg-primary text-on-primary px-3.5 py-2 font-mono text-xs"
                    >
                      Live <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
