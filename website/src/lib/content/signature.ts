// The "standout" layer for every service page:
// 1) an artifact window in the hero that shows a real deliverable (illustrative, never client data)
// 2) "What we do differently": one manifesto line plus a sharp them-vs-us contrast.

export type ArtifactRow = { a: string; b?: string; v?: number; tone?: "ok" | "warn" | "bad" };
export type Artifact = {
  title: string;
  meta: string;
  kind: "rules" | "log" | "checklist" | "bars";
  rows: ArtifactRow[];
  foot: string;
};
export type Difference = { manifesto: [string, string, string?]; them: string[]; us: string[] };

export const signatures: Record<string, { artifact: Artifact; difference: Difference }> = {
  "founder-led-growth": {
    artifact: {
      title: "Founder OS · decision rules",
      meta: "Extracted from won deals and working sessions",
      kind: "rules",
      rows: [
        { a: "Prospect names the problem before we pitch", b: "Founder joins the call. Otherwise SDR qualifies first." },
        { a: "New VP Sales hired at an ICP account", b: "Personal note from the founder within 48h" },
        { a: "Deal stalls 14 days after demo", b: "Agent drafts a teardown recap, founder approves" },
        { a: "Champion goes quiet", b: "Multi-thread to the economic buyer with the ROI page" },
      ],
      foot: "Each rule runs in the CRM: owner, trigger, play",
    },
    difference: {
      manifesto: ["Most founder-led growth programmes make you ", "post more.", " We make you needed less."],
      them: ["Coach the founder to create more content", "Hand over a generic sales playbook", "Hire an SDR and hope your instinct transfers"],
      us: ["Extract the judgment behind your wins into written decision rules", "Wire those rules into CRM triggers, agents and plays", "Keep you on the calls only you can win, and nothing else"],
    },
  },
  "revenue-diagnostic": {
    artifact: {
      title: "Revenue leak map",
      meta: "Where qualified pipeline is lost, by stage",
      kind: "bars",
      rows: [
        { a: "ICP fit of inbound", v: 38, b: "38% in ICP", tone: "bad" },
        { a: "MQL → meeting", v: 52, b: "SLA missed", tone: "warn" },
        { a: "Meeting → opportunity", v: 71, b: "Healthy", tone: "ok" },
        { a: "Data completeness", v: 44, b: "No owner", tone: "bad" },
        { a: "Opportunity → won", v: 63, b: "Single-threaded", tone: "warn" },
      ],
      foot: "Constraint #1: ICP fit at the top of the funnel",
    },
    difference: {
      manifesto: ["We don't sell the fix ", "before we find the leak."],
      them: ["Audit the channel they happen to sell", "Survey opinions and call it research", "Deliver a deck of best practices"],
      us: ["Audit market, funnel, data, stack and team together", "Work from your CRM data, won and lost deals", "Name one constraint and rank every fix by revenue impact"],
    },
  },
  "gtm-engineering": {
    artifact: {
      title: "Signal router · live",
      meta: "Signals in, owned actions out",
      kind: "log",
      rows: [
        { a: "09:12", b: "Pricing page ×3 · tier-1 account → AE task + Slack alert", tone: "ok" },
        { a: "09:40", b: "Job change: new Head of RevOps → enriched, play #4 queued", tone: "ok" },
        { a: "10:05", b: "Form fill · out of ICP → nurture, no rep time", tone: "warn" },
        { a: "11:30", b: "Funding round · fit 91 → founder intro drafted for approval", tone: "ok" },
      ],
      foot: "Every signal has an owner, an SLA and a play",
    },
    difference: {
      manifesto: ["A strategy that doesn't change what reps do on Monday ", "isn't a strategy."],
      them: ["ICP and positioning delivered as slides", "Tools bought before the logic is designed", "Reporting on activity volume"],
      us: ["ICP turned into a live scoring model", "Signals routed to an owner with an SLA and a play", "Every opportunity traced to the signal and play that created it"],
    },
  },
  "hubspot-solutions": {
    artifact: {
      title: "Portal health scan",
      meta: "Example HubSpot portal, before rebuild",
      kind: "checklist",
      rows: [
        { a: "Duplicate companies", b: "1 in 6 records", tone: "bad" },
        { a: "Workflows with no owner", b: "41 of 63", tone: "bad" },
        { a: "Lifecycle stages defined", b: "Partly", tone: "warn" },
        { a: "Lead → owner SLA", b: "Not tracked", tone: "bad" },
        { a: "Deal pipeline matches motion", b: "Yes", tone: "ok" },
      ],
      foot: "Fix order ranked by revenue impact, not feature count",
    },
    difference: {
      manifesto: ["We don't configure HubSpot. We design ", "how your company runs", " inside it."],
      them: ["Turn on features and build workflows on request", "Migrate the mess as-is", "Leave when the portal goes live"],
      us: ["Design the data model, lifecycle and handoffs first", "Clean and restructure before anything moves", "Govern it after launch so it stays trusted"],
    },
  },
  "zoho-solutions": {
    artifact: {
      title: "Zoho One map",
      meta: "One customer record across apps",
      kind: "checklist",
      rows: [
        { a: "CRM ↔ Desk tickets", b: "Synced", tone: "ok" },
        { a: "CRM ↔ Books invoices", b: "Synced", tone: "ok" },
        { a: "Blueprint: lead → deal", b: "7 steps, SLA 4h", tone: "ok" },
        { a: "Legacy Deluge scripts", b: "12 retired", tone: "warn" },
      ],
      foot: "Use what you pay for. Retire what you don't.",
    },
    difference: {
      manifesto: ["Zoho's value is ", "the whole suite working as one.", " Most setups use a fraction."],
      them: ["Default modules with custom fields piled on", "Each app configured in isolation", "Scripts nobody documented"],
      us: ["Modules mapped to your actual motion", "CRM, Desk, Books and Campaigns on one record", "Every automation documented and owned"],
    },
  },
  "data-integration": {
    artifact: {
      title: "Customer record · unified",
      meta: "Example account, five sources",
      kind: "checklist",
      rows: [
        { a: "CRM", b: "Owner, stage, contacts", tone: "ok" },
        { a: "Product", b: "Weekly active users: 48", tone: "ok" },
        { a: "Billing", b: "Plan, MRR, renewal date", tone: "ok" },
        { a: "Support", b: "2 open tickets", tone: "warn" },
        { a: "Enrichment", b: "Headcount, tech stack", tone: "ok" },
      ],
      foot: "One record reps, agents and reports all trust",
    },
    difference: {
      manifesto: ["AI and automation are only as good as ", "the record underneath them."],
      them: ["Point-to-point zaps that break silently", "Every tool owns its own version of the customer", "Fix data after reports go wrong"],
      us: ["A designed source of truth for every field", "Monitored sync with alerts", "Validation and dedupe at the point of entry"],
    },
  },
  "crm-migration": {
    artifact: {
      title: "Migration runbook",
      meta: "Pipedrive → HubSpot (example)",
      kind: "log",
      rows: [
        { a: "Wk 1", b: "Field map signed off · 214 fields → 96", tone: "ok" },
        { a: "Wk 2", b: "Dedupe + cleanup · test migration #1", tone: "ok" },
        { a: "Wk 3", b: "Workflows and routing rebuilt · test #2", tone: "ok" },
        { a: "Sat", b: "Cutover · selling resumes Monday", tone: "ok" },
      ],
      foot: "History, notes and associations verified after move",
    },
    difference: {
      manifesto: ["A migration is your one chance to ", "fix the data model.", " Don't waste it on a copy."],
      them: ["Export CSVs and import them", "Carry every old field and duplicate across", "Rebuild automation after go-live"],
      us: ["Redesign the target model first", "Clean before anything moves", "Rehearse the cutover so selling barely pauses"],
    },
  },
  "brand-identity": {
    artifact: {
      title: "Brand system",
      meta: "Positioning → identity → templates",
      kind: "checklist",
      rows: [
        { a: "Who we serve", b: "One sentence, agreed", tone: "ok" },
        { a: "Why we win", b: "Three proof-backed claims", tone: "ok" },
        { a: "Voice", b: "Clear, direct, no hype", tone: "ok" },
        { a: "Visual system", b: "Logo, colour, type, imagery", tone: "ok" },
        { a: "Templates", b: "Deck, one-pager, social", tone: "ok" },
      ],
      foot: "Strategy first. Pixels second.",
    },
    difference: {
      manifesto: ["A beautiful brand on an unclear message ", "doesn't close deals."],
      them: ["Start with moodboards", "Deliver a logo and a PDF", "Leave your team to apply it"],
      us: ["Start with positioning and buyer research", "Build a system: voice, visuals and templates", "Apply it to the assets sales uses every day"],
    },
  },
  "website-development": {
    artifact: {
      title: "Page scorecard",
      meta: "Example service page, after rebuild",
      kind: "bars",
      rows: [
        { a: "Core Web Vitals", v: 96, b: "Pass", tone: "ok" },
        { a: "Answers buyer questions", v: 88, b: "Structured for AEO", tone: "ok" },
        { a: "Clear next step", v: 92, b: "1 primary CTA", tone: "ok" },
        { a: "CRM context on form fill", v: 100, b: "Source + pages viewed", tone: "ok" },
      ],
      foot: "Built to rank, get cited by AI search and convert",
    },
    difference: {
      manifesto: ["Your website is your best salesperson, ", "or your most expensive brochure."],
      them: ["Design first, copy last", "Launch and forget", "Forms that email an inbox"],
      us: ["Copy and structure from buyer questions", "Built for search and AI answer engines", "Every visit and form fill lands in the CRM with context"],
    },
  },
  "ux-conversion-optimization": {
    artifact: {
      title: "Experiment log",
      meta: "Demo request page (example)",
      kind: "log",
      rows: [
        { a: "H1", b: "Pricing anxiety blocks demo requests → add ranges", tone: "ok" },
        { a: "H2", b: "Form length cuts completion → 7 fields to 4", tone: "ok" },
        { a: "H3", b: "Proof sits below the fold → move it up", tone: "warn" },
        { a: "Next", b: "Test a self-serve qualifier before the form", tone: "warn" },
      ],
      foot: "Every change is a hypothesis with a metric",
    },
    difference: {
      manifesto: ["Redesigns based on opinion ", "are just expensive guesses."],
      them: ["Redesign whole pages on taste", "Measure traffic, not revenue", "One-off projects"],
      us: ["Research why visitors don't convert", "Test changes against pipeline metrics", "Leave you with a backlog and a testing habit"],
    },
  },
  "inbound-lead-acquisition": {
    artifact: {
      title: "Demand map",
      meta: "Buyer questions → pages → pipeline",
      kind: "bars",
      rows: [
        { a: "“HubSpot vs Salesforce for SaaS”", v: 82, b: "Comparison page", tone: "ok" },
        { a: "“How to fix lead routing”", v: 64, b: "Guide + tool", tone: "ok" },
        { a: "Cited in AI answers", v: 46, b: "Growing", tone: "warn" },
        { a: "Paid: LinkedIn ICP", v: 58, b: "Judged on SQLs", tone: "ok" },
      ],
      foot: "Topics ranked by buying intent, not volume",
    },
    difference: {
      manifesto: ["Traffic is a vanity metric. ", "Buyers are the point."],
      them: ["Chase high-volume keywords", "Judge paid on clicks and CPL", "Hand sales leads with no context"],
      us: ["Start from questions in-market buyers ask", "Optimise for AI citations as well as rankings", "Judge every channel on pipeline in the CRM"],
    },
  },
  "outbound-revenue-architecture": {
    artifact: {
      title: "Outbound console",
      meta: "Infrastructure health · this week",
      kind: "checklist",
      rows: [
        { a: "Inbox placement", b: "Primary inbox", tone: "ok" },
        { a: "SPF · DKIM · DMARC", b: "Pass on 6 domains", tone: "ok" },
        { a: "Bounce rate", b: "Below threshold", tone: "ok" },
        { a: "Sequence: VP Sales hire", b: "Signal-triggered", tone: "ok" },
        { a: "Primary domain", b: "Never sends cold", tone: "ok" },
      ],
      foot: "Fewer, sharper sends. Every reply routed in minutes.",
    },
    difference: {
      manifesto: ["Outbound isn't a copy problem. ", "It's an infrastructure problem."],
      them: ["Buy a list, write a template, send at volume", "Send from your main domain", "Report opens and clicks"],
      us: ["Build deliverability before the first send", "Trigger every sequence from a real signal", "Measure positive replies and meetings with ICP accounts"],
    },
  },
  "abm-whale-hunter": {
    artifact: {
      title: "Buying committee · tier 1",
      meta: "Example account, engagement by role",
      kind: "bars",
      rows: [
        { a: "Economic buyer · CFO", v: 35, b: "Not yet engaged", tone: "bad" },
        { a: "Champion · VP RevOps", v: 90, b: "Hot", tone: "ok" },
        { a: "Technical evaluator", v: 62, b: "Viewed docs ×4", tone: "warn" },
        { a: "End users · SDR team", v: 70, b: "Webinar attended", tone: "ok" },
      ],
      foot: "Next play: CFO-specific ROI brief from the champion",
    },
    difference: {
      manifesto: ["ABM isn't louder lead gen. It's ", "winning a market of one."],
      them: ["800 accounts called a target list", "Ads to everyone, measured on MQLs", "One contact per deal"],
      us: ["A tiered list sales actually agreed to", "Plays per tier, orchestrated across channels", "Committees multi-threaded and measured on pipeline"],
    },
  },
  "ai-agent-development": {
    artifact: {
      title: "Agent run · account research",
      meta: "Before a first call (example)",
      kind: "log",
      rows: [
        { a: "00:04", b: "Pulled CRM history, last 3 calls, open tickets", tone: "ok" },
        { a: "00:11", b: "Read 10-K, hiring page, recent news", tone: "ok" },
        { a: "00:19", b: "Drafted brief: 3 likely priorities, 2 risks", tone: "ok" },
        { a: "00:20", b: "Waiting for rep approval before CRM update", tone: "warn" },
      ],
      foot: "Hours of prep in under a minute. A person signs off.",
    },
    difference: {
      manifesto: ["We build agents that do your team's work, ", "not agents that replace your team."],
      them: ["Sell an autonomous AI SDR", "Generic prompts with no context", "Black boxes you can't inspect"],
      us: ["Agents for the repetitive work around selling", "Grounded in your CRM, calls and playbooks", "Logged, tested, with approval before anything reaches a buyer"],
    },
  },
  "team-intelligence-systems": {
    artifact: {
      title: "Ask the team brain",
      meta: "Slack · answered with sources",
      kind: "rules",
      rows: [
        { a: "How do we beat Competitor X on price?", b: "3 battlecard points · 2 won deals cited" },
        { a: "What did Acme say about security?", b: "Summary of 2 calls + open ticket" },
        { a: "Which deals are at risk this week?", b: "4 deals · single-threaded or stalled" },
      ],
      foot: "Permission-aware. Every answer shows its source.",
    },
    difference: {
      manifesto: ["Your best answers already exist. ", "Nobody can find them."],
      them: ["Another wiki nobody updates", "Generic chatbots that guess", "Insights locked in call recordings"],
      us: ["One assistant across docs, CRM and calls", "Grounded answers with sources and permissions", "Weekly briefings that surface what changed"],
    },
  },
  "agentic-automation-workflows": {
    artifact: {
      title: "Workflow · inbound to meeting",
      meta: "n8n + Clay + Claude (example)",
      kind: "log",
      rows: [
        { a: "Step 1", b: "Form fill → enrich company and person", tone: "ok" },
        { a: "Step 2", b: "Score fit + intent → 84, tier 1", tone: "ok" },
        { a: "Step 3", b: "Draft reply with context → Slack approval", tone: "warn" },
        { a: "Step 4", b: "Route to AE, book link sent, CRM updated", tone: "ok" },
      ],
      foot: "Monitored. Fails loudly, never silently.",
    },
    difference: {
      manifesto: ["Your team shouldn't be ", "the integration layer."],
      them: ["Fragile zaps nobody owns", "AI steps with no review", "Automation added ad hoc"],
      us: ["Workflows designed like products", "Approval points where buyers are touched", "Monitoring, logs and runbooks"],
    },
  },
  "ui-ux-product-design": {
    artifact: {
      title: "Activation path",
      meta: "Sign-up → first value (example)",
      kind: "bars",
      rows: [
        { a: "Sign up", v: 100, b: "100%", tone: "ok" },
        { a: "Connect data", v: 61, b: "Friction found", tone: "warn" },
        { a: "First report", v: 38, b: "Redesigned", tone: "bad" },
        { a: "Invite team", v: 24, b: "Next test", tone: "warn" },
      ],
      foot: "Design the shortest path to the aha moment",
    },
    difference: {
      manifesto: ["Good product design sells ", "before sales does."],
      them: ["Polish screens in isolation", "Design without users", "Hand off and disappear"],
      us: ["Design around the moment of value", "Test flows with real users first", "Ship a design system engineers can build from"],
    },
  },
  "application-design": {
    artifact: {
      title: "App blueprint",
      meta: "MVP scope (example)",
      kind: "checklist",
      rows: [
        { a: "User flows", b: "12 mapped, edge cases included", tone: "ok" },
        { a: "Prototype", b: "Tested with 6 users", tone: "ok" },
        { a: "Design system", b: "48 components", tone: "ok" },
        { a: "Dev handoff", b: "States + specs", tone: "ok" },
      ],
      foot: "Problems found in prototypes, not production",
    },
    difference: {
      manifesto: ["The cheapest place to fix an app ", "is the prototype."],
      them: ["Developers start from a few mockups", "Edge cases found in production", "Every screen a one-off"],
      us: ["Every flow, state and edge case mapped first", "Clickable prototypes tested with users", "A system that scales with the product"],
    },
  },
  "marketing-materials": {
    artifact: {
      title: "Sales kit",
      meta: "One story, every asset",
      kind: "checklist",
      rows: [
        { a: "Sales deck", b: "Story-led, 12 slides", tone: "ok" },
        { a: "One-pager", b: "Shareable with the committee", tone: "ok" },
        { a: "Battlecards", b: "Top 3 competitors", tone: "ok" },
        { a: "Ad set", b: "LinkedIn, 4 formats", tone: "ok" },
        { a: "Templates", b: "Editable by your team", tone: "ok" },
      ],
      foot: "Designed to be forwarded inside the buying committee",
    },
    difference: {
      manifesto: ["Collateral isn't decoration. It's what your champion ", "forwards when you're not in the room."],
      them: ["Design each asset as a one-off", "Pretty but unpersuasive", "Off-brand versions everywhere"],
      us: ["One story across every asset", "Built for the buying committee, not just the first contact", "Templates so your team stays on brand"],
    },
  },
  "video-production-editing": {
    artifact: {
      title: "One recording → 14 assets",
      meta: "Founder interview (example)",
      kind: "checklist",
      rows: [
        { a: "Long-form", b: "YouTube, 18 min", tone: "ok" },
        { a: "Clips", b: "8 × LinkedIn vertical", tone: "ok" },
        { a: "Demo cutdown", b: "90s for sales follow-up", tone: "ok" },
        { a: "Ads", b: "3 × 15s variations", tone: "ok" },
        { a: "Captions", b: "All formats", tone: "ok" },
      ],
      foot: "Cut for the channel, not just exported",
    },
    difference: {
      manifesto: ["Video should be a ", "pipeline asset,", " not a one-off project."],
      them: ["One long video, one format", "Raw footage that never gets edited", "Production with no distribution plan"],
      us: ["Scripts built around buyer questions", "Every recording cut for every channel", "Video wired into outbound, ABM and sales follow-up"],
    },
  },
  "ai-personalised-video": {
    artifact: {
      title: "Personalised video batch",
      meta: "Tier-1 ABM accounts (example)",
      kind: "log",
      rows: [
        { a: "Acme", b: "Their homepage + VP name · approved", tone: "ok" },
        { a: "Northwind", b: "Hiring signal intro · approved", tone: "ok" },
        { a: "Globex", b: "Pronunciation check needed", tone: "warn" },
        { a: "Views", b: "Synced to CRM → scoring updated", tone: "ok" },
      ],
      foot: "Personal at scale. Reviewed before it sends.",
    },
    difference: {
      manifesto: ["Personalisation that's ", "actually personal,", " at outbound scale."],
      them: ["Mass AI video blasts", "Avatars without consent or review", "Views that go nowhere"],
      us: ["Scripts personalised by account and signal", "Your own recording or a consented avatar, reviewed per batch", "Views feed scoring and follow-up in the CRM"],
    },
  },
};
