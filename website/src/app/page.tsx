import Link from "next/link";
import { EngineExplorer } from "@/components/EngineExplorer";
import { EngineOrbit } from "@/components/EngineOrbit";
import { Faq } from "@/components/Faq";
import { Accent, Arrow, Button, Container, Eyebrow, Heading, Placeholder, Section } from "@/components/ui";
import { splash, splashCycle } from "@/lib/colors";
import { faqs, site, solutions, tools } from "@/lib/site";

const symptoms = [
  { title: "Tools without a system", body: "HubSpot, Clay, Apollo and five AI tools, none of them talking to each other." },
  { title: "Content without pipeline", body: "Posts go out every week. Nobody can say which ones created a deal." },
  { title: "Outbound that burns domains", body: "Volume went up, reply rates went down, and deliverability went with them." },
  { title: "AI as a buzzword", body: "Someone is 'using ChatGPT'. Nothing is systematized, measured or improving." },
  { title: "A CRM nobody trusts", body: "Dirty data, broken routing, and forecasts built on guesswork." },
  { title: "Growth tied to headcount", body: "Every new channel means another hire, another retainer, another tool." },
];

const comparison = [
  { label: "What you get", agency: "Hours and deliverables", tool: "Software seats", gg: "A running revenue system" },
  { label: "Strategy & positioning", agency: "Sometimes", tool: "No", gg: "Built in (Agents 01, 02, 10)" },
  { label: "Content, outbound, ABM, CRM", agency: "One or two of them", tool: "Outbound only", gg: "All of them, connected" },
  { label: "Quality control", agency: "Depends who's on it", tool: "None", gg: "Anti-Slop Grader + human approval" },
  { label: "Gets better over time", agency: "When staff improve", tool: "When the vendor ships", gg: "Every week (Feedback Loop)" },
  { label: "Who owns it", agency: "The agency", tool: "The vendor", gg: "You do" },
];

const process = [
  { step: "01", title: "Diagnose", time: "Weeks 1–2", body: "We audit your positioning, ICP, funnel data, CRM and stack, and find where revenue is leaking." },
  { step: "02", title: "Architect", time: "Weeks 2–3", body: "We design your engine: which agents, which data, which channels, and where people stay in the loop." },
  { step: "03", title: "Deploy", time: "Weeks 3–8", body: "Agents go live in waves, starting with the ones that pay back fastest, wired into your CRM." },
  { step: "04", title: "Compound", time: "Week 9 onward", body: "Weekly reviews and the Feedback Loop make every agent sharper. Output grows, cost doesn't." },
];

const promises = [
  { title: "A person approves before anything sends", body: "Agents research and draft. Your team or ours signs off on every message, list and post." },
  { title: "You own everything", body: "Domains, mailboxes, CRM, prompts and workflows stay in your accounts. Leave anytime, and the engine keeps running." },
  { title: "No fully autonomous AI SDRs", body: "We don't spray AI-written emails at bad lists. Signals and fit come first; volume second." },
  { title: "Every asset is graded", body: "The Anti-Slop Grader scores every output against a rubric. Below the bar, it never ships." },
];

