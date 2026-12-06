import Mark from "@/components/Mark";
import type { Metadata } from "next";
import { FaqSection, FormCta, H2, Label, PageHero, Wrap } from "@/components/page/blocks";
import { Placeholder } from "@/components/ui";
import { splash, splashCycle } from "@/lib/colors";
import { aboutFaqs, industries, values } from "@/lib/content/company";

export const metadata: Metadata = {
  title: "About",
  description: "Who we are and why we built GrowthGennie differently: diagnosis first, one team end to end, AI in the operating layer.",
};

export default function About() {
  return (
    <>
      <PageHero
        kicker="Who we are and why we built it differently"
        title={["Built for businesses that need ", "real growth", ", not more services."]}
        lede="GrowthGennie diagnoses your actual revenue bottleneck, architects the right system to fix it and runs it end to end, so growth compounds instead of leaking."
        secondary={{ href: "#story", label: "Read our story ↓" }}
      />

      <section id="story" className="bg-white py-24 text-ink sm:py-32">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-4">
            <Label>Our story</Label>
            <H2 title={["How GrowthGennie was ", "born and built."]} className="mt-5 !text-4xl sm:!text-5xl" />
          </div>
          <div data-reveal data-reveal-delay="100" className="grid gap-6 text-lg leading-relaxed text-ink-soft lg:col-span-8">
            <p className="text-2xl leading-snug text-ink">
              GrowthGennie started with a frustration we kept seeing from the inside: businesses spending more on growth every quarter, with less and less to show for it.
            </p>
            <p>
              Not because the people were lazy or the budgets were small, but because the system was broken. Channels ran in silos. Tools sat half-configured. Strategy lived in a deck no one opened. And every vendor in the mix started with their own solution and worked backwards, never once asking where the real revenue leak actually was.
            </p>
            <p>
              So we built GrowthGennie to be the opposite. One team that diagnoses first, architects deliberately and runs the whole system as one, with AI built into the operating layer, not bolted on as a feature. Diagnosis before prescription, every time.
            </p>
            <p className="text-base">
              <Placeholder label="Add founder details">Founder name, photo and a line on their background</Placeholder>
            </p>
          </div>
        </Wrap>
      </section>

      <section className="bg-mist py-24 text-ink sm:py-28">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label>Who we work with</Label>
            <H2 title={["For businesses serious about ", "growing differently."]} className="mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">B2B and B2C. Founder-led SMB to scaling enterprise. Same diagnostic-first approach; the architecture just looks different.</p>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map((x, i) => {
              const c = splash[splashCycle[i]];
              return (
                <div key={x.t} data-reveal data-reveal-delay={String(i * 70)} className={`rounded-3xl p-7 ${c.bgSoft}`}>
                  <span className={`inline-block h-3 w-3 rounded-full ${c.bg}`} />
                  <p className="mt-10 text-xl font-semibold">{x.t}</p>
                  <p className="mt-1 text-ink-soft">{x.d}</p>
                </div>
              );
            })}
          </div>
        </Wrap>
      </section>

      <section className="bg-white py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label>Our values</Label>
            <H2 title={["Six things we hold ", "ourselves to."]} className="mt-5" />
          </div>
          <div className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.t} data-reveal className="bg-white p-8">
                <span className={`font-mono text-xs ${splash[splashCycle[i]].text}`}><Mark i={i} /></span>
                <h3 className="mt-4 text-xl font-semibold">{v.t}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{v.d}</p>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      <section className="relative overflow-hidden bg-abyss py-20 text-white">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <Wrap className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-glow">Founding partners</p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-[-0.04em]">
              We&apos;re early, and <span className="accent text-gradient-dark">we say so.</span>
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/70">
            We&apos;re taking on a small group of founding partners. You get senior attention on every part of the build, and we earn the case studies we&apos;ll publish later. No invented logos or testimonials, ever.
          </p>
        </Wrap>
      </section>

      <FaqSection items={aboutFaqs} title={["What people ask ", "before they engage."]} />
      <FormCta
        kicker="Ready to work together?"
        title={["Tell us your ", "revenue goal."]}
        body="Start where every engagement starts: one diagnostic, and a clear read on where your revenue system leaks."
        covers={["Your goal and current constraint", "Whether we're the right fit", "What the first step would be"]}
        question="What best describes you?"
        options={["Founder-led B2B company", "Scaling revenue team", "Enterprise", "B2C or D2C brand", "Other"]}
        submit="See where you start"
      />
    </>
  );
}
