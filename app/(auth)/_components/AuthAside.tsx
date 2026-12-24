import Link from "next/link";
import { icon, type IconName } from "@/lib/site";

const POINTS = [
  { title: "One account for all of GCODE", text: "The same login works on GCODE Advisory and GCODE Events." },
  { title: "Book 1:1 time with experts", text: "Founders, CXOs and domain experts, a few clicks away." },
  { title: "Hackathons, AMAs and webinars", text: "Reserve a seat, keep your ticket on your phone." },
];

// Audience icons, not photos: no real faces on the auth pages
const AUDIENCE_ICONS: IconName[] = ["home-domain-experts", "home-startups", "home-interns", "home-institutions", "home-partners"];

/** Navy brand panel beside the auth forms (hidden below 960px). */
export default function AuthAside() {
  return (
    <aside className="relative flex flex-col overflow-hidden bg-navy text-white upto-960:hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -right-40 size-[520px] rounded-full bg-red opacity-30 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -left-24 -top-32 size-[380px] rounded-full bg-navy-glow opacity-60 blur-[110px]" />

      <div className="relative flex flex-1 flex-col justify-between gap-8 p-12 upto-1080:p-9">
        <Link href="/" className="w-fit" aria-label="GCODE home">
          <img className="h-9 w-auto brightness-0 invert" src="/assets/gcode-logo.png" alt="GCODE" width={111} height={48} />
        </Link>

        <div className="max-w-[420px]">
          <p className="mb-3 text-[12px] font-semibold uppercase tracking-[0.14em] text-white/60">Global Community of Domain Experts</p>
          <h2 className="text-[clamp(1.8rem,2.6vw,2.3rem)] leading-[1.08] text-white">
            Learn from people who&apos;ve <em className="not-italic text-pink">done it before.</em>
          </h2>

          <ul className="mt-8 grid gap-4">
            {POINTS.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span aria-hidden className="grid size-8 flex-none place-items-center rounded-[9px] bg-white/10 text-[13px] ring-1 ring-white/15">✓</span>
                <span>
                  <span className="block text-[15px] font-semibold">{p.title}</span>
                  <span className="block text-[13.5px] text-white/65">{p.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-4 rounded-[14px] bg-white/[0.06] p-3.5 ring-1 ring-white/10">
          <div className="flex -space-x-1.5">
            {AUDIENCE_ICONS.map((n) => (
              <span key={n} className="grid size-9 place-items-center rounded-full bg-white ring-2 ring-navy">
                <img src={icon(n)} alt="" width={20} height={20} className="size-5" />
              </span>
            ))}
          </div>
          <p className="text-[13.5px] text-white/75">
            For experts, startups, interns, institutions and <span className="font-semibold text-white">partners</span>.
          </p>
        </div>
      </div>
    </aside>
  );
}
