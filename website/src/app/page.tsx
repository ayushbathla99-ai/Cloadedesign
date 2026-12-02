import Link from "next/link";
import { Faq } from "@/components/Faq";
import { LiquidCanvas } from "@/components/LiquidCanvas";
import { ProductionLine } from "@/components/ProductionLine";
import { Arrow, Placeholder } from "@/components/ui";
import { splash } from "@/lib/colors";
import { faqs, site, solutions } from "@/lib/site";

const ticker = [
  ["10", "coral", "competitor pricing change flagged"],
  ["04", "violet", "draft #214 ready for review"],
  ["11", "lime", "graded 8.6/10, passed"],
  ["R1", "coral", "signal: Series B account hiring VP Sales"],
  ["06", "violet", "cited in a Perplexity answer"],
  ["R3", "lime", "lead scored 87, routed to AE"],
  ["08", "sun", "carousel at 3.1x baseline"],
  ["12", "lime", "prompt v15 deployed"],
] as const;

const symptoms = [
  ["Tools without a system", "HubSpot, Clay, Apollo and five AI tools. None of them talk."],
  ["Content without pipeline", "Posts ship weekly. Nobody can name one deal they created."],
  ["Outbound that burns domains", "Volume up, replies down, deliverability gone."],
  ["AI as a buzzword", "Someone is 'using ChatGPT'. Nothing is systematized or improving."],
  ["A CRM nobody trusts", "Dirty data, broken routing, forecasts built on hope."],
  ["Growth tied to headcount", "Every new channel means another hire and another retainer."],
];

const promises = [
  { n: "01", title: "A person approves before anything sends.", body: "Agents research and draft. Humans sign off on every message, list and post.", bg: "bg-aqua" },
  { n: "02", title: "You own everything.", body: "Domains, mailboxes, CRM, prompts, workflows. Leave anytime; the engine keeps running.", bg: "bg-violet" },
  { n: "03", title: "No autonomous AI SDRs.", body: "We don't spray AI emails at bad lists. Signal and fit first, volume second.", bg: "bg-coral" },
  { n: "04", title: "Every asset is graded.", body: "The Anti-Slop Grader scores every output. Below the bar, it never ships.", bg: "bg-sun" },
];

const process = [
  ["Diagnose", "Wk 1–2", "Audit positioning, ICP, funnel, CRM and stack. Find the leak."],
  ["Architect", "Wk 2–3", "Design the engine: which agents, data, channels and human checkpoints."],
  ["Deploy", "Wk 3–8", "Agents go live in waves, fastest payback first, wired into your CRM."],
  ["Compound", "Wk 9 →", "Weekly reviews and the Feedback Loop sharpen every agent."],
];

