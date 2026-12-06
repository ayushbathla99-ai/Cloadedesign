import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AbmBlocks, FounderBlocks, GtmBlocks, HubspotBlocks, OutboundBlocks } from "@/components/page/special";
import { Blueprint } from "@/components/layouts/Blueprint";
import { Campaign } from "@/components/layouts/Campaign";
import { Dossier } from "@/components/layouts/Dossier";
import { OpsRoom } from "@/components/layouts/OpsRoom";
import { Studio } from "@/components/layouts/Studio";
import type { LayoutProps } from "@/components/layouts/shared";
import { signatures } from "@/lib/content/signature";
import { getService, serviceContent } from "@/lib/content/services";
import type { SpecialBlock } from "@/lib/content/types";

export function generateStaticParams() {
  return serviceContent.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const svc = getService(slug);
  if (!svc) return {};
  return { title: `${svc.name} | ${svc.system.name}`, description: svc.story.lede };
}

// Signature sections that only some services have. `pre` sits before the problem section, `post` after it.
const specials: Record<SpecialBlock, { pre?: React.ReactNode; post?: React.ReactNode }> = {
  hubspot: { pre: <HubspotBlocks part="pre" />, post: <HubspotBlocks part="post" /> },
  "founder-led-growth": { pre: <FounderBlocks part="pre" />, post: <FounderBlocks part="post" /> },
  "gtm-engineering": { pre: <GtmBlocks /> },
  outbound: { post: <OutboundBlocks /> },
  abm: { post: <AbmBlocks /> },
};

// One visual language per pillar, so every family of pages reads differently.
const families: Record<string, (p: LayoutProps) => React.ReactNode> = {
  "revenue-architecture": Dossier,
  "revenue-operations": Blueprint,
  "demand-generation": Campaign,
  "agentic-operations": OpsRoom,
  "gennie-studio": Studio,
};

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const svc = getService(slug);
  if (!svc) notFound();
  const { content: c, system, story } = svc;
  const special = c.special ? specials[c.special] : {};
  const Layout = families[system.slug] ?? Dossier;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.name,
    description: story.lede,
    serviceType: system.name,
    provider: { "@type": "Organization", name: "GrowthGennie" },
  };

  return (
    <>
      <Layout
        name={svc.name}
        slug={slug}
        system={system}
        story={story}
        sig={signatures[slug]}
        pre={special.pre}
        post={special.post}
        faqs={c.faqs}
        connects={c.connects}
        cta={c.cta}
        argument={svc.argument}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
    </>
  );
}
