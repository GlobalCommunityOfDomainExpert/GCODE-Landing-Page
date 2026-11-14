import type { ReactNode } from "react";

/** Bulleted list with red check marks. */
export default function Ticks({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-5 grid gap-2.5">
      {items.map((it, i) => (
        <li key={i} className="relative pl-[30px] text-[15px] text-ink before:absolute before:left-0 before:top-0.5 before:size-5 before:rounded-full before:bg-red-soft before:bg-(image:--check-red) before:bg-[length:11px] before:bg-center before:bg-no-repeat before:content-['']">
          {it}
        </li>
      ))}
    </ul>
  );
}
