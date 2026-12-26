"use client";

import { useEffect } from "react";

/** Runs `fn` on scroll and resize, at most once per frame. */
export function useScroll(fn: () => void) {
  useEffect(() => {
    let id = 0;
    const run = () => {
      cancelAnimationFrame(id);
      id = requestAnimationFrame(fn);
    };
    run();
    window.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", run);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("scroll", run);
      window.removeEventListener("resize", run);
    };
  }, [fn]);
}
