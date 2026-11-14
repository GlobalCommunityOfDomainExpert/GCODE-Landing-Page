import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHead } from "@/components/ui";
import { Avatar, PANEL, Pill, SlotRow } from "@/components/advisory/mocks";
import { cn } from "@/lib/cn";

type Status = "live" | "soon" | "later";

const STATUS: Record<Status, string> = {
  live: "text-[#1f8a47] [&>i]:shadow-[0_0_0_3px_#29a35633]",
  soon: "text-red",
  later: "text-ink-2",
};

function StatusPill({ status, className, children }: { status: Status; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-[5px] text-[12px] font-semibold", STATUS[status], className)}>
      <i className="size-[7px] rounded-full bg-current"></i>{children}
    </span>
  );
}

const CARD = "reveal group/card relative flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition-[translate,box-shadow] duration-[350ms] ease-brand hover:-translate-y-1 hover:shadow-[0_30px_60px_-34px_#1a2f3f73]";
const BIG = "col-span-7 px-9 pt-9 upto-1024:col-span-12 upto-720:px-[22px] upto-720:pt-[26px]";
const TOP = "flex items-center justify-between gap-3";
const TOP_PILL = "border border-line";
const H3 = "mb-2.5 mt-[18px] text-[clamp(26px,2.4vw,34px)]";
const P = "max-w-[460px] text-[15.5px]";
const GO = "mt-5 inline-flex items-center gap-2 text-[15px] font-semibold";
const GO_ARROW = "not-italic transition-transform duration-[250ms] ease-brand group-hover/card:translate-x-1";

/** Small photo card in the offerings bento grid. Hidden for now — see the comment in the grid below. */
function SmallCard({ href, img, status, statusLabel, title, text }: {
  href: string; img: string; status: Status; statusLabel: string; title: string; text: string;
}) {
  return (
    <Link className={cn(CARD, "col-span-4 upto-720:col-span-12 upto-720:flex-row")} href={href}>
      <div className="relative h-[170px] overflow-hidden upto-720:h-auto upto-720:min-h-[140px] upto-720:w-[38%] upto-720:flex-none">
        <img className="h-full w-full object-cover transition-transform duration-[600ms] ease-brand group-hover/card:scale-[1.04]" src={img} alt="" loading="lazy" />
        <StatusPill status={status} className="absolute left-3.5 top-3.5 shadow-[0_6px_16px_-8px_#1a2f3f66] upto-720:left-2.5 upto-720:top-2.5 upto-720:px-2 upto-720:py-1 upto-720:text-[11px]">{statusLabel}</StatusPill>
      </div>
      <div className="px-6 pb-[26px] pt-[22px] upto-720:self-center upto-720:p-[18px]">
        <h3 className="mb-1.5 text-[21px]">{title}</h3>
        <p className="text-[14.5px] text-ink-2">{text}</p>
      </div>
    </Link>
  );
}

/** "03 What's on offer" bento grid. */
export default function Offerings() {
  return (
    <section className="wrap pb-[120px] pt-6 upto-720:pb-20" id="unlock">
      <SectionHead chapter={<><span>03</span> What&apos;s on offer</>} title="Ways to get involved"
        text="Some are live today, the rest are rolling out over the coming weeks." />
      <div className="grid grid-cols-12 gap-5 upto-720:gap-3.5">
        <Link className={cn(CARD, BIG, "border-transparent bg-navy bg-[radial-gradient(circle_at_100%_0%,var(--color-navy-glow),transparent_55%)] text-white")} href="/events">
          <div className={TOP}><StatusPill status="live" className={TOP_PILL}>Live now</StatusPill><span className="text-[12.5px] font-semibold text-white/60">events.gcode.in</span></div>
          <h3 className={cn(H3, "text-white")}>Events</h3>
          <p className={cn(P, "text-white/75")}>Hackathons, ideathons, expert AMAs, webinars and workshops. Discover what&apos;s on, register in a few taps and compete across judged rounds.</p>
          <span className={cn(GO, "text-white")}>Explore events <i aria-hidden="true" className={GO_ARROW}>→</i></span>
          <figure className="-mr-9 ml-14 mt-8 min-h-[220px] flex-1 overflow-hidden rounded-tl-[14px] border border-b-0 border-r-0 border-white/14 shadow-[0_-10px_40px_-10px_rgba(0,0,0,.45)] upto-1024:max-h-[320px] upto-720:-mr-[22px] upto-720:ml-7 upto-720:mt-6 upto-720:min-h-[180px]">
            <img className="h-full w-full object-cover object-left-top transition-transform duration-[600ms] ease-brand group-hover/card:scale-[1.02]" src="/assets/shots/events-grid.webp" alt="Event listings on GCODE Events" loading="lazy" />
          </figure>
        </Link>

        <Link className={cn(CARD, BIG, "col-span-5")} href="/advisory">
          <div className={TOP}><StatusPill status="soon" className={TOP_PILL}>Launching Nov</StatusPill><span className="text-[12.5px] font-semibold text-ink-2">advisory.gcode.in</span></div>
          <h3 className={H3}>Advisory</h3>
          <p className={cn(P, "text-ink-2")}>Book 1:1 video sessions with domain experts. Pick a slot, pay securely and meet in a built-in room.</p>
          <span className={cn(GO, "text-red")}>See how it works <i aria-hidden="true" className={GO_ARROW}>→</i></span>
          <div className="-mx-9 mt-8 grid flex-1 content-center gap-3.5 border-t border-line bg-[linear-gradient(180deg,var(--color-page),#eceef1)] px-7 pb-8 pt-7 upto-720:-mx-[22px] upto-720:mt-6 upto-720:p-5" aria-hidden="true">
            <div className="flex flex-wrap gap-1.5">
              {["Product", "Fundraising", "Compliance", "Legal", "Marketing"].map((c, i) => (
                <span key={c} className={cn("rounded-full border border-line-2 bg-white px-[11px] py-[5px] text-[12.5px] font-medium text-navy", i === 0 && "border-navy bg-navy text-white")}>{c}</span>
              ))}
            </div>
            <div className={cn(PANEL, "grid -rotate-[1.5deg] gap-3.5 p-[18px] transition-[rotate] duration-[400ms] ease-brand group-hover/card:rotate-0")}>
              <div className="flex items-center gap-3">
                <Avatar>AR</Avatar>
                <div className="grid min-w-0 flex-1 leading-[1.3]"><b className="text-navy">Product strategy mentor</b><small className="text-[12.5px] text-ink-2">45 min · Video call</small></div>
                <Pill tone="green" dot className="ml-auto">Available</Pill>
              </div>
              <SlotRow slots={["10:00", "11:30", "2:00", "5:00"]} on={1} />
            </div>
            <div className={cn(PANEL, "ml-[18%] flex rotate-1 items-center gap-3 px-3.5 py-3 transition-[rotate] duration-[400ms] ease-brand group-hover/card:rotate-0 upto-720:ml-0")}>
              <span className="grid size-[30px] flex-none place-items-center rounded-full bg-green text-[14px] font-bold text-white">✓</span>
              <div className="grid leading-[1.3]"><b className="text-[14px] text-navy">Session confirmed</b><small className="text-[12px] text-ink-2">Fri, 13 Nov · 11:30 AM</small></div>
            </div>
          </div>
        </Link>

        {/* Hidden for now — uncomment to bring back the three photo cards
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

