import type { Item } from "./types";

/** Pillar-page copy that isn't already on the GrowthSystem record in site.ts. */
export const pillarContent: Record<string, { why: [string, string]; intro: string; signs: Item[] }> = {
  "revenue-architecture": {
    why: ["Build the plan ", "before the machine."],
    intro: "Most teams buy tools and launch campaigns before they know where revenue actually leaks. Revenue Architecture finds the constraint and designs the go-to-market that fixes it.",
    signs: [
      { t: "Growth still runs through the founder", d: "Deals, campaigns and hires all depend on one person's judgment." },
      { t: "Spend rises, pipeline doesn't", d: "More tools and channels, without more qualified opportunities." },
      { t: "The ICP lives in a slide", d: "Nobody scores, routes or prioritises against it." },
    ],
  },
  "revenue-operations": {
    why: ["A CRM your team ", "actually trusts."],
    intro: "Every other system depends on clean data and clear handoffs. Revenue Operations builds the CRM and data backbone that keeps marketing, sales and service on one record.",
    signs: [
      { t: "Reports don't reconcile", d: "Marketing, sales and finance quote different numbers." },
      { t: "Leads wait for an owner", d: "Routing and SLAs depend on someone noticing." },
      { t: "Automation scales the mess", d: "Workflows fire on dirty data and create rework." },
    ],
  },
  "demand-generation": {
    why: ["Pipeline you can predict, ", "not pipeline you hope for."],
    intro: "Inbound, outbound and account-based engines working one coordinated motion, built on clean data and signals so every touch has a reason.",
    signs: [
      { t: "Spiky pipeline", d: "Great months and dead months with no engine underneath." },
      { t: "Outbound lands in spam", d: "Volume without deliverability or relevance." },
      { t: "Big accounts slip past", d: "Budget goes to volume while the whales go unworked." },
    ],
  },
  "agentic-operations": {
    why: ["Agents do the work. ", "People make the calls."],
    intro: "AI built into how your revenue team works: agents and workflows that take research, admin and follow-up off people's plates, with human approval on anything that reaches a buyer.",
    signs: [
      { t: "AI on the side", d: "People paste into chat tools. Nothing is built into the workflow." },
      { t: "Hours lost to admin", d: "Research, notes and CRM updates eat the week." },
      { t: "Knowledge is hard to find", d: "The same questions get asked every day." },
    ],
  },
  "gennie-studio": {
    why: ["Everything a buyer sees, ", "designed as one story."],
    intro: "Buyers judge you on your brand, website, product and content long before they talk to sales. Most companies hire a different shop for each, and the story breaks at every handoff. Gennie Studio designs all of it from one positioning and one design system.",
    signs: [
      { t: "The brand looks smaller than the business", d: "Early-days identity on a company that has grown up." },
      { t: "Traffic without enquiries", d: "Visitors arrive, look around and leave." },
      { t: "Every asset tells a different story", d: "Site, deck, product and ads were made by different people at different times." },
      { t: "Video never gets made", d: "It stays on the wishlist because nobody owns it." },
    ],
  },
};
