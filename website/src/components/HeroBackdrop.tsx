"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Home hero background, three original directions (switchable while we choose):
 *  - smoke:   "Genie smoke" — a plume of teal ink rises from an unseen lamp and curls
 *             through the hero; the cursor parts it.
 *  - signals: "Signal to system" — thousands of scattered signals drift as noise, then
 *             snap into one ordered grid with data pulsing across it, then let go.
 *  - type:    "Living type" — the GTM stack itself, set huge and cropped, sliding past.
 * No objects or icons. Pauses off-screen; honours prefers-reduced-motion.
 */
type Mode = "smoke" | "signals" | "type";
const MODES: { id: Mode; label: string }[] = [
  { id: "smoke", label: "Genie smoke" },
  { id: "signals", label: "Signal to system" },
  { id: "type", label: "Living type" },
];

const BG = "#041b20";
const ACCENTS = ["#B8A9F5", "#FF8A7A", "#C6EB8A", "#FFD27A", "#9DB4FF"];

function hash(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}
function noise(x: number, y: number) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
const ease = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t));

export function HeroBackdrop() {
  const [mode, setMode] = useState<Mode>("smoke");
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get("hero");
    if (MODES.some((x) => x.id === m)) setMode(m as Mode);
  }, []);

  // Parallax: only the background layer drifts on scroll; hero content stays put.
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const apply = () => {
      raf = 0;
      const el = layer.current;
      if (!el) return;
      const y = Math.min(window.scrollY, window.innerHeight * 1.2);
      el.style.transform = `translate3d(0, ${y * 0.35}px, 0) scale(${1 + y * 0.00012})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(apply);
    };
    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <div aria-hidden className="absolute inset-0 overflow-hidden" style={{ background: BG }}>
        <div ref={layer} className="absolute inset-0 will-change-transform">
          {mode === "type" ? <LivingType /> : <FieldCanvas key={mode} mode={mode} />}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#041b20] via-[#041b20]/70 to-transparent" />
      </div>
      {/* preview-only switcher: remove once a direction is chosen */}
      <div className="absolute right-5 top-28 z-20 flex items-center gap-1 rounded-full border border-white/15 bg-black/30 p-1 text-[11px] text-white/70 backdrop-blur sm:right-10">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              const u = new URL(window.location.href);
              u.searchParams.set("hero", m.id);
              window.history.replaceState(null, "", u);
            }}
            className={`rounded-full px-3 py-1.5 transition ${mode === m.id ? "bg-aqua font-semibold text-ink" : "hover:text-white"}`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </>
  );
}

function FieldCanvas({ mode }: { mode: "smoke" | "signals" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf = 0, visible = true, t = 0;
    const mouse = { x: -1e4, y: -1e4 };

    // ---------- smoke ----------
    type P = { x: number; y: number; px: number; py: number; life: number; max: number; tint: string };
    let ps: P[] = [];
    const spawn = (p?: P): P => {
      const n = p ?? ({} as P);
      n.x = w * 0.74 + (Math.random() - 0.5) * 60;
      n.y = h + Math.random() * 20;
      n.px = n.x; n.py = n.y;
      n.life = 0;
      n.max = 520 + Math.random() * 420;
      n.tint = Math.random() < 0.08 ? "184,169,245" : Math.random() < 0.5 ? "133,206,209" : "215,241,242";
      return n;
    };
    const stepSmoke = () => {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(4,27,32,0.035)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 1.2;
      for (const p of ps) {
        const a = noise(p.x * 0.0032, p.y * 0.0032 - t * 0.12) * Math.PI * 4;
        const rise = 1 - p.y / h; // widen as it rises
        let vx = Math.cos(a) * (0.5 + rise * 1.4) - (p.x - w * 0.74) * 0.0009 * (1 - rise);
        let vy = -1.7 + Math.sin(a) * 0.6;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140) {
          const f = (1 - Math.sqrt(d2) / 140) * 3;
          vx += (dx / 140) * f; vy += (dy / 140) * f;
        }
        p.px = p.x; p.py = p.y;
        p.x += vx; p.y += vy; p.life++;
        const k = p.life / p.max;
        const alpha = Math.min(1, k * 6) * (1 - k) * 0.5;
        ctx.strokeStyle = `rgba(${p.tint},${alpha})`;
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
        if (p.life > p.max || p.y < -20 || p.x < -20 || p.x > w + 20) spawn(p);
      }
    };

    // ---------- signals ----------
    type D = { gx: number; gy: number; hx: number; hy: number; seed: number; accent: string | null; delay: number };
    let ds: D[] = [];
    const CYCLE = 14; // seconds
    const stepSignals = () => {
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = BG;
      ctx.fillRect(0, 0, w, h);
      const ph = reduce ? 0.6 : (t / CYCLE) % 1;
      for (const d of ds) {
        // chaos position: wandering noise around a random home
        const cx = d.hx + (noise(d.seed, t * 0.25) - 0.5) * 140;
        const cy = d.hy + (noise(d.seed + 50, t * 0.25) - 0.5) * 140;
        // assemble 0.22→0.45 (staggered), hold, release 0.8→0.98
        const m = ease((ph - 0.22 - d.delay * 0.16) / 0.12) * (1 - ease((ph - 0.8 - d.delay * 0.08) / 0.1));
        let x = cx + (d.gx - cx) * m;
        let y = cy + (d.gy - cy) * m;
        const dx = x - mouse.x, dy = y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < 110 * 110) {
          const f = (1 - Math.sqrt(d2) / 110) * 26;
          const dd = Math.sqrt(d2) || 1;
          x += (dx / dd) * f; y += (dy / dd) * f;
        }
        // data pulse travelling diagonally across the ordered grid
        const wave = ((d.gx + d.gy) * 0.004 - t * 0.9) % 3;
        const pulse = m * Math.exp(-Math.pow(((wave + 3) % 3) - 1.5, 2) * 18);
        if (d.accent) {
          ctx.fillStyle = d.accent;
          ctx.globalAlpha = 0.35 + 0.5 * m + pulse * 0.3;
          ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
        } else {
          ctx.fillStyle = "#85CED1";
          ctx.globalAlpha = 0.14 + 0.2 * m + pulse * 0.7;
          const s = 1.6 + pulse * 1.4;
          ctx.fillRect(x - s / 2, y - s / 2, s, s);
        }
      }
      ctx.globalAlpha = 1;
    };

    const init = () => {
      if (mode === "smoke") {
        ps = [];
        const n = w < 640 ? 380 : 950;
        for (let i = 0; i < n; i++) {
          const p = spawn();
          p.life = Math.random() * p.max; // stagger
          ps.push(p);
        }
        ctx.fillStyle = BG; ctx.fillRect(0, 0, w, h);
        for (let i = 0; i < 700; i++) { t += 1 / 60; stepSmoke(); } // pre-fill the plume
      } else {
        ds = [];
        const gap = w < 640 ? 20 : 24;
        const cols = Math.ceil(w / gap) + 1, rows = Math.ceil(h / gap) + 1;
        const ox = (w - (cols - 1) * gap) / 2, oy = (h - (rows - 1) * gap) / 2;
        const fx = w * 0.75, fy = h * 0.35, maxd = Math.hypot(w, h);
        for (let i = 0; i < cols; i++)
          for (let j = 0; j < rows; j++) {
            const gx = ox + i * gap, gy = oy + j * gap;
            ds.push({
              gx, gy,
              hx: Math.random() * w, hy: Math.random() * h,
              seed: Math.random() * 1000,
              accent: Math.random() < 0.035 ? ACCENTS[(Math.random() * ACCENTS.length) | 0] : null,
              delay: Math.hypot(gx - fx, gy - fy) / maxd,
            });
          }
      }
    };

    const resize = () => {
      const r = c.getBoundingClientRect();
      w = r.width; h = r.height;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      init();
      if (reduce) (mode === "smoke" ? stepSmoke : stepSignals)();
    };
    const frame = () => {
      raf = 0;
      if (!visible) return;
      t += 1 / 60;
      (mode === "smoke" ? stepSmoke : stepSignals)();
      raf = requestAnimationFrame(frame);
    };
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const onLeave = () => { mouse.x = mouse.y = -1e4; };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible && !reduce && !raf) raf = requestAnimationFrame(frame);
    });
    io.observe(c);
    window.addEventListener("pointermove", onMove);
    document.addEventListener("pointerleave", onLeave);
    if (!reduce) raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [mode]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

const ROWS: { words: string[]; dur: number; reverse?: boolean }[] = [
  { words: ["Signals", "Data", "Outbound", "ABM"], dur: 70 },
  { words: ["Content", "CRM", "Intelligence", "Pipeline"], dur: 90, reverse: true },
  { words: ["Strategy", "Agents", "Revenue", "Brand"], dur: 80 },
  { words: ["Intent", "Routing", "Demand", "Growth"], dur: 100, reverse: true },
];

function LivingType() {
  return (
    <div className="absolute -inset-x-[10%] -top-[6%] flex origin-center -rotate-[7deg] flex-col gap-[1vw] font-display leading-[0.92]">
      {ROWS.map((row, r) => (
        <div
          key={r}
          className="flex w-max animate-marquee gap-[3vw] whitespace-nowrap pr-[3vw] text-[clamp(4.5rem,13vw,14rem)] motion-reduce:animate-none"
          style={{ animationDuration: `${row.dur}s`, animationDirection: row.reverse ? "reverse" : "normal" }}
        >
          {[...row.words, ...row.words, ...row.words, ...row.words].map((wd, i) =>
            i % 2 === r % 2 ? (
              <span key={i} style={{ color: "transparent", WebkitTextStroke: "1px rgb(133 206 209 / 0.24)" }}>
                {wd}
              </span>
            ) : (
              <span key={i} className="italic" style={{ color: "rgb(133 206 209 / 0.09)" }}>
                {wd}
              </span>
            ),
          )}
        </div>
      ))}
    </div>
  );
}
