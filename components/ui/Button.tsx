import type { ReactNode } from "react";
import SmartLink from "./SmartLink";

export type ButtonKind = "navy" | "red" | "line" | "white";

type Props = {
  href: string;
  children: ReactNode;
  kind?: ButtonKind;
  size?: "sm" | "md" | "lg";
  arrow?: boolean;
  block?: boolean;
  className?: string;
  tabIndex?: number;
};

/** Link styled as a button: <Button href="/events" kind="red" arrow>Explore</Button> */
export default function Button({ href, children, kind = "navy", size = "lg", arrow, block, className, tabIndex }: Props) {
  const cls = ["btn", `btn--${kind}`, size !== "md" && `btn--${size}`, block && "btn--block", className].filter(Boolean).join(" ");
  return (
    <SmartLink className={cls} href={href} tabIndex={tabIndex}>
      {children}
      {arrow && <> <span aria-hidden="true">→</span></>}
    </SmartLink>
  );
}
