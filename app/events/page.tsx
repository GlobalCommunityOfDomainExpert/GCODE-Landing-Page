import SubPage from "@/components/layout/SubPage";
import { EventGrid } from "@/components/events/EventCard";
import {
  BrowserFrame, Button, Cards, Faq, Feature, Formats, PageHero, PhoneFrame, Related, Section, SectionHead,
} from "@/components/ui";
import { EMAIL, EVENTS_APP, mailto } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { EVENT_FORMATS, PAST_EVENTS, UPCOMING_EVENTS } from "@/data/events";

export const metadata = pageMeta(
  "GCODE Events",
  "Hackathons, ideathons, expert AMAs, webinars and community events from the GCODE community.",
  "/events",
  "/assets/shots/events-hero.webp",
);

const HOST = mailto("Host an event with GCODE");

export default function EventsPage() {
  return (
    <SubPage
      ctaTitle="Find your next event."
      cta={<>
        <Button href={EVENTS_APP} kind="red" arrow>Explore events</Button>
        <Button href={HOST} kind="white">Host an event</Button>
      </>}
    >
      <PageHero
        crumb="Events"
        kicker="GCODE Events · events.gcode.in"
        title={<>Where the community <span>shows up.</span></>}
        lead="Hackathons, ideathons, expert AMAs, webinars and community sessions — learn from practitioners, solve real-world problems and build professional connections. Free and paid events, online and in person."
        actions={<>
          <Button href={EVENTS_APP} arrow>Explore events</Button>
          <Button href="#upcoming" kind="line">See what&apos;s on</Button>
        </>}
        visual={
          <div className="relative pb-12">
            <BrowserFrame src="/assets/shots/events-hero.webp" url="events.gcode.in/events"
              alt="The GCODE Events homepage with search and event categories" className="w-[92%]" />
            <PhoneFrame src="/assets/shots/event-mobile.webp" alt="An event page on GCODE Events on a phone" className="absolute bottom-0 right-0 w-[190px] upto-560:w-[130px] upto-560:rounded-[26px] upto-560:p-1.5 upto-560:[&_img]:rounded-[21px]" />
          </div>
        }
      />

      <Section>
        <SectionHead chapter="Formats" title="Seven ways to show up"
          text="Every event on GCODE belongs to one of these formats — filter by any of them on events.gcode.in." />
        <Formats items={EVENT_FORMATS} />
      </Section>

      <Section tone="tint" id="upcoming">
        <SectionHead chapter="Upcoming" title="On the calendar"
          text={<>A snapshot from events.gcode.in — the live list is always on <a href={EVENTS_APP}>the Events site</a>.</>} />
        <EventGrid events={UPCOMING_EVENTS} cols={2} />
      </Section>

      <Section>
        <SectionHead chapter="How it works" title="From discovery to your seat" text="A quick tour of the real GCODE Events experience." />
        <Feature num="01" title="Browse and filter"
          text="Search by name, or filter by format, free or paid, and online or in person. Featured events are hand-picked by the GCODE team."
          bullets={["Upcoming and past events in one place", "See how many people are attending", "Reserve a seat straight from the list"]}
          visual={<BrowserFrame src="/assets/shots/events-grid.webp" url="events.gcode.in/events" alt="Event cards with dates, venues and Reserve Seat buttons" />} />
        <Feature num="02" flip title="Everything on one page"
          text="Each event page covers what it's about, the schedule, location and who it's for — with ticket tiers, early-bird offers and the host."
          bullets={["Share, ask the host, or mark yourself interested", "Clear ticket tiers and closing times", "Free and paid tickets"]}
          visual={<BrowserFrame src="/assets/shots/event-detail.webp" url="events.gcode.in/events/481" alt="An event detail page with a ticket panel" />} />
        <Feature num="03" title="Register and get your ticket"
          text="Register in a few taps on any device. You get a booking reference and a ticket with a QR code for check-in."
          bullets={["Works beautifully on mobile", "Booking reference and QR ticket", "Join instructions in one place"]}
          visual={<PhoneFrame src="/assets/shots/event-mobile.webp" alt="GCODE Events on a phone" className="w-[280px] upto-560:w-[240px]" />} />
      </Section>

      <Section tone="tint">
        <SectionHead chapter="Past events" title="The community has been busy" text="A few recent events hosted on GCODE." />
        <EventGrid events={PAST_EVENTS} />
      </Section>

      <Section>
        <SectionHead chapter="For organisers" title="Run events people remember"
          text="GCODE Events gives organisers the tools to plan, run and judge events end to end." />
        <Cards items={[
          { title: "Event wizard", text: "Set up details, schedule, venue, media and ticket tiers step by step." },
          { title: "Free & paid tickets", text: "Early-bird and general tiers with opening and closing times." },
          { title: "Judged rounds", text: "Multi-round competitions with rubrics and scores." },
          { title: "Live scoreboard", text: "Keep audiences engaged with live results and reactions." },
          { title: "Attendee management", text: "Registrations, booking references and QR check-in." },
          { title: "Community reach", text: "Get discovered by GCODE's experts, interns, startups and institutions." },
        ]} />
        <div className="reveal mt-12 text-center"><Button href={HOST}>Talk to us about hosting</Button></div>
      </Section>

      <Faq items={[
        { q: "Are events free?", a: "Both. Each event page shows whether it's free or paid, and any ticket tiers and conditions." },
        { q: "Do I need an account?", a: "You'll sign in to register so we can issue your booking reference and ticket." },
        { q: "Can I get a refund?", a: <>See the <a href="https://events.gcode.in/refund-policy">refund policy</a> for paid events.</> },
        { q: "How do I host an event?", a: <>Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with your event idea and we&apos;ll get you set up.</> },
      ]} />

      <Related current="/events" />
    </SubPage>
  );
}
