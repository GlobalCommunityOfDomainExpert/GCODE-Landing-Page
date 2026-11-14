import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Small uppercase section label. A leading <span> renders as a numbered badge:
 * <Chapter><span>02</span> How it works</Chapter>
 */
export function Chapter({ children, light, className }: { children: ReactNode; light?: boolean; className?: string }) {
  return (
    <p className={cn(
      "mb-4 inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[.08em] text-red",
      "[&>span]:inline-grid [&>span]:h-6 [&>span]:min-w-[30px] [&>span]:place-items-center [&>span]:rounded-md [&>span]:border [&>span]:px-[7px] [&>span]:text-[12px] [&>span]:tracking-normal",
      light
        ? "text-pink [&>span]:border-white/16 [&>span]:bg-white/8 [&>span]:text-pink"
        : "[&>span]:border-[#c8323c33] [&>span]:bg-red-soft [&>span]:text-red",
      className,
    )}>
      {children}
    </p>
  );
}

/** Red uppercase line above a page title, with a short rule before it (hidden when it holds a LaunchPill). */
export function Kicker({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn(
      "inline-flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[.08em] text-red",
      "before:h-0.5 before:w-[22px] before:bg-current before:content-[''] has-data-pill:before:hidden",
      className,
    )}>
      {children}
    </p>
  );
}
