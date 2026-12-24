import Link from "next/link";
import SubPage from "@/components/layout/SubPage";
import { Button, Cards, LaunchPill, PageHero, Photo, Related, Section, SectionHead, Split, SplitCol } from "@/components/ui";
import { EVENTS_APP, OPPS } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Jobs & Projects",
  "Full-time roles, internships and project work posted by the GCODE community.",
  "/opportunities",
);

export default function OpportunitiesPage() {
  return (
    <SubPage
      ctaTitle="Jobs & projects on GCODE are coming soon."
      cta={<>
        <Button href={OPPS} kind="red" arrow>Notify me</Button>
        <Button href={EVENTS_APP} kind="white">Explore events meanwhile</Button>
      </>}
    >
      <PageHero
        crumb="Jobs & Projects"
        kicker={<LaunchPill grey>Coming soon</LaunchPill>}
        title={<>Opportunities, posted by <span>the community.</span></>}
        lead="Startups, MSMEs, institutions and partners post full-time roles, internships and project work on GCODE — and reach domain experts, interns and freshers directly."
        actions={<>
          <Button href={OPPS} arrow>Notify me</Button>
          <Button href="#types" kind="line">What is coming</Button>
        </>}
        visual={<Photo src="/assets/img/card-job.jpg" alt="A professional reviewing an opportunity" />}
      />

      <Section id="types">
        <SectionHead chapter="Types" title="Three kinds of opportunity" />
        <Cards items={[
          { title: "Full-time jobs", text: "Roles at startups, MSMEs and growing companies across industries." },
          { title: "Internships", text: <>Real projects with mentorship. <Link href="/internships">How GCODE internships work →</Link></> },
          { title: "Projects", text: "Short-term and contract work for experts, freshers and teams." },
        ]} />
      </Section>

      <Section tone="tint">
        <Split>
          <SplitCol
            title="Looking for work?"
            items={["Browse jobs, internships and projects in one place", "Apply with your GCODE profile", "Get noticed by founders and domain experts", "Grow with mentorship along the way"]}
            footer={<Button href={OPPS} size="md" className="mt-[26px]">Notify me</Button>}
          />
          <SplitCol
            alt
            title="Hiring or building?"
            items={["Post a job, internship or project", "Reach domain experts, interns and freshers", "Find cost-effective talent for R&D and projects", "Build a pipeline for future hires"]}
            footer={<Button href={OPPS} kind="red" size="md" className="mt-[26px]">Notify me</Button>}
          />
        </Split>
        <p className="reveal mt-12 text-center text-[14px] text-ink-2">Jobs, internships and projects are coming soon to GCODE.</p>
      </Section>

      <Related current="/opportunities" />
    </SubPage>
  );
}
