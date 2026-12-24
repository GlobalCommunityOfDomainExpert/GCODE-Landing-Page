import Link from "next/link";
import SubPage from "@/components/layout/SubPage";
import { Button, Cards, LaunchPill, PageHero, Photo, Related, Section, SectionHead, Split, SplitCol, StepsRow } from "@/components/ui";
import { EVENTS_APP, OPPS } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Internships",
  "Real-world internships with startups and MSMEs, backed by domain-expert mentorship.",
  "/internships",
);

export default function InternshipsPage() {
  return (
    <SubPage
      ctaTitle="Internships on GCODE are coming soon."
      cta={<>
        <Button href={OPPS} kind="red" arrow>Notify me</Button>
        <Button href={EVENTS_APP} kind="white">Explore events meanwhile</Button>
      </>}
    >
      <PageHero
        crumb="Internships"
        kicker={<LaunchPill grey>Coming soon</LaunchPill>}
        title={<>Internships that <span>actually teach.</span></>}
        lead="Work on live projects with startups and MSMEs, guided by domain experts who've done it before. Interns gain practical skills and a network; organisations gain fresh thinking and future hires."
        actions={<>
          <Button href={OPPS} arrow>Notify me</Button>
          <Button href="#steps" kind="line">How it will work</Button>
        </>}
        visual={<Photo src="/assets/img/photo-internship.jpg" webp="/assets/img/photo-internship.webp" alt="Interns presenting their work on a laptop to a mentor" />}
      />

      <Section>
        <SectionHead chapter="The problem" title="Why internships often fall short"
          text="Organisations face real challenges with interns — and interns often leave without the experience they came for." />
        <Cards items={[
          { title: "Uneven preparedness", text: "Interns come from varied institutions and regions, so readiness and quality of work vary widely." },
          { title: "Theory, not practice", text: "Many interns have theoretical knowledge but lack practical, industry-relevant skills." },
          { title: "Workplace readiness", text: "Without prior experience, discipline, communication and etiquette can be a struggle." },
          { title: "Limited industry awareness", text: "Little understanding of industry expectations, trends or the organisation's business model." },
          { title: "Short tenures", text: "Internships last 2–6 months — hard to plug into meaningful, long-term projects." },
          { title: "Late acclimatisation", text: "By the time interns settle in, their tenure is often nearly over." },
        ]} />
      </Section>

      <Section tone="tint">
        <SectionHead chapter="The GCODE way" title="Internships inside a community"
          text="On GCODE, interns don't work alone — they work alongside domain experts, founders and researchers." />
        <Split>
          <SplitCol
            title="For interns & freshers"
            items={[
              "Collaborate on real-world projects with startups and MSMEs",
              "Learn from industry veterans, startup innovators and academic researchers",
              "Mentorship tailored to your career goals",
              "Build technical, managerial and soft skills",
              "Stand out with practical, cross-domain experience",
            ]}
            footer={<Link className="text-navy" href="/for-interns">GCODE for Interns &amp; Freshers <span aria-hidden="true">→</span></Link>}
          />
          <SplitCol
            alt
            title="For startups & MSMEs"
            items={[
              "Cost-effective talent for projects, R&D and innovation",
              "Fresh ideas, modern skill sets and technological proficiency",
              "Domain experts help guide interns' work",
              "Identify potential hires from a motivated talent pool",
              "Build a talent pipeline for future growth",
            ]}
            footer={<Link className="text-navy" href="/for-startups">GCODE for Startups &amp; MSMEs <span aria-hidden="true">→</span></Link>}
          />
        </Split>
      </Section>

      <Section id="steps">
        <SectionHead chapter="How it will work" title="Four steps to your internship" />
        <StepsRow items={[
          { title: "Create your profile", text: "Register on GCODE as an intern or fresher and showcase your skills." },
          { title: "Browse internships", text: "Explore internships posted by startups, MSMEs and partners on the opportunities board." },
          { title: "Apply", text: "Apply in a few clicks with your GCODE profile." },
          { title: "Learn with mentors", text: "Work on live projects with guidance from domain experts." },
        ]} />
      </Section>

      <Related current="/internships" />
    </SubPage>
  );
}
