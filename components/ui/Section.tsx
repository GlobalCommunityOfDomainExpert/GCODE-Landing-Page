import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  /** Modifier classes, e.g. "sec--tint", "sec--tight", "sec--dark" */
  className?: string;
  id?: string;
};

/** Standard full-width page section with a centred content wrapper. */
export default function Section({ children, className, id }: Props) {
  return (
    <section className={`sec${className ? ` ${className}` : ""}`} id={id}>
      <div className="wrap">{children}</div>
    </section>
  );
}
