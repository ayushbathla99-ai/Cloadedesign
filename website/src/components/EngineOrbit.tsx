// Decorative hero visual: the GrowthGennie engine as a core with agents orbiting it.
// Pure SVG + CSS animation, so it renders on the server and costs no JS.

const inner = ["Research", "Create", "Distribute", "Measure"];
const outer = ["ICP", "Copy", "SEO/AEO", "Signals", "ABM", "CRM", "Grader", "Feedback"];
const outerColors = ["#5EF2E3", "#8B7CFF", "#FFC857", "#FF6F61", "#5EF2E3", "#B8F26A", "#8B7CFF", "#FF6F61"];
const innerColors = ["#5EF2E3", "#8B7CFF", "#FFC857", "#B8F26A"];

function ring(labels: string[], radius: number) {
  return labels.map((label, i) => {
    const angle = (i / labels.length) * Math.PI * 2 - Math.PI / 2;
    return { label, x: 250 + radius * Math.cos(angle), y: 250 + radius * Math.sin(angle) };
  });
}

export function EngineOrbit() {
  const innerNodes = ring(inner, 120);
  const outerNodes = ring(outer, 205);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]" aria-hidden="true">
      <div className="absolute inset-[18%] animate-pulse-glow rounded-full bg-aqua/20 blur-3xl" />
      <div className="absolute right-[8%] top-[10%] h-32 w-32 rounded-full bg-violet/25 blur-3xl" />
      <div className="absolute bottom-[8%] left-[10%] h-28 w-28 rounded-full bg-coral/20 blur-3xl" />

      <svg viewBox="0 0 500 500" className="relative h-full w-full">
        <defs>
          <radialGradient id="core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5EF2E3" />
            <stop offset="70%" stopColor="#14C8C2" />
            <stop offset="100%" stopColor="#0B7F7B" />
          </radialGradient>
        </defs>

        <circle cx="250" cy="250" r="120" fill="none" stroke="#5EF2E3" strokeOpacity="0.18" />
        <circle cx="250" cy="250" r="205" fill="none" stroke="#5EF2E3" strokeOpacity="0.12" strokeDasharray="2 6" />

        {/* data flowing from core to each inner node */}
        {innerNodes.map((n) => (
          <line
            key={`l-${n.label}`}
            x1="250"
            y1="250"
            x2={n.x}
            y2={n.y}
            stroke="#5EF2E3"
            strokeOpacity="0.5"
            strokeDasharray="4 8"
            className="animate-flow"
          />
        ))}

        <g className="origin-center animate-spin-slow" style={{ transformBox: "view-box" }}>
          {outerNodes.map((n, i) => (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r="5" fill={outerColors[i]} />
              <circle cx={n.x} cy={n.y} r="11" fill="none" stroke={outerColors[i]} strokeOpacity="0.4" />
            </g>
          ))}
        </g>

        {innerNodes.map((n, i) => (
          <g key={n.label}>
            <rect x={n.x - 46} y={n.y - 15} width="92" height="30" rx="15" fill="#061F23" stroke={innerColors[i]} strokeOpacity="0.6" />
            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontFamily="var(--font-geist-mono)" fill={innerColors[i]}>
              {n.label}
            </text>
          </g>
        ))}

        <circle cx="250" cy="250" r="48" fill="url(#core)" />
        <circle cx="250" cy="250" r="62" fill="none" stroke="#5EF2E3" strokeOpacity="0.4" />
        <text x="250" y="246" textAnchor="middle" fontSize="11" fontWeight="600" fill="#031417" fontFamily="var(--font-geist-mono)">
          ORCHESTRATOR
        </text>
        <text x="250" y="262" textAnchor="middle" fontSize="10" fill="#031417" fontFamily="var(--font-geist-mono)">
          16 agents
        </text>
      </svg>

      {/* floating status cards */}
      <div className="absolute left-0 top-[12%] hidden rounded-xl border border-white/10 bg-abyss-2/90 px-3.5 py-2.5 shadow-xl backdrop-blur sm:block">
        <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">Anti-Slop Grader</p>
        <p className="text-sm font-semibold text-white">
          Draft #214 <span className="text-lime">passed 8.6/10</span>
        </p>
      </div>
      <div className="absolute bottom-[10%] right-0 hidden rounded-xl border border-white/10 bg-abyss-2/90 px-3.5 py-2.5 shadow-xl backdrop-blur sm:block">
        <p className="font-mono text-[10px] uppercase tracking-wider text-white/50">Signal detected</p>
        <p className="text-sm font-semibold text-white">
          Target account hiring <span className="text-coral">VP Sales</span>
        </p>
        <p className="mt-1 text-[11px] text-white/50">Outreach drafted, awaiting your approval</p>
      </div>
    </div>
  );
}
