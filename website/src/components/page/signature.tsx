import { splash } from "@/lib/colors";
import type { Artifact, Difference } from "@/lib/content/signature";
import type { SplashColor } from "@/lib/site";
import { Wrap } from "./blocks";

const tone = {
  ok: { dot: "bg-lime", text: "text-lime-ink" },
  warn: { dot: "bg-sun", text: "text-sun-ink" },
  bad: { dot: "bg-coral", text: "text-coral-ink" },
} as const;

/** A deliverable rendered as a small app window: shows what the work produces, not a stock illustration. */
export function ArtifactWindow({ a, color }: { a: Artifact; color: SplashColor }) {
  const c = splash[color];
  return (
    <div className="relative">
      <div className={`absolute -inset-6 rounded-[2.5rem] opacity-50 blur-3xl ${c.bg}`} aria-hidden="true" />
      <figure className="artifact-tilt relative overflow-hidden text-ink rounded-[1.4rem] border border-ink/10 bg-white shadow-[0_40px_80px_-30px_rgb(15_42_51/0.45)]">
        <div className="flex items-center gap-2 border-b border-line bg-mist/80 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-coral/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-sun/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-lime/80" />
          <span className="ml-3 truncate text-xs font-medium text-ink-soft">{a.title}</span>
          <span className={`ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold ${c.bgSoft} ${c.text}`}>Example</span>
        </div>
        <div className="p-5 sm:p-6">
          <p className="font-display text-xl italic leading-snug text-ink">{a.meta}</p>
          <div className="mt-5">
            {a.kind === "bars" && (
              <ul className="grid gap-3.5">
                {a.rows.map((r) => (
                  <li key={r.a}>
                    <div className="flex items-baseline justify-between gap-4 text-sm">
                      <span className="font-medium">{r.a}</span>
                      <span className={`shrink-0 text-xs font-semibold ${tone[r.tone ?? "ok"].text}`}>{r.b}</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-line/70">
                      <div className={`bar-grow h-full rounded-full ${tone[r.tone ?? "ok"].dot}`} style={{ width: `${r.v ?? 50}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {a.kind === "checklist" && (
              <ul className="divide-y divide-line">
                {a.rows.map((r) => (
                  <li key={r.a} className="flex items-center gap-3 py-2.5 text-sm">
                    <span className={`h-2 w-2 shrink-0 rounded-full ${tone[r.tone ?? "ok"].dot}`} />
                    <span className="font-medium">{r.a}</span>
                    <span className={`ml-auto text-right text-xs font-semibold ${tone[r.tone ?? "ok"].text}`}>{r.b}</span>
                  </li>
                ))}
              </ul>
            )}
            {a.kind === "log" && (
              <ol className="relative grid gap-3 border-l border-dashed border-ink/20 pl-5">
                {a.rows.map((r) => (
                  <li key={r.a} className="relative text-sm">
                    <span className={`absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-white ${tone[r.tone ?? "ok"].dot}`} />
                    <span className="font-mono text-[11px] font-semibold text-ink-soft">{r.a}</span>
                    <p className="leading-snug">{r.b}</p>
                  </li>
                ))}
              </ol>
            )}
            {a.kind === "rules" && (
              <ul className="grid gap-3">
                {a.rows.map((r) => (
                  <li key={r.a} className="grid gap-1 rounded-xl bg-mist px-4 py-3 text-sm">
                    <p>
                      <span className={`mr-2 text-xs font-bold ${c.text}`}>IF</span>
                      {r.a}
                    </p>
                    <p className="text-ink-soft">
                      <span className="mr-2 text-xs font-bold text-ink">THEN</span>
                      {r.b}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <figcaption className={`border-t border-line px-5 py-3 text-xs font-semibold sm:px-6 ${c.text}`}>{a.foot}</figcaption>
      </figure>
    </div>
  );
}

/** "What we do differently": a manifesto line plus a paired them-vs-us contrast. */
export function DifferenceSection({ d, color }: { d: Difference; color: SplashColor }) {
  const c = splash[color];
  return (
    <section className="relative overflow-hidden bg-white py-24 text-ink sm:py-36">
      <Wrap>
        <p data-reveal className={`flex items-center gap-3 font-display text-xl italic ${c.text}`}>
          <span className="h-px w-10 bg-current" />
          What we do differently
        </p>
        <p data-reveal className="mt-8 max-w-6xl font-display text-[clamp(2.3rem,5.4vw,5.2rem)] leading-[1.02] tracking-[-0.03em]">
          {d.manifesto[0]}
          <span className={`italic ${c.text}`}>{d.manifesto[1]}</span>
          {d.manifesto[2]}
        </p>

        <div className="mt-20 hidden grid-cols-[1fr_auto_1fr] gap-x-10 border-b border-ink/15 pb-4 text-sm font-semibold md:grid">
          <span className="text-ink-soft">The usual way</span>
          <span className="w-10" />
          <span className={c.text}>How GrowthGennie does it</span>
        </div>
        <ol className="mt-10 md:mt-0">
          {d.us.map((u, i) => (
            <li
              key={u}
              data-reveal
              data-reveal-delay={String(i * 90)}
              className="grid items-center gap-3 border-b border-line py-7 md:grid-cols-[1fr_auto_1fr] md:gap-x-10"
            >
              <p className="text-lg text-ink-soft line-through decoration-coral/60 decoration-2">{d.them[i]}</p>
              <span className={`hidden h-10 w-10 items-center justify-center rounded-full text-ink md:flex ${c.bg}`} aria-hidden="true">
                →
              </span>
              <p className="font-display text-2xl leading-snug sm:text-[1.7rem]">
                <span className={`mr-2 md:hidden ${c.text}`}>→</span>
                {u}
              </p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}
