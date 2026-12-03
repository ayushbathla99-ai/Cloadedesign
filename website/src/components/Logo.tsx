import Link from "next/link";

/** GrowthGennie wordmark from the Figma design: ✦ spark + "Growth" + "Gennie". */
export function Logo({ dark = true }: { dark?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2" aria-label="GrowthGennie home">
      <span
        aria-hidden="true"
        className="text-gradient text-[1.6rem] leading-none transition-transform duration-500 group-hover:rotate-90"
      >
        ✦
      </span>
      <span className={`font-display text-[1.6rem] leading-none tracking-[-0.02em] ${dark ? "text-white" : "text-ink"}`}>
        Growth<span className={dark ? "text-glow" : "text-aqua-700"}>Gennie</span>
      </span>
    </Link>
  );
}
