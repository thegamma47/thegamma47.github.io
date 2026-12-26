import type { Metadata } from "next";
import { ContactCta } from "@/components/ContactCta";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Experience",
  description: "Abhay Rajpoot's internships at DRDO Kanpur and Fameweb, and education.",
};

export default function ExperiencePage() {
  return (
    <>
      <div className="wrap py-14 sm:py-20">
        <h1 className="title-1">Experience</h1>
        <div className="mt-12 border-t border-outline-variant">
          {EXPERIENCE_TIMELINE.map((item) => (
            <article
              key={item.role}
              className="grid gap-x-10 gap-y-4 border-b border-outline-variant py-10 md:grid-cols-12"
            >
              <div className="text-on-surface-variant md:col-span-3">
                <p>{item.period}</p>
                <p>{item.location}</p>
              </div>
              <div className="max-w-2xl md:col-span-9">
                <h2 className="title-3">{item.role}</h2>
                <p className="mt-1 text-lg">{item.organization}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-on-surface-variant">
                  {item.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ContactCta />
    </>
  );
}
