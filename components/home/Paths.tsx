import Link from "next/link";
import { Button, SectionHead } from "@/components/ui";
import { cn } from "@/lib/cn";
import { TIERS, type Tier } from "@/data/home";
import { SIGNUP, icon, type IconName } from "@/lib/site";

const CARD: Record<Tier["variant"], string> = {
  learn: "bg-[linear-gradient(170deg,#ffffff_0%,#f1f3f6_100%)]",
  build: "border-[#c8323c40] bg-white shadow-[0_0_0_1px_#c8323c1a,0_24px_48px_-32px_#1a2f3f55]",
  lead: "border-transparent bg-navy bg-[radial-gradient(circle_at_100%_0%,var(--color-navy-glow),transparent_60%)] text-white",
};

const TAG = { red: "bg-red", light: "bg-white/14" };

function TierCard({ t }: { t: Tier }) {
  const dark = t.variant === "lead";
  return (
    <article className={cn(
      "reveal relative flex flex-col rounded-[22px] border border-line px-[30px] py-8 transition-[translate,box-shadow] duration-300 ease-brand hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_#1a2f3f55]",
      CARD[t.variant],
    )}>
      {t.flag && <span className="absolute -top-[13px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-red px-3 py-[5px] text-[12px] font-bold text-white shadow-[0_8px_18px_-8px_rgba(200,50,60,.7)]">{t.flag}</span>}
      <div className="flex items-center justify-between gap-2.5">
        <h3 className={cn("text-[34px] font-medium", dark && "text-white")}>{t.name}</h3>
        <span className={cn("whitespace-nowrap rounded-full bg-navy px-[11px] py-[5px] text-[12px] font-semibold text-white", t.tagTone && TAG[t.tagTone])}>{t.tag}</span>
      </div>
      <p className={cn("mb-6 mt-2.5 min-h-11 text-[14px] upto-960:min-h-0", dark ? "text-white/70" : "text-ink-2")}>{t.for}</p>
      <p className={cn("mb-7 font-display text-[40px] font-extrabold leading-none tracking-[-0.035em] [&_em]:not-italic", dark ? "text-white [&_em]:text-pink" : "text-navy [&_em]:text-red")}>
        {t.big[0]}<em>{t.big[1]}</em>{t.big[2]}
      </p>
      <Button href={SIGNUP} kind={t.ctaKind} size="md" block>{t.cta}</Button>
      <p className={cn("mb-3 mt-[30px] text-[12.5px] font-semibold", dark ? "text-white/60" : "text-ink-2")}>What you get</p>
      <ul className="grid gap-[11px]">
        {t.perks.map((p) => (
          <li key={p} className={cn(
            "relative pl-[18px] text-[14.5px] leading-[1.45] before:absolute before:left-0 before:top-2 before:size-1.5 before:rounded-full before:content-['']",
            dark ? "text-white/88 before:bg-pink" : "before:bg-red",
          )}>{p}</li>
        ))}
      </ul>
      <Link className={cn("mt-auto pt-[26px] text-[14px] font-semibold", dark ? "text-pink" : "text-red")} href={t.more}>Learn more →</Link>
    </article>
  );
}

function AlsoItem({ href, img, title, text }: { href: string; img: IconName; title: string; text: string }) {
  return (
    <Link href={href} className="group/also flex items-center gap-[18px] rounded-2xl border border-line bg-card px-6 py-5 transition-[border-color,translate] duration-[250ms] ease-brand hover:-translate-y-0.5 hover:border-red">
      <img className="size-11 flex-none" src={icon(img)} alt="" />
      <div className="grid leading-[1.4]"><b className="font-display text-[17px] text-navy">{title}</b><span className="text-[14px] text-ink-2">{text}</span></div>
      <i aria-hidden="true" className="ml-auto text-[20px] not-italic text-red transition-transform duration-200 ease-brand group-hover/also:translate-x-1">→</i>
    </Link>
  );
}

/** "05 Your move" — tiers per audience plus secondary audience links. */
export default function Paths() {
  return (
    <section className="wrap py-[120px] upto-720:py-20" id="paths">
      <SectionHead chapter={<><span>05</span> Your move</>} title="Find your path"
        text="Pick the track that fits where you are right now. You can always grow into the next one." />
      <div className="grid grid-cols-3 items-stretch gap-6 pt-3.5 upto-960:mx-auto upto-960:max-w-[520px] upto-960:grid-cols-1">
        {TIERS.map((t) => <TierCard key={t.variant} t={t} />)}
      </div>
      <div className="reveal mt-8 grid grid-cols-2 gap-6 upto-960:mx-auto upto-960:max-w-[520px] upto-960:grid-cols-1">
        <AlsoItem href="/for-institutions" img="home-institutions" title="Representing an institution?"
          text="Bridge academia and industry with live projects, guest lectures and placements." />
        <AlsoItem href="/for-partners" img="home-partners" title="An enabling partner?"
          text="Incubators, accelerators, associations and financiers — accelerate the community." />
      </div>
    </section>
  );
}
