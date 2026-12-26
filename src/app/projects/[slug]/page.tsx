import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactCta } from "@/components/ContactCta";
import { PROJECTS } from "@/data/portfolio";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  return { title: project.name, description: `${project.tagline} ${project.shortDesc}`.trim() };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();
  const [cover, ...shots] = project.images ?? [];

  return (
    <>
      <article className="wrap py-10 sm:py-14">
        <Link href="/projects" className="link">
          All work
        </Link>

        <header className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h1 className="title-1">{project.name}</h1>
            <p className="mt-4 font-display text-2xl leading-snug font-medium">{project.tagline}</p>
            {project.shortDesc && <p className="lead mt-5 max-w-2xl">{project.shortDesc}</p>}
          </div>
          <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end lg:justify-end">
            <div className="flex flex-wrap gap-3">
              {project.liveUrl && (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn btn-main">
                  Open live site
                </a>
              )}
              {project.githubUrl && (
                <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn btn-line">
                  View code
                </a>
              )}
            </div>
            {project.liveNote && (
              <p className="max-w-72 text-sm text-on-surface-variant lg:text-right">
                {project.liveNote}
              </p>
            )}
          </div>
        </header>

        {cover && (
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            priority
            className="mt-12 w-full rounded-sm border border-outline-variant"
          />
        )}

        {project.facts && (
          <dl className="mt-12 grid gap-8 sm:grid-cols-3">
            {project.facts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 max-w-64 text-on-surface-variant">{f.label}</dt>
                <dd className="font-display text-3xl font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-16 max-w-3xl space-y-14">
          {project.problem && (
            <section>
              <h2 className="title-2">The problem</h2>
              <p className="mt-4 text-lg leading-relaxed">{project.problem}</p>
            </section>
          )}

          {project.highlights.length > 0 && (
            <section>
              <h2 className="title-2">What it does</h2>
              <ul className="mt-5 divide-y divide-outline-variant border-y border-outline-variant text-lg">
                {project.highlights.map((h) => (
                  <li key={h} className="py-4 leading-relaxed">
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {shots.length > 0 && (
          <div className={`mt-14 grid gap-6 ${shots.length > 1 ? "md:grid-cols-2" : ""}`}>
            {shots.map((s) => (
              <Image
                key={s.src}
                src={s.src}
                alt={s.alt}
                width={s.width}
                height={s.height}
                className="w-full rounded-sm border border-outline-variant"
              />
            ))}
          </div>
        )}

        {project.decisions && (
          <section className="mt-16">
            <h2 className="title-2">Decisions that mattered</h2>
            <div className="mt-8 grid gap-x-14 gap-y-10 md:grid-cols-2">
              {project.decisions.map((d) => (
                <div key={d.title}>
                  <h3 className="title-3">{d.title}</h3>
                  <p className="mt-2 leading-relaxed text-on-surface-variant">{d.body}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        <p className="mt-14 text-on-surface-variant">Built with {project.stack.join(", ")}.</p>
      </article>
      <ContactCta />
    </>
  );
}
