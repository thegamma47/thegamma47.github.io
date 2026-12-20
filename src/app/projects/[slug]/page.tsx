import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectWidget } from "@/components/ProjectShowcaseWidgets";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <div className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-on-surface-variant hover:text-on-surface"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to All Projects
        </Link>

        <header className="space-y-4 border-b border-outline-variant/40 pb-8">
          <p className="text-label-caps text-on-surface-variant">
            {project.eyebrow}
          </p>
          <h1 className="text-headline-xl text-on-surface">{project.name}</h1>
          <p className="text-body-intro text-on-surface-variant">
            {project.longDesc}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-primary text-on-primary px-5 py-2.5 text-xs font-semibold tracking-wider uppercase hover:opacity-90"
              >
                Open Live Site <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border border-outline-variant px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-on-surface hover:bg-surface-container"
            >
              <Github className="h-4 w-4" />
              View on GitHub
            </a>
          </div>
        </header>

        {project.metrics && (
          <div className="grid grid-cols-3 gap-4">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="border border-outline-variant/60 bg-surface-container-low p-4"
              >
                <div className="font-display text-xl sm:text-2xl font-semibold text-on-surface">
                  {m.value}
                </div>
                <div className="font-mono text-xs text-on-surface-variant mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        )}

        {project.featured && (
          <div className="pt-2">
            <ProjectWidget slug={project.slug} />
          </div>
        )}

        <section className="space-y-4">
          <h2 className="text-lg font-display font-semibold text-on-surface">
            Key Highlights
          </h2>
          <ul className="space-y-3 border-l border-outline-variant pl-5 text-sm sm:text-base text-on-surface-variant">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </section>

        {project.architecture && (
          <section className="space-y-4">
            <h2 className="text-lg font-display font-semibold text-on-surface">
              Architecture Notes
            </h2>
            <div className="space-y-3">
              {project.architecture.map((note) => (
                <div
                  key={note}
                  className="border border-outline-variant/50 bg-surface-container-low p-4 text-sm text-on-surface-variant"
                >
                  {note}
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="space-y-3 pt-4 border-t border-outline-variant/40">
          <h2 className="text-label-caps text-on-surface-variant">
            Technologies Used
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-outline-variant/70 bg-surface-container-low px-3 py-1.5 font-mono text-xs text-on-surface"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
