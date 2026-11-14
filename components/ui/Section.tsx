import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type Tone = "tint" | "dark";

type Props = {
  children: ReactNode;
  /** "tint": white band with borders; "dark": navy band. Cards inside adapt via group-data-[tone=…]/sec. */
  tone?: Tone;
  /** No vertical padding; pulls up over the previous section (used for fact bars under a hero) */
  tight?: boolean;
  className?: string;
  id?: string;
};

const TONE: Record<Tone, string> = {
  tint: "border-y border-line bg-white",
  dark: "bg-navy-deep bg-[radial-gradient(circle_at_15%_0%,var(--color-navy-glow),transparent_45%)] text-white",
};

/** Standard full-width page section with a centred content wrapper. */
export default function Section({ children, tone, tight, className, id }: Props) {
  return (
    <section
      id={id}
      data-tone={tone}
      className={cn(
        "group/sec py-28 upto-720:py-20",
        tone && TONE[tone],
        tight && "relative z-[2] -mt-10 py-0 upto-720:-mt-7 upto-720:py-0",
        className,
      )}
    >
      <div className="wrap">{children}</div>
    </section>
  );
}
