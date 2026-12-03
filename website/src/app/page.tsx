import Link from "next/link";
import { Faq } from "@/components/Faq";
import { GrowthArchitecture } from "@/components/GrowthArchitecture";
import { LiquidCanvas } from "@/components/LiquidCanvas";
import { SystemFlow } from "@/components/SystemFlow";
import { SystemMap } from "@/components/SystemMap";
import { Arrow, Placeholder } from "@/components/ui";
import { splash } from "@/lib/colors";
import { faqs, site, tools } from "@/lib/site";

// Live events from a running GTM system (illustrative, not client data).
const ticker = [
  ["signal", "violet", "acme.io viewed pricing 3x this week"],
  ["enrich", "sun", "6 decision-makers verified at northwind.com"],
  ["score", "coral", "fit 87 + intent high → priority account"],
  ["outbound", "coral", "email + LinkedIn sequence approved in Slack"],
  ["abm", "sun", "buying committee mapped: 7 people, 1 champion"],
  ["crm", "lime", "meeting booked → routed to AE in HubSpot"],
  ["content", "violet", "founder post driving 12 profile visits from ICP"],
  ["report", "aqua", "deal traced back to originating signal"],
] as const;

const symptoms = [
  ["Tools without a system", "HubSpot, Clay, Apollo and five AI tools. None of them talk to each other."],
  ["Volume instead of signal", "Static lists, spray-and-pray sequences, falling reply rates, burnt domains."],
  ["Content without pipeline", "Posts ship every week. Nobody can name a deal they created."],
  ["AI as a side project", "Someone is 'using ChatGPT'. Nothing is built into how you actually sell."],
  ["A CRM nobody trusts", "Dirty data, broken routing, and forecasts built on hope."],
  ["Growth tied to headcount", "Every new channel means another hire or another retainer."],
];

const shift = [
  ["Static lead lists", "Live buying signals"],
  ["Volume outreach", "Account priority and timing"],
  ["Disconnected tools", "One connected system on your CRM"],
  ["AI as a bolt-on tool", "AI built into every layer"],
  ["MQL reports", "Pipeline traced to the play that created it"],
  ["Agency owns the know-how", "Your team owns and runs the system"],
];

const promises = [
  { n: "01", title: "Systems, not campaigns.", body: "We build infrastructure that keeps producing pipeline, not a one-off burst of activity.", bg: "bg-aqua" },
  { n: "02", title: "You own everything.", body: "Domains, mailboxes, CRM, workflows and docs stay in your accounts. Leave anytime; it keeps running.", bg: "bg-violet" },
  { n: "03", title: "People approve what goes out.", body: "AI researches and drafts. A human signs off on targeting and messaging before anything sends.", bg: "bg-coral" },
  { n: "04", title: "Your team runs it from day one.", body: "Every system ships with documentation, training and a clear owner on your side.", bg: "bg-sun" },
];

const process = [
  ["Audit", "Weeks 1–2", "Map your ICP, funnel, data, CRM and stack. Find where revenue leaks."],
  ["Architect", "Weeks 2–3", "Design the system: signals, data flows, plays, routing and human checkpoints."],
  ["Implement", "Weeks 3–8", "Build and connect it inside your tools, fastest payback first."],
  ["Enable & improve", "Ongoing", "Train your team, hand over ownership, and tune the system with real results."],
];

const fitFor = [
  "B2B companies with product-market fit and a real sales motion",
  "Founders or revenue leaders who want pipeline they can predict",
  "Teams already paying for tools (HubSpot, Zoho, Clay, Apollo) that don't work together",
  "Leaders who want to own the system, not rent an agency forever",
];

const notFor = [
  "Pre-product companies still looking for their first customers",
  "Teams looking for fully autonomous AI SDRs blasting volume",
  "Anyone who wants a lead list without fixing the system behind it",
  "One-off campaigns with no owner on your side",
];

const models = [
  { kicker: "Start here", name: "Revenue Diagnostic", body: "A fixed-scope audit of your market, funnel, data, CRM and stack, with a prioritised system blueprint.", time: "2–3 weeks", color: "lime" },
  { kicker: "Most teams", name: "System Build", body: "We implement the pillars you need inside your own tools, then train your team and hand over ownership.", time: "6–12 weeks", color: "aqua" },
  { kicker: "Ongoing", name: "Run & Improve", body: "A fractional growth-architect team that runs, tunes and extends the system with you every week.", time: "Monthly", color: "violet" },
] as const;

