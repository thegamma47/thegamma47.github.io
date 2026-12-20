"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { PROFILE } from "@/data/exhibition";

const LIFECYCLE_LAYERS = [
  {
    id: "ingest",
    step: "01",
    title: "Code & Omnichannel Ingestion",
    project: "CodeSentinel · Mentora",
    summary:
      "Pulls public GitHub repository trees by commit SHA or ingests university web pages, WhatsApp threads, and emails into clean chunks.",
    invariants: [
      "Commit-SHA caching skips redundant re-embedding on unchanged trees",
      "Multi-channel parsers normalize web, WhatsApp & email queries",
    ],
  },
  {
    id: "vector",
    step: "02",
    title: "ONNX Embeddings & Vector Search",
    project: "CodeSentinel · Mentora",
    summary:
      "Generates lightweight ONNX embeddings stored in ChromaDB and Pinecone so retrieval cites exact file paths, line numbers, or docs.",
    invariants: [
      "Optimized embedding pipeline cut memory from 815 MB to ~340 MB",
      "Low-confidence answers route to human review before Pinecone re-indexing",
    ],
  },
  {
    id: "eval",
    step: "03",
    title: "Multi-Lens Review & Dual-LLM Eval",
    project: "CodeSentinel · EvalLab",
    summary:
      "Runs parallel LLM evaluations across 4 review lenses or compares two models head-to-side against exact-match test suites.",
    invariants: [
      "Verification pass caught & fixed a critical auth bug inside EvalLab",
      "Scores parallel outputs for PASS/FAIL accuracy and millisecond latency",
    ],
  },
  {
    id: "security",
    step: "04",
    title: "Quotas, JWT Auth & Cryptography",
    project: "EvalLab · DRDO · Fameweb",
    summary:
      "Hardens Express/FastAPI endpoints with HTTP-only JWT cookies, bcrypt, daily MongoDB run limits, and Sharp LSB steganography.",
    invariants: [
      "Per-user (40/day) and global (300/day) rate budgets persisted in MongoDB",
      "Sharp LSB image steganography generates a one-time recovery key per message",
    ],
  },
];

