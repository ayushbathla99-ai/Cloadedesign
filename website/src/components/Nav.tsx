"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { architecture, navLinks, site } from "@/lib/site";
import { Logo } from "./Logo";

type Command = { label: string; hint: string; href: string; group: string };

const commands: Command[] = [
  { group: "Run", label: "Book a GTM System Audit", hint: "find the revenue leak", href: site.bookingHref },
  { group: "Run", label: "Get the AI-Led Growth Playbook", hint: "free", href: "/playbook" },
  ...architecture.flatMap((sys) => [
    { group: sys.name, label: sys.name, hint: sys.tagline, href: `/growth-architecture/${sys.slug}` },
    ...sys.services.map((svc) => ({ group: sys.name, label: svc.name, hint: "service", href: `/services/${svc.slug}` })),
  ]),
  ...navLinks.map((l) => ({ group: "Pages", label: l.label, hint: "", href: l.href })),
  { group: "Pages", label: "Tool Stack", hint: "", href: "/tool-stack" },
  { group: "Pages", label: "Compare", hint: "vs agencies, AI SDRs, in-house", href: "/compare" },
  { group: "Pages", label: "Home", hint: "", href: "/" },
];

/** OS-style top bar with a ⌘K command palette instead of a classic menu. */
export function Nav() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => `${c.label} ${c.hint} ${c.group}`.toLowerCase().includes(q));
  }, [query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setCursor(0);
  }, []);

  const go = useCallback(
    (c: Command) => {
      close();
      router.push(c.href);
    },
    [close, router],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape") {
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === "Enter" && results[cursor]) {
      go(results[cursor]);
    }
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <nav
          aria-label="Main"
          className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-3 rounded-2xl border border-white/10 bg-abyss/60 pl-4 pr-2 backdrop-blur-xl"
        >
          <Logo />

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="group flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-left text-sm text-white/50 transition hover:border-glow/40 hover:text-white/80 sm:max-w-md"
            aria-label="Open command menu"
          >
            <span className="font-mono text-glow">&gt;</span>
            <span className="truncate">
              <span className="hidden sm:inline">Search services, pages, or </span>book an audit…
            </span>
            <kbd className="ml-auto hidden rounded-md border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-white/50 sm:inline">
              ⌘K
            </kbd>
          </button>

          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-2 rounded-full px-3 font-mono text-[11px] text-white/55 xl:flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              Systems live
            </span>
            <Link
              href={site.bookingHref}
              className="hidden rounded-xl bg-aqua px-4 py-2.5 text-sm font-semibold text-abyss transition hover:bg-glow md:inline-flex"
            >
              Book an audit
            </Link>
          </div>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-start justify-center bg-abyss/70 px-4 pt-[12vh] backdrop-blur-sm" onClick={close}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command menu"
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-white/15 bg-abyss-2 shadow-2xl shadow-black/60"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 px-4">
              <span className="font-mono text-glow">&gt;</span>
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setCursor(0);
                }}
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                className="h-14 flex-1 bg-transparent text-white outline-none placeholder:text-white/35"
                aria-label="Search"
              />
              <kbd className="rounded-md border border-white/15 px-1.5 py-0.5 font-mono text-[10px] text-white/45">esc</kbd>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto p-2" role="listbox">
              {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-white/40">No match. Try “outbound”.</li>}
              {results.map((c, i) => {
                const header = i === 0 || results[i - 1].group !== c.group ? c.group : null;
                return (
                  <li key={`${c.group}-${c.label}`}>
                    {header && (
                      <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">{header}</p>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={i === cursor}
                      onMouseEnter={() => setCursor(i)}
                      onClick={() => go(c)}
                      className={`flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-left text-sm ${
                        i === cursor ? "bg-aqua/15 text-white" : "text-white/75"
                      }`}
                    >
                      <span className="font-medium">{c.label}</span>
                      <span className="truncate text-xs text-white/40">{c.hint}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex justify-between border-t border-white/10 px-4 py-2.5 font-mono text-[10px] text-white/35">
              <span>↑↓ navigate · ↵ open</span>
              <span>growthgennie.os</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
