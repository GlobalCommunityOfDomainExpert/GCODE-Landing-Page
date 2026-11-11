import type { ReactNode } from "react";

/** Title/description pair used by several grids. */
export type Item = { title: ReactNode; text: ReactNode };

const pad = (n: number) => String(n).padStart(2, "0");

/** Grid of simple cards. */
export function Cards({ items, cols = 3 }: { items: Item[]; cols?: 2 | 3 | 4 }) {
  return (
    <div className={`cards cards--${cols}`}>
      {items.map((it, i) => (
        <article key={i} className="card reveal">
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </article>
      ))}
    </div>
  );
}

/** Compact format tiles (bold name + short description). */
export function Formats({ items }: { items: Item[] }) {
  return (
    <div className="formats">
      {items.map((it, i) => (
        <div key={i} className="fmt reveal"><b>{it.title}</b><span>{it.text}</span></div>
      ))}
    </div>
  );
}

/** Numbered horizontal steps. */
export function StepsRow({ items }: { items: Item[] }) {
  return (
    <ol className="srow">
      {items.map((it, i) => (
        <li key={i} className="srow__item reveal">
          <span>{pad(i + 1)}</span>
          <h3>{it.title}</h3>
          <p>{it.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Row of big-number facts. */
export function FactBar({ items }: { items: Item[] }) {
  return (
    <ul className="factbar reveal">
      {items.map((it, i) => <li key={i}><b>{it.title}</b><span>{it.text}</span></li>)}
    </ul>
  );
}

export type BenefitGroup = { title: ReactNode; bullets: ReactNode[] };

/** Numbered benefit groups with bullet lists. */
export function BenefitGroups({ groups }: { groups: BenefitGroup[] }) {
  return (
    <div className="bgroups">
      {groups.map((g, i) => (
        <article key={i} className="bgroup reveal">
          <span className="bgroup__n">{pad(i + 1)}</span>
          <h3>{g.title}</h3>
          <ul>{g.bullets.map((b, j) => <li key={j}>{b}</li>)}</ul>
        </article>
      ))}
    </div>
  );
}
