"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { callAuth } from "@/lib/auth/client";
import { cn } from "@/lib/cn";
import { AUDIENCES, NAV_OFFERINGS, SIGNIN, SIGNUP, icon, type NavItem } from "@/lib/site";


function Dropdown({ label, items, open, onToggle, current }: {
  label: string;
  items: NavItem[];
  open: boolean;
  onToggle: () => void;
  current: string;
}) {
  return (
    <div className="group/dd relative" data-dd>
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className={cn(
          "inline-flex cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-transparent px-3 py-2 font-sans text-[14.5px] font-medium leading-[normal] text-ink-2 transition-colors duration-200",
          // Chevron
          "after:size-[7px] after:border-b-[1.5px] after:border-r-[1.5px] after:border-current after:transition-transform after:duration-[250ms] after:ease-brand after:content-[''] after:[transform:translateY(-2px)_rotate(45deg)]",
          "group-hover/dd:bg-[#1b304110] group-hover/dd:text-navy group-hover/dd:after:[transform:translateY(1px)_rotate(225deg)]",
          "aria-expanded:bg-[#1b304110] aria-expanded:text-navy aria-expanded:after:[transform:translateY(1px)_rotate(225deg)]",
          `upto-1080:w-full upto-1080:justify-between upto-1080:p-3 upto-1080:text-[16px] upto-1080:text-navy`,
        )}
      >
        {label}
      </button>
      <div className={cn(
        "invisible absolute -left-2 top-[calc(100%+10px)] z-[60] grid w-[330px] -translate-y-1.5 gap-0.5 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-[0_30px_60px_-24px_#1a2f3f59] transition-[opacity,translate,visibility] duration-200 ease-brand",
        // Hover bridge across the gap between button and menu
        "before:absolute before:inset-x-0 before:-top-3 before:h-3 before:content-['']",
        "group-focus-within/dd:visible group-focus-within/dd:translate-y-0 group-focus-within/dd:opacity-100",
        "group-hover/dd:visible group-hover/dd:translate-y-0 group-hover/dd:opacity-100",
        open && "visible translate-y-0 opacity-100",
        // Mobile: inline accordion
        `upto-1080:visible upto-1080:static upto-1080:hidden upto-1080:w-auto upto-1080:translate-y-0 upto-1080:border-0 upto-1080:p-0 upto-1080:pb-2 upto-1080:opacity-100 upto-1080:shadow-none`,
        open && `upto-1080:grid`,
      )}>
        {items.map((it) => (
          <Link
            key={it.href}
            href={it.href}
            aria-current={it.href === current ? "page" : undefined}
            className="group/item flex items-center gap-3 rounded-[10px] px-3 py-2.5 transition-colors duration-200 hover:bg-[#1b30410b] aria-[current=page]:bg-[#1b30410b]"
          >
            <img className="size-[34px] flex-none rounded-[10px] border border-line bg-white p-1.5" src={icon(it.icon)} alt="" />
            <span className="grid leading-[1.3]">
              <b className="text-[14.5px] font-semibold text-navy group-aria-[current=page]/item:text-red">{it.label}</b>
              <small className="text-[12.5px] text-ink-2">{it.desc}</small>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

const NAV_LINK = `rounded-lg px-3 py-2 text-[14.5px] font-medium text-ink-2 transition-colors duration-200 hover:bg-[#1b304110] hover:text-navy upto-1080:p-3 upto-1080:text-[16px]`;
const BURGER_BAR = "absolute inset-x-[11px] h-0.5 rounded-sm bg-navy transition-[rotate,top] duration-[250ms] ease-brand";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDd, setOpenDd] = useState<number | null>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  // First name of the signed-in person, or null. From /api/v1/auth/me (the session cookie itself is httpOnly).
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/v1/auth/me", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (live && d?.data) setUser((d.data.fullName || "Account").split(" ")[0]); })
      .catch(() => {});
    return () => { live = false; };
  }, [pathname]);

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
    const onClick = (e: MouseEvent) => { if (!(e.target as Element).closest("[data-dd]")) setOpenDd(null); };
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

  async function signOut() {
    await callAuth("sign-out", {});
    setUser(null);
    setMenuOpen(false);
  }

  const home = isHome ? "" : "/";
  const toggleDd = (i: number) => setOpenDd((cur) => (cur === i ? null : i));

  return (
    <header
      id="nav"
      className={cn(
        "sticky top-0 z-50 border-b border-transparent bg-[rgba(243,243,241,.8)] backdrop-blur-[14px] backdrop-saturate-[180%] transition-[border-color,background-color] duration-[250ms]",
        scrolled && "border-line bg-white/88",
      )}
    >
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-5 px-4 sm:px-7">
        <Link href={isHome ? "#top" : "/"} aria-label="GCODE home">
          <img className="h-10 w-auto" src="/assets/gcode-logo.png" alt="GCODE – Power it up" width={111} height={48} />
        </Link>
        <nav
          id="navLinks"
          aria-label="Primary"
          onClick={(e) => { if ((e.target as Element).closest("a")) setMenuOpen(false); }}
          className={cn(
            "flex gap-0.5",
            `upto-1080:invisible upto-1080:absolute upto-1080:inset-x-0 upto-1080:top-[68px] upto-1080:max-h-[calc(100vh-68px)] upto-1080:-translate-y-2 upto-1080:flex-col upto-1080:overflow-y-auto`,
            `upto-1080:border-b upto-1080:border-line upto-1080:bg-white upto-1080:px-4 upto-1080:pb-5 upto-1080:pt-3 upto-1080:opacity-0 upto-1080:shadow-[0_20px_40px_-20px_#1a2f3f40]`,
            `upto-1080:transition-[opacity,translate,visibility] upto-1080:duration-[250ms] upto-1080:ease-brand`,
            menuOpen && `upto-1080:visible upto-1080:translate-y-0 upto-1080:opacity-100`,
          )}
        >
          <Dropdown label="Offerings" items={NAV_OFFERINGS} current={pathname} open={openDd === 0} onToggle={() => toggleDd(0)} />
          <Dropdown label="Who it's for" items={AUDIENCES} current={pathname} open={openDd === 1} onToggle={() => toggleDd(1)} />
          <Link className={NAV_LINK} href={`${home}#how`}>How it works</Link>
          <Link className={NAV_LINK} href={`${home}#faq`}>FAQ</Link>
          <div className={`hidden flex-wrap gap-2 pt-2.5 upto-1080:flex`}>
            <a className={buttonClass("red", "md", "flex-[1_1_100%]")} href="/events">GCODE Events</a>
            {user ? (
              <button type="button" onClick={signOut} className={buttonClass("line", "md", "flex-1")}>Sign out</button>
            ) : (
              <>
                <Link className={buttonClass("line", "md", "flex-1")} href={SIGNIN}>Sign in</Link>
                <Link className={buttonClass("navy", "md", "flex-1")} href={SIGNUP}>Join now</Link>
              </>
            )}
          </div>
        </nav>
        <div className={`flex items-center gap-[18px] upto-1080:hidden`}>
          {!user && <Link className="text-[14.5px] font-semibold text-navy hover:text-red" href={SIGNIN}>Sign in</Link>}
          <a className={buttonClass("line", "sm", "border-red text-red hover:border-red hover:bg-red hover:text-white")} href="/events">GCODE Events</a>
          {user ? (
            <>
              <span className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-navy">
                <span aria-hidden className="grid size-7 place-items-center rounded-full bg-navy text-[12px] text-white">{user[0]?.toUpperCase()}</span>
                {user}
              </span>
              <button type="button" onClick={signOut} className={buttonClass("navy", "sm")}>Sign out</button>
            </>
          ) : (
            <Link className={buttonClass("navy", "sm")} href={SIGNUP}>Join now</Link>
          )}
        </div>
        <button
          className={`group/b relative hidden size-[42px] cursor-pointer rounded-[10px] border border-line-2 bg-white upto-1080:block`}
          id="burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span className={`${BURGER_BAR} top-[15px] group-aria-expanded/b:top-5 group-aria-expanded/b:rotate-45`}></span>
          <span className={`${BURGER_BAR} top-6 group-aria-expanded/b:top-5 group-aria-expanded/b:-rotate-45`}></span>
        </button>
      </div>
      <div className="absolute inset-x-0 -bottom-px h-0.5" aria-hidden="true">
        <span ref={barRef} id="progressBar" className="block h-full w-0 bg-red transition-[width] duration-100 ease-linear"></span>
      </div>
    </header>
  );
}
