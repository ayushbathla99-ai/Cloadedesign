import { allServices } from "@/lib/site";
import { servicesA } from "./services-a";
import { servicesB } from "./services-b";
import { storiesA } from "./stories-a";
import { storiesB } from "./stories-b";
import { serviceArguments } from "./arguments";
import type { Item, ServiceContent } from "./types";

export const serviceContent: ServiceContent[] = [...servicesA, ...servicesB];

export function getService(slug: string) {
  const content = serviceContent.find((s) => s.slug === slug);
  const meta = allServices.find((s) => s.slug === slug);
  const story = storiesA[slug] ?? storiesB[slug];
  if (!content || !meta || !story) return null;
  const argument = serviceArguments[slug];
  return { ...meta, content, argument, story: argument ? { ...story, outcomes: argument.outcomes } : story };
}

/** Default engagement steps when a service doesn't define its own. */
export const defaultProcess: Item[] = [
  { t: "Diagnose", d: "We audit what exists today (data, tools, process and team) and find the real constraint." },
  { t: "Design", d: "We design the system: scope, architecture, workflows, owners and success measures." },
  { t: "Build", d: "We implement it inside your tools, tested end to end, fastest payback first." },
  { t: "Enable & improve", d: "We train your team, hand over ownership and tune the system with real results." },
];
