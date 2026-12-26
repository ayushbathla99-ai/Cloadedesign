"use client";

import { useEffect, useRef } from "react";

/**
 * Sets every line at one shared size and justifies it with the font's width axis,
 * so words of different lengths end flush on both edges. Lines start loose, then snap in.
 */
export function Flush({ lines, maxVh = 17, maxPx = 400, as: Tag = "p", className = "" }: { lines: string[]; maxVh?: number; maxPx?: number; as?: "h1" | "h2" | "p"; className?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const spans = [...root.querySelectorAll<HTMLElement>(".fl")];
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shown = still;
    let fits: { wdth: number; ls: number }[] = [];
    let width = 0;

    const paint = () =>
      spans.forEach((s, i) => {
        s.style.fontVariationSettings = `"wdth" ${shown ? fits[i].wdth : i % 2 ? 62 : 90}`;
        s.style.letterSpacing = shown ? `${fits[i].ls}px` : "0px";
        s.style.transform = shown ? "none" : `translateX(${[9, 0, 17, 5, 12][i % 5]}%)`;
      });

    const fit = () => {
      width = root.clientWidth;
      root.classList.remove("fl-anim");
      const measure = (s: HTMLElement, w: number) => {
        s.style.fontVariationSettings = `"wdth" ${w}`;
        return s.offsetWidth;
      };
      spans.forEach((s) => { s.style.letterSpacing = "0px"; s.style.transform = "none"; });
      root.style.fontSize = "100px";
      const widest = Math.max(...spans.map((s) => measure(s, 64)));
      const size = Math.min((width / widest) * 100, (window.innerHeight * maxVh) / 100, maxPx);
      root.style.fontSize = `${size}px`;
      fits = spans.map((s) => {
        let lo = 62, hi = 125;
        for (let k = 0; k < 9; k++) {
          const mid = (lo + hi) / 2;
          if (measure(s, mid) > width) hi = mid; else lo = mid;
        }
        return { wdth: lo, ls: Math.max(0, (width - measure(s, lo)) / Math.max(1, s.textContent!.length - 1)) };
      });
      paint();
      void root.offsetWidth;
      root.classList.add("fl-anim");
    };

    let io: IntersectionObserver | undefined;
    let alive = true;
    document.fonts.ready.then(() => {
      if (!alive) return;
      fit();
      io = new IntersectionObserver((e) => {
        if (e.some((x) => x.isIntersecting)) { shown = true; paint(); io?.disconnect(); }
      }, { threshold: 0.35 });
      io.observe(root);
    });
    const onResize = () => { if (fits.length && root.clientWidth !== width) fit(); };
    window.addEventListener("resize", onResize);
    return () => { alive = false; io?.disconnect(); window.removeEventListener("resize", onResize); };
  }, [maxVh, maxPx]);

  return (
    <Tag ref={ref as never} className={`flush ${className}`}>
      {lines.map((l) => (
        <span key={l} className="fl-row"><span className="fl">{l}</span>{" "}</span>
      ))}
    </Tag>
  );
}
