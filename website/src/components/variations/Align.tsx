"use client";

import { useCallback, useRef, type CSSProperties, type ReactNode } from "react";
import { useScroll } from "./useScroll";

/** Exposes scroll progress as `--p` (0 when entering the viewport, 1 once settled) to its CSS. */
export function Align({ children, className = "", style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useScroll(
    useCallback(() => {
      const el = ref.current;
      if (!el) return;
      const h = window.innerHeight;
      const p = (h * 0.95 - el.getBoundingClientRect().top) / (h * 0.45);
      const v = matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", v.toFixed(3));
    }, []),
  );
  return <div ref={ref} className={className} style={style}>{children}</div>;
}
