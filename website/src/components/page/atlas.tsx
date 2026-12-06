"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { MathModel, MindMapData } from "@/lib/content/atlas";

/* ───────────────────────── Mind map ───────────────────────── */

// Node anchors (percent of the map box): three branches each side of the centre.
const SLOTS = [
  { x: 15, y: 15 },
  { x: 11, y: 50 },
  { x: 15, y: 85 },
  { x: 85, y: 15 },
  { x: 89, y: 50 },
  { x: 85, y: 85 },
];

/**
 * An interactive mind map: a centre idea, six branches, and a panel that explains the
 * selected branch. Gently tours itself until the visitor picks a branch.
 */
export function MindMap({ data, tour = true }: { data: MindMapData; tour?: boolean }) {
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(!tour);
  const n = data.branches.length;
  const b = data.branches[active];

  useEffect(() => {
    if (touched || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % n), 4200);
    return () => window.clearInterval(id);
  }, [touched, n]);

  const pick = (i: number) => {
    setTouched(true);
    setActive((i + n) % n);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
      {/* desktop map */}
      <div className="relative hidden aspect-[10/7] rounded-[2rem] border border-ink/10 bg-white/70 lg:col-span-7 lg:block">
        <svg viewBox="0 0 1000 700" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {data.branches.map((br, i) => {
            const s = SLOTS[i % SLOTS.length];
            const x = s.x * 10, y = s.y * 7;
            const mid = (500 + x) / 2;
            const on = i === active;
            return (
              <path
                key={br.k}
                d={`M500,350 C${mid},350 ${mid},${y} ${x},${y}`}
                fill="none"
                stroke={on ? "#ff8a7a" : "rgb(15 42 51 / 0.14)"}
                strokeWidth={on ? 3 : 1.5}
                strokeDasharray={on ? "8 8" : undefined}
                className={on ? "atlas-flow" : undefined}
              />
            );
          })}
        </svg>
        {/* centre */}
        <div className="absolute left-1/2 top-1/2 flex h-44 w-44 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-ink p-5 text-center text-white shadow-[0_30px_60px_-30px_rgb(15_42_51/0.6)]">
          <span className="atlas-pulse absolute inset-0 rounded-full border border-coral/60" aria-hidden="true" />
          <span className="font-display text-xl leading-tight">{data.center}</span>
          <span className="mt-2 text-[11px] leading-snug text-white/60">{data.centerSub}</span>
        </div>
        {data.branches.map((br, i) => {
          const s = SLOTS[i % SLOTS.length];
          const on = i === active;
          return (
            <button
              key={br.k}
              type="button"
              onClick={() => pick(i)}
              aria-pressed={on}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
              className={`absolute w-[200px] -translate-x-1/2 -translate-y-1/2 rounded-2xl border px-4 py-3 text-left transition duration-300 ${
                on ? "scale-105 border-coral bg-coral text-ink shadow-[0_20px_40px_-20px_rgb(255_138_122/0.9)]" : "border-ink/10 bg-white text-ink hover:border-coral"
              }`}
            >
              <span className="block text-sm font-semibold leading-snug">{br.t}</span>
              <span className={`mt-1 block text-[11px] leading-snug ${on ? "text-ink/70" : "text-ink-soft"}`}>{br.leaves.join(" · ")}</span>
            </button>
          );
        })}
      </div>

      {/* mobile / tablet branch picker */}
      <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 lg:hidden">
        {data.branches.map((br, i) => (
          <button
            key={br.k}
            type="button"
            onClick={() => pick(i)}
            aria-pressed={i === active}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              i === active ? "border-coral bg-coral text-ink" : "border-ink/15 bg-white text-ink"
            }`}
          >
            {br.t}
          </button>
        ))}
      </div>

      {/* detail panel */}
      <div className="flex flex-col rounded-[2rem] border border-ink/10 bg-white p-7 sm:p-9 lg:col-span-5" aria-live="polite">
        <div className="flex items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 font-display text-lg italic text-coral-ink">
            <span className="h-2 w-2 rounded-full bg-coral" />
            {data.center}
          </p>
          <div className="flex gap-1.5">
            <button type="button" onClick={() => pick(active - 1)} aria-label="Previous branch" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 transition hover:border-coral hover:text-coral-ink">
              ←
            </button>
            <button type="button" onClick={() => pick(active + 1)} aria-label="Next branch" className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 transition hover:border-coral hover:text-coral-ink">
              →
            </button>
          </div>
        </div>
        <h3 key={b.k} className="atlas-in mt-5 font-display text-3xl leading-tight sm:text-4xl">{b.t}</h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {b.leaves.map((l) => (
            <li key={l} className="rounded-full bg-coral-soft px-3 py-1 text-xs font-semibold text-coral-ink">
              {l}
            </li>
          ))}
        </ul>
        <dl key={`${b.k}-rows`} className="atlas-in mt-6 grid gap-5">
          {b.rows.map((r) => (
            <div key={r.label} className="border-t border-ink/10 pt-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">{r.label}</dt>
              <dd className="mt-1.5 leading-relaxed">{r.text}</dd>
            </div>
          ))}
        </dl>
        {b.href && (
          <Link href={b.href} className="mt-auto inline-flex w-fit items-center gap-2 pt-7 text-sm font-semibold text-coral-ink hover:underline">
            Explore {b.t} →
          </Link>
        )}
        {!touched && <p className="mt-auto pt-6 text-xs text-ink-soft">Touring the map. Pick any branch to explore it yourself.</p>}
      </div>
    </div>
  );
}

/* ───────────────────────── Pipeline math ───────────────────────── */

const money = (v: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: v >= 1e6 ? "compact" : "standard", maximumFractionDigits: v >= 1e6 ? 1 : 0 }).format(v);
const num = (v: number) => (v >= 100 ? Math.round(v).toLocaleString("en-US") : v >= 10 ? v.toFixed(0) : v.toFixed(1));

/** A small calculator: volume × conversion rates × deal size, with the volume a target needs. */
export function PipelineMath({ m }: { m: MathModel }) {
  const [base, setBase] = useState(m.base.value);
  const [rates, setRates] = useState(m.stages.map((s) => s.rate));
  const [acv, setAcv] = useState(m.acv);
  const [target, setTarget] = useState(m.acv >= 50000 ? 1000000 : 500000);

  const vols = useMemo(() => {
    const out = [base];
    rates.forEach((r) => out.push(out[out.length - 1] * (r / 100)));
    return out;
  }, [base, rates]);
  const opps = vols[vols.length - 1];
  const pipeline = opps * acv;
  const product = rates.reduce((p, r) => p * (r / 100), 1);
  const needed = product > 0 && acv > 0 ? target / acv / product : Infinity;
  const weakest = rates.indexOf(Math.min(...rates));

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <div className="rounded-[2rem] border border-ink/10 bg-white p-7 sm:p-9 lg:col-span-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">Your inputs</p>
        <Slider label={m.base.label} value={base} min={m.base.min} max={m.base.max} step={m.base.step} onChange={setBase} display={num(base)} />
        {m.stages.map((s, i) => (
          <Slider
            key={s.label}
            label={s.label}
            hint={s.hint}
            value={rates[i]}
            min={0.5}
            max={i === 0 && s.rate < 10 ? 20 : 100}
            step={0.5}
            onChange={(v) => setRates((r) => r.map((x, j) => (j === i ? v : x)))}
            display={`${rates[i]}%`}
          />
        ))}
        <label className="mt-6 block">
          <span className="flex justify-between text-sm font-semibold">
            Average deal size <span className="text-coral-ink">{money(acv)}</span>
          </span>
          <input type="range" min={2000} max={250000} step={1000} value={acv} onChange={(e) => setAcv(+e.target.value)} className="atlas-range mt-3 w-full" />
        </label>
        <p className="mt-7 rounded-xl bg-mist px-4 py-3 text-xs leading-relaxed text-ink-soft">
          Example inputs, not benchmarks or client results. Move the sliders to your own numbers.
        </p>
      </div>

      <div className="flex flex-col rounded-[2rem] bg-ink p-7 text-white sm:p-9 lg:col-span-7">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/50">{m.title}, per month</p>
        <ol className="mt-6 grid gap-3">
          {vols.map((v, i) => {
            const w = Math.max(3, (Math.log10(v + 1) / Math.log10(vols[0] + 1)) * 100);
            const label = i === 0 ? m.base.label : m.stages[i - 1].label.split("→")[1]?.trim() ?? m.stages[i - 1].label;
            const leak = i > 0 && i - 1 === weakest;
            return (
              <li key={i}>
                <div className="flex items-baseline justify-between gap-4 text-sm">
                  <span className={leak ? "text-coral" : "text-white/70"}>
                    {label}
                    {leak && <span className="ml-2 rounded-full bg-coral/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">biggest drop</span>}
                  </span>
                  <span className="font-semibold tabular-nums">{num(v)}</span>
                </div>
                <div className="mt-1.5 h-2.5 rounded-full bg-white/10">
                  <div className={`h-full rounded-full transition-all duration-500 ${leak ? "bg-coral" : "bg-aqua"}`} style={{ width: `${w}%` }} />
                </div>
              </li>
            );
          })}
        </ol>
        <p className="mt-2 text-[11px] text-white/35">Bar length on a log scale.</p>

        <div className="mt-8 grid gap-4 border-t border-white/10 pt-7 sm:grid-cols-2">
          <div>
            <p className="font-display text-5xl tabular-nums">{num(opps)}</p>
            <p className="mt-1 text-sm text-white/60">{m.outLabel}</p>
          </div>
          <div>
            <p className="font-display text-5xl tabular-nums text-coral">{money(pipeline)}</p>
            <p className="mt-1 text-sm text-white/60">pipeline created</p>
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-white/[0.06] p-5">
          <label className="flex flex-wrap items-center gap-3 text-sm">
            To create
            <select value={target} onChange={(e) => setTarget(+e.target.value)} className="rounded-lg border border-white/20 bg-ink px-2 py-1 font-semibold text-white">
              {[250000, 500000, 1000000, 2000000, 5000000].map((t) => (
                <option key={t} value={t}>
                  {money(t)}
                </option>
              ))}
            </select>
            a month at these rates, you&apos;d need about
            <span className="font-semibold text-coral">{Number.isFinite(needed) ? num(needed) : "∞"}</span>
            {m.base.label.toLowerCase()}.
          </label>
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            Every rate multiplies the others: lift any one by a fifth and pipeline rises by a fifth. That&apos;s why we fix the leakiest stage before buying more volume.
          </p>
        </div>
      </div>
    </div>
  );
}

function Slider({
  label,
  hint,
  value,
  min,
  max,
  step,
  onChange,
  display,
}: {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
  display: string;
}) {
  return (
    <label className="mt-6 block">
      <span className="flex justify-between gap-4 text-sm font-semibold">
        {label} <span className="shrink-0 text-coral-ink">{display}</span>
      </span>
      {hint && <span className="mt-0.5 block text-xs text-ink-soft">{hint}</span>}
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} className="atlas-range mt-3 w-full" />
    </label>
  );
}

/* ───────────────────────── Maturity ladder ───────────────────────── */

/** "Where are you today?" A four-step staircase; each step shows what it looks like and the next move. */
export function MaturityLadder({ stages }: { stages: { stage: string; looks: string; next: string }[] }) {
  const [at, setAt] = useState(1);
  const s = stages[at];
  return (
    <div className="grid min-w-0 grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
      <div className="flex items-end gap-2 sm:gap-3 lg:col-span-6" role="radiogroup" aria-label="Maturity stage">
        {stages.map((st, i) => (
          <button
            key={st.stage}
            type="button"
            role="radio"
            aria-checked={i === at}
            onClick={() => setAt(i)}
            style={{ height: `${7 + i * 3.2}rem` }}
            className={`flex min-w-0 flex-1 flex-col justify-end rounded-2xl border p-2.5 text-left transition sm:p-4 ${
              i === at ? "border-coral bg-coral text-ink" : i < at ? "border-coral/30 bg-coral-soft text-ink" : "border-ink/10 bg-white text-ink hover:border-coral"
            }`}
          >
            <span className="break-words text-[12px] font-semibold leading-tight [hyphens:auto] sm:text-base">{st.stage}</span>
          </button>
        ))}
      </div>
      <div key={s.stage} className="atlas-in rounded-[2rem] border border-ink/10 bg-white p-7 sm:p-9 lg:col-span-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-soft">If this sounds like you</p>
        <p className="mt-2 text-lg leading-relaxed">{s.looks}</p>
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-coral-ink">Your next move</p>
        <p className="mt-2 font-display text-2xl leading-snug">{s.next}</p>
      </div>
    </div>
  );
}
