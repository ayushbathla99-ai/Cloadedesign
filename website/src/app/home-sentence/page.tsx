import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { Arrow } from "@/components/ui";
import { HomeSwitch } from "@/components/variations/HomeSwitch";
import { SkyHero } from "@/components/sky/SkyHero";
import { splash } from "@/lib/colors";
import { fitFor, models, notFor, process, promises, scorecard, shift, symptoms } from "@/lib/home";
import { architecture, faqs, intelligenceLayer, site, tools } from "@/lib/site";
import "./sentence.css";

export const metadata: Metadata = { title: "Homepage C: One Sentence", robots: { index: false } };

/** The sentence. Each clause is a link in the hero and the heading of its own section. */
const clauses = [
  { id: "finds", lead: "finds", key: "where revenue leaks", end: ",", c: "#FF8A7A", bg: "#0b3f47", fg: "#ffffff", on: "#FF8A7A" },
  { id: "replaces", lead: "replaces", key: "the old playbook", end: ",", c: "#FFD27A", bg: "#0e5e66", fg: "#ffffff", on: "#FFD27A" },
  { id: "designs", lead: "designs", key: "one growth system", end: ",", c: "#C6EB8A", bg: "#85ced1", fg: "#0f2a33", on: "#0b3f47" },
  { id: "builds", lead: "builds it", key: "inside your tools", end: ",", c: "#9DB4FF", bg: "#a9dee0", fg: "#0f2a33", on: "#0e5e66" },
  { id: "keeps", lead: "keeps", key: "your people in control", end: ",", c: "#B8A9F5", bg: "#d7f1f2", fg: "#0f2a33", on: "#5a48c8" },
  { id: "proves", lead: "proves it", key: "in pipeline", end: ",", c: "#85CED1", bg: "#f3fbfb", fg: "#0f2a33", on: "#0e5e66" },
  { id: "hands", lead: "and hands", key: "the keys to you", end: ".", c: "#FF8A7A", bg: "#ffffff", fg: "#0f2a33", on: "#b8402f" },
];

function Part({ i, children }: { i: number; children: React.ReactNode }) {
  const k = clauses[i];
  return (
    <section id={k.id} className="sn-part sn-pad" style={{ "--bg": k.bg, "--fg": k.fg, "--c": k.on } as React.CSSProperties}>
      <div className="sn-grid mx-auto max-w-[1500px]">
        <div><h2>{k.lead} <em>{k.key}{k.end}</em></h2></div>
        <div className="mt-12 lg:mt-2">{children}</div>
      </div>
    </section>
  );
}

const Rows = ({ rows }: { rows: (readonly [string, string, string?])[] }) => (
  <dl className="sn-list">
    {rows.map(([t, b, note]) => (
      <div key={t}>
        <dt className="sn-big flex flex-wrap items-baseline justify-between gap-x-6">{t}{note && <span className="sn-soft font-sans text-base tracking-normal">{note}</span>}</dt>
        <dd className="sn-soft mt-2 max-w-[56ch]">{b}</dd>
      </div>
    ))}
  </dl>
);

