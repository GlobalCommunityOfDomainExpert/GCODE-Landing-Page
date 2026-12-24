import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { isProxiedPath } from "@/lib/site";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children: ReactNode };

/** Uses next/link for internal routes ("/..."), a plain <a> for external, mailto, hash and proxied (/events, /advisory) links. */
export default function SmartLink({ href, children, ...rest }: Props) {
  if (href.startsWith("/") && !isProxiedPath(href)) {
    return <Link href={href} {...rest}>{children}</Link>;
  }
  return <a href={href} {...rest}>{children}</a>;
}
