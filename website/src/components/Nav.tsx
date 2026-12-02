"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site, solutions } from "@/lib/site";
import { Logo } from "./Logo";
import { Arrow } from "./ui";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen ? "border-b border-white/10 bg-abyss/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Main">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          <div className="relative" onMouseEnter={() => setMegaOpen(true)} onMouseLeave={() => setMegaOpen(false)}>
            <button
              type="button"
              className="flex items-center gap-1 rounded-full px-4 py-2 text-sm text-white/80 transition hover:text-white"
              aria-expanded={megaOpen}
              aria-haspopup="true"
              onClick={() => setMegaOpen((o) => !o)}
            >
              Solutions
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true" className={`transition ${megaOpen ? "rotate-180" : ""}`}>
                <path d="M2 4l3 3 3-3" stroke="currentColor" strokeWidth="1.5" fill="none" />
              </svg>
            </button>
            {megaOpen && (
              <div className="absolute left-1/2 top-full w-[680px] -translate-x-1/2 pt-3">
                <div className="grid grid-cols-[1fr_220px] overflow-hidden rounded-2xl border border-white/10 bg-abyss-2 shadow-2xl shadow-black/50">
                  <ul className="grid gap-1 p-3">
                    {solutions.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/solutions/${s.slug}`}
                          className="block rounded-xl px-4 py-3 transition hover:bg-white/5"
                          onClick={() => setMegaOpen(false)}
                        >
                          <span className="block text-sm font-semibold text-white">{s.name}</span>
                          <span className="block text-xs leading-relaxed text-white/55">{s.short}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="grid-bg flex flex-col justify-between border-l border-white/10 bg-deep/40 p-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-glow">Powered by</p>
                      <p className="mt-2 text-lg font-semibold leading-snug text-white">
                        The 16-agent <span className="accent text-glow">GTM Engine</span>
                      </p>
                    </div>
                    <Link
                      href="/ai-gtm-engine"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-glow"
                      onClick={() => setMegaOpen(false)}
                    >
                      See the engine <Arrow />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-4 py-2 text-sm text-white/80 transition hover:text-white">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={site.bookingHref}
            className="hidden rounded-full bg-aqua px-5 py-2.5 text-sm font-semibold text-abyss transition hover:bg-glow sm:inline-flex"
          >
            Book a GTM Diagnostic
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              {mobileOpen ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.6" />
              ) : (
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.6" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-white/10 bg-abyss px-5 pb-8 pt-4 lg:hidden">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-glow">Solutions</p>
          <ul className="mb-6 grid gap-1">
            {solutions.map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="block py-2 text-white/85" onClick={() => setMobileOpen(false)}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="grid gap-1 border-t border-white/10 pt-4">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="block py-2 text-white/85" onClick={() => setMobileOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href={site.bookingHref}
            className="mt-6 flex justify-center rounded-full bg-aqua px-5 py-3 text-sm font-semibold text-abyss"
            onClick={() => setMobileOpen(false)}
          >
            Book a GTM Diagnostic
          </Link>
        </div>
      )}
    </header>
  );
}
