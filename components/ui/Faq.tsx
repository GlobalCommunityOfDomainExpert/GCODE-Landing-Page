"use client";

import { useRef, type ReactNode } from "react";
import { EMAIL } from "@/lib/site";
import { cn } from "@/lib/cn";
import { Chapter } from "./Labels";

export type FaqItem = { q: ReactNode; a: ReactNode };

type Props = {
  items: FaqItem[];
  chapter?: ReactNode;
  title?: ReactNode;
  intro?: ReactNode;
  /** Extra classes, e.g. the home page's own padding */
  className?: string;
};

/** "+" icon drawn with two gradients; rotates into "×" when the item is open. */
const ICON = [
  "after:size-[30px] after:flex-none after:rounded-full after:border after:border-line-2 after:content-['']",
  "after:bg-[linear-gradient(var(--color-navy),var(--color-navy)),linear-gradient(var(--color-navy),var(--color-navy))] after:bg-[length:12px_1.5px,1.5px_12px] after:bg-center after:bg-no-repeat",
  "after:transition-[rotate,background-color] after:duration-300 after:ease-brand group-open/q:after:rotate-45 group-open/q:after:bg-red-soft",
].join(" ");

/** FAQ section. Only one answer stays open at a time. Gets extra top padding inside sub-pages (main.sub). */
export default function Faq({
  items,
  chapter = "Questions",
  title = "Good to know",
  intro = <>Still curious? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>,
  className,
}: Props) {
  const refs = useRef<(HTMLDetailsElement | null)[]>([]);

  const onToggle = (i: number) => {
    if (!refs.current[i]?.open) return;
    refs.current.forEach((d, j) => { if (d && j !== i) d.open = false; });
  };

  return (
    <section className={cn("wrap grid grid-cols-[0.8fr_1.2fr] items-start gap-[72px] pb-[120px] in-[.sub]:pt-28 upto-960:gap-7 upto-880:grid-cols-1 upto-720:pb-20 upto-720:in-[.sub]:pt-20", className)} id="faq">
      <div className="sticky top-[100px] upto-880:static [&_a]:font-semibold [&_a]:text-red">
        <Chapter className="reveal">{chapter}</Chapter>
        <h2 className="reveal mb-7 text-[clamp(32px,4vw,48px)]">{title}</h2>
        <p className="reveal mt-3.5 text-ink-2">{intro}</p>
      </div>
      <div className="border-t border-line-2">
        {items.map((it, i) => (
          <details key={i} className="reveal group/q border-b border-line-2" ref={(el) => { refs.current[i] = el; }} onToggle={() => onToggle(i)}>
            <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-[17px] font-semibold text-navy hover:text-red [&::-webkit-details-marker]:hidden ${ICON}`}>{it.q}</summary>
            <p className="max-w-[820px] pb-6 pr-12 text-ink-2 group-open/q:animate-drop [&_a]:font-medium [&_a]:text-red">{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
