import Link from "next/link";
import { Button } from "@/components/ui";
import { TIERS, type Tier } from "@/data/home";
import { SIGNUP, icon, type IconName } from "@/lib/site";

function TierCard({ t }: { t: Tier }) {
  return (
    <article className={`tier tier--${t.variant} reveal`}>
      {t.flag && <span className="tier__flag">{t.flag}</span>}
      <div className="tier__top"><h3>{t.name}</h3><span className={`tag${t.tagClass ? ` ${t.tagClass}` : ""}`}>{t.tag}</span></div>
      <p className="tier__for">{t.for}</p>
      <p className="tier__big">{t.big[0]}<em>{t.big[1]}</em>{t.big[2]}</p>
      <Button href={SIGNUP} kind={t.ctaKind} size="md" block>{t.cta}</Button>
      <p className="tier__label">What you get</p>
      <ul>{t.perks.map((p) => <li key={p}>{p}</li>)}</ul>
      <Link className="tier__more" href={t.more}>Learn more →</Link>
    </article>
  );
}

function AlsoItem({ href, img, title, text }: { href: string; img: IconName; title: string; text: string }) {
  return (
    <Link href={href} className="also__item">
      <img src={icon(img)} alt="" />
      <div><b>{title}</b><span>{text}</span></div>
      <i aria-hidden="true">→</i>
    </Link>
  );
}

/** "05 Your move" — tiers per audience plus secondary audience links. */
export default function Paths() {
  return (
    <section className="paths wrap" id="paths">
      <div className="head head--center reveal">
        <p className="chapter"><span>05</span> Your move</p>
        <h2>Find your path</h2>
        <p>Pick the track that fits where you are right now. You can always grow into the next one.</p>
      </div>
      <div className="tiers">
        {TIERS.map((t) => <TierCard key={t.variant} t={t} />)}
      </div>
      <div className="also reveal">
        <AlsoItem href="/for-institutions" img="home-institutions" title="Representing an institution?"
          text="Bridge academia and industry with live projects, guest lectures and placements." />
        <AlsoItem href="/for-partners" img="home-partners" title="An enabling partner?"
          text="Incubators, accelerators, associations and financiers — accelerate the community." />
      </div>
    </section>
  );
}
