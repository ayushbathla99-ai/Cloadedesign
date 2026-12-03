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

export type SplashColor = "aqua" | "violet" | "sun" | "coral" | "lime" | "luminous";

/**
 * The Growth Architecture: five connected systems (buckets), each holding several services.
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
  /** Verb line from the design, e.g. "Plan with clarity". */
  tagline: string;
  /** Optional subtitle from the design (Agentic Operations: "AI-Native Execution Infrastructure"). */
  subtitle?: string;
  summary: string;
  /** How AI is built into this system. */
  aiInside: string;
  tools: string[];
  services: Service[];
  /** Mega-menu "What it delivers" spotlight. */
  delivers: { line: string; stat: string; statLabel: string };
  /** Key growth figure for the pillar. Taken from current industry research (source + href kept for reference, not shown). */
  benchmark: { stat: string; line: string; source: string; href: string };
};

// The five pillars. Gennie Studio holds everything a buyer sees: brand, web, UX, product, collateral and video.
export const architecture: GrowthSystem[] = [
  {
    slug: "revenue-architecture",
    n: "01",
    color: "lime",
    name: "Revenue Architecture",
    tagline: "Plan with clarity",
    summary: "Diagnose the real revenue problem and design the go-to-market that fixes it, before anything gets built.",
    aiInside: "AI market, competitor and ICP research",
    tools: ["Claude", "Clay", "Gong", "Ahrefs"],
    delivers: { line: "Clarity on where revenue leaks, and what to build first.", stat: "1", statLabel: "blueprint connecting market, funnel, data and team." },
    benchmark: { stat: "28%", line: "faster revenue growth for B2B companies that build their go-to-market around the customer.", source: "Forrester, 2024", href: "https://www.forrester.com/press-newsroom/forrester-b2b-summit-north-america-2024-new-research/" },
    services: [
      { slug: "founder-led-growth", name: "Founder-Led Growth", short: "Turn the founder's voice and instinct into a repeatable pipeline engine." },
      { slug: "revenue-diagnostic", name: "Revenue Diagnostic", short: "Find where revenue actually leaks: market, funnel, data, stack and team." },
      { slug: "gtm-engineering", name: "GTM Engineering", short: "An AI-native GTM engine: shared context, signals, research agents, approvals and evals, built in your stack." },
    ],
  },
  {
    slug: "revenue-operations",
    n: "02",
    color: "violet",
    name: "Revenue Operations",
    tagline: "Operate efficiently",
    summary: "A CRM and data backbone your revenue team trusts every day.",
    aiInside: "AI enrichment, dedupe, scoring and routing",
    tools: ["HubSpot", "Zoho", "Salesforce", "n8n"],
    delivers: { line: "One trusted customer record from first touch to renewal.", stat: "4", statLabel: "RevOps services on one connected CRM backbone." },
    benchmark: { stat: "60%", line: "of a rep's week is lost to admin and data entry. Clean RevOps wins that selling time back.", source: "Salesforce State of Sales, 2026", href: "https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/reports/sales/salesforce-state-of-sales-report-2026.pdf" },
    services: [
      { slug: "hubspot-solutions", name: "HubSpot Solutions", short: "Implementation, pipelines, lifecycle, automation and reporting in HubSpot." },
      { slug: "zoho-solutions", name: "Zoho Solutions", short: "Zoho CRM and One set up around your actual sales motion." },
      { slug: "data-integration", name: "Data Integration", short: "Connect your CRM, product, billing and marketing tools into one clean view." },
      { slug: "crm-migration", name: "CRM Migration", short: "Move CRMs without losing data, history or a week of selling." },
    ],
  },
  {
    slug: "demand-generation",
    n: "03",
    color: "coral",
    name: "Demand Generation",
    tagline: "Drive demand",
    summary: "Repeatable engines that create qualified attention: inbound, outbound and account-based.",
    aiInside: "AI personalisation, human-approved before anything sends",
    tools: ["Clay", "Apollo", "Instantly", "HeyReach", "LinkedIn"],
    delivers: { line: "Pipeline you can predict, not pipeline you hope for.", stat: "3", statLabel: "channels working as one coordinated motion." },
    benchmark: { stat: "5.5%+", line: "reply rates for top-performing outbound, against a 3.4% average. Signals and clean infrastructure close the gap.", source: "Instantly benchmark report, 2026", href: "https://instantly.ai/blog/cold-email-reply-rate-benchmarks" },
    services: [
      { slug: "inbound-lead-acquisition", name: "Inbound Lead Acquisition", short: "SEO, AEO, content and paid that pull in-market buyers to you." },
      { slug: "outbound-revenue-architecture", name: "Outbound Revenue Architecture", short: "Signal-led email and LinkedIn outbound, built on solid deliverability." },
      { slug: "abm-whale-hunter", name: "Account-Based Marketing: The Whale Hunter Method", short: "Coordinated plays to land the named accounts that would change your year." },
    ],
  },
  {
    slug: "agentic-operations",
    n: "04",
    color: "aqua",
    name: "Agentic Operations",
    tagline: "Automate intelligently",
    subtitle: "AI-Native Execution Infrastructure",
    summary: "AI agents and workflows that take repetitive work off your team, with people in the loop.",
    aiInside: "Agents built on Claude, n8n and your own data",
    tools: ["Claude", "n8n", "Clay", "Slack"],
    delivers: { line: "Repetitive work done by agents. Decisions kept with people.", stat: "1", statLabel: "human approval point on every action that reaches a buyer." },
    benchmark: { stat: "69%", line: "of buyers still want a person to validate AI. Agents do the work, your team keeps the trust.", source: "Gartner, 2026", href: "https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sixty-nine-percent-of-b-two-b-buyers-turn-to-sales-reps-to-validate-ai-generated-insights" },
    services: [
      { slug: "ai-agent-development", name: "AI Agent Development", short: "Custom agents for research, prep, follow-up and admin, owned by you." },
      { slug: "team-intelligence-systems", name: "Team Intelligence Systems", short: "Give every rep and marketer instant answers from your own knowledge and data." },
      { slug: "agentic-automation-workflows", name: "Agentic Automation Workflows", short: "Multi-step workflows across your stack that run with human approval points." },
    ],
  },
  {
    slug: "gennie-studio",
    n: "05",
    color: "luminous",
    name: "Gennie Studio",
    tagline: "Design, build & create",
    subtitle: "Brand, web, product and video studio",
    summary: "Everything a buyer sees and touches: your brand, your website, your product and the content that sells it, designed by one studio around one story.",
    aiInside: "AI-assisted research, design exploration, conversion testing and personalised video",
    tools: ["Figma", "Webflow", "Next.js", "Hotjar", "Premiere Pro", "HeyGen"],
    delivers: { line: "One story, told the same way on every screen, asset and video.", stat: "1", statLabel: "studio for brand, web, product, collateral and video." },
    benchmark: { stat: "67%", line: "of B2B buyers prefer to buy without a rep, so your site and content have to sell first.", source: "Gartner, 2026", href: "https://www.gartner.com/en/newsroom/press-releases/2026-03-09-gartner-sales-survey-finds-67-percent-of-b2b-buyers-prefer-a-rep-free-experience" },
    services: [
      { slug: "brand-identity", name: "Brand Identity", short: "Positioning, verbal and visual identity that make you look as credible as you are." },
      { slug: "website-development", name: "Website Development", short: "Fast, flexible websites built to rank, get cited by AI search and convert." },
      { slug: "ux-conversion-optimization", name: "UX & Conversion Design", short: "Research and testing that turn the pages that matter into pipeline." },
      { slug: "ui-ux-product-design", name: "Product & App Design", short: "SaaS, dashboard and mobile app design, from user flows to a dev-ready design system." },
      { slug: "marketing-materials", name: "Marketing Materials", short: "Pitch decks, one-pagers, ads and sales enablement on one story." },
      { slug: "video-production-editing", name: "Video Production & Editing", short: "Product demos, explainers, founder content and ads, cut for every channel." },
      { slug: "ai-personalised-video", name: "AI & Personalised Video", short: "A personalised video for each target account, at outbound scale." },
    ],
  },
];

/** The Intelligence Layer (AI + Data): the foundation under all five pillars. */
export const intelligenceLayer = {
  name: "Intelligence Layer",
  tagline: "AI + Data",
  summary: "One connected ecosystem. Five integrated pillars. Powered by intelligence. Built for compounding growth.",
  steps: [
    { name: "Data Foundation", short: "Clean, unified data across every tool" },
    { name: "Integration Engine", short: "Every system connected and in sync" },
    { name: "Insight Layer", short: "Dashboards and signals that explain what's happening" },
    { name: "Optimization Layer", short: "Decisions and plays tuned from the insight" },
    { name: "Continuous Learning", short: "Every week the system gets smarter" },
  ],
};

export const allServices = architecture.flatMap((sys) => sys.services.map((svc) => ({ ...svc, system: sys })));

export const navLinks = [
  { href: "/growth-architecture", label: "Growth Architecture" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/about", label: "About" },
  { href: "/results", label: "Results" },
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