export default function HomeSentence() {
  return (
    <div className="sn">
      <HomeSwitch current="/home-sentence" />

      <SkyHero systemHref="#finds" />

      <section className="sn-hero sn-pad">
        <div className="mx-auto w-full max-w-[1500px]">
          <h2>
            <span className="w" style={{ "--i": 0 } as React.CSSProperties}>GrowthGennie </span>
            {clauses.map((k, i) => (
              <span key={k.id} className="w" style={{ "--i": i + 1, "--c": k.c } as React.CSSProperties}>
                {k.lead} <a href={`#${k.id}`}>{k.key}</a>{k.end}{" "}
              </span>
            ))}
          </h2>
        </div>
      </section>

      <Part i={0}>
        <p className="sn-big mb-10">You don&apos;t need more tools. You need a GTM system.</p>
        <Rows rows={symptoms.map(([a, b]) => [a, b] as const)} />
      </Part>

      <Part i={1}>
        <p className="sn-soft mb-10 max-w-[56ch] text-lg">The best B2B teams stopped running campaigns. They run a system that finds, prioritises and engages the right accounts every day.</p>
        <ul className="sn-list">
          {shift.map(([a, b]) => (
            <li key={a}><p className="sn-soft"><s className="decoration-1">{a}</s></p><p className="sn-big mt-1">{b}</p></li>
          ))}
        </ul>
      </Part>

      <Part i={2}>
        <p className="mb-10 max-w-[56ch] text-lg">Five integrated pillars on one {intelligenceLayer.name}. Not a menu of services: we start where your revenue leaks and build outward.</p>
        <div className="sn-list">
          {architecture.map((s, i) => (
            <details key={s.slug} className="sn-pillar group" open={i === 0}>
              <summary><h3 className="sn-big">{s.name}</h3><span aria-hidden="true" className="text-2xl transition group-open:rotate-45">+</span></summary>
              <p className="mt-3 max-w-[56ch]">{s.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.services.map((v) => <li key={v.slug}><Link href={`/services/${v.slug}`} className="inline-flex min-h-10 items-center rounded-full bg-abyss px-4 text-sm font-medium text-white transition hover:bg-white hover:text-ink">{v.name}</Link></li>)}
              </ul>
              <Link href={`/growth-architecture/${s.slug}`} className="mt-5 inline-flex items-center gap-2 font-semibold">See {s.name} <Arrow /></Link>
            </details>
          ))}
        </div>
      </Part>

      <Part i={3}>
        <p className="sn-big mb-12">{tools.slice(0, -1).join(", ")} and {tools.at(-1)}, connected on your CRM.</p>
        <Rows rows={process.map(([t, time, b]) => [t, b, time] as const)} />
      </Part>

      <Part i={4}>
        <div className="grid gap-12 sm:grid-cols-2">
          <div><h3 className="sn-big">AI does the repetitive work</h3><ul className="sn-list mt-6"><li>Researches accounts</li><li>Enriches and cleans the data</li><li>Scores fit and intent</li><li>Drafts the message</li></ul></div>
          <div><h3 className="sn-big" style={{ color: splash.violet.ink }}>People make the decisions</h3><ul className="sn-list mt-6"><li>Own the strategy</li><li>Approve who gets targeted</li><li>Approve every message before it sends</li><li>Have the conversations</li></ul></div>
        </div>
        <p className="sn-soft mt-10 max-w-[56ch] text-lg">{faqs[3].a.replace("No. ", "")}</p>
      </Part>

      <Part i={5}>
        <p className="sn-soft mb-10 max-w-[56ch] text-lg">Every system ships with one shared scorecard. These are the numbers we&apos;re accountable for from week one, traced back to the signal and play that moved them.</p>
        <Rows rows={scorecard.map((m) => [m.name, m.body] as const)} />
        <div className="mt-14 bg-abyss p-7 text-white sm:p-10">
          <p className="sn-big">We&apos;re selecting our first founding partners.</p>
          <p className="mt-3 max-w-[56ch] text-white/75">A small number of B2B teams get the full system build at founding terms, in return for a public case study once the numbers are in.</p>
          <Link href={site.bookingHref} className="mt-6 inline-flex items-center gap-2 font-semibold text-aqua">Apply to be a founding partner <Arrow /></Link>
        </div>
      </Part>

      <Part i={6}>
        <p className="sn-soft mb-10 max-w-[56ch] text-lg">{faqs[4].a.replace("You do. ", "")}</p>
        <Rows rows={models.map((m) => [m.name, m.body, m.kicker] as const)} />
        <div className="mt-16 grid gap-10 sm:grid-cols-2">
          <div><h3 className="sn-big">A good fit</h3><ul className="sn-list mt-5">{fitFor.map((x) => <li key={x}>{x}</li>)}</ul></div>
          <div className="sn-soft"><h3 className="sn-big">Not a fit</h3><ul className="sn-list mt-5">{notFor.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </div>
      </Part>

      <section className="sn-pad bg-light-aqua py-24 text-ink sm:py-32">
        <div className="mx-auto max-w-[1500px]">
          <h2 className="text-[clamp(2.4rem,4.6vw,5rem)] leading-none">What we promise.</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map((p) => <div key={p.n}><h3 className="sn-big">{p.title}</h3><p className="mt-3 text-ink-soft">{p.body}</p></div>)}
          </div>
          <h2 className="mb-10 mt-28 text-[clamp(2.4rem,4.6vw,5rem)] leading-none">Asked before every audit.</h2>
          <Faq items={faqs} />
        </div>
      </section>

      <section className="sn-pad bg-aqua py-28 text-ink sm:py-44">
        <div className="mx-auto max-w-[1500px]">
          <h2 className="max-w-[12ch] text-[clamp(3.4rem,9.4vw,10rem)] leading-[.9]">Let&apos;s build <em>your GTM system.</em></h2>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href={site.bookingHref} className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-aqua-700">Book a GTM System Audit <Arrow /></Link>
            <Link href="/playbook" className="inline-flex items-center rounded-full border border-ink/40 px-7 py-4 text-sm font-semibold transition hover:border-ink">Get the free playbook</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
