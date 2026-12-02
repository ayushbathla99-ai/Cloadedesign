"use client";

import { useEffect, useRef, useState } from "react";
import { splash } from "@/lib/colors";
import { engineStages, type SplashColor } from "@/lib/site";

// What each agent visibly "does" to the lead as it passes the station.
const outputs: Record<string, { log: string; state: string }> = {
  "01": { log: "angle found: 'GTM without headcount' (open in 4/5 competitors)", state: "positioned" },
  "02": { log: "dossier built: VP Growth, Series B SaaS, 3 pains ranked", state: "profiled" },
  "10": { log: "competitor X cut prices 20%, counter-angle queued", state: "contextualized" },
  "03": { log: "Q1 plan: 12 anchors mapped to 3 journey stages", state: "planned" },
  "04": { log: "draft #214 written in founder voice (v1)", state: "drafted" },
  "05": { log: "1 anchor → 11 native pieces (LinkedIn, X, email)", state: "multiplied" },
  "06": { log: "AEO pass: answer block + schema, cited-by-LLM ready", state: "discoverable" },
  "09": { log: "lead magnet spun up: 'Pipeline Leak Calculator'", state: "gated" },
  "07": { log: "ship Tue 8:40am, founder + 3 amplifiers", state: "scheduled" },
  "08": { log: "LinkedIn carousel 3.1x baseline → double down", state: "measured" },
  R1: { log: "signal: target account hiring VP Sales → outreach drafted", state: "triggered" },
  R2: { log: "buying committee mapped: 6 people, champion flagged", state: "account-mapped" },
  R3: { log: "HubSpot updated, scored 87, routed to AE", state: "routed" },
  "11": { log: "graded 8.6/10 ✓ passed (bar: 7.5)", state: "approved" },
  "12": { log: "prompt v14 → v15: hook rule tightened", state: "learned" },
  "13": { log: "chain complete · 1 human decision surfaced", state: "orchestrated" },
};

type Station = { n: string; name: string; color: SplashColor; stage: string };

const stations: Station[] = engineStages.flatMap((s) =>
  s.agents.map((a) => ({ n: a.n, name: a.name, color: s.color, stage: s.label })),
);

const STATION_W = 300;

