"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Printer } from "lucide-react";
import {
  ARCHIVE_PROJECTS,
  CERTIFICATIONS,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PROFILE,
  SKILLS_GROUPS,
} from "@/data/exhibition";

export default function ResumePage() {
  return (
    <div className="min-h-screen graph-paper-light text-[#141414]">
      <header className="sticky top-0 z-30 border-b border-[#141414]/15 bg-[#f3f3f0]/90 backdrop-blur-md print:hidden">
        <div className="mx-auto max-w-4xl px-4 sm:px-8 h-14 flex items-center justify-between font-mono text-[12px]">
          <Link href="/" className="font-semibold hover:opacity-70">
            ← Exhibition (3D)
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/gallery" className="hover:opacity-70">
              Gallery
            </Link>
            <Link href="/lab" className="hover:opacity-70">
              Lab
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] text-[#f3f3f0] px-4 py-1.5 cursor-pointer hover:opacity-85"
            >
              <Printer className="h-3.5 w-3.5" />
              Print PDF
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 sm:px-8 py-12 sm:py-16 space-y-10">
        <header className="border-b border-[#141414]/20 pb-8 space-y-3">
          <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#ff5a1f]">
            CURRICULUM VITAE · {PROFILE.location}
          </div>
          <h1 className="display-condensed text-[clamp(42px,6vw,76px)] uppercase">
            {PROFILE.name}
          </h1>
          <p className="lead-copy text-lg text-[#141414]/80 max-w-2xl">
            {PROFILE.subline}
          </p>
          <div className="flex flex-wrap gap-5 pt-2 font-mono text-xs text-[#141414]/75">
            <span>{PROFILE.phone}</span>
            <a href={`mailto:${PROFILE.email}`} className="underline">
              {PROFILE.email}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              github.com/{PROFILE.handle}
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              linkedin.com/in/abhayrajpoot7380
            </a>
          </div>
        </header>

        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#141414]/55">
            Experience
          </h2>
          <div className="space-y-4">
            {EXPERIENCE_DATA.map((exp) => (
              <div
                key={exp.org}
                className="border border-[#141414]/15 bg-white/75 p-5 space-y-2.5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="font-bold text-base">{exp.role}</span>
                    <span className="text-sm text-[#141414]/70">
                      {" "}
                      · {exp.org}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-[#ff5a1f]">
                    {exp.period}
                  </span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-sm text-[#141414]/80">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#141414]/55">
            Deployed &amp; Open-Source Projects
          </h2>
          <div className="divide-y divide-[#141414]/15 border-y border-[#141414]/15">
            {ARCHIVE_PROJECTS.slice(0, 4).map((p) => (
              <div key={p.slug} className="py-4 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-bold text-base">
                    <span className="font-mono text-xs text-[#ff5a1f] mr-2">
                      {p.index}
                    </span>
                    {p.name}
                  </div>
                  <div className="font-mono text-[11px] text-[#141414]/60">
                    {p.stack.join(" · ")}
                  </div>
                </div>
                <p className="text-sm text-[#141414]/75">{p.summary}</p>
                <div className="flex gap-4 font-mono text-[11px] pt-0.5 print:hidden">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 text-[#ff5a1f] hover:underline"
                    >
                      Live <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="opacity-65 hover:opacity-100"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#141414]/55">
            Technical Skills
          </h2>
          <div className="border border-[#141414]/15 bg-white/75 p-5 space-y-2 text-sm">
            {SKILLS_GROUPS.map((g) => (
              <div key={g.label}>
                <strong className="font-mono text-xs uppercase tracking-wider mr-2">
                  {g.label}:
                </strong>
                <span className="text-[#141414]/80">{g.items}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#141414]/55">
            Education &amp; Certifications
          </h2>
          <div className="space-y-2.5">
            {EDUCATION_DATA.map((ed) => (
              <div
                key={ed.school}
                className="border border-[#141414]/15 bg-white/75 p-4 flex flex-wrap justify-between gap-2"
              >
                <div>
                  <div className="font-bold text-sm">{ed.school}</div>
                  <div className="text-xs text-[#141414]/75">
                    {ed.credential}
                  </div>
                </div>
                <div className="font-mono text-xs text-[#ff5a1f]">
                  {ed.period}
                </div>
              </div>
            ))}
          </div>
          <div className="font-mono text-xs text-[#141414]/75 pt-1">
            Certifications: {CERTIFICATIONS.join(" · ")}
          </div>
        </section>
      </main>
    </div>
  );
}
