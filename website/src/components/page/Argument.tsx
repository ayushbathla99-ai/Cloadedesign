import { Arrow } from "@/components/ui";
import { splash } from "@/lib/colors";
import type { SplashColor } from "@/lib/site";
import type { Argument } from "@/lib/content/arguments";
import { Label, Wrap } from "./blocks";

/** The page's argument: the problem the buyer recognises, why it persists, what we believe, and the next step. */
export function ArgumentSection({ arg, color }: { arg: Omit<Argument, "outcomes">; color: SplashColor }) {
  const c = splash[color];
  const rows = [
    { k: "Why it keeps happening", v: arg.why, strong: false },
    { k: "What we believe instead", v: arg.belief, strong: true },
  ];
  return (
    <section className="border-y border-ink/10 bg-white py-20 text-ink sm:py-28">
      <Wrap className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div data-reveal className="lg:col-span-5">
          <Label color={color}>What we keep seeing</Label>
          <p className="mt-6 font-display text-3xl leading-[1.15] tracking-[-0.01em] sm:text-4xl">&ldquo;{arg.problem}&rdquo;</p>
        </div>
        <div className="lg:col-span-7">
          {rows.map((r) => (
            <div key={r.k} data-reveal className="grid gap-2 border-t border-ink/10 py-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
              <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${c.text}`}>{r.k}</p>
              <p className={r.strong ? "text-xl font-semibold leading-snug" : "text-lg leading-relaxed text-ink-soft"}>{r.v}</p>
            </div>
          ))}
          <div data-reveal className={`mt-2 grid gap-4 rounded-3xl p-6 sm:grid-cols-[1fr_auto] sm:items-center sm:p-8 ${c.bgSoft}`}>
            <div>
              <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${c.text}`}>Your next step</p>
              <p className="mt-2 text-lg leading-snug">{arg.next}</p>
            </div>
            <a href="#book" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-aqua-700">
              Start here <Arrow />
            </a>
          </div>
        </div>
      </Wrap>
    </section>
  );
}
