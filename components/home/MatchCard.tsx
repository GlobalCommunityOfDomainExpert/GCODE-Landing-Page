"use client";

import { useEffect, useRef, useState } from "react";
import { MATCH_ROLES } from "@/data/home";
import { SIGNUP, icon } from "@/lib/site";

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
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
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
  const cls = ["match", swapping && "is-swapping", paused && "is-paused"].filter(Boolean).join(" ");

  return (
    <div
      ref={ref}
      className={cls}
      id="match"
      aria-live="polite"
      style={{ ["--match-ms" as string]: `${MS}ms` }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="match__head">
        <span className="match__kicker">I&apos;m</span>
        <span className="match__role">{r.role}</span>
      </div>
      <p className="match__sub">GCODE connects you with</p>
      <ul className="match__list">
        {r.items.map(([ic, t]) => <li key={t}><img src={icon(ic)} alt="" />{t}</li>)}
      </ul>
      <div className="match__foot">
        <div className="match__dots" role="tablist" aria-label="Choose who you are">
          {MATCH_ROLES.map((role, k) => (
            <button
              key={k === shown ? `${k}-${tick}` : k}
              role="tab"
              aria-selected={k === shown}
              aria-label={role.label}
              className={k === shown ? "is-on" : undefined}
              onClick={() => go(k)}
            />
          ))}
        </div>
        <a className="match__cta" href={SIGNUP}>{r.cta} <span aria-hidden="true">→</span></a>
      </div>
    </div>
  );
}
