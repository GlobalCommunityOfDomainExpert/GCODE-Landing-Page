import Link from "next/link";
import type { ReactNode } from "react";
import { ADVISORY, APP, AUDIENCES, DIRECTORY, EMAIL, EVENTS_APP, NAV_OFFERINGS, SIGNIN, SIGNUP } from "@/lib/site";

const LINK = "text-[14px] transition-colors duration-200 hover:text-white";
const TITLE = "mb-1 text-[14px] font-semibold text-white";
const COL = "grid content-start gap-[11px]";

function SoonTag({ children }: { children: ReactNode }) {
  return <em className="ml-1 rounded-[5px] bg-white/12 px-1.5 py-0.5 align-[1px] text-[10.5px] font-bold uppercase not-italic tracking-[.04em] text-pink">{children}</em>;
}

/** Site footer. `top` is the page-specific block above the link grid (home chooser or sub-page CTA). */
export default function Footer({ top }: { top?: ReactNode }) {
  return (
    <footer className="overflow-hidden bg-navy-deep text-white/72" id="footer">
      <div className="wrap">
        {top}
        <div className="grid grid-cols-[1.6fr_repeat(4,1fr)] gap-10 py-14 upto-960:grid-cols-2 upto-420:grid-cols-1">
          <div className="upto-960:col-span-full">
            <span className="mb-[18px] inline-block rounded-xl bg-white px-2.5 py-1.5"><img className="h-9 w-auto" src="/assets/gcode-logo.png" alt="GCODE" width={111} height={48} /></span>
            <p className="max-w-[320px] text-[14px]">A global platform that connects domain experts, industry professionals and interns to collaborate, share expertise and drive innovation.</p>
            <address className="mt-3.5 text-[13.5px] not-italic leading-[1.6]">1st Floor, SPD Plaza, Koramangala,<br />Bengaluru South, Karnataka 560034, India</address>
            <a href={`mailto:${EMAIL}`} className="mt-2.5 inline-block border-b border-red text-[14px] font-semibold text-white">{EMAIL}</a>
          </div>
          <div className={COL}>
            <p className={TITLE}>Offerings</p>
            {NAV_OFFERINGS.map((o) => <Link key={o.href} className={LINK} href={o.href}>{o.label}</Link>)}
          </div>
          <div className={COL}>
            <p className={TITLE}>GCODE for</p>
            {AUDIENCES.map((o) => <Link key={o.href} className={LINK} href={o.href}>{o.label}</Link>)}
          </div>
          <div className={COL}>
            <p className={TITLE}>Platforms</p>
            <a className={LINK} href={EVENTS_APP}>GCODE Events ↗</a>
            <a className={LINK} href={ADVISORY}>GCODE Advisory <SoonTag>Nov</SoonTag></a>
            <a className={LINK} href={DIRECTORY}>Expert directory <SoonTag>Soon</SoonTag></a>
            <a className={LINK} href={SIGNUP}>Register</a>
            <a className={LINK} href={SIGNIN}>Sign in</a>
          </div>
          <div className={COL}>
            <p className={TITLE}>About</p>
            <a className={LINK} href={`${APP}/privacy-policy`}>Privacy</a>
            <a className={LINK} href={`${APP}/terms-of-services`}>Terms of Service</a>
            <a className={LINK} href={`${APP}/cancellation-and-refunds-policy`}>Cancellation &amp; Refunds</a>
            <a className={LINK} href={`${APP}/shipping-and-delivery-policy`}>Shipping &amp; Delivery</a>
          </div>
        </div>
        <p className="-mb-1.5 mt-2 select-none whitespace-nowrap text-center font-display text-[clamp(56px,13.5vw,196px)] font-extrabold leading-[.85] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,.08)]" aria-hidden="true">POWER IT UP</p>
        <div className="border-t border-white/10 pb-7 pt-[22px] text-[13px]">
          <span>© {new Date().getFullYear()} GCODE – Global Community of Domain Experts. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
