import Link from "next/link";
import { Gennie, pillarGennie } from "@/components/Gennie";
import type { ReactNode } from "react";
import { Arrow } from "@/components/ui";
import { Connects, FaqSection, FormCta } from "@/components/page/blocks";
import type { Artifact, Difference } from "@/lib/content/signature";
import type { Story } from "@/lib/content/story";
import type { Argument } from "@/lib/content/arguments";
import type { QA, ServiceContent } from "@/lib/content/types";
import type { GrowthSystem } from "@/lib/site";

/** Everything a family layout needs to render one service page. */
export type LayoutProps = {
  name: string;
  slug: string;
  system: GrowthSystem;
  story: Story;
  sig?: { artifact: Artifact; difference: Difference };
  pre?: ReactNode;
  post?: ReactNode;
  faqs: QA[];
  connects: string[];
  cta: ServiceContent["cta"];
  argument?: Argument;
};

export function crumbsFor(p: LayoutProps) {
  return [
    { href: "/growth-architecture", label: "Growth Architecture" },
    { href: `/growth-architecture/${p.system.slug}`, label: p.system.name },
    { label: p.name },
  ];
}

/** Breadcrumb in the colours of the surface it sits on. */
export function Trail({ p, dark = false }: { p: LayoutProps; dark?: boolean }) {
  const items = crumbsFor(p);
  const g = pillarGennie[p.system.slug];
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
    <nav aria-label="Breadcrumb" className={`text-sm ${dark ? "text-white/55" : "text-ink-soft"}`}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-2">
            {i > 0 && <span className={dark ? "text-white/25" : "text-ink/30"}>/</span>}
            {it.href ? (
              <Link href={it.href} className={`transition ${dark ? "hover:text-white" : "hover:text-ink"}`}>
                {it.label}
              </Link>
            ) : (
              <span className={dark ? "text-white" : "text-ink"}>{it.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
    {g && (
      <Link
        href={`/growth-architecture/${p.system.slug}`}
        className={`group inline-flex items-center gap-2 rounded-full border py-1 pl-1 pr-4 text-xs font-semibold transition ${
          dark ? "border-white/15 bg-white/5 text-white/80 hover:border-white/40" : "border-ink/10 bg-white/80 text-ink hover:border-ink/30"
        }`}
      >
        <span className="flex h-11 w-11 items-center justify-center overflow-visible rounded-full bg-white/90">
          <Gennie pose="wave" tool={g.tool} color={p.system.color} size={34} className="transition group-hover:-translate-y-0.5" />
        </span>
        <span>
          <span className="block text-[10px] uppercase tracking-[0.14em] opacity-60">Part of {p.system.name}</span>
          Gennie brings {g.label}
        </span>
      </Link>
    )}
    </div>
  );
}

export function BookButton({ dark = false, label = "Book a diagnostic", className = "" }: { dark?: boolean; label?: string; className?: string }) {
  return (
    <a
      href="#book"
      className={`inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold transition ${
        dark ? "bg-white text-ink hover:bg-aqua" : "bg-ink text-white hover:bg-aqua-700"
      } ${className}`}
    >
      {label} <Arrow />
    </a>
  );
}

/** Closing sequence shared by every family: related services, FAQ, booking form. */
export function Tail({ p }: { p: LayoutProps }) {
  return (
    <>
      <Connects slugs={p.connects} />
      <FaqSection items={p.faqs} intro={`Short answers for teams deciding whether ${p.name} is the right next step.`} />
      <FormCta
        kicker={`${p.system.name} · ${p.name}`}
        title={p.cta.title}
        body={p.cta.body}
        covers={p.cta.covers}
        question={p.cta.question}
        options={p.cta.options}
        color={p.system.color}
      />
    </>
  );
}

export const roman = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
