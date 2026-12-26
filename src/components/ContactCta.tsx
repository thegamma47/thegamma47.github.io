import Link from "next/link";

export function ContactCta() {
  return (
    <section className="bg-primary py-16 text-on-primary sm:py-20">
      <div className="wrap flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <h2 className="title-2">Hiring, or need something built?</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Tell me about the role or the project. A few lines are enough to start.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="btn bg-on-primary text-primary hover:opacity-90">
            Get in touch
          </Link>
          <Link href="/resume" className="btn btn-line">
            View my resume
          </Link>
        </div>
      </div>
    </section>
  );
}
