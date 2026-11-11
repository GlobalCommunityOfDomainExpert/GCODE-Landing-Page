"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { HOW_STEPS } from "@/data/home";

const pad = (n: number) => String(n).padStart(2, "0");

/** "02 How it works": the step nearest the middle of the viewport is highlighted; the rail fills up to it. */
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
    <section className="how wrap" id="how">
      <div className="how__side">
        <p className="chapter reveal"><span>02</span> How it works</p>
        <h2 className="reveal">From sign-up to impact in four steps.</h2>
        <p className="reveal">Whoever you are, the journey on GCODE follows the same arc: <b>connect</b>, <b>collaborate</b>, <b>contribute</b>.</p>
        <figure className="how__img reveal">
          <img src="/assets/img/card-mentorship.jpg" alt="Two professionals in conversation" loading="lazy" />
          <figcaption aria-hidden="true">
            <b>{pad(active + 1)}</b>
            <span><strong>Step {active + 1} of {HOW_STEPS.length}</strong> · {HOW_STEPS[active].phase}</span>
          </figcaption>
        </figure>
      </div>

      <ol className="steps" ref={listRef}>
        {HOW_STEPS.map((s, i) => (
          <li key={s.title} ref={(el) => { refs.current[i] = el; }}
            className={`step${i === active ? " is-active" : i < active ? " is-done" : ""}`}
            aria-current={i === active ? "step" : undefined}>
            <span className="step__n" aria-hidden="true">{pad(i + 1)}</span>
            <div>
              <p className="step__phase">{s.phase}</p>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="step__on">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
