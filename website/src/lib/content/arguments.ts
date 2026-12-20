import type { Item } from "./types";

/**
 * The argument each service page makes, in order:
 * the problem the buyer recognises, why it keeps happening, what we believe instead,
 * and the low-friction next step. `outcomes` replaces the story's outcome cards with
 * concrete "when this happens, this is what the system does" lines.
 * No client results are claimed: we don't have published case studies yet.
 */
export type Argument = {
  problem: string;
  why: string;
  belief: string;
  next: string;
  outcomes: Item[];
};

export const serviceArguments: Record<string, Argument> = {
  // ───────── Revenue Architecture ─────────
  "founder-led-growth": {
    problem: "You still close the best deals. The ones you're not on stall, slip or get discounted.",
    why: "Your judgment was never written down. You know which lead to drop after one call and which objection hides a real no. A new rep only sees the CRM, and the CRM doesn't hold any of that.",
    belief: "You don't need a better closer. You need your instinct turned into rules the CRM and the team can run without you on the call.",
    next: "Bring 10 deals you won and 10 you lost. In the first session we'll show you the pattern you've been selling on.",
    outcomes: [
      { t: "The rep knows when to walk away", d: "When a deal hits one of your disqualifiers, the CRM flags it and tells the rep why, before anyone writes a proposal." },
      { t: "You're pulled in on purpose", d: "When a deal reaches a founder-only moment, like pricing above your limit or a CEO on the call, you get a task with the context. Otherwise, you don't." },
      { t: "Your first sales hire starts on day one", d: "They inherit written fit rules, the plays you run and a CRM that already acts on them, not three months of shadowing." },
    ],
  },
  "revenue-diagnostic": {
    problem: "Pipeline is flat, everyone has a theory, and each fix you've funded made a different team happy.",
    why: "Each function reads its own numbers and each vendor diagnoses the problem it sells. Nobody traces a lost deal back to the stage where it actually died.",
    belief: "Growth usually stalls in one place. Find it with evidence before you fund another fix, then fix things in order of revenue.",
    next: "Give us read access to your CRM. The first conversation starts with your data, not with our pitch.",
    outcomes: [
      { t: "One constraint, with evidence", d: "When the readout lands, leadership sees the stage where qualified revenue is lost, sized in money, not a list of twenty opinions." },
      { t: "A build order you can defend", d: "Every fix is ranked by impact and effort, so the board question 'why this first?' has a written answer." },
      { t: "Useful whoever builds it", d: "The roadmap names owners and success measures. Your team, another partner or we can run it." },
    ],
  },
  "gtm-engineering": {
    problem: "You bought the AI tools. Outreach got faster and more generic, and nobody can say why an account is on the list.",
    why: "Each tool runs its own prompt, its own list and its own idea of your ICP. Nothing shares context, so speed just multiplies the noise.",
    belief: "AI outbound is only as good as the context it reads. Write your positioning, ICP and proof down once and make every agent read the same source.",
    next: "Show us your current stack and one sequence you're running. We'll show you where the context breaks.",
    outcomes: [
      { t: "Every priority comes with a reason", d: "When an account is flagged, the rep sees the signal, the source link and why it fits, for example a new VP Sales hire at a 200-person SaaS company." },
      { t: "Drafts sound like you", d: "When an agent writes a first touch, it pulls from your versioned positioning and proof, so the message carries your argument, not a template." },
      { t: "The engine reports what works", d: "Each week the system shows which signals and plays turned into meetings and proposes what to drop." },
    ],
  },

  // ───────── Revenue Operations ─────────
  "hubspot-solutions": {
    problem: "You pay for HubSpot, but the board numbers still come from a spreadsheet someone rebuilds every month.",
    why: "The portal grew one workflow at a time. Lifecycle stages mean different things to marketing and sales, properties duplicate, and nobody owns the rules.",
    belief: "HubSpot works when the data model matches how you actually sell. Design that first and the automation and reports follow.",
    next: "Give us a viewer seat. We'll show you the three things breaking your reports and what fixing each one involves.",
    outcomes: [
      { t: "A lead never waits for an owner", d: "When a demo request arrives, it's routed by territory and fit, the owner gets a task with an SLA, and a manager is alerted if it's untouched after the deadline." },
      { t: "One number in every meeting", d: "When marketing, sales and finance open the dashboard, the pipeline figure matches, because it's built on one lifecycle definition." },
      { t: "The portal stays clean", d: "When someone adds a property or workflow, it follows naming and ownership rules, so the rebuild doesn't decay by next year." },
    ],
  },
  "zoho-solutions": {
    problem: "You licensed Zoho One for the whole suite. Most of the team uses CRM and exports the rest to spreadsheets.",
    why: "Each app was set up on its own, so CRM, Desk and Books hold separate versions of the same customer and the process lives in people's heads.",
    belief: "Zoho is good value when it runs as one system. Map your sales process into Blueprints and connect the apps around one customer record.",
    next: "Walk us through one deal from first contact to invoice. We'll map where it leaves Zoho and why.",
    outcomes: [
      { t: "Sales sees the open ticket", d: "When a rep opens an account before a renewal call, they see the unresolved support ticket and the overdue invoice on the same record." },
      { t: "The process guides the rep", d: "When a deal moves stage, the Blueprint asks for the fields and approvals that stage needs, so steps don't get skipped." },
      { t: "You pay for what you use", d: "We list the apps nobody uses and either set them up properly or recommend you stop paying for them." },
    ],
  },
  "data-integration": {
    problem: "The CRM says a customer is healthy. Billing says they haven't paid. Support says they've opened six tickets this month.",
    why: "Every tool keeps its own copy of the customer and the syncs between them were built ad hoc. When one breaks, nobody hears about it until a report looks wrong.",
    belief: "Reps, reports and AI agents can only be as good as the record they read. Build one customer record and monitor it like infrastructure.",
    next: "List the tools that hold customer data. We'll sketch the target record and the riskiest sync in the first call.",
    outcomes: [
      { t: "Usage reaches the account owner", d: "When product usage drops for a paying account, the CSM gets an alert in the CRM with the last 30 days of activity attached." },
      { t: "Broken syncs are loud", d: "When a sync fails, the owner gets an alert the same day with the failed records, not after a board report shows the wrong number." },
      { t: "Agents read clean data", d: "When you add scoring or AI agents, they work from one deduplicated record instead of guessing across five tools." },
    ],
  },
  "crm-migration": {
    problem: "You need to move CRM. The last migration someone ran lost notes, broke reports and stalled selling for a month.",
    why: "Most migrations copy the old mess into a new tool. Data gets mapped field by field, nobody rehearses the cutover, and history is checked after people complain.",
    belief: "A migration is your one chance to fix the data model. Clean before you move, rehearse the cutover and verify the history afterwards.",
    next: "Tell us what you're moving from and to. We'll give you the cutover plan and the risks before you commit.",
    outcomes: [
      { t: "Monday morning just works", d: "When the team logs in after a weekend cutover, their pipelines, views and automations are live and tested." },
      { t: "History survives the move", d: "When a rep opens an old account, notes, emails and associations are there, checked against the source before sign-off." },
      { t: "A model built for how you sell now", d: "Duplicate properties and dead stages are retired in the move, not carried into the new system." },
    ],
  },

  // ───────── Demand Generation ─────────
  "inbound-lead-acquisition": {
    problem: "Traffic is up. Demo requests aren't, and sales calls most inbound leads junk.",
    why: "Content gets planned around keyword volume, so it attracts readers, not buyers. Buyers now ask AI assistants too, and those answers cite sites that answer questions clearly. Most B2B sites don't.",
    belief: "Plan inbound from the questions buyers ask right before they buy, and judge every page and campaign on pipeline in the CRM.",
    next: "Share the questions your prospects ask on sales calls. We'll show you which ones you're missing in search and AI answers.",
    outcomes: [
      { t: "Sales sees what they read", d: "When a lead fills a form, the rep sees the pages they viewed and the question that brought them, for example 'HubSpot vs Salesforce for a 50-person team'." },
      { t: "You're in the AI answer", d: "When a buyer asks an assistant about your category, your comparison and use-case pages are structured to be cited as a source." },
      { t: "Spend follows pipeline", d: "When a campaign creates clicks but no opportunities, it shows up in the CRM report and the budget moves." },
    ],
  },
  "outbound-revenue-architecture": {
    problem: "You send more each month and book fewer meetings. Reply rates are down and one domain is already on a blocklist.",
    why: "Outbound got treated as a copy problem. Since Google and Yahoo's 2024 bulk-sender rules, emails from unauthenticated or high-complaint domains just don't reach the inbox, whatever they say.",
    belief: "Outbound is infrastructure first: domains that land, lists that start from a signal, and replies answered in minutes. Then the message matters.",
    next: "Send us one sequence and your sending setup. We'll check authentication, placement and targeting before the first call.",
    outcomes: [
      { t: "Problems caught before they cost you", d: "When inbox placement drops on a sending domain, it's paused and rested before it damages the others." },
      { t: "Lists start from a reason", d: "When a target account hires a new VP Sales or raises a round, it enters a sequence written for that moment, not a generic one." },
      { t: "No reply waits", d: "When a prospect replies 'interested', the owner gets it in Slack with the thread and a booking link in minutes, not the next morning." },
    ],
  },
  "abm-whale-hunter": {
    problem: "Your biggest target accounts get the same nurture emails as everyone else, and deals stall when your one contact goes quiet.",
    why: "B2B purchases are decided by a buying group, often six to ten people, according to Gartner. Most programmes still reach one of them, and marketing and sales each work their own list.",
    belief: "Pick fewer accounts, agree them with sales, map every role in the committee and run one coordinated play per tier.",
    next: "Bring your top 50 target accounts. We'll tier them with you and map one buying committee in the first session.",
    outcomes: [
      { t: "Every role has a touch", d: "When a tier-1 account is activated, the economic buyer, champion and technical evaluator each get a message written for their concern." },
      { t: "Sales hears about intent first", d: "When an account shows buying intent, sales gets the original signal, the account context and a clear next step." },
      { t: "Progress you can see", d: "Reporting tracks which roles are engaged and which accounts moved stage, not lead counts." },
    ],
  },

  // ───────── Agentic Operations ─────────
  "ai-agent-development": {
    problem: "Your reps spend the morning researching accounts, prepping calls and updating the CRM. The selling starts after lunch.",
    why: "Generic AI tools don't know your accounts, your ICP or your CRM fields, so people copy and paste between them and check every output by hand.",
    belief: "Agents earn their place on specific, repetitive jobs, grounded in your data and tested against your past work before they go live.",
    next: "Name the task your team hates most. We'll show you what an agent would do, what it would never do and where a person approves.",
    outcomes: [
      { t: "Call prep is ready before the call", d: "When a meeting is booked, the agent writes a one-page brief from the CRM, recent news and past calls, and puts it on the calendar invite." },
      { t: "The CRM updates itself", d: "When a call ends, the agent drafts the notes, next steps and field updates for the rep to approve in one click." },
      { t: "Nothing reaches a buyer unchecked", d: "When an agent drafts anything external, a person approves it, and every action is logged." },
    ],
  },
  "team-intelligence-systems": {
    problem: "The answer is somewhere in Slack, a call recording or a doc from last year, so reps ask the person who's been here longest.",
    why: "Company knowledge sits across tools with different search and permissions, and nobody has time to curate a wiki.",
    belief: "Let people ask in plain words and get an answer with the source, from the tools you already use, respecting who can see what.",
    next: "Tell us the five questions your team asks each other most. We'll show you where those answers live today.",
    outcomes: [
      { t: "Answers come with a link", d: "When a rep asks 'what did we offer Acme on pricing?', they get the answer and a link to the call or email it came from." },
      { t: "New hires ramp on their own", d: "When a new rep asks how a competitor is usually handled, they get the latest battlecard and the calls where it worked." },
      { t: "Customer words reach product", d: "Each week, product and leadership get a briefing on the objections and requests raised on calls." },
    ],
  },
  "agentic-automation-workflows": {
    problem: "Someone on your team spends hours a week copying data between tools, and things break when they're on holiday.",
    why: "Glue work grows quietly: a manual export here, a Zap there. Nobody owns it, nothing is monitored, and AI steps get added without a human check.",
    belief: "Automate the multi-step work, put a person on every step that touches a buyer, and make failures loud.",
    next: "Walk us through the manual process that costs you most. We'll draw the workflow and mark where a person approves.",
    outcomes: [
      { t: "New leads arrive ready", d: "When a lead signs up, the workflow enriches the company, scores fit, drafts a first reply and routes it to the right owner for approval." },
      { t: "Breaks are reported, not discovered", d: "When a step fails, the owner gets an alert with the failed record and the error, the same day." },
      { t: "Speed where it's safe", d: "Internal steps run automatically. Anything a buyer sees waits for a person to approve it." },
    ],
  },

  // ───────── Gennie Studio ─────────
  "brand-identity": {
    problem: "You've outgrown the brand you launched with. Buyers meet a bigger company on the call than the one on your website.",
    why: "The brand was made fast for launch, then every deck and page was designed one at a time. The story drifted with each new hire.",
    belief: "Positioning, words and visuals should be designed together and applied first to the assets sales uses every day.",
    next: "Send us your website, a recent deck and how you describe the company in one sentence. We'll show you where they disagree.",
    outcomes: [
      { t: "Everyone tells the same story", d: "When a rep, the founder or the website describes the company, they use the same positioning line and the same three proof points." },
      { t: "Sales assets look like the company", d: "When a rep builds a deck, they start from templates that already carry the brand, so nothing gets made from scratch." },
      { t: "Buyers see a serious company", d: "When a prospect lands on the site after a call, it matches what they were just told." },
    ],
  },
  "website-development": {
    problem: "You hesitate before sending the link, and every small change to the site waits on a developer.",
    why: "Sites get built as brochures around the org chart, not around the questions buyers ask. They're slow to edit and not connected to the CRM.",
    belief: "A B2B site is a sales tool: built from buyer questions, structured for search and AI answers, editable by marketing and wired into the CRM.",
    next: "Share your current site and the three questions buyers ask before they book. We'll show you where the site fails to answer them.",
    outcomes: [
      { t: "Enquiries arrive with context", d: "When someone books a demo, the CRM record shows the pages they read and where they came from." },
      { t: "Marketing ships without a developer", d: "When the team needs a new landing page, they build it from tested blocks in an afternoon." },
      { t: "Built to be found", d: "Pages load fast and use structured answers that search engines and AI assistants can read." },
    ],
  },
  "ux-conversion-optimization": {
    problem: "Traffic is steady, but the demo and pricing pages lose most visitors, and site changes are decided by whoever argues hardest.",
    why: "Teams redesign on taste instead of testing. Nobody watches where buyers hesitate, and results are judged on clicks, not on pipeline.",
    belief: "Every change should start as a hypothesis based on research and be judged on demo requests and opportunities.",
    next: "Give us analytics access. We'll show you the biggest drop-off on your demo path in the first call.",
    outcomes: [
      { t: "You know where buyers hesitate", d: "When we review session recordings and form analytics, you see the exact field or section where visitors leave." },
      { t: "Tests are judged on pipeline", d: "When an experiment ends, the result is reported on demo requests and opportunities, not just clicks." },
      { t: "A backlog that keeps going", d: "Your team gets a ranked list of the next tests and the method to run them after we leave." },
    ],
  },
  "ui-ux-product-design": {
    problem: "New users sign up, poke around and never reach the moment your product clicks. Demos only work when your best person runs them.",
    why: "Features get added faster than flows get designed, so value hides behind setup, empty states and screens built for the team, not the user.",
    belief: "Design the shortest path to the first real result, test it with users before it's built and give engineers a system to build from.",
    next: "Show us your onboarding and the moment customers say it clicked. We'll map the steps in between.",
    outcomes: [
      { t: "Users reach value sooner", d: "When a new user signs up, the first screens lead them to one real result, not a tour of every feature." },
      { t: "Problems found in prototypes", d: "When a flow confuses testers, we fix it in Figma, before an engineer spends a sprint on it." },
      { t: "Engineers build from a system", d: "Components and rules are documented, so new screens stay consistent without a designer in every ticket." },
    ],
  },
  "marketing-materials": {
    problem: "Every rep has their own version of the deck, and the one-pager the CFO needs doesn't exist.",
    why: "Assets get made one request at a time for whoever's in the deal, so the story changes and most of the buying committee gets nothing written for them.",
    belief: "Build one story, then an asset for each person in the buying group, with templates that make staying on message easy.",
    next: "Send us the assets your reps actually use. We'll show you which roles in the deal they don't speak to.",
    outcomes: [
      { t: "The CFO gets a CFO page", d: "When a deal reaches finance, the rep sends a one-pager on cost, risk and payback instead of the product deck." },
      { t: "Every rep tells it the same way", d: "When a new rep pitches, they use the same narrative, proof and slides as the founder." },
      { t: "Requests take minutes", d: "When sales needs a new version, they adapt a template instead of waiting on design." },
    ],
  },
  "video-production-editing": {
    problem: "Video has been on the roadmap for a year. When it happens, it's one launch film that sales never sends.",
    why: "Video gets planned as a big production instead of a habit, and nobody scripts it around the questions buyers ask in deals.",
    belief: "Record often, script from buyer questions and cut every session into assets for sales, outbound, social and ads.",
    next: "Tell us the three questions you answer on every sales call. We'll show you the video plan for one recording session.",
    outcomes: [
      { t: "One session, many assets", d: "When you record for half a day, it becomes a demo, short answers to buyer questions and clips for social and ads." },
      { t: "Sales sends video in deals", d: "When a prospect asks how something works, the rep has a two-minute answer ready to send." },
      { t: "Video ships every month", d: "A steady schedule replaces the one big project that never quite happens." },
    ],
  },
  "ai-personalised-video": {
    problem: "Your best accounts get the same email as everyone else, and a personal video for each one would take weeks to record.",
    why: "Personalisation at scale usually means a first-name token. Real personal video doesn't scale when one person has to record every take.",
    belief: "Record once with consent, tailor the script to each account's signal, review in batches and use views to decide the next touch.",
    next: "Pick 20 target accounts. We'll script a sample video for one of them so you can judge the quality before committing.",
    outcomes: [
      { t: "Each video mentions their moment", d: "When an account raises a round or hires a new leader, their video opens on that, not on your product." },
      { t: "People review before anything sends", d: "Videos are approved in batches, so nothing goes out that your team hasn't watched." },
      { t: "Views trigger the next step", d: "When a prospect watches past the halfway mark, the owner gets a task to follow up that day." },
    ],
  },
};

