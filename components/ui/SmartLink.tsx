import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode };

/** Uses next/link for internal routes ("/..."), a plain <a> for external, mailto and hash links. */
export default function SmartLink({ href, children, ...rest }: Props) {
  if (href.startsWith("/")) {
    return <Link href={href} {...rest}>{children}</Link>;
  }
  return <a href={href} {...rest}>{children}</a>;
}
