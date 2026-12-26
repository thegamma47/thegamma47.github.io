import type { Metadata } from "next";
import Link from "next/link";
import { ContactCta } from "@/components/ContactCta";
import { PROFILE, TECH_GROUPS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: `${PROFILE.name} is a full-stack and AI developer in ${PROFILE.location}, with a B.Tech in Artificial Intelligence.`,
};

export default function AboutPage() {
  return (
    <>
      <div className="wrap py-14 sm:py-20">
        <h1 className="title-1 max-w-4xl">I like taking a hard idea and making it simple to use.</h1>
        <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed">
          <p>
            I&apos;m {PROFILE.name}, a full-stack and AI developer based in {PROFILE.location}. I
            finished a B.Tech in Artificial Intelligence at Gautam Buddha University in 2026.
          </p>
          <p>
            At DRDO&apos;s research lab in Kanpur I turned cryptography papers into a messaging
            platform that more than 30 government test users tried. That work later grew into{" "}
            <Link href="/projects/hide-in-hue" className="link">Hide In Hue</Link>. At Fameweb I
            built the APIs and frontend of a music streaming app.
          </p>
          <p>
            Since then I&apos;ve been building products of my own, like{" "}
            <Link href="/projects/code-sentinel" className="link">CodeSentinel</Link>, and taking
            each one all the way to a live site.
          </p>
        </div>

        <h2 className="title-2 mt-20">What I work with</h2>
        <dl className="mt-8 border-t border-outline-variant">
          {TECH_GROUPS.map((g) => (
            <div key={g.name} className="grid gap-2 border-b border-outline-variant py-5 sm:grid-cols-12">
              <dt className="title-3 sm:col-span-3">{g.name}</dt>
              <dd className="text-lg text-on-surface-variant sm:col-span-9">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>

        <h2 className="title-2 mt-20">Education</h2>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed">
          B.Tech in Artificial Intelligence, {PROFILE.university}, 2022 to 2026, CGPA 8.0. I also
          hold the Deep Learning Specialization and the Meta Frontend Developer Certificate.
        </p>
        <div className="mt-8 flex flex-wrap gap-6">
          <Link href="/experience" className="link">
            See my experience
          </Link>
          <Link href="/resume" className="link">
            View my resume
          </Link>
        </div>
      </div>
      <ContactCta />
    </>
  );
}
