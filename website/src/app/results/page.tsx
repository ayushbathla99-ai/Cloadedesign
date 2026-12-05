import type { Metadata } from "next";
import Link from "next/link";
import { FormCta, H2, Label, PageHero, Wrap } from "@/components/page/blocks";
import { Arrow, Placeholder } from "@/components/ui";
import { splash } from "@/lib/colors";
import { architecture } from "@/lib/site";

export const metadata: Metadata = {
  title: "Results",
  description: "How GrowthGennie measures results: pipeline, meetings with target accounts, speed to lead and cost per opportunity. Case studies are published only with real client data.",
};

const metrics = [
  { pillar: "Demand", name: "Pipeline created", d: "Qualified opportunities from your ICP, attributed to the play that sourced them.", color: "coral" },
  { pillar: "Engagement", name: "Meetings with target accounts", d: "Booked conversations with the right buying committee, not just anyone who replies.", color: "violet" },
  { pillar: "Operations", name: "Speed to lead", d: "How fast a signal or inbound lead reaches the right owner, with clean CRM data behind it.", color: "lime" },
  { pillar: "Efficiency", name: "Cost per opportunity", d: "What each opportunity costs as automation and AI take over the repetitive work.", color: "sun" },
] as const;

export default function Results() {
  return (
    <>
      <PageHero
        kicker="Results"
        title={["Measured in pipeline. ", "Published only when it's real."]}
        lede="We report on revenue outcomes, not activity. We're early, so instead of borrowed logos or invented numbers, this page shows exactly how we measure success, and it will fill with client case studies as engagements complete."
        primary={{ href: "#book", label: "Become a founding partner" }}
        secondary={{ href: "#scorecard", label: "See how we measure ↓" }}
      />

      <section id="scorecard" className="bg-white py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label>The scorecard</Label>
            <H2 title={["Four numbers every engagement ", "is judged on."]} className="mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">Agreed with you in the diagnostic, baselined before we build, and reviewed every week.</p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m, i) => {
              const c = splash[m.color];
              return (
                <div key={m.name} data-reveal data-reveal-delay={String(i * 70)} className="rounded-3xl border border-line bg-mist p-7">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${c.bgSoft} ${c.text}`}>{m.pillar}</span>
                  <h3 className="mt-8 text-xl font-semibold">{m.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.d}</p>
                  <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">Baseline → target</p>
                </div>
              );
            })}
          </div>
        </Wrap>
      </section>

      <section className="bg-mist py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label>Case studies</Label>
            <H2 title={["Client stories, ", "coming soon."]} className="mt-5" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">
              Each case study will show the starting constraint, the system we built and the measured result, with the client&apos;s permission. Until then, these slots stay empty on purpose.
            </p>
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {architecture.slice(0, 3).map((sys) => (
              <div key={sys.slug} className="rounded-3xl border border-dashed border-ink/25 bg-white/60 p-7">
                <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${splash[sys.color].bgSoft} ${splash[sys.color].text}`}>{sys.name}</span>
                <div className="mt-8 text-lg font-semibold">
                  <Placeholder label="Real case study">Client, constraint and measured result</Placeholder>
                </div>
                <p className="mt-6 text-sm text-ink-soft">Starting point · System built · Result</p>
              </div>
            ))}
          </div>
          <Link href="/how-we-work" className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-aqua-700">
            See how an engagement runs <Arrow />
          </Link>
        </Wrap>
      </section>

      <FormCta
        kicker="Founding partners"
        title={["Be one of the ", "first stories."]}
        body="We're working with a small group of founding partners: senior attention on every part of the build, and results we'll publish together."
        covers={["Your revenue goal and constraint", "How the founding-partner engagement works", "The baseline we'd measure against"]}
        question="What would you most like to improve?"
        options={["Pipeline created", "Meetings with target accounts", "Speed to lead", "Cost per opportunity", "Not sure"]}
        submit="Apply as a founding partner"
      />
    </>
  );
}
