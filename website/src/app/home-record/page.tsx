import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { Arrow } from "@/components/ui";
import { HomeSwitch } from "@/components/variations/HomeSwitch";
import { SkyHero } from "@/components/sky/SkyHero";
import { RecordRail } from "@/components/variations/RecordRail";
import { splash } from "@/lib/colors";
import { fitFor, models, notFor, process, promises, scorecard, shift, symptoms } from "@/lib/home";
import { architecture, faqs, site, systemLayers, tools } from "@/lib/site";
import "./record.css";

export const metadata: Metadata = { title: "Homepage A: The Record", robots: { index: false } };

function Chapter({ n, title, intro, children }: { n: number; title: React.ReactNode; intro: string; children: React.ReactNode }) {
  const layer = systemLayers[n - 1];
  return (
    <section id={`layer-${n}`} className="ra-chapter ra-pad" style={{ "--c": splash[layer.color].hex } as React.CSSProperties}>
      <header>
        <p className="ra-tag">{layer.name}</p>
        <h2 className="mt-6">{title}</h2>
        <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink-soft">{intro}</p>
      </header>
      <div className="mt-12">{children}</div>
    </section>
  );
}

export default function HomeRecord() {
  return (
    <>
      <HomeSwitch current="/home-record" />
      <SkyHero systemHref="#layer-1" />
      <div className="ra">
        <div className="ra-main">
          <Chapter n={1} title="Built for teams ready to run a system." intro="Every system starts by deciding who it is for. So does this page.">
            <div className="grid gap-10 xl:grid-cols-2">
              <div>
                <h3 className="text-xl">A good fit</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {fitFor.map((x) => <li key={x} className="py-4 font-medium">{x}</li>)}
                </ul>
              </div>
              <div>
                <h3 className="text-xl text-ink-soft">Not a fit</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line text-ink-soft">
                  {notFor.map((x) => <li key={x} className="py-4">{x}</li>)}
                </ul>
              </div>
            </div>
          </Chapter>

          <Chapter n={2} title="You don't need more tools. You need a GTM system." intro="Buying signals tell you an account is ready. These six tell you your own go-to-market is.">
            <dl>
              {symptoms.map(([t, b]) => (
                <div key={t} data-reveal className="grid gap-2 border-t border-ink/20 py-6 xl:grid-cols-[5fr_6fr] xl:gap-8">
                  <dt className="text-2xl font-semibold leading-tight tracking-tight">{t}</dt>
                  <dd className="text-ink-soft">{b}</dd>
                </div>
              ))}
            </dl>
          </Chapter>

          <Chapter n={3} title="Your stack, wired into one record." intro="We implement and connect the modern GTM stack inside your own accounts. We're tool-agnostic and only recommend what fits your motion and budget.">
            <p className="text-[clamp(1.6rem,3vw,3rem)] font-semibold leading-[1.25] tracking-tight">
              {tools.map((t, i) => (
                <span key={t} className={i % 3 === 1 ? "text-aqua-700" : ""}>{t}{i < tools.length - 1 ? ", " : "."}</span>
              ))}
            </p>
          </Chapter>

          <Chapter n={4} title="How companies sell now." intro="The best B2B teams stopped running campaigns. They run a system that finds, prioritises and engages the right accounts every day.">
            <table className="w-full text-left">
              <thead>
                <tr className="text-sm text-ink-soft"><th className="pb-3 font-medium">The old playbook</th><th className="pb-3 font-medium">AI-native GTM</th></tr>
              </thead>
              <tbody>
                {shift.map(([a, b]) => (
                  <tr key={a} className="border-t border-ink/20 align-top">
                    <td className="w-[42%] py-5 pr-4 text-ink-soft">{a}</td>
                    <td className="py-5 text-lg font-semibold leading-snug tracking-tight sm:text-xl">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Chapter>

          <Chapter n={5} title="The Growth Architecture." intro="Five integrated pillars on one Intelligence Layer. Not a menu of services: we start where your revenue leaks and build outward.">
            <div>
              {architecture.map((sys, i) => (
                <details key={sys.slug} open={i === 0} className="group border-t border-ink/20 last:border-b">
                  <summary className="flex cursor-pointer list-none items-center gap-5 py-6 [&::-webkit-details-marker]:hidden">
                    <span className="h-9 w-3 shrink-0 transition-all duration-300 group-open:w-9" style={{ background: splash[sys.color].hex }} />
                    <h3 className="flex-1 text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none">{sys.name}</h3>
                    <span className="hidden text-ink-soft xl:inline">{sys.tagline}</span>
                    <span className="text-2xl transition group-open:rotate-45" aria-hidden="true">+</span>
                  </summary>
                  <div className="pb-8 sm:pl-14">
                    <p className="max-w-[58ch] text-ink-soft">{sys.summary}</p>
                    <ul className="mt-6 grid gap-x-8 gap-y-5 xl:grid-cols-2">
                      {sys.services.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/services/${s.slug}`} className="font-semibold underline decoration-aqua decoration-2 underline-offset-4 hover:text-aqua-700">{s.name}</Link>
                          <p className="mt-1 text-sm text-ink-soft">{s.short}</p>
                        </li>
                      ))}
                    </ul>
                    <Link href={`/growth-architecture/${sys.slug}`} className="mt-7 inline-flex items-center gap-2 font-semibold text-aqua-700">See {sys.name} <Arrow /></Link>
                  </div>
                </details>
              ))}
            </div>
          </Chapter>

          <Chapter n={6} title="Audit to ownership." intro="The handoff matters as much inside our own work as it does in your CRM. Yours ends with your team running the system.">
            <ol className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {process.map(([t, time, b]) => (
                <li key={t} className="border-t-4 border-lime pt-4">
                  <p className="text-sm font-medium text-ink-soft">{time}</p>
                  <h3 className="mt-2 text-2xl">{t}</h3>
                  <p className="mt-2 text-ink-soft">{b}</p>
                </li>
              ))}
            </ol>
            <h3 className="mt-20 text-3xl">Three ways to work with us</h3>
            <div className="mt-6">
              {models.map((m) => (
                <div key={m.name} className="grid gap-2 border-t border-ink/20 py-6 xl:grid-cols-[5fr_6fr] xl:gap-8">
                  <p className="text-xl font-semibold tracking-tight">{m.name} <span className="block text-sm font-medium tracking-normal text-aqua-700">{m.kicker}</span></p>
                  <p className="text-ink-soft">{m.body}</p>
                </div>
              ))}
            </div>
          </Chapter>

          <Chapter n={7} title="Measured in pipeline, not activity." intro="Every system ships with one shared scorecard. These are the numbers we're accountable for from week one, traced back to the signal and play that moved them.">
            <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2">
              {scorecard.map((m) => (
                <div key={m.name} data-reveal>
                  <svg viewBox="0 0 200 60" className="h-20 w-full" preserveAspectRatio="none" aria-hidden="true">
                    <path d={`${m.path} L200,60 L0,60 Z`} fill={splash[m.color].hex} />
                  </svg>
                  <h3 className="mt-4 text-xl">{m.name}</h3>
                  <p className="mt-1 text-ink-soft">{m.body}</p>
                </div>
              ))}
            </div>
            <ul className="mt-20 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {promises.map((p) => (
                <li key={p.n}><h3 className="text-xl">{p.title}</h3><p className="mt-1 text-ink-soft">{p.body}</p></li>
              ))}
            </ul>
          </Chapter>
        </div>
        <RecordRail />
      </div>

      <section id="record-end" className="ra-end bg-aqua text-ink">
        <div className="ra-pad mx-auto max-w-[1500px] py-28 sm:py-40">
          <h2 className="max-w-[13ch] text-[clamp(3.2rem,9vw,9.5rem)] leading-[.88]">Let&apos;s build your GTM system.</h2>
          <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-end">
            <div className="flex flex-wrap gap-3">
              <Link href={site.bookingHref} className="inline-flex items-center gap-2 rounded-lg bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-aqua-700">Book a GTM System Audit <Arrow /></Link>
              <Link href="/playbook" className="inline-flex items-center rounded-lg border border-ink/40 px-7 py-4 text-sm font-semibold transition hover:border-ink">Get the free playbook</Link>
            </div>
            <p className="max-w-[52ch]"><b>We&apos;re selecting our first founding partners.</b> A small number of B2B teams get the full system build at founding terms, in return for a public case study once the numbers are in.</p>
          </div>
        </div>
      </section>
      <section className="ra-end bg-mist py-24 text-ink sm:py-32">
        <div className="ra-pad mx-auto max-w-[1100px]">
          <h2 className="mb-10 text-[clamp(2.2rem,4vw,4rem)] leading-none">Asked before every audit.</h2>
          <Faq items={faqs} />
        </div>
      </section>
    </>
  );
}
