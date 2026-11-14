/** Illustrative GCODE Advisory interface snippets (sample data) used on the Advisory page and the home page. */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/* ---------- Primitives ---------- */

/** White app panel the snippets sit in. */
export const PANEL = "rounded-2xl border border-line bg-white text-left text-[14px] text-ink shadow-[0_30px_60px_-32px_#1a2f3f66]";

export function Avatar({ children, large, className }: { children: ReactNode; large?: boolean; className?: string }) {
  return (
    <span className={cn(
      "inline-grid size-[38px] flex-none place-items-center rounded-full bg-[#1b304114] text-[13px] font-bold text-navy",
      large && "size-[76px] bg-white text-[24px]",
      className,
    )}>{children}</span>
  );
}

const PILL_TONE = {
  navy: "bg-navy text-white",
  green: "bg-green text-white",
  amber: "bg-[#f59f0a1f] text-[#b46f00]",
};

/** Small square-cornered status pill. `dot` adds a white dot before the text. */
export function Pill({ tone, dot, className, children }: { tone: keyof typeof PILL_TONE; dot?: boolean; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-[5px] rounded-md px-2 py-[3px] text-[11.5px] font-semibold", PILL_TONE[tone], className)}>
      {dot && <i className="size-1.5 rounded-full bg-white"></i>}
      {children}
    </span>
  );
}

const BTN_KIND = {
  solid: "bg-navy text-white",
  line: "border border-line-2 bg-white text-navy",
  ghost: "bg-transparent text-ink-2",
};

function UiButton({ kind = "solid", className, children }: { kind?: keyof typeof BTN_KIND; className?: string; children: ReactNode }) {
  return <button className={cn("rounded-[10px] px-3.5 py-2.5 font-semibold", BTN_KIND[kind], className)}>{children}</button>;
}

/** Two-person "who" row: avatar + name/meta. */
function Who({ initials, name, meta }: { initials: string; name: ReactNode; meta: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar>{initials}</Avatar>
      <div className="grid leading-[1.35]"><b className="text-navy">{name}</b><small className="text-[12.5px] text-ink-2">{meta}</small></div>
    </div>
  );
}

/* ---------- Snippets ---------- */

export function SampleNote() {
  return <p className="mt-4 text-center text-[12px] tracking-[.02em] text-ink-2">Illustration of the GCODE Advisory interface · sample data</p>;
}

const CHIP = "rounded-full border border-line-2 px-2.5 py-1.5 text-[12.5px] text-navy";

export function Toolbar() {
  return (
    <div className={cn(PANEL, "flex flex-wrap gap-2 p-3")}>
      <div className="flex flex-[1_1_100%] items-center gap-2 rounded-[10px] bg-[#f3f4f6] px-3 py-2.5 text-ink-2">
        <svg className="size-4 fill-none stroke-current [stroke-linecap:round] [stroke-width:2.4]" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>Find an expert
      </div>
      <span className={CHIP}>All expertise ▾</span>
      <span className={CHIP}>All services ▾</span>
      <span className={cn(CHIP, "border-navy bg-navy text-white")}>Free sessions</span>
      <span className={CHIP}>Highest rated ▾</span>
    </div>
  );
}

type DirCardProps = {
  initials: string;
  tone: "navy" | "green";
  name: string;
  role: string;
  location: string;
  tags: string[];
  price: string;
  badge?: string;
  certified?: boolean;
  className?: string;
};

const TONE = { navy: "bg-[#1b304114] text-navy", green: "bg-[#29a3561a] text-green" };

export function DirCard({ initials, tone, name, role, location, tags, price, badge = "Available", certified = true, className }: DirCardProps) {
  return (
    <article className={cn(PANEL, "overflow-hidden", className)}>
      <div className={cn("relative grid h-[120px] place-items-center overflow-hidden before:absolute before:-right-10 before:-top-[60px] before:size-40 before:rounded-full before:bg-white/50 before:content-['']", TONE[tone])}>
        <b className="font-display text-[40px] font-extrabold">{initials}</b>
        {certified && <Pill tone="navy" className="absolute left-2.5 top-2.5">✓ Certified</Pill>}
        <Pill tone="green" dot className="absolute bottom-2.5 left-2.5">{badge}</Pill>
        <span className="absolute right-2.5 top-2.5 grid size-7 place-items-center rounded-full bg-white text-[13px] text-ink-2">♡</span>
      </div>
      <div className="grid gap-1.5 p-3.5">
        <div className="flex items-start justify-between gap-2">
          <h4 className="m-0 text-[15px] font-bold leading-[1.3] text-navy">{name}</h4>
          <span className="whitespace-nowrap text-[12.5px] font-semibold">★ 4.9</span>
        </div>
        <p className="text-[12.5px] text-ink-2">{role}</p>
        <p className="text-[12.5px] text-ink-2">⌖ {location}</p>
        <div className="flex flex-wrap gap-[5px]">{tags.map((t) => <span key={t} className="rounded-md bg-[#1b30410d] px-2 py-[3px] text-[11.5px] text-navy">{t}</span>)}</div>
        <div className="mt-1 flex items-center justify-between border-t border-line pt-2.5">
          <span className="flex items-baseline gap-1">
            <small className="text-[11px] text-ink-2">From</small><b className="text-[15px] text-navy">{price}</b><small className="text-[11px] text-ink-2">/ session</small>
          </span>
          <button className="rounded-lg bg-red px-3.5 py-[7px] text-[12.5px] font-semibold text-white">Book</button>
        </div>
      </div>
    </article>
  );
}

