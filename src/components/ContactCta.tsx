import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

export function ContactCta() {
  return (
    <section className="bg-primary py-16 text-on-primary sm:py-20">
      <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <h2 className="title-2">Have something you need built?</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Tell me what it should do and when you need it. If you&apos;re hiring for a full-time
            role, I&apos;d like to hear about that too.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn bg-on-primary text-primary hover:opacity-90">
            Start a project
          </Link>
          <a href={`mailto:${PROFILE.email}`} className="btn btn-line">
            Email me
          </a>
        </div>
      </div>
    </section>
  );
}
