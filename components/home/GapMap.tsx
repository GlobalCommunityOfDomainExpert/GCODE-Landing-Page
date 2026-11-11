"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { GAP_GROUPS, GAP_TAB_ORDER, type GroupKey } from "@/data/home";
import { icon } from "@/lib/site";

type Mode = "off" | "on";

const BY_KEY = Object.fromEntries(GAP_GROUPS.map((g) => [g.key, g])) as Record<GroupKey, (typeof GAP_GROUPS)[number]>;
const pct = (v: number) => `${+((v / 500) * 100).toFixed(1)}%`;

/** "01 The gap" section: interactive ecosystem map that flips between "without" and "with GCODE". */
export default function GapMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("off");
  const [sel, setSel] = useState<GroupKey>("interns");
  const [text, setText] = useState<{ mode: Mode; sel: GroupKey }>({ mode: "off", sel: "interns" });
  const detailRef = useRef<HTMLElement>(null);
  const touched = useRef(false);
  const modeRef = useRef(mode);
  useEffect(() => { modeRef.current = mode; }, [mode]);

  // Detail text fades out, swaps, then fades back in
  useEffect(() => {
    if (text.mode === mode && text.sel === sel) return;
    // Toggled via classList: changing className from React would drop the "is-in" reveal class
    detailRef.current?.classList.add("is-swap");
    const t = setTimeout(() => { setText({ mode, sel }); detailRef.current?.classList.remove("is-swap"); }, 180);
    return () => clearTimeout(t);
  }, [mode, sel, text.mode, text.sel]);

  // On first view: show the silos, switch GCODE on, then cycle groups until the visitor interacts
  useEffect(() => {
    const el = mapRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let started = false;
    let cycle: ReturnType<typeof setInterval> | undefined;
    let kick: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(cycle);
      if (!e.isIntersecting || touched.current) return;
      if (!started) {
        started = true;
        kick = setTimeout(() => { if (!touched.current) setMode("on"); }, 2600);
      }
      cycle = setInterval(() => {
        if (touched.current || modeRef.current !== "on") return;
        setSel((s) => GAP_TAB_ORDER[(GAP_TAB_ORDER.indexOf(s) + 1) % GAP_TAB_ORDER.length]);
      }, 4200);
    }, { threshold: 0.45 });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(cycle); clearTimeout(kick); };
  }, []);

  const pick = (k: GroupKey) => { touched.current = true; setSel(k); };
  const toggle = () => { touched.current = true; setMode((m) => (m === "on" ? "off" : "on")); };

  const cur = BY_KEY[sel];
  const [ax, ay] = cur.pos;
  const d = BY_KEY[text.sel];

  return (
    <section className={`gap2${mode === "on" ? " gmap-on" : ""}`} id="gap">
      <div className="wrap gap2__inner">
        <div className="gap2__copy">
          <p className="chapter reveal"><span>01</span> The gap — and the fix</p>
          <h2 className="reveal">Talent, expertise and opportunity already exist. <em>They just don&apos;t meet.</em></h2>
          <p className="gap2__lead reveal">Every group has something the others need — and a problem it can&apos;t solve alone. Pick a group to see its gap, then flip GCODE on to see what changes.</p>

          <button className="gswitch reveal" type="button" role="switch" aria-checked={mode === "on"} aria-label="Show the community with GCODE" onClick={toggle}>
            <span className="gswitch__lbl gswitch__lbl--off">Without GCODE</span>
            <span className="gswitch__track" aria-hidden="true"><span className="gswitch__knob"><img src="/assets/gcode-logo.png" alt="" /></span></span>
            <span className="gswitch__lbl gswitch__lbl--on">With GCODE</span>
          </button>

          <div className="gps reveal" role="tablist" aria-label="Choose a group">
            {GAP_TAB_ORDER.map((k) => {
              const g = BY_KEY[k];
              const on = k === sel;
              return (
                <button key={k} className={`gp${on ? " is-on" : ""}`} type="button" role="tab" aria-selected={on} onClick={() => pick(k)}>
                  <img src={icon(g.icon)} alt="" />{g.label}
                </button>
              );
            })}
          </div>

          <article ref={detailRef} className="gdetail reveal" aria-live="polite">
            <p className="gdetail__quote">{d.quote}</p>
            <div className="gdetail__grid">
              <div><small>{d.p} bring</small><b>{d.has}</b></div>
              <div><small>{d.p} need</small><b>{d.need}</b></div>
            </div>
            <p className="gdetail__fix">
              <span>{text.mode === "on" ? "With GCODE" : "Without GCODE"}</span>
              <b>{text.mode === "on" ? d.on : d.off}</b>
            </p>
          </article>
        </div>

        <div className="gmap reveal" ref={mapRef} data-state={mode} data-sel={sel}>
          <svg viewBox="0 0 500 500" aria-hidden="true">
            <circle className="gmap__orbit" cx="250" cy="250" r="185" />
            {GAP_GROUPS.map((g) => {
              const hot = g.key === sel || cur.from.includes(g.key);
              return (
                <Fragment key={g.key}>
                  <line className="spoke-off" x1={g.pos[0]} y1={g.pos[1]} x2={g.spokeEnd[0]} y2={g.spokeEnd[1]} />
                  <line className={`spoke-on${hot ? " is-hot" : ""}`} data-k={g.key} x1="250" y1="250" x2={g.pos[0]} y2={g.pos[1]} />
                </Fragment>
              );
            })}
            <g>
              {cur.from.map((k) => {
                const [bx, by] = BY_KEY[k].pos;
                if (mode === "on") {
                  return <path key={`${sel}-${k}-on`} className="glink glink--on" d={`M${ax},${ay} Q250,250 ${bx},${by}`} />;
                }
                // Direct attempt that never connects: dotted line broken by an ✕ in the middle
                const mx = (ax + bx) / 2, my = (ay + by) / 2;
                return (
                  <Fragment key={`${sel}-${k}-off`}>
                    <path className="glink glink--off" d={`M${ax},${ay} L${bx},${by}`} />
                    <g className="gx"><circle cx={mx} cy={my} r="11" /><text x={mx} y={my}>✕</text></g>
                  </Fragment>
                );
              })}
            </g>
          </svg>
          <div className="gmap__hub">
            <span className="gmap__q">?</span>
            <img src="/assets/gcode-logo.png" alt="GCODE" />
          </div>
          {GAP_GROUPS.map((g) => {
            const cls = ["gnode", g.key === sel && "is-sel", cur.from.includes(g.key) && "is-match"].filter(Boolean).join(" ");
            return (
              <button key={g.key} className={cls} type="button" aria-label={g.aria} onClick={() => pick(g.key)}
                style={{ ["--x" as string]: pct(g.pos[0]), ["--y" as string]: pct(g.pos[1]) }}>
                <span className="gnode__icon"><img src={icon(g.icon)} alt="" /></span>
                <span className="gnode__label">{g.label}</span>
              </button>
            );
          })}
          <p className="gmap__cap">{mode === "on" ? "One community. Every need has a match." : "Five groups, working in silos."}</p>
        </div>
      </div>
    </section>
  );
}
