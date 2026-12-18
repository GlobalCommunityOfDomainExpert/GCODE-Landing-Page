import Link from "next/link";
import { Button, LaunchPill, SectionHead, Ticks } from "@/components/ui";
import { DIRECTORY, EVENTS_APP } from "@/lib/site";

type Product = {
  name: string;
  status: string;
  art: { name: string; width: number; height: number; alt: string };
  title: string;
  text: string;
  points: string[];
  primary: { label: string; href: string };
  more: string;
};

const PRODUCTS: Product[] = [
  {
    name: "Solution Architecture",
    status: "Open now",
    art: { name: "solutions-hero", width: 1142, height: 705, alt: "A business owner drops a problem into the Problem Statement Bank, which routes it to students, experts or partners" },
    title: "Stuck on a problem? Post it.",
    text: "Drop it into the Problem Statement Bank, then choose how far to take it.",
    points: ["Free ideas from the community", "₹4,999 per hour expert direction", "Partners quote to solve it end to end"],
    primary: { label: "Post a problem", href: "/solution-architecture" },
    more: "/solution-architecture",
  },
  {
    name: "GCODE Advisory",
    status: "Live",
    art: { name: "advisory-hero", width: 1400, height: 1198, alt: "A mentor's profile card beside a booking calendar where a founder picks a slot" },
    title: "Need an expert? Book an hour.",
    text: "Pick a domain expert, choose a slot, pay securely and meet in the built-in video room.",
    points: ["Browse the expert directory free", "Free and paid 1:1 sessions", "Experts set their own hours and prices"],
    primary: { label: "Find an expert", href: DIRECTORY },
    more: "/about-advisory",
  },
  {
    name: "GCODE Events",
    status: "Live",
    art: { name: "events-hero", width: 1200, height: 1103, alt: "An event search, an Expert AMA card and a phone showing a confirmed hackathon ticket" },
    title: "Show up, learn, get noticed.",
    text: "Hackathons, ideathons, expert AMAs and meetups, online and in person.",
    points: ["Register in a few taps", "Compete and get judged by experts", "Meet founders, mentors and recruiters"],
    primary: { label: "Browse events", href: EVENTS_APP },
    more: "/about-events",
  },
];

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="reveal group/card flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_40px_80px_-40px_rgba(0,0,0,.6)] transition-[translate,box-shadow] duration-300 ease-brand hover:-translate-y-1 hover:shadow-[0_48px_90px_-40px_rgba(0,0,0,.7)]">
      {/* Fixed-height art panel so a landscape and a squarer illustration line up */}
      <div className="flex h-[260px] items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_60%,#fff_0%,var(--color-page)_70%)] px-8 pt-8 upto-720:h-[220px] upto-720:px-5 upto-720:pt-5">
        <picture className="contents">
          <source srcSet={`/assets/img/${p.art.name}.webp`} type="image/webp" />
          <img src={`/assets/img/${p.art.name}.png`} width={p.art.width} height={p.art.height} alt={p.art.alt} loading="lazy"
            className="h-full min-h-0 w-auto max-w-full object-contain transition-transform duration-500 ease-brand group-hover/card:scale-[1.03]" />
        </picture>
      </div>
      <div className="flex flex-1 flex-col border-t border-line p-7 upto-720:p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-display text-[15px] font-bold text-navy">{p.name}</span>
          <LaunchPill live>{p.status}</LaunchPill>
        </div>
        <h3 className="mb-2 mt-5 text-[clamp(24px,2.3vw,30px)]">{p.title}</h3>
        <p className="text-[15.5px] text-ink-2">{p.text}</p>
        <Ticks items={p.points} />
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 pt-7">
          <Button href={p.primary.href} kind="red" size="md" arrow>{p.primary.label}</Button>
          <Link href={p.more} className="text-[14.5px] font-semibold text-navy hover:text-red">How it works →</Link>
        </div>
      </div>
    </article>
  );
}

/** "02 Open today" (the page's navy scene): the three products people can use right now, shown with their illustrations. */
export default function LiveNow() {
  return (
    <section data-tone="dark" className="group/sec bg-navy bg-[radial-gradient(circle_at_85%_0%,var(--color-navy-glow),transparent_55%)] py-24 text-white upto-720:py-16" id="live">
      <div className="wrap">
        <SectionHead
          light
          chapter={<><span>02</span> Open today</>}
          title="Three ways to start right now"
          text="Whoever you are, these are live on GCODE today. Start with whichever fits."
        />
        <div className="grid grid-cols-3 gap-6 upto-1080:mx-auto upto-1080:max-w-[560px] upto-1080:grid-cols-1">
          {PRODUCTS.map((p) => <ProductCard key={p.name} p={p} />)}
        </div>
      </div>
    </section>
  );
}
