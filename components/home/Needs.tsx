"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { SectionHead } from "@/components/ui";
import { cn } from "@/lib/cn";

type Job = { label: string; text: string };

type Need = {
  /** The job the visitor wants done, in their words */
  job: string;
  /** Smaller jobs inside it: the chips; each swaps the line under the picture */
  jobs: Job[];
  /** The card's call to action, verb first: what clicking gets them */
  cta: string;
  product: string;
  /** The product's explainer page on this site, never the app itself: the funnel explains before it sends. */
  href: string;
  art: { name: string; width: number; height: number; alt: string };
};

const NEEDS: Need[] = [
  {
    job: "Solve a business problem",
    jobs: [
      { label: "Post my problem", text: "Share it once. Students bring fresh ideas, experts give direction and partners can take it end to end." },
      { label: "Get direction on it", text: "A domain expert reviews your problem and tells you which way to go, and what to avoid." },
      { label: "Find a team to build it", text: "Vetted partners pick up the problem and deliver it, from first plan to working solution." },
    ],
    cta: "Solve my problem",
    product: "Solution Architecture",
    href: "/solution-architecture",
    art: { name: "solutions-hero", width: 1142, height: 705, alt: "A problem statement routed to students, experts and partners" },
  },
  {
    job: "Talk to an expert, 1:1",
    jobs: [
      { label: "Book a 1:1", text: "Find a domain expert, meet them 1:1 on video and leave with a clear next step." },
      { label: "Review my pitch", text: "Walk an investor-minded expert through your deck before the room that counts." },
      { label: "Plan my career", text: "Talk to someone who has done the job you want, and learn the shortest way there." },
    ],
    cta: "Find my expert",
    product: "GCODE Advisory",
    href: "/about-advisory",
    art: { name: "advisory-hero", width: 1400, height: 1198, alt: "A mentor's profile beside a booking calendar" },
  },
  {
    job: "Get seen by the right people",
    jobs: [
      { label: "Join a hackathon", text: "Build against real problems with a team, and put the result in front of founders and recruiters." },
      { label: "Ask experts live", text: "Live sessions where practitioners answer the questions books don't." },
      { label: "Meet founders & investors", text: "Meetups and demo days where the right people are already in the room." },
    ],
    cta: "Find my event",
    product: "GCODE Events",
    href: "/about-events",
    art: { name: "events-hero", width: 1200, height: 1103, alt: "An event listing and a confirmed hackathon ticket on a phone" },
  },
];

function Art({ n, className }: { n: Need; className?: string }) {
  return (
    <picture className="contents">
      <source srcSet={`/assets/img/${n.art.name}.webp`} type="image/webp" />
      <img src={`/assets/img/${n.art.name}.png`} width={n.art.width} height={n.art.height} alt={n.art.alt} loading="lazy" className={className} />
    </picture>
  );
}

const PANEL = "flex items-center justify-center overflow-hidden rounded-[18px] bg-[radial-gradient(circle_at_50%_60%,#fff_0%,#eef1f4_80%)]";

/**
 * One job card. Both views stay mounted and cross-fade, so nothing remounts or reflows while the columns resize:
 * - the wide view is laid out at the open column's final width (container units), and the card clips it;
 * - the narrow view is the title, its call to action and a peek of the picture.
 * Below 1080px the cards stack and always show the wide view.
 */
