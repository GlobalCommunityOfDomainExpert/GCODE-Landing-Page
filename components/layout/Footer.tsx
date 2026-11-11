import Link from "next/link";
import type { ReactNode } from "react";
import { ADVISORY, APP, AUDIENCES, DIRECTORY, EMAIL, EVENTS_APP, NAV_OFFERINGS, SIGNIN, SIGNUP } from "@/lib/site";

/** Site footer. `top` is the page-specific block above the link grid (home chooser or sub-page CTA). */
export default function Footer({ top }: { top?: ReactNode }) {
  return (
    <footer className="footer" id="footer">
      <div className="wrap">
        {top}
        <div className="footer__grid">
          <div className="footer__brand">
            <span className="footer__logo"><img src="/assets/gcode-logo.png" alt="GCODE" width={111} height={48} /></span>
            <p>A global platform that connects domain experts, industry professionals and interns to collaborate, share expertise and drive innovation.</p>
            <address>1st Floor, SPD Plaza, Koramangala,<br />Bengaluru South, Karnataka 560034, India</address>
            <a href={`mailto:${EMAIL}`} className="footer__mail">{EMAIL}</a>
          </div>
          <div>
            <p className="footer__title">Offerings</p>
            {NAV_OFFERINGS.map((o) => <Link key={o.href} href={o.href}>{o.label}</Link>)}
          </div>
          <div>
            <p className="footer__title">GCODE for</p>
            {AUDIENCES.map((o) => <Link key={o.href} href={o.href}>{o.label}</Link>)}
          </div>
          <div>
            <p className="footer__title">Platforms</p>
            <a href={EVENTS_APP}>GCODE Events ↗</a>
            <a href={ADVISORY}>GCODE Advisory <em className="soon-tag">Nov</em></a>
            <a href={DIRECTORY}>Expert directory <em className="soon-tag">Soon</em></a>
            <a href={SIGNUP}>Register</a>
            <a href={SIGNIN}>Sign in</a>
          </div>
          <div>
            <p className="footer__title">About</p>
            <a href={`${APP}/privacy-policy`}>Privacy</a>
            <a href={`${APP}/terms-of-services`}>Terms of Service</a>
            <a href={`${APP}/cancellation-and-refunds-policy`}>Cancellation &amp; Refunds</a>
            <a href={`${APP}/shipping-and-delivery-policy`}>Shipping &amp; Delivery</a>
          </div>
        </div>
        <p className="footer__giant" aria-hidden="true">POWER IT UP</p>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} GCODE – Global Community of Domain Experts. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
