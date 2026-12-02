import Link from "next/link";

export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="GrowthGennie home">
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
        <defs>
          <linearGradient id="gg-logo" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5EF2E3" />
            <stop offset="1" stopColor="#0B7F7B" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="15" fill="none" stroke="url(#gg-logo)" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="5" fill="url(#gg-logo)" />
        <circle cx="16" cy="3.5" r="2" fill="#5EF2E3" />
        <circle cx="27" cy="21" r="2" fill="#14C8C2" />
        <circle cx="6" cy="23" r="2" fill="#0B7F7B" />
      </svg>
      <span className={`text-lg font-semibold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
        Growth<span className="accent text-aqua">Gennie</span>
      </span>
    </Link>
  );
}
