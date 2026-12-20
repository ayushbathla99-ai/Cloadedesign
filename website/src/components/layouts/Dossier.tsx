import { ArgumentSection } from "@/components/page/Argument";
import { ArtifactWindow } from "@/components/page/signature";
import { Wrap } from "@/components/page/blocks";
import { splash } from "@/lib/colors";
import { BookButton, Tail, Trail, roman, type LayoutProps } from "./shared";

// Revenue Architecture: an editorial "dossier". Cream paper, a report cover, chapters with
// roman numerals, signals as margin quotes, a redlined editor's note and stacked document sheets.

const paper = "bg-[#fbf8f1]";

function Chapter({ n, title, children }: { n: number; title: string; children?: React.ReactNode }) {
  return (
    <div data-reveal className="flex items-baseline gap-5 border-b border-ink/15 pb-5">
      <span className="font-display text-5xl italic text-lime-ink sm:text-6xl">{roman[n]}</span>
      <h2 className="font-display text-2xl italic tracking-tight sm:text-3xl">{title}</h2>
      {children && <span className="ml-auto hidden text-sm text-ink-soft sm:block">{children}</span>}
    </div>
  );
}

export function Dossier(p: LayoutProps) {
  const { story: s, sig } = p;
  const c = splash[p.system.color];
  const contents = ["What you're hearing", "The diagnosis", "Our method", "What ships", "What changes", "Is this for you"];

  return (
    <div className={`${paper} text-ink`}>
      {/* Cover */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <Wrap>
          <Trail p={p} />
          <div className="mt-10 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-4 border-y-2 border-ink py-3 text-sm">
                <span className="font-semibold">Dossier № {p.system.n}</span>
                <span className="text-ink/40">·</span>
                <span className="font-display italic">{p.system.name}</span>
                <span className="ml-auto hidden text-ink-soft sm:block">{p.name}</span>
              </div>
              <h1 className="rise mt-10 font-display text-[clamp(2.7rem,6vw,6rem)] leading-[0.98] tracking-[-0.035em]">
                {s.title[0]}
                <em className={c.text}>{s.title[1]}</em>
                {s.title[2]}
              </h1>
              <p className="fade-in mt-10 max-w-2xl text-lg leading-relaxed text-ink-soft first-letter:float-left first-letter:mr-3 first-letter:font-display first-letter:text-7xl first-letter:leading-[0.8] first-letter:text-ink">
                {s.lede}
              </p>
              <div className="fade-in mt-10 flex flex-wrap items-center gap-6">
                <BookButton />
                <a href="#method" className="text-sm font-semibold underline decoration-lime decoration-2 underline-offset-4">
                  Read the method
                </a>
              </div>
            </div>
            <aside className="fade-in lg:col-span-4">
              <div className="border border-ink/20 bg-white/70 p-7">
                <p className="font-display text-xl italic">Contents</p>
                <ol className="mt-5 grid gap-3 text-sm">
                  {contents.map((t, i) => (
                    <li key={t} className="flex items-baseline gap-3 border-b border-dotted border-ink/25 pb-2">
                      <span className="w-7 font-display italic text-lime-ink">{roman[i]}</span>
                      {t}
                    </li>
                  ))}
                </ol>
              </div>
              {sig && (
                <div className="mt-10">
                  <ArtifactWindow a={sig.artifact} color={p.system.color} />
                </div>
              )}
            </aside>
          </div>
        </Wrap>
      </section>

      {p.argument && <ArgumentSection arg={p.argument} color={p.system.color} />}

      {/* I. Signals as margin quotes */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <Chapter n={0} title="What you're hearing">in your own words</Chapter>
          <div className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {s.signals.map((q, i) => (
              <blockquote key={q} data-reveal data-reveal-delay={String(i * 80)} className="border-l-4 border-lime pl-6">
                <p className="font-display text-2xl leading-snug sm:text-3xl">&ldquo;{q}&rdquo;</p>
              </blockquote>
            ))}
          </div>
        </Wrap>
      </section>

      {/* Editor's note: the difference as redline edits */}
      {sig && (
        <section className="border-y border-ink/10 bg-white py-20 sm:py-28">
          <Wrap className="grid gap-12 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-5">
              <p className="font-display text-lg italic text-lime-ink">Editor&apos;s note</p>
              <p className="mt-5 font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl">
                {sig.difference.manifesto[0]}
                <em className="text-lime-ink">{sig.difference.manifesto[1]}</em>
                {sig.difference.manifesto[2]}
              </p>
            </div>
            <ol className="grid gap-6 lg:col-span-7">
              {sig.difference.us.map((u, i) => (
                <li key={u} data-reveal data-reveal-delay={String(i * 80)} className="border-b border-ink/10 pb-6">
                  <del className="block text-ink-soft decoration-coral decoration-2">{sig.difference.them[i]}</del>
                  <ins className="mt-2 block bg-lime-soft px-2 py-1 font-display text-2xl leading-snug no-underline">{u}</ins>
                </li>
              ))}
            </ol>
          </Wrap>
        </section>
      )}

      {p.pre}

      {/* II. Diagnosis */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <Chapter n={1} title="The diagnosis" />
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-5">
              <h3 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">
                {s.problems.title[0]}
                <em className="text-lime-ink">{s.problems.title[1]}</em>
              </h3>
              <p className="mt-6 leading-relaxed text-ink-soft">{s.problems.intro}</p>
            </div>
            <ol className="lg:col-span-7 lg:columns-2 lg:gap-10">
              {s.problems.items.map((it, i) => (
                <li key={it.t} data-reveal className="mb-10 break-inside-avoid">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
                    § {i + 1} · {it.tag}
                  </p>
                  <h4 className="mt-2 text-xl font-semibold leading-snug">{it.t}</h4>
                  <p className="mt-2 leading-relaxed text-ink-soft">{it.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </Wrap>
      </section>

      {p.post}

      {/* III. Method as a journal timeline */}
      <section id="method" className="bg-ink py-20 text-white sm:py-28">
        <Wrap>
          <div data-reveal className="flex items-baseline gap-5 border-b border-white/20 pb-5">
            <span className="font-display text-5xl italic text-lime sm:text-6xl">III</span>
            <h2 className="font-display text-2xl italic sm:text-3xl">Our method</h2>
          </div>
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-4">
              <h3 className="font-display text-4xl leading-tight sm:text-5xl">
                {s.approach.title[0]}
                <em className="text-lime">{s.approach.title[1]}</em>
              </h3>
              <p className="mt-6 leading-relaxed text-white/65">{s.approach.intro}</p>
            </div>
            <ol className="relative border-l border-white/20 lg:col-span-8">
              {s.approach.steps.map((st, i) => (
                <li key={st.t} data-reveal data-reveal-delay={String(i * 80)} className="relative pb-12 pl-10 last:pb-0">
                  <span className="absolute -left-[9px] top-1 h-4 w-4 rounded-full border-2 border-lime bg-ink" />
                  <p className="font-display text-sm italic text-white/50">Entry {i + 1}</p>
                  <h4 className="mt-1 text-2xl font-semibold">{st.t}</h4>
                  <p className="mt-3 max-w-2xl leading-relaxed text-white/70">{st.d}</p>
                  <p className="mt-4 inline-flex -rotate-1 border-2 border-lime px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-lime">
                    Output · {st.out}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Wrap>
      </section>

      {/* IV. Deliverables as document sheets */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <Chapter n={3} title="What ships">{s.deliverables.length} documents, all yours</Chapter>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {s.deliverables.map((d, i) => (
              <article
                key={d.t}
                data-reveal
                data-reveal-delay={String((i % 3) * 80)}
                className="relative bg-white p-7 shadow-[6px_6px_0_0_rgb(15_42_51/0.08),12px_12px_0_0_rgb(15_42_51/0.05)] [clip-path:polygon(0_0,calc(100%-28px)_0,100%_28px,100%_100%,0_100%)]"
              >
                <span className="absolute right-0 top-0 h-7 w-7 bg-lime-soft" aria-hidden="true" />
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lime-ink">{d.format}</p>
                <h3 className="mt-6 font-display text-2xl leading-snug">{d.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{d.d}</p>
                <p className="mt-8 border-t border-dashed border-ink/20 pt-3 text-xs text-ink-soft">
                  Sheet {String(i + 1).padStart(2, "0")} of {String(s.deliverables.length).padStart(2, "0")}
                </p>
              </article>
            ))}
          </div>
        </Wrap>
      </section>

      {/* V. Outcomes as pull quotes */}
      <section className="border-t border-ink/10 bg-white py-20 sm:py-28">
        <Wrap>
          <Chapter n={4} title="What changes" />
          <div className="mt-12 grid gap-12 md:grid-cols-3">
            {s.outcomes.map((o, i) => (
              <figure key={o.t} data-reveal data-reveal-delay={String(i * 90)}>
                <span className="font-display text-7xl leading-none text-lime" aria-hidden="true">&ldquo;</span>
                <p className="font-display text-3xl leading-tight">{o.t}</p>
                <figcaption className="mt-4 leading-relaxed text-ink-soft">{o.d}</figcaption>
              </figure>
            ))}
          </div>
        </Wrap>
      </section>

      {/* VI. Fit as a letter */}
      <section className="py-20 sm:py-28">
        <Wrap>
          <Chapter n={5} title="Is this for you" />
          <div data-reveal className="mx-auto mt-12 max-w-3xl border border-ink/15 bg-white p-8 sm:p-14">
            <p className="font-display text-2xl italic">A note before you book,</p>
            <p className="mt-6 leading-relaxed text-ink-soft">This is a good fit if:</p>
            <ul className="mt-4 grid gap-3">
              {s.fit.for.map((f) => (
                <li key={f} className="flex gap-3 text-lg leading-relaxed">
                  <span className="text-lime-ink">✓</span>
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-8 leading-relaxed text-ink-soft">It probably isn&apos;t, if:</p>
            <ul className="mt-4 grid gap-3">
              {s.fit.notFor.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed text-ink-soft">
                  <span className="text-coral-ink">✕</span>
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-10 font-display text-xl italic">The GrowthGennie team</p>
          </div>
        </Wrap>
      </section>

      <Tail p={p} />
    </div>
  );
}
