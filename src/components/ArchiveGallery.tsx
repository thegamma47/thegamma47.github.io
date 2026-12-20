"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Github, Moon, Sun } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  ArchiveProject,
  PROFILE,
} from "@/data/exhibition";
import { SchematicVisual } from "@/components/SchematicVisual";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

type ViewMode = "masonry" | "map" | "list";
type DomainFilter = "All" | ArchiveProject["domain"];
type MapBy = "domain" | "stack";

const DOMAINS: DomainFilter[] = [
  "All",
  "AI & RAG",
  "Full-Stack",
  "Security & R&D",
  "Frontend & JS",
];

const MAP_STACK_HUBS = ["Python", "React", "MongoDB", "RAG"];

export function ArchiveGallery() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [darkPaper, setDarkPaper] = useState(false);
  const [view, setView] = useState<ViewMode>("masonry");
  const [domain, setDomain] = useState<DomainFilter>("All");
  const [mapBy, setMapBy] = useState<MapBy>("domain");
  const [hoveredHub, setHoveredHub] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<ArchiveProject | null>(
    null
  );

  const filtered =
    domain === "All"
      ? ARCHIVE_PROJECTS
      : ARCHIVE_PROJECTS.filter((p) => p.domain === domain);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".archive-letter", {
        yPercent: 100,
        opacity: 0,
        duration: 0.65,
        stagger: 0.035,
        ease: "power3.out",
      });
    },
    { scope: rootRef }
  );

  const titleLetters = "Archive".split("");

  const hubs =
    mapBy === "domain"
      ? (["AI & RAG", "Full-Stack", "Security & R&D", "Frontend & JS"] as const)
      : MAP_STACK_HUBS;

  const projectMatchesHub = (p: ArchiveProject, hub: string) => {
    if (mapBy === "domain") return p.domain === hub;
    if (hub === "RAG") {
      return p.domain === "AI & RAG" || p.stack.some((s) => /chroma|pinecone|langchain/i.test(s));
    }
    return p.stack.some((s) => s.toLowerCase().includes(hub.toLowerCase()));
  };

  return (
    <div
      ref={rootRef}
      className={`min-h-screen transition-colors duration-300 ${
        darkPaper
          ? "graph-paper-dark text-[#ece9e3]"
          : "graph-paper-light text-[#141414]"
      }`}
    >
      {/* Top sticky bar */}
      <header className="sticky top-0 z-30 border-b border-current/12 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 h-14 flex items-center justify-between font-mono text-[12px]">
          <div className="flex items-center gap-5">
            <Link href="/" className="font-semibold hover:opacity-70">
              ← Exhibition (3D)
            </Link>
            <span className="hidden sm:inline opacity-50">
              {ARCHIVE_PROJECTS.length} Systems Indexed
            </span>
          </div>

          <nav className="flex items-center gap-4 sm:gap-6">
            <Link href="/lab" className="hover:opacity-70">
              Lab
            </Link>
            <Link href="/resume" className="hover:opacity-70">
              Resume
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-70"
            >
              GitHub
            </a>
            <button
              type="button"
              onClick={() => setDarkPaper((d) => !d)}
              aria-label="Toggle paper theme"
              className="inline-flex items-center gap-1.5 border border-current/25 px-2.5 py-1 cursor-pointer hover:border-current/60"
            >
              {darkPaper ? (
                <Sun className="h-3.5 w-3.5 text-[#ff5a1f]" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {darkPaper ? "Paper" : "Dark"}
              </span>
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-8 py-12 sm:py-16 space-y-10">
        {/* Hero title + View Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-current/15 pb-8">
          <div className="space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-60">
              {PROFILE.upper} · SYSTEM SCHEMATICS &amp; CONSTELLATION
            </p>
            <h1 className="display-condensed text-[clamp(52px,8vw,112px)] overflow-hidden">
              {titleLetters.map((ch, idx) => (
                <span key={idx} className="inline-block overflow-hidden">
                  <span className="archive-letter inline-block">{ch}</span>
                </span>
              ))}
            </h1>
            <p className="font-mono text-xs sm:text-sm opacity-70 max-w-xl">
              Switch between justified visual schematics, an interactive
              node-link constellation map, or a full technical index across
              AI/RAG, DRDO R&amp;D, and MERN systems.
            </p>
          </div>

          {/* 3 View Modes (audreychoustudios.com inspired) */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {(
              [
                { id: "masonry", label: "01 Schematics" },
                { id: "map", label: "02 Constellation Map" },
                { id: "list", label: "03 Index List" },
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setView(m.id)}
                className={`px-3.5 py-2 border transition-colors cursor-pointer ${
                  view === m.id
                    ? darkPaper
                      ? "bg-[#ece9e3] text-[#0b0b0c] border-[#ece9e3] font-semibold"
                      : "bg-[#141414] text-[#f3f3f0] border-[#141414] font-semibold"
                    : "border-current/20 opacity-70 hover:opacity-100"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Domain Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2 font-mono text-[11px]">
            {DOMAINS.map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => setDomain(d)}
                className={`px-3 py-1 border transition-colors cursor-pointer ${
                  domain === d
                    ? "border-[#ff5a1f] text-[#ff5a1f] font-semibold"
                    : "border-current/15 opacity-65 hover:opacity-100"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] opacity-55">
            Showing {filtered.length} / {ARCHIVE_PROJECTS.length} builds
          </span>
        </div>

        {/* VIEW 1: Justified Masonry Schematics */}
        {view === "masonry" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <article
                key={item.slug}
                className="group border border-current/15 flex flex-col justify-between transition-colors hover:border-[#ff5a1f]/70"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(item)}
                  className="block w-full text-left cursor-pointer"
                >
                  <div
                    className="w-full border-b border-current/12 overflow-hidden transition-transform duration-500 group-hover:scale-[1.01]"
                    style={{ aspectRatio: `${item.aspect} / 1` }}
                  >
                    <SchematicVisual kind={item.visualKind} dark={darkPaper} />
                  </div>
                </button>

                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between font-mono text-[11px] opacity-60">
                    <span>
                      {item.index} · {item.domain}
                    </span>
                    <span>{item.year}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="block text-left cursor-pointer"
                  >
                    <h2 className="font-display text-lg font-bold tracking-tight group-hover:text-[#ff5a1f] transition-colors">
                      {item.name}
                    </h2>
                  </button>
                  <p className="text-xs leading-relaxed opacity-75">
                    {item.summary}
                  </p>
                  <div className="flex items-center justify-between pt-2 border-t border-current/10 font-mono text-[11px]">
                    <span className="opacity-65">{item.impact}</span>
                    <button
                      type="button"
                      onClick={() => setSelectedProject(item)}
                      className="text-[#ff5a1f] font-semibold cursor-pointer hover:underline"
                    >
                      Inspect →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* VIEW 2: Interactive Constellation Map (audreychoustudios.com inspired) */}
        {view === "map" && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border border-current/15 p-3 font-mono text-xs">
              <span>
                CONNECT BY:{" "}
                <button
                  type="button"
                  onClick={() => setMapBy("domain")}
                  className={`underline underline-offset-4 mr-3 cursor-pointer ${
                    mapBy === "domain" ? "text-[#ff5a1f] font-semibold" : "opacity-60"
                  }`}
                >
                  Domain
                </button>
                <button
                  type="button"
                  onClick={() => setMapBy("stack")}
                  className={`underline underline-offset-4 cursor-pointer ${
                    mapBy === "stack" ? "text-[#ff5a1f] font-semibold" : "opacity-60"
                  }`}
                >
                  Core Stack
                </button>
              </span>
              <span className="opacity-60 text-[11px]">
                Hover a hub or click any project node
              </span>
            </div>

            <div className="relative border border-current/15 p-4 sm:p-6 overflow-x-auto">
              <div className="min-w-[740px] relative h-[560px]">
                <svg
                  viewBox="0 0 1000 560"
                  className="w-full h-full"
                  aria-label="Interactive Project Constellation Map"
                >
                  {/* Hub nodes on top row, project nodes arranged on lower arc */}
                  {hubs.map((hub, hIdx) => {
                    const hx = ((hIdx + 1) / (hubs.length + 1)) * 1000;
                    const hy = 90;
                    return filtered.map((proj, pIdx) => {
                      if (!projectMatchesHub(proj, hub)) return null;
                      const px =
                        ((pIdx + 0.8) / Math.max(1, filtered.length + 0.6)) *
                        960 +
                        20;
                      const py = pIdx % 2 === 0 ? 340 : 455;
                      const active = hoveredHub === hub || hoveredHub === proj.slug;
                      return (
                        <path
                          key={`${hub}-${proj.slug}`}
                          d={`M ${hx} ${hy} C ${hx} ${(hy + py) / 2}, ${px} ${(hy + py) / 2}, ${px} ${py}`}
                          stroke={active ? "#ff5a1f" : "currentColor"}
                          strokeOpacity={active ? 0.9 : 0.16}
                          strokeWidth={active ? 2 : 1}
                          fill="none"
                        />
                      );
                    });
                  })}

                  {/* Render Hub Pills */}
                  {hubs.map((hub, hIdx) => {
                    const hx = ((hIdx + 1) / (hubs.length + 1)) * 1000;
                    const hy = 90;
                    const active = hoveredHub === hub;
                    return (
                      <g
                        key={hub}
                        onMouseEnter={() => setHoveredHub(hub)}
                        onMouseLeave={() => setHoveredHub(null)}
                        className="cursor-pointer"
                      >
                        <rect
                          x={hx - 68}
                          y={hy - 18}
                          width="136"
                          height="36"
                          rx="18"
                          fill={darkPaper ? "#0b0b0c" : "#f3f3f0"}
                          stroke={active ? "#ff5a1f" : "currentColor"}
                          strokeWidth={active ? 2 : 1.2}
                        />
                        <text
                          x={hx}
                          y={hy + 4}
                          textAnchor="middle"
                          fill={active ? "#ff5a1f" : "currentColor"}
                          fontSize="12"
                          fontFamily="monospace"
                          fontWeight="600"
                        >
                          {hub}
                        </text>
                      </g>
                    );
                  })}

                  {/* Render Project Nodes */}
                  {filtered.map((proj, pIdx) => {
                    const px =
                      ((pIdx + 0.8) / Math.max(1, filtered.length + 0.6)) *
                        960 +
                      20;
                    const py = pIdx % 2 === 0 ? 340 : 455;
                    const active =
                      hoveredHub === proj.slug ||
                      (hoveredHub !== null &&
                        projectMatchesHub(proj, hoveredHub));

                    return (
                      <g
                        key={proj.slug}
                        onMouseEnter={() => setHoveredHub(proj.slug)}
                        onMouseLeave={() => setHoveredHub(null)}
                        onClick={() => setSelectedProject(proj)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={px}
                          cy={py}
                          r={active ? 22 : 17}
                          fill={darkPaper ? "#0b0b0c" : "#f3f3f0"}
                          stroke={active ? "#ff5a1f" : "currentColor"}
                          strokeWidth={active ? 2.2 : 1.2}
                        />
                        <text
                          x={px}
                          y={py + 4}
                          textAnchor="middle"
                          fill={active ? "#ff5a1f" : "currentColor"}
                          fontSize="11"
                          fontFamily="monospace"
                          fontWeight="700"
                        >
                          {proj.index}
                        </text>
                        <text
                          x={px}
                          y={py + 36}
                          textAnchor="middle"
                          fill="currentColor"
                          fontSize="10"
                          fontFamily="monospace"
                          opacity={active ? 1 : 0.7}
                        >
                          {proj.name.split(" ")[0]}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: Index List */}
        {view === "list" && (
          <div className="border-t border-current/20 divide-y divide-current/12">
            {filtered.map((item) => (
              <div
                key={item.slug}
                className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-center font-mono text-xs"
              >
                <div className="md:col-span-1 opacity-50">{item.index}</div>
                <div className="md:col-span-4 font-sans font-bold text-base">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(item)}
                    className="hover:text-[#ff5a1f] transition-colors cursor-pointer text-left"
                  >
                    {item.name}
                  </button>
                </div>
                <div className="md:col-span-2 opacity-65">{item.domain}</div>
                <div className="md:col-span-3 opacity-70 truncate">
                  {item.stack.join(" · ")}
                </div>
                <div className="md:col-span-2 flex items-center md:justify-end gap-3">
                  {item.liveUrl && (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#ff5a1f] hover:underline inline-flex items-center gap-0.5"
                    >
                      Live <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="opacity-70 hover:opacity-100 inline-flex items-center gap-1"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Repo
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Inspection Lightbox */}
      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        <DialogContent className="sm:max-w-2xl bg-[#0b0b0c] text-[#ece9e3] border-[#ece9e3]/25">
          {selectedProject && (
            <div className="space-y-5">
              <DialogHeader>
                <div className="font-mono text-[11px] text-[#ff5a1f] uppercase tracking-wider">
                  {selectedProject.index} · {selectedProject.domain} ·{" "}
                  {selectedProject.year}
                </div>
                <DialogTitle className="mt-1">
                  {selectedProject.name}
                </DialogTitle>
                <DialogDescription>{selectedProject.impact}</DialogDescription>
              </DialogHeader>

              <div className="border border-[#ece9e3]/15 aspect-[16/10] bg-[#0c0c0d]">
                <SchematicVisual kind={selectedProject.visualKind} dark />
              </div>

              <p className="text-sm leading-relaxed text-[#ece9e3]/80">
                {selectedProject.summary}
              </p>

              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-[#ece9e3]/20 px-2.5 py-1 font-mono text-[11px] text-[#ece9e3]/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[#ece9e3]/15">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#ff5a1f] text-[#0b0b0c] px-4 py-2 font-mono text-xs font-semibold hover:opacity-90"
                  >
                    Open Live Site
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#ece9e3]/30 px-4 py-2 font-mono text-xs hover:border-[#ece9e3]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub Source
                </a>
                <Link
                  href={`/lab?project=${selectedProject.slug}`}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#ece9e3]/75 hover:text-[#ece9e3] ml-auto"
                >
                  Open Engineering Lab →
                </Link>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