export default function Home() {
  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-abyss text-white">
        <div className="aurora" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="absolute inset-0">
          <LiquidCanvas />
        </div>
        <div className="grid-bg mask-fade pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-abyss via-transparent to-abyss/40" />

        <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-10 pt-28 sm:px-10">
          <div className="fade-in mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.25em] text-white/60">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-glow" />
              AI-native GTM implementation
            </span>
            <span className="h-px w-10 bg-white/30" />
            <span>For B2B teams</span>
          </div>

          <h1 className="rise leading-[0.9]">
            <span className="text-[clamp(3rem,8.4vw,8.8rem)]">Strategy. Execution.</span>
            <span className="accent text-gradient pr-4 text-[clamp(3.4rem,9.6vw,10rem)]">Intelligence.</span>
            <span className="text-[clamp(2.2rem,5.4vw,5.6rem)] text-white/85">Built as one growth system.</span>
          </h1>

          <div className="fade-in mt-10 flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={site.bookingHref}
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-abyss transition hover:bg-glow"
              >
                Book a GTM System Audit <Arrow />
              </Link>
              <a
                href="#system"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-7 py-4 text-sm font-semibold text-white transition hover:border-glow hover:text-glow"
              >
                See how the system works ↓
              </a>
            </div>
            <p className="max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
              We design and implement your revenue system: signals, data, outbound, ABM, content and CRM, wired together with AI
              in every layer. Your team runs it. You own it.
            </p>
          </div>
        </div>

        {/* live system feed */}
        <div className="relative border-t border-white/10 bg-abyss/70 py-3 backdrop-blur">
          <div className="flex w-max animate-marquee gap-10 pr-10 font-mono text-xs">
            {[...ticker, ...ticker].map(([kind, color, text], i) => (
              <span key={i} className="flex items-center gap-2 whitespace-nowrap text-white/55">
                <span className={`h-1.5 w-1.5 rounded-full ${splash[color].dot}`} />
                <span className={splash[color].text}>{kind}</span> {text}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── TRUST BAR (logos to be supplied) ───────────── */}
      <section className="border-b border-ink/10 bg-mist py-10 text-ink">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 px-5 sm:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">Trusted by B2B teams</p>
          <div className="flex flex-wrap items-center gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <span key={i} className="placeholder rounded-lg px-5 py-2 text-sm font-semibold text-ink/40">
                Client logo
              </span>
            ))}
          </div>
          <p className="flex items-center gap-2 text-sm text-ink-soft">
            <span className="rounded-md border border-ink/15 bg-white px-2 py-1 font-semibold text-ink">HubSpot</span>
            <span className="rounded-md border border-ink/15 bg-white px-2 py-1 font-semibold text-ink">Zoho</span>
            <Placeholder label="Confirm partner tiers">partner status</Placeholder>
          </p>
        </div>
      </section>

      {/* ───────────── PROBLEM ───────────── */}
      <section className="bg-mist py-24 text-ink sm:py-36">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-5 sm:px-10 lg:grid-cols-12">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700 lg:col-span-2">§ 01 — The problem</p>
          <div className="lg:col-span-10">
            <p data-reveal className="text-[clamp(2.4rem,5.6vw,5.6rem)] font-display leading-[1.02] tracking-[-0.02em]">
              You don&apos;t need more tools. You need a <span className="accent text-aqua-700">GTM system</span>
              <span className="text-coral">.</span>
            </p>
            <div className="mt-20 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {symptoms.map(([title, body], i) => (
                <div key={title} data-reveal data-reveal-delay={(i % 3) * 120} className="border-t-2 border-ink pt-4">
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

      {/* ───────────── THE SHIFT: old GTM vs modern GTM ───────────── */}
      <section className="bg-light-aqua py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 02 — The shift</p>
              <h2 className="mt-4 text-[clamp(2.6rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
                How companies <span className="accent text-aqua-700">sell now.</span>
              </h2>
            </div>
            <p className="max-w-sm text-lg text-ink-soft">
              The best B2B teams stopped running campaigns. They run a system that finds, prioritises and engages the right
              accounts every day.
            </p>
          </div>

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
      <section id="system" className="relative overflow-hidden bg-abyss py-24 text-white sm:py-32">
        <div className="grid-bg mask-fade pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 sm:px-10 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">§ 03 — The system</p>
            <h2 className="mt-4 text-[clamp(2.6rem,5.4vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
              AI isn&apos;t a tool we add. It&apos;s in the <span className="accent text-gradient pr-2">bloodstream.</span>
            </h2>
            <p className="mt-6 max-w-md text-lg text-white/65">
              Five growth pillars run on one Intelligence Layer: your data, your CRM and AI working underneath everything. It
              spots signals, researches accounts, enriches data, scores fit, personalises outreach and reports on what worked, so
              every system gets smarter each week.
            </p>
            <ul className="mt-8 grid gap-3 text-white/80">
              {["Connected end to end, not stitched together", "Built inside your own tools and accounts", "People in the loop on every send"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-glow" />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div data-reveal data-reveal-delay="150" className="lg:col-span-7">
            <SystemMap />
          </div>
        </div>
      </section>

      {/* ───────────── HOW AN ACCOUNT MOVES THROUGH THE SYSTEM ───────────── */}
      <SystemFlow />

      {/* ───────────── THE GROWTH ARCHITECTURE: six systems, services inside ───────────── */}
      <section id="services" className="bg-mist py-24 text-ink sm:py-36">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 04 — The services</p>
              <h2 className="mt-4 text-[clamp(3rem,8vw,8rem)] font-semibold leading-[0.85] tracking-[-0.055em]">
                The Growth <span className="accent text-aqua-700">Architecture.</span>
              </h2>
            </div>
            <p className="max-w-sm text-lg text-ink-soft">
              Five integrated pillars on one Intelligence Layer. Not a menu of services: we start where your revenue leaks and build outward.
              <span className="mt-2 block font-mono text-xs uppercase tracking-wider text-aqua-700">Hover or tap a pillar to look inside ↓</span>
            </p>
          </div>
          <GrowthArchitecture />
        </div>
      </section>

      {/* ───────────── STACK ───────────── */}
      <section className="overflow-hidden border-y border-white/10 bg-abyss py-16 text-white">
        <p data-reveal className="px-5 text-center font-mono text-xs uppercase tracking-[0.25em] text-white/50">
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
                    className="whitespace-nowrap rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-lg font-semibold text-white/80"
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
      <section className="bg-abyss py-24 text-white sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-4 px-5 sm:px-10 lg:grid-cols-3">
          <div data-reveal className="rounded-3xl border border-white/10 p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-white/40">Not this</p>
            <p className="mt-6 text-4xl font-semibold tracking-tight text-white/35 line-through decoration-coral decoration-2">
              Another agency
            </p>
            <p className="mt-4 text-white/50">Rented activity and monthly reports. When the retainer stops, so does the pipeline.</p>
          </div>
          <div data-reveal data-reveal-delay="120" className="rounded-3xl border border-white/10 p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-white/40">Not this</p>
            <p className="mt-6 text-4xl font-semibold tracking-tight text-white/35 line-through decoration-coral decoration-2">
              Another AI tool
            </p>
            <p className="mt-4 text-white/50">One more login that solves one step. No strategy, no integration, nobody owns the outcome.</p>
          </div>
          <div data-reveal data-reveal-delay="240" className="shimmer-border rounded-3xl">
            <div className="h-full rounded-3xl bg-aqua p-8 text-abyss">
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
      <section className="grid text-abyss sm:grid-cols-2 lg:grid-cols-4">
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

      {/* ───────────── PROOF (real results to be supplied) ───────────── */}
      <section className="bg-mist py-24 text-ink sm:py-36">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700 lg:col-span-2">§ 05 — Results</p>
            <h2 data-reveal className="text-[clamp(2.6rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.05em] lg:col-span-10">
              Measured in <span className="accent text-aqua-700">pipeline,</span> not activity.
            </h2>
          </div>

          <div className="mt-16 grid border-t-2 border-ink sm:grid-cols-3">
            {["Pipeline generated", "Meetings booked", "Time to live system"].map((label, i) => (
              <div key={label} data-reveal data-reveal-delay={i * 120} className={`border-b-2 border-ink py-10 sm:px-6 ${i > 0 ? "sm:border-l-2" : ""}`}>
                <p className="text-[clamp(3.4rem,7vw,6.5rem)] font-display leading-none tracking-[-0.03em]">
                  <Placeholder label="Add real number">$—</Placeholder>
                </p>
                <p className="mt-4 font-mono text-xs uppercase tracking-wider text-ink-soft">{label}</p>
              </div>
            ))}
          </div>

          <figure data-reveal className="mx-auto mt-20 max-w-4xl text-center">
            <blockquote className="accent text-[clamp(1.8rem,3.4vw,3rem)] leading-tight">
              <Placeholder label="Add real testimonial">&ldquo;A sentence from a real client about the system and its result.&rdquo;</Placeholder>
            </blockquote>
            <figcaption className="mt-6 font-mono text-xs uppercase tracking-widest text-ink-soft">
              <Placeholder label="Add name">Name, Title, Company</Placeholder>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ───────────── WHO IT'S FOR + ENGAGEMENT MODELS ───────────── */}
      <section className="bg-abyss py-24 text-white sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">§ 06 — Fit</p>
          <h2 data-reveal className="mt-4 max-w-4xl text-[clamp(2.6rem,6vw,6rem)] leading-[0.92]">
            Built for teams ready to <span className="accent text-gradient">run a system.</span>
          </h2>

          <div className="mt-14 grid gap-4 lg:grid-cols-2">
            <div data-reveal className="rounded-3xl border border-glow/30 bg-white/[0.04] p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-glow">A good fit</p>
              <ul className="mt-5 grid gap-3 text-white/80">
                {fitFor.map((x) => (
                  <li key={x} className="flex gap-3"><span className="text-glow">✓</span>{x}</li>
                ))}
              </ul>
            </div>
            <div data-reveal data-reveal-delay={120} className="rounded-3xl border border-white/10 p-8">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-coral">Not a fit</p>
              <ul className="mt-5 grid gap-3 text-white/60">
                {notFor.map((x) => (
                  <li key={x} className="flex gap-3"><span className="text-coral">×</span>{x}</li>
                ))}
              </ul>
            </div>
          </div>

          <h3 data-reveal className="mt-24 text-[clamp(2rem,4vw,3.4rem)]">Three ways to work with us</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {models.map((m, i) => (
              <div key={m.name} data-reveal data-reveal-delay={i * 120} className={`rounded-3xl ${i === 1 ? "shimmer-border" : ""}`}>
                <div className={`flex h-full flex-col rounded-3xl p-8 ${i === 1 ? "bg-abyss-2" : "border border-white/10 bg-white/[0.03]"}`}>
                  <p className={`font-mono text-xs uppercase tracking-[0.2em] ${splash[m.color].text}`}>{m.kicker}</p>
                  <p className="font-display mt-3 text-3xl">{m.name}</p>
                  <p className="mt-3 flex-1 text-white/65">{m.body}</p>
                  <p className="mt-6 text-sm text-white/50">{m.time}</p>
                  <p className="mt-5 text-sm">
                    <Placeholder label="Add pricing">From $—</Placeholder>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── PROCESS ───────────── */}
      <section className="bg-light-aqua py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <div data-reveal>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 07 — How we implement</p>
            <h2 className="mt-4 text-[clamp(2.6rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
              Audit to <span className="accent text-aqua-700">ownership.</span>
            </h2>
          </div>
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
      <section className="bg-mist py-24 text-ink sm:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-5 sm:px-10 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 08 — FAQ</p>
            <h2 className="mt-4 text-5xl font-semibold leading-[0.95] tracking-[-0.045em]">
              Asked <span className="accent text-aqua-700">before</span> every audit.
            </h2>
          </div>
          <div data-reveal data-reveal-delay="120" className="lg:col-span-8">
            <Faq items={faqs} />
          </div>
        </div>
      </section>

      {/* ───────────── CTA ───────────── */}
      <section className="relative overflow-hidden bg-abyss text-white">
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
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/60">§ 09 — Your move</p>
          <h2 data-reveal className="mt-6 text-[clamp(3.4rem,10vw,10rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
            Let&apos;s build your <span className="accent text-gradient pr-3">GTM system.</span>
          </h2>
          <div data-reveal data-reveal-delay="150" className="mt-12 flex flex-wrap items-center gap-3">
            <Link
              href={site.bookingHref}
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-abyss transition hover:bg-glow"
            >
              Book a GTM System Audit <Arrow />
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
