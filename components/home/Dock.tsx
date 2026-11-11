"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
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
    <div className={`dock${on ? " is-on" : ""}`} aria-hidden={!on}>
      <span className="dock__txt"><b>Ready to join the circle?</b> <span>Experts, interns, startups, institutions &amp; partners.</span></span>
      <Button href={SIGNUP} kind="red" size="sm" tabIndex={on ? 0 : -1}>Join GCODE</Button>
    </div>
  );
}
