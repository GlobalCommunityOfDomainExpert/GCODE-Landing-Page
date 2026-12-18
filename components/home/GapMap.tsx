"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { GAP_GROUPS, GAP_TAB_ORDER, type GroupKey } from "@/data/home";
import { icon } from "@/lib/site";
import { reduceMotion } from "@/lib/motion";
import { Chapter } from "@/components/ui";
import { cn } from "@/lib/cn";

/** Detail text that fades out while the article has .is-swap */
const SWAP = "transition-[opacity,translate] duration-[250ms] ease-brand in-[.is-swap]:translate-y-1 in-[.is-swap]:opacity-0";
const LABEL = "text-[11.5px] font-semibold uppercase tracking-[.08em] text-ink-2";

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
    if (reduceMotion()) return;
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
  const on = mode === "on";

  return (
    <section className="border-y border-line bg-white py-24 upto-720:py-16" id="gap">
      {/* Desktop: copy and detail card stacked left, map spanning both rows right. Mobile: copy, map, then the card it drives. */}
      <div className="wrap grid grid-cols-[1fr_1.05fr] gap-x-16 upto-1024:grid-cols-[minmax(0,1fr)] upto-1024:gap-y-10">
        <div className="min-w-0 self-end">
          <Chapter className="reveal"><span>01</span> The gap — and the fix</Chapter>
          <h2 className="reveal mb-4 text-[clamp(30px,3.3vw,44px)] leading-[1.08] [&_em]:not-italic [&_em]:text-red">Talent, expertise and opportunity already exist. <em>They just don&apos;t meet.</em></h2>
          <p className="reveal max-w-[540px] text-[17px] text-ink-2">Every group has something the others need — and a problem it can&apos;t solve alone. Tap a group on the map to see its gap, then switch GCODE on to see what changes.</p>


        </div>

        <div className="min-w-0 self-start upto-1024:order-3">
          {/* .is-swap is toggled on this element via classList (see effect above); children fade with in-[.is-swap]: */}
          <article ref={detailRef} className="reveal mt-8 rounded-[18px] upto-1024:mt-0 border border-line bg-white p-6 shadow-[0_24px_48px_-32px_#1a2f3f55] upto-600:p-[18px]" aria-live="polite">
            <p className={`mb-3 flex items-center gap-2.5 ${SWAP}`}>
              <img className="size-8 rounded-[10px] border border-line bg-white p-1" src={icon(d.icon)} alt="" />
              <span className="text-[13px] font-bold uppercase tracking-[.08em] text-navy">{d.label}</span>
            </p>
            <p className={`mb-[18px] font-display text-[21px] font-semibold leading-[1.3] text-navy ${SWAP}`}>{d.quote}</p>
            <div className="grid grid-cols-2 gap-3 upto-600:grid-cols-1">
              <div className="grid gap-1 rounded-xl bg-page px-4 py-3.5"><small className={LABEL}>{d.p} bring</small><b className={`text-[14.5px] font-semibold leading-[1.4] text-navy ${SWAP}`}>{d.has}</b></div>
              <div className="grid gap-1 rounded-xl bg-page px-4 py-3.5"><small className={LABEL}>{d.p} need</small><b className={`text-[14.5px] font-semibold leading-[1.4] text-navy ${SWAP}`}>{d.need}</b></div>
            </div>
            <div className="mt-3 grid gap-2">
              {(["off", "on"] as const).map((m) => {
                const active = text.mode === m;
                return (
                  <p key={m} className={cn(
                    "flex items-baseline gap-3 rounded-xl border-l-[3px] px-4 py-3 transition-[background-color,border-color,opacity] duration-[400ms] upto-600:flex-col upto-600:gap-1",
                    m === "on" ? "border-red bg-red-soft" : "border-ink-2 bg-[#1b30410a]",
                    !active && "opacity-45",
                  )}>
                    <span className={cn("w-[118px] flex-none whitespace-nowrap text-[11.5px] font-bold uppercase tracking-[.08em] upto-600:w-auto", m === "on" ? "text-red" : "text-ink-2")}>{m === "on" ? "With GCODE" : "Without GCODE"}</span>
                    <b className={cn("text-[14.5px] font-medium leading-[1.45] text-ink", SWAP, m === "off" && !active && "line-through decoration-ink-2/40")}>{m === "on" ? d.on : d.off}</b>
                  </p>
                );
              })}
            </div>
          </article>
        </div>

        <div className="reveal col-start-2 row-span-2 row-start-1 flex min-w-0 flex-col items-center gap-4 self-center upto-1024:col-start-1 upto-1024:row-span-1 upto-1024:row-start-auto upto-1024:order-2">
              <button
                className={cn(
                  "relative z-[3] inline-flex cursor-pointer items-center gap-3.5 rounded-full border border-line-2 bg-white px-[18px] py-2.5 font-sans text-[15px] font-semibold leading-[normal] shadow-[0_10px_30px_-18px_#1a2f3f55] transition-[border-color,box-shadow] duration-300 hover:border-navy",
                  "upto-420:gap-2.5 upto-420:px-3.5 upto-420:py-2 upto-420:text-[13.5px]",
                  on && "border-[#c8323c55] shadow-[0_10px_30px_-16px_#c8323c66] hover:border-[#c8323c55]",
                )}
                type="button" role="switch" aria-checked={on} aria-label="Show the community with GCODE" onClick={toggle}
              >
                <span className={cn("whitespace-nowrap transition-[color,opacity] duration-300", on ? "text-ink-2 opacity-60" : "text-navy")}>Without GCODE</span>
                <span className={cn("relative h-[34px] w-16 flex-none rounded-full shadow-[inset_0_1px_3px_rgba(15,29,41,.2)] transition-[background-color] duration-[400ms] ease-brand upto-420:h-[30px] upto-420:w-14", on ? "bg-red" : "bg-[#c9d0d7]")} aria-hidden="true">
                  <span className={cn(
                    "absolute left-[3px] top-[3px] grid size-7 place-items-center overflow-hidden rounded-full bg-white shadow-[0_2px_6px_rgba(15,29,41,.3)] transition-[translate] duration-[450ms] ease-[cubic-bezier(.5,1.6,.4,1)] upto-420:size-6",
                    on && "translate-x-[30px] upto-420:translate-x-[26px]",
                  )}>
                    {/* Shows just the "G" ring from the wordmark */}
                    <img className={cn("size-[22px] object-cover object-[3%_50%] transition-[filter] duration-[400ms] upto-420:size-[19px]", !on && "[filter:grayscale(1)_opacity(.6)]")} src="/assets/gcode-logo.png" alt="" />
                  </span>
                </span>
                <span className={cn("whitespace-nowrap transition-[color,opacity] duration-300", on ? "text-red" : "text-ink-2 opacity-60")}>With GCODE</span>
              </button>
        <div className="relative mx-auto aspect-square w-full min-w-0 max-w-[560px] before:absolute before:inset-[6%] before:rounded-full before:bg-[radial-gradient(circle,#fff_0%,#ffffff00_70%)] before:content-[''] upto-1024:max-w-[480px]" ref={mapRef} data-state={mode} data-sel={sel}>
          <svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 500 500" aria-hidden="true">
            <circle className="fill-none stroke-line-2 [stroke-dasharray:3_7] [stroke-width:1.5]" cx="250" cy="250" r="185" />
            {GAP_GROUPS.map((g) => {
              const hot = g.key === sel || cur.from.includes(g.key);
              return (
                <Fragment key={g.key}>
                  <line className={cn("stroke-[#9aa5b1] stroke-2 transition-opacity duration-500 [stroke-dasharray:5_6] [stroke-linecap:round]", on && "opacity-0")} x1={g.pos[0]} y1={g.pos[1]} x2={g.spokeEnd[0]} y2={g.spokeEnd[1]} />
                  <line className={cn("stroke-2 transition-[opacity,stroke] duration-500", hot ? "stroke-[#c8323c40]" : "stroke-[#1b304133]", on ? "opacity-100" : "opacity-0")} data-k={g.key} x1="250" y1="250" x2={g.pos[0]} y2={g.pos[1]} />
                </Fragment>
              );
            })}
            <g>
              {cur.from.map((k) => {
                const [bx, by] = BY_KEY[k].pos;
                if (on) {
                  // Drawn from the provider to the selected group so the dashes flow *into* the group that needs help
                  return <path key={`${sel}-${k}-on`} className="animate-dash fill-none stroke-red opacity-90 [stroke-dasharray:8_8] [stroke-linecap:round] [stroke-width:2.5]" d={`M${bx},${by} Q250,250 ${ax},${ay}`} />;
                }
                // Direct attempt that never connects: dotted line broken by an ✕ in the middle
                const mx = (ax + bx) / 2, my = (ay + by) / 2;
                return (
                  <Fragment key={`${sel}-${k}-off`}>
                    <path className="fill-none stroke-[#b9c1ca] [stroke-dasharray:2_7] [stroke-linecap:round] [stroke-width:2.5]" d={`M${ax},${ay} L${bx},${by}`} />
                    <g>
                      <circle className="fill-white stroke-[#c9d0d7] [stroke-width:1.5]" cx={mx} cy={my} r="11" />
                      <text className="fill-red [dominant-baseline:central] [font:700_14px_var(--font-sans)] [text-anchor:middle]" x={mx} y={my}>✕</text>
                    </g>
                  </Fragment>
                );
              })}
            </g>
          </svg>
          <div className={cn(
            "absolute left-1/2 top-1/2 grid aspect-square w-[27%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 bg-white transition-[border-color,box-shadow] duration-500",
            on ? "animate-hubpulse border-solid border-transparent shadow-[0_0_0_10px_var(--color-red-soft),0_24px_50px_-20px_#1a2f3f66]" : "border-dashed border-[#b9c1ca]",
          )}>
            <span className={cn("font-display text-[44px] font-extrabold text-[#b9c1ca] transition-opacity duration-[400ms] upto-600:text-[30px]", on && "opacity-0")}>?</span>
            <img className={cn("absolute w-[74%] transition-[opacity,scale] duration-500 ease-brand", on ? "scale-100 opacity-100" : "scale-80 opacity-0")} src="/assets/gcode-logo.png" alt="GCODE" />
          </div>
          {GAP_GROUPS.map((g) => {
            const isSel = g.key === sel;
            const isMatch = on && cur.from.includes(g.key);
            return (
              <button key={g.key} type="button" aria-label={g.aria} onClick={() => pick(g.key)}
                className="group/node absolute left-(--x) top-(--y) z-[2] grid -translate-x-1/2 -translate-y-1/2 cursor-pointer justify-items-center gap-2 border-0 bg-transparent p-0"
                style={{ ["--x" as string]: pct(g.pos[0]), ["--y" as string]: pct(g.pos[1]) }}>
                <span className={cn(
                  "grid size-[72px] place-items-center rounded-[22px] border-[1.5px] border-line-2 bg-white shadow-[0_14px_30px_-18px_#1a2f3f66] transition-[translate,scale,border-color,box-shadow,filter,opacity] duration-[350ms] ease-brand group-hover/node:-translate-y-[3px] upto-600:size-[52px] upto-600:rounded-2xl",
                  !on && !isSel && "opacity-70 grayscale",
                  isSel && "scale-[1.08] border-navy shadow-[0_0_0_5px_#1b304114,0_18px_36px_-18px_#1a2f3f88]",
                  isMatch && "border-red shadow-[0_0_0_5px_var(--color-red-soft),0_18px_36px_-18px_#1a2f3f88]",
                )}>
                  <img className="size-10 upto-600:size-[30px]" src={icon(g.icon)} alt="" />
                </span>
                <span className={cn(
                  "whitespace-nowrap rounded-full border border-line bg-white px-2.5 py-[3px] text-[13px] font-semibold text-navy transition-[color,background-color] duration-300 upto-600:px-[7px] upto-600:py-0.5 upto-600:text-[11px]",
                  !on && "text-ink-2",
                  isSel && "border-navy bg-navy text-white",
                  isMatch && "border-[#c8323c40] text-red",
                )}>{g.label}</span>
              </button>
            );
          })}
          <p className={cn("absolute inset-x-0 -bottom-2 text-center text-[14px] font-semibold", on ? "text-red" : "text-ink-2")}>{on ? "One community. Every need has a match." : "Five groups, working in silos."}</p>
        </div>
        </div>
      </div>
    </section>
  );
}
