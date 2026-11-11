"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AUDIENCES, EVENTS_APP, NAV_OFFERINGS, SIGNIN, SIGNUP, icon, type NavItem } from "@/lib/site";

function Dropdown({ label, items, open, onToggle, current }: {
  label: string;
  items: NavItem[];
  open: boolean;
  onToggle: () => void;
  current: string;
}) {
  return (
    <div className={`dd${open ? " is-open" : ""}`}>
      <button className="dd__btn" type="button" aria-expanded={open} onClick={onToggle}>{label}</button>
      <div className="dd__menu">
        {items.map((it) => (
          <Link key={it.href} href={it.href} aria-current={it.href === current ? "page" : undefined}>
            <img src={icon(it.icon)} alt="" />
            <span><b>{it.label}</b><small>{it.desc}</small></span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDd, setOpenDd] = useState<number | null>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  // Scrolled border + reading progress bar
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) barRef.current.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  // Escape closes the mobile menu; clicks outside close dropdowns
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
    const onClick = (e: MouseEvent) => { if (!(e.target as Element).closest(".dd")) setOpenDd(null); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  // Close menus after navigating
  useEffect(() => {
    setMenuOpen(false);
    setOpenDd(null);
  }, [pathname]);

  const home = isHome ? "" : "/";
  const toggleDd = (i: number) => setOpenDd((cur) => (cur === i ? null : i));

  return (
    <header className={`nav${scrolled ? " is-scrolled" : ""}`} id="nav">
      <div className="nav__inner">
        <Link href={isHome ? "#top" : "/"} className="nav__logo" aria-label="GCODE home">
          <img src="/assets/gcode-logo.png" alt="GCODE – Power it up" width={111} height={48} />
        </Link>
        <nav
          className={`nav__links${menuOpen ? " is-open" : ""}`}
          id="navLinks"
          aria-label="Primary"
          onClick={(e) => { if ((e.target as Element).closest("a")) setMenuOpen(false); }}
        >
          <Dropdown label="Offerings" items={NAV_OFFERINGS} current={pathname} open={openDd === 0} onToggle={() => toggleDd(0)} />
          <Dropdown label="Who it's for" items={AUDIENCES} current={pathname} open={openDd === 1} onToggle={() => toggleDd(1)} />
          <Link href={`${home}#how`}>How it works</Link>
          <Link href={`${home}#faq`}>FAQ</Link>
          <div className="nav__mobile-cta">
            <a className="btn btn--line" href={SIGNIN}>Sign in</a>
            <a className="btn btn--navy" href={SIGNUP}>Join now</a>
          </div>
        </nav>
        <div className="nav__cta">
          <a className="nav__pill" href={EVENTS_APP}><span className="live"></span> GCODE Events <span aria-hidden="true">↗</span></a>
          <a className="nav__signin" href={SIGNIN}>Sign in</a>
          <a className="btn btn--navy btn--sm" href={SIGNUP}>Join now</a>
        </div>
        <button
          className="nav__burger"
          id="burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span></span><span></span>
        </button>
      </div>
      <div className="progress" aria-hidden="true"><span ref={barRef} id="progressBar"></span></div>
    </header>
  );
}
