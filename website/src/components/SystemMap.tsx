import { splash } from "@/lib/colors";
import type { SplashColor } from "@/lib/site";

// Animated hub-and-spoke map of the GTM system: every channel and data source
// feeds the CRM, and signals flow continuously along the connections.
// Pure SVG + SMIL so it animates without JavaScript.

const nodes: { label: string; sub: string; color: SplashColor; x: number; y: number }[] = [
  { label: "Signals", sub: "intent · hiring · funding", color: "violet", x: 120, y: 110 },
  { label: "Data", sub: "enrich · verify · research", color: "sun", x: 500, y: 50 },
  { label: "Outbound", sub: "email · LinkedIn", color: "coral", x: 880, y: 110 },
  { label: "ABM", sub: "target accounts", color: "sun", x: 880, y: 450 },
  { label: "Content", sub: "founder · SEO · AEO", color: "violet", x: 500, y: 510 },
  { label: "Analytics", sub: "attribution · insights", color: "lime", x: 120, y: 450 },
];

const HUB = { x: 500, y: 280 };

export function SystemMap() {
  return (
    <div className="relative">
      <svg viewBox="0 -40 1000 660" className="h-auto w-full" role="img" aria-label="Diagram: signals, data, outbound, ABM, content and analytics all connect to your CRM">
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
                <circle cx={n.x} cy={n.y} r="9" fill={hex} />
                <text x={n.x} y={n.y < HUB.y ? n.y - 46 : n.y + 58} textAnchor="middle" fill="#fff" fontSize="20" fontWeight="600">
                  {n.label}
                </text>
                <text
                  x={n.x}
                  y={n.y < HUB.y ? n.y - 26 : n.y + 78}
                  textAnchor="middle"
                  fill="#fff"
                  fillOpacity="0.5"
                  fontSize="13"
                  fontFamily="var(--font-geist-mono), monospace"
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
        <circle cx={HUB.x} cy={HUB.y} r="74" fill="#061F23" stroke="#5EF2E3" strokeWidth="2" />
        <text x={HUB.x} y={HUB.y - 6} textAnchor="middle" fill="#5EF2E3" fontSize="13" fontFamily="var(--font-geist-mono), monospace" letterSpacing="2">
          YOUR CRM
        </text>
        <text x={HUB.x} y={HUB.y + 20} textAnchor="middle" fill="#fff" fontSize="18" fontWeight="600">
          one source of truth
        </text>
      </svg>
    </div>
  );
}
