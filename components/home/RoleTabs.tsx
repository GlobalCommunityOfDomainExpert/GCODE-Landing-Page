"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type RoleTab = { id: string; label: string; panel: ReactNode };

/** Pill tabs; panels are rendered on the server and passed in, only the selection lives here. */
export default function RoleTabs({ tabs }: { tabs: RoleTab[] }) {
  const [active, setActive] = useState(0);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  // Left/right arrows move between tabs, as the ARIA tabs pattern expects
  const onKey = (e: KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    btns.current[next]?.focus();
  };

  return (
    <>
      <div role="tablist" aria-label="Choose who you are" className="reveal no-scrollbar -mx-4 mb-8 flex justify-center gap-2 overflow-x-auto px-4 upto-900:justify-start upto-720:mb-6" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => { btns.current[i] = el; }}
            role="tab"
            type="button"
            id={`role-tab-${t.id}`}
            aria-selected={i === active}
            aria-controls={`role-panel-${t.id}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "flex-none cursor-pointer whitespace-nowrap rounded-full border px-[18px] py-2.5 text-[14.5px] font-semibold transition-colors duration-200",
              i === active ? "border-navy bg-navy text-white" : "border-line-2 bg-white text-navy hover:border-navy",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.id} role="tabpanel" id={`role-panel-${t.id}`} aria-labelledby={`role-tab-${t.id}`} hidden={i !== active}>
          {t.panel}
        </div>
      ))}
    </>
  );
}
