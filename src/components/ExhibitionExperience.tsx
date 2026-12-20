"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { EXHIBITION_STOPS, PROFILE } from "@/data/exhibition";
import { DioramaStage } from "@/components/DioramaStage";
import { ScrambleText } from "@/components/ScrambleText";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

export function ExhibitionExperience() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [istTime, setIstTime] = useState("15:00");
  const railRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 520);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const tick = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setIstTime("IST");
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(progress);

      const idx = Math.min(
        EXHIBITION_STOPS.length - 1,
        Math.max(
          0,
          Math.round(progress * (EXHIBITION_STOPS.length - 1))
        )
      );
      setActiveIdx(idx);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jumpToStop = (idx: number) => {
    const clamped = Math.max(0, Math.min(EXHIBITION_STOPS.length - 1, idx));
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    const targetY = (clamped / (EXHIBITION_STOPS.length - 1)) * maxScroll;
    scrollTo(targetY);
  };

  const scrubFromClientX = (clientX: number) => {
    const rail = railRef.current;
    if (!rail) return;
    const rect = rail.getBoundingClientRect();
    const ratio = Math.min(
      1,
      Math.max(0, (clientX - rect.left) / Math.max(1, rect.width))
    );
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    scrollTo(ratio * maxScroll, { immediate: true });
  };

  const activeStop = EXHIBITION_STOPS[activeIdx];
  const nextStop =
    EXHIBITION_STOPS[(activeIdx + 1) % EXHIBITION_STOPS.length];

  return (
    <div className="relative">
      {/* Custom 8-dot stepped exhibition loader (andreysol.in style) */}
      <div
        aria-hidden={ready}
        className={`fixed inset-0 z-[80] flex flex-col items-center justify-center gap-4 bg-[#0b0b0c] text-[#ece9e3] transition-opacity duration-500 ${
          ready ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <div className="loader-dots">
          <span />
        </div>
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#ece9e3]/60">
          LOADING EXHIBITION · 09 ROOMS
        </p>
      </div>

      {/* Full-viewport 3D Point-Cloud Diorama */}
      <DioramaStage
        sculpture={activeStop.sculpture}
        roomTheme={activeStop.roomTheme}
        scrollProgress={scrollProgress}
      />

      {/* Scrollable runway driving the 9 rooms */}
      <div
        aria-hidden="true"
        style={{ height: `${EXHIBITION_STOPS.length * 100}svh` }}
        className="relative z-0 pointer-events-none"
      >
        {EXHIBITION_STOPS.map((stop) => (
          <div key={stop.id} id={`stop-${stop.id}`} className="h-[100svh]" />
        ))}
      </div>

      {/* Fixed mix-blend-mode: difference HUD */}
      <div className="hud-diff fixed inset-0 z-20 pointer-events-none flex flex-col justify-between p-4 sm:p-7">
        {/* Top Corner Navigation */}
        <header className="pointer-events-auto flex flex-wrap items-center justify-between gap-4 font-mono text-[12px]">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => jumpToStop(0)}
              className="font-semibold tracking-tight hover:opacity-70 transition-opacity cursor-pointer"
            >
              {PROFILE.name}
            </button>
            <span className="hidden sm:inline opacity-50">
              {PROFILE.location} · {istTime}
            </span>
          </div>

          <nav
            aria-label="Exhibition Navigation"
            className="flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <Link href="/gallery" className="hover:opacity-65 transition-opacity">
              Gallery
            </Link>
            <Link href="/lab" className="hover:opacity-65 transition-opacity">
              Lab
            </Link>
            <Link href="/resume" className="hover:opacity-65 transition-opacity">
              Resume
            </Link>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:opacity-65 transition-opacity"
            >
              Email
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-65 transition-opacity"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline hover:opacity-65 transition-opacity"
            >
              LinkedIn
            </a>
          </nav>
        </header>

        {/* Center Exhibition Readout (Left narrative + Right technical facts) */}
        <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          {/* Left Column */}
          <div className="lg:col-span-5 pointer-events-auto max-w-md space-y-4">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-[11px] opacity-60">
                {activeStop.index} / 08
              </span>
              <span className="font-mono text-[11px] tracking-[0.12em] uppercase opacity-75">
                <ScrambleText text={activeStop.role} />
              </span>
            </div>

            <div className="display-condensed text-[clamp(44px,5.5vw,84px)] uppercase">
              <ScrambleText text={activeStop.year} />
            </div>

            <h1 className="lead-copy text-[clamp(20px,2vw,28px)]">
              <ScrambleText text={activeStop.title} duration={320} />
            </h1>

            <p className="text-[13px] sm:text-sm leading-relaxed opacity-75">
              {activeStop.summary}
            </p>

            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              {activeStop.links.map((l, i) => {
                const isFirstIntro = activeIdx === 0 && i === 0;
                if (isFirstIntro) {
                  return (
                    <button
                      key={l.label}
                      type="button"
                      onClick={() => jumpToStop(1)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white text-black px-4 py-2 font-mono text-[11px] font-semibold hover:opacity-85 transition-opacity cursor-pointer"
                    >
                      {l.label}
                    </button>
                  );
                }

                if (l.external) {
                  return (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 border border-current/25 px-3 py-1.5 font-mono text-[11px] hover:border-current/70 transition-colors"
                    >
                      {l.label}
                      {l.tag && (
                        <span className="opacity-55">[{l.tag}]</span>
                      )}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  );
                }

                return (
                  <Link
                    key={l.label}
                    href={l.href}
                    className="inline-flex items-center gap-1 border border-current/25 px-3 py-1.5 font-mono text-[11px] hover:border-current/70 transition-colors"
                  >
                    {l.label}
                    {l.tag && <span className="opacity-55">[{l.tag}]</span>}
                  </Link>
                );
              })}
            </div>
          </div>

          {/* Middle Spacer so 3D diorama owns the center viewport */}
          <div className="hidden lg:block lg:col-span-3" />

          {/* Right Column: What I Built + IC-Chip Stack Tags */}
          <div className="lg:col-span-4 pointer-events-auto space-y-4 lg:text-right">
            <div className="space-y-2">
              <div className="font-mono text-[11px] tracking-[0.12em] uppercase opacity-60">
                WHAT I BUILT
              </div>
              <ul className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed opacity-85">
                {activeStop.whatIDid.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>

            {/* Hardware IC-chip badges inspired by andreysol.in */}
            <div className="flex flex-wrap lg:justify-end gap-2 pt-1">
              {activeStop.chips.map((chip) => (
                <span
                  key={chip}
                  className="relative inline-flex items-center border border-current/30 px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase before:content-[''] before:absolute before:-left-[3px] before:top-1/2 before:-translate-y-1/2 before:h-2 before:w-[2px] before:bg-current after:content-[''] after:absolute after:-right-[3px] after:top-1/2 after:-translate-y-1/2 after:h-2 after:w-[2px] after:bg-current"
                >
                  {chip}
                </span>
              ))}
            </div>

            {activeIdx < EXHIBITION_STOPS.length - 1 ? (
              <button
                type="button"
                onClick={() => jumpToStop(activeIdx + 1)}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] opacity-70 hover:opacity-100 transition-opacity cursor-pointer pt-1"
              >
                Next: {nextStop.railLabel}
                <ArrowDown className="h-3 w-3" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => jumpToStop(0)}
                className="inline-flex items-center gap-1.5 font-mono text-[11px] opacity-70 hover:opacity-100 transition-opacity cursor-pointer pt-1"
              >
                Back to 00 Intro ↑
              </button>
            )}
          </div>
        </div>

        {/* Bottom Interactive Timeline Scrubber Rail */}
        <footer className="pointer-events-auto space-y-2">
          <div
            ref={railRef}
            role="slider"
            tabIndex={0}
            aria-label="Exhibition Timeline Scrubber"
            aria-valuemin={0}
            aria-valuemax={EXHIBITION_STOPS.length - 1}
            aria-valuenow={activeIdx}
            onPointerDown={(e) => {
              draggingRef.current = true;
              (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
              scrubFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (draggingRef.current) scrubFromClientX(e.clientX);
            }}
            onPointerUp={() => {
              draggingRef.current = false;
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") jumpToStop(activeIdx + 1);
              if (e.key === "ArrowLeft") jumpToStop(activeIdx - 1);
            }}
            className="relative h-5 flex items-center cursor-ew-resize select-none"
          >
            <div className="w-full h-[1px] bg-current/25 relative">
              <div
                className="h-[2px] bg-current transition-all duration-150"
                style={{ width: `${scrollProgress * 100}%` }}
              />
              <div
                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-[#ff5a1f]"
                style={{ left: `${scrollProgress * 100}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-0.5 font-mono text-[10px] sm:text-[11px]">
            {EXHIBITION_STOPS.map((stop, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={stop.id}
                  type="button"
                  onClick={() => jumpToStop(idx)}
                  className={`whitespace-nowrap transition-opacity cursor-pointer ${
                    active
                      ? "opacity-100 font-semibold underline underline-offset-4"
                      : "opacity-45 hover:opacity-85"
                  }`}
                >
                  {stop.index} {stop.railLabel}
                </button>
              );
            })}
          </div>
        </footer>
      </div>
    </div>
  );
}
