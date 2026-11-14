import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Pulsing status pill, e.g. "Launching end of November". `grey` for "Coming soon". */
export default function LaunchPill({ children, grey }: { children: ReactNode; grey?: boolean }) {
  return (
    <span data-pill className={cn(
      "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-semibold normal-case tracking-normal",
      grey ? "border-line-2 bg-[#1b30410a] text-ink-2" : "border-[#c8323c33] bg-red-soft text-red",
    )}>
      <i className={cn("size-[7px] rounded-full bg-current", !grey && "animate-pulse-ring shadow-[0_0_0_0_#c8323c66]")}></i>
      {children}
    </span>
  );
}
