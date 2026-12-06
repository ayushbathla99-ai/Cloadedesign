"use client";

import Mark from "@/components/Mark";
import { useState } from "react";
import { splash } from "@/lib/colors";
import { architecture, intelligenceLayer } from "@/lib/site";

// The Growth Architecture as a live system: five pillar cards wired into the
// "Growth Architects / End-to-end growth" core, with the Intelligence Layer as a
// platform underneath feeding data up into everything. Hover a pillar to trace it.
// Desktop uses one coordinate space (1200 × 820) shared by the SVG and the HTML cards.

const W = 1200;
const H = 820;
const HUB = { x: 600, y: 400 };
const HUB_R = 150;

const pos = [
  { x: 600, y: 108, side: "top" },
  { x: 1030, y: 330, side: "right" },
  { x: 1030, y: 590, side: "right" },
  { x: 170, y: 590, side: "left" },
  { x: 170, y: 330, side: "left" },
] as const;

const PLATFORM = { left: 96, right: 1104, y: 742 };
const stepX = (i: number) => PLATFORM.left + ((i + 0.5) * (PLATFORM.right - PLATFORM.left)) / intelligenceLayer.steps.length;

function connector(i: number) {
  const p = pos[i];
  const start = p.side === "top" ? { x: p.x, y: p.y + 92 } : { x: p.x + (p.side === "left" ? 142 : -142), y: p.y };
  const dx = start.x - HUB.x;
  const dy = start.y - HUB.y;
  const len = Math.hypot(dx, dy);
  const end = { x: HUB.x + (dx / len) * (HUB_R + 6), y: HUB.y + (dy / len) * (HUB_R + 6) };
  if (p.side === "top") return `M${start.x},${start.y} L${end.x},${end.y}`;
  const mx = (start.x + end.x) / 2;
  return `M${start.x},${start.y} C${mx},${start.y} ${mx},${end.y} ${end.x},${end.y}`;
}

const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const shortName = (name: string) => name.replace("Account-Based Marketing: ", "ABM: ").replace(" Optimization Design", " Optimization");

