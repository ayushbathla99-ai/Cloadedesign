import Mark from "@/components/Mark";
import type { Metadata } from "next";
import { FaqSection, FormCta, H2, Label, Marquee, PageHero, Wrap } from "@/components/page/blocks";
import { Placeholder } from "@/components/ui";
import { splash } from "@/lib/colors";
import { howFaqs, oldVsNew, phases, principles } from "@/lib/content/company";
import type { SplashColor } from "@/lib/site";

export const metadata: Metadata = {
  title: "How We Work",
  description: "Diagnose, Architect, Build, Execute, Compound: the five-phase GrowthGennie engagement, with AI built into every phase.",
};

const phaseColors: SplashColor[] = ["lime", "violet", "sun", "coral", "aqua"];

export default function HowWeWork() {
  return (
    <>
      <PageHero
        kicker="How we work"
        title={["We don't start with solutions. ", "We start with your revenue problem."]}
        lede="Most agencies skip the most important step: understanding what's actually broken before recommending anything. Every engagement follows the same architecture. Diagnose the problem, design the system, build it end to end, run it with you, and make it smarter every week."
        secondary={{ href: "#phases", label: "Explore the five phases ↓" }}
      />
      <Marquee items={phases.map((p) => p.name)} />

      {/* five phases */}
      <section id="phases" className="bg-white py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label>The five phases</Label>
            <H2 title={["Diagnose. Architect. Build. ", "Execute. Compound."]} className="mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Not rigid stages: a living system that adapts as we learn, with AI powering every phase. Here&apos;s what we do, what we look at and what you walk away with.
            </p>
          </div>
          <ol className="mt-16 grid gap-6">
            {phases.map((p, i) => {
              const c = splash[phaseColors[i]];
              return (
                <li key={p.n} data-reveal className="grid gap-8 rounded-[2rem] border border-line bg-mist p-7 sm:p-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className={`rounded-full px-3 py-1 font-mono text-xs font-semibold text-ink ${c.bg}`}>Phase {p.n}</span>
                      <span className={`font-mono text-xs uppercase tracking-[0.2em] ${c.text}`}>{p.name}</span>
                    </div>
                    <h3 className="mt-6 text-3xl font-semibold leading-tight tracking-tight">{p.title}</h3>
                    <p className="mt-4 leading-relaxed text-ink-soft">{p.body}</p>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
                    <div className="rounded-3xl bg-white p-6">
                      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">What we look at</p>
                      <ul className="mt-4 grid gap-2.5">
                        {p.audit.map((a) => (
                          <li key={a} className="flex gap-2.5 text-sm">
                            <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${c.bg}`} />
                            {a}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-3xl bg-ink p-6 text-white">
                      <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${c.textOnDark}`}>What you walk away with</p>
                      <ul className="mt-4 grid gap-2.5">
                        {p.deliverables.map((d) => (
                          <li key={d} className="flex gap-2.5 text-sm text-white/85">
                            <span className={c.textOnDark}>✓</span>
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          <p className="mt-8 text-center text-lg">
            It always starts at <span className="accent text-gradient">Phase 01.</span> The diagnosis is the one step we never compromise on.
          </p>
        </Wrap>
      </section>

      {/* old vs new */}
      <section className="relative overflow-hidden bg-abyss py-24 text-white sm:py-32">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <Wrap className="relative">
          <div data-reveal className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-glow">Why this architecture exists</p>
            <h2 className="mt-5 text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-5xl">
              The old agency model is <span className="accent text-gradient-dark">broken at the foundation.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/65">
              Traditional agencies start with their service menu, fit your business in and hand you activity reports instead of revenue outcomes. The result is a stack full of tools and a strategy no one owns.
            </p>
          </div>
          <div className="mt-14 overflow-hidden rounded-3xl border border-white/10">
            <div className="grid grid-cols-2 bg-white/5 font-mono text-[11px] uppercase tracking-[0.2em]">
              <p className="p-5 text-white/50">How traditional agencies work</p>
              <p className="p-5 text-glow">The GrowthGennie architecture</p>
            </div>
            {oldVsNew.map(([a, b]) => (
              <div key={a} data-reveal className="grid grid-cols-2 border-t border-white/10">
                <p className="p-5 text-sm text-white/50 line-through decoration-white/25 sm:text-base">{a}</p>
                <p className="border-l border-white/10 p-5 text-sm sm:text-base">{b}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* principles */}
      <section className="bg-mist py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label>What we believe</Label>
            <H2 title={["The principles behind ", "every engagement."]} className="mt-5" />
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {principles.map((p, i) => (
              <div key={p.t} data-reveal data-reveal-delay={String((i % 3) * 70)} className="rounded-3xl border border-line bg-white p-7">
                <span className="font-mono text-xs text-aqua-700"><Mark i={i} /></span>
                <h3 className="mt-4 text-xl font-semibold">{p.t}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{p.d}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* team */}
      <section className="bg-white py-24 text-ink sm:py-28">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label>The team</Label>
            <H2 title={["Strategy, demand and RevOps ", "under one roof."]} className="mt-5" />
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              ["Growth team · Strategy", "Builds the revenue architecture and owns the diagnosis."],
              ["Marketing team · Demand & performance", "Runs inbound, outbound, ABM and content as one motion."],
              ["RevOps team · CRM & architecture", "Builds the CRM, data and automation backbone."],
            ].map(([t, d]) => (
              <div key={t} className="rounded-3xl border border-line bg-mist p-7">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-aqua-700">{t}</p>
                <p className="mt-4 leading-relaxed text-ink-soft">{d}</p>
                <p className="mt-6 text-sm">
                  <Placeholder label="Add team bios">Team members, experience and certifications</Placeholder>
                </p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <FaqSection items={howFaqs} title={["What people ask ", "before they start."]} />
      <FormCta
        kicker="Ready to start?"
        title={["The diagnostic is where ", "everything begins."]}
        body="Tell us your revenue goal and your biggest growth challenge. We'll run the diagnostic, build the blueprint and show you exactly what your revenue system should look like."
        covers={["Your revenue goal and biggest constraint", "What the diagnostic would look at", "How the engagement would run for your team"]}
        question="Where do you want to start?"
        options={["Diagnose my revenue system", "A specific pillar or service", "Not sure yet"]}
        submit="Start with a diagnostic"
      />
    </>
  );
}
