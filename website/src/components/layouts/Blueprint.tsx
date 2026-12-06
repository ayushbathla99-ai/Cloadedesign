import { ArgumentSection } from "@/components/page/Argument";
import { ArtifactWindow } from "@/components/page/signature";
import { Wrap } from "@/components/page/blocks";
import { BookButton, Tail, Trail, type LayoutProps } from "./shared";

// Revenue Operations: a technical "blueprint". Graph-paper grid, a spec header, signals as
// support tickets, problems as a diagnostic table, the difference as a code diff, the
// approach as a phased Gantt, deliverables as a spec sheet and fit as requirements.

const grid =
  "bg-[#f5f4fc] [background-image:linear-gradient(rgb(90_72_200/0.07)_1px,transparent_1px),linear-gradient(90deg,rgb(90_72_200/0.07)_1px,transparent_1px)] [background-size:32px_32px]";

function SectionHead({ id, title, note }: { id: string; title: string; note?: string }) {
  return (
    <div data-reveal className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-violet-ink/70 pb-4">
      <div className="flex items-baseline gap-4">
        <span className="rounded bg-violet-ink px-2 py-1 font-mono text-xs font-semibold text-white">{id}</span>
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {note && <p className="font-mono text-xs text-violet-ink">{note}</p>}
    </div>
  );
}

