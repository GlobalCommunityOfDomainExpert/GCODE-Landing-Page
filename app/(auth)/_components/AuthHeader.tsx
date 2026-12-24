import type { ReactNode } from "react";

/** Title block at the top of each auth page. */
export default function AuthHeader({ title, subtitle }: { title: string; subtitle?: ReactNode }) {
  return (
    <div className="mb-6">
      <h1 className="text-[clamp(1.6rem,2.3vw,1.9rem)]">{title}</h1>
      {subtitle && <p className="mt-1.5 text-[14.5px] leading-normal text-ink-2">{subtitle}</p>}
    </div>
  );
}
