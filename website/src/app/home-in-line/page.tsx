import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { Arrow } from "@/components/ui";
import { Align } from "@/components/variations/Align";
import { Flush } from "@/components/variations/Flush";
import { HomeSwitch } from "@/components/variations/HomeSwitch";
import { SkyHero } from "@/components/sky/SkyHero";
import { PillarColumns } from "@/components/variations/PillarColumns";
import { fitFor, models, notFor, process, promises, scorecard, shift, symptoms } from "@/lib/home";
import { faqs, intelligenceLayer, site } from "@/lib/site";
import "./in-line.css";

const line = Archivo({ variable: "--font-line", subsets: ["latin"], axes: ["wdth"] });

export const metadata: Metadata = { title: "Homepage B: Into Line", robots: { index: false } };

const offsets = ["30vw", "8vw", "42vw", "18vw", "50vw", "24vw"];
const weeks = [
  { col: "1 / 3", bg: "bg-lime" },
  { col: "2 / 4", bg: "bg-violet" },
  { col: "3 / 9", bg: "bg-aqua" },
  { col: "9 / 10", bg: "bg-coral" },
];

export default function HomeInLine() {
  return (
    <>
    <HomeSwitch current="/home-in-line" />
    <SkyHero />
    <div className={`il ${line.variable} bg-mist text-ink`}>
      <section className="il-sec il-pad">
        <h2 className="il-h max-w-[17ch]">You don&apos;t need more tools. You need a GTM system.</h2>
        <div className="mt-16">
          {symptoms.map(([t, b], i) => (
            <Align key={t} className="il-sym" style={{ "--o": offsets[i] } as React.CSSProperties}>
              <h3>{t}</h3>
              <p className="text-ink-soft">{b}</p>
            </Align>
          ))}
        </div>
      </section>

      <section className="il-sec il-pad bg-abyss text-white">
        <div className="grid gap-6 lg:grid-cols-[1fr_24rem] lg:items-end">
          <h2 className="il-h">How companies sell now.</h2>
          <p className="text-lg text-white/75">The best B2B teams stopped running campaigns. They run a system that finds, prioritises and engages the right accounts every day.</p>
        </div>
        <div className="mt-16">
          {shift.map(([a, b]) => (
            <Align key={a} className="il-shift"><p>{a}</p><p>{b}</p></Align>
          ))}
        </div>
      </section>

      <section id="system">
        <div className="il-pad grid gap-6 pb-14 pt-24 sm:pt-32 lg:grid-cols-[1fr_30rem] lg:items-end">
          <h2 className="il-h">The Growth Architecture.</h2>
          <p className="text-lg text-ink-soft">Five integrated pillars on one Intelligence Layer. Not a menu of services: we start where your revenue leaks and build outward.</p>
        </div>
        <PillarColumns />
        <div className="il-pad bg-ink py-10 text-white">
          <div className="grid gap-8 lg:grid-cols-[1fr_4fr]">
            <h3 className="text-2xl leading-none">{intelligenceLayer.name}</h3>
            <ol className="grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
              {intelligenceLayer.steps.map((s) => <li key={s.name}><p className="font-semibold text-aqua">{s.name}</p><p className="mt-1 text-sm text-white/75">{s.short}</p></li>)}
            </ol>
          </div>
        </div>
      </section>

      <section className="il-sec il-pad">
        <p className="mb-8 text-lg text-ink-soft">We implement and connect the modern GTM stack</p>
        <Flush lines={["HubSpot Clay Claude n8n", "Apollo Instantly HeyReach", "Attio Salesforce Smartlead", "LinkedIn Sales Navigator", "RB2B Ahrefs Slack"]} maxVh={15} className="text-aqua-700" />
      </section>

      <section className="il-sec il-pad bg-light-aqua">
        <h2 className="il-h max-w-[16ch]">Not another agency. Not another AI tool. A GTM system you own.</h2>
        <div className="il-rows mt-16">
          {promises.map((p) => (
            <div key={p.n} className="grid gap-2 py-6 lg:grid-cols-[7fr_5fr] lg:items-baseline">
              <h3 className="text-[clamp(1.6rem,2.8vw,3rem)] leading-none">{p.title}</h3>
              <p className="max-w-[56ch]">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="il-sec il-pad">
        <h2 className="il-h">Audit to ownership.</h2>
        <ol className="il-weeks mt-14">
          {process.map(([t, time, b], i) => (
            <li key={t} className={`il-week ${weeks[i].bg}`} style={{ "--col": weeks[i].col } as React.CSSProperties}>
              <p className="text-sm font-medium">{time}</p>
              <h3 className="mt-1 text-2xl leading-tight">{t}</h3>
              <p className="mt-2 max-w-[44ch] text-[15px] leading-snug">{b}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="il-sec il-pad bg-abyss text-white">
        <div className="grid gap-6 lg:grid-cols-[1fr_28rem] lg:items-end">
          <h2 className="il-h">Measured in pipeline, not activity.</h2>
          <p className="text-lg text-white/75">Every system ships with one shared scorecard. These are the numbers we&apos;re accountable for from week one, traced back to the signal and play that moved them.</p>
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {scorecard.map((m) => (
            <div key={m.name} className="border-t-2 border-aqua pt-4"><h3 className="text-2xl leading-tight">{m.name}</h3><p className="mt-2 text-white/75">{m.body}</p></div>
          ))}
        </div>
        <div className="mt-20 grid gap-6 bg-aqua p-7 text-ink sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="text-3xl leading-none sm:text-4xl">We&apos;re selecting our first founding partners.</h3>
            <p className="mt-3 max-w-[64ch]">A small number of B2B teams get the full system build at founding terms, in return for a public case study once the numbers are in.</p>
          </div>
          <Link href={site.bookingHref} className="inline-flex w-fit items-center gap-2 bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-aqua-700">Apply to be a founding partner <Arrow /></Link>
        </div>
      </section>

      <section className="il-sec il-pad">
        <h2 className="il-h max-w-[16ch]">Built for teams ready to run a system.</h2>
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div><h3 className="text-2xl">A good fit</h3><ul className="il-rows mt-5">{fitFor.map((x) => <li key={x} className="py-3.5 text-lg font-medium">{x}</li>)}</ul></div>
          <div className="text-ink-soft"><h3 className="text-2xl">Not a fit</h3><ul className="il-rows mt-5">{notFor.map((x) => <li key={x} className="py-3.5 text-lg">{x}</li>)}</ul></div>
        </div>
        <h3 className="mt-24 text-3xl sm:text-4xl">Three ways to work with us</h3>
        <div className="mt-8 grid gap-10 md:grid-cols-3">
          {models.map((m) => <div key={m.name} className="border-t-2 border-ink pt-4"><p className="text-sm font-medium text-aqua-700">{m.kicker}</p><h3 className="mt-1 text-2xl">{m.name}</h3><p className="mt-2 text-ink-soft">{m.body}</p></div>)}
        </div>
      </section>

      <section className="il-sec il-pad bg-light-aqua">
        <h2 className="il-h mb-12">Asked before every audit.</h2>
        <Faq items={faqs} />
      </section>

      <section className="il-pad bg-aqua py-24 sm:py-32">
        <Flush as="h2" lines={["Let’s build", "your GTM", "system."]} maxVh={24} />
        <div className="mt-12 flex flex-wrap gap-3">
          <Link href={site.bookingHref} className="inline-flex items-center gap-2 bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-aqua-700">Book a GTM System Audit <Arrow /></Link>
          <Link href="/playbook" className="inline-flex items-center border-2 border-ink px-7 py-4 text-sm font-semibold transition hover:bg-ink hover:text-white">Get the free playbook</Link>
        </div>
      </section>
    </div>
    </>
  );
}
