import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Bulleted list with red check marks. `light` for dark backgrounds. */
export default function Ticks({ items, light }: { items: ReactNode[]; light?: boolean }) {
  return (
    <ul className="mt-5 grid gap-2.5">
      {items.map((it, i) => (
        <li key={i} className={cn(
          "relative pl-[30px] text-[15px] text-ink before:absolute before:left-0 before:top-0.5 before:size-5 before:rounded-full before:bg-red-soft before:bg-(image:--check-red) before:bg-[length:11px] before:bg-center before:bg-no-repeat before:content-['']",
          light && "text-white/85 before:bg-white",
        )}>
          {it}
        </li>
      ))}
    </ul>
  );
}
