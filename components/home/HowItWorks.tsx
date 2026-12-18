"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { HOW_STEPS } from "@/data/home";
import { Chapter } from "@/components/ui";
import { cn } from "@/lib/cn";

const pad = (n: number) => String(n).padStart(2, "0");

/** "03 How it works": the step nearest the middle of the viewport is highlighted; the rail fills up to it. */
export default function HowItWorks() {
  const listRef = useRef<HTMLOListElement>(null);
  const refs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(refs.current.indexOf(e.target as HTMLLIElement));
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  // Fill the rail from the first circle to the centre of the active one
  useLayoutEffect(() => {
    const list = listRef.current;
    const num = refs.current[active]?.querySelector(".step__n");
    if (!list || !num) return;
    const update = () => {
      const r = num.getBoundingClientRect();
      const railTop = parseFloat(getComputedStyle(list, "::before").top) || 0;
      const fill = r.top + r.height / 2 - list.getBoundingClientRect().top - railTop;
      list.style.setProperty("--fill", `${Math.max(0, fill)}px`);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, [active]);

  return (
    <div className="bg-white">
    <section className="wrap grid grid-cols-[0.9fr_1.1fr] items-start gap-16 py-24 upto-720:py-16 upto-960:grid-cols-1 upto-960:gap-9" id="how">
      <div className="sticky top-[100px] upto-960:static">
        <Chapter className="reveal"><span>03</span> How it works</Chapter>
        <h2 className="reveal mb-4 text-[clamp(32px,4vw,48px)]">From sign-up to impact in four steps.</h2>
        <p className="reveal text-[17px] text-ink-2 [&_b]:text-navy">Whoever you are, the journey on GCODE follows the same arc: <b>connect</b>, <b>collaborate</b>, <b>contribute</b>.</p>
        <figure className="reveal relative mt-7 aspect-[16/10] overflow-hidden rounded-card shadow-[0_30px_60px_-40px_#1a2f3f80] upto-960:hidden">
          <picture><source srcSet="/assets/img/photo-mentorship.webp" type="image/webp" /><img className="h-full w-full object-cover" src="/assets/img/photo-mentorship.jpg" alt="A senior advisor and a founder going through a business plan together" loading="lazy" /></picture>
          <figcaption aria-hidden="true" className="absolute bottom-3.5 left-3.5 flex items-center gap-2.5 rounded-full bg-[#ffffffeb] py-2 pl-2 pr-3.5 text-[13.5px] text-ink-2 shadow-[0_10px_24px_-14px_#1a2f3f80] backdrop-blur-[8px]">
            <b className="grid h-[30px] min-w-[30px] place-items-center rounded-full bg-red px-2 font-display text-[13px] text-white">{pad(active + 1)}</b>
            <span><strong className="font-semibold text-navy">Step {active + 1} of {HOW_STEPS.length}</strong> · {HOW_STEPS[active].phase}</span>
          </figcaption>
        </figure>
      </div>

      {/* --pad insets each card so the number circle sits inside it; ::before is the rail, ::after the red fill up to the active step */}
      <ol ref={listRef} className={cn(
        "relative grid gap-3.5 [--n:56px] [--pad:22px] upto-960:gap-2.5 upto-960:[--n:44px] upto-960:[--pad:14px]",
        "before:absolute before:bottom-[54px] before:left-[calc(var(--pad)+var(--n)/2-1px)] before:top-[54px] before:w-0.5 before:rounded-sm before:bg-line-2 before:content-['']",
        "after:absolute after:left-[calc(var(--pad)+var(--n)/2-1px)] after:top-[54px] after:h-[var(--fill,0px)] after:w-0.5 after:rounded-sm after:bg-red after:transition-[height] after:duration-[600ms] after:ease-brand after:content-['']",
        "upto-960:before:bottom-[42px] upto-960:before:top-[42px] upto-960:after:top-[42px]",
      )}>
        {HOW_STEPS.map((s, i) => {
          const isActive = i === active, isDone = i < active;
          return (
            <li key={s.title} ref={(el) => { refs.current[i] = el; }} aria-current={isActive ? "step" : undefined}
              className={cn(
                "relative z-[1] grid grid-cols-[var(--n)_1fr] gap-[22px] rounded-card border border-transparent py-[26px] pl-(--pad) pr-7 transition-[background-color,box-shadow,border-color,opacity] duration-[400ms] upto-960:gap-3.5 upto-960:py-5 upto-960:pr-4",
                isActive ? "border-line bg-card opacity-100 shadow-[0_30px_60px_-36px_#1a2f3f73]" : "hover:bg-white/50 hover:opacity-100",
                isDone ? "opacity-[.85]" : !isActive && "opacity-[.62]",
              )}>
              <span aria-hidden="true" className={cn(
                "relative z-[1] grid size-(--n) place-items-center rounded-full border-2 font-display text-[18px] font-extrabold transition-all duration-[400ms] ease-brand upto-960:text-[15px]",
                isActive ? "scale-[1.06] border-red bg-red text-white shadow-[0_0_0_7px_var(--color-red-soft)]" : isDone ? "border-navy bg-navy text-white" : "border-line-2 bg-page text-navy",
              )}>{pad(i + 1)}</span>
              <div>
                <p className={cn("mt-0.5 text-[15.5px] font-semibold uppercase tracking-[.12em] transition-colors duration-[400ms] upto-960:text-[15px]", isActive ? "text-red" : "text-ink-2")}>{s.phase}</p>
                <h3 className="mb-2.5 mt-1.5 text-[24px] upto-960:text-[20px]">{s.title}</h3>
                <p className="max-w-[520px] text-[15.5px] text-ink-2 upto-960:text-[15px]">{s.text}</p>
                <div className="mt-[18px] flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span key={t} className={cn("rounded-full px-[11px] py-[5px] text-[12.5px] font-medium transition-[background-color,color] duration-[400ms]", isActive ? "bg-red-soft text-red" : "bg-[#1b30410d] text-navy")}>{t}</span>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
    </div>
  );
}
