import type { Story } from "./story";

// Revenue Architecture + Revenue Operations. Rewritten per service: no shared boilerplate.
export const storiesA: Record<string, Story> = {
  // ───────── Revenue Architecture ─────────
  "founder-led-growth": {
    title: ["Your instinct closes deals. Now make it ", "work without you", " in the room."],
    lede: "We pull the judgment behind your wins out of your head, write it down as rules, and wire it into the CRM, agents and plays your team runs. You keep the calls only a founder can make. The system takes the rest.",
    signals: [
      "Every good deal this year still went through me.",
      "I hired a salesperson and they couldn't sell it the way I do.",
      "We had a great quarter and I honestly can't say why.",
      "If I take two weeks off, pipeline goes quiet.",
    ],
    problems: {
      title: ["The thing that got you here ", "won't get you to the next stage."],
      intro: "Founder-led sales works because the founder carries context nobody else has. The moment you try to scale it, that context becomes the bottleneck.",
      items: [
        { t: "Your judgment isn't written anywhere", d: "Why you chase one lead and drop another lives in your head. New hires guess, and guess differently.", tag: "Undocumented" },
        { t: "Every deal routes through you", d: "Discovery, pricing, the tricky follow-up: the team waits for you, so the pipeline moves at the speed of your calendar.", tag: "Bottleneck" },
        { t: "Your first sales hire inherits nothing", d: "No rules, no plays, a messy CRM. They spend six months rebuilding what you already know.", tag: "Hiring risk" },
        { t: "Wins don't teach the company anything", d: "Nobody looks back at why deals closed, so the good patterns never become the default.", tag: "No learning" },
      ],
    },
    approach: {
      title: ["Extract, codify, wire, ", "hand back."],
      intro: "We work from your real deals, not a template. Most of your time goes into the first two weeks. After that, you mostly approve.",
      steps: [
        { t: "Teardown", d: "We take apart 10 to 20 won and lost deals with you: the first signal, the turning point, what you said and who else was involved.", out: "Win-pattern map" },
        { t: "Codify", d: "The patterns become plain-English rules: who's a fit, when to step in, when to walk away, what to say when they object.", out: "Decision rules + play library" },
        { t: "Wire in", d: "Rules become CRM properties, triggers, tasks and agent briefs, so the system acts on them without anyone remembering to.", out: "Running CRM + agents" },
        { t: "Hand back", d: "We agree the founder-only list, train the team on the plays and tune the rules on the first live deals.", out: "Founder OS, owned by you" },
      ],
    },
    deliverables: [
      { t: "Win-pattern map", d: "What your best deals had in common, and what your lost ones lacked.", format: "Doc" },
      { t: "Decision rules", d: "If-this-then-that rules for fit, timing, escalation and walk-away.", format: "CRM logic" },
      { t: "Play library", d: "Each motion you run, written step by step for a new rep.", format: "Playbook" },
      { t: "Agent briefs", d: "What each agent does, never does, and where you approve.", format: "Agent spec" },
      { t: "Founder dashboard", d: "The handful of numbers you actually check each week.", format: "Dashboard" },
      { t: "Founder-only list", d: "The short list of moments the system hands back to you.", format: "One page" },
    ],
    outcomes: [
      { t: "Deals move without you", d: "Most of the pipeline progresses on rules and plays, and you're pulled in only where you add something." },
      { t: "A hire-ready company", d: "Your first sales leader starts with written rules, plays and a working CRM, not your memory." },
      { t: "Wins become defaults", d: "Every closed deal feeds back into the rules, so the system gets sharper each quarter." },
    ],
    fit: {
      for: ["You've won your first customers yourself and know the motion works.", "You're about to hire, or just hired, your first salespeople.", "You want fewer hours in the pipeline, not more content."],
      notFor: ["You're still searching for product-market fit.", "You want a ghostwriter or a LinkedIn content programme."],
    },
  },
  "revenue-diagnostic": {
    title: ["Find where revenue ", "actually leaks", " before you fund another fix."],
    lede: "A fixed-scope investigation of your market, funnel, data, stack and team. You get the one constraint holding growth back, every fix ranked by revenue impact, and a build order, whoever ends up doing the work.",
    signals: [
      "We've added three tools this year and pipeline is flat.",
      "Marketing says leads are fine. Sales says they're junk.",
      "Every agency we talk to recommends the thing they sell.",
      "I need to know what to fix first before the board meeting.",
    ],
    problems: {
      title: ["Most growth problems are ", "misdiagnosed."],
      intro: "When pipeline stalls, teams reach for the fix they already know: more ads, a new tool, another hire. The real constraint usually sits somewhere nobody's measuring.",
      items: [
        { t: "Symptoms get treated as causes", d: "Low conversion looks like a sales problem. Often it's ICP fit three stages earlier.", tag: "Wrong fix" },
        { t: "Every function has its own numbers", d: "Marketing, sales and finance each tell a different story, so nobody agrees on the problem.", tag: "No shared truth" },
        { t: "Advice comes from vendors", d: "Each agency or tool diagnoses the problem its product solves.", tag: "Biased input" },
        { t: "Fixes compete for budget", d: "Without a ranked list, the loudest idea wins, not the most valuable one.", tag: "No priority" },
      ],
    },
    approach: {
      title: ["Evidence first. ", "Opinions last."],
      intro: "We read your data before we interview anyone, so the conversations test hypotheses instead of collecting opinions.",
      steps: [
        { t: "Data pull", d: "CRM, funnel, won and lost deals, marketing and stack data, read before any interviews.", out: "Funnel baseline" },
        { t: "Interviews", d: "Short sessions with leadership, sales, marketing and two or three customers to test what the data suggests.", out: "Hypothesis log" },
        { t: "Leak map", d: "We trace where qualified revenue is lost, stage by stage, and size each leak.", out: "Revenue leak map" },
        { t: "Readout", d: "One constraint, every fix ranked by impact and effort, and a 90-day build order.", out: "Diagnostic report + roadmap" },
      ],
    },
    deliverables: [
      { t: "Revenue leak map", d: "Where qualified pipeline is lost, by stage, with the evidence.", format: "Report" },
      { t: "The constraint", d: "The single biggest thing holding growth back, in one page.", format: "One page" },
      { t: "Ranked fix list", d: "Every recommendation scored on revenue impact and effort.", format: "Sheet" },
      { t: "ICP reality check", d: "Who actually buys and stays, versus who you think does.", format: "Analysis" },
      { t: "Stack and data audit", d: "What's used, what's duplicated, what's broken.", format: "Audit" },
      { t: "90-day blueprint", d: "What to build first, second and third.", format: "Roadmap" },
    ],
    outcomes: [
      { t: "One agreed problem", d: "Leadership stops debating symptoms and aligns on the constraint." },
      { t: "Budget goes where it pays", d: "Fixes are funded in order of impact, not volume." },
      { t: "A plan anyone can run", d: "Use it with us, your team or another partner. The roadmap is yours." },
    ],
    fit: {
      for: ["Pipeline or conversion has stalled and you're not sure why.", "You're about to make a big GTM investment and want it aimed right.", "Your teams disagree on what's broken."],
      notFor: ["You already know exactly what to build and just need hands."],
    },
  },
  "gtm-engineering": {
    title: ["GTM that ", "thinks before it acts,", " and gets sharper every week."],
    lede: "We engineer the AI-native GTM engine: your positioning, ICP and voice turned into versioned context every tool and agent reads; signals researched by agents that cite their sources; accounts prioritised with a written reason; plays run with a person approving; and a learning loop that proposes its own improvements.",
    signals: [
      "We have Clay, an intent tool and three sequencers. Nothing talks to anything.",
      "Our AI emails sound like everyone else's AI emails.",
      "We have an ICP slide. Nobody actually uses it.",
      "I can't tell which play created this quarter's pipeline.",
    ],
    problems: {
      title: ["Most AI GTM is ", "a faster way to be generic."],
      intro: "Buying more tools and wiring them with prompts produces more activity, not more pipeline. The edge now is context, reasoning and a loop that learns, not another sequencer.",
      items: [
        { t: "The AI doesn't know your company", d: "Prompts are rewritten in every tool, so positioning, proof and voice drift and every message sounds like a template.", tag: "No context" },
        { t: "Signals without judgment", d: "Intent spikes and job changes fire alerts, but nobody (human or agent) works out why now and what to say.", tag: "No reasoning" },
        { t: "Untested agents touching buyers", d: "Agents go live without ever being checked against real deals, and the first test is a prospect's inbox.", tag: "No evals" },
        { t: "Nothing learns", d: "Plays run unchanged for months because no one traces pipeline back to the signal and message that created it.", tag: "No loop" },
      ],
    },
    approach: {
      title: ["Context, reasoning, control, ", "compounding."],
      intro: "We build the engine in your own accounts, layer by layer, and test every AI step on your past deals before it reaches a buyer.",
      steps: [
        { t: "Encode the context", d: "ICP, personas, positioning, proof, objections and voice written as versioned context files (Claude skills and an MCP-connected knowledge base) that every tool and agent reads.", out: "GTM context layer" },
        { t: "Wire signals to research", d: "Site, product, hiring, funding and intent signals trigger research agents that read the account and write a cited 'why now' brief.", out: "Signal + research agents" },
        { t: "Decide and act with approvals", d: "Fit and intent scores plus the agent's reasoning set priority; plays draft across email, LinkedIn and calls, and a person approves in Slack.", out: "Plays + approval desk" },
        { t: "Evaluate and learn", d: "Agents are tested on your won and lost deals before launch; weekly, a review agent traces pipeline to signals and proposes rule changes for you to approve.", out: "Evals + learning loop" },
      ],
    },
    deliverables: [
      { t: "GTM context layer", d: "Your ICP, positioning, proof and voice as versioned files every agent and tool reads. Change it once, everything updates.", format: "Claude skills · MCP" },
      { t: "Signal map", d: "Which signals matter for your market, where they come from and what each one triggers.", format: "Model" },
      { t: "Research agents", d: "A cited 'why now' brief on every priority account, written before anyone reaches out.", format: "Agents" },
      { t: "Scoring with reasons", d: "Fit and intent scores on every account, with the reasoning attached, not just a number.", format: "CRM logic" },
      { t: "Approval desk", d: "Drafted plays across channels, approved or edited in Slack in one click.", format: "Workflow" },
      { t: "Eval suite", d: "Tests built from your past deals, rerun whenever a prompt, model or rule changes.", format: "Evals" },
      { t: "Learning loop", d: "Weekly pipeline-to-signal attribution and proposed improvements, reviewed by a person.", format: "Dashboard + agent" },
    ],
    outcomes: [
      { t: "Messages that sound like you", d: "Every agent writes from the same context, so outreach carries your positioning and proof, not a template." },
      { t: "Every action has a reason", d: "Reps and approvers see why an account is a priority and why now, with sources." },
      { t: "An engine that compounds", d: "Each week the system learns which signals and plays create pipeline, and proposes what to change." },
    ],
    fit: {
      for: ["You have a defined market and tools that aren't working as one system.", "You want AI in your GTM without generic output or unchecked agents.", "You want the engine built in your accounts and owned by your team."],
      notFor: ["You haven't found product-market fit yet.", "You want maximum send volume from a purchased list."],
    },
  },

  // ───────── Revenue Operations ─────────
  "hubspot-solutions": {
    title: ["HubSpot that runs ", "how your company sells,", " not how it shipped."],
    lede: "We design the data model, lifecycle, pipelines, automation and reporting around your revenue motion, build it cleanly, connect what surrounds it and govern it after launch so the portal stays trusted.",
    signals: [
      "We pay for Professional and use it like a contact list.",
      "Nobody trusts the dashboard, so we rebuild it in a spreadsheet.",
      "There are 60 workflows and nobody knows what half of them do.",
      "Leads sit unassigned for days.",
    ],
    problems: {
      title: ["The portal grew. ", "The design never did."],
      intro: "Most HubSpot portals are built feature by feature, by whoever needed something that week. A few years in, nobody can explain how a record moves through it.",
      items: [
        { t: "Lifecycle means different things", d: "MQL, SQL and customer are defined differently by every team, so the funnel never adds up.", tag: "Definitions" },
        { t: "Workflows nobody owns", d: "Old automations fire on old logic and quietly overwrite good data.", tag: "Automation debt" },
        { t: "Duplicates and empty fields", d: "Routing, scoring and reporting all break on incomplete records.", tag: "Data quality" },
        { t: "Reports nobody believes", d: "Leadership pulls numbers into spreadsheets because the portal can't be trusted.", tag: "Reporting" },
      ],
    },
    approach: {
      title: ["Blueprint, rebuild, connect, ", "govern."],
      intro: "We design the target portal on paper first, then rebuild in a sandbox-first order that keeps selling running.",
      steps: [
        { t: "Audit", d: "Portal health scan: objects, properties, workflows, pipelines, data quality and adoption.", out: "Portal health report" },
        { t: "Blueprint", d: "Target data model, lifecycle definitions, pipelines, routing and reporting agreed with every team.", out: "Portal blueprint" },
        { t: "Rebuild", d: "Clean-up, rebuild and connections to billing, product, support and ads, tested before switch-on.", out: "Live portal" },
        { t: "Govern", d: "Owners, naming rules, change control and a monthly hygiene review.", out: "Admin playbook" },
      ],
    },
    deliverables: [
      { t: "Portal blueprint", d: "Objects, properties, lifecycle and pipelines, designed and documented.", format: "Blueprint" },
      { t: "Lifecycle definitions", d: "One agreed definition of every stage, enforced by automation.", format: "CRM logic" },
      { t: "Routing and SLAs", d: "Leads and accounts assigned in minutes, with escalation.", format: "Workflow" },
      { t: "Clean data", d: "Deduped, validated records with required-field rules at entry.", format: "Data" },
      { t: "Leadership dashboards", d: "Pipeline, velocity and funnel built on numbers everyone accepts.", format: "Dashboard" },
      { t: "Admin playbook", d: "Who owns what, how changes are made, what gets reviewed monthly.", format: "Playbook" },
    ],
    outcomes: [
      { t: "One funnel everyone agrees on", d: "Marketing, sales and finance quote the same numbers from the same place." },
      { t: "Leads never wait", d: "Every lead has an owner and an SLA the moment it arrives." },
      { t: "A portal that stays clean", d: "Governance keeps the rebuild from decaying in six months." },
    ],
    fit: {
      for: ["You run on HubSpot and it no longer reflects how you sell.", "You're implementing HubSpot and want it right first time.", "Your reporting depends on spreadsheets."],
      notFor: ["You need a single workflow tweak, not a system."],
    },
  },
  "zoho-solutions": {
    title: ["Zoho set up as ", "one connected business,", " not twelve separate apps."],
    lede: "We configure Zoho CRM and Zoho One around your actual sales motion: Blueprints for your process, one customer record across CRM, Desk, Books and Campaigns, and automation that's documented and owned.",
    signals: [
      "We have Zoho One and use three apps.",
      "Our CRM is full of custom fields nobody fills in.",
      "There are Deluge scripts and the person who wrote them left.",
      "Sales can't see invoices or open tickets.",
    ],
    problems: {
      title: ["Zoho's value is the suite. ", "Most setups use a slice."],
      intro: "Zoho is powerful and affordable, but its apps are usually configured one at a time, so the business ends up with several disconnected records of the same customer.",
      items: [
        { t: "Apps don't share a record", d: "Sales, support and finance each see a different version of the customer.", tag: "Silos" },
        { t: "The process isn't enforced", d: "Stages exist but nothing guides reps through them, so steps get skipped.", tag: "No Blueprint" },
        { t: "Scripts nobody understands", d: "Undocumented Deluge customisations break on updates.", tag: "Tech debt" },
        { t: "Licences you don't use", d: "You pay for the suite and run on a fraction of it.", tag: "Waste" },
      ],
    },
    approach: {
      title: ["Map the business, then ", "configure the suite."],
      intro: "We start from how work moves between your teams, then decide which Zoho apps carry each step.",
      steps: [
        { t: "Map", d: "How leads, deals, orders, tickets and invoices move today, and where they break.", out: "Process map" },
        { t: "Design", d: "Modules, layouts, Blueprints and the app-to-app record model.", out: "Zoho architecture" },
        { t: "Configure", d: "CRM, Desk, Books and Campaigns set up, synced and tested; old scripts retired or rewritten.", out: "Connected Zoho" },
        { t: "Train", d: "Role-based training and documentation for every automation.", out: "Runbook" },
      ],
    },
    deliverables: [
      { t: "Zoho architecture", d: "Which app owns which step, and how records sync.", format: "Blueprint" },
      { t: "CRM Blueprints", d: "Your sales process enforced step by step, with SLAs.", format: "CRM logic" },
      { t: "Cross-app sync", d: "CRM, Desk, Books and Campaigns on one customer record.", format: "Integration" },
      { t: "Script clean-up", d: "Deluge customisations documented, rewritten or retired.", format: "Code" },
      { t: "Dashboards", d: "Sales, service and revenue reporting in Zoho Analytics.", format: "Dashboard" },
      { t: "Runbook", d: "How every automation works and who owns it.", format: "Doc" },
    ],
    outcomes: [
      { t: "One view of every customer", d: "Sales sees tickets and invoices. Support sees the deal." },
      { t: "A process that runs itself", d: "Blueprints guide reps through the right steps every time." },
      { t: "The suite pays for itself", d: "You use what you license and retire what you don't." },
    ],
    fit: {
      for: ["You run on Zoho, or are moving to it.", "Your Zoho apps aren't talking to each other.", "You've inherited customisations nobody understands."],
      notFor: ["You've already decided to leave Zoho. See CRM Migration."],
    },
  },
  "data-integration": {
    title: ["One customer record ", "every tool agrees on."],
    lede: "We connect your CRM, product, billing, support and marketing tools into one clean, monitored customer record, so reps, agents and reports all work from the same truth.",
    signals: [
      "Sales can't see which accounts are actually using the product.",
      "Our zaps break and nobody notices for a week.",
      "Every tool has a different number of customers.",
      "We want AI agents, but our data is a mess.",
    ],
    problems: {
      title: ["Every tool owns ", "a different version of the customer."],
      intro: "As the stack grows, data gets copied, transformed and overwritten between tools until no system is right.",
      items: [
        { t: "Point-to-point connections", d: "Dozens of one-off syncs, each with its own logic, failing silently.", tag: "Fragile" },
        { t: "No source of truth", d: "Nobody has decided which system owns which field.", tag: "Ownership" },
        { t: "Product data stays in product", d: "Usage, plan and health never reach the people selling and renewing.", tag: "Blind spots" },
        { t: "AI built on bad records", d: "Agents and scoring inherit every duplicate and gap.", tag: "Garbage in" },
      ],
    },
    approach: {
      title: ["Decide who owns what, then ", "wire it once."],
      intro: "Integration starts with a field-level ownership map. The plumbing comes second.",
      steps: [
        { t: "Inventory", d: "Every tool, object, field and existing sync mapped, with failure points.", out: "Data inventory" },
        { t: "Ownership", d: "Source of truth decided for each field, with sync direction and rules.", out: "Data contract" },
        { t: "Build", d: "Integrations built with validation, dedupe and error handling.", out: "Monitored syncs" },
        { t: "Monitor", d: "Alerts, logs and a monthly data-quality review.", out: "Data health dashboard" },
      ],
    },
    deliverables: [
      { t: "Data contract", d: "Which system owns every key field, and how it syncs.", format: "Doc" },
      { t: "Unified customer record", d: "CRM enriched with product, billing and support data.", format: "Data model" },
      { t: "Monitored integrations", d: "Syncs with retries, alerts and logs.", format: "Integration" },
      { t: "Entry validation", d: "Dedupe and required-field rules at the point of entry.", format: "CRM logic" },
      { t: "Data health dashboard", d: "Completeness, duplicates and sync errors at a glance.", format: "Dashboard" },
    ],
    outcomes: [
      { t: "One trusted record", d: "Everyone, human or agent, works from the same customer." },
      { t: "Failures are loud", d: "Broken syncs raise alerts the same day, not after a bad report." },
      { t: "Ready for AI", d: "Clean, connected data that scoring and agents can rely on." },
    ],
    fit: {
      for: ["Your CRM is missing product, billing or support data.", "Your integrations break and nobody owns them.", "You're planning AI or scoring and need clean data first."],
      notFor: ["You only run one or two tools today."],
    },
  },
  "crm-migration": {
    title: ["Move CRMs without losing ", "data, history", " or a week of selling."],
    lede: "Migration is your one chance to fix the data model. We redesign the target, clean before anything moves, rehearse the cutover and verify history afterwards, so selling barely pauses.",
    signals: [
      "We've outgrown our CRM but we're scared of the move.",
      "The last migration lost all our notes.",
      "We have 200 custom fields and nobody knows which matter.",
      "Sales can't stop for a month while we switch.",
    ],
    problems: {
      title: ["Most migrations copy ", "the mess to a new address."],
      intro: "Teams export, map and import as fast as possible, then spend the next year living with the same bad data in a more expensive tool.",
      items: [
        { t: "Old fields carried across", d: "Every unused property and duplicate moves with you.", tag: "Clutter" },
        { t: "History gets lost", d: "Notes, emails and associations break in the move.", tag: "Data loss" },
        { t: "Automation is an afterthought", d: "Routing and workflows are rebuilt after go-live, so leads fall through for weeks.", tag: "Downtime" },
        { t: "Nobody trusts the new system", d: "Users find errors in week one and stop using it.", tag: "Adoption" },
      ],
    },
    approach: {
      title: ["Design, clean, rehearse, ", "cut over."],
      intro: "Two full test migrations before the real one. Cutover happens over a weekend.",
      steps: [
        { t: "Design", d: "Target data model, field map and what gets retired.", out: "Field map" },
        { t: "Clean", d: "Dedupe, normalise and archive before anything moves.", out: "Clean source data" },
        { t: "Rehearse", d: "Two test migrations, verified against record counts and sample checks; automation rebuilt in parallel.", out: "Tested migration" },
        { t: "Cut over", d: "Weekend cutover, verification and a week of hypercare.", out: "Live CRM" },
      ],
    },
    deliverables: [
      { t: "Target data model", d: "The CRM you want, not a copy of the old one.", format: "Blueprint" },
      { t: "Field map", d: "Every field mapped, merged or retired, signed off.", format: "Sheet" },
      { t: "Migration runbook", d: "Steps, owners, checks and rollback plan.", format: "Runbook" },
      { t: "Rebuilt automation", d: "Routing, workflows and sequences ready at go-live.", format: "Workflow" },
      { t: "Verification report", d: "Record counts and history checked after the move.", format: "Report" },
    ],
    outcomes: [
      { t: "Selling barely pauses", d: "Cutover over a weekend, with automation live on Monday." },
      { t: "Nothing important is lost", d: "History, notes and associations verified after the move." },
      { t: "A cleaner CRM than before", d: "The migration fixes the model instead of copying it." },
    ],
    fit: {
      for: ["You're moving between HubSpot, Salesforce, Zoho or Pipedrive.", "Your current data model has grown out of control.", "You can't afford a long selling freeze."],
      notFor: ["You're moving a handful of contacts with no history."],
    },
  },
};