export const PRODUCT_MENTOR: DirCardProps = {
  initials: "AR",
  tone: "navy",
  name: "Product strategy mentor",
  role: "Product & growth · 18 yrs",
  location: "Bengaluru",
  tags: ["Product", "Go-to-market"],
  price: "₹1,500",
};

export function DirectoryPair() {
  return (
    <div className="grid w-full gap-3.5">
      <Toolbar />
      <div className="grid grid-cols-2 gap-3.5 upto-560:grid-cols-1">
        <DirCard {...PRODUCT_MENTOR} />
        <DirCard initials="SK" tone="green" name="Compliance advisor" role="Regulatory & legal · 12 yrs" location="Online"
          tags={["Compliance", "MSME"]} price="Free" badge="Free session" certified={false} />
      </div>
    </div>
  );
}

type Day = "off" | "has" | "sel";
const CAL_WEEKS: [string, Day?][][] = [
  [["9", "off"], ["10"], ["11", "has"], ["12", "has"], ["13", "sel"], ["14", "off"], ["15", "off"]],
  [["16", "has"], ["17"], ["18", "has"], ["19", "has"], ["20"], ["21", "off"], ["22", "off"]],
];
const DAY: Record<Day, string> = {
  off: "text-[#b4bcc4]",
  // Green dot under days with open slots
  has: "after:absolute after:bottom-[3px] after:left-1/2 after:-ml-0.5 after:size-1 after:rounded-full after:bg-green after:content-['']",
  sel: "bg-navy font-bold text-white",
};
const SLOT = "rounded-lg border border-line-2 py-2 text-center text-[12.5px] text-navy";
const SLOT_ON = "border-red bg-red font-semibold text-white";

export function Calendar({ className }: { className?: string }) {
  return (
    <div className={cn(PANEL, "w-full max-w-[380px] p-[18px]", className)}>
      <div className="mb-3 flex items-center justify-between"><b className="text-[15px] text-navy">Choose time</b><span className="text-[12px] text-ink-2">India (IST)</span></div>
      <div className="mb-2.5 flex items-center justify-between">
        <button aria-hidden="true" className="size-[26px] rounded-lg border border-line-2 bg-white text-navy">‹</button>
        <b className="text-[13.5px]">November 2026</b>
        <button aria-hidden="true" className="size-[26px] rounded-lg border border-line-2 bg-white text-navy">›</button>
      </div>
      <div className="grid grid-cols-7 gap-1 text-center">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <i key={i} className="pb-1 text-[11px] not-italic text-ink-2">{d}</i>)}
        {CAL_WEEKS.flat().map(([day, kind]) => <span key={day} className={cn("relative rounded-lg py-[7px] text-[12.5px]", kind && DAY[kind])}>{day}</span>)}
      </div>
      <p className="mb-2 mt-3.5 text-[12.5px] font-semibold text-navy">Fri, 13 Nov · 45 min</p>
      <div className="grid grid-cols-2 gap-1.5">
        <span className={SLOT}>10:00 AM</span><span className={cn(SLOT, SLOT_ON)}>11:30 AM</span><span className={SLOT}>2:00 PM</span><span className={SLOT}>5:00 PM</span>
      </div>
      <div className="mt-3 rounded-[10px] bg-[#f3f4f6] px-3 py-2.5">
        <small className="text-[11px] text-ink-2">Add a note</small>
        <p className="text-[12.5px] leading-[1.45] text-ink">I&apos;m preparing our seed pitch and want feedback on pricing and positioning…</p>
      </div>
    </div>
  );
}

/** Time-slot buttons in a row of four (home page Advisory card). */
export function SlotRow({ slots, on }: { slots: string[]; on: number }) {
  return (
    <div className="grid grid-cols-4 gap-1.5">
      {slots.map((s, i) => <span key={s} className={cn(SLOT, i === on && SLOT_ON)}>{s}</span>)}
    </div>
  );
}

