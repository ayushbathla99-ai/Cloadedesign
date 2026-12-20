import type { Story } from "./story";

// Demand Generation, Agentic Operations and Gennie Studio. Rewritten per service.
export const storiesB: Record<string, Story> = {
  // ───────── Demand Generation ─────────
  "inbound-lead-acquisition": {
    title: ["Be the answer when buyers ", "go looking", " — in Google and in AI."],
    lede: "SEO, answer-engine optimisation, content and paid, planned from the questions in-market buyers actually ask and judged on pipeline in the CRM, not on traffic or clicks.",
    signals: [
      "Traffic is up. Demo requests aren't.",
      "Our buyers ask ChatGPT and we're not in the answer.",
      "We publish every week and nobody can name a deal it created.",
      "Paid looks great on cost per lead and terrible on revenue.",
    ],
    problems: {
      title: ["Most inbound chases attention. ", "Buyers want answers."],
      intro: "Search has split into classic results and AI answers. Content built for volume keywords misses both the buyer and the answer engine.",
      items: [
        { t: "Topics chosen for volume", d: "High-traffic keywords bring readers, not buyers.", tag: "Intent" },
        { t: "Invisible in AI answers", d: "Assistants cite sources that answer questions clearly. Most B2B sites don't.", tag: "AEO" },
        { t: "Paid judged on the wrong number", d: "Cheap leads that never become pipeline look like success.", tag: "Measurement" },
        { t: "Leads arrive without context", d: "Sales gets a name and an email, not the pages and questions that brought them.", tag: "Handoff" },
      ],
    },
    approach: {
      title: ["Questions first, ", "pipeline last."],
      intro: "Every page, post and campaign maps to a buyer question and a stage, so it's obvious what each piece is for.",
      steps: [
        { t: "Question map", d: "We mine sales calls, CRM notes, search and AI answers for the questions in-market buyers ask.", out: "Demand map" },
        { t: "Answer pages", d: "Comparison, use-case and problem pages written to rank and to be cited by AI assistants.", out: "Content system" },
        { t: "Amplify", d: "LinkedIn and search campaigns aimed at ICP accounts, retargeting the people who read.", out: "Paid programme" },
        { t: "Attribute", d: "Every form fill lands in the CRM with source, pages viewed and questions answered.", out: "Pipeline attribution" },
      ],
    },
    deliverables: [
      { t: "Demand map", d: "Buyer questions ranked by intent and stage.", format: "Map" },
      { t: "Answer pages", d: "Comparison, use-case and problem pages built for search and AI.", format: "Pages" },
      { t: "AEO structure", d: "Schema, FAQs and clear answers assistants can cite.", format: "Technical" },
      { t: "Paid programme", d: "LinkedIn and search aimed at ICP accounts.", format: "Campaigns" },
      { t: "Lead context", d: "Source, pages and intent attached to every inbound lead.", format: "CRM logic" },
    ],
    outcomes: [
      { t: "Found where buyers look", d: "On the search results page and inside the AI answer." },
      { t: "Leads with a reason", d: "Sales sees what each lead read before the first call." },
      { t: "Spend judged on pipeline", d: "Channels compete on opportunities created, not clicks." },
    ],
    fit: {
      for: ["Your buyers research before they talk to sales.", "Content and paid aren't clearly tied to pipeline.", "You want to show up in AI assistants' answers."],
      notFor: ["You need leads next week and can't invest in content."],
    },
  },
  "outbound-revenue-architecture": {
    title: ["Outbound that books meetings, ", "not burns domains."],
    lede: "Deliverability infrastructure, signal-triggered lists and multichannel sequences across email, LinkedIn and phone, with every reply routed in minutes. Fewer, sharper sends that reach the inbox and get answered.",
    signals: [
      "Our reply rate fell off a cliff and we don't know why.",
      "We bought a list of 10,000 and booked three meetings.",
      "Our main domain ended up on a blocklist.",
      "Positive replies sit in an inbox nobody checks.",
    ],
    problems: {
      title: ["More sends won't fix ", "a broken engine."],
      intro: "Outbound is infrastructure before it's a message: domains that land, data that's clean and channels that move together.",
      items: [
        { t: "Landing in spam", d: "Unwarmed mailboxes and missing authentication send most emails to junk.", tag: "Deliverability" },
        { t: "Bad data", d: "Unverified lists bounce, and wrong-fit contacts waste every touch.", tag: "Data" },
        { t: "Generic blasts", d: "Templated messages with no trigger get ignored, or reported.", tag: "Relevance" },
        { t: "One channel only", d: "Email alone is a coin flip. Buyers see you on LinkedIn and the phone too.", tag: "Orchestration" },
      ],
    },
    approach: {
      title: ["Plumbing first, ", "then the message."],
      intro: "No campaign goes live until the infrastructure passes its checks.",
      steps: [
        { t: "Infrastructure", d: "Secondary domains, mailboxes, SPF, DKIM, DMARC and warm-up, monitored weekly.", out: "Sending infrastructure" },
        { t: "Signals and lists", d: "Lists built from triggers (hiring, funding, job changes, site visits) and verified before use.", out: "Signal-led lists" },
        { t: "Sequences", d: "Email, LinkedIn and calls coordinated per persona, with AI drafts a person approves.", out: "Multichannel plays" },
        { t: "Reply desk", d: "Replies classified and routed to the right rep in minutes, with CRM updated.", out: "Reply routing" },
      ],
    },
    deliverables: [
      { t: "Sending infrastructure", d: "Domains and mailboxes set up, authenticated and warmed.", format: "Infra" },
      { t: "Signal-led lists", d: "Verified contacts triggered by real buying signals.", format: "Data" },
      { t: "Multichannel plays", d: "Email, LinkedIn and call steps per persona.", format: "Sequences" },
      { t: "Reply routing", d: "Positive replies to an owner in minutes.", format: "Workflow" },
      { t: "Deliverability monitor", d: "Placement, bounce and complaint tracking.", format: "Dashboard" },
    ],
    outcomes: [
      { t: "Emails that land", d: "Inbox placement monitored and protected every week." },
      { t: "Every touch has a reason", d: "Sequences start from a signal, not a purchased list." },
      { t: "Replies become meetings", d: "No positive reply waits for someone to notice it." },
    ],
    fit: {
      for: ["You sell to a defined B2B market with a clear ICP.", "Outbound has stalled or hurt your domain.", "You want a system your team can run."],
      notFor: ["You want to send as many emails as possible, as cheaply as possible."],
    },
  },
  "abm-whale-hunter": {
    title: ["Land the accounts that would ", "change your year."],
    lede: "The Whale Hunter Method: a tiered list sales actually agreed to, buying committees mapped, coordinated plays across ads, outbound, content and events, and progress measured on pipeline with the accounts that matter.",
    signals: [
      "Our target account list has 800 companies on it.",
      "We're talking to one person at our biggest opportunity.",
      "Marketing runs ABM ads. Sales doesn't know which accounts.",
      "We lost the big deal and never met the CFO.",
    ],
    problems: {
      title: ["ABM fails when it's just ", "louder lead gen."],
      intro: "Real account-based work is a few accounts, many people, and every team moving at the same time.",
      items: [
        { t: "Too many accounts", d: "A list that long can't be personalised, so it isn't.", tag: "Focus" },
        { t: "Single-threaded deals", d: "One champion, no access to the economic buyer.", tag: "Committee" },
        { t: "Marketing and sales out of step", d: "Ads run to accounts sales isn't working, and vice versa.", tag: "Alignment" },
        { t: "Measured on MQLs", d: "Lead metrics hide whether target accounts are actually moving.", tag: "Measurement" },
      ],
    },
    approach: {
      title: ["Pick the whales. ", "Map the pod. Move together."],
      intro: "Three tiers, a committee map per account and one weekly stand-up where sales and marketing plan the next move.",
      steps: [
        { t: "Select", d: "A tiered list built from fit, intent and relationships, signed off by sales leadership.", out: "Tiered account list" },
        { t: "Map", d: "Buying committees mapped per tier-1 account, with roles, priorities and warm paths.", out: "Committee maps" },
        { t: "Orchestrate", d: "Plays per tier across ads, outbound, content, gifting and events, run on a shared calendar.", out: "Play calendar" },
        { t: "Measure", d: "Engagement, coverage and pipeline per account, reviewed weekly.", out: "Account scorecard" },
      ],
    },
    deliverables: [
      { t: "Tiered account list", d: "Tier 1 one-to-one, tier 2 one-to-few, tier 3 one-to-many.", format: "List" },
      { t: "Committee maps", d: "Who's involved, what they care about, how to reach them.", format: "Map" },
      { t: "Account plays", d: "Coordinated touches per tier and per role.", format: "Playbook" },
      { t: "Personalised assets", d: "Account-specific pages, briefs and video for tier 1.", format: "Content" },
      { t: "Account scorecard", d: "Coverage, engagement and pipeline per account.", format: "Dashboard" },
    ],
    outcomes: [
      { t: "Multi-threaded deals", d: "Several roles engaged in every tier-1 account." },
      { t: "One motion, two teams", d: "Sales and marketing work the same accounts in the same week." },
      { t: "Measured on what matters", d: "Pipeline and progress with target accounts, not lead counts." },
    ],
    fit: {
      for: ["A handful of large accounts would transform your year.", "Your deals involve committees of five or more.", "Sales and marketing are willing to plan together weekly."],
      notFor: ["Your average deal is small and transactional."],
    },
  },

  // ───────── Agentic Operations ─────────
  "ai-agent-development": {
    title: ["Agents that do your team's ", "busywork,", " not your team's job."],
    lede: "Custom agents for the repetitive work around selling: account research, call prep, follow-up drafts, CRM updates and handoffs. Grounded in your data, logged, tested on your past work, and owned by you.",
    signals: [
      "My reps spend an hour preparing for a 30-minute call.",
      "We tried an AI SDR and it embarrassed us.",
      "Everyone uses ChatGPT differently and nothing is shared.",
      "CRM notes are always a day late.",
    ],
    problems: {
      title: ["AI on the side ", "doesn't change the week."],
      intro: "Most teams use AI in a chat window. The work still moves by copy and paste, and quality depends on who wrote the prompt.",
      items: [
        { t: "No context", d: "Generic assistants don't know your CRM, your calls or your playbooks.", tag: "Grounding" },
        { t: "Autonomous by default", d: "Tools that message buyers without review put the brand at risk.", tag: "Control" },
        { t: "Black boxes", d: "Nobody can see why the agent did what it did.", tag: "Trust" },
        { t: "Built once, never improved", d: "No tests, no logs, no owner, so quality drifts.", tag: "Ops" },
      ],
    },
    approach: {
      title: ["Brief, build, shadow, ", "go live."],
      intro: "Every agent starts as a one-page brief and runs in shadow mode before it does anything real.",
      steps: [
        { t: "Brief", d: "The job, inputs, tools, things it must never do and where a person approves.", out: "Agent brief" },
        { t: "Build", d: "Built on Claude with your CRM, docs and call data connected, plus a test set from your past work.", out: "Agent + evals" },
        { t: "Shadow", d: "Runs alongside the team for two weeks; we compare its output to what people did.", out: "Shadow report" },
        { t: "Live", d: "Switched on with approvals, logs and an owner who reviews it monthly.", out: "Live agent + runbook" },
      ],
    },
    deliverables: [
      { t: "Agent brief", d: "Job, inputs, tools, guardrails and approval points.", format: "Spec" },
      { t: "The agent", d: "Running in Slack, your CRM or on a schedule.", format: "Agent" },
      { t: "Evaluation set", d: "Tests built from your real past work.", format: "Evals" },
      { t: "Run log", d: "Every action recorded and reviewable.", format: "Logs" },
      { t: "Runbook", d: "How to change it, who owns it, when to review.", format: "Doc" },
    ],
    outcomes: [
      { t: "Hours back each week", d: "Research, prep and admin move off people's plates." },
      { t: "Quality you can check", d: "Tested against your past work and logged in production." },
      { t: "Nothing reaches a buyer unreviewed", d: "People approve anything external." },
    ],
    fit: {
      for: ["Your team repeats the same research and admin every day.", "You want AI built into workflows, not used on the side.", "You care about control and auditability."],
      notFor: ["You want a fully autonomous SDR that sends without review."],
    },
  },
  "team-intelligence-systems": {
    title: ["Every answer your team needs, ", "with its source."],
    lede: "One assistant across your docs, CRM, calls and Slack. Reps ask in plain words and get grounded answers with links, respecting who's allowed to see what, plus weekly briefings on what changed.",
    signals: [
      "The same five questions get asked in Slack every day.",
      "Our best battlecard is in someone's Google Drive.",
      "New reps take months to know what the team knows.",
      "We record every call and never listen to them.",
    ],
    problems: {
      title: ["Your best answers exist. ", "Nobody can find them."],
      intro: "Knowledge spreads across tools and people. Searching is slow, so people ask a colleague, or guess.",
      items: [
        { t: "Knowledge is scattered", d: "Docs, CRM, call recordings and Slack each hold part of the answer.", tag: "Silos" },
        { t: "Wikis go stale", d: "Nobody updates them, so nobody trusts them.", tag: "Freshness" },
        { t: "Call insight is locked away", d: "What customers say never reaches marketing or product.", tag: "Voice of customer" },
        { t: "Chatbots that guess", d: "Ungrounded assistants invent answers and cite nothing.", tag: "Trust" },
      ],
    },
    approach: {
      title: ["Connect, ground, ", "brief, improve."],
      intro: "We start with the twenty questions your team asks most and build until those are answered well.",
      steps: [
        { t: "Question audit", d: "The questions reps and marketers ask most, collected from Slack and interviews.", out: "Question set" },
        { t: "Connect", d: "Docs, CRM, calls and Slack connected with permissions respected.", out: "Knowledge layer" },
        { t: "Answer", d: "An assistant in Slack that answers with sources, tested on the question set.", out: "Team assistant" },
        { t: "Brief", d: "Weekly digests: deals at risk, competitor mentions, what customers asked.", out: "Weekly briefings" },
      ],
    },
    deliverables: [
      { t: "Knowledge layer", d: "Docs, CRM, calls and Slack searchable together.", format: "Data" },
      { t: "Team assistant", d: "Answers in Slack with sources and permissions.", format: "Agent" },
      { t: "Weekly briefings", d: "What changed in pipeline, accounts and the market.", format: "Digest" },
      { t: "Call insight feed", d: "Objections and requests from calls, tagged and searchable.", format: "Feed" },
      { t: "Quality tests", d: "The question set, rerun after every change.", format: "Evals" },
    ],
    outcomes: [
      { t: "Answers in seconds", d: "Reps stop interrupting each other for the same facts." },
      { t: "Faster ramp", d: "New hires can ask what the team already knows." },
      { t: "Calls become insight", d: "What customers say reaches the people who need it." },
    ],
    fit: {
      for: ["Your team spends time hunting for information.", "You record calls but rarely use them.", "You're onboarding new reps."],
      notFor: ["You have very little documented knowledge yet."],
    },
  },
  "agentic-automation-workflows": {
    title: ["Your team shouldn't be ", "the integration layer."],
    lede: "Multi-step workflows across your stack (enrich, score, draft, route, update) built on n8n, Clay and Claude, with approval points wherever a buyer is touched and monitoring that fails loudly.",
    signals: [
      "We copy data between four tools by hand.",
      "Our automations break and we find out from a customer.",
      "Nobody knows who built that Zap.",
      "We want AI in the workflow, but with someone checking.",
    ],
    problems: {
      title: ["Automation that nobody owns ", "breaks quietly."],
      intro: "Most automation is added one trigger at a time, with no design, no monitoring and no review of where AI is allowed to act.",
      items: [
        { t: "Fragile glue", d: "Point-to-point zaps that fail silently when a field changes.", tag: "Reliability" },
        { t: "Manual handoffs", d: "People move data between tools instead of selling.", tag: "Time" },
        { t: "AI without review", d: "Generated text goes to buyers with nobody checking.", tag: "Risk" },
        { t: "No documentation", d: "When the builder leaves, so does the knowledge.", tag: "Ownership" },
      ],
    },
    approach: {
      title: ["Design it like ", "a product."],
      intro: "Each workflow gets a diagram, an owner, tests and alerts before it goes live.",
      steps: [
        { t: "Map", d: "The workflow end to end, with every tool, decision and person involved.", out: "Workflow diagram" },
        { t: "Design", d: "Where automation acts, where AI drafts and where a person approves.", out: "Control map" },
        { t: "Build", d: "Built in n8n with Clay and Claude, with retries, logging and tests.", out: "Live workflow" },
        { t: "Monitor", d: "Alerts on failure, a run log and a monthly review.", out: "Runbook + alerts" },
      ],
    },
    deliverables: [
      { t: "Workflow diagrams", d: "Every step, tool and decision, visible.", format: "Diagram" },
      { t: "Control map", d: "Where AI acts, drafts or waits for approval.", format: "Spec" },
      { t: "Live workflows", d: "Built with retries, logs and tests.", format: "Workflow" },
      { t: "Slack approvals", d: "One-click approve or edit for anything external.", format: "Integration" },
      { t: "Alerts and runbook", d: "Failures surface the same day.", format: "Doc" },
    ],
    outcomes: [
      { t: "Hours of glue work gone", d: "Data moves between tools without people in the middle." },
      { t: "Failures are loud", d: "You hear about a break before a customer does." },
      { t: "AI with a human check", d: "Speed where it's safe, approval where it matters." },
    ],
    fit: {
      for: ["Your team moves data between tools by hand.", "You have automations nobody understands.", "You want AI steps with human control."],
      notFor: ["You need a single trigger between two apps."],
    },
  },

  // ───────── Gennie Studio ─────────
  "brand-identity": {
    title: ["A brand that looks ", "as credible as you are."],
    lede: "Positioning, verbal identity and a visual system, designed together and applied to the assets your sales team uses every day, so the company you've built is the company buyers see.",
    signals: [
      "We look like a startup and sell to enterprises.",
      "Every salesperson describes us differently.",
      "Our logo was made in a weekend three years ago.",
      "We can't explain why we're different in one sentence.",
    ],
    problems: {
      title: ["A beautiful logo on an unclear message ", "doesn't close deals."],
      intro: "Buyers judge credibility in seconds. If the brand looks small or the message is fuzzy, sales spends the first call repairing the impression.",
      items: [
        { t: "The brand looks smaller than the business", d: "An early identity on a company that's grown up.", tag: "Credibility" },
        { t: "No clear story", d: "Positioning differs across the site, the deck and the team.", tag: "Message" },
        { t: "Inconsistent everywhere", d: "Every asset invents its own colours, type and tone.", tag: "Consistency" },
        { t: "Guidelines nobody uses", d: "A PDF of rules with no templates to apply them.", tag: "Adoption" },
      ],
    },
    approach: {
      title: ["Words first. ", "Pixels second."],
      intro: "We agree what the brand says before we decide how it looks.",
      steps: [
        { t: "Listen", d: "Customer and team interviews, competitor review and win-loss notes.", out: "Brand insight" },
        { t: "Position", d: "Who you serve, why you win and the one-sentence story.", out: "Positioning + messaging" },
        { t: "Design", d: "Logo, colour, type, imagery and motion, explored and refined with you.", out: "Visual identity" },
        { t: "Apply", d: "Templates for decks, one-pagers, social and the website.", out: "Brand system" },
      ],
    },
    deliverables: [
      { t: "Positioning", d: "Audience, category, differentiators and proof.", format: "Doc" },
      { t: "Messaging house", d: "Story, pillars and how to say it by audience.", format: "Doc" },
      { t: "Visual identity", d: "Logo, colour, type, imagery and iconography.", format: "Figma" },
      { t: "Brand guidelines", d: "How to use it, with examples.", format: "Guide" },
      { t: "Template kit", d: "Deck, one-pager, social and email templates.", format: "Templates" },
    ],
    outcomes: [
      { t: "Instant credibility", d: "Buyers see an established company from the first touch." },
      { t: "One story", d: "Everyone describes the company the same way." },
      { t: "Easy to stay on brand", d: "Templates make the right thing the easy thing." },
    ],
    fit: {
      for: ["You've outgrown your early brand.", "You're moving upmarket or raising.", "Your story differs across teams and assets."],
      notFor: ["You only need a logo file."],
    },
  },
  "website-development": {
    title: ["A website that ", "sells while you sleep."],
    lede: "Fast, flexible websites designed from buyer questions, built for Google and AI answer engines, and wired into your CRM so every visit and form fill arrives with context.",
    signals: [
      "We're embarrassed to send people to our website.",
      "Every change needs a developer.",
      "Visitors come, look and leave.",
      "Our site says what we do, not why it matters.",
    ],
    problems: {
      title: ["Most B2B sites are built for the company, ", "not for the buyer."],
      intro: "Most B2B sites are designed around the company, not the buyer, and disconnected from the systems that turn visits into pipeline.",
      items: [
        { t: "Built around you, not them", d: "Pages list features instead of answering buyer questions.", tag: "Message" },
        { t: "Slow and hard to change", d: "Marketing waits on developers for every edit.", tag: "Speed" },
        { t: "Invisible in AI search", d: "No structure for assistants to understand or cite.", tag: "AEO" },
        { t: "Forms go to an inbox", d: "No context, no routing, no follow-up.", tag: "CRM" },
      ],
    },
    approach: {
      title: ["Structure, story, ", "build, connect."],
      intro: "Copy and structure come before visual design, and CRM connection is part of the build, not an afterthought.",
      steps: [
        { t: "Architecture", d: "Sitemap and page structure from buyer questions and your sales motion.", out: "Sitemap + wireframes" },
        { t: "Story", d: "Copy written for decision-makers, with proof where you have it.", out: "Page copy" },
        { t: "Design and build", d: "Designed on your brand and built in Webflow or Next.js for speed and easy editing.", out: "Live website" },
        { t: "Connect", d: "Forms, tracking and routing wired into the CRM; schema for search and AI.", out: "Connected site" },
      ],
    },
    deliverables: [
      { t: "Sitemap and wireframes", d: "Every page's job, agreed before design.", format: "Figma" },
      { t: "Page copy", d: "Written for buyers, structured for answers.", format: "Doc" },
      { t: "The website", d: "Fast, responsive and editable by your team.", format: "Webflow / Next.js" },
      { t: "CRM connection", d: "Forms, source and pages viewed on every lead.", format: "Integration" },
      { t: "Search and AI structure", d: "Schema, metadata and FAQs.", format: "Technical" },
    ],
    outcomes: [
      { t: "Proud to send the link", d: "A site that matches the company you've become." },
      { t: "Marketing moves faster", d: "Your team edits pages without a developer." },
      { t: "Visits become pipeline", d: "Every enquiry reaches the right person with context." },
    ],
    fit: {
      for: ["Your site no longer reflects your business.", "You need a site that ranks and converts.", "Your marketing team needs to edit it themselves."],
      notFor: ["You need a single landing page this week."],
    },
  },
  "ux-conversion-optimization": {
    title: ["Turn the pages that matter into ", "pipeline."],
    lede: "Research-led UX and structured experiments on your demo, pricing and key landing pages. Every change starts as a hypothesis and is judged on pipeline, not on taste.",
    signals: [
      "Plenty of traffic to the pricing page, hardly any demo requests.",
      "We redesigned the homepage and nothing changed.",
      "Everyone has an opinion about the website.",
      "Our form is seven fields long.",
    ],
    problems: {
      title: ["Redesigns based on opinion ", "are expensive guesses."],
      intro: "Conversion problems are usually specific: a doubt that isn't answered, a step that's too long, proof in the wrong place.",
      items: [
        { t: "No research", d: "Changes come from the loudest opinion in the room.", tag: "Evidence" },
        { t: "Friction on key pages", d: "Long forms and unclear next steps where intent is highest.", tag: "Friction" },
        { t: "Doubts left unanswered", d: "Pricing, security and fit questions buyers can't resolve alone.", tag: "Objections" },
        { t: "Measured on clicks", d: "Tests judged on engagement, not pipeline.", tag: "Measurement" },
      ],
    },
    approach: {
      title: ["Research, hypothesise, ", "test, keep what wins."],
      intro: "A backlog of hypotheses ranked by expected impact, tested one at a time.",
      steps: [
        { t: "Research", d: "Analytics, recordings, heatmaps, on-page surveys and sales-call objections.", out: "Friction report" },
        { t: "Hypothesise", d: "Each problem written as a testable hypothesis with a metric.", out: "Experiment backlog" },
        { t: "Design and test", d: "Variants designed and tested against pipeline, not clicks.", out: "Experiment results" },
        { t: "Roll out", d: "Winners shipped, learnings recorded, next tests queued.", out: "Learning log" },
      ],
    },
    deliverables: [
      { t: "Friction report", d: "Where and why visitors drop, with evidence.", format: "Report" },
      { t: "Experiment backlog", d: "Ranked hypotheses with metrics.", format: "Sheet" },
      { t: "Redesigned key pages", d: "Demo, pricing and landing pages.", format: "Figma + build" },
      { t: "Test results", d: "What won, what lost and why.", format: "Report" },
      { t: "Learning log", d: "What you now know about your buyers.", format: "Doc" },
    ],
    outcomes: [
      { t: "More pipeline from the same traffic", d: "Improvements measured on demo requests and opportunities." },
      { t: "Decisions on evidence", d: "Fewer opinion debates about the website." },
      { t: "A testing habit", d: "A backlog your team can keep running." },
    ],
    fit: {
      for: ["Your key pages get traffic but don't convert.", "You want evidence before redesigning.", "Pricing, demo or sign-up pages underperform."],
      notFor: ["You have very little traffic to test with."],
    },
  },
  "ui-ux-product-design": {
    title: ["Products that are ", "easy to use", " and easy to buy."],
    lede: "Research-led design for SaaS products, dashboards and web or mobile apps: from user flows and tested prototypes to a design system your engineers can build from. Users reach value sooner, and demos sell themselves.",
    signals: [
      "Users sign up and never come back.",
      "Our demo needs a 10-minute explanation.",
      "Every screen looks like a different product.",
      "We're about to build an app and only have a few sketches.",
    ],
    problems: {
      title: ["Great product. ", "Confusing experience."],
      intro: "When users can't find value quickly, activation, retention and sales demos all suffer, and fixing it in production is the expensive way.",
      items: [
        { t: "Slow time to value", d: "New users take too long to reach the moment it clicks.", tag: "Activation" },
        { t: "Flows that don't match the work", d: "Navigation built around features, not tasks.", tag: "Usability" },
        { t: "Inconsistent UI", d: "Screens by different people look and behave differently.", tag: "Consistency" },
        { t: "Building before testing", d: "Developers start before flows are validated with users.", tag: "Rework" },
      ],
    },
    approach: {
      title: ["Test it as a prototype, ", "not in production."],
      intro: "Every major flow is clickable and tested with real users before engineering starts.",
      steps: [
        { t: "Understand", d: "User interviews, analytics and the moment of value you want users to reach.", out: "User insight" },
        { t: "Flow", d: "Journeys, information architecture and every state and edge case.", out: "User flows" },
        { t: "Prototype", d: "Clickable prototypes tested with users and refined.", out: "Tested prototype" },
        { t: "System and handoff", d: "UI, components and tokens, with specs and design QA during build.", out: "Design system" },
      ],
    },
    deliverables: [
      { t: "User flows", d: "Every journey, state and edge case mapped.", format: "Figma" },
      { t: "Tested prototype", d: "Clickable, validated with real users.", format: "Prototype" },
      { t: "UI design", d: "Web, dashboard and native mobile screens.", format: "Figma" },
      { t: "Design system", d: "Components and tokens for faster, consistent builds.", format: "Library" },
      { t: "Dev handoff", d: "Specs, states and design QA during build.", format: "Specs" },
    ],
    outcomes: [
      { t: "Faster time to value", d: "Users reach the aha moment sooner." },
      { t: "Less rework", d: "Problems found in prototypes, not production." },
      { t: "Demos that sell", d: "A product whose value is visible on screen." },
    ],
    fit: {
      for: ["Your product works but feels hard to use.", "You're building a new product, MVP or app.", "Your UI has grown inconsistent."],
      notFor: ["You need engineering only, with design already done."],
    },
  },
  "marketing-materials": {
    title: ["The assets your champion ", "forwards", " when you're not in the room."],
    lede: "Pitch decks, one-pagers, battlecards, ads and social, designed around one story and built for the whole buying committee, with templates so your team stays on brand.",
    signals: [
      "Every rep has their own version of the deck.",
      "Our one-pager is a wall of text.",
      "We have nothing to send the CFO.",
      "Design requests sit in a queue for weeks.",
    ],
    problems: {
      title: ["Collateral isn't decoration. ", "It sells for you."],
      intro: "Most deals are decided in meetings you're not in. The assets your champion forwards have to make your case alone.",
      items: [
        { t: "Ten versions of the deck", d: "Reps edit their own, and the story drifts.", tag: "Consistency" },
        { t: "Built for the first contact only", d: "Nothing for finance, IT or the economic buyer.", tag: "Committee" },
        { t: "Pretty but unpersuasive", d: "Design without a clear argument.", tag: "Message" },
        { t: "Slow production", d: "Every asset is a one-off project.", tag: "Speed" },
      ],
    },
    approach: {
      title: ["One story, ", "every format."],
      intro: "We write the argument once, then design it for each stage and each person in the committee.",
      steps: [
        { t: "Story", d: "The narrative, proof and objections, agreed with sales.", out: "Sales narrative" },
        { t: "Core kit", d: "Deck, one-pager and battlecards designed first.", out: "Sales kit" },
        { t: "Committee assets", d: "Briefs for finance, IT and leadership.", out: "Role briefs" },
        { t: "Templates", d: "Editable templates and a library your team can use.", out: "Template library" },
      ],
    },
    deliverables: [
      { t: "Sales deck", d: "A story-led deck with a clear argument.", format: "Slides" },
      { t: "One-pagers", d: "Shareable summaries for each audience.", format: "PDF" },
      { t: "Battlecards", d: "How you win against each competitor.", format: "Cards" },
      { t: "Ad and social sets", d: "LinkedIn and paid creative in every format.", format: "Creative" },
      { t: "Template library", d: "Editable files your team can reuse.", format: "Templates" },
    ],
    outcomes: [
      { t: "One story everywhere", d: "Every rep tells it the same way." },
      { t: "Ready for the committee", d: "An asset for every role in the deal." },
      { t: "Faster production", d: "Templates turn requests into minutes, not weeks." },
    ],
    fit: {
      for: ["Your collateral is inconsistent or outdated.", "Deals stall when they reach finance or leadership.", "You're launching a product or entering a market."],
      notFor: ["You need one quick social graphic."],
    },
  },
  "video-production-editing": {
    title: ["Video that ", "works in the pipeline,", " not just on the homepage."],
    lede: "Product demos, explainers, founder content and ads, scripted around buyer questions and cut for every channel, so one recording becomes assets for sales, outbound, social and ads.",
    signals: [
      "Video has been on the roadmap for a year.",
      "We have hours of footage and nothing published.",
      "Our product demo is a 40-minute screen recording.",
      "Our founder is great on camera and we never use it.",
    ],
    problems: {
      title: ["Video stays on the wishlist ", "because nobody owns it."],
      intro: "Production feels expensive and slow, so it happens rarely, and when it does, one video gets used once.",
      items: [
        { t: "Nobody owns it", d: "No plan, no script, no editor.", tag: "Ownership" },
        { t: "Footage that never ships", d: "Recordings sit unedited on a drive.", tag: "Production" },
        { t: "One format only", d: "A long video, never cut for social, ads or sales.", tag: "Distribution" },
        { t: "Not tied to selling", d: "Video lives on the homepage, not in deals.", tag: "Pipeline" },
      ],
    },
    approach: {
      title: ["Script, shoot, ", "cut for every channel."],
      intro: "Each recording session is planned to produce a whole set of assets, not one video.",
      steps: [
        { t: "Plan", d: "Topics from buyer questions, with where each asset will be used.", out: "Content plan" },
        { t: "Script", d: "Scripts and outlines that sound like you.", out: "Scripts" },
        { t: "Record", d: "Remote or in-person recording, directed and guided.", out: "Raw footage" },
        { t: "Cut", d: "Long-form, clips, demo cutdowns and ads, captioned and branded.", out: "Asset set" },
      ],
    },
    deliverables: [
      { t: "Content plan", d: "Topics, formats and where each is used.", format: "Plan" },
      { t: "Product demos", d: "Short, focused demos for sales follow-up.", format: "Video" },
      { t: "Founder content", d: "Long-form plus vertical clips.", format: "Video" },
      { t: "Ad cutdowns", d: "15 to 30 second variations.", format: "Video" },
      { t: "Captions and branding", d: "Every asset ready to publish.", format: "Video" },
    ],
    outcomes: [
      { t: "Video that actually ships", d: "A steady flow instead of a wishlist." },
      { t: "More from every recording", d: "One session becomes a dozen assets." },
      { t: "Video in deals", d: "Demos and explainers sales actually sends." },
    ],
    fit: {
      for: ["You want video but have no time to produce it.", "You have footage that never gets used.", "Your sales team needs demo videos."],
      notFor: ["You need a big-budget brand film."],
    },
  },
  "ai-personalised-video": {
    title: ["A personal video ", "for every account,", " at outbound scale."],
    lede: "Personalised video for target accounts, built from your own recording or a consented AI avatar, with scripts tailored by account and signal, reviewed in batches, and views fed back into scoring and follow-up.",
    signals: [
      "Our outbound looks like everyone else's.",
      "Loom works, but we can't record 200 of them.",
      "We want to stand out to our top 50 accounts.",
      "We tried AI video and it felt creepy.",
    ],
    problems: {
      title: ["Personalisation that's ", "actually personal."],
      intro: "Personalised video stands out in an inbox, but recording it by hand doesn't scale and careless AI video damages trust.",
      items: [
        { t: "Manual recording doesn't scale", d: "Reps can record ten, not two hundred.", tag: "Scale" },
        { t: "Mass AI blasts feel fake", d: "Unreviewed avatars and wrong names hurt the brand.", tag: "Trust" },
        { t: "Views go nowhere", d: "Engagement isn't fed back into scoring or follow-up.", tag: "Pipeline" },
        { t: "Generic scripts", d: "Only the name changes, so it isn't really personal.", tag: "Relevance" },
      ],
    },
    approach: {
      title: ["Personal, reviewed, ", "measured."],
      intro: "Every batch is checked by a person before it sends, and every view becomes a signal.",
      steps: [
        { t: "Record", d: "Your base recording, or a consented avatar of you, with pronunciation checks.", out: "Base video" },
        { t: "Personalise", d: "Scripts and visuals varied by account, role and signal.", out: "Video batch" },
        { t: "Review", d: "Each batch reviewed and approved before it goes out.", out: "Approved batch" },
        { t: "Measure", d: "Views and replies synced to the CRM, updating scores and next steps.", out: "Engagement signals" },
      ],
    },
    deliverables: [
      { t: "Base recording", d: "Your video, or a consented avatar.", format: "Video" },
      { t: "Personalised batches", d: "One video per account or contact.", format: "Video" },
      { t: "Landing pages", d: "Personalised pages that host each video.", format: "Pages" },
      { t: "CRM sync", d: "Views and engagement as signals.", format: "Integration" },
      { t: "Review workflow", d: "Approve or fix each batch before send.", format: "Workflow" },
    ],
    outcomes: [
      { t: "Stand out in the inbox", d: "Something buyers don't see every day." },
      { t: "Personal at scale", d: "Hundreds of videos without hundreds of recordings." },
      { t: "Views become follow-up", d: "Engagement drives the next touch." },
    ],
    fit: {
      for: ["You run ABM or targeted outbound.", "You want to stand out to a defined set of accounts.", "You'll review what goes out."],
      notFor: ["You want to send AI video to unfiltered mass lists."],
    },
  },
};
