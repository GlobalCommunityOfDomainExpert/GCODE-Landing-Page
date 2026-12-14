import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import Button from "./Button";
import { Chapter } from "./Labels";
import LaunchPill from "./LaunchPill";
import Ticks from "./Ticks";

export type Cta = { label: string; href: string };

/** What one platform offers a given reader: a tailored heading, short pitch, a few points and up to two CTAs. */
export type PlatformPitch = {
  title: ReactNode;
  text: ReactNode;
  points: ReactNode[];
  primary: Cta;
  secondary?: Cta;
};

const PLATFORM = {
  solutions: { name: "Solution Architecture", status: "Open now · post a problem" },
  events: { name: "GCODE Events", status: "Live · events.gcode.in" },
};

/** One platform card. Events is navy, Solution Architecture is white, so the pair reads as two distinct offerings. */
export function PlatformCard({ platform, pitch, reveal = true }: { platform: keyof typeof PLATFORM; pitch: PlatformPitch; reveal?: boolean }) {
  const dark = platform === "events";
  const p = PLATFORM[platform];
  return (
    <article className={cn(
      reveal && "reveal", "flex flex-col rounded-3xl border p-9 upto-720:px-6 upto-720:py-7",
      dark
        ? "border-transparent bg-navy bg-[radial-gradient(circle_at_100%_0%,var(--color-navy-glow),transparent_55%)] text-white"
        : "border-line bg-white group-data-[tone=tint]/sec:bg-page",
    )}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className={cn("font-display text-[15px] font-bold tracking-[-0.01em]", dark ? "text-white" : "text-navy")}>{p.name}</span>
        <LaunchPill live className={cn(dark && "border-[#6ee09a40] bg-[#6ee09a1a] text-[#7ee8a6]")}>{p.status}</LaunchPill>
      </div>
      <h3 className={cn("mb-2.5 mt-6 text-[clamp(24px,2.3vw,30px)]", dark && "text-white")}>{pitch.title}</h3>
      <p className={cn("text-[15.5px]", dark ? "text-white/75" : "text-ink-2")}>{pitch.text}</p>
      <Ticks items={pitch.points} light={dark} />
      <div className="mt-auto flex flex-wrap gap-3 pt-8 upto-480:*:flex-[1_1_100%]">
        <Button href={pitch.primary.href} kind={dark ? "white" : "red"} size="md" arrow>{pitch.primary.label}</Button>
        {pitch.secondary && (
          <Button href={pitch.secondary.href} kind="line" size="md" className={cn(dark && "border-white/30 text-white hover:border-white")}>{pitch.secondary.label}</Button>
        )}
      </div>
    </article>
  );
}

/** Cross-link from one platform's page to the other: heading on the left, platform card on the right. */
export function PlatformPromo({ platform, chapter, title, text, pitch }: {
  platform: keyof typeof PLATFORM; chapter: ReactNode; title: ReactNode; text: ReactNode; pitch: PlatformPitch;
}) {
  return (
    <div className="grid grid-cols-[0.9fr_1.1fr] items-center gap-16 upto-960:grid-cols-1 upto-960:gap-9">
      <div className="reveal">
        <Chapter>{chapter}</Chapter>
        <h2 className="mb-4 text-[clamp(30px,3.6vw,44px)]">{title}</h2>
        <p className="text-[17px] leading-[1.7] text-ink-2">{text}</p>
      </div>
      <PlatformCard platform={platform} pitch={pitch} />
    </div>
  );
}

/** Solution Architecture and Events side by side, each with CTAs written for the page's reader. Pass `reveal={false}` inside tabs (hidden panels never scroll into view). */
export function Platforms({ solutions, events, reveal }: { solutions: PlatformPitch; events: PlatformPitch; reveal?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-6 upto-900:grid-cols-1">
      <PlatformCard platform="solutions" pitch={solutions} reveal={reveal} />
      <PlatformCard platform="events" pitch={events} reveal={reveal} />
    </div>
  );
}