export function Checkout() {
  return (
    <div className={cn(PANEL, "grid w-full max-w-[400px] gap-4 p-5")}>
      <Who initials="AR" name="Product strategy mentor" meta="Fri, 13 Nov · 11:30 AM · 45 min" />
      <div className="grid gap-2 border-y border-dashed border-line-2 py-3">
        <p className="flex justify-between text-[13.5px] text-ink-2"><span>1:1 session · Product strategy</span><span>₹1,500</span></p>
        <p className="flex justify-between text-[15px] font-bold text-navy"><span>Total</span><span>₹1,500</span></p>
      </div>
      <UiButton className="w-full bg-red p-3">Continue to payment</UiButton>
      <p className="text-[12px] leading-[1.45] text-ink-2">🔒 Keep this page open while we confirm with the payment provider — a closed page never loses a payment.</p>
    </div>
  );
}

export function VideoRoom() {
  return (
    <div className={cn(PANEL, "w-full max-w-[480px] overflow-hidden border-transparent bg-navy-deep text-white")}>
      <div className="flex items-center justify-between px-4 py-3 text-[12.5px]">
        <span className="inline-flex items-center gap-1.5 font-semibold"><i className="size-[7px] rounded-full bg-green shadow-[0_0_0_4px_#29a35633]"></i>Session live</span>
        <span className="text-white/70">Time left <b className="ml-1 tabular-nums text-white">32:14</b></span>
      </div>
      <div className="relative mx-3 h-[230px] overflow-hidden rounded-xl">
        <div className="absolute inset-0 grid place-items-center content-center gap-2.5 bg-[radial-gradient(circle_at_50%_40%,var(--color-navy-glow),#16283a)]">
          <Avatar large>AR</Avatar><small className="text-[12px] text-white/75">Product strategy mentor</small>
        </div>
        <div className="absolute bottom-2.5 right-2.5 grid h-[72px] w-[110px] place-items-center content-center gap-2.5 rounded-[10px] border-2 border-white/20 bg-[#233a50]">
          <Avatar className="bg-white/15 text-[11px] text-white">You</Avatar>
        </div>
      </div>
      <div className="flex justify-center gap-2.5 p-3.5">
        {["🎙", "📷", "🖥"].map((e) => <span key={e} className="grid size-10 place-items-center rounded-full bg-white/10 text-[15px]">{e}</span>)}
        <span className="grid h-10 place-items-center rounded-full bg-red px-4 text-[13px] font-semibold">Leave</span>
      </div>
    </div>
  );
}

export function BookingRequest() {
  return (
    <div className={cn(PANEL, "grid gap-3 p-[18px]")}>
      <div className="flex items-center gap-3">
        <Avatar>PN</Avatar>
        <div className="grid min-w-0 flex-1 leading-[1.35]"><b className="text-[14px] text-navy">Founder · Seed-stage fintech</b><small className="text-[12.5px] text-ink-2">Fri · 5:00 PM · 45 min</small></div>
        <Pill tone="amber">New request</Pill>
      </div>
      <p className="rounded-r-lg border-l-[3px] border-[#1b304122] bg-[#f6f7f9] px-3 py-2.5 text-[13px] italic text-ink-2">“Looking for advice on structuring our first compliance audit.”</p>
      <div className="flex flex-wrap gap-2">
        <UiButton className="px-3 py-[9px] text-[13px]">Accept</UiButton>
        <UiButton kind="line" className="px-3 py-[9px] text-[13px]">Suggest a new time</UiButton>
        <UiButton kind="ghost" className="px-3 py-[9px] text-[13px]">Decline</UiButton>
      </div>
      <p className="text-[12px] text-ink-2">The person who booked is told as soon as you respond. Requests expire after 24 hours.</p>
    </div>
  );
}

export function Payouts() {
  return (
    <div className={cn(PANEL, "grid gap-3.5 p-5")}>
      <div className="flex items-center justify-between">
        <b className="text-[15px] text-navy">Earnings</b>
        <span className="rounded-full bg-[#29a3561a] px-[9px] py-1 text-[12px] font-semibold text-green">Next payout · Monday</span>
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        <p className="grid rounded-xl bg-[#f3f4f6] px-3.5 py-3"><small className="text-[12px] text-ink-2">In escrow</small><b className="font-display text-[24px] text-navy">₹4,500</b></p>
        <p className="grid rounded-xl bg-[#f3f4f6] px-3.5 py-3"><small className="text-[12px] text-ink-2">Net to you</small><b className="font-display text-[24px] text-navy">₹3,825</b></p>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-[#1b304114]"><span className="block h-full rounded-[inherit] bg-[linear-gradient(90deg,var(--color-navy),var(--color-green))]" style={{ width: "62%" }}></span></div>
      <p className="text-[12.5px] leading-normal text-ink-2">GCODE keeps 15% of paid sessions. Each session&apos;s money is released a week after it, then paid out every Monday to your bank account or UPI ID.</p>
    </div>
  );
}
