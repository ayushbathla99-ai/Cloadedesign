/**
 * Strategy content for the Demand Generation family ("Strategy Atlas" layout).
 * Knowledge, not claims: no client results. External research is named where it is used.
 */

export type MapRow = { label: string; text: string };
export type MapBranch = { k: string; t: string; leaves: string[]; rows: MapRow[]; href?: string };
export type MindMapData = { center: string; centerSub: string; branches: MapBranch[] };

export type MathModel = {
  title: string;
  base: { label: string; value: number; min: number; max: number; step: number };
  stages: { label: string; rate: number; hint: string }[];
  acv: number;
  outLabel: string;
};

export type Atlas = {
  thesis: { bet: string; metric: string; horizon: string };
  shifts: { t: string; d: string; src?: string }[];
  map: MindMapData;
  /** One diagnostic question per problem, same order as story.problems.items. */
  diagnostics: string[];
  math: MathModel;
  maturity: { stage: string; looks: string; next: string }[];
};

const row = (why: string, wrong: string, how: string, metric: string): MapRow[] => [
  { label: "Why it matters", text: why },
  { label: "Where teams go wrong", text: wrong },
  { label: "How we build it", text: how },
  { label: "The number to watch", text: metric },
];

export const atlas: Record<string, Atlas> = {
  "inbound-lead-acquisition": {
    thesis: {
      bet: "Most of your market isn't buying today. Be the obvious answer when they start, on Google and inside AI assistants.",
      metric: "Opportunities created from inbound, not traffic or MQLs.",
      horizon: "Leading signals in weeks; compounding pipeline over quarters.",
    },
    shifts: [
      {
        t: "Most buyers are out of market",
        d: "Research for the LinkedIn B2B Institute suggests only around 5% of B2B buyers are in market in a given quarter. Inbound is how you get remembered by the other 95% before they are.",
        src: "Ehrenberg-Bass Institute for the LinkedIn B2B Institute",
      },
      {
        t: "Buyers decide before they talk to you",
        d: "Gartner finds B2B buyers spend only a small share of their buying journey with suppliers. The shortlist forms on your site, in reviews and in search, without you in the room.",
        src: "Gartner, B2B buying journey research",
      },
      {
        t: "Search split in two",
        d: "Buyers now ask AI assistants as well as Google. Assistants cite pages that answer a question clearly and specifically, so content written for keyword volume gets skipped by both.",
      },
    ],
    map: {
      center: "Inbound engine",
      centerSub: "Questions → answers → pipeline",
      branches: [
        { k: "questions", t: "Buyer questions", leaves: ["Sales calls", "CRM notes", "AI answers"], rows: row("Every page should exist because a buyer asked something. Questions carry intent; keywords only carry volume.", "Picking topics from a keyword tool, so traffic grows and demo requests don't.", "We mine calls, CRM notes, search and AI answers, then rank questions by buying stage and intent.", "Share of content mapped to a real buyer question.") },
        { k: "answers", t: "Answer pages", leaves: ["Comparisons", "Use cases", "Problems"], rows: row("Comparison, use-case and problem pages are where shortlists form. They are the pages buyers read right before they reach out.", "Publishing top-of-funnel posts and leaving the high-intent pages to competitors and review sites.", "A content system of answer pages written to rank, to be cited and to convert, each with one clear next step.", "Assisted conversions per page.") },
        { k: "aeo", t: "AI visibility", leaves: ["Schema", "FAQs", "Citations"], rows: row("If an assistant answers the question without naming you, you lose the buyer before the click.", "Treating AI search as a fad and waiting for analytics to show it.", "Clear answers, structured data and FAQs assistants can quote, tracked across the questions that matter.", "Share of tracked questions where you're cited.") },
        { k: "paid", t: "Paid amplification", leaves: ["ICP audiences", "Retargeting", "Search"], rows: row("Paid puts your best answers in front of the right accounts faster than organic can.", "Optimising for cost per lead, which rewards cheap, wrong-fit form fills.", "LinkedIn and search aimed at ICP accounts, retargeting readers, judged on qualified pipeline.", "Cost per qualified opportunity.") },
        { k: "conversion", t: "Conversion paths", leaves: ["Offers", "Forms", "Routing"], rows: row("Ready buyers leave if the next step is a generic form and a slow reply.", "One 'Contact us' form for everyone, routed to a shared inbox.", "Offers per stage, short forms, instant routing and booking for qualified visitors.", "Visit-to-meeting rate for ICP traffic.") },
        { k: "attribution", t: "Attribution", leaves: ["Source", "Pages read", "Self-reported"], rows: row("If you can't tie content to deals, it's the first budget cut when the quarter gets tight.", "Last-click reports that credit the demo form and nothing before it.", "Source, pages read and a 'how did you hear about us' field on every lead, joined in the CRM.", "Pipeline influenced by content, per quarter.") },
      ],
    },
    diagnostics: [
      "Can you name the buyer question behind your top five pages?",
      "Ask ChatGPT your category's main question. Are you in the answer?",
      "Is paid judged on cost per lead or cost per opportunity?",
      "Does sales see what a lead read before the first call?",
    ],
    math: {
      title: "Inbound pipeline math",
      base: { label: "ICP visitors per month", value: 3000, min: 200, max: 30000, step: 100 },
      stages: [
        { label: "Visitor → hand-raiser", rate: 2, hint: "Demo, contact or high-intent offer" },
        { label: "Hand-raiser → qualified", rate: 40, hint: "Fits your ICP and has a real need" },
        { label: "Qualified → opportunity", rate: 50, hint: "Sales accepts and opens a deal" },
      ],
      acv: 25000,
      outLabel: "inbound opportunities",
    },
    maturity: [
      { stage: "Publishing", looks: "Blog posts on a schedule, chosen by keyword volume. Traffic is the headline metric.", next: "Map your content to buyer questions and stages, and cut what maps to neither." },
      { stage: "Ranking", looks: "Some pages rank and bring visitors, but few become pipeline and none are cited by AI.", next: "Build comparison and use-case pages, and structure answers so assistants can cite them." },
      { stage: "Converting", looks: "High-intent pages convert, but leads land without context and channels are judged on CPL.", next: "Attach source and pages read to every lead, and judge each channel on opportunities." },
      { stage: "Compounding", looks: "Content, AI visibility and paid are planned from one demand map and reviewed on pipeline monthly.", next: "Feed sales-call questions back into the map every month so it keeps getting sharper." },
    ],
  },

  "outbound-revenue-architecture": {
    thesis: {
      bet: "Outbound works when it's relevant and it lands. Fewer, sharper sends triggered by real signals beat volume every time.",
      metric: "Positive replies and meetings with ICP accounts, not opens.",
      horizon: "Infrastructure in weeks; steady meetings once warm-up and lists are proven.",
    },
    shifts: [
      {
        t: "Inbox providers raised the bar",
        d: "Since 2024, Google and Yahoo require bulk senders to authenticate with SPF, DKIM and DMARC, offer one-click unsubscribe and keep spam complaints very low. Volume plays now get filtered before anyone reads them.",
        src: "Google and Yahoo bulk sender requirements, 2024",
      },
      {
        t: "Timing beats targeting",
        d: "The same message lands differently the week a company hires, raises or changes tools. Signals turn a cold list into a short list of accounts with a reason to talk now.",
      },
      {
        t: "Buyers check you everywhere",
        d: "A prospect who gets your email looks at your LinkedIn, your site and your founder's posts. Outbound that runs on one channel looks like spam; outbound that's coordinated looks like a company.",
      },
    ],
    map: {
      center: "Outbound engine",
      centerSub: "Signal → touch → meeting",
      branches: [
        { k: "icp", t: "ICP & segments", leaves: ["Firmographics", "Tech stack", "Pains"], rows: row("A tight ICP is the cheapest deliverability and copy improvement there is. Every wrong-fit send costs reputation.", "Defining the ICP as 'B2B companies, 50–500 people' and letting tools fill in the rest.", "Segments defined by fit and pain, each with its own trigger, message and proof.", "Share of sends to tier-A segments.") },
        { k: "infra", t: "Deliverability", leaves: ["Domains", "SPF/DKIM/DMARC", "Warm-up"], rows: row("If it lands in spam, nothing else on this map matters.", "Sending cold from the primary domain and checking placement only when replies stop.", "Secondary domains and mailboxes, authenticated and warmed, with placement and complaints monitored weekly.", "Inbox placement and complaint rate.") },
        { k: "signals", t: "Signals & data", leaves: ["Hiring", "Funding", "Job changes"], rows: row("Signals give every touch a reason, which is what makes a cold email feel timely instead of random.", "Buying a static list and enriching it once.", "Lists rebuilt from live triggers and verified before every send.", "Bounce rate and signal-to-reply rate.") },
        { k: "message", t: "Message & offer", leaves: ["Trigger", "Insight", "Low-friction ask"], rows: row("Relevance comes from the trigger and an insight, not from a first-name merge tag.", "Long feature pitches with a calendar link in the first email.", "Short, specific messages per segment, AI-drafted from research and approved by a person.", "Positive reply rate per message.") },
        { k: "channels", t: "Multichannel", leaves: ["Email", "LinkedIn", "Phone"], rows: row("Buyers notice you across channels. Coordinated touches build familiarity; random ones build annoyance.", "Separate tools for email and LinkedIn with no shared sequence logic.", "One sequence per persona that moves across email, LinkedIn and calls with clear exit rules.", "Meetings per 100 accounts touched.") },
        { k: "replies", t: "Reply desk", leaves: ["Classify", "Route", "Book"], rows: row("A positive reply that waits a day goes cold. Speed to response is part of the message.", "Replies landing in shared inboxes that nobody owns.", "Replies classified and routed to an owner in minutes, with the CRM updated automatically.", "Median time from positive reply to booked meeting.") },
      ],
    },
    diagnostics: [
      "Do you know your inbox placement this week, not just your open rate?",
      "When did each contact on your list last get verified?",
      "Could a prospect tell why you emailed them, this week, from the first line?",
      "How many channels touch a prospect in one coordinated sequence?",
    ],
    math: {
      title: "Outbound pipeline math",
      base: { label: "New contacts reached per month", value: 1500, min: 100, max: 10000, step: 50 },
      stages: [
        { label: "Reached → delivered to inbox", rate: 85, hint: "Placement after authentication and warm-up" },
        { label: "Delivered → positive reply", rate: 3, hint: "Interested replies, not out-of-office" },
        { label: "Positive reply → meeting held", rate: 60, hint: "Speed of response matters here" },
        { label: "Meeting → opportunity", rate: 40, hint: "Qualified and accepted by sales" },
      ],
      acv: 25000,
      outLabel: "outbound opportunities",
    },
    maturity: [
      { stage: "Spray", looks: "Bought lists, one template, sent from the main domain. Reply rates falling, nobody knows why.", next: "Move sending to secondary domains, authenticate everything and verify the list." },
      { stage: "Structured", looks: "Infrastructure in place and sequences running, but lists are static and messages generic.", next: "Rebuild lists from live signals and write one message per trigger and segment." },
      { stage: "Signal-led", looks: "Triggers drive lists and copy, but channels run separately and replies wait for someone.", next: "Coordinate email, LinkedIn and calls in one sequence, and route replies in minutes." },
      { stage: "Engine", looks: "Deliverability, signals, sequences and reply routing run as one system, reviewed on meetings weekly.", next: "Test one variable at a time and retire anything that doesn't move positive replies." },
    ],
  },

  "abm-whale-hunter": {
    thesis: {
      bet: "A handful of accounts can change your year. Win them by reaching the whole buying committee, with sales and marketing moving in the same week.",
      metric: "Pipeline and committee coverage in tier-1 accounts, not MQLs.",
      horizon: "Engagement signals in weeks; deals on your normal enterprise cycle.",
    },
    shifts: [
      {
        t: "Committees buy, not people",
        d: "Gartner's research puts a typical buying group for a complex B2B purchase at several decision makers, often six to ten. A deal with one contact is a deal with a single point of failure.",
        src: "Gartner, B2B buying group research",
      },
      {
        t: "Not every account earns the same play",
        d: "The industry-standard tiering (one-to-one, one-to-few, one-to-many) exists because bespoke work only pays off where the revenue potential justifies it.",
        src: "ITSMA account-based marketing tiers",
      },
      {
        t: "Lead metrics hide account progress",
        d: "Ten form fills from the wrong accounts look like success. Three engaged roles in a tier-1 account look like nothing in an MQL report, and they're worth far more.",
      },
    ],
    map: {
      center: "Whale Hunter",
      centerSub: "Select → map → orchestrate",
      branches: [
        { k: "select", t: "Account selection", leaves: ["Fit", "Intent", "Relationships"], rows: row("The list decides the programme. A short list sales believes in beats a long list nobody works.", "An 800-account 'target list' built by marketing alone.", "Tiered lists scored on fit, intent and warm paths, signed off by sales leadership.", "Share of tier-1 accounts sales actively works.") },
        { k: "tiers", t: "Tiers", leaves: ["1:1", "1:few", "1:many"], rows: row("Tiering matches effort to potential, so bespoke work goes where it pays back.", "The same ads and emails for every account, called ABM.", "Tier 1 one-to-one, tier 2 clustered by industry or pain, tier 3 programmatic, each with its own playbook.", "Pipeline per tier versus effort per tier.") },
        { k: "committee", t: "Buying committee", leaves: ["Economic buyer", "Champion", "Evaluator"], rows: row("Deals stall where a role was never reached: usually finance, security or the end users.", "Single-threaded deals that depend on one enthusiastic champion.", "Committee maps per tier-1 account with roles, priorities and warm paths to each person.", "Roles engaged per tier-1 account.") },
        { k: "plays", t: "Orchestrated plays", leaves: ["Ads", "Outbound", "Events"], rows: row("Accounts move when they hear one story from several directions in the same fortnight.", "Marketing runs ads to accounts sales isn't working, and vice versa.", "A shared play calendar per tier across ads, outbound, content, gifting and events.", "Accounts with two or more coordinated touches per month.") },
        { k: "assets", t: "Personalised assets", leaves: ["Account pages", "Briefs", "Video"], rows: row("For tier 1, the asset is the outreach: proof you've done the homework on their business.", "Swapping the logo on a generic deck and calling it personalised.", "Account pages, executive briefs and short video built from real research on each tier-1 account.", "Asset views by role in target accounts.") },
        { k: "measure", t: "Account scorecard", leaves: ["Coverage", "Engagement", "Pipeline"], rows: row("What you measure is what both teams optimise. Lead counts pull everyone back to volume.", "Reporting MQLs and click-through rates to the board.", "One scorecard per account: committee coverage, engagement trend and pipeline, reviewed weekly with sales.", "Tier-1 accounts with an open opportunity.") },
      ],
    },
    diagnostics: [
      "Has sales leadership signed off on your target list, by name?",
      "How many people are you talking to in your biggest open deal?",
      "Do sales and marketing know which accounts the other is working this week?",
      "Does your board report show account progress or lead counts?",
    ],
    math: {
      title: "Account-based pipeline math",
      base: { label: "Tier-1 and tier-2 target accounts", value: 60, min: 10, max: 500, step: 5 },
      stages: [
        { label: "Account → engaged", rate: 45, hint: "Two or more roles showing activity" },
        { label: "Engaged → opportunity", rate: 30, hint: "A real deal opened with sales" },
      ],
      acv: 90000,
      outLabel: "account opportunities",
    },
    maturity: [
      { stage: "Targeted ads", looks: "A long list, ads to all of it, success measured on impressions and MQLs.", next: "Cut the list to accounts sales will commit to, and tier them by potential." },
      { stage: "Tiered", looks: "Tiers exist, but plays are mostly marketing-led and deals are single-threaded.", next: "Map buying committees for every tier-1 account and assign an owner to each role." },
      { stage: "Orchestrated", looks: "Sales and marketing run plays on a shared calendar, but measurement is still lead-based.", next: "Replace lead reports with an account scorecard: coverage, engagement and pipeline." },
      { stage: "Account-led", looks: "One weekly stand-up runs the hunt; budget follows account progress, not volume.", next: "Promote and demote accounts between tiers monthly, based on engagement." },
    ],
  },
};

