import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a freelance project with Abhay Rajpoot, or get in touch about a role.",
};

export default function ContactPage() {
  return (
    <div className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <h1 className="title-1">Tell me what you need</h1>
        <p className="lead mt-5">
          A few lines are enough to start. You don&apos;t need a spec, and it&apos;s fine if you
          aren&apos;t sure what&apos;s possible yet.
        </p>
        <dl className="mt-10 space-y-5">
          <div>
            <dt className="text-on-surface-variant">Email</dt>
            <dd>
              <a href={`mailto:${PROFILE.email}`} className="link break-all">
                {PROFILE.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-on-surface-variant">Phone</dt>
            <dd>
              <a href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} className="link">
                {PROFILE.phone}
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-on-surface-variant">Elsewhere</dt>
            <dd className="flex gap-5">
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="link">
                LinkedIn
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="link">
                GitHub
              </a>
            </dd>
          </div>
          <div>
            <dt className="text-on-surface-variant">Based in</dt>
            <dd>{PROFILE.location} (UTC+5:30)</dd>
          </div>
        </dl>
      </div>
      <div className="lg:col-span-7">
        <ContactForm />
      </div>
    </div>
  );
}
