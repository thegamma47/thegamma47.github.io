import Link from "next/link";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";

export default function ExperiencePage() {
  return (
    <div className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="space-y-4 border-b border-outline-variant/40 pb-10">
          <p className="text-label-caps text-on-surface-variant">EXPERIENCE</p>
          <h1 className="text-headline-xl text-on-surface">
            Engineering Timeline
          </h1>
          <p className="text-base text-on-surface-variant max-w-2xl">
            Production systems, open-source initiatives, and student developer
            platforms built across full-stack web engineering and AI/ML.
          </p>
        </header>

        <div className="space-y-8">
          {EXPERIENCE_TIMELINE.map((item) => (
            <article
              key={item.role}
              className="border border-outline-variant/60 bg-surface-container-low p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-emerald-400">
                  {item.period}
                </span>
                <span className="font-mono text-xs text-on-surface-variant">
                  {item.location}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-display font-semibold text-on-surface">
                  {item.role}
                </h2>
                <p className="text-sm font-medium text-on-surface-variant mt-0.5">
                  {item.organization}
                </p>
              </div>

              <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
                {item.description}
              </p>

              <ul className="space-y-2 border-l border-outline-variant pl-4 text-sm text-on-surface-variant">
                {item.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="pt-4">
          <Link
            href="/resume"
            className="inline-flex items-center justify-center bg-primary text-on-primary px-5 py-3 text-xs font-semibold tracking-wider uppercase"
          >
            View Full Resume
          </Link>
        </div>
      </div>
    </div>
  );
}
