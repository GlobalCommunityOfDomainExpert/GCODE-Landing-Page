import { Button } from "@/components/ui";
import { SIGNUP } from "@/lib/site";
import MatchCard from "./MatchCard";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__copy">
        <p className="kicker reveal">Global Community of Domain Experts</p>
        <h1 className="hero__3c reveal">
          <span><em>Connect</em> on opportunities.</span>
          <span><em>Collaborate</em> for capabilities.</span>
          <span><em>Contribute</em> to possibilities.</span>
        </h1>
        <p className="hero__lead reveal">
          GCODE connects domain experts, industry professionals, startups, institutions and interns to
          collaborate, share expertise and drive innovation — so nobody has to figure it out alone.
        </p>
        <div className="hero__actions reveal">
          <Button href={SIGNUP}>Join GCODE</Button>
          <Button href="#gap" kind="line">See how it works <span aria-hidden="true">↓</span></Button>
        </div>
      </div>

      <div className="hero__media">
        <picture>
          <source srcSet="/assets/img/hero.webp" type="image/webp" />
          <img className="hero__img" src="/assets/img/hero.jpg" width={1122} height={1402} fetchPriority="high"
            alt="A senior domain expert walking two interns and a founder through a plan on a laptop in a co-working space" />
        </picture>
        <MatchCard />
      </div>
    </section>
  );
}
