"use client";

import { useEffect } from "react";

/**
 * Scroll-reveal for any element with `data-reveal` (optional `data-reveal-delay="150"` in ms).
 * Content is visible by default; animation only kicks in once this script runs,
 * so nothing is ever hidden if JavaScript fails.
 */
export function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement;
            const delay = el.dataset.revealDelay;
            if (delay) el.style.transitionDelay = `${delay}ms`;
            el.classList.add("revealed");
            io.unobserve(el);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const observe = () => document.querySelectorAll("[data-reveal]:not(.revealed)").forEach((el) => io.observe(el));
    observe();
    // pick up elements added after hydration (client navigation)
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
