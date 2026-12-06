import { ArgumentSection } from "@/components/page/Argument";
import { ArtifactWindow } from "@/components/page/signature";
import { Wrap } from "@/components/page/blocks";
import { BookButton, Tail, Trail, type LayoutProps } from "./shared";

// Gennie Studio: a design "studio / canvas". White space, giant display type, signals as
// moodboard sticky notes, CSS mock frames (browser, phone, slide, video), the difference as
// a design critique, Brief → Concept → Craft → Launch, and deliverables as an asset shelf.

const notes = ["bg-luminous-soft rotate-[-2deg]", "bg-sun-soft rotate-[1.5deg]", "bg-coral-soft rotate-[-1deg]", "bg-lime-soft rotate-[2deg]", "bg-violet-soft rotate-[-1.5deg]"];

function Frames() {
  return (
    <div className="relative mx-auto h-[360px] w-full max-w-[520px]" aria-hidden="true">
      {/* browser */}
      <div className="absolute left-0 top-6 w-[78%] overflow-hidden rounded-xl border border-ink/10 bg-white shadow-[0_30px_60px_-30px_rgb(46_79_216/0.5)]">
        <div className="flex gap-1.5 border-b border-line bg-mist px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-coral/70" />
          <span className="h-2 w-2 rounded-full bg-sun/80" />
          <span className="h-2 w-2 rounded-full bg-lime/80" />
        </div>
        <div className="p-5">
          <div className="h-3 w-2/3 rounded-full bg-ink" />
          <div className="mt-2 h-3 w-1/2 rounded-full bg-luminous" />
          <div className="mt-4 h-2 w-5/6 rounded-full bg-line" />
          <div className="mt-1.5 h-2 w-4/6 rounded-full bg-line" />
          <div className="mt-5 h-7 w-28 rounded-full bg-luminous-ink" />
          <div className="mt-6 grid grid-cols-3 gap-2">
            <div className="h-14 rounded-lg bg-luminous-soft" />
            <div className="h-14 rounded-lg bg-sun-soft" />
            <div className="h-14 rounded-lg bg-coral-soft" />
          </div>
        </div>
      </div>
      {/* phone */}
      <div className="absolute right-0 top-0 w-[30%] rotate-[4deg] overflow-hidden rounded-[1.6rem] border-[5px] border-ink bg-white shadow-xl">
        <div className="h-44 bg-gradient-to-b from-luminous to-luminous-soft p-3">
          <div className="h-2 w-10 rounded-full bg-white/80" />
          <div className="mt-16 h-2.5 w-3/4 rounded-full bg-ink" />
          <div className="mt-1.5 h-2 w-1/2 rounded-full bg-ink/40" />
        </div>
        <div className="grid gap-1.5 p-3">
          <div className="h-2 rounded-full bg-line" />
          <div className="h-2 w-2/3 rounded-full bg-line" />
        </div>
      </div>
      {/* video */}
      <div className="absolute bottom-0 right-[8%] flex h-28 w-[42%] -rotate-[3deg] items-center justify-center rounded-xl bg-ink shadow-xl">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-luminous text-ink">▶</span>
        <span className="absolute bottom-2 left-3 right-3 h-1 rounded-full bg-white/20">
          <span className="block h-full w-1/3 rounded-full bg-luminous" />
        </span>
      </div>
      {/* slide */}
      <div className="absolute bottom-6 left-[6%] w-[36%] rotate-[2deg] rounded-lg border border-ink/10 bg-sun-soft p-3 shadow-lg">
        <div className="h-2.5 w-3/4 rounded-full bg-ink" />
        <div className="mt-3 flex items-end gap-1">
          {[40, 65, 50, 85].map((h) => (
            <span key={h} className="w-full rounded-sm bg-luminous-ink/70" style={{ height: `${h / 2.5}px` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

export function Studio(p: LayoutProps) {
  const { story: s, sig } = p;
  return (
    <div className="overflow-x-clip bg-white text-ink">
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <Wrap>
          <Trail p={p} />
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-display text-lg italic text-luminous-ink">Gennie Studio presents</p>
              <h1 className="rise mt-5 font-display text-[clamp(2.9rem,6.6vw,6.8rem)] leading-[0.93] tracking-[-0.045em]">
                {s.title[0]}
                <span className="relative inline-block italic text-luminous-ink">
                  {s.title[1]}
                  <svg className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M2 9 C 50 2, 120 2, 198 7" fill="none" stroke="#9DB4FF" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
                {s.title[2]}
              </h1>
              <p className="fade-in mt-9 max-w-2xl text-lg leading-relaxed text-ink-soft">{s.lede}</p>
              <div className="fade-in mt-9 flex flex-wrap gap-3">
                <BookButton label="Start a project" />
                <a href="#shelf" className="inline-flex items-center rounded-full border border-ink/20 px-7 py-4 text-sm font-semibold transition hover:border-luminous-ink hover:text-luminous-ink">
                  See what we make ↓
                </a>
              </div>
            </div>
            <div className="fade-in lg:col-span-5">
              <Frames />
            </div>
          </div>
        </Wrap>
      </section>

      {p.argument && <ArgumentSection arg={p.argument} color={p.system.color} />}

      {/* Signals as a moodboard */}
      <section className="bg-[#f6f7fb] py-20 sm:py-28">
        <Wrap>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
              Pinned to the <em className="text-luminous-ink">moodboard</em>
            </h2>
            <p className="max-w-sm text-ink-soft">Things clients tell us in the first call, before we&apos;ve opened Figma.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {s.signals.map((q, i) => (
              <div key={q} data-reveal data-reveal-delay={String(i * 80)} className={`relative p-6 pt-9 shadow-[0_18px_30px_-20px_rgb(15_42_51/0.4)] transition hover:rotate-0 ${notes[i % notes.length]}`}>
                <span className="absolute left-1/2 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-luminous-ink shadow" aria-hidden="true" />
                <p className="font-display text-xl leading-snug">&ldquo;{q}&rdquo;</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Difference as a design critique */}
      {sig && (
        <section className="py-20 sm:py-28">
          <Wrap className="grid gap-14 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-5">
              <p className="font-display text-[clamp(2.2rem,4.4vw,4.2rem)] leading-[1.02] tracking-[-0.035em]">
                {sig.difference.manifesto[0]}
                <em className="text-luminous-ink">{sig.difference.manifesto[1]}</em>
                {sig.difference.manifesto[2]}
              </p>
              <div className="mt-10 max-w-md">
                <ArtifactWindow a={sig.artifact} color={p.system.color} />
              </div>
            </div>
            <ol className="grid content-start gap-5 lg:col-span-7">
              {sig.difference.us.map((u, i) => (
                <li key={u} data-reveal data-reveal-delay={String(i * 80)} className="grid gap-3 rounded-3xl border border-line p-6 sm:grid-cols-2 sm:gap-6">
                  <div>
                    <p className="text-xs font-semibold text-ink-soft">Typical studio</p>
                    <p className="mt-2 leading-relaxed text-ink-soft">{sig.difference.them[i]}</p>
                  </div>
                  <div className="rounded-2xl bg-luminous-soft p-4">
                    <p className="text-xs font-semibold text-luminous-ink">Gennie Studio</p>
                    <p className="mt-2 font-semibold leading-snug">{u}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Wrap>
        </section>
      )}

      {/* Problems as critique cards */}
      <section className="bg-ink py-20 text-white sm:py-28">
        <Wrap>
          <div data-reveal className="max-w-4xl">
            <h2 className="font-display text-4xl leading-[1.02] tracking-tight sm:text-6xl">
              {s.problems.title[0]}
              <em className="text-luminous">{s.problems.title[1]}</em>
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{s.problems.intro}</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {s.problems.items.map((it, i) => (
              <article key={it.t} data-reveal data-reveal-delay={String((i % 2) * 90)} className="relative rounded-3xl bg-white/[0.04] p-8 ring-1 ring-white/10">
                <span className="absolute -right-2 -top-3 rotate-6 rounded-full bg-coral px-3 py-1 text-xs font-bold text-ink">{it.tag}</span>
                <p className="font-display text-5xl italic text-luminous/60">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 text-2xl font-semibold leading-snug">{it.t}</h3>
                <p className="mt-3 leading-relaxed text-white/60">{it.d}</p>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {p.pre}
      {p.post}

      {/* Approach: Brief → Concept → Craft → Launch */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <div data-reveal className="grid gap-8 lg:grid-cols-12">
            <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-6xl lg:col-span-7">
              {s.approach.title[0]}
              <em className="text-luminous-ink">{s.approach.title[1]}</em>
            </h2>
            <p className="text-lg leading-relaxed text-ink-soft lg:col-span-5 lg:pt-4">{s.approach.intro}</p>
          </div>
          <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-line md:grid-cols-2 lg:grid-cols-4">
            {s.approach.steps.map((st, i) => (
              <li key={st.t} data-reveal data-reveal-delay={String(i * 90)} className="flex flex-col bg-white p-7">
                <p className="font-display text-7xl leading-none text-luminous">{i + 1}</p>
                <h3 className="mt-6 text-xl font-semibold">{st.t}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-soft">{st.d}</p>
                <p className="mt-6 text-xs font-semibold text-luminous-ink">Hand-off: {st.out}</p>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      {/* Deliverables as an asset shelf */}
      <section id="shelf" className="bg-[#f6f7fb] py-20 sm:py-28">
        <Wrap>
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display text-4xl tracking-tight sm:text-5xl">
              The <em className="text-luminous-ink">asset shelf</em>
            </h2>
            <p className="max-w-sm text-ink-soft">Source files included. Everything is built on the same story and design system.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.deliverables.map((d, i) => (
              <article key={d.t} data-reveal data-reveal-delay={String((i % 3) * 80)} className="group overflow-hidden rounded-3xl border border-line bg-white transition hover:-translate-y-1">
                <div className={`flex h-32 items-end justify-between p-5 ${["bg-luminous-soft", "bg-sun-soft", "bg-coral-soft", "bg-lime-soft", "bg-violet-soft", "bg-light-aqua"][i % 6]}`}>
                  <span className="font-display text-5xl italic text-ink/15">{String(i + 1).padStart(2, "0")}</span>
                  <span className="rounded-md bg-white px-2 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-luminous-ink shadow-sm">{d.format}</span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold">{d.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{d.d}</p>
                </div>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Outcomes + fit */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <div className="grid gap-10 md:grid-cols-3">
            {s.outcomes.map((o, i) => (
              <div key={o.t} data-reveal data-reveal-delay={String(i * 80)}>
                <span className="block h-1.5 w-12 rounded-full bg-luminous" />
                <p className="mt-6 font-display text-3xl leading-tight">{o.t}</p>
                <p className="mt-3 leading-relaxed text-ink-soft">{o.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-20 grid gap-6 rounded-[2rem] bg-luminous-soft p-8 sm:p-12 lg:grid-cols-2">
            <div data-reveal>
              <p className="font-display text-2xl italic text-luminous-ink">Great brief if</p>
              <ul className="mt-5 grid gap-3">
                {s.fit.for.map((f) => (
                  <li key={f} className="flex gap-3 leading-relaxed">
                    <span className="text-luminous-ink">✦</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal>
              <p className="font-display text-2xl italic text-ink-soft">Wrong studio if</p>
              <ul className="mt-5 grid gap-3">
                {s.fit.notFor.map((f) => (
                  <li key={f} className="flex gap-3 leading-relaxed text-ink-soft">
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
