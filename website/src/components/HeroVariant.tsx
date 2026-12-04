"use client";

import { useEffect, useState } from "react";

// Preview-only A/B switch for the home hero. Sets data-v on the hero section;
// the liquid shader and the hero copy read it. Add #b to the URL to open on B.
export function HeroVariant() {
  const [v, setV] = useState<"a" | "b">("a");

  useEffect(() => {
    if (window.location.hash === "#b") setV("b");
  }, []);

  useEffect(() => {
    const el = document.getElementById("hero");
    if (el) el.dataset.v = v;
  }, [v]);

  return (
    <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-ink/15 bg-white/80 p-1 text-xs font-semibold shadow-lg backdrop-blur sm:right-10">
      {(
        [
          ["a", "A · Liquid layers"],
          ["b", "B · Dark gradient"],
        ] as const
      ).map(([key, label]) => (
        <button
          key={key}
          type="button"
          onClick={() => setV(key)}
          aria-pressed={v === key}
          className={`rounded-full px-3.5 py-2 transition ${v === key ? "bg-ink text-white" : "text-ink-soft hover:text-ink"}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
