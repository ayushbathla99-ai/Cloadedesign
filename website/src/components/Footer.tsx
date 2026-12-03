import Link from "next/link";
import { architecture } from "@/lib/site";
import { Logo } from "./Logo";
import { Container } from "./ui";

const columns = [
  {
    title: "Growth Architecture",
    links: architecture.map((sys) => ({ href: `/growth-architecture/${sys.slug}`, label: sys.name })),
  },
  {
    title: "Popular services",
    links: ["founder-led-growth", "revenue-diagnostic", "hubspot-solutions", "outbound-revenue-architecture", "abm-whale-hunter", "ai-agent-development"].map(
      (slug) => {
        const svc = architecture.flatMap((sys) => sys.services).find((x) => x.slug === slug)!;
        return { href: `/services/${svc.slug}`, label: svc.name };
      },
    ),
  },
  {
    title: "Company",
    links: [
      { href: "/how-we-work", label: "How We Work" },
      { href: "/about", label: "About" },
      { href: "/playbook", label: "AI-Led Growth Playbook" },
      { href: "/contact", label: "Book a GTM System Audit" },
    ],
  },
];

async function currentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await currentYear();
  return (
    <footer className="relative overflow-hidden bg-abyss text-white">
      <div className="grid-bg mask-fade pointer-events-none absolute inset-0 opacity-60" />
      <Container className="relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              We design and implement AI-native go-to-market systems for B2B teams. Your team runs them. You own everything we build.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-glow">{col.title}</p>
              <ul className="mt-4 grid gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/70 transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row sm:justify-between">
          <p>© {year} GrowthGennie. All rights reserved.</p>
          <p>Built with the same systems we implement.</p>
        </div>
      </Container>
    </footer>
  );
}
