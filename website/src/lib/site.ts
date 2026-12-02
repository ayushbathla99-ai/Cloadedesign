// Central site content. Pages and components read from here so copy stays consistent.

export const site = {
  name: "GrowthGennie",
  tagline: "AI-native GTM systems",
  description:
    "GrowthGennie builds AI-native revenue systems: positioning, content, outbound, ABM and CRM run as one agent-powered GTM engine, with a human quality layer on top.",
  bookingHref: "/contact",
};

export type SplashColor = "aqua" | "violet" | "sun" | "coral" | "lime";

export type Solution = {
  slug: string;
  color: SplashColor;
  name: string;
  short: string;
  aiLayer: string;
};

export const solutions: Solution[] = [
  {
    slug: "founder-led-growth",
    color: "violet",
    name: "Founder-Led Growth",
    short: "Turn the founder's voice into a pipeline channel on LinkedIn and beyond.",
    aiLayer: "Voice-matched Copywriter + Repurposing Engine ship 10x the content without losing the founder's tone.",
  },
  {
    slug: "outbound-revenue",
    color: "coral",
    name: "Outbound Revenue",
    short: "Signal-based outbound that books meetings instead of burning domains.",
    aiLayer: "Signal & Outbound agent spots buying triggers and drafts outreach a person approves.",
  },
  {
    slug: "abm-whale-hunter",
    color: "sun",
    name: "ABM Whale Hunter",
    short: "Land the 50 accounts that would change your year.",
    aiLayer: "ABM Researcher maps every buying committee and briefs your team before each touch.",
  },
  {
    slug: "gtm-engineering",
    color: "aqua",
    name: "GTM Engineering",
    short: "The data, enrichment, scoring and automation underneath your revenue motion.",
    aiLayer: "Agents written in code (Claude, n8n, Clay) that run at any volume, owned by you.",
  },
  {
    slug: "hubspot-revops",
    color: "lime",
    name: "HubSpot & RevOps",
    short: "A CRM your team trusts and your agents can read and write.",
    aiLayer: "CRM/RevOps agent keeps data clean, routes and scores leads, and flags pipeline risk.",
  },
];

export const navLinks = [
  { href: "/ai-gtm-engine", label: "AI GTM Engine" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/about", label: "About" },
  { href: "/playbook", label: "Playbook" },
];

export type Agent = {
  n: string;
  name: string;
  job: string;
};

export type AgentStage = {
  id: string;
  color: SplashColor;
  label: string;
  summary: string;
  agents: Agent[];
};

// The 13 agents come from the AI-Led Growth Playbook 2026. The Revenue layer (R1–R3)
// extends the engine to outbound, ABM and CRM work.
export const engineStages: AgentStage[] = [
  {
    id: "research",
    color: "aqua",
    label: "Research",
    summary: "Understand the market before writing a single word.",
    agents: [
      { n: "01", name: "Positioning Researcher", job: "Maps the live market and finds the angle competitors left open." },
      { n: "02", name: "ICP & Pain Mapper", job: "Builds a buyer dossier so specific that nothing is written for 'everyone'." },
      { n: "10", name: "Competitor Intelligence", job: "Tracks competitor moves weekly and flags the ones that matter." },
    ],
  },
  {
    id: "create",
    color: "violet",
    label: "Create",
    summary: "Plan and produce content in your voice, at volume.",
    agents: [
      { n: "03", name: "Content Strategist", job: "Turns positioning into a quarterly plan by buyer-journey stage." },
      { n: "04", name: "Copywriter", job: "Writes voice-matched copy, ready for human polish, never auto-published." },
      { n: "05", name: "Repurposing Engine", job: "Turns one anchor piece into 8 to 12 native formats." },
      { n: "06", name: "SEO & AEO Optimizer", job: "Optimizes for Google and for being cited by ChatGPT, Claude and Perplexity." },
      { n: "09", name: "Lead Magnet Builder", job: "Turns proven angles into gated assets that capture intent." },
    ],
  },
  {
    id: "distribute",
    color: "sun",
    label: "Distribute & Measure",
    summary: "Ship where buyers are, then learn what worked.",
    agents: [
      { n: "07", name: "Distribution Planner", job: "Decides where, when and how every piece ships and gets amplified." },
      { n: "08", name: "Performance Analyst", job: "Turns analytics into a 'what to do next' brief, not a dashboard." },
    ],
  },
  {
    id: "revenue",
    color: "coral",
    label: "Revenue Layer",
    summary: "Turn attention into pipeline across outbound, ABM and CRM.",
    agents: [
      { n: "R1", name: "Signal & Outbound", job: "Watches hiring, funding and intent signals and drafts outreach for approval." },
      { n: "R2", name: "ABM Researcher", job: "Maps buying committees and briefs reps before every touch." },
      { n: "R3", name: "CRM / RevOps", job: "Keeps HubSpot clean, routes and scores leads, flags pipeline risk." },
    ],
  },
  {
    id: "quality",
    color: "lime",
    label: "Quality & Learning",
    summary: "Nothing ships unchecked. Every week the engine gets sharper.",
    agents: [
      { n: "11", name: "Anti-Slop Grader", job: "Grades every output against a rubric and rejects weak work before it ships." },
      { n: "12", name: "Feedback Loop", job: "Turns results and grader scores into better prompts every week." },
      { n: "13", name: "Orchestrator", job: "Runs the chain, holds state and surfaces the decisions a human must make." },
    ],
  },
];

export const faqs = [
  {
    q: "What is an AI GTM agency?",
    a: "An AI GTM agency builds and runs your go-to-market (positioning, content, outbound, ABM and CRM) with AI agents doing the high-volume work and senior people owning strategy and approval. GrowthGennie runs a 16-agent engine with a human quality layer, so you get the output of a full team without the headcount.",
  },
  {
    q: "How is GrowthGennie different from a GTM engineering or Clay agency?",
    a: "GTM engineering agencies build the pipes: data, enrichment and sequencing. We build the pipes and the message that flows through them: positioning, content and ABM strategy, all wired into one system with your CRM as the spine.",
  },
  {
    q: "Do you use fully autonomous AI SDRs?",
    a: "No. Agents research, enrich, score and draft. A person approves targeting and copy before anything is sent. Fully autonomous AI SDRs tend to burn domains and send generic messages to bad lists.",
  },
  {
    q: "Who owns the systems, data and accounts?",
    a: "You do. Domains, mailboxes, CRM, prompts, workflows and documentation stay under your admin control. If we stop working together, the engine keeps running.",
  },
  {
    q: "How long until we see results?",
    a: "The diagnostic takes about two weeks. Most teams have their first agents live in weeks 3 to 4 and the full engine running inside 90 days, following the rollout in our playbook.",
  },
  {
    q: "Which tools do you work with?",
    a: "Claude, HubSpot, Clay, Apollo, n8n, Instantly, HeyReach, Ahrefs and the rest of the modern GTM stack. We are tool-agnostic and recommend only what fits your motion and budget.",
  },
];

export const tools = [
  "Claude",
  "HubSpot",
  "Clay",
  "Apollo",
  "n8n",
  "Instantly",
  "HeyReach",
  "Ahrefs",
  "Salesforce",
  "Attio",
  "LinkedIn",
  "Airtable",
];
