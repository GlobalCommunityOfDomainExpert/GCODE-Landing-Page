import type { ReactNode } from "react";
import Link from "next/link";
import { EVENTS_APP } from "@/lib/site";
import AuthAside from "./_components/AuthAside";

const NAV =
  "inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[14px] font-medium text-ink-2 transition-colors hover:bg-[#1b304110] hover:text-navy";

/** Full-page sign-in / sign-up: brand panel on the left, form on the right. No site header. */
export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-svh grid-cols-[minmax(0,5fr)_minmax(0,6fr)] upto-960:grid-cols-1">
      <AuthAside />

      <main id="main" className="flex min-h-svh flex-col bg-white">
        <header className="flex items-center justify-between gap-3 px-10 py-4 upto-600:px-4">
          <Link href="/" className="hidden upto-960:block" aria-label="GCODE home">
            <img className="h-10 w-auto" src="/assets/gcode-logo.png" alt="GCODE" width={111} height={48} />
          </Link>
          <nav aria-label="Leave sign-in" className="ml-auto flex items-center gap-1">
            <a href={EVENTS_APP} className={NAV}>
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                <rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" />
              </svg>
              Browse events
            </a>
            <span aria-hidden className="h-4 w-px bg-line-2" />
            <Link href="/" className={NAV}>
              <span aria-hidden>←</span>
              <span className="upto-480:hidden">Back to home</span>
              <span className="hidden upto-480:inline">Home</span>
            </Link>
          </nav>
        </header>

        <div className="flex flex-1 items-center justify-center px-10 py-4 upto-600:px-4">
          <div className="w-full max-w-[400px]">{children}</div>
        </div>

        <footer className="px-10 py-4 text-center text-[12.5px] text-ink-2 upto-600:px-4">
          © {new Date().getFullYear()} GCODE · Global Community of Domain Experts
        </footer>
      </main>
    </div>
  );
}
