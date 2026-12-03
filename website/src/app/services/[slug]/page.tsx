import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Connects,
  FaqSection,
  FitSplit,
  FormCta,
  Marquee,
  NudgeStrip,
  Outcomes,
  PageHero,
  ProblemList,
  ProcessSteps,
  ScopeGrid,
} from "@/components/page/blocks";
import { AbmBlocks, FounderBlocks, GtmBlocks, HubspotBlocks, OutboundBlocks } from "@/components/page/special";
import { ArtifactWindow, DifferenceSection } from "@/components/page/signature";
import { signatures } from "@/lib/content/signature";
import { defaultProcess, getService, serviceContent } from "@/lib/content/services";
import type { SpecialBlock } from "@/lib/content/types";

export function generateStaticParams() {
  return serviceContent.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const svc = getService(slug);
  if (!svc) return {};
  return { title: `${svc.name} | ${svc.system.name}`, description: svc.content.lede };
}

// Signature sections, placed where the Figma designs put them: `pre` sits between the hero
// and the problem list (the system view), `post` sits after the problem list.
const specials: Record<SpecialBlock, { pre?: React.ReactNode; post?: React.ReactNode }> = {
  hubspot: { pre: <HubspotBlocks part="pre" />, post: <HubspotBlocks part="post" /> },
  "founder-led-growth": { pre: <FounderBlocks part="pre" />, post: <FounderBlocks part="post" /> },
  "gtm-engineering": { pre: <GtmBlocks /> },
  outbound: { post: <OutboundBlocks /> },
  abm: { post: <AbmBlocks /> },
};

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const svc = getService(slug);
  if (!svc) notFound();
  const { content: c, system } = svc;
  const color = system.color;
  const special = c.special ? specials[c.special] : {};
  const sig = signatures[slug];

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.name,
    description: c.lede,
    serviceType: system.name,
    provider: { "@type": "Organization", name: "GrowthGennie" },
  };

  return (
    <>
      <PageHero
        crumbs={[
          { href: "/growth-architecture", label: "Growth Architecture" },
          { href: `/growth-architecture/${system.slug}`, label: system.name },
          { label: svc.name },
        ]}
        kicker={system.name}
        title={c.title}
        lede={c.lede}
        color={color}
        primary={{ href: "#book", label: "Book a diagnostic" }}
        secondary={{ href: "#scope", label: "See what we build ↓" }}
        chips={c.chips}
        aside={sig ? <ArtifactWindow a={sig.artifact} color={color} /> : undefined}
      />
      <Marquee items={c.marquee} color={color} />

      {sig && <DifferenceSection d={sig.difference} color={color} />}

      {special.pre}

      <ProblemList title={c.problems.title} intro={c.problems.intro} items={c.problems.items} color={color} />

      {special.post}

      <div id="scope">
        <ScopeGrid title={c.scope.title} intro={c.scope.intro} items={c.scope.items} color={color} />
      </div>
      <ProcessSteps steps={c.process ?? defaultProcess} color={color} />
      <Outcomes items={c.outcomes} color={color} />
      <FitSplit fitFor={c.fit.for} notFor={c.fit.notFor} color={color} />
      <Connects slugs={c.connects} />
      <FaqSection items={c.faqs} intro={`Short answers for teams deciding whether ${svc.name} is the right next step.`} />
      <NudgeStrip title="Not sure what is broken?" body="Start with the diagnostic. We'll map the system, the process and the fastest path to value." href="#book" />
      <FormCta
        kicker={`${system.name} · ${svc.name}`}
        title={c.cta.title}
        body={c.cta.body}
        covers={c.cta.covers}
        question={c.cta.question}
        options={c.cta.options}
        color={color}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
    </>
  );
}
