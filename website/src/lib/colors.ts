import type { SplashColor } from "./site";

// Full class strings so Tailwind can detect them at build time.
export const splash: Record<
  SplashColor,
  { text: string; textDark: string; bg: string; bgSoft: string; border: string; ring: string; dot: string; hex: string }
> = {
  aqua: {
    text: "text-glow",
    textDark: "text-aqua-700",
    bg: "bg-aqua",
    bgSoft: "bg-light-aqua",
    border: "border-glow/60",
    ring: "shadow-[0_0_30px_-10px_rgb(94_242_227/0.7)]",
    dot: "bg-glow",
    hex: "#5EF2E3",
  },
  violet: {
    text: "text-violet",
    textDark: "text-violet",
    bg: "bg-violet",
    bgSoft: "bg-violet-soft",
    border: "border-violet/70",
    ring: "shadow-[0_0_30px_-10px_rgb(139_124_255/0.8)]",
    dot: "bg-violet",
    hex: "#8B7CFF",
  },
  sun: {
    text: "text-sun",
    textDark: "text-[#b7800f]",
    bg: "bg-sun",
    bgSoft: "bg-sun-soft",
    border: "border-sun/70",
    ring: "shadow-[0_0_30px_-10px_rgb(255_200_87/0.8)]",
    dot: "bg-sun",
    hex: "#FFC857",
  },
  coral: {
    text: "text-coral",
    textDark: "text-[#d9473a]",
    bg: "bg-coral",
    bgSoft: "bg-coral-soft",
    border: "border-coral/70",
    ring: "shadow-[0_0_30px_-10px_rgb(255_111_97/0.8)]",
    dot: "bg-coral",
    hex: "#FF6F61",
  },
  lime: {
    text: "text-lime",
    textDark: "text-[#4f7d12]",
    bg: "bg-lime",
    bgSoft: "bg-[#f1fcdf]",
    border: "border-lime/70",
    ring: "shadow-[0_0_30px_-10px_rgb(184_242_106/0.8)]",
    dot: "bg-lime",
    hex: "#B8F26A",
  },
};

export const splashCycle: SplashColor[] = ["aqua", "violet", "coral", "sun", "lime"];
