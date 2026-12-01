import Link from "next/link";
import SubPage from "@/components/layout/SubPage";
import { Button, Cards, Faq, Feature, LaunchPill, PageHero, Related, Section, SectionHead, Split, SplitCol, StepsRow } from "@/components/ui";
import { EMAIL, EVENTS_APP, mailto } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { BSSC_EVENT, SERVICE_COUNT, SOLUTION_AREAS } from "@/data/solutions";

export const metadata = pageMeta(
  "Solution Architecture",
  "GCODE maps what your startup needs, stage by stage, and assembles vetted experts, service providers and investors to deliver it.",
  "/solution-architecture",
);

const TALK = mailto("Solution Architecture for my startup");
const PARTNER = mailto("Become a Solution Architecture partner");
const BSSC_URL = `${EVENTS_APP}/${BSSC_EVENT.id}`;

/** Hero visual: the eight areas as a blueprint, a few lit up as one startup's plan. */
function Blueprint() {
  const lit = new Set([0, 2, 4, 7]);
  return (
    <div className="rounded-[22px] border border-line bg-card p-5 shadow-[0_28px_56px_-32px_#1a2f3f66]">
      <p className="mb-4 flex items-center justify-between text-[13px] font-semibold text-ink-2">
        <span>Solution blueprint</span>
        <span className="text-navy">{SOLUTION_AREAS.length} areas · {SERVICE_COUNT} services</span>
      </p>
      <ol className="grid grid-cols-2 gap-2.5 upto-560:grid-cols-1">
        {SOLUTION_AREAS.map((a, i) => (
          <li key={a.title} className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-[13.5px] font-semibold ${lit.has(i) ? "border-[#c8323c33] bg-red-soft text-red" : "border-line bg-page text-navy"}`}>
            <span className={`grid size-6 flex-none place-items-center rounded-full text-[11px] ${lit.has(i) ? "bg-red text-white" : "bg-navy/10 text-navy"}`}>{i + 1}</span>
            {a.title}
          </li>
        ))}
      </ol>
      <p className="mt-4 text-[12.5px] text-ink-2">Highlighted: an example plan, each area matched to partners.</p>
    </div>
  );
}

/** The BSSC registration, as partners saw it: who you are, then which areas and services you cover. */
function PartnerForm() {
  return (
    <div className="grid gap-3.5 rounded-[22px] border border-line bg-card p-5 text-[14px]">
      <p className="font-semibold text-navy">What is your business type?</p>
      <div className="flex flex-wrap gap-2">
        {["Industry Expert", "Service Provider", "Investor", "Other"].map((t, i) => (
          <span key={t} className={`rounded-full border px-3 py-1.5 font-semibold ${i < 2 ? "border-navy bg-navy text-white" : "border-line text-ink-2"}`}>{t}</span>
        ))}
      </div>
      <p className="mt-1 font-semibold text-navy">Which areas do you serve?</p>
      <div className="grid gap-2">
        {SOLUTION_AREAS.slice(4, 6).map((a, i) => (
          <div key={a.title} className="rounded-xl border border-line bg-page p-3">
            <b className="text-navy">{a.title}</b>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {a.services.map((s, j) => (
                <span key={s} className={`rounded-md px-2 py-1 text-[12.5px] ${(i + j) % 2 === 0 ? "bg-red-soft text-red" : "bg-white text-ink-2"}`}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SolutionArchitecturePage() {
  return (
    <SubPage
      ctaTitle="Get one plan, and the right people to deliver it."
      cta={<>
        <Button href={TALK} kind="red" arrow>Talk to us</Button>
        <Button href={PARTNER} kind="white">Become a partner</Button>
      </>}
    >
      <PageHero
        crumb="Solution Architecture"
        kicker={<LaunchPill>Onboarding partners now</LaunchPill>}
        title={<>One plan for your startup, <span>and the team to build it.</span></>}
        lead="Founders juggle lawyers, designers, developers, accountants and investors, each seeing one piece. GCODE maps everything your startup needs, stage by stage, and assembles vetted experts, service providers and investors from the community to deliver it."
        actions={<>
          <Button href={TALK} arrow>Talk to us</Button>
          <Button href="#how" kind="line">How we do it</Button>
        </>}
        visual={<Blueprint />}
      />

      <Section>
        <SectionHead chapter="The problem" title="Building a startup is a dozen projects at once"
          text="Each one needs a different specialist, and the hard part is making them fit together." />
        <Cards items={[
          { title: "Scattered help", text: "Company setup, branding, product and funding each mean finding, vetting and briefing someone new." },
          { title: "No one sees the whole picture", text: "Each vendor optimises their piece; nobody checks that the pieces add up to a business." },
          { title: "Wrong order, wasted money", text: "A website before validation, or a pitch deck before the numbers, costs time founders don't have." },
          { title: "Hard to judge quality", text: "First-time founders can't easily tell a good service provider or a fair price from a bad one." },
          { title: "Investors come too late", text: "Founders meet investors only when they're out of runway, not while they're still shaping the plan." },
          { title: "Advice without delivery", text: "Mentors say what to do; then founders are on their own to find people to actually do it." },
        ]} />
      </Section>

      <Section tone="tint">
        <SectionHead chapter="What we architect" title={`${SOLUTION_AREAS.length} areas, ${SERVICE_COUNT} services, one plan`}
          text="Every startup goes through the same areas in its own order. We work out which ones you need now, and match each to partners." />
        <Cards cols={4} items={SOLUTION_AREAS.map((a, i) => ({
          title: <><span className="text-red">{String(i + 1).padStart(2, "0")}</span> {a.title}</>,
          text: a.services.join(" · "),
        }))} />
      </Section>

      <Section id="how">
        <SectionHead chapter="How we do it" title="From partner network to delivered plan"
          text="Solution Architecture runs on a network we build in the open, through community events." />
        <StepsRow items={[
          { title: "Onboard partners", text: "Experts, service providers and investors join at partner-onboarding events and list the areas and services they cover." },
          { title: "Map your startup", text: "We look at your stage, goals and gaps, and work out which areas need attention first." },
          { title: "Architect the plan", text: "You get one blueprint: what to do, in what order, and which partner handles each piece." },
          { title: "Deliver and review", text: "Partners deliver; a GCODE domain expert keeps the pieces aligned and brings in investors when you're ready." },
        ]} />
      </Section>

      <Section tone="tint">
        <SectionHead chapter="How it started" title="The BSSC partner onboarding"
          text="Our reference for how every Solution Architecture network gets built." />
        <Feature num="01" title={BSSC_EVENT.title}
          text={<>Held at {BSSC_EVENT.venue} on {BSSC_EVENT.date}, and run on GCODE Events. Partners registered as an industry expert, service provider or investor, then picked the areas and the exact services they offer — the same {SOLUTION_AREAS.length} areas and {SERVICE_COUNT} services above.</>}
          bullets={[
            "Partners self-select into areas, so every service in a plan has people behind it",
            "Business details captured up front: name, website, city and contact",
            "Experts, service providers and investors sit in one network, not three",
          ]}
          visual={<PartnerForm />} />
        <div className="reveal mt-6 text-center"><Button href={BSSC_URL} kind="line" arrow>See the BSSC event</Button></div>
      </Section>

      <Section>
        <SectionHead chapter="Who it's for" title="Two sides of the same plan" />
        <Split>
          <SplitCol
            title="For startups & MSMEs"
            items={[
              "One blueprint for your stage instead of a dozen separate searches",
              "Vetted partners for each service, matched to your needs and budget",
              "A domain expert keeping the work aligned",
              "Introductions to investors when the plan is ready",
              "Follow-up 1:1 help on GCODE Advisory",
            ]}
            footer={<Link className="text-navy" href="/for-startups">GCODE for Startups &amp; MSMEs <span aria-hidden="true">→</span></Link>}
          />
          <SplitCol
            alt
            title="For experts, service providers & investors"
            items={[
              "Steady, well-briefed work from startups that need exactly what you offer",
              "Join at a partner-onboarding event or by writing to us",
              "Work alongside other specialists on one plan",
              "Investors meet startups early, with the groundwork already done",
              "Build a reputation across the GCODE community",
            ]}
            footer={<Link className="text-navy" href="/for-investors">GCODE for Investors <span aria-hidden="true">→</span></Link>}
          />
        </Split>
      </Section>

      <Faq items={[
        { q: "What is Solution Architecture?", a: "GCODE works out what your startup needs across eight areas, from validation to funding, puts it in order as one plan, and matches each piece to partners from the community who deliver it." },
        { q: "Who are the partners?", a: <>Industry experts, service providers and investors who joined through partner-onboarding events like the <a href={BSSC_URL}>BSSC Startup Partner Onboarding Initiative</a>, each listed against the services they offer.</> },
        { q: "How do I become a partner?", a: <>Register at the next partner-onboarding event on <a href={EVENTS_APP}>GCODE Events</a>, or write to <a href={PARTNER}>{EMAIL}</a>.</> },
        { q: "What does it cost?", a: "The plan depends on what your startup needs. Partners quote for the services they deliver; talk to us and we'll scope it with you." },
        { q: "How do I get started?", a: <>Email <a href={TALK}>{EMAIL}</a> with a short note on your startup and where you're stuck.</> },
      ]} />

      <Related current="/solution-architecture" />
    </SubPage>
  );
}
