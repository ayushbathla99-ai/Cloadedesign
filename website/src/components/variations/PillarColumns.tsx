"use client";

import Link from "next/link";
import { useState } from "react";
import { Arrow } from "@/components/ui";
import { splash } from "@/lib/colors";
import { architecture } from "@/lib/site";

/** Five pillars side by side. The open one takes the width; its type widens with it. */
export function PillarColumns() {
  const [open, setOpen] = useState(0);
  return (
    <div className="il-pillars">
      {architecture.map((s, i) => (
        <section key={s.slug} className="il-pillar" data-open={i === open} style={{ background: splash[s.color].hex }} onMouseEnter={() => { if (matchMedia("(min-width:1024px) and (hover:hover)").matches) setOpen(i); }}>
          <h3>
            <button type="button" aria-expanded={i === open} aria-controls={`pillar-${s.slug}`} onClick={() => setOpen(i)}>{s.name}</button>
          </h3>
          <div id={`pillar-${s.slug}`} className="il-pillar-body">
            <div>
              <p className="text-lg font-semibold">{s.tagline}</p>
              <p className="mt-1 max-w-[48ch]">{s.summary}</p>
            </div>
            <ul>
              {s.services.map((v) => (
                <li key={v.slug}><Link href={`/services/${v.slug}`}>{v.name}<Arrow /></Link></li>
              ))}
            </ul>
          </div>
        </section>
      ))}
    </div>
  );
}
