import { ArgumentSection } from "@/components/page/Argument";
import { ArtifactWindow } from "@/components/page/signature";
import { Wrap } from "@/components/page/blocks";
import { BookButton, Tail, Trail, type LayoutProps } from "./shared";

// Demand Generation: a "campaign room". Dark ink with coral, huge poster type, a ticker of
// buyer signals, old-playbook vs new-playbook, a horizontal signal → touch → meeting flow
// and deliverables laid out as a campaign kit.

export function Campaign(p: LayoutProps) {
  const { story: s, sig } = p;
  const ticker = [...s.signals, ...s.signals];

  return (
    <div className="bg-ink text-white">
      {/* Poster hero */}
      <section className="relative overflow-hidden pb-14 pt-32 sm:pt-40">
        <div className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-coral/25 blur-3xl" aria-hidden="true" />
        <Wrap className="relative">
          <Trail p={p} dark />
          <p className="mt-10 inline-flex items-center gap-3 text-sm font-semibold text-coral">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-coral" />
            Live campaign · {p.system.name}
          </p>
          <h1 className="head-poster rise mt-6 max-w-[16ch] text-[clamp(3rem,8vw,8.4rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.05em]">
            {s.title[0]}
            <span className="text-coral">{s.title[1]}</span>
            {s.title[2]}
          </h1>
          <div className="fade-in mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="text-lg leading-relaxed text-white/70">{s.lede}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <BookButton dark />
                <a href="#flow" className="inline-flex items-center rounded-full border border-white/25 px-7 py-4 text-sm font-semibold transition hover:border-coral hover:text-coral">
                  See the flow ↓
                </a>
              </div>
            </div>
            {sig && (
              <div className="lg:col-span-5 lg:col-start-8">
                <ArtifactWindow a={sig.artifact} color={p.system.color} />
              </div>
            )}
          </div>
        </Wrap>
      </section>

      {/* Ticker of signals */}
      <div className="overflow-hidden border-y border-white/10 bg-coral py-5 text-ink">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {ticker.map((q, i) => (
            <span key={`${q}-${i}`} className="flex items-center gap-12 font-display text-2xl italic">
              &ldquo;{q}&rdquo;
              <span className="text-ink/40">✺</span>
            </span>
          ))}
        </div>
      </div>

      {p.argument && <ArgumentSection arg={p.argument} color={p.system.color} />}

      {/* Old playbook vs new */}
      {sig && (
        <section className="py-20 sm:py-28">
          <Wrap>
            <p data-reveal className="max-w-5xl text-[clamp(2.2rem,5vw,4.8rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
              {sig.difference.manifesto[0]}
              <span className="text-coral">{sig.difference.manifesto[1]}</span>
              {sig.difference.manifesto[2]}
            </p>
            <div className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-2">
              <div className="bg-ink p-8 sm:p-10">
                <p className="head-poster text-xs font-bold uppercase tracking-[0.2em] text-white/40">Old playbook</p>
                <ul className="mt-6 grid gap-5">
                  {sig.difference.them.map((t) => (
                    <li key={t} data-reveal className="text-lg leading-snug text-white/45 line-through decoration-coral/60">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-[#16343e] p-8 sm:p-10">
                <p className="head-poster text-xs font-bold uppercase tracking-[0.2em] text-coral">New playbook</p>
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

      {/* Problems as leaks */}
      <section className="bg-white py-20 text-ink sm:py-28">
        <Wrap>
          <div data-reveal className="grid gap-8 lg:grid-cols-12">
            <h2 className="head-poster text-5xl font-extrabold leading-[0.92] tracking-[-0.045em] sm:text-6xl lg:col-span-7">
              {s.problems.title[0]}
              <span className="text-coral-ink">{s.problems.title[1]}</span>
            </h2>
            <p className="text-lg leading-relaxed text-ink-soft lg:col-span-5 lg:pt-3">{s.problems.intro}</p>
          </div>
          <ol className="mt-14 border-t-2 border-ink">
            {s.problems.items.map((it, i) => (
              <li key={it.t} data-reveal className="group grid gap-4 border-b border-ink/15 py-8 md:grid-cols-[120px_1fr_1.2fr] md:items-baseline">
                <span className="text-6xl font-extrabold leading-none tracking-tighter text-coral transition group-hover:translate-x-2">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="head-poster text-2xl font-bold tracking-tight">{it.t}</h3>
                <p className="leading-relaxed text-ink-soft">
                  <span className="mr-2 rounded-full bg-coral-soft px-2.5 py-0.5 text-xs font-semibold text-coral-ink">{it.tag}</span>
                  {it.d}
                </p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      {p.pre}
      {p.post}

      {/* Approach as a horizontal flow */}
      <section id="flow" className="py-20 sm:py-28">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <p className="head-poster text-sm font-bold uppercase tracking-[0.2em] text-coral">The flow</p>
            <h2 className="head-poster mt-4 text-5xl font-extrabold leading-[0.92] tracking-[-0.045em] sm:text-6xl">
              {s.approach.title[0]}
              <span className="text-coral">{s.approach.title[1]}</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/65">{s.approach.intro}</p>
          </div>
          <ol className="relative mt-14 grid gap-4 lg:grid-cols-4">
            <span className="absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-coral via-coral/40 to-transparent lg:block" aria-hidden="true" />
            {s.approach.steps.map((st, i) => (
              <li key={st.t} data-reveal data-reveal-delay={String(i * 90)} className="relative">
                <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-coral text-xl font-extrabold text-ink">{i + 1}</span>
                <h3 className="head-poster mt-6 text-2xl font-bold">{st.t}</h3>
                <p className="mt-3 leading-relaxed text-white/65">{st.d}</p>
                <p className="mt-5 inline-block rounded-full border border-coral/50 px-3 py-1 text-xs font-semibold text-coral">{st.out}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      {/* Deliverables as a campaign kit */}
      <section className="bg-[#16343e] py-20 sm:py-28">
        <Wrap>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="head-poster text-5xl font-extrabold tracking-[-0.045em] sm:text-6xl">
              The <span className="text-coral">kit.</span>
            </h2>
            <p className="max-w-md text-white/60">Everything we build is yours: the copy, the lists, the logic and the dashboards.</p>
          </div>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {s.deliverables.map((d, i) => (
              <article
                key={d.t}
                data-reveal
                data-reveal-delay={String((i % 4) * 70)}
                className={`flex flex-col rounded-2xl p-6 ${i === 0 ? "bg-coral text-ink sm:col-span-2 sm:row-span-2" : "bg-ink"}`}
              >
                <span className={`w-fit rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${i === 0 ? "bg-ink text-coral" : "bg-white/10 text-coral"}`}>
                  {d.format}
                </span>
                <h3 className={`mt-auto pt-10 font-bold leading-tight ${i === 0 ? "text-4xl tracking-tight" : "text-xl"}`}>{d.t}</h3>
                <p className={`mt-2 text-sm leading-relaxed ${i === 0 ? "text-ink/75" : "text-white/60"}`}>{d.d}</p>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Outcomes + fit */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <div className="grid gap-12 md:grid-cols-3">
            {s.outcomes.map((o, i) => (
              <div key={o.t} data-reveal data-reveal-delay={String(i * 80)} className="border-t-4 border-coral pt-6">
                <p className="head-poster text-3xl font-extrabold leading-tight tracking-tight">{o.t}</p>
                <p className="mt-3 leading-relaxed text-white/60">{o.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 grid gap-6 lg:grid-cols-2">
            <div data-reveal className="rounded-3xl bg-coral p-8 text-ink sm:p-10">
              <p className="head-poster text-xs font-bold uppercase tracking-[0.2em]">Run it if</p>
              <ul className="mt-5 grid gap-3">
                {s.fit.for.map((f) => (
                  <li key={f} className="flex gap-3 text-lg font-semibold leading-snug">
                    <span>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal className="rounded-3xl border border-white/15 p-8 sm:p-10">
              <p className="head-poster text-xs font-bold uppercase tracking-[0.2em] text-white/50">Skip it if</p>
              <ul className="mt-5 grid gap-3">
                {s.fit.notFor.map((f) => (
                  <li key={f} className="flex gap-3 text-lg leading-snug text-white/70">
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
