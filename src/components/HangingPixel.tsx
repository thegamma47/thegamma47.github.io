"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** What the character says on each page. Keep lines under about 32 characters so they fit on phones. */
const LINES: Record<string, string[]> = {
  "/": [
    "Hi! I'm one of Abhay's pixels.",
    "Psst. Drag across that photo.",
    "Hiring? The resume is a click away.",
    "Need an app built? Say hello.",
    "Don't worry, my arms are fine.",
  ],
  "/projects": ["Start with Hide In Hue.", "CodeSentinel reads code for you.", "Most of these are open source."],
  "/about": ["That's him. I just hang here.", "He likes making hard things simple."],
  "/experience": ["DRDO first, then Fameweb.", "You could be next on this list."],
  "/writing": ["Real problems, real fixes.", "Yes, he wrote about pixels too."],
  "/resume": ["That button saves a PDF.", "Like it? Get in touch."],
  "/contact": ["Go on, say hello.", "A few lines are enough."],
};

const SECONDS_PER_LINE = 5;

/**
 * A pixel that hangs from the name in the header and talks. It goes through its lines once, then
 * stays quiet until it's clicked, and climbs out of sight when the page is scrolled.
 */
function Pixel({ lines }: { lines: string[] }) {
  const [line, setLine] = useState(0);
  const [talking, setTalking] = useState(true);
  const [clicked, setClicked] = useState(false);
  const [up, setUp] = useState(false);

  useEffect(() => {
    const onScroll = () => setUp(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (clicked || !talking || up) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => {
      if (line < lines.length - 1) setLine(line + 1);
      else setTalking(false);
    }, SECONDS_PER_LINE * 1000);
    return () => clearTimeout(t);
  }, [line, lines.length, talking, clicked, up]);

  const speak = () => {
    setLine((line + 1) % lines.length);
    setTalking(true);
    setClicked(true);
  };

  return (
    <div className={`pixel ${up ? "pixel-up" : ""}`} inert={up}>
      <div className="pixel-window">
        <button type="button" onClick={speak} aria-label="Hear another message" className="pixel-body">
          <svg viewBox="0 0 56 76" width="56" height="76" aria-hidden="true">
            <g fill="none" stroke="rgb(var(--primary))" strokeWidth="5" strokeLinejoin="round">
              <path d="M14 3v24l5 8M42 3v24l-5 8" />
              <path d="M21 60v10h-4M35 60v10h4" />
            </g>
            <rect x="12" y="32" width="32" height="30" rx="3" fill="rgb(var(--primary))" />
            <g className="pixel-eyes" fill="rgb(var(--on-primary))">
              <rect x="19" y="41" width="6" height="8" />
              <rect x="31" y="41" width="6" height="8" />
            </g>
            <path d="M22 53c2 4 10 4 12 0" fill="none" stroke="rgb(var(--on-primary))" strokeWidth="2.5" />
          </svg>
        </button>
      </div>
      {talking && (
        <p key={line} className="pixel-bubble" aria-live={clicked ? "polite" : "off"}>
          {lines[line]}
        </p>
      )}
    </div>
  );
}

export function HangingPixel() {
  const pathname = usePathname().replace(/(.)\/$/, "$1");
  const lines = LINES[pathname];
  return lines ? <Pixel key={pathname} lines={lines} /> : null;
}
