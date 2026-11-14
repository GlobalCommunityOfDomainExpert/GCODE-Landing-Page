import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Title/description pair used by several grids. */
export type Item = { title: ReactNode; text: ReactNode };

const pad = (n: number) => String(n).padStart(2, "0");

/** On a tinted <Section> the cards switch to the page grey so they still stand out. */
const ON_TINT = "group-data-[tone=tint]/sec:bg-page";

const COLS = {
  2: "grid-cols-2 upto-600:grid-cols-1",
  3: "grid-cols-3 upto-960:grid-cols-2 upto-600:grid-cols-1",
  4: "grid-cols-4 upto-960:grid-cols-2 upto-600:grid-cols-1",
};

/** Grid of simple cards. */
export function Cards({ items, cols = 3 }: { items: Item[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={cn("grid gap-5", COLS[cols])}>
      {items.map((it, i) => (
        <article key={i} className={cn(
          "reveal rounded-card border border-line bg-card p-[30px] transition-[translate,box-shadow] duration-300 ease-brand hover:-translate-y-1 hover:shadow-[0_24px_48px_-30px_#1a2f3f55] [&_a]:font-semibold [&_a]:text-red",
          ON_TINT,
        )}>
          <h3 className="mb-2.5 text-[20px]">{it.title}</h3>
          <p className="text-[15px] text-ink-2">{it.text}</p>
        </article>
      ))}
    </div>
  );
}

/** Compact format tiles (bold name + short description) with a red accent bar. */
export function Formats({ items }: { items: Item[] }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-4">
      {items.map((it, i) => (
        <div key={i} className={cn(
          "reveal relative grid gap-1.5 overflow-hidden rounded-2xl border border-line bg-card px-6 py-[22px]",
          "before:absolute before:bottom-[18px] before:left-0 before:top-[18px] before:w-[3px] before:rounded-r-[3px] before:bg-red before:content-['']",
          ON_TINT,
        )}>
          <b className="font-display text-[19px] text-navy">{it.title}</b>
          <span className="text-[14.5px] text-ink-2">{it.text}</span>
        </div>
      ))}
    </div>
  );
}

/** Numbered horizontal steps. Adapts to tinted and dark sections. */
export function StepsRow({ items }: { items: Item[] }) {
  return (
    <ol className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
      {items.map((it, i) => (
        <li key={i} className={cn(
          "reveal relative rounded-[18px] border border-line bg-card p-7",
          ON_TINT, "group-data-[tone=dark]/sec:border-white/10 group-data-[tone=dark]/sec:bg-white/5",
        )}>
          <span className="mb-4 inline-grid size-10 place-items-center rounded-full border-[1.5px] border-red font-display font-bold text-red group-data-[tone=dark]/sec:border-pink group-data-[tone=dark]/sec:text-pink">{pad(i + 1)}</span>
          <h3 className="mb-2 text-[19px] group-data-[tone=dark]/sec:text-white">{it.title}</h3>
          <p className="text-[14.5px] text-ink-2 group-data-[tone=dark]/sec:text-white/68">{it.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Row of big-number facts. */
export function FactBar({ items }: { items: Item[] }) {
  return (
    <ul className="reveal grid grid-cols-4 overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_30px_60px_-36px_#1a2f3f66] upto-860:grid-cols-2">
      {items.map((it, i) => (
        <li key={i} className="grid gap-1 border-l border-line px-7 py-[26px] first:border-l-0 upto-860:nth-3:border-l-0 upto-860:nth-[n+3]:border-t">
          <b className="font-display text-[30px] font-bold leading-none tracking-[-0.03em] text-navy">{it.title}</b>
          <span className="text-[14px] text-ink-2">{it.text}</span>
        </li>
      ))}
    </ul>
  );
}

export type BenefitGroup = { title: ReactNode; bullets: ReactNode[] };

/** Numbered benefit groups with bullet lists. */
export function BenefitGroups({ groups }: { groups: BenefitGroup[] }) {
  return (
    <div className="grid grid-cols-3 gap-5 upto-960:grid-cols-2 upto-600:grid-cols-1">
      {groups.map((g, i) => (
        <article key={i} className="reveal rounded-[18px] border border-line bg-page p-7 [&_a]:font-semibold [&_a]:text-red">
          <span className="font-display text-[14px] font-bold text-red">{pad(i + 1)}</span>
          <h3 className="mb-3 mt-2 text-[19px]">{g.title}</h3>
          <ul className="grid gap-2">
            {g.bullets.map((b, j) => (
              <li key={j} className="relative pl-4 text-[14.5px] leading-normal text-ink-2 before:absolute before:left-0 before:top-[9px] before:size-1.5 before:rounded-full before:bg-red before:content-['']">{b}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
