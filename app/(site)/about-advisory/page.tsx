import SubPage from "@/components/layout/SubPage";
import {
  BookingRequest, Calendar, Checkout, DirCard, DirectoryPair, PRODUCT_MENTOR, Payouts, SampleNote, VideoRoom,
} from "@/components/advisory/mocks";
import {
  Button, FactBar, Faq, Feature, LaunchPill, PageHero, PlatformPromo, Related, Section, SectionHead, StepsRow,
} from "@/components/ui";
import { EVENTS_APP, mailto } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "GCODE Advisory",
  "GCODE Advisory is coming soon: book domain experts, mentors and institutions for focused 1:1 video sessions.",
  "/about-advisory",
);

const NOTIFY = mailto("Notify me when GCODE Advisory opens");

export default function AdvisoryPage() {
  return (
    <SubPage
      ctaTitle="GCODE Advisory is coming soon. Be the first to know when it opens."
      cta={<>
        <Button href={NOTIFY} kind="red" arrow>Notify me</Button>
        <Button href={EVENTS_APP} kind="white">Browse events</Button>
      </>}
    >
      <PageHero
        crumb="Advisory"
        kicker={<LaunchPill grey>Coming soon</LaunchPill>}
        title={<>Get unstuck in <span>one conversation.</span></>}
        lead="GCODE Advisory will let you book domain experts, mentors and institutions for focused 1:1 video sessions. Pick a slot, pay securely and meet in a built-in room — no cold emails, no back-and-forth."
        actions={<>
          <Button href={NOTIFY} arrow>Notify me</Button>
          <Button href="#experts" kind="line">I&apos;m an expert</Button>
        </>}
        visual={<>
          <div className="relative grid grid-cols-1 pb-[120px] pr-[22%] upto-560:gap-3.5 upto-560:p-0">
            <DirCard {...PRODUCT_MENTOR} tags={["Product", "Go-to-market", "Pricing"]} className="max-w-[330px] -rotate-2 upto-560:max-w-none upto-560:rotate-0" />
            <div className="absolute bottom-0 right-0 w-[64%] rotate-[1.5deg] upto-560:static upto-560:w-full upto-560:rotate-0"><Calendar className="max-w-none" /></div>
          </div>
          <SampleNote />
        </>}
      />

      <Section tight>
        <FactBar items={[
          { title: "1:1", text: "video sessions with domain experts" },
          { title: "10 min", text: "room opens before your session" },
          { title: "24 h", text: "for experts to respond to requests" },
          { title: "Free", text: "or paid sessions — experts decide" },
        ]} />
      </Section>

      <Section id="how">
        <SectionHead
          chapter="How booking works"
          title="From question to call in four steps"
          text="Everything happens inside GCODE Advisory — discovery, scheduling, payment and the session itself."
        />
        <Feature num="01" title="Find the right expert"
          text="Browse a directory of experts who have finished and published their profile. Filter by expertise, service, location and price — or show only free sessions."
          bullets={["Sort by highest rated, lowest or highest price", "Certified badges and clear availability", "Bookmark experts to come back later"]}
          visual={<DirectoryPair />} />
        <Feature num="02" flip title="Pick a time that works"
          text="See open slots for the next two weeks in your time zone, choose a duration and tell the expert what you need help with."
          bullets={["Live availability set by the expert", "A short note helps them prepare", "Request a reschedule if plans change"]}
          visual={<Calendar />} />
        <Feature num="03" title="Pay securely — or not at all"
          text="Paid sessions go through a secure checkout. Free sessions skip payment entirely. Your booking is confirmed as soon as the payment provider confirms."
          bullets={["Transparent total before you pay", "Free sessions need no payment", "Booking appears under My bookings"]}
          visual={<Checkout />} />
        <Feature num="04" flip title="Meet in the built-in room"
          text="No links to juggle. The room opens 10 minutes before the session, shows the time left, and closes 15 minutes after the scheduled end."
          bullets={["Camera and mic check before you join", "Works in the browser — nothing to install", "Rate the session when it ends"]}
          visual={<VideoRoom />} />
      </Section>

      <Section tone="dark" id="experts">
        <SectionHead light chapter="For experts" title="Turn experience into impact — and income"
          text="Publish your services and weekly hours, accept the requests that fit, and get paid automatically." />
        <div className="mb-14 grid grid-cols-2 gap-7 upto-900:grid-cols-1">
          <div className="reveal rounded-[22px] border border-white/10 bg-white/4 p-7 [&>h3]:mb-2 [&>h3]:mt-6 [&>h3]:text-[22px] [&>h3]:text-white [&>p]:text-[15px] [&>p]:text-white/70">
            <BookingRequest />
            <h3>Stay in control of your calendar</h3>
            <p>Accept, decline or propose a new time. The other person can accept the new time, or decline and the original time stands.</p>
          </div>
          <div className="reveal rounded-[22px] border border-white/10 bg-white/4 p-7 [&>h3]:mb-2 [&>h3]:mt-6 [&>h3]:text-[22px] [&>h3]:text-white [&>p]:text-[15px] [&>p]:text-white/70">
            <Payouts />
            <h3>Simple, predictable payouts</h3>
            <p>Add a bank account or UPI ID once. Earnings move from escrow to your account on a weekly schedule.</p>
          </div>
        </div>
        <StepsRow items={[
          { title: "Sign up as an expert", text: "Or as an institution — then complete your profile with a clear pitch and photo." },
          { title: "Add services & hours", text: "List the sessions you offer, set prices (or make them free) and your weekly availability." },
          { title: "Publish & get booked", text: "Your profile goes live in the directory. Share it to get your first request." },
        ]} />
        <div className="reveal mt-12 text-center"><Button href={mailto("I'd like to offer 1:1 sessions on GCODE Advisory")} kind="red" arrow>Get early access</Button></div>
      </Section>

      <Section>
        <PlatformPromo
          platform="events"
          chapter="Meet in person"
          title="See experts in action before you book"
          text="GCODE Events is where the community meets: AMAs, hackathons and workshops with domain experts. For experts, speaking at an event is a great way to get noticed before your first booking."
          pitch={{
            title: "Hackathons, AMAs and workshops",
            text: "Discover what's on, register in a few taps and meet the community face to face.",
            points: ["Ask experts anything at live AMAs", "Compete across judged rounds", "Experts can judge, mentor or host"],
            primary: { label: "Browse events", href: EVENTS_APP },
            secondary: { label: "Speak at an event", href: mailto("I'd like to speak or judge at a GCODE event") },
          }}
        />
      </Section>

      <Faq items={[
        { q: "Is GCODE Advisory live?", a: <>Not yet. GCODE Advisory is coming soon. <a href={NOTIFY}>Leave your email</a> and we'll tell you when it opens. Meanwhile, meet experts at <a href={EVENTS_APP}>GCODE Events</a>.</> },
        { q: "Who can offer sessions?", a: "Domain experts and institutions can sign up on GCODE Advisory, add their services and weekly hours, and publish their profile." },
        { q: "Can sessions be free?", a: "Yes. Experts choose whether each service is free or paid. Free sessions skip payment entirely." },
        { q: "What if I need a different time?", a: "Either side can suggest a new time with a short reason. The other person can accept it, or decline and the original time stands." },
        { q: "How do expert payouts work?", a: "GCODE keeps 15% of paid sessions. Each session's money is released a week after it, then paid out every Monday to the bank account or UPI ID in your payout settings." },
        { q: "What do I need for the call?", a: "A browser with camera and mic access. The room opens 10 minutes before the session and closes 15 minutes after the scheduled end." },
      ]} />

      <Related current="/about-advisory" />
    </SubPage>
  );
}
