"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { callAuth } from "@/lib/auth/client";
import { cn } from "@/lib/cn";
import { ADVISORY, AFTER_SIGN_IN, AUDIENCES, EVENTS_APP, MY_PROFILE, NAV_OFFERINGS, SIGNIN, SIGNUP, homeFor, icon, type NavItem } from "@/lib/site";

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
          "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-transparent px-3 font-sans text-[14.5px] font-medium leading-none text-ink-2 transition-colors duration-200",
          // Chevron
          "after:size-[7px] after:border-b-[1.5px] after:border-r-[1.5px] after:border-current after:transition-transform after:duration-[250ms] after:ease-brand after:content-[''] after:[transform:translateY(-2px)_rotate(45deg)]",
          "group-hover/dd:bg-[#1b304110] group-hover/dd:text-navy group-hover/dd:after:[transform:translateY(1px)_rotate(225deg)]",
          "aria-expanded:bg-[#1b304110] aria-expanded:text-navy aria-expanded:after:[transform:translateY(1px)_rotate(225deg)]",
          `upto-1080:h-auto upto-1080:w-full upto-1080:justify-between upto-1080:p-3 upto-1080:text-[16px] upto-1080:text-navy`,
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

const NAV_LINK = `inline-flex h-9 items-center rounded-lg px-3 text-[14.5px] font-medium leading-none text-ink-2 transition-colors duration-200 hover:bg-[#1b304110] hover:text-navy upto-1080:h-auto upto-1080:p-3 upto-1080:text-[16px]`;
const MENU_ITEM = "flex w-full items-center rounded-[10px] px-3 py-2.5 text-left text-[14px] font-medium text-navy transition-colors duration-200 hover:bg-[#1b30410b]";

/** Signed-in account menu: who you are, the GCODE apps, sign out. */
function AccountMenu({ name, email, open, onToggle, onSignOut }: {
  name: string;
  email?: string;
  open: boolean;
  onToggle: () => void;
  onSignOut: () => void;
}) {
  return (
    <div className="group/acc relative" data-dd>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={`Account menu for ${name}`}
        onClick={onToggle}
        className="flex h-10 cursor-pointer items-center gap-2 rounded-full border border-line bg-white py-1 pl-1 pr-3 transition-colors duration-200 hover:border-line-2 aria-expanded:border-line-2"
      >
        <span aria-hidden className="grid size-8 place-items-center rounded-full bg-navy text-[13px] font-semibold text-white">{name[0]?.toUpperCase()}</span>
        <span className="max-w-[120px] truncate text-[14px] font-semibold text-navy">{name}</span>
        <span aria-hidden className="size-[6px] border-b-[1.5px] border-r-[1.5px] border-ink-2 transition-transform duration-200 [transform:translateY(-2px)_rotate(45deg)] group-aria-expanded/acc:[transform:translateY(1px)_rotate(225deg)]" />
      </button>
      <div
        role="menu"
        className={cn(
          "invisible absolute right-0 top-[calc(100%+10px)] z-[60] grid w-[260px] -translate-y-1.5 gap-0.5 rounded-2xl border border-line bg-white p-2 opacity-0 shadow-[0_30px_60px_-24px_#1a2f3f59] transition-[opacity,translate,visibility] duration-200 ease-brand",
          open && "visible translate-y-0 opacity-100",
        )}
      >
        <div className="mb-1 border-b border-line px-3 pb-3 pt-2">
          <p className="truncate text-[14.5px] font-semibold text-navy">{name}</p>
          {email && <p className="truncate text-[12.5px] text-ink-2">{email}</p>}
        </div>
        <a role="menuitem" className={MENU_ITEM} href={MY_PROFILE}>View my profile</a>
        <a role="menuitem" className={MENU_ITEM} href={AFTER_SIGN_IN}>Advisory dashboard</a>
        <a role="menuitem" className={MENU_ITEM} href={`${ADVISORY}/directory`}>Find an expert</a>
        <div className="my-1 h-px bg-line" />
        <button role="menuitem" type="button" onClick={onSignOut} className={cn(MENU_ITEM, "cursor-pointer text-red")}>Sign out</button>
      </div>
    </div>
  );
}
const BURGER_BAR = "absolute inset-x-[11px] h-0.5 rounded-sm bg-navy transition-[rotate,top] duration-[250ms] ease-brand";

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDd, setOpenDd] = useState<number | null>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  // The signed-in person (first name, email), or null. From /api/v1/auth/me (the session cookie itself is httpOnly).
  const [user, setUser] = useState<{ name: string; email?: string } | null>(null);

  useEffect(() => {
    let live = true;
    fetch("/api/v1/auth/me", { credentials: "same-origin" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (live && d?.data) setUser({ name: (d.data.fullName || "Account").split(" ")[0], email: d.data.email || undefined }); })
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
    setOpenDd(null);
  }

  // Off the home page, links back to it need ?via= for signed-in people, or proxy.ts sends them to Advisory.
  const home = isHome ? "" : homeFor(!!user);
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
        <Link href={isHome ? "#top" : homeFor(!!user)} aria-label="GCODE home">
          <img className="h-10 w-auto" src="/assets/gcode-logo.png" alt="GCODE – Power it up" width={111} height={48} />
        </Link>
        <nav
          id="navLinks"
          aria-label="Primary"
          onClick={(e) => { if ((e.target as Element).closest("a")) setMenuOpen(false); }}
          className={cn(
            "flex items-center gap-0.5 upto-1080:items-stretch",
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
          <div className={`hidden flex-wrap gap-2 border-t border-line pt-4 mt-2 upto-1080:flex`}>
            {user ? (
              <>
                <p className="flex-[1_1_100%] text-[13px] text-ink-2">Signed in as <b className="text-navy">{user.name}</b></p>
                <a className={buttonClass("navy", "md", "flex-[1_1_100%]")} href={EVENTS_APP}>Explore Events</a>
                <a className={buttonClass("line", "md", "flex-1")} href={MY_PROFILE}>View my profile</a>
                <a className={buttonClass("line", "md", "flex-1")} href={AFTER_SIGN_IN}>My dashboard</a>
                <button type="button" onClick={signOut} className={buttonClass("line", "md", "flex-[1_1_100%]")}>Sign out</button>
              </>
            ) : (
              <>
                <a className={buttonClass("line", "md", "flex-[1_1_100%]")} href={EVENTS_APP}>Explore Events</a>
                <Link className={buttonClass("line", "md", "flex-1")} href={SIGNIN}>Sign in</Link>
                <Link className={buttonClass("navy", "md", "flex-1")} href={SIGNUP}>Join now</Link>
              </>
            )}
          </div>
        </nav>
        <div className={`flex items-center gap-3 upto-1080:hidden`}>
          {/* GCODE Events, for everyone: every other call to action on this site already leads to Advisory. */}
          <a className={buttonClass("line", "sm")} href={EVENTS_APP}>Explore Events</a>
          {user ? (
            <>
              <AccountMenu name={user.name} email={user.email} open={openDd === 2} onToggle={() => toggleDd(2)} onSignOut={signOut} />
            </>
          ) : (
            <>
              <Link className="inline-flex h-9 items-center rounded-lg px-3 text-[14.5px] font-semibold text-navy transition-colors duration-200 hover:bg-[#1b304110]" href={SIGNIN}>Sign in</Link>
              <Link className={buttonClass("navy", "sm")} href={SIGNUP}>Join now</Link>
            </>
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
