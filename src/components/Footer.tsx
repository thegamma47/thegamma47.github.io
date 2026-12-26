import Link from "next/link";
import { PROFILE } from "@/data/portfolio";

const PAGES = [
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/writing", label: "Writing" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="site border-t border-outline-variant py-10">
      <div className="wrap flex flex-col justify-between gap-6 text-on-surface-variant md:flex-row md:items-end">
        <div>
          <p className="font-display text-lg font-semibold text-on-surface">{PROFILE.name}</p>
          <p className="mt-1">{PROFILE.availability}.</p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {PAGES.map((p) => (
            <li key={p.href}>
              <Link href={p.href} className="hover:text-on-surface hover:underline">
                {p.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hover:text-on-surface hover:underline">
              GitHub
            </a>
          </li>
          <li>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hover:text-on-surface hover:underline">
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
