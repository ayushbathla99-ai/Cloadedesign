import Mark from "@/components/Mark";
import Link from "next/link";
import type { ReactNode } from "react";
import { Faq } from "@/components/Faq";
import { Arrow } from "@/components/ui";
import { splash } from "@/lib/colors";
import type { Item, Problem, QA } from "@/lib/content/types";
import type { SplashColor } from "@/lib/site";
import { allServices, site } from "@/lib/site";
import { LeadForm } from "./LeadForm";

// Shared building blocks for every subpage. Order on a service page follows the
// research-backed flow: relevance → problem → method → proof → commitment.

export function Wrap({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1400px] px-5 sm:px-10 ${className}`}>{children}</div>;
}

export function Label({ children, color = "aqua" }: { children: ReactNode; color?: SplashColor }) {
  return (
    <p className={`inline-flex items-center gap-3 font-display text-lg italic leading-snug ${splash[color].text}`}>
      <span className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

export function H2({ title, className = "" }: { title: [string, string, string?]; className?: string }) {
  return (
    <h2 className={`text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-5xl lg:text-6xl ${className}`}>
      {title[0]}
      <span className="accent text-gradient pr-2">{title[1]}</span>
      {title[2]}
    </h2>
  );
}

export function Crumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8 text-sm text-ink-soft">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {i > 0 && <span className="text-ink/30">/</span>}
            {it.href ? (
              <Link href={it.href} className="transition hover:text-aqua-700">
                {it.label}
              </Link>
            ) : (
              <span className="text-ink">{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  crumbs,
  kicker,
  title,
  lede,
  color = "aqua",
  primary = { href: site.bookingHref, label: "Book a GTM System Audit" },
  secondary,
  chips,
  children,
  aside,
}: {
  crumbs?: { href?: string; label: string }[];
  kicker: string;
  title: [string, string, string?];
  lede: string;
  color?: SplashColor;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  chips?: Item[];
  children?: ReactNode;
  aside?: ReactNode;
}) {
  const titleEl = (
    <h1
      className={`rise mt-6 font-semibold leading-[0.95] tracking-[-0.045em] ${
        aside ? "text-[clamp(2.6rem,5vw,5rem)]" : "max-w-6xl text-[clamp(2.8rem,6.6vw,6.4rem)]"
      }`}
    >
      {title[0]}
      <span className="accent text-gradient pr-3">{title[1]}</span>
      {title[2]}
    </h1>
  );
  const ctas = (
    <div className="flex flex-wrap gap-3">
      <Link href={primary.href} className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-semibold text-white transition hover:bg-aqua-700">
        {primary.label} <Arrow />
      </Link>
      {secondary && (
        <a
          href={secondary.href}
          className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-white/60 px-7 py-4 text-sm font-semibold backdrop-blur transition hover:border-aqua-700 hover:text-aqua-700"
        >
          {secondary.label}
        </a>
      )}
    </div>
  );
  const chipRow = chips && (
    <dl className="fade-in mt-16 grid gap-8 border-t border-ink/15 pt-8 sm:grid-cols-3 sm:gap-0">
      {chips.map((c, i) => (
        <div key={c.t} className={`sm:px-8 ${i === 0 ? "sm:pl-0" : "sm:border-l sm:border-ink/15"}`}>
          <dt className="font-display text-xl italic">{c.t}</dt>
          <dd className="mt-1.5 text-sm leading-relaxed text-ink-soft">{c.d}</dd>
        </div>
      ))}
    </dl>
  );
  if (aside)
    return (
      <section className="relative overflow-hidden bg-mist pb-16 pt-32 text-ink sm:pb-20 sm:pt-40">
        <div className="aurora" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="grid-bg-light mask-fade pointer-events-none absolute inset-0 opacity-70" />
        <Wrap className="relative">
          {crumbs && <Crumbs items={crumbs} />}
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Label color={color}>{kicker}</Label>
              {titleEl}
              <p className="fade-in mt-8 max-w-2xl text-lg leading-relaxed text-ink-soft">{lede}</p>
              <div className="fade-in mt-9">{ctas}</div>
            </div>
            <div className="fade-in lg:col-span-5">{aside}</div>
          </div>
          {chipRow}
          {children}
        </Wrap>
      </section>
    );
  return (
    <section className="relative overflow-hidden bg-mist pb-16 pt-32 text-ink sm:pb-24 sm:pt-40">
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="grid-bg-light mask-fade pointer-events-none absolute inset-0 opacity-70" />
      <Wrap className="relative">
        {crumbs && <Crumbs items={crumbs} />}
        <Label color={color}>{kicker}</Label>
        {titleEl}
        <div className="fade-in mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <p className="max-w-2xl text-lg leading-relaxed text-ink-soft lg:col-span-7">{lede}</p>
          <div className="lg:col-span-5 lg:flex lg:justify-end">{ctas}</div>
        </div>
        {chipRow}
        {children}
      </Wrap>
    </section>
  );
}

export function Marquee({ items, color = "aqua" }: { items: string[]; color?: SplashColor }) {
  const row = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-ink py-4 text-white" aria-hidden="true">
      <div className="flex w-max animate-marquee gap-10 pr-10">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-lg">
            <span className={i % 2 ? splash[color].textOnDark : ""}>{t}</span>
            <span className="text-white/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProblemList({
  label = "Why it stalls",
  title,
  intro,
  items,
  color = "aqua",
}: {
  label?: string;
  title: [string, string];
  intro: string;
  items: Problem[];
  color?: SplashColor;
}) {
  return (
    <section className="bg-mist py-24 text-ink sm:py-32">
      <Wrap className="grid gap-14 lg:grid-cols-12">
        <div data-reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Label color={color}>{label}</Label>
          <H2 title={title} className="mt-5 !text-4xl sm:!text-5xl" />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">{intro}</p>
        </div>
        <ol className="lg:col-span-7">
          {items.map((p, i) => (
            <li key={p.t} data-reveal data-reveal-delay={String(i * 60)} className="grid grid-cols-[4.5rem_1fr] gap-5 border-t border-ink/15 py-9 sm:grid-cols-[6rem_1fr]">
              <span className={`num-outline text-6xl leading-none sm:text-7xl ${splash[color].text}`}><Mark i={i} /></span>
              <div>
                <p className={`text-sm font-semibold ${splash[color].text}`}>{p.tag}</p>
                <h3 className="mt-1 text-2xl leading-tight sm:text-3xl">{p.t}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-ink-soft">{p.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

export function ScopeGrid({
  label = "What we do",
  title,
  intro,
  items,
  color = "aqua",
}: {
  label?: string;
  title: [string, string];
  intro: string;
  items: Item[];
  color?: SplashColor;
}) {
  return (
    <section className="bg-mist py-24 text-ink sm:py-32">
      <Wrap>
        <div className="grid gap-12 lg:grid-cols-12">
          <div data-reveal className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <Label color={color}>{label}</Label>
            <H2 title={title} className="mt-5 !text-4xl sm:!text-5xl" />
            <p className="mt-6 leading-relaxed text-ink-soft">{intro}</p>
          </div>
          <ol className="lg:col-span-8">
            {items.map((it, i) => (
              <li
                key={it.t}
                data-reveal
                data-reveal-delay={String((i % 3) * 60)}
                className="group grid gap-3 border-t border-ink/15 py-8 transition sm:grid-cols-[3.5rem_1fr_1.3fr] sm:gap-8 last:border-b"
              >
                <span className={`font-display text-2xl italic ${splash[color].text}`}><Mark i={i} /></span>
                <h3 className="text-2xl leading-tight transition group-hover:translate-x-1">{it.t}</h3>
                <p className="leading-relaxed text-ink-soft">{it.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </Wrap>
    </section>
  );
}

export function ProcessSteps({
  label = "How we engage",
  title = ["From diagnosis to a ", "working system."],
  intro = "We don't hand over a deck. We map, build, enable and tune the infrastructure behind the motion.",
  steps,
  color = "aqua",
}: {
  label?: string;
  title?: [string, string];
  intro?: string;
  steps: Item[];
  color?: SplashColor;
}) {
  return (
    <section className="relative overflow-hidden bg-abyss py-24 text-white sm:py-32">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
      <Wrap className="relative">
        <div data-reveal className="max-w-3xl">
          <p className={`flex items-center gap-3 font-display text-lg italic ${splash[color].textOnDark}`}>
            <span className="h-px w-8 bg-current" />
            {label}
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-[0.98] tracking-[-0.04em] sm:text-5xl">
            {title[0]}
            <span className="accent text-gradient-dark pr-2">{title[1]}</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-white/65">{intro}</p>
        </div>
        <ol className={`mt-16 grid gap-4 sm:grid-cols-2 ${steps.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
          {steps.map((s, i) => (
            <li key={s.t} data-reveal data-reveal-delay={String(i * 80)} className="relative border-t border-white/15 pt-6 lg:pr-6">
              <div className="flex items-center gap-3">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-semibold text-ink ${splash[color].bg}`}>
                  <Mark i={i} />
                </span>
                {i < steps.length - 1 && <span className="hidden h-px flex-1 bg-gradient-to-r from-white/30 to-transparent lg:block" />}
              </div>
              <h3 className="mt-6 text-xl font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{s.d}</p>
            </li>
          ))}
        </ol>
      </Wrap>
    </section>
  );
}

export function Outcomes({ items, color = "aqua", title = ["What changes ", "for your team."] }: { items: Item[]; color?: SplashColor; title?: [string, string] }) {
  return (
    <section className="bg-white py-24 text-ink sm:py-28">
      <Wrap>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Label color={color}>The outcome</Label>
            <H2 title={title} className="mt-5" />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink-soft">
            We report on pipeline and revenue, not activity. Client results will be published here once engagements complete.
          </p>
        </div>
        <div className="mt-16 grid gap-10 md:grid-cols-3 md:gap-0">
          {items.map((o, i) => (
            <div key={o.t} data-reveal data-reveal-delay={String(i * 80)} className={`md:px-10 ${i === 0 ? "md:pl-0" : "md:border-l md:border-ink/15"}`}>
              <div className={`h-1.5 w-16 rounded-full ${splash[color].bg}`} />
              <h3 className="mt-8 text-[2.1rem] leading-[1.05] tracking-tight">{o.t}</h3>
              <p className="mt-4 leading-relaxed text-ink-soft">{o.d}</p>
            </div>
          ))}
        </div>
      </Wrap>
    </section>
  );
}

export function FitSplit({ fitFor, notFor, color = "aqua" }: { fitFor: string[]; notFor: string[]; color?: SplashColor }) {
  return (
    <section className="bg-mist py-24 text-ink sm:py-28">
      <Wrap>
        <div data-reveal className="max-w-3xl">
          <Label color={color}>Who it&apos;s for</Label>
          <H2 title={["Built for teams ready for ", "a system."]} className="mt-5" />
        </div>
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div data-reveal className={`border-t-4 pt-8 ${splash[color].border}`}>
            <p className="font-display text-2xl italic">This is for you if…</p>
            <ul className="mt-6 grid gap-4">
              {fitFor.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed text-ink-soft">
                  <span className={`mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-ink ${splash[color].bg}`}>✓</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <div data-reveal data-reveal-delay="100" className="border-t-4 border-dashed border-ink/20 pt-8">
            <p className="font-display text-2xl italic text-ink-soft">It&apos;s not for you if…</p>
            <ul className="mt-6 grid gap-4">
              {notFor.map((f) => (
                <li key={f} className="flex gap-3 leading-relaxed text-ink-soft">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink/10 text-[11px] font-bold">✕</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Wrap>
    </section>
  );
}

export function Connects({ slugs, title = ["Part of ", "one system."] }: { slugs: string[]; title?: [string, string] }) {
  const items = slugs.map((s) => allServices.find((x) => x.slug === s)).filter((x) => x !== undefined);
  return (
    <section className="bg-white py-24 text-ink sm:py-28">
      <Wrap>
        <div data-reveal className="max-w-3xl">
          <Label>Where it connects</Label>
          <H2 title={title} className="mt-5" />
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">Every service plugs into the same Growth Architecture, so the work compounds instead of sitting in a silo.</p>
        </div>
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {items.map((svc, i) => {
            const c = splash[svc.system.color];
            return (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                data-reveal
                data-reveal-delay={String(i * 80)}
                className={`group flex flex-col rounded-3xl border border-line bg-mist p-7 transition hover:-translate-y-1 hover:bg-white ${c.ring}`}
              >
                <span className={`inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${c.bgSoft} ${c.text}`}>
                  <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
                  {svc.system.name}
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{svc.name}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-ink-soft">{svc.short}</p>
                <span className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${c.text}`}>
                  Explore <Arrow />
                </span>
              </Link>
            );
          })}
        </div>
      </Wrap>
    </section>
  );
}

