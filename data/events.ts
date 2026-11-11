import type { EventCardProps } from "@/components/events/EventCard";
import type { Item } from "@/components/ui";

export const EVENT_FORMATS: Item[] = [
  { title: "Hackathon", text: "Build against the clock in teams, judged across rounds." },
  { title: "Ideathon", text: "Pitch and pressure-test ideas with mentors and judges." },
  { title: "Expert AMA", text: "Ask practitioners anything — live and unfiltered." },
  { title: "Webinar", text: "Focused online sessions on a single topic." },
  { title: "Community Meetup", text: "Meet people in your field and city." },
  { title: "Fest", text: "Multi-activity showcases with partners and campuses." },
  { title: "Cultural Event", text: "Talent shows, music and community celebrations." },
];

export const UPCOMING_EVENTS: EventCardProps[] = [
  {
    id: 481,
    title: "BSSC Startup Partner Onboarding Initiative | Pinnacle School of Commerce and Management",
    meta: "Thu, 12 Nov 2026 · 11:00 AM · Pinnacle School of Commerce and Management, Bengaluru",
    tag: "Fest",
    price: "Free early bird",
    upcoming: true,
  },
  {
    id: 561,
    title: "Sarjapur Got Talent – Community Talent Championship | KAY KOY",
    meta: "Fri, 27 Nov 2026 · 10:00 AM · Sarjapur, Bengaluru",
    tag: "Cultural Event",
    price: "₹999",
    upcoming: true,
  },
];

export const PAST_EVENTS: EventCardProps[] = [
  { id: 501, title: "When Growth Becomes The Problem", meta: "Sun, 25 Oct 2026 · Bengaluru", tag: "Fest", price: "₹799" },
  { id: 422, title: "Industry & Academia Roundtable, facilitated by The Solutions Company", meta: "Sun, 11 Oct 2026 · Online", tag: "Webinar", price: "Free" },
  { id: 401, title: "Ganesh Utsav 2026 Karaoke Singing Competition", meta: "Mon, 14 Sept 2026 · Bengaluru", tag: "Cultural Event", price: "Free" },
  { id: 381, title: "G24's Society Got Talent: Karaoke Session", meta: "Community talent session", tag: "Community" },
  { id: 341, title: "Shravana Sandhya 2026 | Naada Payana – Journey of Indian Classical Music", meta: "Presented by Kalanandanam", tag: "Cultural" },
];
