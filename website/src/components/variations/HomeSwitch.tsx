import Link from "next/link";

const options = [
  ["/", "Current"],
  ["/home-record", "A · Record"],
  ["/home-in-line", "B · Into line"],
  ["/home-sentence", "C · Sentence"],
] as const;

/** Review-only switcher between homepage design variations. Remove once a direction is picked. */
export function HomeSwitch({ current }: { current: (typeof options)[number][0] }) {
  return (
    <nav
      aria-label="Homepage variations"
      className="fixed bottom-3 left-1/2 z-50 flex -translate-x-1/2 gap-0.5 rounded-full bg-ink p-1 text-xs font-semibold text-white shadow-[0_10px_30px_-10px_rgb(15_42_51/0.7)]"
    >
      {options.map(([href, label]) => (
        <Link
          key={href}
          href={href}
          aria-current={href === current ? "page" : undefined}
          className={`flex min-h-9 items-center whitespace-nowrap rounded-full px-3 transition sm:px-4 ${href === current ? "bg-aqua text-ink" : "hover:bg-white/10"}`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
