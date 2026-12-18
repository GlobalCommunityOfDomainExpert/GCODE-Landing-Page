import Link from "next/link";
import { SectionHead } from "@/components/ui";

type Need = {
  intent: string;
  text: string;
  /** Who usually starts here */
  who: string[];
  product: string;
  /** The product's explainer page on this site, never the app itself: the funnel explains before it sends. */
  href: string;
  art: { name: string; width: number; height: number; alt: string };
};

const NEEDS: Need[] = [
  {
    intent: "I have a problem I can't crack.",
    text: "Share it once. Students bring fresh ideas, experts give direction and partners can take it end to end.",
    who: ["Businesses", "Institutions"],
    product: "Solution Architecture",
    href: "/solution-architecture",
    art: { name: "solutions-hero", width: 1142, height: 705, alt: "A problem statement routed to students, experts and partners" },
  },
  {
    intent: "I need advice from someone who's done it.",
    text: "Find a domain expert, meet them 1:1 on video and leave with a clear next step.",
    who: ["Founders", "Students"],
    product: "GCODE Advisory",
    href: "/about-advisory",
    art: { name: "advisory-hero", width: 1400, height: 1198, alt: "A mentor's profile beside a booking calendar" },
  },
  {
    intent: "I want to learn, compete and get noticed.",
    text: "Hackathons, ideathons and expert AMAs, with founders, mentors and recruiters in the room.",
    who: ["Students", "Investors"],
    product: "GCODE Events",
    href: "/about-events",
    art: { name: "events-hero", width: 1200, height: 1103, alt: "An event listing and a confirmed hackathon ticket on a phone" },
  },
];

function NeedCard({ n }: { n: Need }) {
  return (
    <Link href={n.href} className="reveal group/need flex flex-col rounded-3xl border border-white/10 bg-white/[.05] p-3 transition-[translate,background-color,border-color] duration-300 ease-brand hover:-translate-y-1 hover:border-white/25 hover:bg-white/[.08]">
      <div className="flex h-[190px] items-center justify-center overflow-hidden rounded-[18px] bg-[radial-gradient(circle_at_50%_60%,#fff_0%,#eef1f4_80%)] px-6 pt-5 upto-720:h-[170px]">
        <picture className="contents">
          <source srcSet={`/assets/img/${n.art.name}.webp`} type="image/webp" />
          <img src={`/assets/img/${n.art.name}.png`} width={n.art.width} height={n.art.height} alt={n.art.alt} loading="lazy"
            className="h-full min-h-0 w-auto max-w-full object-contain transition-transform duration-500 ease-brand group-hover/need:scale-[1.04]" />
        </picture>
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-6">
        <h3 className="font-display text-[22px] font-bold leading-[1.2] text-white">&ldquo;{n.intent}&rdquo;</h3>
        <p className="mt-3 text-[15px] leading-[1.55] text-white/70">{n.text}</p>
        <p className="mb-6 mt-4 flex flex-wrap items-center gap-1.5 text-[12px] text-white/55">
          Often:
          {n.who.map((w) => <span key={w} className="rounded-full border border-white/15 px-2.5 py-0.5 font-medium text-white/80">{w}</span>)}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/10 pt-4">
          <span className="text-[13px] text-white/60">Answered by <b className="font-semibold text-white">{n.product}</b></span>
          <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-full bg-white/10 text-pink transition-[background-color,translate] duration-300 ease-brand group-hover/need:translate-x-1 group-hover/need:bg-red group-hover/need:text-white">→</span>
        </div>
      </div>
    </Link>
  );
}

/**
 * "02 What brings you here?" (the page's navy scene). Starts from the visitor's need and leads to the page that
 * explains the matching product, rather than sending people straight into an app.
 */
export default function Needs() {
  return (
    <section data-tone="dark" className="group/sec bg-navy bg-[radial-gradient(circle_at_85%_0%,var(--color-navy-glow),transparent_55%)] py-24 text-white upto-720:py-16" id="needs">
      <div className="wrap">
        <SectionHead
          light
          chapter={<><span>02</span> What brings you here?</>}
          title="Start with what you need."
          text="Tell us where you're stuck. We'll show you the part of GCODE built for it."
        />
        <div className="grid grid-cols-3 gap-6 upto-1080:mx-auto upto-1080:max-w-[560px] upto-1080:grid-cols-1">
          {NEEDS.map((n) => <NeedCard key={n.product} n={n} />)}
        </div>
      </div>
    </section>
  );
}