export function Blueprint(p: LayoutProps) {
  const { story: s, sig } = p;
  const code = p.slug.split("-").map((w) => w[0]).join("").toUpperCase();
  const span = s.approach.steps.length;

  return (
    <div className="bg-white text-ink">
      {/* Spec header */}
      <section className={`${grid} relative overflow-hidden pb-16 pt-32 sm:pt-40`}>
        <Wrap>
          <Trail p={p} />
          <div className="mt-8 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3 rounded-full border border-violet-ink/30 bg-white px-4 py-1.5 font-mono text-xs font-semibold text-violet-ink">
                <span className="h-2 w-2 rounded-full bg-violet" />
                SPEC-{p.system.n} / {code} · {p.system.name}
              </p>
              <h1 className="rise mt-8 text-[clamp(2.6rem,5.4vw,5.2rem)] font-semibold leading-[0.97] tracking-[-0.045em]">
                {s.title[0]}
                <span className="text-violet-ink underline decoration-violet decoration-[0.12em] underline-offset-[0.12em]">{s.title[1]}</span>
                {s.title[2]}
              </h1>
              <p className="fade-in mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">{s.lede}</p>
              <div className="fade-in mt-9 flex flex-wrap gap-3">
                <BookButton />
                <a href="#spec" className="inline-flex items-center rounded-full border border-ink/25 bg-white px-7 py-4 text-sm font-semibold transition hover:border-violet-ink hover:text-violet-ink">
                  Read the spec ↓
                </a>
              </div>
            </div>
            <div className="fade-in lg:col-span-5">
              <dl className="grid grid-cols-2 border border-violet-ink/30 bg-white text-sm">
                {[
                  ["Service", p.name],
                  ["System", p.system.name],
                  ["Phases", `${span}`],
                  ["Built in", p.system.tools.slice(0, 3).join(", ")],
                ].map(([k, v]) => (
                  <div key={k} className="border-b border-r border-violet-ink/15 p-4 [&:nth-child(2n)]:border-r-0 [&:nth-last-child(-n+2)]:border-b-0">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-violet-ink">{k}</dt>
                    <dd className="mt-1 font-semibold">{v}</dd>
                  </div>
                ))}
              </dl>
              {sig && (
                <div className="mt-8">
                  <ArtifactWindow a={sig.artifact} color={p.system.color} />
                </div>
              )}
            </div>
          </div>
        </Wrap>
      </section>

      {p.argument && <ArgumentSection arg={p.argument} color={p.system.color} />}

      {/* Signals as support tickets */}
      <section className="py-20 sm:py-24">
        <Wrap>
          <SectionHead id="01" title="Tickets your team keeps filing" note={`${s.signals.length} open · unassigned`} />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {s.signals.map((q, i) => (
              <article key={q} data-reveal data-reveal-delay={String(i * 70)} className="rounded-xl border border-ink/10 bg-mist p-5">
                <div className="flex items-center gap-3 font-mono text-xs text-ink-soft">
                  <span className="font-semibold text-ink">#{1040 + i * 7}</span>
                  <span className="rounded-full bg-coral-soft px-2 py-0.5 font-semibold text-coral-ink">Open</span>
                  <span className="ml-auto">reported by sales</span>
                </div>
                <p className="mt-3 text-lg leading-snug">{q}</p>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Difference as a diff */}
      {sig && (
        <section className="bg-ink py-20 text-white sm:py-28">
          <Wrap>
            <p data-reveal className="max-w-5xl text-[clamp(2rem,4.4vw,4rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              {sig.difference.manifesto[0]}
              <span className="text-violet">{sig.difference.manifesto[1]}</span>
              {sig.difference.manifesto[2]}
            </p>
            <div data-reveal className="mt-14 overflow-hidden rounded-2xl border border-white/10 bg-[#0a1f26]">
              <div className="flex items-center gap-3 border-b border-white/10 px-5 py-3 font-mono text-xs text-white/50">
                <span>how-revops-gets-built.diff</span>
                <span className="ml-auto text-coral">−{sig.difference.them.length}</span>
                <span className="text-lime">+{sig.difference.us.length}</span>
              </div>
              <ol className="divide-y divide-white/5 text-[15px] leading-relaxed">
                {sig.difference.us.map((u, i) => (
                  <li key={u}>
                    <p className="flex gap-4 bg-coral/10 px-5 py-3 text-white/60">
                      <span className="w-4 shrink-0 font-mono text-coral">−</span>
                      {sig.difference.them[i]}
                    </p>
                    <p className="flex gap-4 bg-lime/10 px-5 py-3 text-white">
                      <span className="w-4 shrink-0 font-mono text-lime">+</span>
                      {u}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Wrap>
        </section>
      )}

      {p.pre}

      {/* Problems as a diagnostic table */}
      <section className={`${grid} py-20 sm:py-28`}>
        <Wrap>
          <SectionHead id="02" title={`${s.problems.title[0]}${s.problems.title[1]}`} />
          <p data-reveal className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">{s.problems.intro}</p>
          <div data-reveal className="mt-10 overflow-hidden rounded-2xl border border-violet-ink/20 bg-white">
            <div className="hidden grid-cols-[90px_1fr_1.4fr_140px] gap-6 border-b border-violet-ink/20 bg-violet-soft px-6 py-3 font-mono text-[11px] uppercase tracking-[0.14em] text-violet-ink md:grid">
              <span>ID</span>
              <span>Symptom</span>
              <span>What&apos;s really happening</span>
              <span>Class</span>
            </div>
            {s.problems.items.map((it, i) => (
              <div key={it.t} className="grid gap-2 border-b border-line px-6 py-5 last:border-b-0 md:grid-cols-[90px_1fr_1.4fr_140px] md:gap-6">
                <span className="font-mono text-sm font-semibold text-violet-ink">D-{String(i + 1).padStart(2, "0")}</span>
                <span className="font-semibold">{it.t}</span>
                <span className="leading-relaxed text-ink-soft">{it.d}</span>
                <span>
                  <span className="rounded-full bg-violet-soft px-3 py-1 text-xs font-semibold text-violet-ink">{it.tag}</span>
                </span>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {p.post}

      {/* Approach as phased Gantt */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <SectionHead id="03" title={`${s.approach.title[0]}${s.approach.title[1]}`} note="Phases overlap on purpose" />
          <p data-reveal className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-soft">{s.approach.intro}</p>
          <ol className="mt-10 grid gap-3">
            {s.approach.steps.map((st, i) => {
              const left = (i / span) * 100;
              const width = Math.min(100 - left, (1.6 / span) * 100);
              return (
                <li key={st.t} data-reveal data-reveal-delay={String(i * 70)} className="grid gap-4 rounded-2xl border border-line p-5 lg:grid-cols-[1.1fr_1.6fr] lg:items-center">
                  <div>
                    <p className="font-mono text-xs text-violet-ink">Phase {i + 1}</p>
                    <h3 className="mt-1 text-xl font-semibold">{st.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{st.d}</p>
                  </div>
                  <div>
                    <div className="relative h-10 rounded-lg bg-mist">
                      <div className="absolute inset-y-1.5 flex items-center rounded-md bg-violet px-3 text-xs font-semibold text-ink" style={{ left: `${left}%`, width: `${width}%` }}>
                        <span className="truncate">{st.out}</span>
                      </div>
                    </div>
                    <p className="mt-2 text-xs text-ink-soft lg:hidden">Output: {st.out}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </Wrap>
      </section>

      {/* Deliverables as spec sheet */}
      <section id="spec" className={`${grid} py-20 sm:py-28`}>
        <Wrap>
          <SectionHead id="04" title="Bill of materials" note="Everything is built in your accounts" />
          <div data-reveal className="mt-10 overflow-hidden rounded-2xl border border-violet-ink/20 bg-white">
            {s.deliverables.map((d, i) => (
              <div key={d.t} className="grid gap-2 border-b border-line px-6 py-5 last:border-b-0 sm:grid-cols-[60px_1fr_1.6fr_130px] sm:items-baseline sm:gap-6">
                <span className="font-mono text-sm text-ink-soft">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-semibold">{d.t}</span>
                <span className="text-sm leading-relaxed text-ink-soft">{d.d}</span>
                <span className="font-mono text-xs font-semibold text-violet-ink sm:text-right">{d.format}</span>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Outcomes as acceptance criteria + fit as requirements */}
      <section className="py-20 sm:py-28">
        <Wrap className="grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHead id="05" title="Acceptance criteria" />
            <ul className="mt-8 grid gap-5">
              {s.outcomes.map((o) => (
                <li key={o.t} data-reveal className="flex gap-4">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-violet text-xs font-bold text-ink">✓</span>
                  <div>
                    <p className="text-lg font-semibold">{o.t}</p>
                    <p className="mt-1 leading-relaxed text-ink-soft">{o.d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHead id="06" title="Requirements" />
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-violet-ink">In scope when</p>
            <ul className="mt-3 grid gap-3">
              {s.fit.for.map((f) => (
                <li key={f} data-reveal className="flex gap-3 leading-relaxed">
                  <span className="text-violet-ink">▸</span>
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-ink-soft">Out of scope when</p>
            <ul className="mt-3 grid gap-3">
              {s.fit.notFor.map((f) => (
                <li key={f} data-reveal className="flex gap-3 leading-relaxed text-ink-soft">
                  <span>–</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </section>

      <Tail p={p} />
    </div>
  );
}
