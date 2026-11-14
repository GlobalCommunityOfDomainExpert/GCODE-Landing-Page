import type { ReactNode } from "react";
import Footer from "./Footer";

/** Shell for every inner page: main content plus a footer with a page-specific call to action. */
export default function SubPage({ children, ctaTitle, cta }: { children: ReactNode; ctaTitle: ReactNode; cta: ReactNode }) {
  return (
    <>
      {/* "sub" lets shared sections adapt to inner pages, e.g. <Faq> adds top padding via in-[.sub]: */}
      <main id="main" className="sub overflow-x-clip">{children}</main>
      <Footer
        top={
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-14 pt-[72px]">
            <h2 className="max-w-[640px] text-[clamp(28px,3.6vw,44px)] text-white">{ctaTitle}</h2>
            <div className="flex flex-wrap gap-3">{cta}</div>
          </div>
        }
      />
    </>
  );
}
