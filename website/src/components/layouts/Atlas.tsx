import type { ReactNode } from "react";
import { MaturityLadder, MindMap, PipelineMath } from "@/components/page/atlas";
import { ArtifactWindow } from "@/components/page/signature";
import { Wrap } from "@/components/page/blocks";
import { atlas } from "@/lib/content/atlas";
import { BookButton, Tail, Trail, type LayoutProps } from "./shared";

// Demand Generation: a "strategy atlas". Warm paper with a dot grid, coral as the active
// colour, and the page reads like a strategist's brief: the bet, what changed in the
// market, the whole system as an interactive map, where it breaks, the pipeline math,
// a maturity ladder, then the build and the kit.

/** Section kicker: a small map node instead of a number. */
export function Node({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p className={`inline-flex items-center gap-3 font-display text-lg italic ${dark ? "text-coral" : "text-coral-ink"}`}>
      <span className="relative flex h-4 w-4 items-center justify-center">
        <span className="absolute inset-0 rounded-full border border-coral" />
        <span className="h-1.5 w-1.5 rounded-full bg-coral" />
      </span>
      {children}
    </p>
  );
}

function Head({ kicker, title, intro, dark = false }: { kicker: string; title: [string, string]; intro?: string; dark?: boolean }) {
  return (
    <div data-reveal className="max-w-3xl">
      <Node dark={dark}>{kicker}</Node>
      <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.02em]">
        {title[0]}
        <em className={dark ? "text-coral" : "text-coral-ink"}>{title[1]}</em>
      </h2>
      {intro && <p className={`mt-5 text-lg leading-relaxed ${dark ? "text-white/65" : "text-ink-soft"}`}>{intro}</p>}
    </div>
  );
}

