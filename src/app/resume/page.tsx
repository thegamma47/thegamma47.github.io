"use client";

import React from "react";
import { Printer } from "lucide-react";
import {
  EXPERIENCE_TIMELINE,
  PROFILE,
  PROJECTS,
  TECH_STACK,
} from "@/data/portfolio";

export default function ResumePage() {
  const topProjects = PROJECTS.filter((p) => p.featured);

  return (
    <div className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="no-print flex flex-wrap items-center justify-between gap-4 border-b border-outline-variant/40 pb-6">
          <div>
            <p className="text-label-caps text-on-surface-variant">
              CURRICULUM VITAE
            </p>
            <h1 className="text-headline-lg text-on-surface mt-1">Resume</h1>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-primary text-on-primary px-5 py-2.5 text-xs font-semibold tracking-wider uppercase cursor-pointer hover:opacity-90"
          >
            <Printer className="h-3.5 w-3.5" />
            Print / Save PDF
          </button>
        </div>

        <article className="border border-outline-variant/60 bg-surface-container-low p-6 sm:p-10 space-y-8">
          <header className="border-b border-outline-variant/50 pb-6 space-y-2">
            <h2 className="font-display text-3xl font-semibold text-on-surface">
              {PROFILE.name}
            </h2>
            <p className="text-sm font-medium text-on-surface-variant">
              {PROFILE.degree} · {PROFILE.university}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-on-surface-variant pt-1">
              <span>{PROFILE.phone}</span>
              <span>{PROFILE.email}</span>
              <span>github.com/thegamma47</span>
              <span>linkedin.com/in/abhayrajpoot7380</span>
              <span>{PROFILE.location}</span>
            </div>
          </header>

          <section className="space-y-3">
            <h3 className="text-label-caps text-on-surface-variant">
              Summary
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {PROFILE.intro}
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-label-caps text-on-surface-variant">
              Technical Skills
            </h3>
            <p className="font-mono text-xs leading-relaxed text-on-surface">
              {TECH_STACK.join(" · ")}
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="text-label-caps text-on-surface-variant">
              Featured Engineering Projects
            </h3>
            <div className="space-y-4">
              {topProjects.map((project) => (
                <div key={project.slug} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-on-surface">
                      {project.name}
                    </h4>
                    <span className="font-mono text-[11px] text-on-surface-variant">
                      {project.stack.slice(0, 4).join(", ")}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h3 className="text-label-caps text-on-surface-variant">
              Experience &amp; Initiatives
            </h3>
            <div className="space-y-4">
              {EXPERIENCE_TIMELINE.map((exp) => (
                <div key={exp.role} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-on-surface">
                      {exp.role} — {exp.organization}
                    </h4>
                    <span className="font-mono text-xs text-on-surface-variant">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="list-disc list-inside text-xs sm:text-sm text-on-surface-variant space-y-1">
                    {exp.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-2 border-t border-outline-variant/50 pt-5">
            <h3 className="text-label-caps text-on-surface-variant">
              Education &amp; Certifications
            </h3>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-sm font-semibold text-on-surface">
                {PROFILE.university}
              </div>
              <div className="font-mono text-xs text-on-surface-variant">
                {PROFILE.degree}
              </div>
            </div>
            <p className="text-xs text-on-surface-variant">
              Class XII (UP Board, 70% · Govt Inter College, Jhansi, 2021) · Class X (CBSE, 75% · Blue Bells Public School, Jhansi, 2019)
            </p>
            <p className="font-mono text-xs text-on-surface">
              Certifications: Deep Learning Specialization · Meta Frontend Developer Certificate
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
