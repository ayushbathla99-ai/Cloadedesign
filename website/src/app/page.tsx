import Link from "next/link";
import { Faq } from "@/components/Faq";
import { GrowthArchitecture } from "@/components/GrowthArchitecture";
import { Gennie, pillarGennie } from "@/components/Gennie";
import { AquaLiquid } from "@/components/AquaLiquid";
import { LiquidCanvas } from "@/components/LiquidCanvas";
import { SystemFlow } from "@/components/SystemFlow";
import { SystemMap } from "@/components/SystemMap";
import { Arrow } from "@/components/ui";
import { splash } from "@/lib/colors";
import { architecture, faqs, site, tools } from "@/lib/site";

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
  { n: "01", title: "Diagnosis first. Always.", body: "We find the real constraint in your revenue system before we build anything. It's the one step we never skip.", bg: "bg-aqua" },
  { n: "02", title: "We architect the whole.", body: "We don't fix symptoms. We design the full system, then make every part work as one.", bg: "bg-violet" },
  { n: "03", title: "One team, end to end.", body: "Strategy, technology, AI and execution under one roof. We own the full arc, from plan to optimisation.", bg: "bg-coral" },
  { n: "04", title: "Revenue, not activity reports.", body: "We're measured on pipeline and revenue, not on how busy the dashboard looks.", bg: "bg-sun" },
];

const process = [
  ["Audit", "Weeks 1–2", "Map your ICP, funnel, data, CRM and stack. Find where revenue leaks."],
  ["Architect", "Weeks 2–3", "Design the system: signals, data flows, plays, routing and human checkpoints."],
  ["Implement", "Weeks 3–8", "Build and connect it inside your tools, fastest payback first."],
  ["Enable & improve", "Ongoing", "Train your team, hand over ownership, and tune the system with real results."],
];

const scorecard = [
  { pillar: "Demand", name: "Pipeline created", body: "Qualified opportunities from your ICP, attributed to the play that sourced them.", color: "coral", path: "M0,52 C30,50 45,44 70,40 S120,30 140,22 S180,10 200,6" },
  { pillar: "Engagement", name: "Meetings with target accounts", body: "Booked conversations with the right buying committee, not just anyone who replies.", color: "violet", path: "M0,48 C25,46 40,50 60,40 S100,34 120,26 S170,20 200,10" },
  { pillar: "Operations", name: "Speed to lead", body: "How fast a signal or inbound lead reaches the right owner, with clean CRM data behind it.", color: "lime", path: "M0,10 C30,14 50,22 80,30 S130,40 150,46 S185,50 200,52" },
  { pillar: "Efficiency", name: "Cost per opportunity", body: "What each opportunity costs as automation and AI take over the repetitive work.", color: "sun", path: "M0,12 C35,16 55,20 80,28 S120,34 145,42 S180,48 200,50" },
] as const;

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
  { kicker: "Start here", name: "Revenue Diagnostic", body: "A fixed-scope audit of your market, funnel, data, CRM and stack, with a prioritised system blueprint.", color: "lime" },
  { kicker: "Most teams", name: "System Build", body: "We implement the pillars you need inside your own tools, then train your team and hand over ownership.", color: "aqua" },
  { kicker: "Ongoing", name: "Run & Improve", body: "A fractional growth-architect team that runs, tunes and extends the system with you every week.", color: "violet" },
] as const;

