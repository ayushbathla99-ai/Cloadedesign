import Link from "next/link";
import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

type Tone = "dark" | "light" | "aqua";

const toneClasses: Record<Tone, string> = {
  dark: "bg-abyss text-white",
  light: "bg-mist text-ink",
  aqua: "bg-light-aqua text-ink",
};

export function Section({
  children,
  tone = "light",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`relative py-20 sm:py-28 ${toneClasses[tone]} ${className}`}>
      {children}
    </section>
  );
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <p
      className={`mb-5 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.18em] ${
        dark ? "text-glow" : "text-aqua-700"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dark ? "bg-glow" : "bg-aqua"}`} />
      {children}
    </p>
  );
}

export function Heading({
  children,
  as: Tag = "h2",
  className = "",
}: {
  children: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  const size =
    Tag === "h1"
      ? "text-5xl sm:text-6xl lg:text-7xl"
      : Tag === "h2"
        ? "text-4xl sm:text-5xl"
        : "text-2xl sm:text-3xl";
  return <Tag className={`font-semibold tracking-[-0.03em] leading-[1.04] ${size} ${className}`}>{children}</Tag>;
}

/** Italic serif accent word inside a heading. */
export function Accent({ children, glow = false }: { children: ReactNode; glow?: boolean }) {
  return <span className={`accent ${glow ? "text-glow" : "text-aqua-700"}`}>{children}</span>;
}

type ButtonVariant = "primary" | "ghost-dark" | "ghost-light";

const buttonClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-aqua text-abyss hover:bg-glow shadow-[0_0_0_1px_rgb(94_242_227/0.4),0_8px_30px_-8px_rgb(20_200_194/0.7)]",
  "ghost-dark": "border border-white/20 text-white hover:border-glow hover:text-glow",
  "ghost-light": "border border-ink/20 text-ink hover:border-aqua-700 hover:text-aqua-700",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 ${buttonClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

/** Marks content the owner must supply before launch. Visible dashed outline + label. */
export function Placeholder({ children, label = "Replace before launch" }: { children: ReactNode; label?: string }) {
  return (
    <span className="placeholder relative inline-block rounded">
      {children}
      <span className="absolute -top-3 right-0 rounded bg-amber-400 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-black">
        {label}
      </span>
    </span>
  );
}

export function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
