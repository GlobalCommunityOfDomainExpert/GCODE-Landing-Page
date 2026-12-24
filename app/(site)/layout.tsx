import type { ReactNode } from "react";
import Header from "@/components/layout/Header";

/** Marketing pages: site header on top. The auth pages use their own full-page layout instead. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
    </>
  );
}
