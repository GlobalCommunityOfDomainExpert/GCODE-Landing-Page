import Link from "next/link";
import { Platforms, SectionHead } from "@/components/ui";
import { AUDIENCE_PAGES } from "@/data/audiences";
import RoleTabs from "./RoleTabs";

/** "04 What's on offer": pick a role and see what GCODE Advisory and GCODE Events offer it, with tailored CTAs.
 *  Content comes from each audience's `platforms` in data/audiences.tsx, so it matches the audience pages. */
export default function ForYou() {
  return (
    <section className="wrap py-20 upto-720:py-14" id="unlock">
      <SectionHead
        chapter={<><span>04</span> What&apos;s on offer</>}
        title="Advisory and Events, made for you"
        text="Both are live today, with internships, jobs and projects to follow. Pick who you are to see where to start."
      />
      <RoleTabs tabs={AUDIENCE_PAGES.map((a) => ({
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