/** The same argument shape for the five pillar pages. */
export const pillarArguments: Record<string, Omit<Argument, "outcomes">> = {
  "revenue-architecture": {
    problem: "You keep funding fixes, like a new tool, another hire or a new channel, and pipeline barely moves.",
    why: "The go-to-market was never designed as a whole. The ICP lives in a slide, the motion lives in the founder's head and every fix treats a symptom.",
    belief: "Diagnose where revenue leaks, write the plan down and only then build. Strategy is the part of the system that decides what everything else does.",
    next: "Book a diagnostic. We start with your CRM data, not a pitch.",
  },
  "revenue-operations": {
    problem: "Marketing, sales and finance bring different numbers to the same meeting, and leads wait for someone to notice them.",
    why: "The CRM grew one workflow at a time, without one data model or one owner. Automation on messy data just creates mess faster.",
    belief: "Every other system depends on one trusted customer record. Build the data model and handoffs first, then automate.",
    next: "Give us a viewer seat in your CRM. We'll show you what's breaking your reports.",
  },
  "demand-generation": {
    problem: "Pipeline swings from great months to dead ones, and nobody can say which channel caused either.",
    why: "Inbound, outbound and ABM run as separate campaigns with separate lists. According to research for the LinkedIn B2B Institute, only about 5% of B2B buyers are in market at any time, so campaigns that only chase today's buyers run dry.",
    belief: "Run inbound, outbound and ABM as one motion on shared data and signals, so you're found by the 5% buying now and remembered by everyone else.",
    next: "Book a GTM audit. We'll show you where your pipeline comes from and where it leaks.",
  },
  "agentic-operations": {
    problem: "Your team spends its best hours on research, prep, admin and copying data between tools.",
    why: "Generic AI tools don't know your accounts or your CRM, and the automations you have aren't owned or monitored.",
    belief: "Put agents on specific, repetitive jobs, grounded in your data, with a person approving anything a buyer will see.",
    next: "Name the task your team hates most. We'll show you what an agent would do with it.",
  },
  "gennie-studio": {
    problem: "The company you've built is better than the one buyers see on your site, in your deck and in your product.",
    why: "Brand, web, product and sales assets were made by different people at different times, so the story changes at every touchpoint.",
    belief: "Everything a buyer sees should tell one story, designed from the questions they ask and built to help sales close.",
    next: "Send us your site and your current deck. We'll show you where the story breaks.",
  },
};
