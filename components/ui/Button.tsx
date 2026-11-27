import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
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

const KIND: Record<ButtonKind, string> = {
  navy: "bg-navy text-white hover:bg-navy-2",
  red: "bg-red text-white shadow-[0_8px_18px_-10px_rgba(200,50,60,.7)] hover:bg-red-hover",
  line: "bg-transparent text-navy border-line-2 hover:border-navy",
  white: "bg-white text-navy hover:bg-[#e9eef3]",
};

const SIZE = {
  sm: "px-4 py-2.5 text-[14px]",
  md: "px-[22px] py-[13px] text-[15px]",
  lg: "px-[26px] py-4 text-[16px]",
};

/** Button class names, for elements that aren't links (e.g. inside a <form>). */
export const buttonClass = (kind: ButtonKind = "navy", size: keyof typeof SIZE = "lg", className?: string) => cn(
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-[10px] border-[1.5px] border-transparent font-sans font-semibold",
  "transition-[background-color,color,border-color,translate] duration-200 ease-brand hover:-translate-y-px",
  // leading-none must come after the font size: tailwind-merge drops a line-height that precedes a font-size class
  KIND[kind], SIZE[size], "leading-none", className,
);

/** Link styled as a button: <Button href="/about-events" kind="red" arrow>Explore</Button> */
export default function Button({ href, children, kind = "navy", size = "lg", arrow, block, className, tabIndex }: Props) {
  return (
    <SmartLink className={buttonClass(kind, size, cn(block && "w-full", className))} href={href} tabIndex={tabIndex}>
      {children}
      {arrow && <> <span aria-hidden="true">→</span></>}
    </SmartLink>
  );
}
