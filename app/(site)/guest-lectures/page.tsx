import SubPage from "@/components/layout/SubPage";
import { Button, Cards, Formats, PageHero, Photo, Related, Section, SectionHead, StepsRow } from "@/components/ui";
import { DIRECTORY, mailto } from "@/lib/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Guest Lectures",
  "Bring industry practitioners into classrooms and campus programs with GCODE's domain experts.",
  "/guest-lectures",
);

const REQUEST = mailto("Guest lecture request");

export default function GuestLecturesPage() {
  return (
    <SubPage
      ctaTitle="Bring industry into your classroom."
      cta={<>
        <Button href={REQUEST} kind="red" arrow>Request a guest lecture</Button>
        <Button href={DIRECTORY} kind="white">Browse experts</Button>
      </>}
    >
      <PageHero
        crumb="Guest Lectures"
        kicker="Guest Lectures"
        title={<>Bring industry <span>into the classroom.</span></>}
        lead="Invite domain experts from technology, consulting, analytics, law and more to teach, run workshops and mentor students — so your programs stay relevant to what industry needs."
        actions={<>
          <Button href={REQUEST} arrow>Request a lecture</Button>
          <Button href={DIRECTORY} kind="line">Browse experts</Button>
        </>}
        visual={<Photo src="/assets/img/photo-lecture.jpg" webp="/assets/img/photo-lecture.webp" alt="An industry expert giving a guest lecture to university students" />}
      />

      <Section>
        <SectionHead chapter="Why it matters" title="Industry-ready graduates start in the classroom" />
        <Cards items={[
          { title: "Relevant curricula", text: "Keep academic programs aligned with industry trends and needs." },
          { title: "Practitioner-led learning", text: "Workshops, seminars and training sessions led by corporate and startup experts." },
          { title: "Emerging skills", text: "Help students build skills in emerging technologies and entrepreneurial thinking." },
          { title: "Faculty development", text: "Faculty stay current with cutting-edge trends and practical applications." },
          { title: "Pathways to work", text: "Lectures open doors to internships, live projects and placements." },
          { title: "Reputation", text: "Position your institution as a hub for innovation and collaboration." },
        ]} />
      </Section>

      <Section tone="tint">
        <SectionHead chapter="Formats" title="Choose the format that fits" />
        <Formats items={[
          { title: "Guest lecture", text: "A single session on a topic from a practitioner." },
          { title: "Workshop", text: "Hands-on, skill-focused sessions for a cohort." },
          { title: "Seminar", text: "Deep dives into trends, case studies and careers." },
          { title: "Expert AMA", text: "Open Q&A with an industry leader — on campus or on GCODE Events." },
          { title: "Mentorship follow-up", text: "Students continue 1:1 on GCODE Advisory." },
          { title: "Live projects", text: "Turn a lecture into an internship or project brief." },
        ]} />
      </Section>

      <Section>
        <SectionHead chapter="How it works" title="From request to lecture hall" />
        <StepsRow items={[
          { title: "Tell us what you need", text: "Share the topic, audience and level with our team." },
          { title: "We match an expert", text: "We connect you with a domain expert and coordinate dates." },
          { title: "Run the session", text: "On campus or online, as a lecture, workshop or seminar." },
          { title: "Keep the momentum", text: "Follow up with mentorship, internships or live projects on GCODE." },
        ]} />
      </Section>

      <Related current="/guest-lectures" />
    </SubPage>
  );
}
