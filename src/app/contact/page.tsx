import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PROFILE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Abhay Rajpoot about a full-time role or a freelance project.",
};

export default function ContactPage() {
  return (
    <div className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-5">
        <h1 className="title-1">Get in touch</h1>
        <p className="lead mt-5">
          Hiring for a role, or have something you need built? A few lines are enough to start.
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
            <dt className="text-on-surface-variant">Profiles</dt>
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
