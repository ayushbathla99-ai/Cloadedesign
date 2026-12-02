// Central site content. Pages and components read from here so copy stays consistent.
//
// Positioning: GrowthGennie implements modern, AI-native go-to-market systems.
// We don't sell "AI agents". We design and build the revenue system (signals, data,
// outbound, ABM, content and CRM wired together) with AI built into every layer,
// then hand it to a team that runs and owns it.

export const site = {
  name: "GrowthGennie",
  tagline: "AI-native GTM systems",
  description:
    "GrowthGennie designs and implements AI-native go-to-market systems for B2B companies: signals, data, outbound, ABM, content and CRM wired into one revenue system your team owns and runs.",
  bookingHref: "/contact",
};

export type SplashColor = "aqua" | "violet" | "sun" | "coral" | "lime";

export type Solution = {
  slug: string;
  color: SplashColor;
  name: string;
  short: string;
  /** How AI is built into this part of the system. */
  aiInside: string;
};

export const solutions: Solution[] = [
  {
    slug: "gtm-engineering",
    color: "aqua",
    name: "GTM Engineering",
    short: "The signal, data, enrichment and automation layer your whole revenue motion runs on.",
    aiInside: "AI research, waterfall enrichment and scoring built into the workflows.",
  },
  {
    slug: "outbound-revenue",
    color: "coral",
    name: "Outbound Revenue",
    short: "Signal-led email and LinkedIn outbound that books meetings without burning domains.",
    aiInside: "AI personalisation at scale, approved by a person before anything sends.",
  },
  {
    slug: "abm-whale-hunter",
    color: "sun",
    name: "ABM Whale Hunter",
    short: "A coordinated play to land the 50 accounts that would change your year.",
    aiInside: "AI account research and buying-committee mapping before every touch.",
  },
  {
    slug: "founder-led-growth",
    color: "violet",
    name: "Founder-Led Growth",
    short: "Turn the founder's voice into a pipeline channel on LinkedIn and in AI search.",
    aiInside: "AI-assisted content workflows that keep the founder's voice and ship weekly.",
  },
  {
    slug: "hubspot-revops",
    color: "lime",
    name: "HubSpot & RevOps",
    short: "A CRM your team trusts: clean data, routing, scoring, lifecycle and attribution.",
    aiInside: "AI enrichment, dedupe and scoring keep the CRM accurate on its own.",
  },
];

export const navLinks = [
  { href: "/gtm-system", label: "The GTM System" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/about", label: "About" },
  { href: "/playbook", label: "Playbook" },
];

/** The layers of the GTM system we implement, in the order an account moves through them. */
export type SystemLayer = {
  n: string;
  color: SplashColor;
  name: string;
  what: string;
  ai: string;
  /** What happens to one example account at this layer. */
  log: string;
  state: string;
};

export const systemLayers: SystemLayer[] = [
  {
    n: "01",
    color: "aqua",
    name: "Positioning & ICP",
    what: "Who you sell to, why they buy, and the message that wins.",
    ai: "AI market and competitor research",
    log: "ICP tier 1: Series B SaaS, 50–300 staff, new VP Sales",
    state: "in ICP",
  },
  {
    n: "02",
    color: "violet",
    name: "Signals & Intent",
    what: "Know which accounts are in-market right now.",
    ai: "Website visitors, hiring, funding and job-change signals",
    log: "signal: Acme visited /pricing 3x and is hiring a VP Sales",
    state: "in-market",
  },
  {
    n: "03",
    color: "sun",
    name: "Data & Enrichment",
    what: "Complete, verified accounts and contacts.",
    ai: "Waterfall enrichment and AI account research",
    log: "enriched: 6 decision-makers verified, tech stack + news pulled",
    state: "enriched",
  },
  {
    n: "04",
    color: "coral",
    name: "Scoring & Priority",
    what: "Your team works the best accounts first.",
    ai: "Fit + intent scoring",
    log: "scored 87/100 → priority account, owner assigned",
    state: "prioritized",
  },
  {
    n: "05",
    color: "violet",
    name: "Engagement",
    what: "Outbound, ABM and founder content working the same account.",
    ai: "AI-personalised email + LinkedIn, human-approved",
    log: "sequence live: email + LinkedIn + founder post, approved in Slack",
    state: "engaged",
  },
  {
    n: "06",
    color: "lime",
    name: "CRM & RevOps",
    what: "Routing, lifecycle stages and handoffs that never drop a lead.",
    ai: "Auto-routing, dedupe and sync",
    log: "reply detected → meeting booked → routed to AE in HubSpot",
    state: "meeting booked",
  },
  {
    n: "07",
    color: "aqua",
    name: "Measure & Improve",
    what: "Every deal traced back to the signal and play that created it.",
    ai: "Attribution and weekly AI insights",
    log: "pipeline attributed to signal + play; next week's plan updated",
    state: "pipeline ✓",
  },
];

export const faqs = [
  {
    q: "What is an AI-native GTM system?",
    a: "It is your go-to-market rebuilt for how B2B buying works now. Positioning, buying signals, data, outbound, ABM, content and your CRM are wired together as one system instead of separate tools and campaigns. AI is built into every layer (research, enrichment, scoring, personalisation, routing and reporting), and people own strategy and approvals.",
  },
  {
    q: "How is GrowthGennie different from a lead-gen or outbound agency?",
    a: "A lead-gen agency rents you activity. We implement the system that creates pipeline: the strategy, the data and signal layer, the engagement plays and the CRM underneath. It runs inside your accounts, your team operates it, and it keeps working after we step back.",
  },
  {
    q: "Do you replace my sales or marketing team?",
    a: "No. We make your existing team more productive. The system does the repetitive work (research, enrichment, list building, data hygiene, routing) so your people spend their time on conversations and decisions.",
  },
  {
    q: "Do you use fully autonomous AI SDRs?",
    a: "No. AI researches, enriches, scores and drafts. A person approves targeting and messaging before anything is sent. Fully autonomous AI SDRs tend to burn domains and send generic messages to the wrong people.",
  },
  {
    q: "Who owns the systems, data and accounts?",
    a: "You do. Domains, mailboxes, CRM, workflows, prompts and documentation stay under your admin control. We document and train your team so the system keeps running without us.",
  },
  {
    q: "Which tools do you work with?",
    a: "HubSpot, Clay, Claude, n8n, Apollo, Instantly, HeyReach, Attio, Salesforce, LinkedIn and the rest of the modern GTM stack. We're tool-agnostic and only recommend what fits your motion and budget.",
  },
];

export const tools = [
  "HubSpot",
  "Clay",
  "Claude",
  "n8n",
  "Apollo",
  "Instantly",
  "HeyReach",
  "Attio",
  "Salesforce",
  "LinkedIn Sales Navigator",
  "RB2B",
  "Smartlead",
  "Ahrefs",
  "Slack",
];
