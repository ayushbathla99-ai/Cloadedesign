"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Arrow } from "@/components/ui";
import { site } from "@/lib/site";
import "./sky-hero.css";

type Card = { tag: string; title: string; w: number; h: number; tone?: "dark" | "glass"; art: ReactNode };

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

// One picture per service. No figures: we have no client results to quote yet.
const cards: Card[] = [
  {
    tag: "Revenue Architecture", title: "GTM blueprint", w: 250, h: 230,
    art: <div style={{ marginTop: 16, display: "grid", gap: 9 }}>{[92, 74, 58, 81].map((x) => <div key={x} className="bar"><i style={{ width: `${x}%` }} /></div>)}</div>,
  },
  {
    tag: "Revenue Operations", title: "Pipeline you can trust", w: 260, h: 220,
    art: (
      <svg viewBox="0 0 240 64" style={{ width: "100%", marginTop: 34 }}>
        <path d="M0 58 C30 52 45 38 75 42 S115 26 140 28 175 12 205 15 230 5 240 3 V64 H0Z" fill="#85ced1" fillOpacity=".45" />
        <path d="M0 58 C30 52 45 38 75 42 S115 26 140 28 175 12 205 15 230 5 240 3" fill="none" stroke="#0e5e66" strokeWidth="2.5" />
      </svg>
    ),
  },
  {
    tag: "Demand Generation", title: "More qualified leads", w: 230, h: 250, tone: "dark",
    art: (
      <svg viewBox="0 0 200 120" style={{ width: "100%", marginTop: 14 }}>
        <path d="M10 8H190L165 42H35Z" fill="#85ced1" /><path d="M38 48H162L140 80H60Z" fill="#b8a9f5" /><path d="M63 86H137L120 114H80Z" fill="#c6eb8a" />
      </svg>
    ),
  },
  {
    tag: "Agentic Operations", title: "AI agents, always on", w: 220, h: 240, tone: "glass",
    art: (
      <svg viewBox="0 0 160 110" style={{ width: "100%", marginTop: 12 }}>
        <path d="M80 55 30 20M80 55 130 20M80 55 25 90M80 55 135 90" stroke="#fff" strokeOpacity=".55" strokeWidth="1.5" />
        <circle cx="80" cy="55" r="20" fill="#fff" />
        <circle cx="80" cy="55" r="28" fill="none" stroke="#fff" strokeOpacity=".5">
          <animate attributeName="r" values="22;34;22" dur="3s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values=".7;0;.7" dur="3s" repeatCount="indefinite" />
        </circle>
        <circle cx="30" cy="20" r="9" fill="#c6eb8a" /><circle cx="130" cy="20" r="9" fill="#ffd27a" /><circle cx="25" cy="90" r="9" fill="#b8a9f5" /><circle cx="135" cy="90" r="9" fill="#ff8a7a" />
      </svg>
    ),
  },
  {
    tag: "Gennie Studio", title: "AI brand identity", w: 230, h: 230,
    art: (
      <>
        <div style={{ fontFamily: "var(--font-serif)", fontStyle: "italic", fontSize: 58, lineHeight: 1, marginTop: 8 }}>Aa</div>
        <div className="sw">{["#0f2a33", "#0e5e66", "#85ced1", "#c6eb8a"].map((c) => <i key={c} style={{ background: c }} />)}</div>
      </>
    ),
  },
  {
    tag: "UX Conversion", title: "Pages that convert", w: 230, h: 230,
    art: (
      <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 112, marginTop: 16 }}>
        <div style={{ flex: 1, height: "45%", borderRadius: 8, background: "var(--color-light-aqua)" }} />
        <div style={{ flex: 1, height: "100%", borderRadius: 8, background: "linear-gradient(180deg,var(--color-aqua),var(--color-aqua-700))" }} />
      </div>
    ),
  },
  {
    tag: "Marketing Material", title: "Decks, one-pagers, case studies", w: 230, h: 250,
    art: (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
        {["linear-gradient(140deg,#0e5e66,#041b20)", "var(--color-lime)", "var(--color-violet)", "var(--color-sun)"].map((b) => <div key={b} style={{ height: 62, borderRadius: 10, background: b }} />)}
      </div>
    ),
  },
  {
    tag: "HubSpot Solutions", title: "Meeting booked", w: 220, h: 230, tone: "dark",
    art: (
      <>
        <svg viewBox="0 0 100 100" width="96" height="96" style={{ display: "block", margin: "14px auto 0" }}>
          <circle cx="50" cy="50" r="44" fill="#c6eb8a" /><path d="M30 51 44 65 71 37" fill="none" stroke="#0f2a33" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="cap" style={{ textAlign: "center", marginTop: 8 }}>routed to the right rep</div>
      </>
    ),
  },
];

