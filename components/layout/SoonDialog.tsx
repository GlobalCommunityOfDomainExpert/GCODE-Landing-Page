"use client";

import { useEffect, useRef, useState } from "react";
import { EVENTS_APP, mailto } from "@/lib/site";
import LaunchPill from "@/components/ui/LaunchPill";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const SOON = {
  advisory: {
    tag: <LaunchPill>Launching end of November 2026</LaunchPill>,
    title: "GCODE Advisory is almost here",
    body: "1:1 video sessions with domain experts — discovery, booking, payments and the call itself, all in one place. The platform is built and launches at the end of this month.",
    subject: "Notify me when GCODE Advisory launches",
  },
  opps: {
    tag: <LaunchPill grey>Coming soon</LaunchPill>,
    title: "Internships, jobs & projects are coming soon",
    body: "We're building a better way to post and find opportunities across the GCODE community. Leave your email and we'll tell you when it opens.",
    subject: "Notify me when GCODE internships and jobs open",
  },
};

type Key = keyof typeof SOON;

/** "Coming soon" dialog for unreleased products. Any link to #soon-advisory or #soon-opps opens it. */
export default function SoonDialog() {
  // Always mounted (hidden) so the CSS open transition plays without waiting for a frame
  const [key, setKey] = useState<Key>("advisory");
  const opened = useRef(false);
  const [open, setOpen] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="#soon-"]');
      if (!a) return;
      const k = a.getAttribute("href")!.slice(6);
      if (!(k in SOON)) return;
      e.preventDefault();
      lastFocus.current = document.activeElement as HTMLElement;
      setKey(k as Key);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (open) {
      opened.current = true;
      document.body.style.overflow = "hidden";
      // The dialog fades in via a visibility transition; elements can't take focus until it has started
      const id = setTimeout(() => closeRef.current?.focus(), 50);
      return () => clearTimeout(id);
    } else if (opened.current) {
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    }
  }, [open]);

  const c = SOON[key];

  return (
    <div
      className={cn(
        "fixed inset-0 z-[200] grid place-items-center bg-[rgba(15,29,41,.55)] p-4 backdrop-blur-[4px] transition-[opacity,visibility] duration-[250ms]",
        open ? "visible opacity-100" : "invisible opacity-0",
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="soonTitle"
      onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
    >
      <div className={cn(
        "relative w-full max-w-[440px] rounded-[22px] bg-white px-7 pb-[26px] pt-8 text-left shadow-[0_40px_80px_-30px_rgba(0,0,0,.5)] transition-transform duration-300 ease-brand",
        open ? "[transform:none]" : "[transform:translateY(12px)_scale(.98)]",
      )}>
        <button ref={closeRef} className="absolute right-3.5 top-3.5 size-9 cursor-pointer rounded-full border border-line-2 bg-white text-[18px] text-navy hover:border-navy" type="button" aria-label="Close" onClick={() => setOpen(false)}>×</button>
        <div className="mb-4">{c.tag}</div>
        <h3 id="soonTitle" className="mb-2.5 pr-8 text-[26px]">{c.title}</h3>
        <p className="text-[15.5px] text-ink-2">{c.body}</p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <a className={buttonClass("navy", "md", "flex-[1_1_auto]")} href={mailto(c.subject)}>Notify me</a>
          <a className={buttonClass("line", "md", "flex-[1_1_auto]")} href={EVENTS_APP}>Explore events</a>
        </div>
      </div>
    </div>
  );
}
