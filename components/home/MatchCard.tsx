"use client";

import { useEffect, useRef, useState } from "react";
import { MATCH_ROLES } from "@/data/home";
import { SIGNUP, icon } from "@/lib/site";
import { reduceMotion } from "@/lib/motion";
import { cn } from "@/lib/cn";

const MS = 3800;

/** Hero "I'm a ___" card that cycles through member groups while visible. */
export default function MatchCard() {
  const ref = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState(0);
  const [shown, setShown] = useState(0);
  const [swapping, setSwapping] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tick, setTick] = useState(0); // remounts the active dot so its fill animation restarts
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    setReduce(reduceMotion());
    if (!ref.current || !("IntersectionObserver" in window)) { setVisible(true); return; }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const go = (n: number) => {
    setTarget(n);
    setSwapping(true);
    setTimeout(() => {
      setShown(n);
      setTick((t) => t + 1);
      setSwapping(false);
    }, 220);
  };

  useEffect(() => {
    if (reduce || paused || !visible) return;
    const t = setTimeout(() => go((target + 1) % MATCH_ROLES.length), MS);
    return () => clearTimeout(t);
  }, [target, paused, visible, reduce]);

  const r = MATCH_ROLES[shown];
  // Role and list items fade/slide out while swapping to the next group
  const swap = cn("transition-[opacity,translate] duration-[280ms] ease-brand", swapping && "translate-y-1.5 opacity-0");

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
      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3.5 upto-400:flex-wrap">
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
        <a className="group/cta inline-flex items-center gap-1.5 whitespace-nowrap rounded-[10px] bg-navy px-3.5 py-[9px] text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-navy-2" href={SIGNUP}>
          {r.cta} <span aria-hidden="true" className="transition-transform duration-200 ease-brand group-hover/cta:translate-x-[3px]">→</span>
        </a>
      </div>
    </div>
  );
}
