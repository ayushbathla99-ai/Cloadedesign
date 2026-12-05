import type { SplashColor } from "@/lib/site";

// Gennie, the GrowthGennie mascot: a friendly genie made from the same Aqua Splash smoke
// swirl as the "g" in the logo. The body never changes; each pillar hands Gennie its own
// tool and sparkle colour (the pillar's colour on the site). No tool = the whole system.

export type GenniePose = "wave" | "think" | "cheer" | "idle";
export type GennieTool = "none" | "blueprint" | "gear" | "magnet" | "nodes" | "brush";

/** Which tool each pillar hands Gennie, and what it means. */
export const pillarGennie: Record<string, { tool: GennieTool; label: string; line: string }> = {
  "revenue-architecture": { tool: "blueprint", label: "a blueprint", line: "Plans the system before anything gets built." },
  "revenue-operations": { tool: "gear", label: "a gear", line: "Keeps the CRM, data and routing running clean." },
  "demand-generation": { tool: "magnet", label: "a magnet", line: "Pulls the right buyers in, at the right moment." },
  "agentic-operations": { tool: "nodes", label: "connected agents", line: "Connects agents and workflows, with people approving." },
  "gennie-studio": { tool: "brush", label: "a brush", line: "Designs the brand, site and content that sell." },
};

const accents: Record<SplashColor, [string, string]> = {
  aqua: ["#85CED1", "#0E5E66"],
  violet: ["#B8A9F5", "#5A48C8"],
  coral: ["#FF8A7A", "#B8402F"],
  lime: ["#C6EB8A", "#4A7012"],
  sun: ["#FFD27A", "#93640A"],
  luminous: ["#9DB4FF", "#2E4FD8"],
};

const star = (x: number, y: number, s: number) =>
  `M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s} Z`;

const down = {
  armL: "M66 134 C56 142 52 152 56 162",
  handL: [57, 166],
  armR: "M134 134 C144 142 148 152 144 162",
  handR: [143, 166],
};

const poses = {
  wave: { armL: "M66 132 C52 128 44 116 44 100", handL: [44, 95], armR: down.armR, handR: down.handR, eye: [82, 118, 88], mouth: "M88 106 Q100 116 112 106", open: false, happy: false, sparks: [star(28, 76, 9), star(160, 46, 6), star(170, 120, 5)] },
  think: { armL: down.armL, handL: down.handL, armR: "M134 132 C150 128 146 116 128 116", handR: [124, 117], eye: [86, 120, 84], mouth: "M94 110 Q101 107 108 111", open: false, happy: false, sparks: [star(158, 40, 9), star(176, 62, 5), star(36, 60, 4)] },
  cheer: { armL: "M66 130 C50 122 42 104 46 86", handL: [46, 81], armR: "M134 130 C150 122 158 104 154 86", handR: [154, 81], eye: [82, 118, 88], mouth: "M88 104 Q100 124 112 104 Z", open: true, happy: true, sparks: [star(26, 48, 9), star(176, 44, 8), star(100, 8, 7)] },
  idle: { ...down, eye: [82, 118, 88], mouth: "M90 107 Q100 114 110 107", open: false, happy: false, sparks: [star(160, 50, 6), star(36, 70, 5), ""] },
} as const;

function Tool({ tool, a, ink }: { tool: GennieTool; a: string; ink: string }) {
  switch (tool) {
    case "blueprint":
      return (
        <g>
          <rect x="10" y="52" width="40" height="30" rx="4" fill={a} stroke={ink} strokeWidth="2.5" />
          <path d="M18 62 H42 M18 71 H34 M30 56 V78" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" />
          <circle cx="10" cy="67" r="5" fill={ink} />
        </g>
      );
    case "gear":
      return (
        <g>
          <circle cx="32" cy="68" r="15" fill="none" stroke={ink} strokeWidth="8" strokeDasharray="5.9 5.9" />
          <circle cx="32" cy="68" r="12" fill={a} stroke={ink} strokeWidth="2.5" />
          <circle cx="32" cy="68" r="4.5" fill="#fff" />
        </g>
      );
    case "magnet":
      return (
        <g>
          <path d="M20 52 V70 A12 12 0 0 0 44 70 V52" fill="none" stroke={a} strokeWidth="10" />
          <path d="M15 52 H25 M39 52 H49" stroke="#fff" strokeWidth="5" />
          <path d="M14 40 L18 46 M32 34 V42 M50 40 L46 46" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        </g>
      );
    case "nodes":
      return (
        <g>
          <path d="M18 58 L46 54 L32 82 Z" fill="none" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="18" cy="58" r="7" fill={a} stroke={ink} strokeWidth="2.5" />
          <circle cx="46" cy="54" r="7" fill={a} stroke={ink} strokeWidth="2.5" />
          <circle cx="32" cy="82" r="7" fill={ink} />
        </g>
      );
    case "brush":
      return (
        <g>
          <path d="M30 92 L50 60" stroke={ink} strokeWidth="6" strokeLinecap="round" />
          <path d="M48 62 L56 50" stroke="#c9d3d6" strokeWidth="8" strokeLinecap="round" />
          <path d="M54 52 C58 42 66 38 70 32 C70 42 66 52 58 56 Z" fill={a} stroke={ink} strokeWidth="2" strokeLinejoin="round" />
        </g>
      );
    default:
      return null;
  }
}

