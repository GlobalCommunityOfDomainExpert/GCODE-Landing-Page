import Link from "next/link";
import { AUDIENCES, OFFERINGS, icon, type NavItem } from "@/lib/site";

/** Icon + label + description card linking to another page. */
export function LinkCard({ item }: { item: NavItem }) {
  return (
    <Link className="rel reveal" href={item.href}>
      <img src={icon(item.icon)} alt="" />
      <span><b>{item.label}</b><small>{item.desc}</small></span>
      <i aria-hidden="true">→</i>
    </Link>
  );
}

export function LinkCardGrid({ items }: { items: NavItem[] }) {
  return (
    <div className="rels rels--4">
      {items.map((it) => <LinkCard key={it.href} item={it} />)}
    </div>
  );
}

/** "More ways to get involved" block: lists sibling offerings or audiences, excluding the current page. */
export function Related({ current }: { current: string }) {
  const isAudience = AUDIENCES.some((a) => a.href === current);
  const pool = isAudience ? AUDIENCES : OFFERINGS;
  return (
    <section className="wrap related">
      <h2 className="reveal">{isAudience ? "GCODE for everyone else" : "More ways to get involved"}</h2>
      <LinkCardGrid items={pool.filter((o) => o.href !== current)} />
    </section>
  );
}
