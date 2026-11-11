import SubPage from "@/components/layout/SubPage";
import { BenefitGroups, Button, Faq, LinkCardGrid, PageHero, Photo, Related, Section, SectionHead } from "@/components/ui";
import type { Audience } from "@/data/audiences";
import { OFFERINGS, SIGNUP, mailto } from "@/lib/site";

/** Template shared by all "GCODE for …" pages. Content comes from data/audiences.ts. */
export default function AudiencePage({ a }: { a: Audience }) {
  const start = OFFERINGS.filter((o) => a.startHere.includes(o.href));
  return (
    <SubPage
      ctaTitle={a.ctaTitle}
      cta={<>
        <Button href={SIGNUP} kind="red" arrow>Join GCODE</Button>
        <Button href={mailto()} kind="white">Talk to us</Button>
      </>}
    >
      <PageHero
        crumb={a.name}
        kicker={`GCODE for ${a.name}`}
        title={<>{a.title[0]}<span>{a.title[1]}</span></>}
        lead={a.lead}
        actions={<>
          <Button href={SIGNUP} arrow>Join GCODE</Button>
          <Button href="#benefits" kind="line">See the benefits</Button>
        </>}
        visual={<Photo src={a.image} alt={a.imageAlt} webp={a.imageWebp} />}
      />

      <Section>
        <div className="intro reveal">
          <p className="chapter">Why GCODE</p>
          <h2>{a.introTitle}</h2>
          <p>{a.intro}</p>
        </div>
      </Section>

      <Section className="sec--tint" id="benefits">
        <SectionHead chapter="Benefits" title={`Benefits for ${a.name}`} text="How the GCODE community helps, area by area." />
        <BenefitGroups groups={a.benefits} />
      </Section>

      <Section>
        <SectionHead chapter="Start here" title="Where to begin" />
        <LinkCardGrid items={start} />
      </Section>

      <Faq items={a.faq} chapter="FAQ" title="Common questions" />

      <Related current={`/${a.slug}`} />
    </SubPage>
  );
}
