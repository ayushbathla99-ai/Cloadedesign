"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { splash } from "@/lib/colors";
import { architecture, intelligenceLayer, navLinks, site } from "@/lib/site";
import { Logo } from "./Logo";
import { Arrow } from "./ui";

/**
 * Main navigation, following the Figma header: logo, Growth Architecture mega menu,
 * How We Work / About / Results, "Book a call" and the primary CTA.
 * The mega menu mirrors the Figma cards: architecture rail → pillar detail with service
 * cards → "What it delivers" spotlight, with the Intelligence Layer strip and a diagnostic footer.
 */
export function Nav() {
  const [mega, setMega] = useState(false);
  const [active, setActive] = useState(0);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openMega = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMega(true);
  }, []);
  const closeMegaSoon = useCallback(() => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMega(false), 160);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMega(false);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const sys = architecture[active];
  const c = splash[sys.color];
  const [archLink, ...otherLinks] = navLinks;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav
        aria-label="Main"
        className="relative mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 rounded-2xl border border-white/10 bg-abyss/70 pl-5 pr-2 backdrop-blur-xl"
      >
        <Logo />

        <ul className="hidden items-center gap-8 text-sm text-white/75 lg:flex">
          <li onMouseEnter={openMega} onMouseLeave={closeMegaSoon}>
            <button
              type="button"
              aria-expanded={mega}
              aria-controls="mega-menu"
              onClick={() => setMega((m) => !m)}
              onFocus={openMega}
              className={`flex items-center gap-1.5 py-5 transition hover:text-white ${mega ? "text-white" : ""}`}
            >
              {archLink.label}
              <span className={`h-1 w-1 rounded-full bg-glow transition-transform duration-300 ${mega ? "scale-150" : ""}`} />
            </button>
          </li>
          {otherLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="transition hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link href={site.bookingHref} className="hidden px-3 text-sm font-semibold text-glow transition hover:text-white md:inline">
            Book a call
          </Link>
          <Link
            href={site.bookingHref}
            className="hidden items-center gap-2 rounded-xl bg-aqua px-5 py-3 text-sm font-semibold text-abyss transition hover:bg-glow sm:inline-flex"
          >
            Build your inbound engine <Arrow />
          </Link>
          <button
            type="button"
            onClick={() => setMobile((m) => !m)}
            aria-expanded={mobile}
            aria-label="Menu"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white lg:hidden"
          >
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition ${mobile ? "top-1.5 rotate-45" : ""}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-current transition ${mobile ? "bottom-1 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>

        {/* ── Mega menu (desktop) ── */}
        <div
          id="mega-menu"
          onMouseEnter={openMega}
          onMouseLeave={closeMegaSoon}
          className={`absolute left-1/2 top-[calc(100%+10px)] hidden w-[min(1120px,calc(100vw-40px))] -translate-x-1/2 overflow-hidden rounded-3xl border border-white/10 bg-abyss-2 text-white shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] backdrop-blur-2xl transition duration-300 lg:block ${
            mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
          }`}
        >
          <div className="grid grid-cols-[250px_1fr_250px]">
            {/* rail */}
            <div className="border-r border-white/10 p-4">
              <p className="px-3 pb-2 pt-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/40">The Architecture</p>
              <ul>
                {architecture.map((s, i) => {
                  const sc = splash[s.color];
                  const on = i === active;
                  return (
                    <li key={s.slug}>
                      <Link
                        href={`/growth-architecture/${s.slug}`}
                        onMouseEnter={() => setActive(i)}
                        onFocus={() => setActive(i)}
                        className={`relative flex items-center gap-3 rounded-xl px-3 py-3 transition ${on ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"}`}
                      >
                        <span
                          className={`absolute left-0 top-1/2 h-8 w-[3px] -translate-y-1/2 rounded-full transition-opacity ${on ? "opacity-100" : "opacity-0"}`}
                          style={{ background: sc.hex }}
                        />
                        <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: sc.hex, boxShadow: on ? `0 0 14px ${sc.hex}` : "none" }} />
                        <span>
                          <span className={`block text-sm font-semibold ${on ? "text-white" : "text-white/75"}`}>{s.name}</span>
                          <span className="block text-xs text-white/45">{s.tagline}</span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* detail */}
            <div key={sys.slug} className="mega-fade p-7">
              <span className="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-abyss" style={{ background: c.hex }}>
                {sys.tagline}
              </span>
              <p className="font-display mt-3 text-3xl leading-tight">{sys.name}</p>
              <p className="mt-2 max-w-md text-sm text-white/60">{sys.summary}</p>
              <ul className="mt-5 grid grid-cols-2 gap-2.5">
                {sys.services.map((svc) => (
                  <li key={svc.slug}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="group block h-full rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:-translate-y-0.5 hover:bg-white/[0.06]"
                    >
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold">{svc.name}</span>
                        <span className="opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100" style={{ color: c.hex }}>
                          →
                        </span>
                      </span>
                      <span className="mt-1.5 block text-xs leading-relaxed text-white/50">{svc.short}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* spotlight */}
            <div key={`${sys.slug}-spot`} className="mega-fade relative overflow-hidden border-l border-white/10 p-7">
              <span className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-30 blur-3xl" style={{ background: c.hex }} />
              <p className="relative font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/40">What it delivers</p>
              <p className="font-display relative mt-3 text-2xl leading-snug">{sys.delivers.line}</p>
              <div className="relative mt-8 border-t border-white/10 pt-5">
                <p className="font-display text-5xl leading-none" style={{ color: c.hex }}>
                  {sys.delivers.stat}
                </p>
                <p className="mt-2 text-sm text-white/55">{sys.delivers.statLabel}</p>
              </div>
            </div>
          </div>

          {/* foundation */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-white/[0.02] px-7 py-4">
            <p className="flex items-center gap-2.5 text-sm">
              <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-glow" />
              <span className="font-semibold">{intelligenceLayer.name}</span>
              <span className="text-white/45">· the AI + data foundation running underneath every system</span>
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {intelligenceLayer.steps.map((s) => (
                <li key={s.name} className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/65">
                  {s.name}
                </li>
              ))}
            </ul>
          </div>

          {/* footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-7 py-4">
            <p className="text-sm text-white/60">
              Not sure where your growth is stuck? Start with a free Revenue Diagnostic: a blueprint in 48 hours.
            </p>
            <Link href={site.bookingHref} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-abyss transition hover:bg-glow">
              Start here <Arrow />
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Mobile menu ── */}
      {mobile && (
        <div className="mx-auto mt-2 max-h-[80vh] max-w-[1240px] overflow-y-auto rounded-2xl border border-white/10 bg-abyss-2 p-4 text-white backdrop-blur-xl lg:hidden">
          <p className="px-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/40">The Architecture</p>
          <ul className="mt-2">
            {architecture.map((s) => (
              <li key={s.slug}>
                <Link href={`/growth-architecture/${s.slug}`} onClick={() => setMobile(false)} className="flex items-center gap-3 rounded-xl px-2 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: splash[s.color].hex }} />
                  <span className="font-semibold">{s.name}</span>
                  <span className="ml-auto text-xs text-white/45">{s.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-3 grid gap-1 border-t border-white/10 pt-3">
            {otherLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setMobile(false)} className="block rounded-xl px-2 py-2.5 text-white/80">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={site.bookingHref}
            onClick={() => setMobile(false)}
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-aqua px-5 py-3 text-sm font-semibold text-abyss"
          >
            Build your inbound engine <Arrow />
          </Link>
        </div>
      )}
    </header>
  );
}
