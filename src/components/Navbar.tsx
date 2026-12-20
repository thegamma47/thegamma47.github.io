"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { PROFILE } from "@/data/portfolio";

const NAV_LINKS = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/open-source", label: "Open Source" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 inset-x-0 z-50 border-b border-outline-variant/30 backdrop-blur-md transition-colors"
      style={{ backgroundColor: "var(--nav-bg)" }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-display text-sm sm:text-base font-bold tracking-[0.06em] uppercase text-on-surface whitespace-nowrap hover:opacity-80 transition-opacity"
        >
          {PROFILE.brandUpper}
        </Link>

        <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
          >
            {mounted && theme === "light" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4 text-amber-300" />
            )}
          </button>

          <Link
            href="/resume"
            className="hidden sm:inline-flex items-center justify-center bg-primary text-on-primary px-4 py-2 text-xs font-semibold tracking-wider uppercase hover:opacity-90 transition-opacity"
          >
            Resume
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="inline-flex md:hidden h-9 w-9 items-center justify-center border border-outline-variant/60 text-on-surface"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-outline-variant/40 bg-surface px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-on-surface-variant hover:text-on-surface"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/resume"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex w-full items-center justify-center bg-primary text-on-primary px-4 py-2.5 text-xs font-semibold tracking-wider uppercase"
          >
            Resume
          </Link>
        </div>
      )}
    </header>
  );
}
