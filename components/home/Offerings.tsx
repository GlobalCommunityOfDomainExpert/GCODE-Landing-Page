import Link from "next/link";
import type { ReactNode } from "react";

type Status = "live" | "soon" | "later";

function StatusPill({ status, children }: { status: Status; children: ReactNode }) {
  return <span className={`status status--${status}`}><i></i>{children}</span>;
}

/** Small photo card in the offerings bento grid. */
function SmallCard({ href, img, status, statusLabel, title, text }: {
  href: string; img: string; status: Status; statusLabel: string; title: string; text: string;
}) {
  return (
    <Link className="bento__card bento--sm reveal" href={href}>
      <div className="bento__img"><img src={img} alt="" loading="lazy" /><StatusPill status={status}>{statusLabel}</StatusPill></div>
      <div className="bento__body"><h3>{title}</h3><p>{text}</p></div>
    </Link>
  );
}

/** "03 What's on offer" bento grid. */
export default function Offerings() {
  return (
    <section className="unlock wrap" id="unlock">
      <div className="head head--center reveal">
        <p className="chapter"><span>03</span> What&apos;s on offer</p>
        <h2>Ways to get involved</h2>
        <p>Some are live today, the rest are rolling out over the coming weeks.</p>
      </div>
      <div className="bento">
        <Link className="bento__card bento--events reveal" href="/events">
          <div className="bento__top"><StatusPill status="live">Live now</StatusPill><span className="bento__url">events.gcode.in</span></div>
          <h3>Events</h3>
          <p>Hackathons, ideathons, expert AMAs, webinars and workshops. Discover what&apos;s on, register in a few taps and compete across judged rounds.</p>
          <span className="bento__go">Explore events <i aria-hidden="true">→</i></span>
          <figure className="bento__shot"><img src="/assets/shots/events-grid.webp" alt="Event listings on GCODE Events" loading="lazy" /></figure>
        </Link>

        <Link className="bento__card bento--adv reveal" href="/advisory">
          <div className="bento__top"><StatusPill status="soon">Launching Nov</StatusPill><span className="bento__url">advisory.gcode.in</span></div>
          <h3>Advisory</h3>
          <p>Book 1:1 video sessions with domain experts. Pick a slot, pay securely and meet in a built-in room.</p>
          <span className="bento__go">See how it works <i aria-hidden="true">→</i></span>
          <div className="bento__mock" aria-hidden="true">
            <div className="bento__chips"><span className="on">Product</span><span>Fundraising</span><span>Compliance</span><span>Legal</span><span>Marketing</span></div>
            <div className="ui bento__ui">
              <div className="ui-pay__who">
                <span className="ui-av">AR</span>
                <div><b>Product strategy mentor</b><small>45 min · Video call</small></div>
                <span className="ui-pill ui-pill--green"><i></i>Available</span>
              </div>
              <div className="bento__slots"><span>10:00</span><span className="on">11:30</span><span>2:00</span><span>5:00</span></div>
            </div>
            <div className="ui bento__toast"><span className="bento__check">✓</span><div><b>Session confirmed</b><small>Fri, 13 Nov · 11:30 AM</small></div></div>
          </div>
        </Link>

        {/* Hidden for now — uncomment to bring back the three photo cards (CSS is still in globals.css as .bento--sm)
        <SmallCard href="/guest-lectures" img="/assets/img/card-lecture.jpg" status="live" statusLabel="Available"
          title="Guest Lectures" text="Bring industry practitioners into classrooms and campus programs." />
        <SmallCard href="/internships" img="/assets/img/card-internship.jpg" status="later" statusLabel="Coming soon"
          title="Internships" text="Real projects with startups and MSMEs, guided by mentors." />
        <SmallCard href="/opportunities" img="/assets/img/card-job.jpg" status="later" statusLabel="Coming soon"
          title="Jobs & Projects" text="Full-time roles and project work posted by the community." />
        */}
      </div>
    </section>
  );
}
