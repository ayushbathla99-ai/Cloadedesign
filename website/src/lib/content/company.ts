import type { Item, QA } from "./types";

export const phases: { n: string; name: string; title: string; body: string; audit: string[]; deliverables: string[] }[] = [
  {
    n: "01",
    name: "Diagnose",
    title: "Before we recommend anything, we understand everything.",
    body: "Most agencies run a 30-minute discovery call, assume they understand your business and start pitching. We run a deep diagnostic that maps your entire revenue system: where it works, where it leaks and what's actually holding growth back.",
    audit: ["Market position and ICP", "Funnel conversion and velocity", "CRM and data quality", "Stack and workflows", "Team, ownership and handoffs"],
    deliverables: ["Revenue diagnostic report", "ICP definition", "Funnel gap analysis", "Stack audit summary", "Priority problem statement"],
  },
  {
    n: "02",
    name: "Architect",
    title: "A blueprint built around your problem, not our service menu.",
    body: "We design your growth system: which capabilities, channels, tools and AI workflows you need, in which order. No two clients get the same architecture, and we only include what the diagnosis requires.",
    audit: ["Target architecture across the five pillars", "Data flows and source of truth", "Plays, routing and human checkpoints", "Build sequence by impact and effort"],
    deliverables: ["Growth system blueprint", "Prioritised roadmap", "Data and integration map", "Success metrics and owners"],
  },
  {
    n: "03",
    name: "Build",
    title: "One team builds it, integrated from day one.",
    body: "CRM, automation, AI agents, campaigns, website or brand: whatever the architecture calls for, built by us inside your own tools and connected as one system. No handoffs between agencies.",
    audit: ["Implementation inside your accounts", "Integrations and data sync", "AI workflows with approval points", "Testing and QA end to end"],
    deliverables: ["Working system in your tools", "Documentation and runbooks", "Dashboards", "Team training"],
  },
  {
    n: "04",
    name: "Execute",
    title: "We run it with you until it's producing.",
    body: "We launch the plays, run the first cycles alongside your team and fix what real-world use reveals. Your people learn the system by operating it, not by reading about it.",
    audit: ["Launch and first-cycle operation", "Weekly performance reviews", "Copy, targeting and workflow tuning", "Adoption and enablement"],
    deliverables: ["Live plays and campaigns", "Weekly performance notes", "Updated playbooks", "Enablement sessions"],
  },
  {
    n: "05",
    name: "Compound",
    title: "The system gets smarter every week.",
    body: "The Intelligence Layer feeds results back into targeting, messaging and priorities, so performance improves instead of decaying the moment the project ends. You own it; we stay on as long as we add value.",
    audit: ["Attribution and pipeline analysis", "Experiment backlog", "Quarterly re-diagnosis", "New pillars as you scale"],
    deliverables: ["Optimisation roadmap", "Quarterly system review", "Experiment results", "Expansion plan"],
  },
];

export const principles: Item[] = [
  { t: "Diagnosis before prescription", d: "We never recommend a solution before we understand the problem, even if you think you already know what you need." },
  { t: "Outcomes over outputs", d: "We're measured on pipeline, revenue and velocity, not hours, impressions or activity reports." },
  { t: "Honesty before comfort", d: "We'll tell you when your ICP is wrong, your strategy has a gap, or something we built isn't performing. Early and directly." },
  { t: "AI is infrastructure, not decoration", d: "We build AI into the operating layer of your growth system where it creates compounding value, not into a chatbot on your homepage." },
  { t: "One team owns the full arc", d: "Strategy, technology and execution under one roof, because every handoff is where quality and intention get lost." },
  { t: "Only what the diagnosis requires", d: "We activate what's necessary, never more. Our reputation is built on results, not invoice value." },
];

export const oldVsNew: [string, string][] = [
  ["Start with their service menu and fit your business in", "Start with your revenue problem and design around it"],
  ["Skip diagnosis and go straight to execution", "Diagnose first, always. Blueprint before build."],
  ["Strategy and execution handled by different teams", "One integrated team owns strategy through execution"],
  ["Tools implemented independently of each other", "Every tool and channel connected as one system"],
  ["AI added as a bolt-on", "AI as the operating layer, built into every phase"],
  ["Report on activity: clicks, impressions, hours", "Report on outcomes: pipeline, revenue, velocity"],
  ["End the engagement at delivery", "Optimise continuously, so the system gets smarter"],
];

export const values: Item[] = [
  { t: "Radical honesty", d: "We say the uncomfortable thing early, when it's still cheap to fix, instead of the comfortable thing that costs you later." },
  { t: "Systems thinking", d: "We don't fix symptoms. We find the constraint, architect the whole and make the parts work as one." },
  { t: "Speed with intention", d: "Fast, but never reckless. We move quickly because the architecture is clear, not because we're skipping the thinking." },
  { t: "End-to-end ownership", d: "No handoffs, no “that's another team's problem.” We own the outcome from diagnosis to compounding result." },
  { t: "Compounding impact", d: "We build systems that get smarter over time, so results improve instead of decaying when we step back." },
  { t: "Results over invoice value", d: "We only activate what the diagnosis says is necessary. Our reputation is the product, not the size of the engagement." },
];

export const industries: Item[] = [
  { t: "B2B SaaS & tech", d: "From demo requests to pipeline velocity." },
  { t: "Professional services", d: "From complex sales to digital growth." },
  { t: "B2B enterprise", d: "From named accounts to multi-threaded deals." },
  { t: "B2C & D2C", d: "From first purchase to lifetime value." },
];

export const howFaqs: QA[] = [
  { q: "Do we have to go through every phase, or can we start at Build?", a: "We always start with the diagnosis. We understand the instinct to skip ahead, but in our experience the diagnosis often reveals that the problem is somewhere other than expected, and building the wrong thing well is the most expensive outcome." },
  { q: "What if we already have an agency running our marketing?", a: "That's common. We can work alongside them, focusing on the system (data, CRM, signals and automation) that makes their work more effective, or take over specific pillars if the diagnosis shows it's needed." },
  { q: "How involved does our team need to be?", a: "Most involvement is up front: interviews, data access and decisions during Diagnose and Architect. During Build we need a named owner for approvals. In Execute, your team operates the system with us." },
  { q: "What happens if the diagnosis reveals a different problem than expected?", a: "We show you the evidence and adjust the plan. That's the point of diagnosing first." },
  { q: "How does the AI layer actually work? Is it just ChatGPT?", a: "No. AI is built into workflows: research, enrichment, scoring, drafting, routing and reporting, running in your tools with data access, rules, logging and human approval points." },
];

export const aboutFaqs: QA[] = [
  { q: "How big is GrowthGennie?", a: "We're a focused team of practitioners, not a large agency with layers of junior execution. We scale through the same AI-powered systems we build for clients." },
  { q: "Where do you work?", a: "We work remotely with clients across time zones, with working sessions scheduled around your team." },
  { q: "What industries do you specialise in?", a: "B2B SaaS and tech, professional services and B2B enterprise, plus B2C and D2C brands with considered purchases. The diagnostic approach is the same; the architecture differs." },
  { q: "What makes you different from other agencies claiming similar things?", a: "We diagnose before we prescribe, build AI into the operating layer rather than selling it as a feature, own the full arc from strategy to optimisation, and hand you ownership of everything we build." },
];
