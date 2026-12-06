import Mark from "@/components/Mark";
import type { Metadata } from "next";
import { FormCta, H2, Label, PageHero, Wrap } from "@/components/page/blocks";
import { splash, splashCycle } from "@/lib/colors";

export const metadata: Metadata = {
  title: "The AI-Led Growth Playbook 2026",
  description: "A free playbook on running a full GTM engine with a chain of AI agents: positioning, ICP, content, SEO and AEO, distribution, analytics and the quality layer most teams skip.",
};

const agents = [
  "Positioning Researcher",
  "ICP & Pain Mapper",
  "Content Strategist",
  "Copywriter",
  "Repurposing Engine",
  "SEO & AEO Optimizer",
  "Distribution Planner",
  "Performance Analyst",
  "Lead Magnet Builder",
  "Competitor Intelligence Monitor",
  "The Anti-Slop Grader",
  "The Feedback Loop Agent",
  "The Orchestrator",
];

const parts = [
  ["Part 0", "Why most AI marketing playbooks fail", "Prompt-hoarding, single-agent thinking and no quality layer, and the production-line reframe."],
  ["Part 1", "The 13 agents", "What each agent does, its inputs and outputs, and how it hands off to the next."],
  ["Part 2", "The chain visualised", "How the agents connect into one GTM production line."],
  ["Part 3", "The ROI math", "Replacement-cost and throughput models, and the honest tradeoffs."],
  ["Part 4", "Industry overlays", "How the chain changes for SaaS, e-commerce, agencies, experts and B2B services."],
  ["Part 5", "The 90-day rollout", "Foundation, content engine, distribution, analytics and compounding loops, week by week."],
];

export default function Playbook() {
  return (
    <>
      <PageHero
        kicker="Free playbook · 2026 edition"
        title={["The AI-Led ", "Growth Playbook."]}
        lede="How to run a full go-to-market engine with a chain of AI agents, from positioning and ICP to content, SEO and AEO, distribution and analytics, plus the quality layer most teams forget."
        primary={{ href: "#book", label: "Get the playbook" }}
        secondary={{ href: "#inside", label: "What's inside ↓" }}
      />

      <section id="inside" className="bg-white py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label>What&apos;s inside</Label>
            <H2 title={["Six parts, ", "one production line."]} className="mt-5" />
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {parts.map(([n, t, d], i) => (
              <div key={n} data-reveal data-reveal-delay={String((i % 3) * 70)} className="rounded-3xl border border-line bg-mist p-7">
                <span className={`font-mono text-xs ${splash[splashCycle[i]].text}`}>{n}</span>
                <h3 className="mt-4 text-xl font-semibold">{t}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{d}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="relative overflow-hidden bg-abyss py-24 text-white sm:py-28">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <Wrap className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-glow">The chain</p>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-5xl">
            Thirteen agents, <span className="accent text-gradient-dark">one orchestrated system.</span>
          </h2>
          <ol className="mt-14 flex flex-wrap gap-3">
            {agents.map((a, i) => (
              <li key={a} data-reveal data-reveal-delay={String(i * 40)} className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-2 pl-2 pr-5">
                <span className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-[11px] font-semibold text-ink ${splash[splashCycle[i % 6]].bg}`}>
                  <Mark i={i} />
                </span>
                <span className="text-sm">{a}</span>
              </li>
            ))}
          </ol>
        </Wrap>
      </section>

      <FormCta
        kicker="Free download"
        title={["Get the ", "playbook."]}
        body="Tell us where to send it. We'll also share the agent prompts and templates that go with it."
        covers={["The full 13-agent chain", "The 90-day rollout plan", "Industry overlays for your business model"]}
        question="What best describes you?"
        options={["B2B SaaS", "Agency", "B2B services", "E-commerce", "Solo expert or creator"]}
        submit="Send me the playbook"
        askMessage={false}
      />
    </>
  );
}
