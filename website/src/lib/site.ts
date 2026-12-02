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

/**
 * The Growth Architecture: six connected systems (buckets), each holding several services.
 * Names and structure follow the Figma design; Intelligence Layer is the foundation under the other five.
 */
export type Service = {
  slug: string;
  name: string;
  short: string;
};

export type GrowthSystem = {
  slug: string;
  n: string;
  color: SplashColor;
  name: string;
  /** Short verb line from the design, e.g. "Plan with clarity". */
  tagline: string;
  summary: string;
  /** How AI is built into this system. */
  aiInside: string;
  services: Service[];
  foundation?: boolean;
};

export const architecture: GrowthSystem[] = [
  {
    slug: "revenue-architecture",
    n: "01",
    color: "violet",
    name: "Revenue Architecture",
    tagline: "Plan with clarity",
    summary: "Diagnose the real revenue problem and design the system that fixes it, before anything gets built.",
    aiInside: "AI market, competitor and ICP research",
    services: [
      { slug: "revenue-diagnostic", name: "Revenue Diagnostic", short: "Find where revenue actually leaks: market, funnel, data, stack and team." },
      { slug: "gtm-strategy", name: "GTM Strategy & Positioning", short: "ICP, positioning and messaging that win the deals you want." },
      { slug: "founder-led-growth", name: "Founder-Led Growth System", short: "Turn the founder's voice and instinct into a repeatable pipeline engine." },
      { slug: "gtm-engineering", name: "GTM Engineering", short: "The signal, data, routing and play infrastructure underneath your GTM." },
    ],
  },
  {
    slug: "revenue-operations",
    n: "02",
    color: "lime",
    name: "Revenue Operations",
    tagline: "Operate efficiently",
    summary: "A CRM and operating rhythm your revenue team trusts every day.",
    aiInside: "AI enrichment, dedupe, scoring and routing",
    services: [
      { slug: "hubspot-architecture", name: "HubSpot Architecture", short: "Data model, pipelines and lifecycle built for how you actually sell." },
      { slug: "crm-automation", name: "Automation & Routing", short: "Lead routing, handoffs and workflows that never drop a lead." },
      { slug: "revenue-reporting", name: "Reporting & Attribution", short: "Every deal traced back to the signal and play that created it." },
    ],
  },
  {
    slug: "revenue-assets",
    n: "03",
    color: "sun",
    name: "Revenue Assets",
    tagline: "Build & optimize",
    summary: "The website, content and sales assets that convert attention into pipeline.",
    aiInside: "AI-assisted production and conversion testing",
    services: [
      { slug: "conversion-website", name: "Conversion Website", short: "A website built to convert buyers, not just describe you." },
      { slug: "sales-enablement", name: "Sales Enablement", short: "Decks, one-pagers, battle cards and case studies your reps use." },
      { slug: "lead-magnets", name: "Lead Magnets & Content Assets", short: "Assets that capture intent: tools, guides, benchmarks." },
    ],
  },
  {
    slug: "demand-generation",
    n: "04",
    color: "coral",
    name: "Demand Generation",
    tagline: "Drive demand",
    summary: "Repeatable engines that create qualified attention: outbound, account-based and inbound.",
    aiInside: "AI personalisation, human-approved before anything sends",
    services: [
      { slug: "outbound-revenue", name: "Outbound Revenue Architecture", short: "Signal-led email and LinkedIn outbound, built on solid deliverability." },
      { slug: "abm-whale-hunter", name: "ABM · Whale Hunter Method", short: "Land the named accounts that would change your year." },
      { slug: "inbound-lead-acquisition", name: "Inbound Lead Acquisition", short: "SEO, AEO, content and paid that pull in-market buyers to you." },
    ],
  },
  {
    slug: "agentic-operations",
    n: "05",
    color: "aqua",
    name: "Agentic Operations",
    tagline: "Automate intelligently",
    summary: "AI workflows that take repetitive work off your team, with people in the loop.",
    aiInside: "Claude, n8n and Clay workflows you own",
    services: [
      { slug: "ai-workflows", name: "AI Workflow Automation", short: "Automate research, prep, follow-ups and admin across your stack." },
      { slug: "ai-research-enrichment", name: "AI Research & Enrichment", short: "Account research and enrichment that runs on every new record." },
      { slug: "ai-content-ops", name: "AI Content Operations", short: "Voice-matched content workflows that ship weekly without losing quality." },
    ],
  },
  {
    slug: "intelligence-layer",
    n: "06",
    color: "violet",
    name: "Intelligence Layer",
    tagline: "The foundation · AI + Data",
    summary: "The layer beneath all five: data in, insight out, decisions tuned every week.",
    aiInside: "Signals, unified data and weekly AI insights",
    foundation: true,
    services: [
      { slug: "data-foundation", name: "Data Foundation", short: "Clean, unified account and contact data across every tool." },
      { slug: "signals-intent", name: "Signals & Intent", short: "Website visitors, hiring, funding and job-change signals in one feed." },
      { slug: "revenue-intelligence", name: "Revenue Intelligence", short: "Dashboards and weekly insights on what's working and what to change." },
    ],
  },
];

export const allServices = architecture.flatMap((sys) => sys.services.map((svc) => ({ ...svc, system: sys })));

export const navLinks = [
  { href: "/growth-architecture", label: "Growth Architecture" },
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
