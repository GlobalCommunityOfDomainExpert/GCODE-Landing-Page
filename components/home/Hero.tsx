import { Actions, Button, Kicker } from "@/components/ui";
import { SIGNUP } from "@/lib/site";
import MatchCard from "./MatchCard";

export default function Hero() {
  return (
    <section className="mx-auto grid max-h-[860px] min-h-[calc(100vh-68px)] max-w-[1440px] grid-cols-[1.08fr_0.92fr] upto-960:max-h-none upto-960:min-h-0 upto-960:grid-cols-1" id="top">
      {/* Left padding lines the copy up with the 1200px content column on wide screens */}
      <div className="max-w-[760px] self-center py-16 pl-[max(28px,calc((100vw-1200px)/2+28px))] pr-14 min-[1441px]:pl-[148px] upto-960:max-w-none upto-960:px-4 upto-960:pb-10 upto-960:pt-11">
        <Kicker className="reveal">Global Community of Domain Experts</Kicker>
        {/* One phrase per line, verbs in red */}
        <h1 className="reveal mb-6 mt-[22px] text-[clamp(30px,2.8vw,42px)] font-extrabold leading-[1.04] upto-960:text-[clamp(22px,6.7vw,42px)] [&>span]:block [&_em]:not-italic [&_em]:text-red">
          <span><em>Connect</em> for capabilities.</span>
          <span><em>Collaborate</em> on opportunities .</span>
          <span><em>Contribute</em> to possibilities.</span>
        </h1>
        <p className="reveal mb-1 max-w-[540px] text-[clamp(14px,1.35vw,18.5px)] text-ink-2">
          GCODE brings together domain experts, industry leaders, entrepreneurs, incubators, investors, academia and ecosystem partners to unlock collective potential. We enable meaningful connections and purposeful collaborations that transform expertise into opportunities and possibilities into value.
        </p>
        <Actions className="reveal">
          <Button href={SIGNUP}>Join GCODE</Button>
          <Button href="#gap" kind="line">See how it works <span aria-hidden="true">↓</span></Button>
        </Actions>
      </div>

      {/* Desktop: photo with the match card floating over it. Mobile: card stacks under the photo. */}
      <div className="relative overflow-hidden rounded-bl-[44px] bg-navy-deep after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(180deg,rgba(15,29,41,0)_55%,rgba(15,29,41,.45)_100%),linear-gradient(90deg,rgba(15,29,41,.12),rgba(15,29,41,0)_40%)] after:content-[''] upto-960:mx-4 upto-960:flex upto-960:flex-col upto-960:overflow-visible upto-960:rounded-3xl upto-960:bg-transparent upto-960:after:hidden">
        <picture className="contents">
          <source srcSet="/assets/img/hero.webp" type="image/webp" />
          <img
            className="h-full w-full animate-hero-in object-cover object-[55%_20%] [transform:scale(1.04)] in-data-[motion=off]:[transform:none] upto-960:aspect-[4/3.3] upto-960:h-auto upto-960:animate-none upto-960:rounded-t-3xl upto-960:object-[50%_18%] upto-960:[transform:none]"
            src="/assets/img/hero.jpg" width={1122} height={1402} fetchPriority="high"
            alt="A senior domain expert walking two interns and a founder through a plan on a laptop in a co-working space" />
        </picture>
        <MatchCard />
      </div>
    </section>
  );
}
