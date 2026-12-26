"use client";

import { useCallback, useState } from "react";
import { splash } from "@/lib/colors";
import { systemLayers } from "@/lib/site";
import { useScroll } from "./useScroll";

/** One example account record. Each field fills when its chapter (`#layer-n`) reaches the reader. */
export function RecordRail() {
  const [active, setActive] = useState(-1);
  const [past, setPast] = useState(false);

  useScroll(
    useCallback(() => {
      let n = -1;
      systemLayers.forEach((_, i) => {
        const el = document.getElementById(`layer-${i + 1}`);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.55) n = i;
      });
      setActive(n);
      const end = document.getElementById("record-end");
      setPast(!!end && end.getBoundingClientRect().top < window.innerHeight * 0.8);
    }, []),
  );

  const now = systemLayers[Math.max(active, 0)];

  return (
    <>
      <aside className="ra-rail" aria-label="Example account record">
        <div className="ra-rail-head">
          <p className="text-2xl font-bold tracking-tight">Acme</p>
          <p className="text-sm text-white/70">{active < 0 ? "Example account. Scroll to fill it in." : `Example account, ${active + 1} of 7 filled`}</p>
        </div>
        <ol className="ra-bands">
          {systemLayers.map((l, i) => (
            <li
              key={l.name}
              className="ra-band"
              data-state={i === active ? "now" : i < active ? "done" : "empty"}
              style={{ "--c": splash[l.color].hex } as React.CSSProperties}
            >
              <a href={`#layer-${i + 1}`} className="ra-band-in">
                <span className="flex items-baseline justify-between gap-4">
                  <span className="text-[15px] font-semibold">{l.name}</span>
                  <span className="ra-band-state text-sm">{l.state}</span>
                </span>
                <span className="ra-band-log">{l.log}</span>
              </a>
            </li>
          ))}
        </ol>
      </aside>

      <div className="ra-mini" data-on={active >= 0 && !past} aria-hidden="true">
        <div className="flex gap-1">
          {systemLayers.map((l, i) => (
            <span key={l.name} className="h-1.5 flex-1 rounded-full transition-colors duration-500" style={{ background: i <= active ? splash[l.color].hex : "rgb(255 255 255 / .2)" }} />
          ))}
        </div>
        <p className="mt-2 truncate text-sm"><b>Acme</b> {now.log}</p>
      </div>
    </>
  );
}
