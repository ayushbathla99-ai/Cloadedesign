import { splash } from "@/lib/colors";
import { architecture, intelligenceLayer } from "@/lib/site";

// Animated map of the Growth Architecture, mirroring the services design: five numbered
// pillars around "Growth Architects / End-to-end growth", the Intelligence Layer underneath.
// Pure SVG + SMIL so it animates without JavaScript.

const positions = [
  { x: 140, y: 120 },
  { x: 500, y: 40 },
  { x: 860, y: 120 },
  { x: 800, y: 470 },
  { x: 200, y: 470 },
];
const nodes = architecture.map((sys, i) => ({ n: sys.n, label: sys.name, sub: sys.tagline.toLowerCase(), color: sys.color, ...positions[i] }));

const HUB = { x: 500, y: 280 };

export function SystemMap() {
  return (
    <div className="relative">
      <svg viewBox="0 -40 1000 660" className="h-auto w-full" role="img" aria-label="Diagram: five growth pillars connected around end-to-end growth, on top of the Intelligence Layer">
        <defs>
          <radialGradient id="hubGlow">
            <stop offset="0%" stopColor="#5EF2E3" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#5EF2E3" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* rotating orbit rings */}
        <g style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }} className="animate-spin-slow">
          <circle cx={HUB.x} cy={HUB.y} r="170" fill="none" stroke="#5EF2E3" strokeOpacity="0.18" strokeDasharray="2 10" />
        </g>
        <g style={{ transformOrigin: `${HUB.x}px ${HUB.y}px` }} className="animate-spin-slower">
          <circle cx={HUB.x} cy={HUB.y} r="230" fill="none" stroke="#8B7CFF" strokeOpacity="0.16" strokeDasharray="1 14" />
        </g>

        {nodes.map((n, i) => {
          const id = `p${i}`;
          const d = `M${n.x},${n.y} C${(n.x + HUB.x) / 2},${n.y} ${(n.x + HUB.x) / 2},${HUB.y} ${HUB.x},${HUB.y}`;
          const hex = splash[n.color].hex;
          return (
            <g key={n.label}>
              <path id={id} d={d} fill="none" stroke={hex} strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 8" className="animate-flow" />
              {/* traveling signals: inbound to the hub and back out */}
              {[0, 1.3].map((delay) => (
                <circle key={delay} r="4.5" fill={hex}>
                  <animateMotion dur="2.6s" begin={`${delay + i * 0.35}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
                    <mpath href={`#${id}`} />
                  </animateMotion>
                  <animate attributeName="opacity" values="0;1;1;0" dur="2.6s" begin={`${delay + i * 0.35}s`} repeatCount="indefinite" />
                </circle>
              ))}
              <circle r="3" fill="#fff" opacity="0.8">
                <animateMotion dur="3.4s" begin={`${i * 0.5}s`} repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                  <mpath href={`#${id}`} />
                </animateMotion>
              </circle>

              {/* node */}
              <g>
                <circle cx={n.x} cy={n.y} r="34" fill={hex} opacity="0.12">
                  <animate attributeName="r" values="30;40;30" dur="3s" begin={`${i * 0.4}s`} repeatCount="indefinite" />
                </circle>
                <circle cx={n.x} cy={n.y} r="15" fill={hex} />
                <text x={n.x} y={n.y + 4.5} textAnchor="middle" fill="#04161A" fontSize="12" fontWeight="700">
                  {n.n}
                </text>
                <text x={n.x} y={n.y < HUB.y ? n.y - 46 : n.y + 58} textAnchor="middle" fill="#fff" fontSize="22" fontFamily="var(--font-display), serif">
                  {n.label}
                </text>
                <text
                  x={n.x}
                  y={n.y < HUB.y ? n.y - 26 : n.y + 78}
                  textAnchor="middle"
                  fill="#fff"
                  fillOpacity="0.5"
                  fontSize="13"
                  fontFamily="var(--font-mono), monospace"
                >
                  {n.sub}
                </text>
              </g>
            </g>
          );
        })}

        {/* hub */}
        <circle cx={HUB.x} cy={HUB.y} r="150" fill="url(#hubGlow)">
          <animate attributeName="r" values="130;160;130" dur="4s" repeatCount="indefinite" />
        </circle>
        <circle cx={HUB.x} cy={HUB.y} r="92" fill="#061F23" stroke="#5EF2E3" strokeWidth="2" />
        <text x={HUB.x} y={HUB.y - 6} textAnchor="middle" fill="#5EF2E3" fontSize="11.5" fontFamily="var(--font-mono), monospace" letterSpacing="1.2">
          GROWTH ARCHITECTS
        </text>
        <text x={HUB.x} y={HUB.y + 20} textAnchor="middle" fill="#fff" fontSize="21" fontFamily="var(--font-display), serif" fontStyle="italic">
          End-to-end growth
        </text>
      </svg>
      <div className="mt-4 rounded-2xl border border-glow/25 bg-abyss-2/80 p-4 sm:p-5">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-glow">
          {intelligenceLayer.name} · {intelligenceLayer.tagline}
        </p>
        <ol className="mt-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-2 text-sm text-white/80">
          {intelligenceLayer.steps.map((step, i) => (
            <li key={step.name} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true" className="text-glow/60">→</span>}
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{step.name}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
