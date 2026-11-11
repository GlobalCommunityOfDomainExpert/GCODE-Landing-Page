import Link from "next/link";
import type { ReactNode } from "react";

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
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      <span aria-hidden="true">/</span>
      <span>{label}</span>
    </nav>
  );
}

/** Two-column hero used at the top of every inner page. Wrap the accent part of `title` in <span>. */
export default function PageHero({ crumb, kicker, title, lead, actions, visual, extra }: Props) {
  return (
    <section className="ph" id="top">
      <div className="wrap ph__inner">
        <div className="ph__copy">
          <Crumbs label={crumb} />
          <p className="kicker reveal">{kicker}</p>
          <h1 className="reveal">{title}</h1>
          <p className="ph__lead reveal">{lead}</p>
          <div className="hero__actions reveal">{actions}</div>
          {extra}
        </div>
        <div className="ph__visual reveal">{visual}</div>
      </div>
    </section>
  );
}
