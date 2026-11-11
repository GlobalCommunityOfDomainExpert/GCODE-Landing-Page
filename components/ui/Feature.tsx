import type { ReactNode } from "react";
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

/** Numbered feature row: copy with tick list on one side, a visual on the other. */
export default function Feature({ num, title, text, bullets, visual, flip }: Props) {
  return (
    <div className={`feat${flip ? " feat--flip" : ""}`}>
      <div className="feat__copy reveal">
        <span className="feat__n">{num}</span>
        <h3>{title}</h3>
        <p>{text}</p>
        <Ticks items={bullets} />
      </div>
      <div className="feat__visual reveal">{visual}</div>
    </div>
  );
}
