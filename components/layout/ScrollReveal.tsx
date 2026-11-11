"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ANIMATIONS_OFF } from "@/lib/motion";

/** Fades `.reveal` elements in as they scroll into view, staggered among siblings. Re-runs on navigation. */
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const items = document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)");
    if (ANIMATIONS_OFF || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target as HTMLElement;
        const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.classList.contains("reveal"));
        el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 6) * 70}ms`;
        el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