export default function Home() {
  return (
    <>
      {/* ───────────── HERO: liquid + giant editorial type ───────────── */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-abyss text-white">
        <div className="splash absolute inset-0" />
        <div className="absolute inset-0">
          <LiquidCanvas />
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-abyss via-transparent to-abyss/40" />

        <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-10 pt-28 sm:px-10">
          <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.25em] text-white/55">
            <span>N° 01</span>
            <span className="h-px w-10 bg-white/30" />
            <span>AI-native GTM partner</span>
            <span className="hidden sm:inline">· Edition 2027</span>
          </div>

          <h1 className="font-semibold leading-[0.82] tracking-[-0.06em]">
            <span className="block text-[clamp(4rem,13vw,13.5rem)]">Growth,</span>
            <span className="accent text-gradient block pr-4 text-[clamp(4.4rem,14.5vw,15rem)] leading-[0.9]">engineered</span>
            <span className="flex flex-wrap items-end justify-between gap-6">
              <span className="text-[clamp(4rem,13vw,13.5rem)]">by AI.</span>
              <span className="mb-4 max-w-sm text-base font-normal leading-relaxed tracking-normal text-white/70 sm:text-lg">
                Sixteen agents run your positioning, content, outbound, ABM and CRM as one engine. Senior people own the
                judgment. You own everything.
              </span>
            </span>
          </h1>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href={site.bookingHref}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-abyss transition hover:bg-glow"
            >
              Book a GTM Diagnostic <Arrow />
            </Link>
            <a
              href="#line"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:border-glow hover:text-glow"
            >
              Watch a lead go through the engine ↓
            </a>
          </div>
        </div>

        {/* live OS ticker */}
        <div className="relative border-t border-white/10 bg-abyss/70 py-3 backdrop-blur">
          <div className="flex w-max animate-marquee gap-10 pr-10 font-mono text-xs">
            {[...ticker, ...ticker].map(([n, color, text], i) => (
              <span key={i} className="flex items-center gap-2 whitespace-nowrap text-white/55">
                <span className={`h-1.5 w-1.5 rounded-full ${splash[color].dot}`} />
                <span className={splash[color].text}>agent.{n}</span> {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── MANIFESTO: editorial ───────────── */}
      <section className="bg-mist py-24 text-ink sm:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-10 lg:grid-cols-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700 lg:col-span-2">§ 01 — The problem</p>
          <div className="lg:col-span-10">
            <p className="text-[clamp(2.4rem,5.6vw,5.6rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
              You don&apos;t have a marketing problem. You have a{" "}
              <span className="accent text-aqua-700">revenue system</span> problem
              <span className="text-coral">.</span>
            </p>
            <div className="mt-20 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {symptoms.map(([title, body], i) => (
                <div key={title} className="border-t-2 border-ink pt-4">
                  <p className="flex items-baseline justify-between">
                    <span className="text-5xl font-semibold tracking-tighter">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">symptom</span>
                  </p>
                  <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-ink-soft">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── THE PRODUCTION LINE ───────────── */}
      <div id="line">
        <ProductionLine />
      </div>

      {/* ───────────── THE INDEX: magazine contents for solutions ───────────── */}
      <section className="bg-mist py-24 text-ink sm:py-36">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 02 — The index</p>
              <h2 className="mt-4 text-[clamp(3rem,8vw,8rem)] font-semibold leading-[0.85] tracking-[-0.055em]">
                Five ways <span className="accent text-aqua-700">in.</span>
              </h2>
            </div>
            <p className="max-w-sm text-lg text-ink-soft">Start where the revenue leak is biggest. Every door opens onto the same engine.</p>
          </div>

          <ul className="mt-16 border-b-2 border-ink">
            {solutions.map((s, i) => {
              const c = splash[s.color];
              return (
                <li key={s.slug} className="border-t-2 border-ink">
                  <Link
                    href={`/solutions/${s.slug}`}
                    className="group relative grid items-center gap-4 overflow-hidden py-8 sm:grid-cols-12 sm:py-10"
                  >
                    <span className={`absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100 ${c.bg}`} />
                    <span className="relative font-mono text-sm sm:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                    <span className="relative text-[clamp(2rem,4.6vw,4.4rem)] font-semibold leading-none tracking-[-0.04em] sm:col-span-6">
                      {s.name}
                    </span>
                    <span className="relative text-ink-soft group-hover:text-ink sm:col-span-4">
                      {s.short}
                      <span className="mt-2 block font-mono text-[11px] uppercase tracking-wider opacity-70">AI layer → {s.aiLayer}</span>
                    </span>
                    <span className="relative hidden justify-self-end transition-transform group-hover:translate-x-1 sm:col-span-1 sm:flex">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink">
                        <Arrow />
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ───────────── NOT THIS / THIS ───────────── */}
      <section className="bg-abyss py-24 text-white sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-4 px-5 sm:px-10 lg:grid-cols-3">
          <div className="rounded-3xl border border-white/10 p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-white/40">Not this</p>
            <p className="mt-6 text-4xl font-semibold tracking-tight text-white/35 line-through decoration-coral decoration-2">
              Another agency
            </p>
            <p className="mt-4 text-white/50">Hours and deliverables. Quality depends on who&apos;s staffed. They own the know-how.</p>
          </div>
          <div className="rounded-3xl border border-white/10 p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-white/40">Not this</p>
            <p className="mt-6 text-4xl font-semibold tracking-tight text-white/35 line-through decoration-coral decoration-2">
              Another AI tool
            </p>
            <p className="mt-4 text-white/50">Software seats, outbound only, no strategy, no quality control. The vendor owns the roadmap.</p>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-aqua p-8 text-abyss">
            <p className="font-mono text-xs uppercase tracking-widest">This</p>
            <p className="mt-6 text-4xl font-semibold tracking-tight">
              A revenue <span className="accent">system.</span>
            </p>
            <p className="mt-4">
              Strategy, content, outbound, ABM and CRM, connected. Graded by agents, approved by people, improving weekly. Owned by
              you.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────── PROMISES: full-bleed color blocks ───────────── */}
      <section className="grid text-abyss sm:grid-cols-2 lg:grid-cols-4">
        {promises.map((p) => (
          <div key={p.n} className={`${p.bg} flex min-h-[420px] flex-col justify-between p-8 sm:p-10`}>
            <span className="text-[7rem] font-semibold leading-none tracking-[-0.06em] opacity-90">{p.n}</span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-70">Promise</p>
              <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-80">{p.body}</p>
            </div>
          </div>
        ))}
      </section>

      {/* ───────────── PROOF: giant numbers ───────────── */}
      <section className="bg-mist py-24 text-ink sm:py-36">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700 lg:col-span-2">§ 03 — Proof</p>
            <div className="lg:col-span-10">
              <h2 className="text-[clamp(2.6rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
                Same team. <span className="accent text-aqua-700">5.6x</span> the distribution.
              </h2>
              <p className="mt-6 max-w-2xl text-ink-soft">
                12-week sample from a client running the engine vs. their previous in-house team. Anonymized, from the AI-Led
                Growth Playbook 2026.
              </p>
            </div>
          </div>

          <div className="mt-16 grid border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["32", "180", "distribution pieces"],
              ["8", "18", "anchor pieces"],
              ["1", "3", "lead magnets"],
              ["40+", "6–8", "operator hours / week"],
            ].map(([before, after, label], i) => (
              <div key={label} className={`border-b-2 border-ink py-8 sm:px-6 ${i > 0 ? "lg:border-l-2" : ""} ${i % 2 ? "sm:border-l-2" : ""}`}>
                <p className="text-[clamp(4rem,8vw,7.5rem)] font-semibold leading-none tracking-[-0.06em]">{after}</p>
                <p className="mt-3 font-mono text-xs uppercase tracking-wider text-ink-soft">
                  {label} · <span className="line-through">{before}</span> before
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <figure className="lg:col-span-7 lg:col-start-3">
              <blockquote className="accent text-[clamp(1.8rem,3.4vw,3rem)] leading-tight">
                <Placeholder label="Add real testimonial">&ldquo;A sentence from a real client about the result goes here.&rdquo;</Placeholder>
              </blockquote>
              <figcaption className="mt-6 font-mono text-xs uppercase tracking-widest text-ink-soft">
                <Placeholder label="Add name">Name — Title, Company</Placeholder>
              </figcaption>
            </figure>
            <div className="self-end rounded-3xl bg-abyss p-7 text-white lg:col-span-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">Replacement cost</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight">
                <span className="text-white/40 line-through">$640K</span> → <span className="text-glow">$170–240K</span>
              </p>
              <p className="mt-2 text-sm text-white/55">per year: a 6-person team vs. one operator + the engine</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────── PROCESS: 90-day timeline ───────────── */}
      <section className="bg-light-aqua py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 04 — 90 days</p>
          <h2 className="mt-4 text-[clamp(2.6rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
            Diagnosis to <span className="accent text-aqua-700">compounding.</span>
          </h2>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-ink/15 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(([title, time, body], i) => (
              <li key={title} className="bg-light-aqua p-8 transition hover:bg-white">
                <p className="flex justify-between font-mono text-xs">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <span className="text-aqua-700">{time}</span>
                </p>
                <h3 className="mt-16 text-3xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-ink-soft">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── FAQ ───────────── */}
      <section className="bg-mist py-24 text-ink sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 05 — FAQ</p>
            <h2 className="mt-4 text-5xl font-semibold leading-[0.95] tracking-[-0.045em]">
              Asked <span className="accent text-aqua-700">before</span> every diagnostic.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      {/* ───────────── CTA: liquid again ───────────── */}
      <section className="relative overflow-hidden bg-abyss text-white">
        <div className="splash absolute inset-0" />
        <div className="absolute inset-0 opacity-80">
          <LiquidCanvas intensity={0.85} />
        </div>
        <div className="relative mx-auto max-w-[1400px] px-5 py-32 sm:px-10 sm:py-44">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/60">§ 06 — Your move</p>
          <h2 className="mt-6 text-[clamp(3.4rem,10vw,10rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
            Tell us your <span className="accent text-gradient pr-3">revenue goal.</span>
          </h2>
          <div className="mt-12 flex flex-wrap items-center gap-3">
            <Link
              href={site.bookingHref}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-abyss transition hover:bg-glow"
            >
              Book a GTM Diagnostic <Arrow />
            </Link>
            <Link
              href="/playbook"
              className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold transition hover:border-glow hover:text-glow"
            >
              Get the free playbook
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