export default function Home() {
  return (
    <>
      {/* ───────────── HERO ───────────── */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-mist text-ink">
        {/* Liquid background in Aqua Splash (Pantone 14-4812 TCX) and its gradient */}
        <div className="absolute inset-0">
          <AquaLiquid />
        </div>
        {/* soft wash under the headline so the copy stays readable */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(243_251_251/0.92)_0%,rgb(243_251_251/0.7)_45%,rgb(243_251_251/0.1)_75%)]" />

        <div className="relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-10 pt-28 sm:px-10">
          <div className="fade-in mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.25em] text-ink-soft">
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-aqua-700" />
              AI-native GTM implementation
            </span>
            <span className="h-px w-10 bg-ink/25" />
            <span>For B2B teams</span>
          </div>

          <h1 className="rise leading-[0.9]">
            <span className="text-[clamp(3rem,8.4vw,8.8rem)]">Strategy. Execution.</span>
            <span className="accent text-gradient pr-4 text-[clamp(3.4rem,9.6vw,10rem)]">Intelligence.</span>
            <span className="text-[clamp(2.2rem,5.4vw,5.6rem)] text-ink/80">Built as one growth system.</span>
          </h1>

          <div className="fade-in mt-10 flex flex-wrap items-end justify-between gap-8">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={site.bookingHref}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-aqua-700"
              >
                Book a GTM System Audit <Arrow />
              </Link>
              <a
                href="#system"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-white/60 px-7 py-4 text-sm font-semibold text-ink backdrop-blur transition hover:border-aqua-700 hover:text-aqua-700"
              >
                See how the system works ↓
              </a>
            </div>
            <p className="max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
              We design and implement your revenue system: signals, data, outbound, ABM, content and CRM, wired together with AI
              in every layer. Your team runs it. You own it.
            </p>
          </div>
        </div>

        {/* live system feed */}
        <div className="relative border-t border-ink/10 bg-white/70 py-3 backdrop-blur">
          <div className="flex w-max animate-marquee gap-10 pr-10 font-mono text-xs">
            {[...ticker, ...ticker].map(([kind, color, text], i) => (
              <span key={i} className="flex items-center gap-2 whitespace-nowrap text-ink-soft">
                <span className={`h-1.5 w-1.5 rounded-full ${splash[color].dot}`} />
                <span className={splash[color].text}>{kind}</span> {text}
              </span>
            ))}
          </div>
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
      <section id="system" className="relative overflow-hidden bg-light-aqua py-24 text-ink sm:py-32">
        <div className="grid-bg-light mask-fade pointer-events-none absolute inset-0 opacity-80" />
        <div className="splash pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid max-w-[1400px] items-end gap-12 px-5 sm:px-10 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 03 — The system</p>
            <h2 className="mt-4 text-[clamp(2.6rem,5.4vw,5.4rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
              AI isn&apos;t a tool we add. It&apos;s in the <span className="accent text-gradient pr-2">bloodstream.</span>
            </h2>
          </div>
          <div data-reveal data-reveal-delay="100" className="lg:col-span-5">
            <p className="text-lg text-ink-soft">
              Five growth pillars run on one Intelligence Layer: your data, your CRM and AI working underneath everything. It
              spots signals, researches accounts, enriches data, scores fit, personalises outreach and reports on what worked, so
              every system gets smarter each week.
            </p>
            <ul className="mt-8 grid gap-3 text-ink/85">
              {["Connected end to end, not stitched together", "Built inside your own tools and accounts", "People in the loop on every send"].map(
                (t) => (
                  <li key={t} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-aqua-700" />
                    {t}
                  </li>
                ),
              )}
            </ul>
          </div>
          <div data-reveal data-reveal-delay="150" className="mt-4 lg:col-span-12">
            <SystemMap />
          </div>
        </div>
      </section>

      {/* ───────────── HOW AN ACCOUNT MOVES THROUGH THE SYSTEM ───────────── */}
      <SystemFlow />

      {/* ───────────── THE GROWTH ARCHITECTURE: five systems, services inside ───────────── */}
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
      <section className="relative overflow-hidden bg-light-aqua py-24 text-ink sm:py-36">
        <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-violet/40 blur-3xl" />
        <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div data-reveal className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 05 — What we measure</p>
              <h2 className="mt-4 text-[clamp(2.6rem,6vw,6rem)] leading-[0.92]">
                Measured in <span className="accent text-aqua-700">pipeline,</span> not activity.
              </h2>
            </div>
            <p data-reveal data-reveal-delay="100" className="text-lg text-ink-soft lg:col-span-5">
              Every system ships with one shared scorecard. These are the numbers we&apos;re accountable for from week one, traced back to
              the signal and play that moved them.
            </p>
          </div>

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
      <section className="bg-mist py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 06 — Fit</p>
          <h2 data-reveal className="mt-4 max-w-4xl text-[clamp(2.6rem,6vw,6rem)] leading-[0.92]">
            Built for teams ready to <span className="accent text-gradient">run a system.</span>
          </h2>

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

          <h3 data-reveal className="mt-24 text-[clamp(2rem,4vw,3.4rem)]">Three ways to work with us</h3>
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
      <section className="relative overflow-hidden bg-light-aqua text-ink">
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
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-aqua-700">§ 09 — Your move</p>
          <h2 data-reveal className="mt-6 text-[clamp(3.4rem,10vw,10rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
            Let&apos;s build your <span className="accent text-gradient pr-3">GTM system.</span>
          </h2>
          <div data-reveal data-reveal-delay="150" className="mt-12 flex flex-wrap items-center gap-3">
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
