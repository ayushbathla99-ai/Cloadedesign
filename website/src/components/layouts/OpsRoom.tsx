import { ArgumentSection } from "@/components/page/Argument";
import { ArtifactWindow } from "@/components/page/signature";
import { Wrap } from "@/components/page/blocks";
import { BookButton, Tail, Trail, type LayoutProps } from "./shared";

// Agentic Operations: an "ops room". Deep Tide surfaces with aqua glow, signals as a Slack
// channel, problems as a stuck task queue, the difference as a before/after run log, the
// approach as a connected node graph and deliverables as an agent spec file.

const people = ["AM", "JR", "SK", "TL", "PN", "DW"];

export function OpsRoom(p: LayoutProps) {
  const { story: s, sig } = p;
  const channel = p.slug.replace(/-/g, "_").split("_").slice(0, 2).join("_");

  return (
    <div className="bg-abyss text-white">
      {/* Hero with terminal status */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(rgb(133_206_209/0.35)_1px,transparent_1px)] [background-size:22px_22px]" aria-hidden="true" />
        <div className="pointer-events-none absolute -left-32 top-0 h-[30rem] w-[30rem] rounded-full bg-aqua/20 blur-3xl" aria-hidden="true" />
        <Wrap className="relative">
          <Trail p={p} dark />
          <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-3 rounded-full border border-aqua/30 bg-aqua/10 px-4 py-1.5 font-mono text-xs text-glow">
                <span className="h-2 w-2 animate-pulse rounded-full bg-lime" />
                {p.system.name} · agents online
              </p>
              <h1 className="head-sans rise mt-8 text-[clamp(2.6rem,5.4vw,5.4rem)] font-semibold leading-[0.97] tracking-[-0.045em]">
                {s.title[0]}
                <span className="font-display italic text-glow">{s.title[1]}</span>
                {s.title[2]}
              </h1>
              <p className="fade-in mt-8 max-w-2xl text-lg leading-relaxed text-white/70">{s.lede}</p>
              <div className="fade-in mt-9 flex flex-wrap gap-3">
                <BookButton dark />
                <a href="#graph" className="inline-flex items-center rounded-full border border-white/25 px-7 py-4 text-sm font-semibold transition hover:border-aqua hover:text-glow">
                  How we ship agents ↓
                </a>
              </div>
            </div>
            <div className="fade-in lg:col-span-5">{sig && <ArtifactWindow a={sig.artifact} color={p.system.color} />}</div>
          </div>
        </Wrap>
      </section>

      {p.argument && <ArgumentSection arg={p.argument} color={p.system.color} />}

      {/* Signals as a Slack channel */}
      <section className="border-t border-white/10 py-20 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-4">
            <p className="font-display text-lg italic text-glow">Sound familiar?</p>
            <h2 className="head-sans mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">What your team says in Slack every week.</h2>
          </div>
          <div data-reveal className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d4b54] lg:col-span-8">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3 text-sm">
              <span className="font-semibold"># {channel}</span>
              <span className="text-white/40">· {s.signals.length} unread</span>
            </div>
            <ul className="grid gap-5 p-5 sm:p-6">
              {s.signals.map((q, i) => (
                <li key={q} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-aqua/20 text-xs font-bold text-glow">{people[i % people.length]}</span>
                  <div>
                    <p className="text-xs text-white/40">
                      <span className="font-semibold text-white/80">{["Sales lead", "RevOps", "AE", "Marketing", "CS lead", "Founder"][i % 6]}</span> · {9 + i}:{i % 2 ? "42" : "07"} AM
                    </p>
                    <p className="mt-1 leading-relaxed text-white/85">{q}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Wrap>
      </section>

      {/* Problems as a stuck task queue */}
      <section className="bg-[#08333a] py-20 sm:py-28">
        <Wrap>
          <div data-reveal className="grid gap-8 lg:grid-cols-12">
            <h2 className="head-sans text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:col-span-7">
              {s.problems.title[0]}
              <span className="font-display italic text-glow">{s.problems.title[1]}</span>
            </h2>
            <p className="leading-relaxed text-white/65 lg:col-span-5">{s.problems.intro}</p>
          </div>
          <div data-reveal className="mt-12 overflow-hidden rounded-2xl border border-white/10">
            <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-5 py-3 font-mono text-xs text-white/50">
              <span>queue / manual-work</span>
              <span>{s.problems.items.length} stuck</span>
            </div>
            {s.problems.items.map((it, i) => (
              <div key={it.t} className="grid gap-2 border-b border-white/5 px-5 py-5 last:border-b-0 md:grid-cols-[110px_1fr_1.3fr] md:items-baseline md:gap-6">
                <span className="w-fit rounded-md bg-coral/15 px-2 py-1 font-mono text-[11px] font-semibold text-coral">{it.tag}</span>
                <span className="font-semibold">
                  <span className="mr-2 font-mono text-xs text-white/35">task_{String(i + 1).padStart(3, "0")}</span>
                  {it.t}
                </span>
                <span className="leading-relaxed text-white/60">{it.d}</span>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Difference as a run log */}
      {sig && (
        <section className="py-20 sm:py-28">
          <Wrap>
            <p data-reveal className="max-w-5xl text-[clamp(2.2rem,4.8vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
              {sig.difference.manifesto[0]}
              <span className="font-display italic text-glow">{sig.difference.manifesto[1]}</span>
              {sig.difference.manifesto[2]}
            </p>
            <ol className="mt-14 grid gap-4 md:grid-cols-2">
              {sig.difference.us.map((u, i) => (
                <li key={u} data-reveal data-reveal-delay={String((i % 2) * 90)} className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                  <p className="font-mono text-xs text-white/40">before</p>
                  <p className="mt-1 text-white/50 line-through decoration-coral/60">{sig.difference.them[i]}</p>
                  <p className="mt-5 font-mono text-xs text-glow">with GrowthGennie</p>
                  <p className="mt-1 text-lg font-semibold leading-snug">{u}</p>
                </li>
              ))}
            </ol>
          </Wrap>
        </section>
      )}

      {p.pre}
      {p.post}

      {/* Approach as a node graph */}
      <section id="graph" className="border-t border-white/10 py-20 sm:py-28">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <p className="font-display text-lg italic text-glow">Build path</p>
            <h2 className="head-sans mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              {s.approach.title[0]}
              <span className="font-display italic text-glow">{s.approach.title[1]}</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/65">{s.approach.intro}</p>
          </div>
          <ol className="mt-14 grid gap-6 lg:grid-cols-4 lg:gap-0">
            {s.approach.steps.map((st, i) => (
              <li key={st.t} data-reveal data-reveal-delay={String(i * 100)} className="relative lg:pr-8">
                {i < s.approach.steps.length - 1 && (
                  <span className="absolute left-12 right-0 top-6 hidden border-t-2 border-dashed border-aqua/40 lg:block" aria-hidden="true" />
                )}
                <span className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-aqua/50 bg-abyss font-mono text-sm text-glow shadow-[0_0_30px_rgb(133_206_209/0.35)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="head-sans mt-6 text-xl font-semibold">{st.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{st.d}</p>
                <p className="mt-4 font-mono text-xs text-glow">→ {st.out}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      {/* Deliverables as an agent spec file */}
      <section className="bg-[#08333a] py-20 sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-4">
            <p className="font-display text-lg italic text-glow">What ships</p>
            <h2 className="head-sans mt-4 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Specs you can read, code you own.</h2>
            <p className="mt-6 leading-relaxed text-white/60">Every agent and workflow ships with a written spec, an owner and an off switch. Nothing runs that your team can&apos;t explain.</p>
          </div>
          <div data-reveal className="overflow-hidden rounded-2xl border border-white/10 bg-[#061f24] font-mono text-sm lg:col-span-8">
            <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3 text-xs text-white/50">
              <span className="h-2.5 w-2.5 rounded-full bg-coral/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-sun/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-lime/70" />
              <span className="ml-3">{p.slug}.spec.yaml</span>
            </div>
            <ol className="p-5 leading-relaxed sm:p-6">
              {s.deliverables.map((d, i) => (
                <li key={d.t} className="grid grid-cols-[28px_1fr] gap-3 py-2">
                  <span className="text-right text-white/25">{i + 1}</span>
                  <p>
                    <span className="text-glow">{d.t.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "")}</span>
                    <span className="text-white/40">:</span> <span className="text-lime">&quot;{d.format}&quot;</span>
                    <span className="block pl-4 font-sans text-[13px] text-white/55"># {d.d}</span>
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Wrap>
      </section>

      {/* Outcomes + fit */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <div className="grid gap-4 md:grid-cols-3">
            {s.outcomes.map((o, i) => (
              <div key={o.t} data-reveal data-reveal-delay={String(i * 80)} className="rounded-2xl border border-aqua/20 bg-aqua/[0.06] p-7">
                <span className="font-mono text-xs text-lime">● running</span>
                <p className="mt-4 text-2xl font-semibold leading-snug">{o.t}</p>
                <p className="mt-3 leading-relaxed text-white/60">{o.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-2">
            <div data-reveal>
              <p className="font-display text-xl italic text-glow">Ready for agents if</p>
              <ul className="mt-5 grid gap-3">
                {s.fit.for.map((f) => (
                  <li key={f} className="flex gap-3 leading-relaxed text-white/85">
                    <span className="text-lime">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal>
              <p className="font-display text-xl italic text-white/50">Not yet if</p>
              <ul className="mt-5 grid gap-3">
                {s.fit.notFor.map((f) => (
                  <li key={f} className="flex gap-3 leading-relaxed text-white/55">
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