export function ProductionLine() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [vw, setVw] = useState(1440);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      setProgress(p);
      setVw(window.innerWidth);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const count = stations.length + 1; // + final revenue node
  const trackW = count * STATION_W;
  const dropX = vw * 0.32;
  // move the track so station centers pass under the drop
  const offset = dropX - STATION_W / 2 - progress * (trackW - STATION_W);
  const activeIdx = Math.min(count - 1, Math.round(progress * (count - 1)));
  const done = activeIdx >= stations.length;
  const active = stations[Math.min(activeIdx, stations.length - 1)];
  const c = splash[done ? "lime" : active.color];
  const logLines = stations.slice(0, Math.min(activeIdx + 1, stations.length)).slice(-6);

  return (
    <>
      {/* Desktop: pinned horizontal production line */}
      <div ref={sectionRef} className="relative hidden h-[700vh] bg-abyss lg:block">
        <div className="sticky top-0 h-screen overflow-hidden">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" />

          {/* editorial header */}
          <div className="absolute left-10 top-24 z-10 max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/45">The production line · scroll</p>
            <p className="mt-3 text-[56px] font-semibold leading-none tracking-[-0.04em] text-white">
              One lead. <span className="accent text-gradient pr-1">Sixteen</span> hands.
            </p>
          </div>

          {/* giant counter */}
          <div className="absolute right-10 top-20 z-10 text-right">
            <p className={`font-mono text-sm ${c.text}`}>{done ? "OUTPUT" : active.stage.toUpperCase()}</p>
            <p className="text-[150px] font-semibold leading-[0.85] tracking-[-0.06em] text-white tabular-nums">
              {done ? "$" : String(activeIdx + 1).padStart(2, "0")}
              {!done && <span className="text-[40px] text-white/30">/{stations.length}</span>}
            </p>
          </div>

          {/* rail */}
          <div className="absolute inset-x-0 top-[52%] h-px bg-white/10" />
          <div
            className="absolute left-0 top-[52%] h-px"
            style={{ width: dropX, background: `linear-gradient(90deg, transparent, ${c.hex})` }}
          />

          {/* track */}
          <div className="absolute top-[52%] flex will-change-transform" style={{ transform: `translate3d(${offset}px,-50%,0)` }}>
            {stations.map((s, i) => {
              const sc = splash[s.color];
              const state = i < activeIdx ? "past" : i === activeIdx ? "active" : "next";
              return (
                <div key={s.n} className="relative flex shrink-0 justify-center" style={{ width: STATION_W }}>
                  <div
                    className={`absolute bottom-full mb-8 w-[240px] rounded-2xl border p-4 transition-all duration-500 ${
                      state === "active"
                        ? `${sc.border} ${sc.ring} -translate-y-3 bg-deep/80`
                        : state === "past"
                          ? "border-white/10 bg-abyss-2/60 opacity-60"
                          : "border-white/10 bg-abyss-2/40 opacity-35"
                    }`}
                  >
                    <p className={`font-mono text-[11px] ${sc.text}`}>AGENT {s.n}</p>
                    <p className="mt-1 text-base font-semibold text-white">{s.name}</p>
                  </div>
                  <span
                    className={`h-4 w-4 rounded-full border-2 transition-all duration-500 ${
                      state === "next" ? "border-white/25 bg-abyss" : `${sc.dot} border-transparent`
                    } ${state === "active" ? "scale-150" : ""}`}
                  />
                </div>
              );
            })}
            <div className="relative flex shrink-0 justify-center" style={{ width: STATION_W }}>
              <div
                className={`absolute bottom-full mb-8 w-[240px] rounded-2xl border p-4 transition-all duration-500 ${
                  done ? "-translate-y-3 border-lime/70 bg-deep/80 shadow-[0_0_40px_-10px_rgb(184_242_106/0.8)]" : "border-white/10 opacity-35"
                }`}
              >
                <p className="font-mono text-[11px] text-lime">OUTPUT</p>
                <p className="mt-1 text-base font-semibold text-white">Qualified pipeline</p>
              </div>
              <span className={`h-5 w-5 rotate-45 ${done ? "bg-lime" : "border-2 border-white/25"}`} />
            </div>
          </div>

          {/* the lead (drop) */}
          <div className="absolute top-[52%] z-20 -translate-x-1/2 -translate-y-1/2" style={{ left: dropX }}>
            <span className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full opacity-30" style={{ background: c.hex }} />
            <span className="relative block h-7 w-7 rounded-full shadow-[0_0_40px_8px] transition-colors duration-500" style={{ background: c.hex, color: c.hex }} />
            <span className="absolute left-1/2 top-12 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-abyss/90 px-3 py-1 font-mono text-[11px] text-white">
              lead · <span style={{ color: c.hex }}>{done ? "pipeline ✓" : outputs[active.n].state}</span>
            </span>
          </div>

          {/* OS log window */}
          <div className="absolute bottom-10 right-10 z-10 w-[440px] overflow-hidden rounded-xl border border-white/15 bg-abyss-2/95 shadow-2xl backdrop-blur">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-coral" />
              <span className="h-2.5 w-2.5 rounded-full bg-sun" />
              <span className="h-2.5 w-2.5 rounded-full bg-lime" />
              <span className="ml-2 font-mono text-[11px] text-white/45">engine.log — lead_7f3a</span>
            </div>
            <ul className="space-y-1.5 p-4 font-mono text-[11.5px] leading-relaxed">
              {logLines.map((s) => (
                <li key={s.n} className="text-white/70">
                  <span className={splash[s.color].text}>[{s.n}]</span> {outputs[s.n].log}
                </li>
              ))}
              {done && <li className="text-lime">[✓] lead_7f3a → qualified pipeline · AE notified</li>}
              <li className="text-white/40">
                <span className="animate-pulse">▋</span>
              </li>
            </ul>
          </div>

          {/* progress bar */}
          <div className="absolute bottom-10 left-10 z-10 w-[38%]">
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-wider text-white/35">
              <span>raw lead</span>
              <span>pipeline</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full"
                style={{ width: `${progress * 100}%`, background: "linear-gradient(90deg,#5EF2E3,#8B7CFF,#FFC857,#FF6F61,#B8F26A)" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet: vertical line */}
      <div className="relative bg-abyss px-5 py-20 lg:hidden">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/45">The production line</p>
        <p className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-white">
          One lead. <span className="accent text-gradient pr-1">Sixteen</span> hands.
        </p>
        <ol className="relative mt-10 border-l border-white/15 pl-6">
          {stations.map((s) => (
            <li key={s.n} className="relative pb-6">
              <span className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full ${splash[s.color].dot}`} />
              <p className={`font-mono text-[11px] ${splash[s.color].text}`}>AGENT {s.n}</p>
              <p className="font-semibold text-white">{s.name}</p>
              <p className="mt-1 font-mono text-xs text-white/50">{outputs[s.n].log}</p>
            </li>
          ))}
          <li className="relative">
            <span className="absolute -left-[32px] top-1 h-3.5 w-3.5 rotate-45 bg-lime" />
            <p className="font-semibold text-lime">Qualified pipeline</p>
          </li>
        </ol>
      </div>
    </>
  );
}
