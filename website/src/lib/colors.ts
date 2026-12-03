import type { SplashColor } from "./site";

// Light Splash palette. `text` is for coloured text on light surfaces (readable),
// `textDark` the same on light (kept for older call sites), `hex` the fill colour.
// Full class strings so Tailwind can detect them at build time.
export const splash: Record<
  SplashColor,
  { text: string; textDark: string; textOnDark: string; bg: string; bgSoft: string; border: string; ring: string; dot: string; hex: string; ink: string }
> = {
  aqua: {
    text: "text-aqua-700",
    textDark: "text-aqua-700",
    textOnDark: "text-glow",
    bg: "bg-aqua",
    bgSoft: "bg-light-aqua",
    border: "border-aqua",
    ring: "shadow-[0_24px_50px_-24px_rgb(14_94_102/0.45)]",
    dot: "bg-aqua",
    hex: "#85CED1",
    ink: "#0E5E66",
  },
  violet: {
    text: "text-violet-ink",
    textDark: "text-violet-ink",
    textOnDark: "text-violet",
    bg: "bg-violet",
    bgSoft: "bg-violet-soft",
    border: "border-violet",
    ring: "shadow-[0_24px_50px_-24px_rgb(90_72_200/0.4)]",
    dot: "bg-violet",
    hex: "#B8A9F5",
    ink: "#5A48C8",
  },
  sun: {
    text: "text-sun-ink",
    textDark: "text-sun-ink",
    textOnDark: "text-sun",
    bg: "bg-sun",
    bgSoft: "bg-sun-soft",
    border: "border-sun",
    ring: "shadow-[0_24px_50px_-24px_rgb(147_100_10/0.4)]",
    dot: "bg-sun",
    hex: "#FFD27A",
    ink: "#93640A",
  },
  coral: {
    text: "text-coral-ink",
    textDark: "text-coral-ink",
    textOnDark: "text-coral",
    bg: "bg-coral",
    bgSoft: "bg-coral-soft",
    border: "border-coral",
    ring: "shadow-[0_24px_50px_-24px_rgb(184_64_47/0.4)]",
    dot: "bg-coral",
    hex: "#FF8A7A",
    ink: "#B8402F",
  },
  lime: {
    text: "text-lime-ink",
    textDark: "text-lime-ink",
    textOnDark: "text-lime",
    bg: "bg-lime",
    bgSoft: "bg-lime-soft",
    border: "border-lime",
    ring: "shadow-[0_24px_50px_-24px_rgb(74_112_18/0.4)]",
    dot: "bg-lime",
    hex: "#C6EB8A",
    ink: "#4A7012",
  },
  luminous: {
    text: "text-luminous-ink",
    textDark: "text-luminous-ink",
    textOnDark: "text-luminous",
    bg: "bg-luminous",
    bgSoft: "bg-luminous-soft",
    border: "border-luminous",
    ring: "shadow-[0_24px_50px_-24px_rgb(46_79_216/0.4)]",
    dot: "bg-luminous",
    hex: "#9DB4FF",
    ink: "#2E4FD8",
  },
};

export const splashCycle: SplashColor[] = ["aqua", "violet", "coral", "sun", "lime", "luminous"];