const throughput = [
  { metric: "Anchor pieces shipped", before: "8", after: "18" },
  { metric: "Distribution pieces shipped", before: "32", after: "180" },
  { metric: "Lead magnets shipped", before: "1", after: "3" },
  { metric: "Operator hours per week", before: "40+", after: "6–8" },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-abyss pb-20 pt-32 text-white sm:pt-40">
        <div className="grid-bg mask-fade pointer-events-none absolute inset-0" />
        <div className="splash pointer-events-none absolute inset-0" />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Eyebrow dark>AI-native GTM partner</Eyebrow>
            <Heading as="h1">
              Growth, <span className="accent text-gradient pr-1">engineered</span> by AI.
            </Heading>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">
              We build AI-native revenue systems: 16 agents for positioning, content, outbound, ABM and CRM, working as one GTM
              engine. Senior people own the strategy. You own everything we build.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={site.bookingHref}>
                Book a GTM Diagnostic <Arrow />
              </Button>
              <Button href="#engine" variant="ghost-dark">
                See the engine
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-white/50">
              <li><span className="text-glow">●</span> Human-approved outreach</li>
              <li><span className="text-violet">●</span> You own the data and accounts</li>
              <li><span className="text-coral">●</span> Live in under 90 days</li>
            </ul>
          </div>
          <EngineOrbit />
        </Container>
      </section>

      {/* TOOL STRIP */}
      <div className="overflow-hidden border-y border-white/10 bg-abyss-2 py-5">
        <div className="flex w-max animate-marquee gap-12 pr-12">
          {[...tools, ...tools].map((t, i) => (
            <span key={`${t}-${i}`} className="font-mono text-sm uppercase tracking-[0.2em] text-white/40">
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* PROBLEM */}
      <Section tone="light">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Eyebrow>The real problem</Eyebrow>
            <Heading>
              You don&apos;t have a marketing problem. You have a <Accent>revenue system</Accent> problem.
            </Heading>
            <p className="mt-6 text-lg text-ink-soft">
              Most B2B teams are spending more on growth than ever and still not growing. Not because they lack effort, but
              because nothing is connected.
            </p>
          </div>
          <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {symptoms.map((s, i) => (
              <div key={s.title} className="relative overflow-hidden rounded-2xl border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-aqua/10">
                <span className={`absolute inset-x-0 top-0 h-1 ${splash[splashCycle[i % 5]].bg}`} />
                <span className={`font-mono text-xs ${splash[splashCycle[i % 5]].textDark}`}>0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* THE SHIFT */}
      <Section tone="aqua">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>The shift</Eyebrow>
            <Heading>
              Not another agency. Not another tool. A <Accent>system</Accent>.
            </Heading>
          </div>
          <div className="mt-12 overflow-x-auto rounded-3xl border border-line bg-white">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-line">
                  <th className="p-5 font-medium text-ink-soft" />
                  <th className="p-5 font-semibold">Traditional agency</th>
                  <th className="p-5 font-semibold">AI SDR tool</th>
                  <th className="bg-abyss p-5 font-semibold text-glow">GrowthGennie</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-0">
                    <td className="p-5 font-medium">{row.label}</td>
                    <td className="p-5 text-ink-soft">{row.agency}</td>
                    <td className="p-5 text-ink-soft">{row.tool}</td>
                    <td className="bg-abyss p-5 font-medium text-white">{row.gg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* ENGINE */}
      <Section tone="dark" id="engine" className="overflow-hidden">
        <div className="grid-bg mask-fade pointer-events-none absolute inset-0" />
        <Container className="relative">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <Eyebrow dark>The GrowthGennie Engine</Eyebrow>
              <Heading>
                16 agents. One production line. <Accent glow>Compounding</Accent> every week.
              </Heading>
            </div>
            <p className="max-w-sm text-white/60">
              Each agent does one job well and hands a clear output to the next. Quality stations catch weak work. A feedback
              loop makes the whole line sharper every week.
            </p>
          </div>
          <div className="mt-14">
            <EngineExplorer />
          </div>
          <div className="mt-10">
            <Link href="/ai-gtm-engine" className="inline-flex items-center gap-2 font-semibold text-glow hover:underline">
              Explore the full engine <Arrow />
            </Link>
          </div>
        </Container>
      </Section>

      {/* SOLUTIONS */}
      <Section tone="light">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>Solutions</Eyebrow>
            <Heading>
              Five ways in. <Accent>One engine</Accent> underneath.
            </Heading>
            <p className="mt-5 text-lg text-ink-soft">Start where the revenue leak is biggest. Every solution plugs into the same system.</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <Link
                key={s.slug}
                href={`/solutions/${s.slug}`}
                className={`group flex flex-col justify-between rounded-3xl border border-line bg-white p-7 transition hover:border-aqua hover:shadow-xl hover:shadow-aqua/10 ${
                  i === 0 ? "lg:col-span-2" : ""
                }`}
              >
                <div>
                  <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-mono text-xs font-semibold text-abyss ${splash[s.color].bg}`}>
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 text-2xl font-semibold tracking-tight">{s.name}</h3>
                  <p className="mt-2 text-ink-soft">{s.short}</p>
                </div>
                <div className={`mt-8 rounded-2xl p-4 ${splash[s.color].bgSoft}`}>
                  <p className={`font-mono text-[10px] uppercase tracking-[0.18em] ${splash[s.color].textDark}`}>AI layer</p>
                  <p className="mt-1 text-sm text-ink">{s.aiLayer}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-aqua-700 group-hover:gap-3">
                  Learn more <Arrow />
                </span>
              </Link>
            ))}
            <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl bg-abyss p-7 text-white md:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:p-10">
              <div className="splash pointer-events-none absolute inset-0 opacity-70" />
              <div className="relative">
                <p className="font-mono text-xs text-glow">Not sure where to start?</p>
                <p className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">The diagnostic tells you.</p>
                <p className="mt-2 max-w-xl text-white/60">Two weeks, one clear map of where your revenue is leaking and what to fix first.</p>
              </div>
              <Button href={site.bookingHref} className="relative shrink-0 self-start lg:self-center">
                Book a diagnostic <Arrow />
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* PROCESS */}
      <Section tone="aqua">
        <Container>
          <div className="max-w-2xl">
            <Eyebrow>How it works</Eyebrow>
            <Heading>
              From diagnosis to <Accent>compounding</Accent> growth.
            </Heading>
          </div>
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <li key={p.step} className="relative rounded-3xl border border-line bg-white p-7">
                <div className="flex items-baseline justify-between">
                  <span className={`text-5xl font-semibold tracking-tighter ${splash[splashCycle[i]].textDark} opacity-40`}>{p.step}</span>
                  <span className="font-mono text-[11px] text-aqua-700">{p.time}</span>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      {/* TRUST */}
      <Section tone="dark">
        <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-glow/60 to-transparent" />
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <Eyebrow dark>Our promises</Eyebrow>
              <Heading>
                AI does the volume. <Accent glow>People</Accent> own the judgment.
              </Heading>
              <p className="mt-6 text-white/60">
                Buyers have been burned by autonomous AI tools that torch domains and send generic copy. We built the
                opposite.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {promises.map((p, i) => (
                <div key={p.title} className="rounded-2xl border border-white/10 bg-abyss-2 p-6">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-full bg-white/5 ${splash[splashCycle[i]].text}`}>✓</span>
                  <h3 className="mt-4 font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* PROOF */}
      <Section tone="light">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2">
            <div>
              <Eyebrow>Proof</Eyebrow>
              <Heading>
                Same team size. <Accent>3–5x</Accent> the output.
              </Heading>
              <p className="mt-6 text-ink-soft">
                A 12-week sample from a client running the engine, compared with their previous in-house team (anonymized,
                from the AI-Led Growth Playbook 2026).
              </p>
              <figure className="mt-10 rounded-3xl border border-line bg-white p-7">
                <blockquote className="text-lg leading-relaxed">
                  <Placeholder label="Add real testimonial">
                    &ldquo;Client quote about the result GrowthGennie delivered goes here.&rdquo;
                  </Placeholder>
                </blockquote>
                <figcaption className="mt-5 text-sm text-ink-soft">
                  <Placeholder label="Add name">Name, Title, Company</Placeholder>
                </figcaption>
              </figure>
            </div>
            <div className="overflow-hidden rounded-3xl border border-line bg-white">
              <div className="grid grid-cols-[1.6fr_1fr_1fr] border-b border-line bg-light-aqua px-6 py-4 font-mono text-[11px] uppercase tracking-wider text-ink-soft">
                <span>12-week average</span>
                <span>Before</span>
                <span className="text-aqua-700">With engine</span>
              </div>
              {throughput.map((t) => (
                <div key={t.metric} className="grid grid-cols-[1.6fr_1fr_1fr] items-center border-b border-line px-6 py-5 last:border-0">
                  <span className="text-sm font-medium">{t.metric}</span>
                  <span className="text-2xl font-semibold text-ink-soft/60">{t.before}</span>
                  <span className="text-3xl font-semibold tracking-tight text-aqua-700">{t.after}</span>
                </div>
              ))}
              <div className="bg-abyss px-6 py-5 text-white">
                <p className="text-sm text-white/60">Replacement cost</p>
                <p className="mt-1 text-xl font-semibold">
                  ~$640K/yr team <span className="text-white/40">→</span> <span className="text-glow">~$170–240K/yr</span> operator +
                  stack
                </p>
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="light" className="pt-0 sm:pt-0">
        <Container className="grid gap-12 lg:grid-cols-[1fr_2fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <Heading className="lg:text-[2.75rem]">
              Questions we get <Accent>before</Accent> the diagnostic.
            </Heading>
          </div>
          <Faq items={faqs} />
        </Container>
      </Section>

      {/* CTA */}
      <section className="bg-mist px-5 pb-24 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-abyss px-8 py-20 text-center text-white sm:py-24">
          <div className="grid-bg mask-fade pointer-events-none absolute inset-0" />
          <div className="splash pointer-events-none absolute inset-0" />
          <div className="relative">
            <Heading className="mx-auto max-w-3xl">
              Tell us your <span className="accent text-gradient pr-1">revenue goal</span>.
            </Heading>
            <p className="mx-auto mt-5 max-w-xl text-white/65">
              We&apos;ll show you the engine that gets you there: which agents, which channels, and what changes in your first
              90 days.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <Button href={site.bookingHref}>
                Book a GTM Diagnostic <Arrow />
              </Button>
              <Button href="/playbook" variant="ghost-dark">
                Get the free playbook
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