export function Atlas(p: LayoutProps) {
  const { story: s, sig } = p;
  const a = atlas[p.slug];
  const ticker = [...s.signals, ...s.signals];

  return (
    <div className="atlas-paper text-ink">
      {/* Hero: the brief */}
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <Wrap>
          <Trail p={p} />
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Node>Strategy brief · {p.system.name}</Node>
              <h1 className="rise mt-6 font-display text-[clamp(2.8rem,6.2vw,6.2rem)] leading-[0.98] tracking-[-0.025em]">
                {s.title[0]}
                <em className="text-coral-ink">{s.title[1]}</em>
                {s.title[2]}
              </h1>
              <p className="fade-in mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">{s.lede}</p>
              <div className="fade-in mt-9 flex flex-wrap gap-3">
                <BookButton />
                <a href="#map" className="inline-flex items-center rounded-full border border-ink/20 bg-white/70 px-7 py-4 text-sm font-semibold transition hover:border-coral hover:text-coral-ink">
                  Explore the strategy map ↓
                </a>
              </div>
            </div>
            {a && (
              <aside className="fade-in lg:col-span-5">
                <div className="overflow-hidden rounded-[2rem] border border-ink/10 bg-white shadow-[0_40px_80px_-50px_rgb(15_42_51/0.5)]">
                  <div className="flex items-center justify-between border-b border-ink/10 bg-coral-soft px-6 py-3">
                    <span className="text-xs font-semibold uppercase tracking-[0.16em] text-coral-ink">The brief</span>
                    <span className="text-xs text-ink-soft">{p.name}</span>
                  </div>
                  <dl className="divide-y divide-ink/10">
                    {[
                      ["The bet", a.thesis.bet],
                      ["The number that matters", a.thesis.metric],
                      ["When you'll know", a.thesis.horizon],
                    ].map(([k, v]) => (
                      <div key={k} className="px-6 py-5">
                        <dt className="font-display text-base italic text-coral-ink">{k}</dt>
                        <dd className="mt-1 leading-relaxed">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            )}
          </div>
        </Wrap>
      </section>

      {/* What buyers say */}
      <div className="overflow-hidden border-y border-coral/30 bg-coral-soft py-4">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {ticker.map((q, i) => (
            <span key={`${q}-${i}`} className="flex items-center gap-10 font-display text-xl italic text-coral-ink">
              &ldquo;{q}&rdquo;
              <span className="h-1.5 w-1.5 rounded-full bg-coral" />
            </span>
          ))}
        </div>
      </div>

      {/* What changed */}
      {a && (
        <section className="py-20 sm:py-28">
          <Wrap>
            <Head kicker="What changed in the market" title={["Why the old playbook ", "stopped working."]} />
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {a.shifts.map((sh, i) => (
                <article key={sh.t} data-reveal data-reveal-delay={String(i * 80)} className="flex flex-col rounded-[1.75rem] border border-ink/10 bg-white p-7">
                  <span className="h-1 w-10 rounded-full bg-coral" />
                  <h3 className="mt-6 text-xl font-semibold leading-snug">{sh.t}</h3>
                  <p className="mt-3 leading-relaxed text-ink-soft">{sh.d}</p>
                  {sh.src && <p className="mt-auto pt-6 text-xs italic text-ink-soft/80">Source: {sh.src}</p>}
                </article>
              ))}
            </div>
          </Wrap>
        </section>
      )}

      {/* The map */}
      {a && (
        <section id="map" className="scroll-mt-24 pb-20 sm:pb-28">
          <Wrap>
            <Head
              kicker="The system on one page"
              title={["Six moving parts. ", "One engine."]}
              intro="Pick any branch to see why it matters, where most teams go wrong, how we build it and the one number we watch."
            />
            <div className="mt-12">
              <MindMap data={a.map} />
            </div>
          </Wrap>
        </section>
      )}

      {/* Old playbook vs new */}
      {sig && (
        <section className="bg-ink py-20 text-white sm:py-28">
          <Wrap>
            <Node dark>The point of view</Node>
            <p data-reveal className="mt-5 max-w-5xl font-display text-[clamp(2.2rem,4.8vw,4.4rem)] leading-[1.02] tracking-[-0.02em]">
              {sig.difference.manifesto[0]}
              <em className="text-coral">{sig.difference.manifesto[1]}</em>
              {sig.difference.manifesto[2]}
            </p>
            <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-white/10 md:grid-cols-2">
              <div className="bg-ink p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">The old playbook</p>
                <ul className="mt-6 grid gap-5">
                  {sig.difference.them.map((t) => (
                    <li key={t} data-reveal className="text-lg leading-snug text-white/45 line-through decoration-coral/60">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#16343e] p-8 sm:p-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-coral">How we run it</p>
                <ul className="mt-6 grid gap-5">
                  {sig.difference.us.map((u) => (
                    <li key={u} data-reveal className="flex gap-3 text-lg font-semibold leading-snug">
                      <span className="text-coral">→</span>
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Wrap>
        </section>
      )}

      {/* Where it breaks: problems + diagnostic questions */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <Head kicker="Where it breaks" title={[s.problems.title[0], s.problems.title[1]]} intro={s.problems.intro} />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {s.problems.items.map((it, i) => (
              <article key={it.t} data-reveal data-reveal-delay={String((i % 2) * 80)} className="rounded-[1.75rem] border border-ink/10 bg-white p-7 sm:p-8">
                <span className="rounded-full bg-coral-soft px-3 py-1 text-xs font-semibold text-coral-ink">{it.tag}</span>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight">{it.t}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{it.d}</p>
                {a?.diagnostics[i] && (
                  <p className="mt-6 border-l-2 border-coral pl-4 font-display text-lg italic leading-snug">
                    <span className="not-italic text-xs font-semibold uppercase tracking-[0.14em] text-coral-ink">Ask yourself</span>
                    <br />
                    {a.diagnostics[i]}
                  </p>
                )}
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {p.pre}
      {p.post}

      {/* Pipeline math */}
      {a && (
        <section className="py-20 sm:py-28">
          <Wrap>
            <Head
              kicker="Why it matters, in numbers"
              title={["Run the math ", "on your own funnel."]}
              intro="Pipeline is volume multiplied by a chain of conversion rates. See where yours leaks, and what it would take to hit a target."
            />
            <div className="mt-12">
              <PipelineMath m={a.math} />
            </div>
          </Wrap>
        </section>
      )}

      {/* The build */}
      <section id="flow" className="bg-white py-20 sm:py-28">
        <Wrap>
          <Head kicker="How we build it" title={[s.approach.title[0], s.approach.title[1]]} intro={s.approach.intro} />
          <ol className="relative mt-14 grid gap-8 lg:grid-cols-4 lg:gap-5">
            <span className="absolute left-0 right-0 top-[11px] hidden h-px bg-gradient-to-r from-coral via-coral/40 to-transparent lg:block" aria-hidden="true" />
            {s.approach.steps.map((st, i) => (
              <li key={st.t} data-reveal data-reveal-delay={String(i * 90)} className="relative">
                <span className="relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-coral bg-white">
                  <span className="h-2 w-2 rounded-full bg-coral" />
                </span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-coral-ink">Ships: {st.out}</p>
                <h3 className="mt-2 font-display text-3xl">{st.t}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{st.d}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      {/* Maturity ladder */}
      {a && (
        <section className="py-20 sm:py-28">
          <Wrap>
            <Head kicker="Where are you today?" title={["Pick your stage. ", "See your next move."]} intro="Most teams sit one step lower than they think. The next move is always one step, not four." />
            <div className="mt-12">
              <MaturityLadder stages={a.maturity} />
            </div>
          </Wrap>
        </section>
      )}

      {/* The kit */}
      <section className="overflow-hidden bg-ink py-20 text-white sm:py-28">
        <Wrap>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Head dark kicker="What you keep" title={["The kit, ", "built in your accounts."]} intro="Everything we build is yours: the copy, the lists, the logic and the dashboards." />
              {sig && (
                <div className="mt-10">
                  <ArtifactWindow a={sig.artifact} color={p.system.color} />
                </div>
              )}
            </div>
            <div className="grid content-start gap-3 sm:grid-cols-2 lg:col-span-7">
              {s.deliverables.map((d, i) => (
                <article key={d.t} data-reveal data-reveal-delay={String((i % 2) * 70)} className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                  <span className="w-fit rounded-full bg-coral/15 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-coral">{d.format}</span>
                  <h3 className="mt-6 text-xl font-semibold">{d.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{d.d}</p>
                </article>
              ))}
            </div>
          </div>
        </Wrap>
      </section>

      {/* Outcomes + fit */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <Head kicker="What changes" title={["Less noise. ", "More pipeline you can explain."]} />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {s.outcomes.map((o, i) => (
              <div key={o.t} data-reveal data-reveal-delay={String(i * 80)} className="border-t-2 border-coral pt-6">
                <p className="font-display text-3xl leading-tight">{o.t}</p>
                <p className="mt-3 leading-relaxed text-ink-soft">{o.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-4 lg:grid-cols-2">
            <div data-reveal className="rounded-[2rem] bg-coral p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em]">A good fit if</p>
              <ul className="mt-5 grid gap-3">
                {s.fit.for.map((f) => (
                  <li key={f} className="flex gap-3 text-lg font-semibold leading-snug">
                    <span>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal className="rounded-[2rem] border border-ink/15 bg-white p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink-soft">Not the right fit if</p>
              <ul className="mt-5 grid gap-3">
                {s.fit.notFor.map((f) => (
                  <li key={f} className="flex gap-3 text-lg leading-snug text-ink-soft">
                    <span>✕</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Wrap>
      </section>

      <Tail p={p} />
    </div>
  );
}
