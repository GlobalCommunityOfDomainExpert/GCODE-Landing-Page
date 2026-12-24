/** Illustrative GCODE Events interface snippets (sample data) used on the Events page.
 *  Built as components, like components/advisory/mocks.tsx, instead of full-app screenshots. */
import type { ReactNode } from "react";
import { PANEL, Pill } from "@/components/advisory/mocks";
import { cn } from "@/lib/cn";

/* ---------- Primitives ---------- */

function Icon({ d, className }: { d: string; className?: string }) {
  return (
    <svg className={cn("size-3.5 flex-none fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2]", className)} viewBox="0 0 24 24" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const I = {
  calendar: "M7 3v3M17 3v3M4 8h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z",
  clock: "M12 7v5l3 2M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  share: "M18 8a3 3 0 1 0-3-3M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
  chat: "M21 12a8 8 0 0 1-11.5 7.2L4 20l1-4.6A8 8 0 1 1 21 12z",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  lock: "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z",
  ticket: "M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4zM14 7v10",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4",
};

export function SampleNote() {
  return <p className="mt-4 text-center text-[12px] tracking-[.02em] text-ink-2">Illustration of the GCODE Events interface · sample data</p>;
}

/* ---------- Discovery ---------- */

const FORMATS = ["All", "Hackathon", "Expert AMA", "Webinar", "Ideathon", "Meetup"];
const FILTERS = ["All", "Free", "Paid", "Online", "In-Person"];

/** Search, format tabs and quick filters from the events list. */
export function EventFilters({ className }: { className?: string }) {
  return (
    <div className={cn(PANEL, "grid gap-3 p-3.5", className)}>
      <div className="flex items-center gap-2 rounded-[10px] bg-[#f3f4f6] px-3 py-2.5 text-ink-2">
        <Icon d={I.search} className="size-4" />Search events by name…
      </div>
      <div className="flex gap-4 overflow-hidden border-b border-line text-[13px] font-medium text-ink-2">
        {FORMATS.map((f, i) => (
          <span key={f} className={cn("whitespace-nowrap pb-2", i === 1 && "border-b-2 border-red text-red")}>{f}</span>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {FILTERS.map((f, i) => (
          <span key={f} className={cn("rounded-full border border-line-2 px-2.5 py-1 text-[12px] font-medium text-navy", i === 0 && "border-red bg-red text-white", i === 1 && "border-navy")}>{f}</span>
        ))}
      </div>
    </div>
  );
}

const COVER = {
  red: "bg-red bg-[radial-gradient(circle_at_85%_15%,#ff8a92aa,transparent_55%),radial-gradient(circle_at_10%_100%,#7a1219,transparent_60%)]",
  navy: "bg-navy bg-[radial-gradient(circle_at_90%_10%,var(--color-navy-glow),transparent_60%)]",
  ink: "bg-navy-deep bg-[radial-gradient(circle_at_20%_0%,#c8323c66,transparent_55%)]",
};

export type SampleEvent = {
  format: string;
  price: string;
  title: string;
  date: string;
  venue: string;
  attending: number;
  cover: keyof typeof COVER;
  /** Short word printed big on the drawn cover */
  coverWord: string;
};

export const SAMPLE_EVENTS: SampleEvent[] = [
  { format: "Hackathon", price: "Free", title: "Build for Bharat: 24-hour MSME Hackathon", date: "Sat, 12 Dec · 9:00 AM", venue: "Koramangala, Bengaluru", attending: 86, cover: "red", coverWord: "HACK" },
  { format: "Expert AMA", price: "₹199", title: "Ask a CFO: Fundraising for first-time founders", date: "Thu, 17 Dec · 6:30 PM", venue: "Online event", attending: 142, cover: "navy", coverWord: "AMA" },
  { format: "Ideathon", price: "Free", title: "Campus Ideathon: Climate and Cities", date: "Fri, 8 Jan · 10:00 AM", venue: "Campus, Bengaluru", attending: 54, cover: "ink", coverWord: "IDEA" },
];

/** Event card from the list: drawn cover, format and price tags, date, venue, attendance and Reserve seat. */
export function MiniEventCard({ ev, className }: { ev: SampleEvent; className?: string }) {
  return (
    <div className={cn(PANEL, "overflow-hidden", className)}>
      <div className={cn("relative flex aspect-[16/6] max-h-[150px] w-full items-end overflow-hidden p-3.5", COVER[ev.cover])}>
        <span className="absolute -right-2 -top-3 font-display text-[64px] font-extrabold leading-none tracking-[-0.05em] text-white/14" aria-hidden="true">{ev.coverWord}</span>
        <div className="flex gap-1.5">
          <span className="rounded-full bg-white/92 px-2.5 py-[3px] text-[11.5px] font-semibold text-navy">{ev.format}</span>
          <span className="rounded-full bg-navy-deep/70 px-2.5 py-[3px] text-[11.5px] font-semibold text-white">{ev.price}</span>
        </div>
      </div>
      <div className="grid gap-1.5 px-4 pb-4 pt-3.5">
        <b className="line-clamp-2 text-[14.5px] leading-[1.35] text-navy">{ev.title}</b>
        <span className="flex items-center gap-1.5 text-[12.5px] text-ink-2"><Icon d={I.calendar} />{ev.date}</span>
        <span className="flex items-center gap-1.5 text-[12.5px] text-ink-2"><Icon d={I.pin} />{ev.venue}</span>
        <div className="mt-2 flex items-center justify-between gap-2 border-t border-line pt-3">
          <span className="text-[12px] text-ink-2">{ev.attending} attending</span>
          <span className="rounded-lg bg-red px-3 py-2 text-[12.5px] font-semibold text-white">Reserve seat →</span>
        </div>
      </div>
    </div>
  );
}

/** Filters above two event cards: the "Browse and filter" step. */
export function EventBrowse() {
  return (
    <div className="grid gap-3.5">
      <EventFilters />
      <div className="grid grid-cols-2 gap-3.5 upto-480:grid-cols-1">
        <MiniEventCard ev={SAMPLE_EVENTS[0]} />
        <MiniEventCard ev={SAMPLE_EVENTS[2]} className="upto-480:hidden" />
      </div>
    </div>
  );
}

/* ---------- Event page ---------- */

const ACTION = "flex items-center gap-1.5 text-[12.5px] font-medium text-ink-2";

/** Top of an event page: tags, share/ask/interested actions, title and time. */
export function EventHeader({ ev = SAMPLE_EVENTS[0], className }: { ev?: SampleEvent; className?: string }) {
  return (
    <div className={cn(PANEL, "grid gap-3 p-[18px]", className)}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <Pill tone="navy">{ev.format}</Pill>
          <span className="rounded-md border border-line-2 px-2 py-[2px] text-[11.5px] font-semibold text-navy">In-Person</span>
        </div>
        <div className="flex gap-3">
          <span className={ACTION}><Icon d={I.share} />Share</span>
          <span className={ACTION}><Icon d={I.chat} />Ask host</span>
          <span className={ACTION}><Icon d={I.heart} />Interested · 24</span>
        </div>
      </div>
      <b className="font-display text-[19px] leading-[1.25] tracking-[-0.02em] text-navy">{ev.title}</b>
      <div className="flex flex-wrap gap-4 text-[12.5px] text-ink-2">
        <span className="flex items-center gap-1.5"><Icon d={I.calendar} />Saturday, 12 Dec</span>
        <span className="flex items-center gap-1.5"><Icon d={I.clock} />9:00 AM IST</span>
        <span className="flex items-center gap-1.5"><Icon d={I.pin} />{ev.venue}</span>
      </div>
    </div>
  );
}

function Tier({ name, kind, price, note, open }: { name: string; kind: string; price: string; note: ReactNode; open?: boolean }) {
  return (
    <div className={cn(
      "flex items-stretch overflow-hidden rounded-xl border",
      open ? "border-[#c8323c55] bg-red-soft" : "border-line bg-[#f7f8f9]",
    )}>
      <div className="grid flex-1 content-center gap-0.5 px-3.5 py-3 leading-[1.3]">
        <b className={cn("flex items-center gap-1.5 text-[13.5px]", open ? "text-navy" : "text-ink-2")}>
          {!open && <Icon d={I.lock} className="size-3" />}{name}
        </b>
        <small className="text-[12px] text-ink-2">{kind}</small>
      </div>
      <div className={cn("grid w-[92px] place-content-center border-l border-dashed px-2 py-3 text-center leading-[1.25]", open ? "border-[#c8323c55]" : "border-line-2")}>
        <b className={cn("font-display text-[16px]", open ? "text-navy" : "text-ink-2")}>{price}</b>
        <small className={cn("text-[11.5px] font-semibold", open ? "text-red" : "text-ink-2")}>{note}</small>
      </div>
    </div>
  );
}

/** "Get tickets" panel: early-bird and general tiers, closing time and host. */
export function TicketPanel({ className }: { className?: string }) {
  return (
    <div className={cn(PANEL, "grid gap-2.5 p-[18px]", className)}>
      <div className="flex items-center justify-between">
        <b className="flex items-center gap-1.5 text-[14.5px] text-navy"><Icon d={I.ticket} className="size-4 text-red" />Get tickets</b>
        <span className="flex items-center gap-1 text-[12px] text-ink-2"><Icon d={I.clock} className="size-3" />Closes in 3d</span>
      </div>
      <Tier name="Participant" kind="Early bird" price="Free" note="Get →" open />
      <Tier name="Participant" kind="General · opens in 2d" price="₹299" note="Locked" />
      <div className="mt-1 flex items-center gap-2.5 border-t border-line pt-3 text-[12.5px] text-ink-2">
        <span className="grid size-7 place-items-center rounded-full bg-[#1b304114] text-[11px] font-bold text-navy">GC</span>
        Hosted by <b className="text-navy">GCODE Team</b>
      </div>
    </div>
  );
}

/** Event header above its ticket panel: the "Everything on one page" step. */
export function EventPage() {
  return (
    <div className="grid gap-3.5">
      <EventHeader />
      <TicketPanel className="ml-[14%] upto-480:ml-0" />
    </div>
  );
}

/* ---------- Ticket ---------- */

/** Deterministic 21×21 QR-like pattern with the three finder squares. Decorative only. */
const QR = (() => {
  const n = 21;
  const cells: [number, number][] = [];
  const finder = (r: number, c: number) =>
    [[0, 0], [0, n - 7], [n - 7, 0]].some(([fr, fc]) => r >= fr && r < fr + 7 && c >= fc && c < fc + 7);
  let seed = 481;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      if (!finder(r, c) && seed % 100 < 46) cells.push([r, c]);
    }
  }
  return cells;
})();

function QrCode({ className }: { className?: string }) {
  const finder = (x: number, y: number) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width="7" height="7" className="fill-navy" />
      <rect x={x + 1} y={y + 1} width="5" height="5" className="fill-white" />
      <rect x={x + 2} y={y + 2} width="3" height="3" className="fill-navy" />
    </g>
  );
  return (
    <svg viewBox="-1 -1 23 23" className={cn("block", className)} aria-hidden="true" shapeRendering="crispEdges">
      <rect x="-1" y="-1" width="23" height="23" className="fill-white" />
      {QR.map(([r, c]) => <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" className="fill-navy" />)}
      {finder(0, 0)}{finder(14, 0)}{finder(0, 14)}
    </svg>
  );
}

/** Phone showing a confirmed ticket with booking reference and QR code: the "Register and get your ticket" step.
 *  Laid out at a fixed 300px phone (9:19.5) and scaled with `zoom`, so the content never squashes. */
export function PhoneTicket({ className, zoom = 1 }: { className?: string; zoom?: number }) {
  const ev = SAMPLE_EVENTS[0];
  return (
    <div className={cn("w-[300px]", className)} style={{ zoom }}>
      <div className="relative aspect-[9/19.5] rounded-[48px] bg-navy-deep p-[11px] shadow-[0_50px_80px_-34px_#0f1d29b3,inset_0_0_0_2px_#2c3e50,inset_0_0_0_5px_#0b151e]">
        {/* side buttons */}
        <i className="absolute -left-[3px] top-[120px] h-9 w-[3px] rounded-l bg-[#24384a]"></i>
        <i className="absolute -left-[3px] top-[170px] h-14 w-[3px] rounded-l bg-[#24384a]"></i>
        <i className="absolute -right-[3px] top-[150px] h-20 w-[3px] rounded-r bg-[#24384a]"></i>

        <div className="relative flex h-full flex-col overflow-hidden rounded-[38px] bg-[#eef0f2] text-left">
          {/* status bar + camera */}
          <div className="relative flex h-11 flex-none items-center justify-between px-7 text-[13px] font-semibold text-navy">
            <span>9:41</span>
            <span className="absolute left-1/2 top-2.5 h-[26px] w-[92px] -translate-x-1/2 rounded-full bg-navy-deep"></span>
            <span className="flex items-center gap-1" aria-hidden="true">
              <svg viewBox="0 0 18 12" className="h-2.5 w-4 fill-current"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2.5" width="3" height="9.5" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
              <svg viewBox="0 0 26 12" className="h-2.5 w-[22px]"><rect x="0.5" y="0.5" width="22" height="11" rx="3" className="fill-none stroke-current opacity-50" /><rect x="2.5" y="2.5" width="16" height="7" rx="1.5" className="fill-current" /><rect x="24" y="4" width="2" height="4" rx="1" className="fill-current opacity-50" /></svg>
            </span>
          </div>

          {/* app bar */}
          <div className="flex flex-none items-center justify-between px-5 pb-3 pt-1">
            <span className="flex items-center gap-2 text-[15px] font-bold text-navy">
              <svg viewBox="0 0 24 24" className="size-4 fill-none stroke-current [stroke-linecap:round] [stroke-linejoin:round] [stroke-width:2.4]" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
              My tickets
            </span>
            <span className="rounded-full bg-[#29a3561f] px-2.5 py-1 text-[11.5px] font-semibold text-[#1f8a47]">● Confirmed</span>
          </div>

          {/* ticket */}
          <div className="mx-4 flex flex-col overflow-hidden rounded-[22px] bg-white shadow-[0_18px_36px_-24px_#1a2f3f66]">
            <div className={cn("relative px-[18px] pb-4 pt-4 text-white", COVER[ev.cover])}>
              <span className="absolute -right-3 -top-4 font-display text-[78px] font-extrabold leading-none tracking-[-0.05em] text-white/14" aria-hidden="true">{ev.coverWord}</span>
              <span className="relative rounded-full bg-white/92 px-2.5 py-[3px] text-[11px] font-semibold text-navy">{ev.format}</span>
              <b className="relative mt-3 block font-display text-[17px] leading-[1.25] tracking-[-0.01em]">{ev.title}</b>
              <div className="relative mt-2.5 grid gap-1 text-[12px] text-white/85">
                <span className="flex items-center gap-1.5"><Icon d={I.calendar} className="size-3" />{ev.date}</span>
                <span className="flex items-center gap-1.5"><Icon d={I.pin} className="size-3" />{ev.venue}</span>
              </div>
            </div>

            {/* perforation */}
            <div className="relative h-5 flex-none">
              <i className="absolute -left-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-[#eef0f2]"></i>
              <i className="absolute -right-2.5 top-1/2 size-5 -translate-y-1/2 rounded-full bg-[#eef0f2]"></i>
              <i className="absolute inset-x-4 top-1/2 border-t-2 border-dashed border-line-2"></i>
            </div>

            <div className="grid justify-items-center gap-2 px-[18px] pb-4">
              <QrCode className="size-[148px]" />
              <span className="text-[12px] text-ink-2">Show this at check-in</span>
              <div className="mt-1 grid w-full grid-cols-2 gap-2 rounded-xl bg-[#f4f5f7] px-3.5 py-2.5 text-[12px]">
                <span className="grid leading-[1.35]"><small className="text-[11px] text-ink-2">Booking ref</small><b className="whitespace-nowrap text-navy">GCE-7K2Q</b></span>
                <span className="grid text-right leading-[1.35]"><small className="text-[11px] text-ink-2">Ticket</small><b className="whitespace-nowrap text-navy">Early bird</b></span>
              </div>
            </div>
          </div>

          <div className="mx-4 mt-3 grid grid-cols-2 gap-2">
            <span className="rounded-xl border border-line-2 bg-white py-2.5 text-center text-[12.5px] font-semibold text-navy">Add to calendar</span>
            <span className="rounded-xl bg-navy py-2.5 text-center text-[12.5px] font-semibold text-white">Join instructions</span>
          </div>

          {/* home indicator */}
          <span className="absolute bottom-2 left-1/2 h-[5px] w-[110px] -translate-x-1/2 rounded-full bg-navy/80"></span>
        </div>
      </div>
    </div>
  );
}
