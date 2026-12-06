/**
 * Shape marker used instead of 01/02/03 list numbers.
 * Each index gets its own glyph so items stay distinguishable without counting.
 * Sizes with the surrounding font-size (1em) and colours with currentColor.
 */
const v = { vectorEffect: "non-scaling-stroke" as const };
const shapes = [
  <circle key="c" {...v} cx="12" cy="12" r="8" />,
  <path key="d" {...v} d="M12 3.5 20.5 12 12 20.5 3.5 12Z" />,
  <path key="t" {...v} d="M12 4 20.5 19H3.5Z" />,
  <rect key="s" {...v} x="5" y="5" width="14" height="14" rx="2" />,
  <path key="x" {...v} d="M12 4v16M4 12h16" />,
  <path key="h" {...v} d="M12 4a8 8 0 1 0 0 16Z M12 4a8 8 0 0 1 0 16" />,
];

export default function Mark({ i, filled = false, className = "" }: { i: number; filled?: boolean; className?: string }) {
  const n = ((i % shapes.length) + shapes.length) % shapes.length;
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      aria-hidden
      className={`inline-block shrink-0 align-[-0.125em] ${className}`}
      fill={filled && n !== 4 ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinejoin="round"
      strokeLinecap="round"
      style={{ overflow: "visible" }}
    >
      {shapes[n]}
    </svg>
  );
}
