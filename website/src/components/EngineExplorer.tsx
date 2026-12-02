"use client";

import { useState } from "react";
import { splash } from "@/lib/colors";
import { engineStages } from "@/lib/site";

export function EngineExplorer() {
  const [active, setActive] = useState(engineStages[0].id);
  const stage = engineStages.find((s) => s.id === active) ?? engineStages[0];
  const c = splash[stage.color];

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
      <div role="tablist" aria-label="Engine stages" className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
        {engineStages.map((s, i) => {
          const isActive = s.id === active;
          const sc = splash[s.color];
          return (
            <button
              key={s.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={`stage-${s.id}`}
              onClick={() => setActive(s.id)}
              className={`group flex shrink-0 items-center gap-4 rounded-2xl border px-5 py-4 text-left transition ${
                isActive ? `${sc.border} ${sc.ring} bg-deep/70` : "border-white/10 hover:border-white/25"
              }`}
            >
              <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${sc.dot} ${isActive ? "" : "opacity-50"}`} />
              <span>
                <span className={`block text-sm font-semibold ${isActive ? "text-white" : "text-white/75"}`}>
                  <span className="mr-2 font-mono text-xs text-white/40">0{i + 1}</span>
                  {s.label}
                </span>
                <span className="hidden text-xs text-white/45 lg:block">{s.agents.length} agents</span>
              </span>
            </button>
          );
        })}
      </div>

      <div id={`stage-${stage.id}`} role="tabpanel" className="rounded-3xl border border-white/10 bg-abyss-2/80 p-6 sm:p-8">
        <p className="text-lg text-white/70">{stage.summary}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {stage.agents.map((a) => (
            <li key={a.n} className="relative overflow-hidden rounded-2xl border border-white/10 bg-deep/40 p-5 transition hover:border-white/30">
              <span className={`absolute inset-x-0 top-0 h-0.5 ${c.bg}`} />
              <div className="flex items-center justify-between">
                <span className={`font-mono text-xs ${c.text}`}>AGENT {a.n}</span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-white/40">
                  <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${c.dot}`} /> live
                </span>
              </div>
              <p className="mt-3 text-base font-semibold text-white">{a.name}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-white/60">{a.job}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
