"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Cpu,
  GitBranch,
  Lock,
  MessageSquare,
  Music,
  ShieldCheck,
  Terminal,
} from "lucide-react";

export function CodeSentinelWidget() {
  const [mode, setMode] = useState<"review" | "memory">("review");
  const [lens, setLens] = useState<"security" | "auth" | "perf">("auth");

  const findings = {
    security: {
      file: "src/middleware/validate.ts:42",
      severity: "MEDIUM",
      note: "Sanitize external GitHub repo path params before spawning git shallow-clone worker.",
    },
    auth: {
      file: "server/routes/eval.js:88 (EvalLab)",
      severity: "CRITICAL (FIXED)",
      note: "Flagged missing JWT ownership check on user quota reset endpoint—caught and patched via verification pass.",
    },
    perf: {
      file: "app/embeddings/onnx_runner.py:19",
      severity: "OPTIMIZED",
      note: "Switched to ONNX embeddings + commit-SHA cache; container RAM dropped from 815 MB to ~340 MB.",
    },
  }[lens];

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <GitBranch className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            CodeSentinel RAG Inspector
          </span>
        </div>
        <div className="flex items-center gap-1 font-mono text-[11px]">
          {[
            { id: "review", label: "Review Lenses" },
            { id: "memory", label: "RAM Benchmark" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMode(t.id as typeof mode)}
              className={`px-2.5 py-1 transition-colors cursor-pointer ${
                mode === t.id
                  ? "bg-primary text-on-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        {mode === "review" ? (
          <>
            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              {[
                { id: "auth", label: "Auth Lens" },
                { id: "security", label: "Security Lens" },
                { id: "perf", label: "Perf Lens" },
              ].map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLens(l.id as typeof lens)}
                  className={`border px-2.5 py-1 cursor-pointer ${
                    lens === l.id
                      ? "bg-primary text-on-primary border-primary font-semibold"
                      : "border-outline-variant text-on-surface-variant hover:text-on-surface"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <div className="border border-outline-variant/60 bg-surface p-3.5 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-on-surface font-semibold">
                  {findings.file}
                </span>
                <span className="text-emerald-400">{findings.severity}</span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                {findings.note}
              </p>
            </div>
          </>
        ) : (
          <div className="space-y-3 font-mono text-xs">
            <div className="border border-outline-variant/50 bg-surface p-3 flex items-center justify-between">
              <span className="text-on-surface-variant">Naive Embedding RAM</span>
              <span className="text-amber-300 font-semibold">815 MB</span>
            </div>
            <div className="border border-emerald-500/40 bg-surface p-3 flex items-center justify-between">
              <span className="text-on-surface">ONNX + Commit-SHA Cache</span>
              <span className="text-emerald-400 font-semibold">~340 MB (-58%)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function EvalLabWidget() {
  const [cases, setCases] = useState(8);
  const [userRuns, setUserRuns] = useState(12);

  const modelAPass = Math.min(cases, Math.round(cases * 0.88));
  const modelBPass = Math.min(cases, Math.round(cases * 0.75));

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            EvalLab Parallel Benchmark
          </span>
        </div>
        <span className="font-mono text-[10px] text-emerald-400">
          Groq API · MongoDB Quotas
        </span>
      </div>

      <div className="p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-[11px]">
          <label className="space-y-1.5 block">
            <div className="flex justify-between text-on-surface-variant">
              <span>Test Cases</span>
              <span className="text-on-surface font-semibold">{cases}</span>
            </div>
            <input
              type="range"
              min={2}
              max={16}
              step={2}
              value={cases}
              onChange={(e) => setCases(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
          </label>
          <label className="space-y-1.5 block">
            <div className="flex justify-between text-on-surface-variant">
              <span>Daily User Quota</span>
              <span className="text-on-surface font-semibold">{userRuns}/40</span>
            </div>
            <input
              type="range"
              min={0}
              max={40}
              step={2}
              value={userRuns}
              onChange={(e) => setUserRuns(Number(e.target.value))}
              className="w-full accent-emerald-400"
            />
          </label>
        </div>

        <div className="grid grid-cols-2 gap-3 font-mono text-xs">
          <div className="border border-outline-variant/50 bg-surface p-3 space-y-1">
            <div className="text-[10px] text-on-surface-variant">MODEL A · GROQ</div>
            <div className="text-sm font-semibold text-emerald-400">
              {modelAPass}/{cases} PASS
            </div>
            <div className="text-[10px] text-on-surface-variant">310ms avg</div>
          </div>
          <div className="border border-outline-variant/50 bg-surface p-3 space-y-1">
            <div className="text-[10px] text-on-surface-variant">MODEL B · BASELINE</div>
            <div className="text-sm font-semibold text-on-surface">
              {modelBPass}/{cases} PASS
            </div>
            <div className="text-[10px] text-on-surface-variant">540ms avg</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function MentoraWidget() {
  const [channel, setChannel] = useState<"web" | "whatsapp" | "email">("web");
  const [reviewed, setReviewed] = useState(false);

  const sample = {
    web: {
      query: "What is the B.Tech AI hostel registration deadline?",
      confidence: "0.91 High",
      answer: "Portal circular states registration closes Aug 18 via GBU ERP.",
    },
    whatsapp: {
      query: "Will mid-sem AI lab viva happen in Lab 204?",
      confidence: "0.58 Low → Human Review",
      answer: "Flagged for coordinator verification before upserting back into Pinecone.",
    },
    email: {
      query: "Where do we submit internship NOC forms?",
      confidence: "0.88 High",
      answer: "Submit signed NOC PDFs to Training & Placement Cell desk 2.",
    },
  }[channel];

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            Mentora Omnichannel RAG
          </span>
        </div>
        <div className="flex gap-1 font-mono text-[11px]">
          {(["web", "whatsapp", "email"] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => {
                setChannel(c);
                setReviewed(false);
              }}
              className={`px-2 py-1 uppercase cursor-pointer ${
                channel === c
                  ? "bg-primary text-on-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5 space-y-3">
        <div className="border border-outline-variant/50 bg-surface p-3 space-y-1.5">
          <div className="flex items-center justify-between font-mono text-[10px] text-on-surface-variant">
            <span>QUERY ({channel.toUpperCase()})</span>
            <span className="text-emerald-400">{sample.confidence}</span>
          </div>
          <p className="text-xs font-medium text-on-surface">{sample.query}</p>
          <p className="text-xs text-on-surface-variant">{sample.answer}</p>
        </div>

        {channel === "whatsapp" && (
          <button
            type="button"
            onClick={() => setReviewed(true)}
            className="w-full border border-outline-variant bg-surface px-3 py-2 font-mono text-[11px] text-on-surface hover:bg-surface-container cursor-pointer flex items-center justify-center gap-1.5"
          >
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            {reviewed
              ? "Verified & Re-indexed into Pinecone"
              : "Approve & Index Back into Pinecone"}
          </button>
        )}
      </div>
    </div>
  );
}

export function DRDOStegoWidget() {
  const [encoded, setEncoded] = useState(true);

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            DRDO Sharp LSB Steganography
          </span>
        </div>
        <button
          type="button"
          onClick={() => setEncoded((v) => !v)}
          className="font-mono text-[11px] border border-outline-variant px-2.5 py-1 text-on-surface hover:bg-surface cursor-pointer"
        >
          {encoded ? "View Bit Layer" : "Embed Payload"}
        </button>
      </div>

      <div className="p-4 sm:p-5 space-y-3 font-mono text-xs">
        <div className="border border-outline-variant/50 bg-surface p-3 space-y-1.5">
          <div className="text-[10px] text-on-surface-variant">
            CARRIER IMAGE (SHARP PNG BUFFER)
          </div>
          <div className="text-on-surface">
            {encoded
              ? "R[..10110010] G[..01101101] B[..11001010]"
              : "One-time recovery key generated -> 0x9F4A-7C21-DRDO"}
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-emerald-400">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            30+ Government Test Users
          </span>
          <span>DMSRDE · Kanpur</span>
        </div>
      </div>
    </div>
  );
}

export function FamewebWidget() {
  const [route, setRoute] = useState<"tracks" | "auth" | "tests">("auth");

  const data = {
    tracks: "GET /api/v1/tracks -> 200 OK · MongoDB Atlas indexed stream",
    auth: "POST /api/v1/auth/login -> Set-Cookie: jwt=...; HttpOnly; SameSite=Strict",
    tests: "PASS tests/auth.test.js (Jest + Supertest · 14/14 assertions passing)",
  }[route];

  return (
    <div className="rounded-sm border border-outline-variant/60 bg-surface-container-low overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant/50 bg-surface-container px-4 py-3">
        <div className="flex items-center gap-2">
          <Music className="h-4 w-4 text-emerald-400" />
          <span className="text-xs font-semibold text-on-surface">
            Fameweb MERN API Inspector
          </span>
        </div>
        <div className="flex gap-1 font-mono text-[11px]">
          {(["auth", "tracks", "tests"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRoute(r)}
              className={`px-2 py-1 uppercase cursor-pointer ${
                route === r
                  ? "bg-primary text-on-primary font-semibold"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="border border-outline-variant/50 bg-surface p-3.5 font-mono text-xs text-on-surface break-words">
          <Terminal className="h-3.5 w-3.5 text-emerald-400 inline mr-2" />
          {data}
        </div>
      </div>
    </div>
  );
}

export function ProjectWidget({ slug }: { slug: string }) {
  switch (slug) {
    case "code-sentinel":
      return <CodeSentinelWidget />;
    case "evallab":
      return <EvalLabWidget />;
    case "mentora":
      return <MentoraWidget />;
    case "drdo-secure-messaging":
      return <DRDOStegoWidget />;
    case "fameweb-music-platform":
      return <FamewebWidget />;
    default:
      return <CodeSentinelWidget />;
  }
}
