import type { ReactNode } from "react";

/** Bulleted list with red check marks. */
export default function Ticks({ items }: { items: ReactNode[] }) {
  return (
    <ul className="ticks">
      {items.map((it, i) => <li key={i}>{it}</li>)}
    </ul>
  );
}
