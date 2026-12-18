"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
import { cn } from "@/lib/cn";
import { SIGNUP } from "@/lib/site";

/** Sticky join bar: visible after the hero (#top), hidden once the footer is on screen. */
export default function Dock() {
  const [pastHero, setPastHero] = useState(false);
  const [atFooter, setAtFooter] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const footer = document.getElementById("footer");
    if (!hero || !footer || !("IntersectionObserver" in window)) return;
    const a = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { threshold: 0.05 });
    const b = new IntersectionObserver(([e]) => setAtFooter(e.isIntersecting));
    a.observe(hero);
    b.observe(footer);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);

  const on = pastHero && !atFooter;

  return (
    <div
      aria-hidden={!on}
      className={cn(
        "fixed bottom-[18px] left-1/2 z-40 flex max-w-[calc(100%-24px)] items-center gap-5 rounded-full bg-[rgba(15,29,41,.92)] py-2.5 pl-[22px] pr-2.5 text-white shadow-[0_20px_40px_-16px_rgba(0,0,0,.5)] backdrop-blur-md transition-[transform,opacity] duration-[450ms] ease-brand",
        on ? "opacity-100 [transform:translate(-50%,0)]" : "opacity-0 [transform:translate(-50%,140%)]",
      )}
    >
      <span className="overflow-hidden text-ellipsis whitespace-nowrap text-[14px]"><b>Ready to join the circle?</b> <span className="ml-1.5 text-white/60 upto-720:hidden">Students, businesses, institutions, experts &amp; investors.</span></span>
      <Button href={SIGNUP} kind="red" size="sm" tabIndex={on ? 0 : -1} className="rounded-full">Join GCODE</Button>
    </div>
  );
}
