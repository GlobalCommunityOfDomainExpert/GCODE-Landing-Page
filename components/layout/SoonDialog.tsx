"use client";

import { useEffect, useRef, useState } from "react";
import { EVENTS_APP, mailto } from "@/lib/site";
import LaunchPill from "@/components/ui/LaunchPill";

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
      className={`soon${open ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="soonTitle"
      onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}
    >
      <div className="soon__box">
        <button ref={closeRef} className="soon__x" type="button" aria-label="Close" onClick={() => setOpen(false)}>×</button>
        <div className="soon__tag">{c.tag}</div>
        <h3 id="soonTitle">{c.title}</h3>
        <p>{c.body}</p>
        <div className="soon__actions">
          <a className="btn btn--navy" href={mailto(c.subject)}>Notify me</a>
          <a className="btn btn--line" href={EVENTS_APP}>Explore events</a>
        </div>
      </div>
    </div>
  );
}
