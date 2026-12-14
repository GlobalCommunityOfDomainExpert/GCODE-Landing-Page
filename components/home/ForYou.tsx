import Link from "next/link";
import { Platforms, SectionHead } from "@/components/ui";
import { getAudience } from "@/data/audiences";
import { NAV_AUDIENCES } from "@/lib/site";
import RoleTabs from "./RoleTabs";

/** "04 What's on offer": pick a role and see what Solution Architecture and GCODE Events offer it, with tailored CTAs.
 *  Content comes from each audience's `platforms` in data/audiences.tsx, so it matches the audience pages. */
export default function ForYou() {
  return (
    <section className="wrap py-20 upto-720:py-14" id="unlock">
      <SectionHead
        chapter={<><span>04</span> What&apos;s on offer</>}
        title="Solutions and Events, made for you"
        text="Both are open today, with GCODE Advisory, internships, jobs and projects to follow. Pick who you are to see where to start."
      />
      <RoleTabs tabs={NAV_AUDIENCES.map((n) => getAudience(n.href.slice(1))!).map((a) => ({
        id: a.slug,
        label: a.name,
        panel: <>
          <Platforms {...a.platforms} reveal={false} />
          <p className="mt-6 text-center text-[15px] text-ink-2">
            <Link href={`/${a.slug}`} className="font-semibold text-red hover:underline">Everything GCODE offers {a.name} →</Link>
          </p>
        </>,
      }))} />
    </section>
  );
}