export function SystemMap() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="relative">
      {/* ── Desktop: wired system ── */}
      <div className="relative hidden lg:block" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="sm-core" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#12707A" />
              <stop offset="70%" stopColor="#0E4A53" />
              <stop offset="100%" stopColor="#0B3F47" />
            </radialGradient>
            <radialGradient id="sm-halo">
              <stop offset="0%" stopColor="#85CED1" stopOpacity="0.7" />
              <stop offset="60%" stopColor="#B8A9F5" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#85CED1" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sm-ring" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#85CED1" />
              <stop offset="35%" stopColor="#B8A9F5" />
              <stop offset="65%" stopColor="#FF8A7A" />
              <stop offset="100%" stopColor="#FFD27A" />
            </linearGradient>
            <linearGradient id="sm-rise" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="#0E5E66" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#0E5E66" stopOpacity="0.5" />
            </linearGradient>
            <path id="sm-textring" d={`M${HUB.x},${HUB.y} m-188,0 a188,188 0 1,1 376,0 a188,188 0 1,1 -376,0`} />
            {architecture.map((sys, i) => (
              <linearGradient key={sys.slug} id={`sm-g${i}`} gradientUnits="userSpaceOnUse" x1={pos[i].x} y1={pos[i].y} x2={HUB.x} y2={HUB.y}>
                <stop offset="0%" stopColor={splash[sys.color].hex} />
                <stop offset="100%" stopColor="#0E5E66" />
              </linearGradient>
            ))}
          </defs>

          {/* halo + ripples */}
          <circle cx={HUB.x} cy={HUB.y} r="290" fill="url(#sm-halo)" />
          {[0, 1.6, 3.2].map((d) => (
            <circle key={d} cx={HUB.x} cy={HUB.y} r={HUB_R} fill="none" stroke="#0E5E66" strokeWidth="1">
              <animate attributeName="r" values={`${HUB_R};${HUB_R + 110}`} dur="4.8s" begin={`${d}s`} repeatCount="indefinite" />
              <animate attributeName="stroke-opacity" values="0.35;0" dur="4.8s" begin={`${d}s`} repeatCount="indefinite" />
            </circle>
          ))}

          {/* intelligence beams rising from the platform into the core */}
          {intelligenceLayer.steps.map((s, i) => {
            const x = stepX(i);
            const id = `sm-up${i}`;
            const d = `M${x},${PLATFORM.y - 30} C${x},${PLATFORM.y - 130} ${HUB.x + (x - HUB.x) * 0.25},${HUB.y + HUB_R + 60} ${HUB.x + (x - HUB.x) * 0.18},${HUB.y + HUB_R - 4}`;
            return (
              <g key={s.name}>
                <path id={id} d={d} fill="none" stroke="url(#sm-rise)" strokeWidth="1.2" />
                <circle r="2.6" fill="#0E5E66">
                  <animateMotion dur="2.8s" begin={`${i * 0.45}s`} repeatCount="indefinite">
                    <mpath href={`#${id}`} />
                  </animateMotion>
                  <animate attributeName="opacity" values="0;1;1;0" dur="2.8s" begin={`${i * 0.45}s`} repeatCount="indefinite" />
                </circle>
              </g>
            );
          })}

          {/* pillar connectors */}
          {architecture.map((sys, i) => {
            const id = `sm-c${i}`;
            const hex = splash[sys.color].hex;
            const dim = active !== null && active !== i;
            const on = active === i;
            return (
              <g key={sys.slug} style={{ opacity: dim ? 0.18 : 1, transition: "opacity 400ms" }}>
                <path
                  d={connector(i)}
                  fill="none"
                  stroke={`url(#sm-g${i})`}
                  strokeOpacity={on ? 0.55 : 0.28}
                  strokeWidth={on ? 10 : 6}
                  strokeLinecap="round"
                  style={{ transition: "all 400ms" }}
                />
                <path id={id} d={connector(i)} fill="none" stroke={`url(#sm-g${i})`} strokeWidth="1.6" strokeDasharray="3 7" className="animate-flow" />
                {[0, 0.9, 1.8].map((d) => (
                  <circle key={d} r={on ? 5 : 3.6} fill={hex}>
                    <animateMotion dur="2.7s" begin={`${d + i * 0.3}s`} repeatCount="indefinite">
                      <mpath href={`#${id}`} />
                    </animateMotion>
                    <animate attributeName="opacity" values="0;1;1;0" dur="2.7s" begin={`${d + i * 0.3}s`} repeatCount="indefinite" />
                  </circle>
                ))}
                <circle r="2.4" fill="#0E5E66">
                  <animateMotion dur="3.6s" begin={`${i * 0.5}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                    <mpath href={`#${id}`} />
                  </animateMotion>
                </circle>
              </g>
            );
          })}

          {/* core */}
          <g style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }} className="animate-spin-slow">
            <text fill="#0E5E66" fillOpacity="0.6" fontSize="15" letterSpacing="1.2" fontStyle="italic" fontFamily="var(--font-display), serif">
              <textPath href="#sm-textring">
                Strategy · Execution · Intelligence · Strategy · Execution · Intelligence · Strategy · Execution · Intelligence · Strategy ·
              </textPath>
            </text>
          </g>
          <g style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }} className="animate-spin-slower">
            <circle cx={HUB.x} cy={HUB.y} r={HUB_R + 18} fill="none" stroke="#0E5E66" strokeOpacity="0.35" strokeDasharray="1 7" />
          </g>
          <circle cx={HUB.x} cy={HUB.y} r={HUB_R} fill="url(#sm-core)" stroke="url(#sm-ring)" strokeWidth="2" />
          <g style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }} className="animate-spin-slow">
            <circle cx={HUB.x} cy={HUB.y} r={HUB_R - 16} fill="none" stroke="url(#sm-ring)" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="60 22 6 22" />
          </g>
          {architecture.map((sys, i) => {
            const a = (-120 + i * (360 / architecture.length)) * (Math.PI / 180);
            return (
              <circle key={sys.slug} cx={HUB.x + Math.cos(a) * (HUB_R - 36)} cy={HUB.y + Math.sin(a) * (HUB_R - 36)} r={active === i ? 6 : 4} fill={splash[sys.color].hex}>
                <animate attributeName="opacity" values="0.5;1;0.5" dur="2.4s" begin={`${i * 0.48}s`} repeatCount="indefinite" />
              </circle>
            );
          })}
          <text x={HUB.x} y={HUB.y - 22} textAnchor="middle" fill="#85CED1" fontSize="15" letterSpacing="0.3" fontStyle="italic" fontFamily="var(--font-display), serif">
            Growth Architects
          </text>
          <text x={HUB.x} y={HUB.y + 14} textAnchor="middle" fill="#fff" fontSize="30" fontStyle="italic" fontFamily="var(--font-display), serif">
            End-to-end
          </text>
          <text x={HUB.x} y={HUB.y + 46} textAnchor="middle" fill="#fff" fontSize="30" fontStyle="italic" fontFamily="var(--font-display), serif">
            growth
          </text>
        </svg>

        {/* pillar cards */}
        {architecture.map((sys, i) => {
          const c = splash[sys.color];
          const on = active === i;
          const dim = active !== null && !on;
          return (
            <a
              key={sys.slug}
              href="#services"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="absolute w-[23.5%] rounded-2xl border border-ink/10 bg-white/90 p-4 shadow-[0_18px_40px_-24px_rgb(15_42_51/0.35)] backdrop-blur-md transition-all duration-500"
              style={{
                left: pct(pos[i].x, W),
                top: pct(pos[i].y, H),
                transform: `translate(-50%, ${on ? "-54%" : "-50%"})`,
                opacity: dim ? 0.45 : 1,
                borderColor: on ? c.hex : undefined,
                boxShadow: on ? `0 0 0 1px ${c.hex}, 0 28px 60px -22px ${c.ink}88` : undefined,
              }}
            >
              <span className="absolute inset-x-4 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${c.hex}, transparent)` }} />
              <span className="flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-ink" style={{ background: c.hex }}>
                    <Mark i={architecture.indexOf(sys)} />
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">{sys.tagline}</span>
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-ink-soft">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ background: c.hex }} />
                  live
                </span>
              </span>
              <span className="font-display mt-2 block text-[1.45rem] leading-tight text-ink">{sys.name}</span>
              <span className="mt-2.5 flex flex-wrap gap-1">
                {sys.services.map((svc) => (
                  <span key={svc.slug} className="rounded-md border border-ink/10 bg-mist px-1.5 py-0.5 text-[11px] leading-snug text-ink/75">
                    {shortName(svc.name)}
                  </span>
                ))}
              </span>
            </a>
          );
        })}

        {/* intelligence platform */}
        <div
          className="absolute -translate-y-1/2 rounded-2xl border border-aqua bg-white/90 px-5 pb-3 pt-4 shadow-[0_24px_60px_-28px_rgb(14_94_102/0.5)] backdrop-blur-md"
          style={{ left: pct(PLATFORM.left, W), right: pct(W - PLATFORM.right, W), top: pct(PLATFORM.y, H) }}
        >
          <p className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-abyss px-3 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-glow">
            {intelligenceLayer.name} · {intelligenceLayer.tagline}
          </p>
          <ol className="grid grid-cols-5">
            {intelligenceLayer.steps.map((s, i) => (
              <li key={s.name} className="flex flex-col items-center px-2 text-center">
                <span className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <span className="h-1.5 w-1.5 rounded-full bg-aqua-700" style={{ animation: `pulse-glow 2.8s ease-in-out ${i * 0.45}s infinite` }} />
                  {s.name}
                </span>
                <span className="mt-0.5 text-[11px] text-ink-soft">{s.short}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* ── Mobile / tablet: stacked ── */}
      <div className="lg:hidden">
        <div className="relative mx-auto flex aspect-square w-56 items-center justify-center">
          <span className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-aqua-700/40" />
          <span className="absolute inset-4 rounded-full bg-[radial-gradient(circle,#12707A,#0B3F47)] ring-2 ring-aqua" />
          <span className="relative text-center">
            <span className="block font-display text-sm italic text-glow">Growth Architects</span>
            <span className="font-display mt-1 block text-2xl italic text-white">End-to-end growth</span>
          </span>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {architecture.map((sys) => {
            const c = splash[sys.color];
            return (
              <div key={sys.slug} className="relative rounded-2xl border border-ink/10 bg-white p-4">
                <span className="absolute inset-x-4 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${c.hex}, transparent)` }} />
                <span className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold text-ink" style={{ background: c.hex }}>
                    <Mark i={architecture.indexOf(sys)} />
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">{sys.tagline}</span>
                </span>
                <span className="font-display mt-2 block text-xl">{sys.name}</span>
                <span className="mt-2 flex flex-wrap gap-1">
                  {sys.services.map((svc) => (
                    <span key={svc.slug} className="rounded-md border border-ink/10 bg-mist px-1.5 py-0.5 text-[11px] text-ink/75">
                      {shortName(svc.name)}
                    </span>
                  ))}
                </span>
              </div>
            );
          })}
        </div>
        <div className="mt-3 rounded-2xl border border-aqua bg-white p-4">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-aqua-700">
            {intelligenceLayer.name} · {intelligenceLayer.tagline}
          </p>
          <p className="mt-2 text-sm text-ink/80">{intelligenceLayer.steps.map((s) => s.name).join(" → ")}</p>
        </div>
      </div>
    </div>
  );
}
