import Link from "next/link";
import genieG from "@/assets/genie-g.png";

/**
 * GrowthGennie wordmark from the Figma home page: "Growth" + genie-swirl "g" + "ennie".
 * Recoloured for the Light Splash palette (the original is navy + violet).
 */
export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="GrowthGennie home"
      className="group inline-flex items-center text-[1.55rem] leading-none tracking-[-0.01em]"
      style={{ fontFamily: "var(--font-logo), var(--font-sans)", fontWeight: 600 }}
    >
      <span className={dark ? "text-white" : "text-ink"}>Growth</span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={genieG.src}
        alt=""
        width={genieG.width}
        height={genieG.height}
        className="mx-[0.03em] h-[2em] w-auto -translate-y-[0.08em] transition-transform duration-500 group-hover:-rotate-6"
      />
      <span className={dark ? "text-glow" : "text-aqua-700"}>ennie</span>
    </Link>
  );
}
