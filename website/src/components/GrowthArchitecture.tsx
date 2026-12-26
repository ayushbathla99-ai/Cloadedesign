"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { splash } from "@/lib/colors";
import { architecture, intelligenceLayer } from "@/lib/site";
import { Gennie, pillarGennie } from "./Gennie";
import { Arrow } from "./ui";

/**
 * The Growth Architecture: five pillars, each opening to show its services,
 * its result, with the Intelligence Layer underneath all six.
 * Scrolling opens the pillars one by one; hovering (desktop) or tapping (touch) a pillar
 * takes over while the pointer is on the list. One pillar is always open.
 */
const SCROLL_STEP = 300; // px of scroll per pillar

export function GrowthArchitecture() {
  const [open, setOpen] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const hovering = useRef(false);

  // Scroll-driven opening. Measured from the list's own top, which doesn't move when
  // rows expand or collapse, so there is no layout feedback loop.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = listRef.current;
      if (!el || hovering.current) return;
      const top = el.getBoundingClientRect().top;
      const progress = (window.innerHeight * 0.55 - top) / SCROLL_STEP;
      const i = Math.max(0, Math.min(architecture.length - 1, Math.floor(progress)));
      setOpen(i);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Jumping to a #section further down opens a different pillar on the way, which changes this
  // list's height and shifts the target. Re-align once, unless the visitor scrolls first.
  useEffect(() => {
    let timer = 0;
    const cancel = () => window.clearTimeout(timer);
    const settle = () => {
      cancel();
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target) return;
      let last = -1;
      const check = () => {
        const y = window.scrollY;
        if (y !== last) {
          last = y;
          timer = window.setTimeout(check, 600); // longer than the pillar's open transition
        } else {
          target.scrollIntoView();
        }
      };
      check();
    };
    settle();
    window.addEventListener("hashchange", settle);
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", cancel);
    return () => {
      cancel();
      window.removeEventListener("hashchange", settle);
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
    };
  }, []);

  return (
    <div className="mt-16">
      <ul
        ref={listRef}
        className="border-b border-ink/20"
        onMouseEnter={() => (hovering.current = true)}
        onMouseLeave={() => (hovering.current = false)}
      >
        {architecture.map((sys, i) => {
          const c = splash[sys.color];
          const isOpen = open === i;
          const g = pillarGennie[sys.slug];
          return (
            <li key={sys.slug} data-reveal data-reveal-delay={i * 60} onMouseEnter={() => setOpen(i)} className="relative border-t border-ink/20">
              <span
                aria-hidden="true"
                className={`absolute inset-0 origin-left transition-transform duration-700 ease-out ${c.bg} ${isOpen ? "scale-x-100" : "scale-x-0"}`}
                style={{ opacity: 0.35 }}
              />

              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-expanded={isOpen}
                aria-controls={`sys-${sys.slug}`}
                className="relative grid w-full items-center gap-2 px-2 py-7 text-left sm:grid-cols-12 sm:gap-4 sm:px-4"
              >
                <span className="font-display text-2xl text-ink-soft sm:col-span-1">{sys.n}</span>
                <span className="sm:col-span-9">
                  <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">
                    {sys.tagline}
                    {sys.subtitle && <span className={`ml-2 normal-case tracking-normal ${c.textDark}`}>· {sys.subtitle}</span>}
                  </span>
                  <span
                    className={`font-display mt-1 block text-[clamp(2.2rem,4.6vw,4.4rem)] leading-none tracking-[-0.02em] transition-transform duration-500 ${
                      isOpen ? "translate-x-2" : ""
                    }`}
                  >
                    {sys.name}
                  </span>
                </span>
                <span className="hidden items-center gap-3 justify-self-end sm:col-span-2 sm:flex">
                  <span className={`transition duration-500 ${isOpen ? "-translate-y-1 scale-110" : "opacity-80 grayscale-[35%]"}`}>
                    <Gennie pose={isOpen ? "cheer" : "wave"} tool={g?.tool} color={sys.color} size={54} />
                  </span>
                  <span className={`flex h-12 w-12 items-center justify-center rounded-full border border-ink/40 transition duration-500 ${isOpen ? "rotate-90 bg-ink text-white" : ""}`}>
                    <Arrow />
                  </span>
                </span>
              </button>

              <div
                id={`sys-${sys.slug}`}
                className={`relative grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <div className="grid gap-8 px-2 pb-10 sm:grid-cols-12 sm:px-4">
                    <div className="sm:col-span-4 sm:col-start-2">
                      {g && (
                        <div className="mb-5 flex items-center gap-4 rounded-2xl border border-ink/10 bg-white/80 p-3 pr-4">
                          <Gennie pose="wave" tool={g.tool} color={sys.color} size={64} float />
                          <p className="text-sm leading-snug text-ink">
                            <span className={`block text-xs font-semibold uppercase tracking-[0.14em] ${c.text}`}>Gennie brings {g.label}</span>
                            {g.line}
                          </p>
                        </div>
                      )}
                      <p className="text-ink-soft">{sys.summary}</p>
                      <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/80 px-3 py-1.5 text-xs text-ink">
                        <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${c.dot}`} />
                        AI inside: {sys.aiInside}
                      </p>

                      <div className="mt-6 rounded-2xl border border-ink/10 bg-white/80 p-4">
                        <p className="text-xs font-semibold text-ink-soft">Key growth</p>
                        <p className="mt-1 flex items-baseline gap-3">
                          <span className="font-display text-4xl leading-none tracking-tight">{sys.benchmark.stat}</span>
                          <span className="text-sm leading-snug text-ink">{sys.benchmark.line}</span>
                        </p>
                      </div>

                      <Link
                        href={`/growth-architecture/${sys.slug}`}
                        className="mt-6 flex w-fit items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
                      >
                        Explore {sys.name} <Arrow />
                      </Link>
                    </div>
                    <ul className={`grid gap-3 sm:col-span-7 ${sys.services.length > 3 ? "sm:grid-cols-2" : "sm:grid-cols-1 lg:grid-cols-3"}`}>
                      {sys.services.map((svc, j) => (
                        <li
                          key={svc.slug}
                          className={`transition-all duration-500 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                          style={{ transitionDelay: isOpen ? `${120 + j * 80}ms` : "0ms" }}
                        >
                          <Link
                            href={`/services/${svc.slug}`}
                            className="group/svc flex h-full flex-col justify-between rounded-2xl border border-ink/15 bg-white p-5 transition hover:-translate-y-1 hover:border-ink hover:shadow-[0_14px_34px_-14px_rgb(11_34_38/0.4)]"
                          >
                            <span>
                              <span className={`block h-1 w-8 rounded-full ${c.dot}`} />
                              <span className="font-display mt-4 block text-xl leading-snug">{svc.name}</span>
                              <span className="mt-2 block text-sm text-ink-soft">{svc.short}</span>
                            </span>
                            <span className="mt-5 flex items-center gap-1 text-xs font-semibold opacity-60 transition group-hover/svc:translate-x-1 group-hover/svc:opacity-100">
                              View service <Arrow />
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* Intelligence Layer: the foundation, shown as the pipeline from the design */}
      <div data-reveal className="relative mt-6 overflow-hidden rounded-3xl bg-abyss p-6 text-white sm:p-10">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-glow">The foundation beneath all five</p>
            <p className="font-display mt-2 text-[clamp(2rem,4vw,3.6rem)] leading-none tracking-[-0.02em]">
              {intelligenceLayer.name} <span className="accent text-gradient-dark">({intelligenceLayer.tagline})</span>
            </p>
          </div>
          <p className="max-w-sm text-sm text-white/60">{intelligenceLayer.summary}</p>
        </div>

        <ol className="relative mt-10 grid gap-3 sm:grid-cols-5">
          {/* flowing line behind the steps */}
          <span aria-hidden="true" className="absolute left-0 right-0 top-7 hidden h-px overflow-hidden bg-white/10 sm:block">
            <span className="flow-beam absolute inset-y-0 w-1/3" />
          </span>
          {intelligenceLayer.steps.map((step, i) => (
            <li key={step.name} className="relative rounded-2xl border border-white/10 bg-abyss-2/90 p-4 backdrop-blur">
              <span className="flex items-center gap-2">
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-glow/15 text-[11px] font-semibold text-glow"
                  style={{ animation: `pulse-glow 3.2s ease-in-out ${i * 0.4}s infinite` }}
                >
                  {i + 1}
                </span>
                <span className="font-semibold">{step.name}</span>
              </span>
              <span className="mt-2 block text-xs text-white/55">{step.short}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
