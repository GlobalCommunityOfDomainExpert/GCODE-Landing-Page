"use client";

import { useRef, type ReactNode } from "react";
import { EMAIL } from "@/lib/site";

export type FaqItem = { q: ReactNode; a: ReactNode };

type Props = {
  items: FaqItem[];
  chapter?: ReactNode;
  title?: ReactNode;
  intro?: ReactNode;
};

/** FAQ section. Only one answer stays open at a time. */
export default function Faq({
  items,
  chapter = "Questions",
  title = "Good to know",
  intro = <>Still curious? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>,
}: Props) {
  const refs = useRef<(HTMLDetailsElement | null)[]>([]);

  const onToggle = (i: number) => {
    if (!refs.current[i]?.open) return;
    refs.current.forEach((d, j) => { if (d && j !== i) d.open = false; });
  };

  return (
    <section className="faq wrap" id="faq">
      <div className="faq__side">
        <p className="chapter reveal">{chapter}</p>
        <h2 className="reveal">{title}</h2>
        <p className="reveal">{intro}</p>
      </div>
      <div className="faq__list">
        {items.map((it, i) => (
          <details key={i} className="reveal" ref={(el) => { refs.current[i] = el; }} onToggle={() => onToggle(i)}>
            <summary>{it.q}</summary>
            <p>{it.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
