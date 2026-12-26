import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/ContactCta";
import { ProjectLinks } from "@/components/ProjectLinks";
import { Reveal } from "@/components/Reveal";
import {
  EXPERIENCE_TIMELINE,
  PROCESS,
  PROFILE,
  PROJECTS,
  SERVICES,
  type ProjectItem,
} from "@/data/portfolio";

/** Each spotlight project sits on its own product's colours. */
const STAGES: Record<string, string> = {
  "hide-in-hue": "bg-[#f2ede3] text-[#1d1a15] [--quiet:#5a5247] [--rule:#d3c9b7]",
  "code-sentinel": "bg-[#080909] text-[#f5f5f5] [--quiet:#b0b0b8] [--rule:#333535]",
};

function Spotlight({ project, flip }: { project: ProjectItem; flip: boolean }) {
  const [main, second] = project.images ?? [];
  return (
    <article className={STAGES[project.slug]}>
      <div className="wrap grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-12 lg:gap-14">
        <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          {main && (
            <Image
              src={main.src}
              alt={main.alt}
              width={main.width}
              height={main.height}
              className="w-full rounded-sm border border-[var(--rule)]"
            />
          )}
          {second && (
            <Image
              src={second.src}
              alt={second.alt}
              width={second.width}
              height={second.height}
              className={`relative -mt-[12%] hidden w-[58%] rounded-sm border border-[var(--rule)] shadow-2xl sm:block ${
                flip ? "-ml-6" : "-mr-6 ml-auto"
              }`}
            />
          )}
        </div>

        <div className="lg:col-span-5">
          <h3 className="title-2">{project.name}</h3>
          <p className="mt-3 font-display text-2xl leading-snug font-medium">{project.tagline}</p>
          <p className="mt-5 text-lg leading-relaxed text-[var(--quiet)]">{project.shortDesc}</p>
          <ul className="mt-6 divide-y divide-[var(--rule)] border-y border-[var(--rule)]">
            {project.highlights.map((h) => (
              <li key={h} className="py-3 leading-relaxed">
                {h}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-[var(--quiet)]">Built with {project.stack.join(", ")}.</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="btn bg-current focus-visible:outline-current"
            >
              <span className={project.slug === "code-sentinel" ? "text-[#080909]" : "text-[#f2ede3]"}>
                Try {project.name}
              </span>
            </a>
            <Link href={`/projects/${project.slug}`} className="link focus-visible:outline-current">
              How I built it
            </Link>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="link focus-visible:outline-current"
            >
              Code<span className="sr-only"> for {project.name}</span>
            </a>
          </div>
          {project.liveNote && (
            <p className="mt-4 text-sm text-[var(--quiet)]">{project.liveNote}</p>
          )}
        </div>
      </div>
    </article>
  );
}

export default function HomePage() {
  const spotlight = PROJECTS.filter((p) => p.tier === "spotlight");
  const selected = PROJECTS.filter((p) => p.tier === "selected");
  const jobs = EXPERIENCE_TIMELINE.filter((e) => e.role.includes("Intern"));

  return (
    <>
      <section className="wrap grid items-center gap-12 pt-18 pb-12 sm:py-20 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <h1 className="title-1">I build web apps and AI tools, from idea to live site.</h1>
          <p className="lead mt-6 max-w-xl">
            I&apos;m {PROFILE.name}, a full-stack and AI developer in India. I design the
            interface, write the backend, and put it online.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#work" className="btn btn-main">
              See my work
            </Link>
            <Link href="/resume" className="btn btn-line">
              View my resume
            </Link>
          </div>
          <p className="mt-6 text-on-surface-variant">{PROFILE.availability}.</p>
        </div>
        <div className="lg:col-span-6">
          <Reveal />
        </div>
      </section>

      <section id="work" aria-labelledby="work-title">
        <div className="wrap pt-10 pb-10 sm:pt-14">
          <h2 id="work-title" className="title-2 max-w-3xl">
            Two products I designed, built and put online
          </h2>
        </div>
        {spotlight.map((p, i) => (
          <Spotlight key={p.slug} project={p} flip={i % 2 === 1} />
        ))}
      </section>

      <section className="wrap grid gap-12 py-20 sm:py-24 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="title-2">Hiring for your team?</h2>
          <p className="mt-4 text-lg leading-relaxed text-on-surface-variant">
            I&apos;m looking for a full-stack or AI engineering role. I have a B.Tech in Artificial
            Intelligence, two internships, and products you can open and test today.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <Link href="/resume" className="link">
              View my resume
            </Link>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="link">
              LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="link">
              GitHub
            </a>
          </div>
        </div>
        <div>
          <h2 className="title-2">Need something built?</h2>
          <p className="mt-4 text-lg leading-relaxed text-on-surface-variant">
            I take on freelance projects: new web apps, AI features, and fixes to code you already
            have. You talk directly to the person writing it.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <Link href="#services" className="link">
              See what I do
            </Link>
            <Link href="/contact" className="link">
              Tell me about your project
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-outline-variant py-20 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="title-2">Where I&apos;ve worked</h2>
            <Link href="/resume" className="link mt-5 inline-block">
              View my resume
            </Link>
          </div>
          <ul className="space-y-10 lg:col-span-8">
            {jobs.map((job) => (
              <li key={job.organization}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="title-3">{job.organization}</h3>
                  <p className="text-on-surface-variant">{job.period}</p>
                </div>
                <p className="mt-1">{job.role}</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-on-surface-variant">
                  {job.highlights[0]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-outline-variant py-20 sm:py-24">
        <div className="wrap">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="title-2">More projects</h2>
          <Link href="/projects" className="link">
            See all projects
          </Link>
        </div>
        <ul className="mt-10 grid gap-x-12 gap-y-12 md:grid-cols-3">
          {selected.map((p) => (
            <li key={p.slug}>
              {p.images && (
                <Image
                  src={p.images[0].src}
                  alt={p.images[0].alt}
                  width={p.images[0].width}
                  height={p.images[0].height}
                  className="mb-5 aspect-[8/5] w-full rounded-sm border border-outline-variant object-cover object-top"
                />
              )}
              <h3 className="title-3">{p.name}</h3>
              <p className="mt-1 text-lg">{p.tagline}</p>
              <p className="mt-3 leading-relaxed text-on-surface-variant">{p.shortDesc}</p>
              <div className="mt-4">
                <ProjectLinks project={p} />
              </div>
            </li>
          ))}
        </ul>
        </div>
      </section>

      <section id="services" className="wrap pt-4 pb-20 sm:pb-28">
        <h2 className="title-2">Freelance services</h2>
        <div className="mt-10 border-t border-outline-variant">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="grid gap-x-10 gap-y-3 border-b border-outline-variant py-7 md:grid-cols-12"
            >
              <h3 className="title-3 md:col-span-4">{s.title}</h3>
              <p className="leading-relaxed text-on-surface-variant md:col-span-5">{s.description}</p>
              <p className="md:col-span-3 md:text-right">
                <span className="text-on-surface-variant">Example: </span>
                <Link href={`/projects/${s.proof.slug}`} className="link">
                  {s.proof.label}
                </Link>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-surface-container-low py-20 sm:py-24">
        <div className="wrap">
          <h2 className="title-2">How we&apos;d work together</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((step, i) => (
              <li key={step.title}>
                <span className="font-display text-4xl font-semibold text-primary" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="title-3 mt-3">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-on-surface-variant">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