export function EngineeringLab() {
  const [activeLayer, setActiveLayer] = useState(0);
  const [sentinelMode, setSentinelMode] = useState<"naive" | "optimized">(
    "optimized"
  );

  // EvalLab parallel LLM test case simulator
  const [testCases, setTestCases] = useState(8);
  const [dailyUserRuns, setDailyUserRuns] = useState(14);

  const modelAPass = Math.min(testCases, Math.round(testCases * 0.875));
  const modelBPass = Math.min(testCases, Math.round(testCases * 0.75));
  const remainingUserQuota = Math.max(0, 40 - dailyUserRuns);
  const remainingGlobalQuota = Math.max(0, 300 - dailyUserRuns * 4);

  const layer = LIFECYCLE_LAYERS[activeLayer];

  return (
    <div className="min-h-screen bg-[#0b0b0c] text-[#ece9e3] graph-paper-dark">
      <header className="sticky top-0 z-30 border-b border-[#ece9e3]/12 bg-[#0b0b0c]/85 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 sm:px-8 h-14 flex items-center justify-between font-mono text-[12px]">
          <div className="flex items-center gap-5">
            <Link href="/" className="font-semibold hover:opacity-70">
              ← Exhibition (3D)
            </Link>
            <span className="hidden sm:inline text-[#ff5a1f]">
              AI &amp; SECURITY LAB
            </span>
          </div>
          <nav className="flex items-center gap-5">
            <Link href="/gallery" className="hover:opacity-70">
              Gallery
            </Link>
            <Link href="/resume" className="hover:opacity-70">
              Resume
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-70"
            >
              GitHub
            </a>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-8 py-14 space-y-20">
        <header className="space-y-4 border-b border-[#ece9e3]/15 pb-10">
          <p className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#ff5a1f]">
            LIVE SYSTEM ARTIFACTS · ABHAY RAJPOOT (@THEGAMMA47)
          </p>
          <h1 className="display-condensed text-[clamp(44px,6.5vw,88px)]">
            How the AI Systems Work.
          </h1>
          <p className="lead-copy text-lg sm:text-xl text-[#ece9e3]/75 max-w-2xl">
            Inspect the engineering architecture behind CodeSentinel, EvalLab,
            Mentora, and DRDO R&amp;D builds: ONNX RAG caching, dual-LLM
            evaluation quotas, and multi-lens verification.
          </p>
        </header>

        {/* 1. Interactive 4-Layer AI System Lifecycle */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-2">
            <div className="font-mono text-[11px] uppercase tracking-widest text-[#ece9e3]/50 mb-3">
              01 · AI &amp; FULL-STACK LIFECYCLE
            </div>
            {LIFECYCLE_LAYERS.map((item, i) => {
              const active = i === activeLayer;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveLayer(i)}
                  className={`w-full text-left border px-4 py-3.5 transition-colors cursor-pointer flex items-center justify-between ${
                    active
                      ? "border-[#ff5a1f] bg-[#ff5a1f]/10 text-[#ece9e3]"
                      : "border-[#ece9e3]/15 text-[#ece9e3]/65 hover:border-[#ece9e3]/40"
                  }`}
                >
                  <div>
                    <span className="font-mono text-[11px] text-[#ff5a1f] mr-3">
                      {item.step}
                    </span>
                    <span className="font-semibold text-sm">{item.title}</span>
                  </div>
                  <span className="font-mono text-[10px] opacity-60">
                    {active ? "ACTIVE" : "SELECT"}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 border border-[#ece9e3]/20 bg-[#0c0c0d] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span className="text-[#ff5a1f]">{layer.project}</span>
              <span className="text-[#ece9e3]/50">LAYER {layer.step}</span>
            </div>
            <h2 className="text-2xl font-bold tracking-tight">{layer.title}</h2>
            <p className="text-sm leading-relaxed text-[#ece9e3]/75">
              {layer.summary}
            </p>
            <div className="border-t border-[#ece9e3]/15 pt-4 space-y-2.5">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#ece9e3]/50">
                Engineering Invariants
              </div>
              {layer.invariants.map((inv) => (
                <div
                  key={inv}
                  className="flex items-start gap-2.5 text-sm text-[#ece9e3]/85"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#ff5a1f] shrink-0 mt-0.5" />
                  <span>{inv}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. EvalLab Dual-LLM Evaluation & Quota Simulator */}
        <section className="border border-[#ece9e3]/20 bg-[#0c0c0d] p-6 sm:p-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#ece9e3]/15 pb-6">
            <div className="space-y-1.5">
              <p className="font-mono text-[11px] text-[#ff5a1f] uppercase tracking-wider">
                02 · EVALLAB DUAL-LLM EVALUATION PLAYGROUND
              </p>
              <h2 className="text-2xl font-bold">
                Parallel Prompt Scoring &amp; MongoDB Rate Quotas
              </h2>
            </div>
            <a
              href="https://evallab-vercel.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs border border-[#ece9e3]/25 px-3.5 py-2 hover:border-[#ff5a1f]"
            >
              Open EvalLab <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
            <label className="space-y-2 block">
              <div className="flex justify-between">
                <span>Test Cases in Suite</span>
                <span className="text-[#ff5a1f]">{testCases} assertions</span>
              </div>
              <input
                type="range"
                min={2}
                max={20}
                step={2}
                value={testCases}
                onChange={(e) => setTestCases(Number(e.target.value))}
                className="w-full accent-[#ff5a1f]"
              />
            </label>

            <label className="space-y-2 block">
              <div className="flex justify-between">
                <span>User Daily Runs Used (max 40/day)</span>
                <span className="text-[#ff5a1f]">{dailyUserRuns} / 40</span>
              </div>
              <input
                type="range"
                min={0}
                max={40}
                step={2}
                value={dailyUserRuns}
                onChange={(e) => setDailyUserRuns(Number(e.target.value))}
                className="w-full accent-[#ff5a1f]"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 font-mono">
            <div className="border border-[#ece9e3]/15 p-4">
              <div className="text-[10px] opacity-55">MODEL A (GROQ)</div>
              <div className="text-lg font-bold mt-1">
                {modelAPass}/{testCases} PASS
              </div>
              <div className="text-[10px] opacity-55 mt-1">~310ms latency</div>
            </div>
            <div className="border border-[#ece9e3]/15 p-4">
              <div className="text-[10px] opacity-55">MODEL B (ALT)</div>
              <div className="text-lg font-bold mt-1">
                {modelBPass}/{testCases} PASS
              </div>
              <div className="text-[10px] opacity-55 mt-1">~540ms latency</div>
            </div>
            <div className="border border-[#ece9e3]/15 p-4">
              <div className="text-[10px] opacity-55">USER QUOTA LEFT</div>
              <div className="text-lg font-bold mt-1">
                {remainingUserQuota} / 40
              </div>
            </div>
            <div className="border border-[#ff5a1f] bg-[#ff5a1f]/10 p-4">
              <div className="text-[10px] text-[#ff5a1f]">GLOBAL POOL LEFT</div>
              <div className="text-lg font-bold mt-1 text-[#ff5a1f]">
                {remainingGlobalQuota} / 300
              </div>
            </div>
          </div>
        </section>

        {/* 3. CodeSentinel RAG Optimization Comparison */}
        <section className="border border-[#ece9e3]/20 bg-[#0c0c0d] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ece9e3]/15 pb-5">
            <div>
              <p className="font-mono text-[11px] text-[#ff5a1f] uppercase tracking-wider">
                03 · CODESENTINEL RAG PIPELINE BENCHMARK
              </p>
              <h2 className="text-2xl font-bold mt-1">
                Naive Indexing vs ONNX + Commit-SHA Cached RAG
              </h2>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs">
              <button
                type="button"
                onClick={() => setSentinelMode("naive")}
                className={`px-3.5 py-2 border cursor-pointer ${
                  sentinelMode === "naive"
                    ? "border-[#ff5a1f] text-[#ff5a1f]"
                    : "border-[#ece9e3]/20 opacity-60"
                }`}
              >
                Before (815 MB)
              </button>
              <button
                type="button"
                onClick={() => setSentinelMode("optimized")}
                className={`px-3.5 py-2 border cursor-pointer ${
                  sentinelMode === "optimized"
                    ? "bg-[#ece9e3] text-[#0b0b0c] border-[#ece9e3] font-semibold"
                    : "border-[#ece9e3]/20 opacity-60"
                }`}
              >
                Optimized (~340 MB)
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#ece9e3]/20 text-[#ece9e3]/55">
                  <th className="py-2.5 pr-4">PIPELINE STAGE</th>
                  <th className="py-2.5 pr-4">FOOTPRINT / MODE</th>
                  <th className="py-2.5">OUTCOME</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ece9e3]/10">
                {sentinelMode === "naive" ? (
                  <>
                    <tr>
                      <td className="py-3 pr-4">Embedding Runtime</td>
                      <td className="py-3 pr-4 text-[#ece9e3]/60">
                        815 MB RAM (heavy torch weights)
                      </td>
                      <td className="py-3 text-[#ff5a1f] inline-flex items-center gap-1">
                        <ShieldAlert className="h-3.5 w-3.5" /> Container OOM risk
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">Repeat Repo Review</td>
                      <td className="py-3 pr-4 text-[#ece9e3]/60">
                        Re-embeds every request synchronously
                      </td>
                      <td className="py-3 text-[#ece9e3]/60">High token cost</td>
                    </tr>
                  </>
                ) : (
                  <>
                    <tr>
                      <td className="py-3 pr-4">ONNX + ChromaDB Embeddings</td>
                      <td className="py-3 pr-4 text-[#ece9e3]">
                        ~340 MB RAM (-58% memory)
                      </td>
                      <td className="py-3 text-[#ff5a1f] font-semibold">
                        ✓ Async jobs + daily budget guard
                      </td>
                    </tr>
                    <tr>
                      <td className="py-3 pr-4">4 Lenses + Verification Pass</td>
                      <td className="py-3 pr-4 text-[#ece9e3]">
                        Commit-SHA cached · ~10 repos audited
                      </td>
                      <td className="py-3 text-[#ff5a1f] font-semibold">
                        ✓ Caught &amp; fixed real EvalLab auth bug
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
