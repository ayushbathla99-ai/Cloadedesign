export type Item = { t: string; d: string };
export type Problem = Item & { tag: string };
export type QA = { q: string; a: string };

/** Signature sections that only exist on the services designed in Figma. */
export type SpecialBlock = "hubspot" | "founder-led-growth" | "outbound" | "abm" | "gtm-engineering";

export type ServiceContent = {
  slug: string;
  /** Hero headline, split so the accent words get the serif italic treatment. */
  title: [before: string, accent: string, after?: string];
  lede: string;
  /** Three audience or outcome chips under the hero. */
  chips: Item[];
  /** Short phrases for the marquee strip. */
  marquee: string[];
  problems: { title: [string, string]; intro: string; items: Problem[] };
  /** "What we do": the scope of the service. */
  scope: { title: [string, string]; intro: string; items: Item[] };
  /** Engagement steps. Falls back to the default four steps when omitted. */
  process?: Item[];
  /** What changes for the client. Qualitative only: no invented numbers. */
  outcomes: Item[];
  fit: { for: string[]; notFor: string[] };
  faqs: QA[];
  /** Related service slugs. */
  connects: string[];
  cta: { title: [string, string]; body: string; covers: string[]; question: string; options: string[] };
  special?: SpecialBlock;
};