/** Homepage hero: a parallax sky with a slowly rotating arc of service cards under the CTAs. */
export function SkyHero({ systemHref = "#system" }: { systemHref?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = ref.current;
    if (!hero || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const q = (s: string) => hero.querySelector<HTMLElement>(s)!;
    const base = q(".l-base"), mid = q(".l-mid"), front = q(".l-front"), tilt = q(".tilt");
    const fine = matchMedia("(pointer:fine)").matches;
    let mx = 0, my = 0, tx = 0, ty = 0, raf = 0;

    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const frame = () => {
      raf = 0;
      tx += (mx - tx) * 0.08;
      ty += (my - ty) * 0.08;
      const h = hero.offsetHeight;
      const s = Math.min(Math.max(window.scrollY, 0), h);
      if (s < h) {
        base.style.transform = `translate3d(${tx * -14}px,${s * 0.45 + ty * -10}px,0)`;
        mid.style.transform = `translate3d(${tx * -26}px,${s * 0.3 + ty * -16}px,0)`;
        front.style.transform = `translate3d(${tx * -46}px,${s * 0.08 + ty * -24}px,0)`;
        tilt.style.setProperty("--ry", `${(tx * 8).toFixed(2)}deg`);
        tilt.style.setProperty("--rx", `${(-7 + ty * -5).toFixed(2)}deg`);
      }
      if (Math.abs(mx - tx) > 0.001 || Math.abs(my - ty) > 0.001) kick();
    };
    const move = (e: PointerEvent) => {
      if (!fine) return;
      const r = hero.getBoundingClientRect();
      mx = (e.clientX - r.left) / r.width - 0.5;
      my = (e.clientY - r.top) / r.height - 0.5;
      kick();
    };
    const leave = () => { mx = my = 0; kick(); };

    hero.addEventListener("pointermove", move);
    hero.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", kick);
    kick();
    return () => {
      cancelAnimationFrame(raf);
      hero.removeEventListener("pointermove", move);
      hero.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", kick);
    };
  }, []);

  return (
    <section ref={ref} className="gg-sky">
      <div className="layer l-base" aria-hidden="true"><div /></div>
      <div className="layer l-mid" aria-hidden="true"><div /></div>
      <div className="veil" aria-hidden="true" />
      <div className="copy">
        <div className="eyebrow in" style={v({ "--d": ".1s" })}><i />AI-native GTM implementation<b /><em style={{ fontStyle: "normal" }}>For B2B teams</em></div>
        <h1 className="in" style={v({ "--d": ".25s" })}>
          <span className="l1">Strategy. Execution. </span>
          <span className="l2 accent">Intelligence. </span>
          <span className="l3">Built as one growth system.</span>
        </h1>
        <p className="desc in" style={v({ "--d": ".45s" })}>
          We design and implement your revenue system: signals, data, outbound, ABM, content and CRM, wired together with AI in every layer. Your team runs it. You own it.
        </p>
        <div className="ctas in" style={v({ "--d": ".6s" })}>
          <Link href={site.bookingHref} className="inline-flex items-center gap-2 rounded-full bg-aqua px-7 py-4 text-sm font-semibold text-ink transition hover:bg-white">
            Book a GTM System Audit <Arrow />
          </Link>
          <a href={systemHref} className="btn-ghost inline-flex items-center gap-2 rounded-full px-7 py-4 text-sm font-semibold text-white transition hover:border-aqua hover:text-aqua">
            See how the system works ↓
          </a>
        </div>
      </div>
      <div className="stage in" style={v({ "--d": ".5s" })} aria-hidden="true">
        <div className="scaler"><div className="tilt"><div className="ring">
          {[...cards, ...cards].map((c, i) => (
            <div key={i} className="card" style={v({ "--i": i, "--w": `${c.w}px`, "--h": `${c.h}px` })}>
              <div className={`ci ${c.tone ?? ""}`}>
                <div className="tag">{c.tag}</div>
                <div className="ttl">{c.title}</div>
                {c.art}
              </div>
            </div>
          ))}
        </div></div></div>
      </div>
      <div className="layer l-front" aria-hidden="true"><div /></div>
    </section>
  );
}