/** Pillar-level map for the Demand Generation page: the three engines on one shared foundation. */
export const demandPillarMap: MindMapData = {
  center: "Demand Generation",
  centerSub: "Create · capture · convert",
  branches: [
    {
      k: "inbound",
      t: "Inbound lead acquisition",
      leaves: ["Question map", "Answer pages", "AI visibility"],
      href: "/services/inbound-lead-acquisition",
      rows: [
        { label: "The job", text: "Capture demand: be the answer when buyers go looking, on Google and inside AI assistants." },
        { label: "Best when", text: "Your buyers research before they talk to sales and the category already has search demand." },
        { label: "The number to watch", text: "Opportunities created from inbound per month." },
      ],
    },
    {
      k: "outbound",
      t: "Outbound revenue architecture",
      leaves: ["Deliverability", "Signals", "Reply desk"],
      href: "/services/outbound-revenue-architecture",
      rows: [
        { label: "The job", text: "Create conversations: reach accounts with a reason to talk now, before they start searching." },
        { label: "Best when", text: "You have a defined ICP and a deal size that justifies one-to-one outreach." },
        { label: "The number to watch", text: "Meetings held with ICP accounts per month." },
      ],
    },
    {
      k: "abm",
      t: "ABM: the Whale Hunter Method",
      leaves: ["Tiers", "Committees", "Plays"],
      href: "/services/abm-whale-hunter",
      rows: [
        { label: "The job", text: "Win specific accounts: reach the whole buying committee with sales and marketing in step." },
        { label: "Best when", text: "A few large accounts would change your year and deals involve committees." },
        { label: "The number to watch", text: "Pipeline in tier-1 accounts." },
      ],
    },
    {
      k: "icp",
      t: "Shared: ICP & positioning",
      leaves: ["Segments", "Pains", "Proof"],
      rows: [
        { label: "Why it's shared", text: "All three engines aim at the same buyers. One ICP and one story keep them from contradicting each other." },
        { label: "Where teams go wrong", text: "Inbound, outbound and ABM each define the customer differently, so the CRM can't compare them." },
      ],
    },
    {
      k: "signals",
      t: "Shared: signals & data",
      leaves: ["Intent", "Triggers", "Enrichment"],
      rows: [
        { label: "Why it's shared", text: "A site visit can trigger outbound; an outbound reply can move an account up an ABM tier. Signals connect the engines." },
        { label: "Where teams go wrong", text: "Each channel buys its own data and nobody sees the full picture of an account." },
      ],
    },
    {
      k: "crm",
      t: "Shared: CRM & attribution",
      leaves: ["Source", "Routing", "Pipeline"],
      rows: [
        { label: "Why it's shared", text: "Channels only compete fairly when they're judged on the same pipeline in the same CRM." },
        { label: "Where teams go wrong", text: "Each channel reports its own metric, so budget goes to whoever has the best-looking dashboard." },
      ],
    },
  ],
};
