/** Illustrative GCODE Advisory interface snippets (sample data) used on the Advisory page. */

export function SampleNote() {
  return <p className="sample">Illustration of the GCODE Advisory interface · sample data</p>;
}

export function Toolbar() {
  return (
    <div className="ui ui-toolbar">
      <div className="ui-search">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>Find an expert
      </div>
      <span className="ui-chip">All expertise ▾</span>
      <span className="ui-chip">All services ▾</span>
      <span className="ui-chip ui-chip--on">Free sessions</span>
      <span className="ui-chip">Highest rated ▾</span>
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
};

export function DirCard({ initials, tone, name, role, location, tags, price, badge = "Available", certified = true }: DirCardProps) {
  return (
    <article className="ui ui-dir">
      <div className={`ui-dir__photo ui-tone-${tone}`}>
        <b>{initials}</b>
        {certified && <span className="ui-pill ui-pill--navy">✓ Certified</span>}
        <span className="ui-pill ui-pill--green"><i></i>{badge}</span>
        <span className="ui-bm">♡</span>
      </div>
      <div className="ui-dir__body">
        <div className="ui-dir__top"><h4>{name}</h4><span className="ui-star">★ 4.9</span></div>
        <p className="ui-dir__role">{role}</p>
        <p className="ui-dir__loc">⌖ {location}</p>
        <div className="ui-tags">{tags.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="ui-dir__foot">
          <span><small>From</small><b>{price}</b><small>/ session</small></span>
          <button>Book</button>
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
    <div className="ui-stack">
      <Toolbar />
      <div className="ui-dir-row">
        <DirCard {...PRODUCT_MENTOR} />
        <DirCard initials="SK" tone="green" name="Compliance advisor" role="Regulatory & legal · 12 yrs" location="Online"
          tags={["Compliance", "MSME"]} price="Free" badge="Free session" certified={false} />
      </div>
    </div>
  );
}

const CAL_WEEKS: [string, string?][][] = [
  [["9", "off"], ["10"], ["11", "has"], ["12", "has"], ["13", "sel"], ["14", "off"], ["15", "off"]],
  [["16", "has"], ["17"], ["18", "has"], ["19", "has"], ["20"], ["21", "off"], ["22", "off"]],
];

export function Calendar() {
  return (
    <div className="ui ui-cal">
      <div className="ui-cal__head"><b>Choose time</b><span>India (IST)</span></div>
      <div className="ui-cal__month"><button aria-hidden="true">‹</button><b>November 2026</b><button aria-hidden="true">›</button></div>
      <div className="ui-cal__grid">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <i key={i}>{d}</i>)}
        {CAL_WEEKS.flat().map(([day, cls]) => <span key={day} className={cls}>{day}</span>)}
      </div>
      <p className="ui-cal__day">Fri, 13 Nov · 45 min</p>
      <div className="ui-slots">
        <span>10:00 AM</span><span className="on">11:30 AM</span><span>2:00 PM</span><span>5:00 PM</span>
      </div>
      <div className="ui-note">
        <small>Add a note</small>
        <p>I&apos;m preparing our seed pitch and want feedback on pricing and positioning…</p>
      </div>
    </div>
  );
}

export function Checkout() {
  return (
    <div className="ui ui-pay">
      <div className="ui-pay__who">
        <span className="ui-av">AR</span>
        <div><b>Product strategy mentor</b><small>Fri, 13 Nov · 11:30 AM · 45 min</small></div>
      </div>
      <div className="ui-pay__rows">
        <p><span>1:1 session · Product strategy</span><span>₹1,500</span></p>
        <p className="tot"><span>Total</span><span>₹1,500</span></p>
      </div>
      <button className="ui-btn">Continue to payment</button>
      <p className="ui-pay__note">🔒 Keep this page open while we confirm with the payment provider — a closed page never loses a payment.</p>
    </div>
  );
}

export function VideoRoom() {
  return (
    <div className="ui ui-room">
      <div className="ui-room__top">
        <span className="ui-live"><i></i>Session live</span>
        <span className="ui-time">Time left <b>32:14</b></span>
      </div>
      <div className="ui-room__tiles">
        <div className="ui-tile ui-tile--big"><span className="ui-av ui-av--lg">AR</span><small>Product strategy mentor</small></div>
        <div className="ui-tile ui-tile--me"><span className="ui-av">You</span></div>
      </div>
      <div className="ui-room__bar"><span>🎙</span><span>📷</span><span>🖥</span><span className="end">Leave</span></div>
    </div>
  );
}

export function BookingRequest() {
  return (
    <div className="ui ui-req">
      <div className="ui-req__row">
        <span className="ui-av">PN</span>
        <div className="ui-req__info"><b>Founder · Seed-stage fintech</b><small>Fri · 5:00 PM · 45 min</small></div>
        <span className="ui-pill ui-pill--amber">New request</span>
      </div>
      <p className="ui-req__note">“Looking for advice on structuring our first compliance audit.”</p>
      <div className="ui-req__actions">
        <button className="ui-btn">Accept</button>
        <button className="ui-btn ui-btn--line">Suggest a new time</button>
        <button className="ui-btn ui-btn--ghost">Decline</button>
      </div>
      <p className="ui-req__hint">The person who booked is told as soon as you respond. Requests expire after 24 hours.</p>
    </div>
  );
}

export function Payouts() {
  return (
    <div className="ui ui-earn">
      <div className="ui-earn__head"><b>Earnings</b><span>Next payout · Monday</span></div>
      <div className="ui-earn__stats">
        <p><small>In escrow</small><b>₹4,500</b></p>
        <p><small>Net to you</small><b>₹3,825</b></p>
      </div>
      <div className="ui-earn__bar"><span style={{ width: "62%" }}></span></div>
      <p className="ui-earn__note">GCODE keeps 15% of paid sessions. Each session&apos;s money is released a week after it, then paid out every Monday to your bank account or UPI ID.</p>
    </div>
  );
}
