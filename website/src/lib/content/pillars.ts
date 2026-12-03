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
  "revenue-assets": {
    why: ["Assets that turn attention ", "into pipeline."],
    intro: "Buyers judge you long before they speak to sales. Revenue Assets builds the brand, website and experience that make you the credible, obvious choice.",
    signs: [
      { t: "The brand looks smaller than the business", d: "Early-days identity on a company that's grown up." },
      { t: "Traffic without enquiries", d: "Visitors arrive, look around and leave." },
      { t: "Invisible in AI search", d: "Buyers ask AI assistants. You aren't in the answer." },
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
    why: ["One studio for every screen, ", "asset and video."],
    intro: "Product design, marketing materials and video, from first frame to a personalised video for every target account, designed around your positioning and built to sell.",
    signs: [
      { t: "Product feels hard to use", d: "Users and buyers struggle to see the value." },
      { t: "Collateral is inconsistent", d: "Every rep has their own deck." },
      { t: "Video never gets made", d: "It stays on the wishlist because nobody owns it." },
    ],
  },
};
