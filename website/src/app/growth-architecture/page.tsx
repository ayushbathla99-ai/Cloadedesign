import type { Metadata } from "next";
import { GrowthArchitecture } from "@/components/GrowthArchitecture";
import { FormCta, PageHero, Wrap } from "@/components/page/blocks";
import { SystemMap } from "@/components/SystemMap";

export const metadata: Metadata = {
  title: "Growth Architecture",
  description: "Six connected pillars and one Intelligence Layer: the GrowthGennie Growth Architecture for B2B revenue teams.",
};

export default function GrowthArchitecturePage() {
  return (
    <>
      <PageHero
        kicker="The Growth Architecture"
        title={["Six pillars. ", "One growth system."]}
        lede="Revenue Architecture, Revenue Operations, Revenue Assets, Demand Generation, Agentic Operations and Gennie Studio, all running on one Intelligence Layer. Start with the pillar you need. Every piece plugs into the whole."
        secondary={{ href: "#pillars", label: "Explore the pillars ↓" }}
      />
      <section className="bg-white py-20 text-ink">
        <Wrap>
          <SystemMap />
        </Wrap>
      </section>
      <section id="pillars" className="bg-mist py-24 text-ink sm:py-32">
        <Wrap>
          <GrowthArchitecture />
        </Wrap>
      </section>
      <FormCta
        kicker="Diagnostic"
        title={["Not sure which pillar ", "comes first?"]}
        body="That's what the diagnostic is for. We find the real constraint, then recommend only what it requires."
        covers={["Your revenue goal and constraint", "Which pillars matter now and which can wait", "A build sequence with the fastest payback"]}
        question="Where do you want to start?"
        options={["Revenue Architecture", "Revenue Operations", "Revenue Assets", "Demand Generation", "Agentic Operations", "Gennie Studio", "Not sure, help me diagnose it"]}
      />
    </>
  );
}
