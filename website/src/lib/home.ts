// Homepage copy, shared by the current homepage and the design variations.

export const symptoms = [
  ["Tools without a system", "HubSpot, Clay, Apollo and five AI tools. None of them talk to each other."],
  ["Volume instead of signal", "Static lists, spray-and-pray sequences, falling reply rates, burnt domains."],
  ["Content without pipeline", "Posts ship every week. Nobody can name a deal they created."],
  ["AI as a side project", "Someone is 'using ChatGPT'. Nothing is built into how you actually sell."],
  ["A CRM nobody trusts", "Dirty data, broken routing, and forecasts built on hope."],
  ["Growth tied to headcount", "Every new channel means another hire or another retainer."],
];

export const shift = [
  ["Static lead lists", "Live buying signals"],
  ["Volume outreach", "Account priority and timing"],
  ["Disconnected tools", "One connected system on your CRM"],
  ["AI as a bolt-on tool", "AI built into every layer"],
  ["MQL reports", "Pipeline traced to the play that created it"],
  ["Agency owns the know-how", "Your team owns and runs the system"],
];

export const promises = [
  { n: "01", title: "Diagnosis first. Always.", body: "We find the real constraint in your revenue system before we build anything. It's the one step we never skip.", bg: "bg-aqua" },
  { n: "02", title: "We architect the whole.", body: "We don't fix symptoms. We design the full system, then make every part work as one.", bg: "bg-violet" },
  { n: "03", title: "One team, end to end.", body: "Strategy, technology, AI and execution under one roof. We own the full arc, from plan to optimisation.", bg: "bg-coral" },
  { n: "04", title: "Revenue, not activity reports.", body: "We're measured on pipeline and revenue, not on how busy the dashboard looks.", bg: "bg-sun" },
];

export const process = [
  ["Audit", "Weeks 1–2", "Map your ICP, funnel, data, CRM and stack. Find where revenue leaks."],
  ["Architect", "Weeks 2–3", "Design the system: signals, data flows, plays, routing and human checkpoints."],
  ["Implement", "Weeks 3–8", "Build and connect it inside your tools, fastest payback first."],
  ["Enable & improve", "Ongoing", "Train your team, hand over ownership, and tune the system with real results."],
];

export const scorecard = [
  { pillar: "Demand", name: "Pipeline created", body: "Qualified opportunities from your ICP, attributed to the play that sourced them.", color: "coral", path: "M0,52 C30,50 45,44 70,40 S120,30 140,22 S180,10 200,6" },
  { pillar: "Engagement", name: "Meetings with target accounts", body: "Booked conversations with the right buying committee, not just anyone who replies.", color: "violet", path: "M0,48 C25,46 40,50 60,40 S100,34 120,26 S170,20 200,10" },
  { pillar: "Operations", name: "Speed to lead", body: "How fast a signal or inbound lead reaches the right owner, with clean CRM data behind it.", color: "lime", path: "M0,10 C30,14 50,22 80,30 S130,40 150,46 S185,50 200,52" },
  { pillar: "Efficiency", name: "Cost per opportunity", body: "What each opportunity costs as automation and AI take over the repetitive work.", color: "sun", path: "M0,12 C35,16 55,20 80,28 S120,34 145,42 S180,48 200,50" },
] as const;

export const fitFor = [
  "B2B companies with product-market fit and a real sales motion",
  "Founders or revenue leaders who want pipeline they can predict",
  "Teams already paying for tools (HubSpot, Zoho, Clay, Apollo) that don't work together",
  "Leaders who want to own the system, not rent an agency forever",
];

export const notFor = [
  "Pre-product companies still looking for their first customers",
  "Teams looking for fully autonomous AI SDRs blasting volume",
  "Anyone who wants a lead list without fixing the system behind it",
  "One-off campaigns with no owner on your side",
];

export const models = [
  { kicker: "Start here", name: "Revenue Diagnostic", body: "A fixed-scope audit of your market, funnel, data, CRM and stack, with a prioritised system blueprint.", color: "lime" },
  { kicker: "Most teams", name: "System Build", body: "We implement the pillars you need inside your own tools, then train your team and hand over ownership.", color: "aqua" },
  { kicker: "Ongoing", name: "Run & Improve", body: "A fractional growth-architect team that runs, tunes and extends the system with you every week.", color: "violet" },
] as const;
