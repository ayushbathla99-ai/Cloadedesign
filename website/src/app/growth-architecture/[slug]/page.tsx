import Mark from "@/components/Mark";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqSection, FormCta, H2, Label, Marquee, PageHero, ProcessSteps, Wrap } from "@/components/page/blocks";
import { ArtifactWindow } from "@/components/page/signature";
import { Gennie, pillarGennie } from "@/components/Gennie";
import { Arrow } from "@/components/ui";
import { signatures } from "@/lib/content/signature";
import { splash } from "@/lib/colors";
import { pillarContent } from "@/lib/content/pillars";
import { demandPillarMap } from "@/lib/content/atlas";
import { MindMap } from "@/components/page/atlas";
import { Node } from "@/components/layouts/Atlas";
import { defaultProcess, serviceContent } from "@/lib/content/services";
import { architecture, intelligenceLayer } from "@/lib/site";

export function generateStaticParams() {
  return architecture.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/growth-architecture/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const sys = architecture.find((s) => s.slug === slug);
  if (!sys) return {};
  return { title: `${sys.name}: ${sys.tagline}`, description: sys.summary };
}

export default async function PillarPage({ params }: PageProps<"/growth-architecture/[slug]">) {
  const { slug } = await params;
  const sys = architecture.find((s) => s.slug === slug);
  const extra = pillarContent[slug];
  if (!sys || !extra) notFound();
  const c = splash[sys.color];
  const others = architecture.filter((s) => s.slug !== sys.slug);
  // One representative question per service, so the pillar FAQ stays specific.
  const faqs = sys.services
    .map((svc) => serviceContent.find((x) => x.slug === svc.slug)?.faqs[0])
    .filter((q) => q !== undefined);

  return (
    <>
      <PageHero
        crumbs={[{ href: "/growth-architecture", label: "Growth Architecture" }, { label: sys.name }]}
        kicker={`Growth pillar · ${sys.tagline}`}
        title={[`${sys.name}: `, sys.tagline.toLowerCase() + "."]}
        lede={`${sys.summary} ${sys.subtitle ? sys.subtitle + "." : ""}`}
        color={sys.color}
        secondary={{ href: "#services", label: `${sys.services.length} services inside ↓` }}
        aside={
          <div className="relative mt-28 lg:mt-0">
          <div className="pointer-events-none absolute -top-24 right-24 z-10 sm:right-28">
            <Gennie pose="wave" tool={pillarGennie[sys.slug]?.tool} color={sys.color} size={120} float title={`Gennie with ${pillarGennie[sys.slug]?.label}, the ${sys.name} Gennie`} />
          </div>
          <ArtifactWindow
            color={sys.color}
            a={{
              title: `${sys.name} · what ships`,
              meta: "One deliverable from every service in this pillar",
              kind: "checklist",
              rows: sys.services.map((svc) => ({ a: svc.name, b: signatures[svc.slug]?.artifact.title.split(" · ")[0] ?? "", tone: "ok" as const })),
              foot: `AI inside: ${sys.aiInside}`,
            }}
          />
          </div>
        }
      >
        <div className="fade-in mt-14 grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">What it delivers</p>
            <p className="mt-2 text-xl font-semibold leading-snug">{sys.delivers.line}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">AI inside</p>
            <p className={`mt-2 font-semibold ${c.text}`}>{sys.aiInside}</p>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft">Tools we use</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {sys.tools.map((t) => (
                <span key={t} className={`rounded-full px-2.5 py-1 text-xs font-semibold ${c.bgSoft} ${c.text}`}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PageHero>
      <Marquee items={sys.services.map((s) => s.name)} color={sys.color} />

      {slug === "demand-generation" && (
        <section className="atlas-paper py-24 text-ink sm:py-28">
          <Wrap>
            <div data-reveal className="max-w-3xl">
              <Node>How the engines fit together</Node>
              <h2 className="mt-4 font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[1.02] tracking-[-0.02em]">
                Three engines. <em className="text-coral-ink">One shared foundation.</em>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                Inbound captures the demand that already exists, outbound creates conversations before buyers start searching, and ABM wins the accounts that matter most. They only compound when they share one ICP, one signal layer and one CRM. Pick a branch to see how.
              </p>
            </div>
            <div className="mt-12">
              <MindMap data={demandPillarMap} />
            </div>
          </Wrap>
        </section>
      )}

      {/* why this pillar */}
      <section className="bg-white py-24 text-ink sm:py-28">
        <Wrap className="grid gap-12 lg:grid-cols-12">
          <div data-reveal className="lg:col-span-5">
            <Label color={sys.color}>Why it matters</Label>
            <H2 title={extra.why} className="mt-5 !text-4xl sm:!text-5xl" />
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">{extra.intro}</p>
          </div>
          <div className="grid gap-3 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-soft">Signs you need it</p>
            {extra.signs.map((s, i) => (
              <div key={s.t} data-reveal data-reveal-delay={String(i * 70)} className="flex gap-5 rounded-2xl border border-line bg-mist p-6">
                <span className={`font-mono text-sm ${c.text}`}><Mark i={i} /></span>
                <div>
                  <p className="font-semibold">{s.t}</p>
                  <p className="mt-1 text-ink-soft">{s.d}</p>
                </div>
              </div>
            ))}
          </div>
        </Wrap>
      </section>

      {/* services */}
      <section id="services" className="bg-mist py-24 text-ink sm:py-32">
        <Wrap>
          <div data-reveal className="max-w-3xl">
            <Label color={sys.color}>Services inside {sys.name}</Label>
            <H2 title={["Pick the piece you need. ", "It plugs into the whole."]} className="mt-5" />
          </div>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            {sys.services.map((svc, i) => {
              const sc = serviceContent.find((x) => x.slug === svc.slug);
              return (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  data-reveal
                  data-reveal-delay={String((i % 2) * 80)}
                  className={`group flex flex-col rounded-3xl border border-line bg-white p-8 transition hover:-translate-y-1 ${c.ring}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-xl font-mono text-xs font-semibold text-ink ${c.bg}`}>
                      <Mark i={i} className="text-base" />
                    </span>
                    <span className={`text-sm font-semibold opacity-0 transition group-hover:opacity-100 ${c.text}`}>
                      Explore <Arrow />
                    </span>
                  </div>
                  <h3 className="mt-8 text-2xl font-semibold tracking-tight">{svc.name}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{svc.short}</p>
                  {sc && (
                    <ul className="mt-6 flex flex-wrap gap-1.5">
                      {sc.scope.items.slice(0, 4).map((it) => (
                        <li key={it.t} className="rounded-full border border-line bg-mist px-3 py-1 text-xs">
                          {it.t}
                        </li>
                      ))}
                    </ul>
                  )}
                </Link>
              );
            })}
          </div>
        </Wrap>
      </section>

      <ProcessSteps steps={defaultProcess} color={sys.color} />

      {/* intelligence layer + other pillars */}
      <section className="bg-white py-24 text-ink sm:py-28">
        <Wrap>
          <div data-reveal className="rounded-3xl bg-light-aqua p-8 sm:p-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-aqua-700">Runs on the {intelligenceLayer.name} ({intelligenceLayer.tagline})</p>
            <ol className="mt-6 grid gap-3 sm:grid-cols-5">
              {intelligenceLayer.steps.map((st, i) => (
                <li key={st.name} className="rounded-2xl bg-white p-4">
                  <span className="font-mono text-xs text-aqua-700"><Mark i={i} /></span>
                  <p className="mt-1 font-semibold">{st.name}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">{st.short}</p>
                </li>
              ))}
            </ol>
          </div>
          <div data-reveal className="mt-16 max-w-3xl">
            <Label>The other five pillars</Label>
            <H2 title={["One connected ", "Growth Architecture."]} className="mt-5 !text-4xl sm:!text-5xl" />
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => {
              const oc = splash[o.color];
              return (
                <Link key={o.slug} href={`/growth-architecture/${o.slug}`} className="group rounded-2xl border border-line bg-mist p-5 transition hover:bg-white">
                  <span className={`inline-block h-2.5 w-2.5 rounded-full ${oc.dot}`} />
                  <p className="mt-4 font-mono text-[11px] text-ink-soft">{o.tagline}</p>
                  <p className="font-semibold">{o.name}</p>
                  <p className={`mt-1 text-sm ${oc.text}`}>{o.tagline}</p>
                </Link>
              );
            })}
          </div>
        </Wrap>
      </section>

      <FaqSection items={faqs} title={["Questions about ", sys.name + "."]} />
      <FormCta
        kicker={`${sys.name} · Diagnostic`}
        title={["Start with ", "the diagnosis."]}
        body={`Tell us your revenue goal. We'll show you where ${sys.name.toLowerCase()} fits and what to build first.`}
        covers={["Your revenue goal and current constraint", `Which ${sys.name} services you actually need`, "What to build first for the fastest payback"]}
        question="Which service are you most interested in?"
        options={[...sys.services.map((s) => s.name), "Not sure, help me diagnose it"]}
        color={sys.color}
      />
    </>
  );
}
