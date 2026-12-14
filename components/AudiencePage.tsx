import SubPage from "@/components/layout/SubPage";
import { BenefitGroups, Button, Chapter, Faq, PageHero, Photo, Platforms, Related, Section, SectionHead } from "@/components/ui";
import type { Audience } from "@/data/audiences";
import { SIGNUP } from "@/lib/site";

/** Template shared by all "GCODE for …" pages. Content comes from data/audiences.ts. */
export default function AudiencePage({ a }: { a: Audience }) {
  return (
    <SubPage
      ctaTitle={a.ctaTitle}
      cta={<>
        <Button href={SIGNUP} kind="red" arrow>{a.join}</Button>
        <Button href={a.action.href} kind="white">{a.action.label}</Button>
      </>}
    >
      <PageHero
        crumb={a.name}
        kicker={`GCODE for ${a.name}`}
        title={<>{a.title[0]}<span>{a.title[1]}</span></>}
        lead={a.lead}
        actions={<>
          <Button href={SIGNUP} arrow>{a.join}</Button>
          <Button href={a.action.href} kind="line">{a.action.label}</Button>
        </>}
        visual={<Photo src={a.image} alt={a.imageAlt} webp={a.imageWebp} />}
      />

      <Section>
        <div className="reveal max-w-[860px]">
          <Chapter>Why GCODE</Chapter>
          <h2 className="mb-[18px] text-[clamp(30px,3.6vw,44px)]">{a.introTitle}</h2>
          <p className="text-[18px] leading-[1.7] text-ink-2">{a.intro}</p>
        </div>
      </Section>

      <Section id="start" className="pt-0 upto-720:pt-0">
        <SectionHead chapter="Start here" title="Two ways to start today" text="Solution Architecture and GCODE Events are both open. Here is what each one does for you." />
        <Platforms {...a.platforms} />
      </Section>

      <Section tone="tint" id="benefits">
        <SectionHead chapter="Benefits" title={`Benefits for ${a.name}`} text="How the GCODE community helps, area by area." />
        <BenefitGroups groups={a.benefits} />
      </Section>

      <Faq items={a.faq} chapter="FAQ" title="Common questions" />

      <Related current={`/${a.slug}`} />
    </SubPage>
  );
}
