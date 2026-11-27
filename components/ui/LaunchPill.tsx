import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Status pill with a dot. Default red pulses ("Launching …"), `live` is green and pulses ("Live now"), `grey` is static ("Coming soon"). */
export default function LaunchPill({ children, grey, live, className }: { children: ReactNode; grey?: boolean; live?: boolean; className?: string }) {
  return (
    <span data-pill className={cn(
      "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-semibold normal-case tracking-normal",
      grey ? "border-line-2 bg-[#1b30410a] text-ink-2"
        : live ? "border-[#29a35640] bg-[#29a3561a] text-[#1f8a47]"
        : "border-[#c8323c33] bg-red-soft text-red",
      className,
    )}>
      <i className={cn(
        "size-[7px] rounded-full bg-current",
        !grey && "animate-pulse-ring",
        live ? "shadow-[0_0_0_0_#29a35666]" : !grey && "shadow-[0_0_0_0_#c8323c66]",
      )}></i>
      {children}
    </span>
  );
}
