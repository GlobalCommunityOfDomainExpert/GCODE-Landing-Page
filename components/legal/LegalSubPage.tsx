import SubPage from "@/components/layout/SubPage";
import { Button } from "@/components/ui";
import { ADVISORY, EVENTS_APP } from "@/lib/site";
import { LegalPage } from "./legal-page";
import type { LegalSlug } from "./legal-content";

/** gcode.in's policy pages: the shared legal layout inside this site's page shell. */
export default function LegalSubPage({ slug }: { slug: LegalSlug }) {
  return (
    <SubPage
      ctaTitle="Learn, build and grow with the GCODE community."
      cta={<>
        <Button href={EVENTS_APP} kind="red" arrow>Explore events</Button>
        <Button href={ADVISORY} kind="white">Book an expert</Button>
      </>}
    >
      <div className="wrap pb-20 pt-8 upto-640:pt-4">
        <LegalPage slug={slug} brand="GCODE" site="https://gcode.in" />
      </div>
    </SubPage>
  );
}
