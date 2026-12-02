"use client";

import Link from "next/link";
import { useState } from "react";
import { splash } from "@/lib/colors";
import { architecture } from "@/lib/site";
import { Arrow } from "./ui";

/**
 * "The Growth Architecture": six systems, each opening to show the services inside it.
 * Hover (desktop) or tap (touch) a system to look inside. One system is always open.
 */
export function GrowthArchitecture() {
  const [open, setOpen] = useState(0);

  return (
    <ul className="mt-16 border-b-2 border-ink">
      {architecture.map((sys, i) => {
        const c = splash[sys.color];
        const isOpen = open === i;
        return (
          <li
            key={sys.slug}
            data-reveal
            data-reveal-delay={i * 60}
            onMouseEnter={() => setOpen(i)}
            className={`relative border-t-2 border-ink transition-colors duration-500 ${sys.foundation ? "bg-abyss text-white" : ""}`}
          >
            {/* color wash behind the open row */}
            {!sys.foundation && (
              <span
                aria-hidden="true"
                className={`absolute inset-0 origin-left transition-transform duration-700 ease-out ${c.bg} ${isOpen ? "scale-x-100" : "scale-x-0"}`}
                style={{ opacity: 0.22 }}
              />
            )}

            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-expanded={isOpen}
              aria-controls={`sys-${sys.slug}`}
              className="relative grid w-full items-center gap-2 px-2 py-7 text-left sm:grid-cols-12 sm:gap-4 sm:px-4 sm:py-8"
            >
              <span className={`font-mono text-sm ${sys.foundation ? "text-white/50" : "text-ink-soft"} sm:col-span-1`}>{sys.n}</span>
              <span className="sm:col-span-9">
                <span className={`block font-mono text-[11px] uppercase tracking-[0.2em] ${sys.foundation ? c.textDark : "text-ink-soft"}`}>
                  {sys.tagline}
                </span>
                <span
                  className={`mt-1 block text-[clamp(2rem,4.4vw,4.2rem)] font-semibold leading-none tracking-[-0.04em] transition-transform duration-500 ${
                    isOpen ? "translate-x-2" : ""
                  }`}
                >
                  {sys.name}
                  {sys.foundation && <span className="accent text-gradient pl-3 text-[0.6em]">beneath all five</span>}
                </span>
              </span>
              <span className="hidden justify-self-end sm:col-span-2 sm:flex">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition duration-500 ${
                    sys.foundation ? "border-white/40" : "border-ink"
                  } ${isOpen ? "rotate-90" : ""}`}
                >
                  <Arrow />
                </span>
              </span>
            </button>

            {/* the services inside this system */}
            <div
              id={`sys-${sys.slug}`}
              className={`relative grid transition-[grid-template-rows] duration-500 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
            >
              <div className="overflow-hidden">
                <div className="grid gap-8 px-2 pb-10 sm:grid-cols-12 sm:px-4">
                  <div className="sm:col-span-4 sm:col-start-2">
                    <p className={sys.foundation ? "text-white/70" : "text-ink-soft"}>{sys.summary}</p>
                    <p
                      className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] ${
                        sys.foundation ? "bg-white/10 text-white/70" : "bg-white/70 text-ink"
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${c.dot}`} />
                      AI inside: {sys.aiInside}
                    </p>
                    <Link
                      href={`/growth-architecture/${sys.slug}`}
                      className={`mt-5 flex w-fit items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline ${
                        sys.foundation ? "text-glow" : "text-ink"
                      }`}
                    >
                      Explore {sys.name} <Arrow />
                    </Link>
                  </div>
                  <ul className="grid gap-3 sm:col-span-7 sm:grid-cols-2">
                    {sys.services.map((svc, j) => (
                      <li
                        key={svc.slug}
                        className={`transition-all duration-500 ${isOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                        style={{ transitionDelay: isOpen ? `${120 + j * 80}ms` : "0ms" }}
                      >
                        <Link
                          href={`/services/${svc.slug}`}
                          className={`group/svc flex h-full flex-col justify-between rounded-2xl border p-5 transition ${
                            sys.foundation
                              ? "border-white/15 bg-white/[0.04] hover:border-glow"
                              : "border-ink/15 bg-white/80 hover:-translate-y-1 hover:border-ink hover:shadow-[0_12px_30px_-12px_rgb(11_34_38/0.35)]"
                          }`}
                        >
                          <span>
                            <span className="flex items-center gap-2">
                              <span className={`h-2 w-2 rounded-full ${c.dot}`} />
                              <span className="text-lg font-semibold tracking-tight">{svc.name}</span>
                            </span>
                            <span className={`mt-2 block text-sm ${sys.foundation ? "text-white/60" : "text-ink-soft"}`}>{svc.short}</span>
                          </span>
                          <span className="mt-4 flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider opacity-60 transition group-hover/svc:translate-x-1 group-hover/svc:opacity-100">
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
  );
}
