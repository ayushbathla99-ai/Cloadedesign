// Dual-tone icons for the six symptoms, in the order they appear in lib/home.ts.
// Light layer = Aqua Splash, dark layer = Deep Lagoon.
const A = "#85ced1";
const D = "#0e5e66";
const line = { fill: "none", stroke: D, strokeWidth: 3.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const icons = [
  // Tools without a system: blocks with a broken connection
  <>
    <rect x="6" y="6" width="22" height="22" rx="6" fill={A} />
    <rect x="36" y="36" width="22" height="22" rx="6" fill={D} />
    <circle cx="47" cy="17" r="11" fill={A} />
    <rect x="8" y="38" width="18" height="18" rx="5" {...line} strokeWidth="3" strokeDasharray="4.5 6" />
  </>,
  // Volume instead of signal: a pile of identical emails
  <>
    <rect x="16" y="8" width="42" height="28" rx="5" fill={A} opacity=".55" />
    <rect x="11" y="16" width="42" height="28" rx="5" fill={A} />
    <rect x="6" y="25" width="42" height="30" rx="5" fill={D} />
    <path d="m12 32 15 11 15-11" {...line} stroke="#fff" />
  </>,
  // Content without pipeline: a post whose trail leads nowhere
  <>
    <path d="M14 6h20l12 12v34a5 5 0 0 1-5 5H14a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5Z" fill={A} />
    <path d="M34 6l12 12H37a3 3 0 0 1-3-3Z" fill={D} />
    <path d="M18 27h14M18 36h9" {...line} />
    <circle cx="46" cy="46" r="13" fill={D} />
    <path d="m41 41 10 10M51 41 41 51" {...line} stroke="#fff" />
  </>,
  // AI as a side project: a chat bubble with the spark off to one side
  <>
    <path d="M12 18h30a7 7 0 0 1 7 7v16a7 7 0 0 1-7 7H26L14 58V48h-2a7 7 0 0 1-7-7V25a7 7 0 0 1 7-7Z" fill={A} />
    <path d="M17 29h13M17 38h20" {...line} />
    <path d="M49 3c1.4 8 3.6 10.200 11.500 11.500C52.600 15.800 50.400 18 49 26c-1.400-8-3.600-10.200-11.500-11.500C45.400 13.200 47.600 11 49 3Z" fill={D} />
  </>,
  // A CRM nobody trusts: a database with a warning
  <>
    <path d="M7 14v33c0 5 9 9 20 9s20-4 20-9V14Z" fill={A} />
    <ellipse cx="27" cy="14" rx="20" ry="8" fill={D} />
    <path d="M7 30c0 4 8 8 18 8" {...line} />
    <path d="M44.500 31.500 31.800 53.500A3 3 0 0 0 34.400 58h25.200a3 3 0 0 0 2.600-4.500L49.500 31.500a3 3 0 0 0-5 0Z" fill={D} stroke="#f3fbfb" strokeWidth="2.500" />
    <path d="M47 40v7M47 52.500v.1" {...line} stroke="#fff" />
  </>,
  // Growth tied to headcount: one more person for every step up
  <>
    <circle cx="44" cy="18" r="8" fill={A} />
    <path d="M30 56V44a14 14 0 0 1 28 0v12Z" fill={A} />
    <circle cx="23" cy="22" r="10" fill={D} />
    <path d="M6 58V51a17 17 0 0 1 34 0v7Z" fill={D} />
    <path d="M23 43v10M18 48h10" {...line} stroke="#fff" />
  </>,
];

export function SymptomIcon({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
      {icons[index]}
    </svg>
  );
}
