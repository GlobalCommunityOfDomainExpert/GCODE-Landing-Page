"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { MATCH_ROLES } from "@/data/home";
import { SIGNUP, icon } from "@/lib/site";
import { reduceMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

const MS = 3800;

type Match = { target: number; shown: number; swapping: boolean; tick: number; go: (n: number) => void };
const MatchContext = createContext<Match | null>(null);

/** Holds which role the hero shows, so the card and the hero's join button change together. */
export function MatchProvider({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState(0);
  const [shown, setShown] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [tick, setTick] = useState(0); // remounts the active dot so its fill animation restarts

  const go = (n: number) => {
    setTarget(n);
    setSwapping(true);
    setTimeout(() => {
      setShown(n);
      setTick((t) => t + 1);
      setSwapping(false);
    }, 220);
  };

  return <MatchContext.Provider value={{ target, shown, swapping, tick, go }}>{children}</MatchContext.Provider>;
}

function useMatch(): Match {
  const m = useContext(MatchContext);
  if (!m) throw new Error("MatchCard and JoinCta need a <MatchProvider> around them");
  return m;
}

/** Role and list items fade/slide out while swapping to the next group. */
const swapClass = (swapping: boolean) => cn("transition-[opacity,translate] duration-[280ms] ease-brand", swapping && "translate-y-1.5 opacity-0");

/** The hero's main sign-up button: "Join as a business", … then "Join the GCODE community", in step with the card. */
export function JoinCta() {
  const { shown, swapping } = useMatch();
  // Without motion the card never cycles, so offer the whole community rather than the first role.
  const [still, setStill] = useState(false);
  useEffect(() => setStill(reduceMotion()), []);
  const cta = still ? MATCH_ROLES[MATCH_ROLES.length - 1].cta : MATCH_ROLES[shown].cta;
  return (
    <a href={SIGNUP} className={buttonClass("navy", "lg", "min-w-[292px] upto-480:min-w-0")}>
      <span className={cn("inline-block", swapClass(swapping))}>{cta}</span>
    </a>
  );
}

/** Hero "I'm a ___" card that cycles through member groups while visible. */
export default function MatchCard() {
  const ref = useRef<HTMLDivElement>(null);
  const { target, shown, swapping, tick, go } = useMatch();
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(reduceMotion());
    if (!ref.current || !("IntersectionObserver" in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reduce || paused || !visible) return;
    const t = setTimeout(() => go((target + 1) % MATCH_ROLES.length), MS);
    return () => clearTimeout(t);
  }, [target, paused, visible, reduce]);

  const r = MATCH_ROLES[shown];
  const swap = swapClass(swapping);

  return (
    <div
      ref={ref}
      className={cn(
        "absolute bottom-8 left-8 z-[2] w-[384px] rounded-[20px] bg-white/96 px-[22px] pb-[18px] pt-[22px] shadow-[0_30px_60px_-20px_rgba(15,29,41,.55),0_0_0_1px_rgba(255,255,255,.6)] backdrop-blur-[10px]",
        "upto-960:relative upto-960:bottom-auto upto-960:left-auto upto-960:w-auto upto-960:rounded-none upto-960:rounded-b-3xl upto-960:border upto-960:border-t-0 upto-960:border-line upto-960:bg-white upto-960:shadow-none",
      )}
      id="match"
      aria-live="polite"
      style={{ ["--match-ms" as string]: `${MS}ms` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex items-baseline gap-2.5">
        <span className="font-display text-[26px] font-medium text-ink-2 upto-400:text-[22px]">I&apos;m</span>
        <span className={cn("bg-[linear-gradient(transparent_68%,#c8323c2e_68%)] px-0.5 font-display text-[26px] font-extrabold tracking-[-0.02em] text-navy upto-400:text-[22px]", swap)}>{r.role}</span>
      </div>
      <p className="mb-2.5 mt-3.5 text-[12.5px] font-semibold uppercase tracking-[.06em] text-ink-2">GCODE connects you with</p>
      <ul className="grid gap-2">
        {r.items.map(([ic, t]) => (
          <li key={t} className={cn("flex min-h-[50px] items-center gap-3 rounded-xl bg-[#1b30410a] py-[9px] pl-[9px] pr-3 text-[14.5px] font-medium leading-[1.3] text-navy nth-2:delay-[40ms] nth-3:delay-[80ms]", swap)}>
            <img className="size-[30px] flex-none rounded-[9px] border border-line bg-white p-[5px]" src={icon(ic)} alt="" />{t}
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center gap-3 border-t border-line pt-3.5">
        <div className="flex gap-1.5" role="tablist" aria-label="Choose who you are">
          {MATCH_ROLES.map((role, k) => (
            <button
              key={k === shown ? `${k}-${tick}` : k}
              role="tab"
              aria-selected={k === shown}
              aria-label={role.label}
              className={cn(
                "relative h-2 w-2 cursor-pointer overflow-hidden rounded-full border-0 bg-[#1b304126] p-0 transition-[width,background-color] duration-[350ms] ease-brand hover:bg-[#1b304155]",
                // Active dot: a red bar fills it over the cycle time
                k === shown && "w-7 after:absolute after:inset-0 after:origin-left after:animate-dotfill after:rounded-[inherit] after:bg-red after:content-[''] hover:bg-[#1b304126]",
                k === shown && paused && "after:[animation-play-state:paused]",
              )}
              onClick={() => go(k)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
