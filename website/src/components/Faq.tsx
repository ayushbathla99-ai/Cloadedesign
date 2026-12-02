// Native <details> accordion: accessible, no JS, and readable by search and AI crawlers.
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => (
        <details key={item.q} className="group py-5" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {item.q}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-aqua-700 transition group-open:rotate-45 group-open:bg-aqua group-open:text-abyss">
              +
            </span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-ink-soft">{item.a}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
