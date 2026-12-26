import type { ReactNode } from "react";

/** Centred homepage section heading. The label links to its own section so it can be shared. */
export function SectionHead({
  id,
  label,
  title,
  size = "text-[clamp(2.4rem,5.6vw,5.6rem)]",
  children,
}: {
  id: string;
  label: string;
  title: ReactNode;
  size?: string;
  children?: ReactNode;
}) {
  return (
    <div data-reveal className="mx-auto max-w-[1200px] text-center">
      <a
        href={`#${id}`}
        className="inline-block py-1 font-mono text-xs uppercase tracking-[0.25em] text-aqua-700 underline decoration-aqua underline-offset-[6px] transition hover:decoration-aqua-700"
      >
        {label}
      </a>
      <h2 className={`mt-4 text-balance leading-[1.02] ${size}`}>{title}</h2>
      {children && <div className="mx-auto mt-6 max-w-[42rem] text-balance text-lg text-ink-soft">{children}</div>}
    </div>
  );
}
