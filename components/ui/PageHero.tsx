import Link from "next/link";
import type { ReactNode } from "react";
import { homeFor } from "@/lib/site";
import { Kicker } from "./Labels";

type Props = {
  /** Breadcrumb label for the current page */
  crumb: string;
  kicker: ReactNode;
  title: ReactNode;
  lead: ReactNode;
  actions: ReactNode;
  visual: ReactNode;
  extra?: ReactNode;
};

export function Crumbs({ label }: { label: string }) {
  return (
    <nav className="mb-[22px] flex items-center gap-2 text-[13px] text-ink-2" aria-label="Breadcrumb">
      {/* ?via= keeps signed-in readers on the home page instead of their Advisory dashboard (proxy.ts); signed-out it changes nothing. */}
      <Link href={homeFor(true)} className="hover:text-red">Home</Link>
      <span aria-hidden="true" className="opacity-50">/</span>
      <span>{label}</span>
    </nav>
  );
}

/** Row of call-to-action buttons; buttons go full width on small phones. */
export function Actions({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mt-8 flex flex-wrap gap-3 upto-480:*:flex-[1_1_100%] ${className}`}>{children}</div>;
}

/** Two-column hero used at the top of every inner page. Wrap the accent part of `title` in <span>. */
export default function PageHero({ crumb, kicker, title, lead, actions, visual, extra }: Props) {
  return (
    <section className="border-b border-line bg-[linear-gradient(180deg,#fff_0%,var(--color-page)_100%)] pb-24 pt-14 upto-960:pb-16 upto-960:pt-8" id="top">
      <div className="wrap grid grid-cols-[1fr_1.05fr] items-center gap-16 upto-960:grid-cols-1 upto-960:gap-10">
        <div>
          <Crumbs label={crumb} />
          <Kicker className="reveal">{kicker}</Kicker>
          <h1 className="reveal mb-5 mt-[18px] text-[clamp(38px,4.6vw,62px)] font-extrabold leading-[1.04] [&_span]:text-red">{title}</h1>
          <p className="reveal max-w-[560px] text-[clamp(16px,1.3vw,18.5px)] text-ink-2">{lead}</p>
          <Actions className="reveal">{actions}</Actions>
          {extra}
        </div>
        <div className="reveal relative">{visual}</div>
      </div>
    </section>
  );
}
