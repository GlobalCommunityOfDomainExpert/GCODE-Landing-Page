import type { ReactNode } from "react";

type Props = {
  /** Small label above the heading */
  chapter: ReactNode;
  title: ReactNode;
  text?: ReactNode;
  center?: boolean;
  /** Light chapter label for dark sections */
  light?: boolean;
};

/** Section heading block: chapter label, h2 and optional intro paragraph. */
export default function SectionHead({ chapter, title, text, center = true, light }: Props) {
  return (
    <div className={`head${center ? " head--center" : ""} reveal`}>
      <p className={`chapter${light ? " chapter--light" : ""}`}>{chapter}</p>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}
