import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="bg-surface border-t border-outline-variant/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-4">
            <div className="font-display text-sm font-bold tracking-[0.06em] uppercase text-on-surface">
              {PROFILE.brandUpper}
            </div>
            <p className="text-sm leading-relaxed text-on-surface-variant max-w-sm">
              B.Tech AI graduate (2026) building RAG systems, LLM evaluation
              playgrounds, and full-stack MERN/FastAPI applications.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="font-mono text-xs text-on-surface-variant">
                {PROFILE.availability}
              </span>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-label-caps text-on-surface-variant">Explore</h3>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>
                <Link href="/projects" className="hover:text-on-surface transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-on-surface transition-colors">
                  About &amp; Focus
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-on-surface transition-colors">
                  Experience
                </Link>
              </li>
              <li>
                <Link href="/open-source" className="hover:text-on-surface transition-colors">
                  Open Source
                </Link>
              </li>
              <li>
                <Link href="/writing" className="hover:text-on-surface transition-colors">
                  Writing
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-label-caps text-on-surface-variant">Connect</h3>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-on-surface transition-colors"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-on-surface transition-colors"
                >
                  LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-on-surface transition-colors">
                  Contact Form
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-xs hover:text-on-surface transition-colors break-all"
                >
                  {PROFILE.email}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-label-caps text-on-surface-variant">Resume</h3>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li>
                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1 hover:text-on-surface transition-colors"
                >
                  View &amp; Print PDF <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-outline-variant/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-on-surface-variant">
          <p>© {new Date().getFullYear()} {PROFILE.name} — AI &amp; Full-Stack Engineer</p>
          <p className="font-mono">
            Python • FastAPI • React • Next.js • RAG
          </p>
        </div>
      </div>
    </footer>
  );
}
