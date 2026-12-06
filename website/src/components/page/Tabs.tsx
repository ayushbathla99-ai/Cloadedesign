"use client";

import Mark from "@/components/Mark";
import { useState } from "react";
import { splash } from "@/lib/colors";
import type { SplashColor } from "@/lib/site";

export type TabPanel = { tab: string; title: string; outcome: string; points: string[] };

/** Accessible tab set (roving buttons + panel). Used for the HubSpot operating-system build. */
export function Tabs({ panels, color = "violet" }: { panels: TabPanel[]; color?: SplashColor }) {
  const [active, setActive] = useState(0);
  const p = panels[active];
  const c = splash[color];
  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.6fr]">
      <div role="tablist" aria-orientation="vertical" className="flex gap-2 overflow-x-auto lg:flex-col">
        {panels.map((x, i) => (
          <button
            key={x.tab}
            role="tab"
            id={`tab-${i}`}
            aria-selected={i === active}
            aria-controls={`panel-${i}`}
            onClick={() => setActive(i)}
            className={`flex shrink-0 items-center gap-3 rounded-2xl border px-5 py-4 text-left text-sm font-semibold transition ${
              i === active ? `border-transparent bg-ink text-white` : "border-line bg-white text-ink hover:border-ink/30"
            }`}
          >
            <span className={`font-mono text-xs ${i === active ? c.textOnDark : c.text}`}><Mark i={i} /></span>
            {x.tab}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`panel-${active}`} aria-labelledby={`tab-${active}`} key={active} className="mega-fade rounded-3xl border border-line bg-white p-8 sm:p-10">
        <p className={`font-mono text-xs uppercase tracking-[0.2em] ${c.text}`}>{p.tab}</p>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight">{p.title}</h3>
        <p className={`mt-4 rounded-2xl px-5 py-4 leading-relaxed ${c.bgSoft}`}>
          <span className="font-semibold">Outcome: </span>
          {p.outcome}
        </p>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">What we define</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {p.points.map((pt) => (
            <li key={pt} className="flex gap-3 rounded-xl border border-line px-4 py-3 text-sm">
              <span className={c.text}>✦</span>
              {pt}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
