import type { ReactNode } from "react";
import Ticks from "./Ticks";

/** Two side-by-side columns. */
export function Split({ children }: { children: ReactNode }) {
  return <div className="split">{children}</div>;
}

/** A split column: heading, tick list and a footer (link or button). `alt` uses the second colourway. */
export function SplitCol({ title, items, footer, alt }: { title: ReactNode; items: ReactNode[]; footer?: ReactNode; alt?: boolean }) {
  return (
    <div className={`split__col${alt ? " split__col--alt" : ""} reveal`}>
      <h3>{title}</h3>
      <Ticks items={items} />
      {footer}
    </div>
  );
}
