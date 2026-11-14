import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Chapter } from "./Labels";

type Props = {
  /** Small label above the heading */
  chapter: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
  /** Light chapter label for dark sections */
  light?: boolean;
};

/** Section heading block: chapter label, h2 and optional intro paragraph. Turns white inside a dark <Section>. */
export default function SectionHead({ chapter, title, text, center = true, light }: Props) {
  return (
    <div className={cn("reveal mb-14", center && "mx-auto flex max-w-[680px] flex-col items-center gap-4 text-center")}>
      {/* Head chapters are larger and muted, unlike the red chapter labels elsewhere */}
      <Chapter light={light} className={cn("text-[17px] text-ink-2 group-data-[tone=dark]/sec:text-white/70", center && "mb-0")}>{chapter}</Chapter>
      <h2 className="text-[clamp(32px,4vw,48px)] group-data-[tone=dark]/sec:text-white">{title}</h2>
      {text && <p className="max-w-[620px] text-[17px] text-ink-2 group-data-[tone=dark]/sec:text-white/70">{text}</p>}
    </div>
  );
}
