import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import Ticks from "./Ticks";

/** Two side-by-side columns. */
export function Split({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-6 upto-860:grid-cols-1">{children}</div>;
}

/** A split column: heading, tick list and a footer (link or button). `alt` uses the second colourway. */
export function SplitCol({ title, items, footer, alt }: { title: ReactNode; items: ReactNode[]; footer?: ReactNode; alt?: boolean }) {
  return (
    <div className={cn(
      "reveal rounded-[22px] border border-line bg-white p-9 upto-860:px-6 upto-860:py-7",
      alt ? "border-[#c8323c33]" : "group-data-[tone=tint]/sec:bg-page",
    )}>
      <h3 className="mb-1 text-[26px]">{title}</h3>
      <Ticks items={items} />
      {footer}
    </div>
  );
}
