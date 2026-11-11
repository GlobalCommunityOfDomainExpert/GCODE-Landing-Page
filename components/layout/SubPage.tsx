import type { ReactNode } from "react";
import Footer from "./Footer";

/** Shell for every inner page: main content plus a footer with a page-specific call to action. */
export default function SubPage({ children, ctaTitle, cta }: { children: ReactNode; ctaTitle: ReactNode; cta: ReactNode }) {
  return (
    <>
      <main id="main" className="sub">{children}</main>
      <Footer
        top={
          <div className="cta-mini">
            <h2>{ctaTitle}</h2>
            <div className="btn-row">{cta}</div>
          </div>
        }
      />
    </>
  );
}
