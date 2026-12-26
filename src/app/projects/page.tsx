import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactCta } from "@/components/ContactCta";
import { ProjectLinks } from "@/components/ProjectLinks";
import { PROJECTS } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Projects by Abhay Rajpoot: Hide In Hue, CodeSentinel, EvalLab, BeforeYouBuy, ReviewShield AI, Mentora and more.",
};

export default function ProjectsPage() {
  const spotlight = PROJECTS.filter((p) => p.tier === "spotlight");
  const rest = PROJECTS.filter((p) => p.tier !== "spotlight");

  return (
    <>
      <div className="wrap py-14 sm:py-20">
        <h1 className="title-1">Work</h1>
        <p className="lead mt-5 max-w-2xl">
          Products, internship work and experiments. Most are open source, so you can read the code
          before you hire me.
        </p>

        <ul className="mt-14 grid gap-10 lg:grid-cols-2">
          {spotlight.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden="true">
                {p.images && (
                  <Image
                    src={p.images[0].src}
                    alt=""
                    width={p.images[0].width}
                    height={p.images[0].height}
                    className="w-full rounded-sm border border-outline-variant"
                  />
                )}
              </Link>
              <h2 className="title-2 mt-6">{p.name}</h2>
              <p className="mt-2 text-lg">{p.tagline}</p>
              <p className="mt-3 leading-relaxed text-on-surface-variant">{p.shortDesc}</p>
              <div className="mt-4">
                <ProjectLinks project={p} />
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-20 border-t border-outline-variant">
          {rest.map((p) => (
            <li
              key={p.slug}
              className="grid gap-x-10 gap-y-3 border-b border-outline-variant py-8 md:grid-cols-12"
            >
              <h2 className="title-3 md:col-span-3">{p.name}</h2>
              <div className="md:col-span-6">
                <p className="text-lg">{p.tagline}</p>
                {p.shortDesc && (
                  <p className="mt-2 leading-relaxed text-on-surface-variant">{p.shortDesc}</p>
                )}
                <p className="mt-3 text-sm text-on-surface-variant">{p.stack.join(", ")}</p>
              </div>
              <div className="md:col-span-3 md:justify-self-end">
                <ProjectLinks project={p} />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <ContactCta />
    </>
  );
}
