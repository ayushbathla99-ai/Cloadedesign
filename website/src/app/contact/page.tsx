import Mark from "@/components/Mark";
import type { Metadata } from "next";
import { H2, Label, Wrap } from "@/components/page/blocks";
import { LeadForm } from "@/components/page/LeadForm";
import { Placeholder } from "@/components/ui";

export const metadata: Metadata = {
  title: "Book a GTM System Audit",
  description: "Book a GTM System Audit with GrowthGennie. We map your revenue system and show you where it leaks and what to build first.",
};

const steps = [
  ["Tell us your goal", "A few details about your company and what feels broken. Takes two minutes."],
  ["A focused call", "We review your motion, ask the questions most teams skip and confirm whether we're the right fit."],
  ["Your next step", "A clear recommendation: the diagnostic scope, or an honest note that you don't need us yet."],
];

export default function Contact() {
  return (
    <section className="relative overflow-hidden bg-mist pb-24 pt-32 text-ink sm:pt-40">
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="grid-bg-light mask-fade pointer-events-none absolute inset-0 opacity-70" />
      <Wrap className="relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Label>Book a GTM System Audit</Label>
          <h1 className="rise mt-6 text-[clamp(2.8rem,6vw,5.4rem)] font-semibold leading-[0.95] tracking-[-0.05em]">
            <span>
              Let&apos;s find where your <span className="accent text-gradient pr-2">revenue leaks.</span>
            </span>
          </h1>
          <p className="fade-in mt-8 text-lg leading-relaxed text-ink-soft">
            No pitch deck, no commitment. A focused conversation about your revenue system and the fastest path to fixing it.
          </p>
          <ol className="mt-12 grid gap-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4 rounded-2xl border border-line bg-white/80 p-5 backdrop-blur">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-aqua font-mono text-xs font-semibold"><Mark i={i} /></span>
                <div>
                  <p className="font-semibold">{t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{d}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-sm text-ink-soft">
            <H2 title={["Prefer ", "email?"]} className="!text-2xl" />
            <p className="mt-3">
              <Placeholder label="Add contact email">hello@yourdomain.com</Placeholder>
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <LeadForm
            question="Where should we start?"
            options={["Revenue Architecture", "Revenue Operations", "Demand Generation", "Agentic Operations", "Gennie Studio", "Not sure, help me diagnose it"]}
            submit="Book my GTM System Audit"
          />
        </div>
      </Wrap>
    </section>
  );
}
