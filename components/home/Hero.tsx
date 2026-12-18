import { Actions, Button, Kicker } from "@/components/ui";
import { EVENTS_APP, SIGNUP } from "@/lib/site";
import MatchCard, { HeroPhotos, MatchProvider } from "./MatchCard";

export default function Hero() {
  return (
    <MatchProvider>
    <section className="mx-auto grid h-[clamp(560px,calc(100svh-220px),640px)] max-w-[1440px] grid-cols-[1.08fr_0.92fr] upto-960:h-auto upto-960:grid-cols-1" id="top">
      {/* Left padding lines the copy up with the 1200px content column on wide screens */}
      <div className="max-w-[760px] self-center py-10 pl-[max(28px,calc((100vw-1200px)/2+28px))] pr-14 min-[1441px]:pl-[148px] upto-960:max-w-none upto-960:px-4 upto-960:pb-10 upto-960:pt-11">
        <Kicker className="reveal">Global Community of Domain Experts</Kicker>
        {/* One phrase per line, verbs in red */}
        <h1 className="reveal mb-6 mt-[22px] text-[clamp(30px,2.8vw,42px)] font-extrabold leading-[1.04] upto-960:text-[clamp(22px,6.7vw,42px)] [&>span]:block [&_em]:not-italic [&_em]:text-red">
          <span><em>Connect</em> for capabilities.</span>
          <span><em>Collaborate</em> on opportunities.</span>
          <span><em>Contribute</em> to possibilities.</span>
        </h1>
        <p className="reveal mb-1 max-w-[540px] text-[clamp(14px,1.35vw,18.5px)] text-ink-2">
          GCODE is a member association of domain experts, businesses, students, institutions and investors. Join once and you belong to a community that shares problems, opens doors and builds together, so your expertise turns into opportunity and your ideas find the people to make them real.
        </p>
        <Actions className="reveal">
          <Button href={SIGNUP} kind="navy" size="lg">Join us</Button>
          <Button href={EVENTS_APP} kind="line" arrow>Browse Events</Button>
        </Actions>
      </div>

      {/* Desktop: photo with the match card floating over it. Mobile: card stacks under the photo. */}
      <div className="relative overflow-hidden rounded-bl-[44px] bg-navy-deep after:pointer-events-none after:absolute after:inset-0 after:z-[1] after:bg-[linear-gradient(180deg,rgba(15,29,41,0)_55%,rgba(15,29,41,.45)_100%),linear-gradient(90deg,rgba(15,29,41,.12),rgba(15,29,41,0)_40%)] after:content-[''] upto-960:mx-4 upto-960:grid upto-960:overflow-visible upto-960:rounded-3xl upto-960:bg-transparent upto-960:after:hidden">
        <HeroPhotos />
        <MatchCard />
      </div>
    </section>
    </MatchProvider>
  );
}
