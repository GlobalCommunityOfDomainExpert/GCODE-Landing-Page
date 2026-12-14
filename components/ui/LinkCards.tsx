import Link from "next/link";
import { AUDIENCES, NAV_AUDIENCES, OFFERINGS, icon, type NavItem } from "@/lib/site";

/** Icon + label + description card linking to another page. */
export function LinkCard({ item }: { item: NavItem }) {
  return (
    <Link className="reveal group/rel flex items-center gap-3.5 rounded-2xl border border-line bg-card px-[18px] py-4 transition-[border-color,translate] duration-[250ms] ease-brand hover:-translate-y-0.5 hover:border-red" href={item.href}>
      <img className="size-10 flex-none rounded-xl border border-line bg-white p-[7px]" src={icon(item.icon)} alt="" />
      <span className="grid min-w-0 leading-[1.35]">
        <b className="text-[15.5px] text-navy">{item.label}</b>
        <small className="text-[13px] text-ink-2">{item.desc}</small>
      </span>
      <i aria-hidden="true" className="ml-auto not-italic text-red transition-transform duration-200 ease-brand group-hover/rel:translate-x-1">→</i>
    </Link>
  );
}

export function LinkCardGrid({ items }: { items: NavItem[] }) {
  return (
    <div className="grid grid-cols-4 gap-3.5 upto-1080:grid-cols-2 upto-600:grid-cols-1">
      {items.map((it) => <LinkCard key={it.href} item={it} />)}
    </div>
  );
}

/** "More ways to get involved" block: lists sibling offerings or audiences, excluding the current page. */
export function Related({ current }: { current: string }) {
  const isAudience = AUDIENCES.some((a) => a.href === current);
  const pool = isAudience ? NAV_AUDIENCES : OFFERINGS;
  return (
    <section className="wrap pb-28 upto-600:pb-20">
      <h2 className="reveal mb-7 text-[clamp(26px,3vw,34px)]">{isAudience ? "GCODE for everyone else" : "More ways to get involved"}</h2>
      <LinkCardGrid items={pool.filter((o) => o.href !== current)} />
    </section>
  );
}
