import SubPage from "@/components/layout/SubPage";
import { EventGrid } from "@/components/events/EventCard";
import { EventBrowse, EventFilters, EventPage, MiniEventCard, PhoneTicket, SAMPLE_EVENTS, SampleNote } from "@/components/events/mocks";
import {
  Button, Cards, Faq, Feature, Formats, PageHero, PlatformPromo, Related, Section, SectionHead,
} from "@/components/ui";
import { EMAIL, EVENTS_APP, mailto } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { EVENT_FORMATS, PAST_EVENTS, UPCOMING_EVENTS } from "@/data/events";

export const metadata = pageMeta(
  "GCODE Events",
  "Hackathons, ideathons, expert AMAs, webinars and community events from the GCODE community.",
  "/about-events",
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
        visual={<>
          <div className="relative pb-10 pr-[40%] upto-1080:pb-0 upto-1080:pr-0 upto-960:pb-10 upto-960:pr-[40%] upto-560:p-0">
            <div className="grid -rotate-[1.5deg] gap-3.5 upto-560:rotate-0">
              <EventFilters />
              <MiniEventCard ev={SAMPLE_EVENTS[1]} />
            </div>
            <PhoneTicket zoom={0.74} className="absolute bottom-0 right-0 rotate-[2deg] upto-1080:hidden upto-960:block upto-560:static upto-560:mx-auto upto-560:mt-5 upto-560:rotate-0" />
          </div>
          <SampleNote />
        </>}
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
        <SectionHead chapter="How it works" title="From discovery to your seat" text="A quick tour of the GCODE Events experience, from browsing to check-in." />
        <Feature num="01" title="Browse and filter"
          text="Search by name, or filter by format, free or paid, and online or in person. Featured events are hand-picked by the GCODE team."
          bullets={["Upcoming and past events in one place", "See how many people are attending", "Reserve a seat straight from the list"]}
          visual={<EventBrowse />} />
        <Feature num="02" flip title="Everything on one page"
          text="Each event page covers what it's about, the schedule, location and who it's for — with ticket tiers, early-bird offers and the host."
          bullets={["Share, ask the host, or mark yourself interested", "Clear ticket tiers and closing times", "Free and paid tickets"]}
          visual={<EventPage />} />
        <Feature num="03" title="Register and get your ticket"
          text="Register in a few taps on any device. You get a booking reference and a ticket with a QR code for check-in."
          bullets={["Works beautifully on mobile", "Booking reference and QR ticket", "Join instructions in one place"]}
          visual={<PhoneTicket zoom={0.92} className="mx-auto" />} />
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

      <Section tone="tint">
        <PlatformPromo
          platform="solutions"
          chapter="After the event"
          title="Left with a problem worth solving?"
          text="Events open the door; Solution Architecture takes it further. Post the problem, then get ideas, an expert to set your direction, or partners who quote to solve it."
          pitch={{
            title: "Post your problem statement",
            text: "Pick up ideas for free, book an expert for a direction, or ask partners for quotations.",
            points: ["Free to post a problem", "Expert direction at ₹4,999 per hour", "Partners quote to solve it for you"],
            primary: { label: "Post my problem", href: mailto("My problem statement") },
            secondary: { label: "How it works", href: "/solution-architecture" },
          }}
        />
      </Section>

      <Faq items={[
        { q: "Are events free?", a: "Both. Each event page shows whether it's free or paid, and any ticket tiers and conditions." },
        { q: "Do I need an account?", a: "You'll sign in to register so we can issue your booking reference and ticket." },
        { q: "Can I get a refund?", a: <>See the <a href={`${EVENTS_APP}/refund-policy`}>refund policy</a> for paid events.</> },
        { q: "How do I host an event?", a: <>Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with your event idea and we&apos;ll get you set up.</> },
      ]} />

      <Related current="/about-events" />
    </SubPage>
  );
}
