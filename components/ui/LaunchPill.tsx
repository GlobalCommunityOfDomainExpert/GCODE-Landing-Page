import type { ReactNode } from "react";

/** Pulsing status pill, e.g. "Launching end of November". `grey` for "Coming soon". */
export default function LaunchPill({ children, grey }: { children: ReactNode; grey?: boolean }) {
  return (
    <span className={`launch-pill${grey ? " launch-pill--grey" : ""}`}>
      <i></i>
      {children}
    </span>
  );
}
