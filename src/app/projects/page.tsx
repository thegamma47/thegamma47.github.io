"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import { PROJECTS, ProjectItem } from "@/data/portfolio";

const CATEGORIES: Array<"All" | ProjectItem["category"]> = [
  "All",
  "AI & RAG",
  "Full-Stack",
  "Security & R&D",
  "Agents & Tools",
];

export default function ProjectsPage() {
  const [selected, setSelected] = useState<"All" | ProjectItem["category"]>("All");

  const filtered =
    selected === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selected);

  return (
    <div className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-4 border-b border-outline-variant/40 pb-10">
          <p className="text-label-caps text-on-surface-variant">WORK INDEX</p>
          <h1 className="text-headline-xl text-on-surface">
            All Projects ({PROJECTS.length})
          </h1>
          <p className="text-base text-on-surface-variant max-w-2xl">
            AI engineering, RAG pipelines, LLM evaluation tools, and MERN/FastAPI
            systems built across internships and open-source repositories.
          </p>

          <div className="flex flex-wrap gap-2 pt-3">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                  selected === cat
                    ? "bg-primary text-on-primary border-primary font-semibold"
                    : "border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="border border-outline-variant/60 bg-surface-container-low p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-on-surface-variant">
                    {project.eyebrow}
                  </span>
                  {project.stars ? (
                    <span className="font-mono text-xs text-amber-300">
                      ★ {project.stars}
                    </span>
                  ) : null}
                </div>
                <h2 className="text-xl font-display font-semibold text-on-surface">
                  {project.name}
                </h2>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {project.shortDesc}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-outline-variant/60 bg-surface px-2 py-0.5 font-mono text-[11px] text-on-surface-variant"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant/40">
                <div className="flex items-center gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="border border-outline-variant px-3.5 py-2 font-mono text-xs uppercase tracking-wider text-on-surface hover:bg-surface-container transition-colors"
                  >
                    Case Study
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 bg-primary text-on-primary px-3.5 py-2 font-mono text-xs uppercase tracking-wider hover:opacity-90"
                    >
                      Live <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-on-surface"
                >
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