export function Gennie({
  pose = "wave",
  tool = "none",
  color = "aqua",
  size = 160,
  float = false,
  className = "",
  title,
}: {
  pose?: GenniePose;
  tool?: GennieTool;
  color?: SplashColor;
  size?: number;
  float?: boolean;
  className?: string;
  /** Accessible name; omit for decorative use. */
  title?: string;
}) {
  const p = poses[pose];
  const [a, ink] = accents[color];
  const eyes = p.eye;
  return (
    <svg
      width={size}
      height={Math.round(size * 1.2)}
      viewBox="0 0 200 240"
      className={`overflow-visible ${float ? "gennie-float" : ""} ${className}`}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {/* smoke tail curling into the logo's g */}
      <path d="M100 126 C104 166 70 172 70 198" fill="none" stroke="#85CED1" strokeWidth="32" strokeLinecap="round" />
      <path d="M70 198 C72 224 116 230 134 210" fill="none" stroke="#4f9fa5" strokeWidth="21" strokeLinecap="round" />
      <path d="M134 210 C143 197 135 185 123 189" fill="none" stroke="#0E5E66" strokeWidth="11" strokeLinecap="round" />
      {/* arms */}
      <path d={p.armL} fill="none" stroke="#5fb3b8" strokeWidth="10" strokeLinecap="round" />
      <path d={p.armR} fill="none" stroke="#5fb3b8" strokeWidth="10" strokeLinecap="round" />
      <circle cx={p.handL[0]} cy={p.handL[1]} r="8" fill="#85CED1" />
      <circle cx={p.handR[0]} cy={p.handR[1]} r="8" fill="#85CED1" />
      {/* topknot: the logo's flick */}
      <path d="M100 40 C98 23 108 10 125 12 C117 17 115 25 120 31" fill="none" stroke="#0E5E66" strokeWidth="7" strokeLinecap="round" />
      {/* head */}
      <circle cx="100" cy="88" r="50" fill="#6fbfc3" />
      <circle cx="94" cy="80" r="42" fill="#9ad8db" />
      <ellipse cx="80" cy="64" rx="15" ry="8" fill="#fff" opacity="0.6" transform="rotate(-28 80 64)" />
      <circle cx="72" cy="103" r="6.5" fill="#FF8A7A" opacity="0.5" />
      <circle cx="128" cy="103" r="6.5" fill="#FF8A7A" opacity="0.5" />
      {p.happy ? (
        <g fill="none" stroke="#0b2a30" strokeWidth="4.5" strokeLinecap="round">
          <path d="M74 91 Q81 81 88 91" />
          <path d="M112 91 Q119 81 126 91" />
        </g>
      ) : (
        <g>
          <ellipse cx={eyes[0]} cy={eyes[2]} rx="6.5" ry="8.5" fill="#0b2a30" />
          <ellipse cx={eyes[1]} cy={eyes[2]} rx="6.5" ry="8.5" fill="#0b2a30" />
          <circle cx={eyes[0] + 2} cy={eyes[2] - 3} r="2.3" fill="#fff" />
          <circle cx={eyes[1] + 2} cy={eyes[2] - 3} r="2.3" fill="#fff" />
        </g>
      )}
      <path d={p.mouth} fill={p.open ? "#0b2a30" : "none"} stroke="#0b2a30" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      {/* sparkles in the pillar colour: the AI doing the work */}
      <path d={p.sparks[0]} fill={ink} />
      <path d={p.sparks[1]} fill={a} />
      {pose === "cheer" && <path d={p.sparks[2]} fill="#FF8A7A" />}
      {pose !== "cheer" && p.sparks[2] && <path d={p.sparks[2]} fill={a} opacity="0.7" />}
      <Tool tool={tool} a={a} ink={ink} />
    </svg>
  );
}
