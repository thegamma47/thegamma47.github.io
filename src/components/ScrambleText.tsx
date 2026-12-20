"use client";

import React, { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789—/·+";

export function ScrambleText({
  text,
  className,
  duration = 380,
}: {
  text: string;
  className?: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(text);
  const prevText = useRef(text);

  useEffect(() => {
    if (prevText.current === text) return;
    prevText.current = text;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = requestAnimationFrame(() => setDisplay(text));
      return () => cancelAnimationFrame(id);
    }

    let raf = 0;
    const start = performance.now();

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const lockedCount = Math.floor(progress * text.length);

      let next = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === " " || ch === "\n") {
          next += ch;
        } else if (i < lockedCount) {
          next += ch;
        } else {
          const seed = Math.floor((now * 0.06 + i * 7) % GLYPHS.length);
          next += GLYPHS[seed];
        }
      }

      setDisplay(next);
      if (progress < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        setDisplay(text);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [text, duration]);

  return <span className={className}>{display}</span>;
}
