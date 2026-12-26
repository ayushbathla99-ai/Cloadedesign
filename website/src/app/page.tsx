import Link from "next/link";
import { Faq } from "@/components/Faq";
import { GrowthArchitecture } from "@/components/GrowthArchitecture";
import { Gennie, pillarGennie } from "@/components/Gennie";
import { SkyHero } from "@/components/sky/SkyHero";
import { LiquidCanvas } from "@/components/LiquidCanvas";
import { SectionHead } from "@/components/SectionHead";
import { SymptomIcon } from "@/components/SymptomIcon";
import { SystemFlow } from "@/components/SystemFlow";
import { SystemMap } from "@/components/SystemMap";
import { Arrow } from "@/components/ui";
import { splash } from "@/lib/colors";
import { fitFor, models, notFor, process, promises, scorecard, shift, symptoms } from "@/lib/home";
import { architecture, faqs, site, tools } from "@/lib/site";
import { HomeSwitch } from "@/components/variations/HomeSwitch";

export default function Home() {
  return (
    <>
      <HomeSwitch current="/" />
      <SkyHero />

      {/* ───────────── PROBLEM ───────────── */}
      <section id="problem" className="scroll-mt-10 bg-mist py-24 text-center text-ink sm:py-36">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <SectionHead
            id="problem"
            label="§ 01 — The problem"
            title={
              <>
                You don&apos;t need more tools. <br className="hidden sm:block" />
                You need a <span className="accent text-aqua-700">GTM system</span>
                <span className="text-coral">.</span>
              </>
            }
          />
          <div className="mt-16 grid gap-x-12 gap-y-14 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-20">
            {symptoms.map(([title, body], i) => (
              <div key={title} data-reveal data-reveal-delay={(i % 3) * 120} className="flex flex-col items-center">
                <SymptomIcon index={i} />
                <h3 className="mt-6 text-2xl">{title}</h3>
                <p className="mt-2 max-w-[34ch] text-pretty text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── THE SHIFT: old GTM vs modern GTM ───────────── */}
      <section id="shift" className="scroll-mt-10 bg-light-aqua py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <SectionHead id="shift" label="§ 02 — The shift" title={<>How companies <span className="accent text-aqua-700">sell now.</span></>}>
            The best B2B teams stopped running campaigns. They run a system that finds, prioritises and engages the right accounts
            every day.
          </SectionHead>

          <div className="mt-14 overflow-hidden rounded-3xl border-2 border-ink">
            <div className="grid grid-cols-2 border-b-2 border-ink bg-ink font-mono text-[11px] uppercase tracking-[0.2em] text-white">
              <p className="px-5 py-4 sm:px-8">The old playbook</p>
              <p className="px-5 py-4 text-glow sm:px-8">AI-native GTM</p>
            </div>
            {shift.map(([before, after], i) => (
              <div key={before} data-reveal data-reveal-delay={i * 80} className="group grid grid-cols-2 border-b border-ink/15 last:border-b-0">
                <p className="px-5 py-5 text-lg text-ink-soft line-through decoration-coral/60 sm:px-8 sm:text-2xl">{before}</p>
                <p className="relative flex items-center gap-3 overflow-hidden px-5 py-5 text-lg font-semibold sm:px-8 sm:text-2xl">
                  <span className="absolute inset-0 origin-left scale-x-0 bg-aqua/25 transition-transform duration-500 group-hover:scale-x-100" />
                  <span className="relative text-aqua-700">→</span>
                  <span className="relative">{after}</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── AI IN THE BLOODSTREAM: animated system map ───────────── */}
      <section id="system" className="relative scroll-mt-10 overflow-hidden bg-light-aqua py-24 text-ink sm:py-32">
        <div className="grid-bg-light mask-fade pointer-events-none absolute inset-0 opacity-80" />
        <div className="splash pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
          <SectionHead
            id="system"
            label="§ 03 — The system"
            title={<>AI isn&apos;t a tool we add. It&apos;s in the <span className="accent text-gradient pr-2">bloodstream.</span></>}
          >
            Five growth pillars run on one Intelligence Layer: your data, your CRM and AI working underneath everything. It spots
            signals, researches accounts, enriches data, scores fit, personalises outreach and reports on what worked, so every
            system gets smarter each week.
          </SectionHead>
          <ul data-reveal className="mx-auto mt-8 flex w-fit flex-col gap-x-8 gap-y-3 text-ink/85 lg:flex-row">
            {["Connected end to end, not stitched together", "Built inside your own tools and accounts", "People in the loop on every send"].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="h-2 w-2 shrink-0 rounded-full bg-aqua-700" />
                {t}
              </li>
            ))}
          </ul>
          <div data-reveal data-reveal-delay="150" className="mt-14">
            <SystemMap />
          </div>
        </div>
      </section>

      {/* ───────────── HOW AN ACCOUNT MOVES THROUGH THE SYSTEM ───────────── */}
      <SystemFlow />

      {/* ───────────── THE GROWTH ARCHITECTURE: five systems, services inside ───────────── */}
      <section id="services" className="scroll-mt-10 bg-mist py-24 text-ink sm:py-36">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <SectionHead
            id="services"
            label="§ 04 — The services"
            size="text-[clamp(2.8rem,7.4vw,7.4rem)]"
            title={<>The Growth <span className="accent text-aqua-700">Architecture.</span></>}
          >
            Five integrated pillars on one Intelligence Layer. Not a menu of services: we start where your revenue leaks and build
            outward.
            <span className="mt-3 block font-mono text-xs uppercase tracking-wider text-aqua-700">Hover or tap a pillar to look inside ↓</span>
          </SectionHead>

          {/* Meet Gennie: one character, a different tool per pillar */}
          <div data-reveal className="mt-14 grid items-center gap-8 overflow-hidden rounded-[2rem] bg-light-aqua p-6 sm:p-10 lg:grid-cols-12">
            <div className="flex items-center gap-6 lg:col-span-4">
              <Gennie pose="wave" size={120} float title="Gennie, the GrowthGennie genie" className="shrink-0" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-aqua-700">Meet Gennie</p>
                <p className="mt-2 text-2xl font-semibold leading-tight tracking-tight">One genie. Five jobs.</p>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  Gennie is your whole growth system at work. Each pillar hands it a different tool, so you always know which part of
                  the engine is moving.
                </p>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:col-span-8">
              {architecture.map((sys) => {
                const g = pillarGennie[sys.slug];
                return (
                  <li key={sys.slug}>
                    <Link
                      href={`/growth-architecture/${sys.slug}`}
                      className="group flex h-full flex-col items-center rounded-2xl bg-white/80 px-3 pb-4 pt-3 text-center transition hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_34px_-16px_rgb(11_34_38/0.35)]"
                    >
                      <Gennie pose="wave" tool={g?.tool} color={sys.color} size={76} className="transition duration-500 group-hover:-rotate-3" />
                      <span className={`mt-2 text-[10px] font-semibold uppercase tracking-[0.14em] ${splash[sys.color].text}`}>{g?.label}</span>
                      <span className="mt-1 text-sm font-semibold leading-tight">{sys.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <GrowthArchitecture />
        </div>
      </section>

      {/* ───────────── STACK ───────────── */}
      <section className="overflow-hidden border-y border-ink/10 bg-light-aqua py-16 text-ink">
        <p data-reveal className="px-5 text-center font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">
          We implement and connect the modern GTM stack
        </p>
        <div className="mt-10 space-y-6">
          {[false, true].map((reverse) => (
            <div key={String(reverse)} className="mask-fade flex">
              <div
                className="flex w-max animate-marquee gap-4 pr-4"
                style={reverse ? { animationDirection: "reverse", animationDuration: "55s" } : undefined}
              >
                {[...tools, ...tools].map((t, i) => (
                  <span
                    key={i}
                    className="whitespace-nowrap rounded-full border border-ink/10 bg-white px-6 py-3 text-lg font-semibold text-ink/80 shadow-[0_6px_20px_-12px_rgb(15_42_51/0.3)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───────────── NOT THIS / THIS ───────────── */}
      <section className="bg-mist py-24 text-ink sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-4 px-5 sm:px-10 lg:grid-cols-3">
          <div data-reveal className="rounded-3xl border border-ink/10 bg-white p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">Not this</p>
            <p className="mt-6 text-4xl font-semibold tracking-tight text-ink/35 line-through decoration-coral decoration-2">
              Another agency
            </p>
            <p className="mt-4 text-ink-soft">Rented activity and monthly reports. When the retainer stops, so does the pipeline.</p>
          </div>
          <div data-reveal data-reveal-delay="120" className="rounded-3xl border border-ink/10 bg-white p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-ink-soft">Not this</p>
            <p className="mt-6 text-4xl font-semibold tracking-tight text-ink/35 line-through decoration-coral decoration-2">
              Another AI tool
            </p>
            <p className="mt-4 text-ink-soft">One more login that solves one step. No strategy, no integration, nobody owns the outcome.</p>
          </div>
          <div data-reveal data-reveal-delay="240" className="shimmer-border rounded-3xl">
            <div className="h-full rounded-3xl bg-aqua p-8 text-ink">
              <p className="font-mono text-xs uppercase tracking-widest">This</p>
              <p className="mt-6 text-4xl font-semibold tracking-tight">
                A GTM system <span className="accent">you own.</span>
              </p>
              <p className="mt-4">
                Strategy, signals, data, outbound, ABM, content and CRM implemented as one system, with AI built in and your
                team running it.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── PROMISES ───────────── */}
      <section className="grid text-ink sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p) => (
          <div key={p.n} className={`${p.bg} group flex min-h-[420px] flex-col justify-between overflow-hidden p-8 sm:p-10`}>
            <span className="text-[7rem] font-display leading-none tracking-[-0.03em] opacity-90 transition-transform duration-700 group-hover:-translate-y-2 group-hover:scale-110">
              {p.n}
            </span>
            <div data-reveal>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-70">Promise</p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-80">{p.body}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ───────────── WHAT WE MEASURE (no invented results) ───────────── */}
      <section id="measure" className="scroll-mt-10 relative overflow-hidden bg-light-aqua py-24 text-ink sm:py-36">
        <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-violet/40 blur-3xl" />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
          <SectionHead
            id="measure"
            label="§ 05 — What we measure"
            title={<>Measured in <span className="accent text-aqua-700">pipeline,</span> not activity.</>}
          >
            Every system ships with one shared scorecard. These are the numbers we&apos;re accountable for from week one, traced back
            to the signal and play that moved them.
          </SectionHead>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {scorecard.map((m, i) => (
              <div
                key={m.name}
                data-reveal
                data-reveal-delay={i * 100}
                className="group relative flex min-h-[300px] flex-col overflow-hidden rounded-3xl border border-ink/10 bg-white/70 p-6 backdrop-blur transition duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_30px_60px_-30px_rgb(11_34_38/0.45)]"
              >
                <span className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">{m.pillar}</span>
                  <span className={`h-2 w-2 animate-pulse rounded-full ${splash[m.color].dot}`} />
                </span>
                <p className="font-display mt-6 text-[1.9rem] leading-tight">{m.name}</p>
                <p className="mt-2 text-sm text-ink-soft">{m.body}</p>
                {/* decorative trend line, intentionally without values */}
                <svg viewBox="0 0 200 60" className="mt-auto h-16 w-full" aria-hidden="true">
                  <path d={m.path} fill="none" stroke={splash[m.color].hex} strokeWidth="2.5" strokeLinecap="round" pathLength={1} className="draw-line" />
                  <path d={`${m.path} L200,60 L0,60 Z`} fill={splash[m.color].hex} opacity="0.12" />
                </svg>
              </div>
            ))}
          </div>

          <div data-reveal className="mt-4 grid items-center gap-6 rounded-3xl bg-abyss p-8 text-white sm:p-10 lg:grid-cols-12">
            <p className="font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight lg:col-span-8">
              We&apos;re selecting our first <span className="accent text-gradient-dark">founding partners.</span>
              <span className="mt-2 block font-sans text-base text-white/70">
                A small number of B2B teams get the full system build at founding terms, in return for a public case study once the numbers
                are in.
              </span>
            </p>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Link
                href={site.bookingHref}
                className="inline-flex items-center gap-2 rounded-full bg-aqua px-7 py-4 text-sm font-semibold text-ink transition hover:bg-white"
              >
                Apply to be a founding partner <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── WHO IT'S FOR + ENGAGEMENT MODELS ───────────── */}
      <section id="fit" className="scroll-mt-10 bg-mist py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <SectionHead id="fit" label="§ 06 — Fit" title={<>Built for teams ready to <span className="accent text-gradient">run a system.</span></>} />

          <div className="mt-14 grid gap-4 lg:grid-cols-2">
            <div data-reveal className="rounded-3xl border border-aqua bg-light-aqua p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-aqua-700">A good fit</p>
              <ul className="mt-5 grid gap-3 text-ink/85">
                {fitFor.map((x) => (
                  <li key={x} className="flex gap-3"><span className="text-aqua-700">✓</span>{x}</li>
                ))}
              </ul>
            </div>
            <div data-reveal data-reveal-delay={120} className="rounded-3xl border border-ink/10 bg-white p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-coral-ink">Not a fit</p>
              <ul className="mt-5 grid gap-3 text-ink-soft">
                {notFor.map((x) => (
                  <li key={x} className="flex gap-3"><span className="text-coral-ink">×</span>{x}</li>
                ))}
              </ul>
            </div>
          </div>

          <h3 data-reveal className="mt-24 text-balance text-center text-[clamp(2rem,4vw,3.4rem)]">Three ways to work with us</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {models.map((m, i) => (
              <div key={m.name} data-reveal data-reveal-delay={i * 120} className={`rounded-3xl ${i === 1 ? "shimmer-border" : ""}`}>
                <div className={`flex h-full flex-col rounded-3xl p-8 ${i === 1 ? "bg-white" : "border border-ink/10 bg-white/70"}`}>
                  <p className={`font-mono text-xs uppercase tracking-[0.2em] ${splash[m.color].text}`}>{m.kicker}</p>
                  <p className="font-display mt-3 text-3xl">{m.name}</p>
                  <p className="mt-3 flex-1 text-ink-soft">{m.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── PROCESS ───────────── */}
      <section id="process" className="scroll-mt-10 bg-light-aqua py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <SectionHead id="process" label="§ 07 — How we implement" title={<>Audit to <span className="accent text-aqua-700">ownership.</span></>} />
          <ol className="relative mt-16 grid gap-px overflow-hidden rounded-3xl bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(([title, time, body], i) => (
              <li key={title} data-reveal data-reveal-delay={i * 120} className="group bg-light-aqua p-8 transition hover:bg-white">
                <p className="flex justify-between font-mono text-xs">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-aqua-700">{time}</span>
                </p>
                <div className="mt-10 h-1 w-full overflow-hidden rounded-full bg-ink/10">
                  <div className="h-full w-0 rounded-full bg-aqua transition-all duration-700 group-hover:w-full" />
                </div>
                <h3 className="mt-6 text-3xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-ink-soft">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section id="faq" className="scroll-mt-10 bg-mist py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <SectionHead id="faq" label="§ 08 — FAQ" title={<>Asked <span className="accent text-aqua-700">before</span> every audit.</>} />
          <div data-reveal data-reveal-delay="120" className="mx-auto mt-14 max-w-4xl">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section id="start" className="scroll-mt-10 relative overflow-hidden bg-light-aqua text-ink">
        <div className="aurora" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="absolute inset-0 opacity-80">
          <LiquidCanvas intensity={0.85} />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 py-32 sm:px-10 sm:py-44">
          <SectionHead
            id="start"
            label="§ 09 — Your move"
            size="text-[clamp(3rem,9vw,9rem)]"
            title={<>Let&apos;s build your <span className="accent text-gradient pr-3">GTM system.</span></>}
          />
          <div data-reveal data-reveal-delay="150" className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={site.bookingHref}
              className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-aqua-700"
            >
              Book a GTM System Audit <Arrow />
            </Link>
            <Link
              href="/playbook"
              className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-white/60 px-7 py-4 text-sm font-semibold backdrop-blur transition hover:border-aqua-700 hover:text-aqua-700"
            >
              Get the free playbook
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
