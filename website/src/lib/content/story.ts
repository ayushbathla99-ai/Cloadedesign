import type { Item, Problem } from "./types";

export type Step = { t: string; d: string; out: string };
export type Deliverable = { t: string; d: string; format: string };

/** Per-service page copy. Every service writes its own; nothing is shared boilerplate. */
export type Story = {
  title: [string, string, string?];
  lede: string;
  /** Things buyers say, in their words. */
  signals: string[];
  problems: { title: [string, string]; intro: string; items: Problem[] };
  approach: { title: [string, string]; intro: string; steps: Step[] };
  deliverables: Deliverable[];
  outcomes: Item[];
  fit: { for: string[]; notFor: string[] };
};
