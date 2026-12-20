import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Download,
  Github,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import {
  FOCUS_AREAS,
  KEY_METRICS,
  PROFILE,
  PROJECTS,
  TECH_STACK,
} from "@/data/portfolio";
import { ProjectWidget } from "@/components/ProjectShowcaseWidgets";

function FocusIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "layers":
      return <Layers className="h-4 w-4 text-on-surface shrink-0 mt-0.5" />;
    case "sparkles":
      return <Sparkles className="h-4 w-4 text-on-surface shrink-0 mt-0.5" />;
    case "cpu":
      return <Cpu className="h-4 w-4 text-on-surface shrink-0 mt-0.5" />;
    default:
      return <Terminal className="h-4 w-4 text-on-surface shrink-0 mt-0.5" />;
  }
}

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const moreProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-[82vh] flex items-center justify-center bg-surface px-4 sm:px-6 lg:px-8 py-20">
        <div className="mx-auto max-w-3xl text-center space-y-6 animate-reveal">
          <p className="text-label-caps text-on-surface-variant">
            {PROFILE.roleEyebrow}
          </p>
          <h1 className="text-display-lg text-on-surface">
            {PROFILE.headline}
          </h1>
          <p className="text-body-intro text-on-surface-variant max-w-2xl mx-auto">
            {PROFILE.intro}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center justify-center bg-primary text-on-primary px-6 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase hover:opacity-90 transition-opacity"
            >
              VIEW PROJECTS
            </Link>
            <Link
              href="/resume"
              className="inline-flex items-center justify-center gap-2 border border-outline-variant px-6 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase text-on-surface hover:bg-surface-container transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              VIEW RESUME
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-on-surface-variant hover:text-on-surface transition-colors"
            >
              GitHub
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Key Metrics Strip */}
      <section className="bg-surface-container-low border-y border-outline-variant/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1.5">
                <div className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-on-surface">
                  {metric.value}
                </div>
                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 pt-6 border-t border-outline-variant/40 text-center font-mono text-xs text-on-surface-variant">
            Currently building with Python · FastAPI · React · LangChain · ChromaDB · MongoDB
          </p>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-outline-variant/40">
            <div className="space-y-2">
              <p className="text-label-caps text-on-surface-variant">
                SELECTED WORK
              </p>
              <h2 className="text-headline-xl text-on-surface">
                Featured Projects
              </h2>
              <p className="text-sm sm:text-base text-on-surface-variant max-w-xl">
                Interactive previews of flagship systems and production tools from my GitHub repositories.
              </p>
            </div>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold tracking-[0.08em] uppercase text-on-surface hover:opacity-80"
            >
              ALL {PROJECTS.length} PROJECTS
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="divide-y divide-outline-variant/40">
            {featuredProjects.map((project, index) => {
              const widgetFirst = index % 2 === 0;
              return (
                <article
                  key={project.slug}
                  className="py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
                >
                  <div
                    className={`lg:col-span-6 ${
                      widgetFirst ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    {<ProjectWidget slug={project.slug} />}
                  </div>

                  <div
                    className={`lg:col-span-6 space-y-5 ${
                      widgetFirst ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <p className="text-label-caps text-on-surface-variant">
                      {project.eyebrow}
                    </p>
                    <h3 className="text-headline-lg text-on-surface">
                      {project.name}
                    </h3>
                    <p className="text-base text-on-surface-variant leading-relaxed">
                      {project.shortDesc}
                    </p>

                    <ul className="space-y-2.5 border-l border-outline-variant pl-4 text-sm text-on-surface-variant">
                      {project.highlights.map((item) => (
                        <li key={item} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-outline-variant/60 bg-surface-container-low px-2.5 py-1 font-mono text-[11px] text-on-surface-variant"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-3">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center justify-center border border-outline-variant px-5 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase text-on-surface hover:bg-surface-container transition-colors"
                      >
                        VIEW DETAILS
                      </Link>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 bg-primary text-on-primary px-4 py-2.5 text-xs font-semibold tracking-[0.08em] uppercase hover:opacity-90 transition-opacity"
                        >
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.name} GitHub repository`}
                        className="inline-flex h-9 w-9 items-center justify-center border border-outline-variant text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Complete GitHub Catalog Strip */}
          <div className="mt-8 pt-12 border-t border-outline-variant/40">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-label-caps text-on-surface-variant">
                  MORE FROM GITHUB
                </p>
                <h3 className="text-xl font-medium text-on-surface mt-1">
                  Additional Repositories &amp; Tools ({moreProjects.length})
                </h3>
              </div>
              <Link
                href="/open-source"
                className="font-mono text-xs text-on-surface-variant hover:text-on-surface"
              >
                Open Source Index →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {moreProjects.map((repo) => (
                <div
                  key={repo.slug}
                  className="border border-outline-variant/50 bg-surface-container-low p-5 flex flex-col justify-between gap-4 hover:border-outline-variant transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                        {repo.language}
                      </span>
                      {repo.stars ? (
                        <span className="font-mono text-[10px] text-amber-300">
                          ★ {repo.stars}
                        </span>
                      ) : null}
                    </div>
                    <h4 className="font-display text-base font-semibold text-on-surface">
                      {repo.name}
                    </h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3">
                      {repo.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-outline-variant/30 text-xs">
                    <a
                      href={repo.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-on-surface-variant hover:text-on-surface"
                    >
                      <Github className="h-3.5 w-3.5" />
                      Source
                    </a>
                    {repo.liveUrl ? (
                      <a
                        href={repo.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-emerald-400 hover:underline"
                      >
                        Live <ArrowUpRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <Link
                        href={`/projects/${repo.slug}`}
                        className="font-mono text-on-surface-variant hover:text-on-surface"
                      >
                        Details →
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Stack & Focus Areas */}
      <section className="bg-surface-container-low border-y border-outline-variant/40 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-label-caps text-on-surface-variant">
              TECHNICAL STACK
            </p>
            <h2 className="text-headline-lg text-on-surface">
              Languages, Frameworks &amp; Tools
            </h2>
            <div className="flex flex-wrap gap-2.5 pt-2">
              {TECH_STACK.map((item) => (
                <span
                  key={item}
                  className="border border-outline-variant/70 bg-surface px-3.5 py-2 font-mono text-xs text-on-surface"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5">
            <p className="text-label-caps text-on-surface-variant">
              FOCUS AREAS
            </p>
            <h2 className="text-headline-lg text-on-surface">
              What I Work On
            </h2>
            <div className="space-y-4 pt-2">
              {FOCUS_AREAS.map((area) => (
                <div
                  key={area.title}
                  className="flex items-start gap-3.5 border border-outline-variant/50 bg-surface p-4"
                >
                  <FocusIcon icon={area.icon} />
                  <div>
                    <h3 className="text-sm font-semibold text-on-surface">
                      {area.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-surface py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-headline-xl text-on-surface">
            Looking for an AI or Full-Stack Engineer?
          </h2>
          <p className="text-base text-on-surface-variant max-w-xl mx-auto">
            Python · FastAPI · React · Node.js · RAG · LLM Evaluation. Seeking
            entry-level AI Engineer and full-stack software engineering roles.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center justify-center bg-primary text-on-primary px-6 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase hover:opacity-90 transition-opacity"
            >
              EMAIL ME
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center justify-center border border-outline-variant px-6 py-3.5 text-xs font-semibold tracking-[0.1em] uppercase text-on-surface hover:bg-surface-container transition-colors"
            >
              VIEW RESUME
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
