"use client";

import React from "react";
import { ArchiveProject } from "@/data/exhibition";

export function SchematicVisual({
  kind,
  dark = true,
}: {
  kind: ArchiveProject["visualKind"];
  dark?: boolean;
}) {
  const stroke = dark ? "#ece9e3" : "#141414";
  const dim = dark ? "rgba(236,233,227,0.22)" : "rgba(20,20,20,0.2)";
  const accent = "#ff5a1f";

  return (
    <svg
      viewBox="0 0 400 280"
      className="w-full h-full"
      fill="none"
      aria-hidden="true"
    >
      {kind === "node-graph" && (
        <>
          <line x1="200" y1="70" x2="105" y2="150" stroke={dim} strokeWidth="1.5" />
          <line x1="200" y1="70" x2="295" y2="150" stroke={dim} strokeWidth="1.5" />
          <line x1="105" y1="150" x2="145" y2="225" stroke={dim} strokeWidth="1.5" />
          <line x1="295" y1="150" x2="255" y2="225" stroke={dim} strokeWidth="1.5" />
          <line x1="105" y1="150" x2="295" y2="150" stroke={dim} strokeDasharray="4 4" />
          <circle cx="200" cy="70" r="14" stroke={accent} strokeWidth="2" />
          <circle cx="200" cy="70" r="4" fill={accent} />
          <rect x="75" y="135" width="60" height="30" stroke={stroke} strokeWidth="1.2" />
          <rect x="265" y="135" width="60" height="30" stroke={stroke} strokeWidth="1.2" />
          <circle cx="145" cy="225" r="9" stroke={stroke} strokeWidth="1.2" />
          <circle cx="255" cy="225" r="9" stroke={stroke} strokeWidth="1.2" />
        </>
      )}

      {kind === "timeline" && (
        <>
          <line x1="40" y1="140" x2="360" y2="140" stroke={dim} strokeWidth="1.5" />
          {[65, 110, 155, 200, 245, 290, 335].map((x, idx) => {
            const h = [28, 52, 36, 74, 44, 62, 40][idx];
            return (
              <g key={x}>
                <line
                  x1={x}
                  y1={140 - h}
                  x2={x}
                  y2={140 + h * 0.4}
                  stroke={idx === 3 ? accent : stroke}
                  strokeWidth={idx === 3 ? "2.5" : "1.4"}
                />
                <circle
                  cx={x}
                  cy={140 - h}
                  r="3.5"
                  fill={idx === 3 ? accent : stroke}
                />
              </g>
            );
          })}
        </>
      )}

      {kind === "matrix" && (
        <>
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const highlight = r === 1 && c === 3;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={78 + c * 52}
                  y={58 + r * 44}
                  width="42"
                  height="32"
                  stroke={highlight ? accent : dim}
                  strokeWidth={highlight ? "2" : "1"}
                  fill={highlight ? accent : "none"}
                  fillOpacity={highlight ? 0.14 : 0}
                />
              );
            })
          )}
        </>
      )}

      {kind === "shield" && (
        <>
          <circle cx="200" cy="140" r="88" stroke={dim} strokeDasharray="5 5" />
          <path
            d="M200 66 L260 92 V144 C260 186 232 214 200 228 C168 214 140 186 140 144 V92 L200 66 Z"
            stroke={stroke}
            strokeWidth="1.6"
          />
          <circle cx="200" cy="142" r="14" stroke={accent} strokeWidth="2" />
          <circle cx="200" cy="142" r="4" fill={accent} />
        </>
      )}

      {kind === "pipeline" && (
        <>
          <rect x="48" y="108" width="76" height="64" stroke={stroke} strokeWidth="1.3" />
          <rect x="162" y="108" width="76" height="64" stroke={accent} strokeWidth="1.8" />
          <rect x="276" y="108" width="76" height="64" stroke={stroke} strokeWidth="1.3" />
          <line x1="124" y1="140" x2="162" y2="140" stroke={stroke} strokeWidth="1.4" />
          <line x1="238" y1="140" x2="276" y2="140" stroke={accent} strokeWidth="1.8" />
          <circle cx="200" cy="140" r="6" fill={accent} />
        </>
      )}

      {kind === "rag" && (
        <>
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={84 + i * 24}
              y={66 + i * 16}
              width="120"
              height="140"
              stroke={i === 1 ? accent : dim}
              strokeWidth={i === 1 ? "1.8" : "1.2"}
            />
          ))}
          <line x1="230" y1="140" x2="335" y2="105" stroke={stroke} strokeWidth="1.3" />
          <line x1="230" y1="140" x2="335" y2="140" stroke={accent} strokeWidth="1.8" />
          <line x1="230" y1="140" x2="335" y2="175" stroke={stroke} strokeWidth="1.3" />
        </>
      )}

      {kind === "radar" && (
        <>
          <circle cx="200" cy="140" r="88" stroke={dim} strokeWidth="1" />
          <circle cx="200" cy="140" r="58" stroke={dim} strokeWidth="1" />
          <circle cx="200" cy="140" r="28" stroke={dim} strokeWidth="1" />
          <polygon
            points="200,64 268,122 240,204 156,196 138,118"
            stroke={accent}
            strokeWidth="1.8"
            fill={accent}
            fillOpacity="0.1"
          />
          <circle cx="200" cy="64" r="4" fill={accent} />
        </>
      )}

      {kind === "calendar" && (
        <>
          <rect x="68" y="54" width="264" height="172" stroke={dim} strokeWidth="1.2" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3, 4, 5].map((c) => {
              const mark = (r === 0 && c === 4) || (r === 2 && c === 1);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={84 + c * 40}
                  y={74 + r * 46}
                  width="28"
                  height="32"
                  stroke={mark ? accent : stroke}
                  strokeOpacity={mark ? 1 : 0.35}
                  fill={mark ? accent : "none"}
                  fillOpacity={mark ? 0.18 : 0}
                />
              );
            })
          )}
        </>
      )}

      {kind === "cli" && (
        <>
          <rect x="64" y="64" width="272" height="152" stroke={dim} strokeWidth="1.4" />
          <line x1="64" y1="92" x2="336" y2="92" stroke={dim} strokeWidth="1.2" />
          <circle cx="82" cy="78" r="3" fill={accent} />
          <line x1="88" y1="120" x2="180" y2="120" stroke={stroke} strokeWidth="2" />
          <line x1="88" y1="144" x2="270" y2="144" stroke={dim} strokeWidth="2" />
          <line x1="88" y1="168" x2="225" y2="168" stroke={accent} strokeWidth="2" />
        </>
      )}
    </svg>
  );
}
