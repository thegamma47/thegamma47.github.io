import Link from "next/link";
import { GraduationCap, MapPin } from "lucide-react";
import { FOCUS_AREAS, PROFILE, TECH_STACK } from "@/data/portfolio";

export default function AboutPage() {
  return (
    <div className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-14">
        <header className="space-y-4 border-b border-outline-variant/40 pb-10">
          <p className="text-label-caps text-on-surface-variant">ABOUT</p>
          <h1 className="text-headline-xl text-on-surface">
            AI Engineer &amp; Full-Stack Builder
          </h1>
          <p className="text-body-intro text-on-surface-variant leading-relaxed">
            I&apos;m {PROFILE.name}, a {PROFILE.degree} graduate from{" "}
            {PROFILE.university}. I build production RAG applications,
            dual-LLM evaluation platforms, and secure MERN systems—backed by an
            applied cryptography R&amp;D internship at DRDO Kanpur.
          </p>
          <div className="flex flex-wrap gap-6 pt-2 font-mono text-xs text-on-surface-variant">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-emerald-400" />
              {PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap className="h-3.5 w-3.5 text-emerald-400" />
              {PROFILE.university}
            </span>
          </div>
        </header>

        <section className="space-y-5">
          <p className="text-label-caps text-on-surface-variant">EDUCATION</p>
          <div className="border border-outline-variant/60 bg-surface-container-low p-6 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-display font-semibold text-on-surface">
                {PROFILE.university}
              </h2>
              <span className="font-mono text-xs text-emerald-400">
                B.Tech · AI (2022–2026) · CGPA 8.0
              </span>
            </div>
            <p className="text-sm text-on-surface-variant">
              Bachelor of Technology in Artificial Intelligence at Gautam Buddha
              University, Greater Noida, UP. Certifications include the Deep
              Learning Specialization and Meta Frontend Developer Certificate.
              Prior schooling: Class XII (UP Board, 70%, Jhansi 2021) &amp;
              Class X (CBSE, 75%, Jhansi 2019).
            </p>
          </div>
        </section>

        <section className="space-y-5">
          <p className="text-label-caps text-on-surface-variant">
            ENGINEERING FOCUS
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FOCUS_AREAS.map((area) => (
              <div
                key={area.title}
                className="border border-outline-variant/60 bg-surface-container-low p-5 space-y-2"
              >
                <h3 className="text-base font-semibold text-on-surface">
                  {area.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <p className="text-label-caps text-on-surface-variant">
            TECHNICAL MATRIX
          </p>
          <div className="flex flex-wrap gap-2.5">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="border border-outline-variant/60 bg-surface-container-low px-3.5 py-2 font-mono text-xs text-on-surface"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <div className="pt-4 border-t border-outline-variant/40 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="bg-primary text-on-primary px-5 py-3 text-xs font-semibold tracking-wider uppercase"
          >
            Explore All Projects
          </Link>
          <Link
            href="/contact"
            className="border border-outline-variant px-5 py-3 text-xs font-semibold tracking-wider uppercase text-on-surface hover:bg-surface-container"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