export function FaqSection({ items, title = ["Questions ", "before you book."], intro }: { items: QA[]; title?: [string, string]; intro?: string }) {
  return (
    <section className="bg-mist py-24 text-ink sm:py-32">
      <Wrap className="grid gap-12 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-4">
          <Label>FAQ</Label>
          <H2 title={title} className="mt-5 !text-4xl sm:!text-5xl" />
          {intro && <p className="mt-6 leading-relaxed text-ink-soft">{intro}</p>}
        </div>
        <div data-reveal data-reveal-delay="120" className="lg:col-span-8">
          <Faq items={items} />
        </div>
      </Wrap>
    </section>
  );
}

export function NudgeStrip({ title, body, href = site.bookingHref, cta = "Talk to a growth expert" }: { title: string; body: string; href?: string; cta?: string }) {
  return (
    <div className="bg-mist pb-4">
      <Wrap>
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-ink px-8 py-7 text-white">
          <div>
            <p className="text-xl font-semibold">{title}</p>
            <p className="mt-1 text-white/65">{body}</p>
          </div>
          <Link href={href} className="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-sm font-semibold text-ink transition hover:bg-white">
            {cta} <Arrow />
          </Link>
        </div>
      </Wrap>
    </div>
  );
}

export function FormCta({
  kicker,
  title,
  body,
  covers,
  question,
  options,
  submit = "Book your diagnostic",
  color = "aqua",
  askMessage = true,
}: {
  kicker: string;
  title: [string, string];
  body: string;
  covers: string[];
  question: string;
  options: string[];
  submit?: string;
  color?: SplashColor;
  askMessage?: boolean;
}) {
  return (
    <section id="book" className="relative overflow-hidden bg-light-aqua py-24 text-ink sm:py-32">
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <Wrap className="relative grid gap-12 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-6">
          <Label color={color}>{kicker}</Label>
          <h2 className="mt-5 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] sm:text-6xl">
            {title[0]}
            <span className="accent text-gradient pr-2">{title[1]}</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">{body}</p>
          <p className="mt-10 font-display text-xl italic text-ink-soft">On the call we&apos;ll cover</p>
          <ul className="mt-4 grid gap-3">
            {covers.map((c) => (
              <li key={c} className="flex gap-3 text-ink">
                <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${splash[color].bg}`} />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal data-reveal-delay="120" className="lg:col-span-6">
          <LeadForm question={question} options={options} submit={submit} askMessage={askMessage} />
        </div>
      </Wrap>
    </section>
  );
}
