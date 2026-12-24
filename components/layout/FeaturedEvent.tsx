"use client";

import { useEffect, useState } from "react";
import { EVENTS_APP } from "@/lib/site";

/** The fields of GCODE Events' public /api/v1/events list that this card uses. */
type ApiEvent = {
  id: number;
  title: string;
  eventTypeId: number;
  modeOfEventId: number;
  statusId: number;
  city: string | null;
  address: string | null;
  startDate: string;
  ticketPrice: number | null;
  isFeatured: boolean;
  coverImageUrl: string | null;
  cardImageUrl: string | null;
  registeredCount: number | null;
};
type Lookup = { id: number; name?: string; code?: string };
type Lookups = { eventTypes: Lookup[]; statuses: Lookup[]; modes: Lookup[] };

type Card = {
  href: string;
  registerHref: string;
  image: string | null;
  type: string;
  price: string;
  title: string;
  when: string;
  where: string;
  attending: string | null;
};

const API = `${EVENTS_APP}/api/v1`;

const getData = async <T,>(path: string): Promise<T> => {
  const r = await fetch(`${API}${path}`, { credentials: "same-origin" });
  if (!r.ok) throw new Error(String(r.status));
  return ((await r.json()) as { data: T }).data;
};

// Same wording as the Events app's own cards: "Sun, 27 Dec 2026 · 10:00 AM", in IST.
const when = (iso: string) => {
  const d = new Date(iso);
  const tz = { timeZone: "Asia/Kolkata" } as const;
  const day = d.toLocaleDateString("en-GB", { ...tz, weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const time = d.toLocaleTimeString("en-US", { ...tz, hour: "numeric", minute: "2-digit" });
  return `${day.replace(/^(\w+) /, "$1, ")} · ${time}`;
};

/**
 * The next open event, preferring ones the Events team marked featured. Null when nothing is coming up
 * (or the Events API can't be reached): the card then shows its default "discover events" state.
 */
/** The next upcoming event the Events team marked featured. */
async function loadNext(): Promise<Card | null> {
  const lookups = await getData<Lookups>("/lookups");
  const open = lookups.statuses.find((s) => s.code === "OPEN")?.id;
  const online = lookups.modes.find((m) => m.code === "ONLINE")?.id;
  const typeName = (id: number) => lookups.eventTypes.find((t) => t.id === id)?.name ?? "Event";

  const list = await getData<ApiEvent[]>(`/events?limit=100${open ? `&statusId=${open}` : ""}`);
  const now = Date.now();
  const upcoming = list
    .filter((e) => new Date(e.startDate).getTime() > now)
    .sort((a, b) => +new Date(a.startDate) - +new Date(b.startDate));
  const e = upcoming.find((x) => x.isFeatured);
  if (!e) return null;

  const address = e.address && e.address !== "TBD" ? e.address : null;
  return {
    href: `${EVENTS_APP}/${e.id}`,
    registerHref: `${EVENTS_APP}/${e.id}/register`,
    image: e.cardImageUrl || e.coverImageUrl,
    type: typeName(e.eventTypeId),
    price: e.ticketPrice ? `₹${e.ticketPrice.toLocaleString("en-IN")}` : "Free",
    title: e.title,
    when: when(e.startDate),
    where: e.modeOfEventId === online ? "Online event" : [address, e.city].filter(Boolean).join(", "),
    attending: e.registeredCount ? `${e.registeredCount} attending` : null,
  };
}

// One request per page load, shared by every render of the menu.
let pending: Promise<Card | null> | null = null;
const nextEvent = () =>
  (pending ??= loadNext()
    .then((c) => {
      // Warm the cover image too, so the card shows complete the first time the menu opens.
      if (c?.image) new Image().src = c.image;
      return c;
    })
    .catch(() => null));

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" className="size-3.5 flex-none opacity-70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);
const PinIcon = () => (
  <svg viewBox="0 0 24 24" className="size-3.5 flex-none opacity-70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
  </svg>
);

const Label = ({ children }: { children: string }) => (
  <p className="px-1 pt-1 text-[11.5px] font-bold uppercase tracking-[.08em] text-red">{children}</p>
);

/** Shown when no featured event is coming up (or Events can't be reached): same card shape, pointing at all events. */
function DefaultCard() {
  return (
    <a href={EVENTS_APP} className="group/ev relative flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[0_1px_2px_rgba(15,29,41,.06)] transition duration-300 hover:-translate-y-0.5 hover:border-line-2 hover:shadow-[0_14px_30px_-18px_#1a2f3f66]">
      <div className="relative flex aspect-[16/8] shrink-0 items-end justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_70%,#fff_0%,#eef1f4_85%)] px-6 pt-3">
        <picture className="contents">
          <source srcSet="/assets/img/events-hero.webp" type="image/webp" />
          <img src="/assets/img/events-hero.png" width={1200} height={1103} alt="" className="h-full w-auto object-contain transition-transform duration-300 group-hover/ev:scale-105" />
        </picture>
        <span className="absolute left-3 top-2.5 inline-flex h-5 items-center rounded-full bg-navy px-2 text-[11.5px] font-semibold leading-none text-white shadow-sm">GCODE Events</span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <h4 className="text-[15.5px] font-bold leading-snug text-navy transition-colors group-hover/ev:text-red">Find your next hackathon, AMA or meetup</h4>
        <div className="grid gap-1 text-[12.5px] text-ink-2">
          <p className="flex items-center gap-2"><CalendarIcon /><span>Webinars, hackathons &amp; ideathons</span></p>
          <p className="flex items-center gap-2"><PinIcon /><span>Online and in person</span></p>
        </div>
        <div className="mt-auto flex min-h-10 items-center justify-between gap-2 border-t border-line pt-3">
          <span className="text-[12.5px] text-ink-2">Free &amp; paid events</span>
          <span className="inline-flex h-8 flex-none items-center rounded-lg bg-red px-3 text-[12.5px] font-semibold text-white transition-colors group-hover/ev:bg-[#a9262f]">Browse events →</span>
        </div>
      </div>
    </a>
  );
}

/**
 * Featured upcoming event for the Explore menu, laid out like the GCODE Events "default" event card: cover with
 * type and price pills, title, date and place lines, then attendance and a "Reserve Seat" action.
 * `load` starts the fetch (the menu passes true once the page is idle, or on first hover/open if sooner).
 */
export default function FeaturedEvent({ load }: { load: boolean }) {
  const [ev, setEv] = useState<Card | null | undefined>(undefined);

  useEffect(() => {
    if (!load) return;
    let live = true;
    nextEvent().then((c) => { if (live) setEv(c); });
    return () => { live = false; };
  }, [load]);

  if (ev === null) return <><Label>Discover events</Label><DefaultCard /></>;

  if (!ev) {
    return (
      <>
      <Label>Featured · Upcoming event</Label>
      <div className="flex flex-col overflow-hidden rounded-xl border border-line bg-white" aria-busy="true" aria-label="Loading the next event">
        <div className="aspect-[16/7] animate-pulse bg-[#1b304112]" />
        <div className="grid gap-2.5 p-4">
          <div className="h-4 w-3/4 animate-pulse rounded bg-[#1b304112]" />
          <div className="h-3 w-2/3 animate-pulse rounded bg-[#1b30410c]" />
          <div className="h-3 w-1/2 animate-pulse rounded bg-[#1b30410c]" />
        </div>
      </div>
      </>
    );
  }

  return (
    <>
    <Label>Featured · Upcoming event</Label>
    <article className="group/ev relative flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[0_1px_2px_rgba(15,29,41,.06)] transition duration-300 hover:-translate-y-0.5 hover:border-line-2 hover:shadow-[0_14px_30px_-18px_#1a2f3f66]">
      <div className="relative aspect-[16/7] shrink-0 overflow-hidden bg-navy">
        {ev.image && <img src={ev.image} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-200 group-hover/ev:scale-105" />}
        <div className="absolute left-3 top-2.5 flex flex-wrap gap-1.5">
          <span className="inline-flex h-5 items-center rounded-full bg-red px-2 text-[11.5px] font-semibold leading-none text-white shadow-sm">{ev.type}</span>
          <span className="inline-flex h-5 items-center rounded-full bg-white/95 px-2 text-[11.5px] font-semibold leading-none text-red shadow-sm">{ev.price}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <h4 className="line-clamp-3 text-[15.5px] font-bold leading-snug text-navy transition-colors group-hover/ev:text-red">
          {/* Stretched link: the whole card opens the event; "Reserve Seat" stays its own target */}
          <a href={ev.href} className="after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-red">{ev.title}</a>
        </h4>
        <div className="grid gap-1 text-[12.5px] text-ink-2">
          <p className="flex min-w-0 items-center gap-2"><CalendarIcon /><span className="truncate">{ev.when}</span></p>
          {ev.where && <p className="flex min-w-0 items-start gap-2"><PinIcon /><span className="line-clamp-2">{ev.where}</span></p>}
        </div>
        <div className="mt-auto flex min-h-10 items-center justify-between gap-2 border-t border-line pt-3">
          <span className="text-[12.5px] text-ink-2">{ev.attending ?? "Be the first to join"}</span>
          <a href={ev.registerHref} className="relative z-10 inline-flex h-8 flex-none items-center gap-1 whitespace-nowrap rounded-lg bg-red px-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#a9262f]">
            Reserve Seat →
          </a>
        </div>
      </div>
    </article>
    <a href={EVENTS_APP} className="px-1 text-[13px] font-semibold text-red hover:underline">Browse all events →</a>
    </>
  );
}
