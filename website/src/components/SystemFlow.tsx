"use client";

import { useEffect, useRef, useState } from "react";
import { splash } from "@/lib/colors";
import { systemLayers } from "@/lib/site";

const STATION_W = 380;

/**
 * Scroll-pinned walkthrough: one account moves through every layer of the GTM system,
 * from ICP fit to attributed pipeline. Desktop pins and scrubs horizontally;
 * smaller screens get a vertical timeline.
 */
export function SystemFlow() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [vw, setVw] = useState(1440);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const total = r.height - window.innerHeight;
      setProgress(Math.min(1, Math.max(0, -r.top / Math.max(1, total))));
      setVw(window.innerWidth);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const count = systemLayers.length;
  const trackW = count * STATION_W;
  const dropX = vw * 0.3;
  const offset = dropX - STATION_W / 2 - progress * (trackW - STATION_W);
  const activeIdx = Math.min(count - 1, Math.round(progress * (count - 1)));
  const active = systemLayers[activeIdx];
  const c = splash[active.color];
  const done = progress > 0.97;
  const logLines = systemLayers.slice(0, activeIdx + 1).slice(-5);

  return (
    <>
      {/* Desktop: pinned horizontal system walkthrough */}
      <div ref={sectionRef} className="relative hidden h-[520vh] bg-abyss lg:block">
        <div className="sticky top-0 h-screen overflow-hidden [--track:56%] [@media(max-height:840px)]:[--track:62%]">
          <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" />
          <div
            className="pointer-events-none absolute -left-40 top-1/3 h-[60vh] w-[60vh] rounded-full opacity-30 blur-3xl transition-colors duration-700"
            style={{ background: c.hex }}
          />

          <div className="absolute left-1/2 top-24 z-10 w-max max-w-2xl -translate-x-1/2 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-white/45">How the system works · scroll</p>
            <p className="mt-3 text-[40px] font-display [@media(min-width:1280px)_and_(min-height:841px)]:text-[56px] leading-[0.95] tracking-[-0.02em] text-white">
              One account. <span className="accent text-gradient-dark pr-1">One system.</span>
            </p>
            <p className="mx-auto mt-3 text-white/55">Follow a single account from first signal to attributed pipeline.</p>
          </div>

          <div className="absolute right-10 top-20 z-10 text-right">
            <p className={`font-mono text-sm uppercase ${c.textOnDark}`}>Layer</p>
            <p className="text-[96px] font-display [@media(min-width:1280px)_and_(min-height:841px)]:text-[150px] leading-[0.85] tracking-[-0.03em] text-white tabular-nums">
              {active.n}
              <span className="text-[28px] text-white/30 [@media(min-width:1280px)_and_(min-height:841px)]:text-[40px]">/{String(count).padStart(2, "0")}</span>
            </p>
          </div>

          {/* rail */}
          <div className="absolute inset-x-0 top-(--track) h-px bg-white/10" />
          <div
            className="absolute left-0 top-(--track) h-[2px] -translate-y-px"
            style={{ width: dropX, background: `linear-gradient(90deg, transparent, ${c.hex})` }}
          />

          {/* track */}
          <div className="absolute top-(--track) flex will-change-transform" style={{ transform: `translate3d(${offset}px,-50%,0)` }}>
            {systemLayers.map((s, i) => {
              const sc = splash[s.color];
              const state = i < activeIdx ? "past" : i === activeIdx ? "active" : "next";
              return (
                <div key={s.n} className="relative flex shrink-0 justify-center" style={{ width: STATION_W }}>
                  <div
                    className={`absolute bottom-full mb-8 w-[320px] rounded-2xl border p-5 transition-all duration-500 ${
                      state === "active"
                        ? `${sc.border} ${sc.ring} -translate-y-3 bg-deep/85`
                        : state === "past"
                          ? "border-white/10 bg-abyss-2/60 opacity-55"
                          : "border-white/10 bg-abyss-2/40 opacity-35"
                    }`}
                  >
                    <p className={`font-display italic text-sm ${sc.textOnDark}`}>Layer {s.n}</p>
                    <p className="mt-1 text-lg font-semibold text-white">{s.name}</p>
                    <p className="mt-1 text-sm text-white/60">{s.what}</p>
                    <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 font-mono text-[10px] text-white/60">
                      <span className={`h-1.5 w-1.5 rounded-full ${sc.dot}`} />
                      AI: {s.ai}
                    </p>
                  </div>
                  <span
                    className={`h-4 w-4 rounded-full border-2 transition-all duration-500 ${
                      state === "next" ? "border-white/25 bg-abyss" : `${sc.dot} border-transparent`
                    } ${state === "active" ? "scale-150" : ""}`}
                  />
                </div>
              );
            })}
          </div>

          {/* the account */}
          <div className="absolute top-(--track) z-20 -translate-x-1/2 -translate-y-1/2" style={{ left: dropX }}>
            <span
              className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full opacity-30"
              style={{ background: c.hex }}
            />
            <span
              className="relative block h-7 w-7 rounded-full shadow-[0_0_40px_8px] transition-colors duration-500"
              style={{ background: c.hex, color: c.hex }}
            />
            <span className="absolute left-1/2 top-12 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-abyss/90 px-3 py-1 font-mono text-[11px] text-white">
              acme.io · <span style={{ color: c.hex }}>{active.state}</span>
            </span>
          </div>

          {/* activity log */}
          <div className="absolute bottom-10 right-10 z-10 w-[460px] overflow-hidden rounded-xl border border-white/15 bg-abyss-2/95 shadow-2xl backdrop-blur">
            <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-coral" />
              <span className="h-2.5 w-2.5 rounded-full bg-sun" />
              <span className="h-2.5 w-2.5 rounded-full bg-lime" />
              <span className="ml-2 font-mono text-[11px] text-white/45">gtm-system · account timeline</span>
            </div>
            <ul className="space-y-1.5 p-4 font-mono text-[11.5px] leading-relaxed">
              {logLines.map((s) => (
                <li key={s.n} className="text-white/70">
                  <span className={splash[s.color].textOnDark}>[{s.n}]</span> {s.log}
                </li>
              ))}
              {done && <li className="text-lime">[✓] acme.io → qualified pipeline, source tracked</li>}
              <li className="text-white/40">
                <span className="animate-pulse">▋</span>
              </li>
            </ul>
          </div>

          <div className="absolute bottom-10 left-10 z-10 w-[38%]">
            <div className="flex justify-between font-mono text-[10px] uppercase tracking-wider text-white/35">
              <span>first signal</span>
              <span>attributed pipeline</span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full"
                style={{ width: `${progress * 100}%`, background: "linear-gradient(90deg,#5EF2E3,#8B7CFF,#FFC857,#FF6F61,#B8F26A)" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / tablet: vertical timeline */}
      <div className="relative bg-abyss px-5 py-20 lg:hidden">
        <p className="text-center font-mono text-xs uppercase tracking-[0.25em] text-white/45">How the system works</p>
        <p className="mt-3 text-balance text-center text-4xl font-display tracking-[-0.02em] text-white">
          One account. <span className="accent text-gradient-dark pr-1">One system.</span>
        </p>
        <ol className="relative mt-10 border-l border-white/15 pl-6">
          {systemLayers.map((s) => (
            <li key={s.n} data-reveal className="relative pb-7">
              <span className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full ${splash[s.color].dot}`} />
              <p className={`font-display italic text-sm ${splash[s.color].textOnDark}`}>Layer {s.n}</p>
              <p className="font-semibold text-white">{s.name}</p>
              <p className="mt-1 text-sm text-white/60">{s.what}</p>
              <p className="mt-1 font-mono text-xs text-white/45">{s.log}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