function NeedCard({ n, i, open, onOpen, onHover, onLeave }: { n: Need; i: number; open: boolean; onOpen: () => void; onHover: () => void; onLeave: () => void }) {
  const [j, setJ] = useState(0);
  return (
    <article
      onPointerEnter={(e) => e.pointerType === "mouse" && onHover()}
      onPointerLeave={onLeave}
      onFocus={onOpen}
      onClick={onOpen}
      className={cn(
        "group/need relative h-[560px] min-w-0 overflow-hidden rounded-3xl border transition-[background-color,border-color] duration-500 ease-brand",
        open ? "border-white/25 bg-white/[.08]" : "cursor-pointer border-white/10 bg-white/[.04] hover:border-white/20 hover:bg-white/[.06]",
        "upto-1080:h-auto upto-1080:cursor-auto",
      )}
    >
      {/* Narrow view */}
      <div
        aria-hidden={open}
        className={cn(
          "absolute inset-0 flex flex-col p-7 transition-opacity duration-300 ease-brand",
          open ? "pointer-events-none opacity-0" : "opacity-100 delay-150",
          "upto-1080:hidden",
        )}
      >
        <span className="font-display text-[13px] font-bold text-pink">0{i + 1}</span>
        <h3 className="mt-2 font-display text-[28px] font-bold leading-[1.1] text-white">{n.job}</h3>
        <span className="mt-4 inline-flex items-center gap-2 text-[15px] font-semibold text-white">
          {n.cta} <span aria-hidden="true" className="transition-transform duration-300 group-hover/need:translate-x-1">→</span>
        </span>
        <div className={cn(PANEL, "mt-auto h-[230px] px-4 pt-4 opacity-80 transition-opacity duration-300 group-hover/need:opacity-100")}>
          <Art n={n} className="h-full min-h-0 w-auto max-w-full object-contain" />
        </div>
      </div>

      {/* Wide view: sized to the open column (container query units), so it never reflows as the card grows */}
      <div
        aria-hidden={!open}
        className={cn(
          "absolute inset-y-0 left-0 flex w-[calc((100cqw-48px)*0.5)] flex-col p-7 transition-opacity duration-300 ease-brand",
          open ? "opacity-100 delay-200" : "pointer-events-none opacity-0",
          "upto-1080:pointer-events-auto upto-1080:static upto-1080:w-auto upto-1080:p-5 upto-1080:opacity-100",
        )}
      >
        <div className="flex items-baseline gap-3">
          <span className="font-display text-[13px] font-bold text-pink">0{i + 1}</span>
          <h3 className="font-display text-[30px] font-bold leading-[1.1] text-white upto-1080:text-[26px]">{n.job}</h3>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label={`${n.job}: pick one`}>
          {n.jobs.map((x, k) => (
            <button
              key={x.label}
              type="button"
              role="tab"
              tabIndex={open ? 0 : -1}
              aria-selected={k === j}
              onClick={() => setJ(k)}
              className={cn(
                "h-9 cursor-pointer rounded-full border px-4 text-[13.5px] font-medium transition-colors duration-200",
                k === j ? "border-white bg-white text-navy" : "border-white/25 text-white/80 hover:border-white/60 hover:text-white",
              )}
            >
              {x.label}
            </button>
          ))}
        </div>
        <div className={cn(PANEL, "mt-5 h-[clamp(200px,17vw,250px)] px-6 pt-5 upto-720:h-[180px]")}>
          <Art n={n} className="h-full min-h-0 w-auto max-w-full object-contain transition-transform duration-500 ease-brand group-hover/need:scale-[1.03]" />
        </div>
        <p className="mt-4 min-h-[50px] text-[15.5px] leading-[1.6] text-white/75" role="tabpanel">{n.jobs[j].text}</p>
        <Link href={n.href} tabIndex={open ? 0 : -1} className="group/cta mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4 upto-1080:mt-5">
          <span className="text-[13px] text-white/60"><b className="font-semibold text-white">{n.cta}</b> with {n.product}</span>
          <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-full bg-red text-white transition-[translate,background-color] duration-300 ease-brand group-hover/cta:translate-x-1 group-hover/cta:bg-red-hover">→</span>
        </Link>
      </div>
    </article>
  );
}

const COLS = ["2fr_1fr_1fr", "1fr_2fr_1fr", "1fr_1fr_2fr"] as const;
const COL_CLASS: Record<(typeof COLS)[number], string> = {
  "2fr_1fr_1fr": "grid-cols-[2fr_1fr_1fr]",
  "1fr_2fr_1fr": "grid-cols-[1fr_2fr_1fr]",
  "1fr_1fr_2fr": "grid-cols-[1fr_1fr_2fr]",
};

/**
 * "02 Your next step" (the page's navy scene). Three jobs to be done in a row; the one in focus opens wide with
 * smaller jobs as chips. The footer link leads to the page that explains the matching product, not straight into an app.
 */
export default function Needs() {
  const [open, setOpen] = useState(0);
  // Hover opens a card only after a short pause, so sweeping the mouse across the row doesn't flick between them
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancel = () => { if (timer.current) clearTimeout(timer.current); };
  const hover = (i: number) => { cancel(); timer.current = setTimeout(() => setOpen(i), 160); };
  return (
    <section data-tone="dark" className="group/sec bg-navy bg-[radial-gradient(circle_at_85%_0%,var(--color-navy-glow),transparent_55%)] py-24 text-white upto-720:py-16" id="needs">
      <div className="wrap">
        <SectionHead
          light
          chapter={<><span>02</span> Your next step</>}
          title="What do you need to get done?"
          text="Solve a problem, talk to an expert or get seen by the right people. Pick one and we'll take you straight there."
        />
        {/* .reveal sits on a wrapper whose classes never change: ScrollReveal adds .is-in to it by hand, and a
            re-render that rewrote className would strip it and hide the section again */}
        <div className="reveal">
        <div
          className={cn(
            "@container grid gap-6 transition-[grid-template-columns] duration-500 ease-brand in-data-[motion=off]:transition-none",
            COL_CLASS[COLS[open]],
            "upto-1080:mx-auto upto-1080:max-w-[560px] upto-1080:grid-cols-1",
          )}
        >
          {NEEDS.map((n, i) => (
            <NeedCard key={n.product} n={n} i={i} open={open === i} onOpen={() => { cancel(); setOpen(i); }} onHover={() => hover(i)} onLeave={cancel} />
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
