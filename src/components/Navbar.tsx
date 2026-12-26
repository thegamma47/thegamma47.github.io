"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { HangingPixel } from "./HangingPixel";
import { useTheme } from "./ThemeProvider";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/projects", label: "Work" },
  { href: "/#services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/writing", label: "Writing" },
  { href: "/resume", label: "Resume" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [open, setOpen] = useState(false);
  const isLight = !mounted || theme === "light";

  return (
    <header className="site sticky top-0 z-50 border-b border-outline-variant bg-surface">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <div className="relative">
          <Link href="/" className="font-display text-xl font-semibold tracking-tight">
            {PROFILE.name}
          </Link>
          {!open && <HangingPixel />}
        </div>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`decoration-primary decoration-2 underline-offset-8 hover:underline ${
                  active ? "underline" : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
          >
            {isLight ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>
          <Link href="/contact" className="btn btn-main hidden min-h-11 px-4 sm:inline-flex">
            Get in touch
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm md:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="wrap border-t border-outline-variant py-4 md:hidden"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 font-display text-xl font-medium"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-main mt-3 w-full">
            Get in touch
          </Link>
        </nav>
      )}
    </header>
  );
}
