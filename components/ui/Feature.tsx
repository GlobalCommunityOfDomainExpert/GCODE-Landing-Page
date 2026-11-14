import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import Ticks from "./Ticks";

type Props = {
  num: string;
  title: ReactNode;
  text: ReactNode;
  bullets: ReactNode[];
  visual: ReactNode;
  /** Put the visual on the left */
  flip?: boolean;
};

/** Numbered feature row: copy with tick list on one side, a visual on the other. Consecutive rows get a divider. */
export default function Feature({ num, title, text, bullets, visual, flip }: Props) {
  return (
    <div className={cn(
      "grid items-center gap-[72px] border-line py-12 [&+&]:border-t upto-960:grid-cols-1 upto-960:gap-8 upto-960:py-9",
      flip ? "grid-cols-[1.1fr_0.9fr]" : "grid-cols-[0.9fr_1.1fr]",
    )}>
      <div className={cn("reveal", flip && "order-2 upto-960:order-none")}>
        <span className="mb-[18px] inline-grid size-11 place-items-center rounded-xl bg-red-soft font-display font-bold text-red">{num}</span>
        <h3 className="mb-3 text-[clamp(24px,2.4vw,32px)]">{title}</h3>
        <p className="text-[16.5px] text-ink-2">{text}</p>
        <Ticks items={bullets} />
      </div>
      <div className="reveal flex justify-center">{visual}</div>
    </div>
  );
}
