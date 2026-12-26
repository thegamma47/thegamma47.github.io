import type { Metadata } from "next";
import { PrintButton } from "@/components/PrintButton";
import { EXPERIENCE_TIMELINE, PROFILE, PROJECTS, TECH_GROUPS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume",
  description: PROFILE.intro,
};

const HEADING = "title-3 border-b border-outline-variant pb-2";

export default function ResumePage() {
  const jobs = EXPERIENCE_TIMELINE.filter((e) => e.role.includes("Intern"));

  return (
    <div className="wrap max-w-4xl py-14 sm:py-20 print:py-0">
      <div className="no-print mb-12 flex flex-wrap items-center justify-between gap-4">
        <p className="text-on-surface-variant">{PROFILE.availability}.</p>
        <PrintButton />
      </div>

      <article className="space-y-10 print:space-y-6 print:text-sm">
        <header>
          <h1 className="title-2">{PROFILE.name}</h1>
          <p className="mt-1 text-lg">{PROFILE.role}</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-on-surface-variant">
            <li>{PROFILE.email}</li>
            <li>{PROFILE.phone}</li>
            <li>abhayrajpoot47.vercel.app</li>
            <li>github.com/{PROFILE.handle}</li>
            <li>linkedin.com/in/abhayrajpoot7380</li>
            <li>{PROFILE.location}</li>
          </ul>
          <p className="mt-5 leading-relaxed">{PROFILE.intro}</p>
        </header>

        <section>
          <h2 className={HEADING}>Skills</h2>
          <dl className="mt-4 space-y-1">
            {TECH_GROUPS.map((g) => (
              <div key={g.name} className="flex flex-wrap gap-x-2">
                <dt className="font-semibold">{g.name}:</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h2 className={HEADING}>Experience</h2>
          <div className="mt-4 space-y-6">
            {jobs.map((job) => (
              <div key={job.role} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">
                    {job.role}, {job.organization}
                  </h3>
                  <p className="text-on-surface-variant">{job.period}</p>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className={HEADING}>Projects</h2>
          <div className="mt-4 space-y-5">
            {PROJECTS.filter((p) => p.onResume && p.githubUrl).map((p) => (
              <div key={p.slug} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-semibold">{p.name}</h3>
                  <p className="text-on-surface-variant">
                    {(p.liveUrl ?? p.githubUrl ?? "").replace("https://", "")}
                  </p>
                </div>
                <p className="mt-1">{p.shortDesc}</p>
                <p className="mt-1 text-on-surface-variant">{p.stack.join(", ")}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="break-inside-avoid">
          <h2 className={HEADING}>Education and certifications</h2>
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-4">
            <h3 className="font-semibold">B.Tech in Artificial Intelligence, CGPA 8.0</h3>
            <p className="text-on-surface-variant">2022 – 2026</p>
          </div>
          <p>{PROFILE.university}</p>
          <p className="mt-3">
            Class XII, UP Board, 70% (Govt Inter College, Jhansi, 2021). Class X, CBSE, 75% (Blue
            Bells Public School, Jhansi, 2019).
          </p>
          <p className="mt-3">Deep Learning Specialization. Meta Frontend Developer Certificate.</p>
        </section>
      </article>
    </div>
  );
}
