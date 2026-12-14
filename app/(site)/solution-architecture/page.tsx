import Link from "next/link";
import SubPage from "@/components/layout/SubPage";
import { Button, Cards, Faq, Feature, LaunchPill, PageHero, Related, Section, SectionHead, StepsRow } from "@/components/ui";
import { cn } from "@/lib/cn";
import { EMAIL, EVENTS_APP, NAV_AUDIENCES, icon, mailto } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { BSSC_EVENT, SERVICE_COUNT, SOLUTION_AREAS } from "@/data/solutions";

export const metadata = pageMeta(
  "Solution Architecture",
  "Post your problem statement to GCODE. Pick up ideas, book an expert for a direction, or get quotations from solution partners who can solve it for you.",
  "/solution-architecture",
);

const POST = mailto("My problem statement");
const DIRECTION = mailto("Book a direction session (₹4,999 per hour)");
const QUOTE = mailto("Looking for a solution partner: please send quotations");
const PARTNER = mailto("Become a Solution Architecture partner");
const BSSC_URL = `${EVENTS_APP}/${BSSC_EVENT.id}`;

/** The three things you can ask for once your problem is posted. */
const PATHS = [
  {
    tag: "Explore",
    title: "Let me pick some ideas",
    price: "Free",
    text: "Browse how others approached similar problems and pick up ideas from the GCODE community, at your own pace.",
    points: ["See problems like yours and how they were tackled", "Ideas from domain experts and peers", "Move to a session whenever you're ready"],
    cta: { label: "Post my problem", href: POST },
  },
  {
    tag: "Most chosen",
    title: "Help me with a direction",
    price: "₹4,999",
    per: "per hour",
    text: "Sit down with a domain expert and strategy consultant to work out how to solve your specific challenge.",
    points: ["Strategy through design thinking", "A clear plan for your problem, in order", "Option to continue into orchestration or governance"],
    cta: { label: "Book a direction session", href: DIRECTION },
    featured: true,
  },
  {
    tag: "Solve it for me",
    title: "Looking for a solution partner",
    price: "Quoted",
    text: "Hand over the project. Vetted partners send their quotation to you directly, and you choose who solves it.",
    points: ["Quotations straight from partners", "Partners matched to your problem's area", "Outsource the whole project"],
    cta: { label: "Ask for quotations", href: QUOTE },
  },
];

/** What Solution Architecture does for each of the five roles, keyed by audience page. */
const ROLE_PITCH: Record<string, { text: string; cta: { label: string; href: string } }> = {
  "/for-interns": { text: "Stuck on a project, an idea or a career question? Post it, pick up ideas for free, or book an expert for a direction.", cta: { label: "Post my problem", href: POST } },
  "/for-startups": { text: "Send one problem or a whole list. Get strategy, a best-fit team to solve it, or monthly governance to keep delivery on track.", cta: { label: "Post my problems", href: mailto("Our list of problem statements") } },
  "/for-institutions": { text: "Bring live problem statements to your students and faculty, and experts and partners to your incubation centre.", cta: { label: "Post a problem statement", href: mailto("Problem statements from our institution") } },
  "/for-experts": { text: "Give paid direction sessions, join teams assembled for a problem, or quote to solve projects in your area.", cta: { label: "Become a partner", href: PARTNER } },
  "/for-investors": { text: "Meet founders who arrive with a plan and the right partners, with experts on hand to sense-check every deal.", cta: { label: "Talk to us", href: mailto("Investor enquiry: Solution Architecture") } },
};

/** What a direction session can lead to. */
const DIRECTION_TRACKS = [
  { title: "Strategy", sub: "Design thinking", text: "Frame the real problem, test options and leave with a plan you can act on." },
  { title: "Orchestration", sub: "Find the best-fit team", text: "We assemble the right experts and service providers and keep the pieces working together." },
  { title: "Governance", sub: "Monthly retainership", text: "An expert stays with you month to month, reviewing progress and keeping delivery on track." },
];

/** Hero visual: the flow from the whiteboard. Two ways in, one problem bank, three ways forward. */
function ProblemFlow() {
  const source = "rounded-xl border border-line bg-page px-3 py-2.5 text-[13px] leading-snug";
  return (
    <div className="rounded-[22px] border border-line bg-card p-5 shadow-[0_28px_56px_-32px_#1a2f3f66]">
      <div className="grid grid-cols-2 gap-2.5">
        <div className={source}>
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-2">Solo problem · B2C</span>
          <b className="text-navy">Post directly on gcode.in</b>
        </div>
        <div className={source}>
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-ink-2">List of problems · B2B</span>
          <b className="text-navy">Startups, MSMEs &amp; businesses</b>
        </div>
      </div>
      <div aria-hidden className="mx-auto h-5 w-px bg-line-2" />
      <div className="rounded-xl border-[1.5px] border-navy bg-navy px-4 py-3 text-center text-white">
        <span className="block text-[11px] font-semibold uppercase tracking-wide text-white/70">GCODE</span>
        <b className="text-[16px]">Problem Statement Bank</b>
      </div>
      <div aria-hidden className="mx-auto h-5 w-px bg-line-2" />
      <ol className="grid grid-cols-3 gap-2 upto-480:grid-cols-1">
        {PATHS.map((p, i) => (
          <li key={p.title} className={cn("rounded-xl border px-3 py-2.5 text-[12.5px] leading-snug", p.featured ? "border-[#c8323c33] bg-red-soft" : "border-line bg-page")}>
            <span className={cn("mb-1 grid size-5 place-items-center rounded-full text-[11px] font-semibold", p.featured ? "bg-red text-white" : "bg-navy/10 text-navy")}>{i + 1}</span>
            <b className={p.featured ? "text-red" : "text-navy"}>{p.title}</b>
            <span className="mt-0.5 block text-ink-2">{p.price}{p.per ? ` ${p.per}` : ""}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Short facts under the hero, like chips. */
function Chips() {
  return (
    <ul className="reveal mt-7 flex flex-wrap gap-2 text-[13px] font-semibold text-navy">
      {["₹4,999 / hour expert direction", "Free to post a problem", `${SOLUTION_AREAS.length} areas · ${SERVICE_COUNT} services`, "Partners quote directly"].map((c) => (
        <li key={c} className="rounded-full border border-line bg-white px-3 py-1.5">{c}</li>
      ))}
    </ul>
  );
}

/** One of the three ways forward, as a plan card. */
function PathCard({ p }: { p: (typeof PATHS)[number] }) {
  return (
    <article className={cn(
      "reveal flex flex-col rounded-[22px] border bg-card p-7",
      p.featured ? "border-navy shadow-[0_28px_56px_-28px_#1a2f3f80]" : "border-line group-data-[tone=tint]/sec:bg-page",
    )}>
      <span className={cn("mb-4 w-fit rounded-full px-2.5 py-1 text-[12px] font-semibold", p.featured ? "bg-red text-white" : "bg-navy/8 text-navy")}>{p.tag}</span>
      <h3 className="text-[21px]">{p.title}</h3>
      <p className="mt-3 flex items-baseline gap-1.5">
        <b className="font-display text-[34px] font-extrabold leading-none text-navy">{p.price}</b>
        {p.per && <span className="text-[14px] text-ink-2">{p.per}</span>}
      </p>
      <p className="mt-3 text-[15px] text-ink-2">{p.text}</p>
      <ul className="mt-5 grid gap-2 text-[14.5px] text-navy">
        {p.points.map((pt) => (
          <li key={pt} className="flex gap-2"><span aria-hidden className="text-red">✓</span>{pt}</li>
        ))}
      </ul>
      <div className="mt-auto pt-7">
        <Button href={p.cta.href} kind={p.featured ? "red" : "line"} arrow className="w-full justify-center">{p.cta.label}</Button>
      </div>
    </article>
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
      ctaTitle="Got a problem worth solving? Post it, and choose how far we take it."
      cta={<>
        <Button href={POST} kind="red" arrow>Post my problem</Button>
        <Button href={DIRECTION} kind="white">Book a direction session</Button>
      </>}
    >
      <PageHero
        crumb="Solution Architecture"
        kicker={<LaunchPill>Problem Statement Bank · open now</LaunchPill>}
        title={<>Post your problem. <span>Get ideas, a direction, or a team to solve it.</span></>}
        lead="Whether it's one problem you're stuck on or a list your business needs solved, post it to GCODE. Then pick how much help you want: ideas from the community, an expert to set your direction, or partners who quote to solve it for you."
        actions={<>
          <Button href={POST} arrow>Post my problem</Button>
          <Button href="#paths" kind="line">See the three paths</Button>
        </>}
        extra={<Chips />}
        visual={<ProblemFlow />}
      />

      <Section id="how">
        <SectionHead chapter="How it works" title="From problem statement to solution, in four steps"
          text="Start small and go further only when you need to. Every step builds on the one before." />
        <StepsRow items={[
          { title: "Post your problem statement", text: "Describe what you're stuck on. Solo founders post directly; businesses can send a whole list." },
          { title: "Get a general idea", text: "Speak to GCODE Advisory for a first view of the problem and the options in front of you." },
          { title: "Speak to an expert", text: "A domain expert and strategy consultant works out how to solve your specific challenge." },
          { title: "Ask for a quotation", text: "Partners who can solve it send their quotation directly. You choose who takes it on." },
        ]} />
      </Section>

      <Section tone="tint" id="paths">
        <SectionHead chapter="Three paths" title="Choose how much help you want"
          text="Every problem lands in the Problem Statement Bank. From there, you decide the next step." />
        <div className="grid grid-cols-3 items-stretch gap-6 upto-960:grid-cols-1">
          {PATHS.map((p) => <PathCard key={p.title} p={p} />)}
        </div>
      </Section>

      <Section>
        <SectionHead chapter="Help me with a direction" title="One session, then as far as you need"
          text="A direction session at ₹4,999 per hour sets the plan. If you want us to stay on, it continues in one of three ways." />
        <Cards items={DIRECTION_TRACKS.map((t, i) => ({
          title: <><span className="text-red">{String(i + 1).padStart(2, "0")}</span> {t.title}</>,
          text: <><b className="mb-1 block text-navy">{t.sub}</b>{t.text}</>,
        }))} />
        <div className="reveal mt-10 text-center"><Button href={DIRECTION} kind="red" arrow>Book a direction session</Button></div>
      </Section>

      <Section tone="tint">
        <SectionHead chapter="What we solve" title={`${SOLUTION_AREAS.length} areas, ${SERVICE_COUNT} services, one partner network`}
          text="Problems usually fall into one of these areas. Each has experts and service providers behind it, ready to advise or quote." />
        <Cards cols={4} items={SOLUTION_AREAS.map((a, i) => ({
          title: <><span className="text-red">{String(i + 1).padStart(2, "0")}</span> {a.title}</>,
          text: a.services.join(" · "),
        }))} />
      </Section>

      <Section>
        <SectionHead chapter="Who it's for" title="Built for every GCODE role"
          text="Whoever you are, there's a way in: post a problem, solve one, or back the people solving them." />
        <div className="grid grid-cols-5 gap-4 upto-1080:grid-cols-3 upto-720:grid-cols-1">
          {NAV_AUDIENCES.map((a) => {
            const r = ROLE_PITCH[a.href];
            return (
              <article key={a.href} className="reveal flex flex-col rounded-[20px] border border-line bg-card p-5">
                <img src={icon(a.icon)} alt="" width={40} height={40} className="mb-4 size-10 rounded-[10px] border border-line bg-white p-1.5" />
                <h3 className="text-[18px]">{a.label}</h3>
                <p className="mt-1 text-[12.5px] font-semibold text-ink-2">{a.desc}</p>
                <p className="mt-3 text-[14.5px] text-ink-2">{r.text}</p>
                <div className="mt-auto grid gap-2 pt-5">
                  <Button href={r.cta.href} kind="red" size="md" arrow className="w-full justify-center">{r.cta.label}</Button>
                  <Link href={a.href} className="text-center text-[13.5px] font-semibold text-navy hover:text-red">GCODE for {a.label} <span aria-hidden="true">→</span></Link>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="tint">
        <SectionHead chapter="Our partners" title="The network behind every quotation"
          text="Partners join through onboarding events, and list the exact areas and services they cover." />
        <Feature num="01" title={BSSC_EVENT.title}
          text={<>Held at {BSSC_EVENT.venue} on {BSSC_EVENT.date}, and run on GCODE Events. Partners registered as an industry expert, service provider or investor, then picked the areas and the exact services they offer — the same {SOLUTION_AREAS.length} areas and {SERVICE_COUNT} services above.</>}
          bullets={[
            "Partners self-select into areas, so every problem has people who can quote on it",
            "Business details captured up front: name, website, city and contact",
            "Experts, service providers and investors sit in one network, not three",
          ]}
          visual={<PartnerForm />} />
        <div className="reveal mt-6 flex flex-wrap justify-center gap-3">
          <Button href={PARTNER} kind="red" arrow>Become a partner</Button>
          <Button href={BSSC_URL} kind="line">See the BSSC event</Button>
        </div>
      </Section>

      <Faq items={[
        { q: "What is the Problem Statement Bank?", a: "One place where every problem posted to GCODE lands, from a solo founder's single question to a business's list of challenges. From there, you choose whether you want ideas, a direction, or a partner to solve it." },
        { q: "What does it cost?", a: "Posting a problem and picking up ideas is free. A direction session with an expert is ₹4,999 per hour. If you hand the project to a solution partner, they quote you directly, so you see the price before you commit." },
        { q: "What happens after a direction session?", a: "Nothing, unless you want more. You can continue with strategy (design thinking), orchestration (we find the best-fit team to solve it) or governance (a monthly retainership)." },
        { q: "How do quotations work?", a: "Tell us you're looking for a solution partner. Partners who cover your problem's area send their quotation to you directly, and you pick who takes it on." },
        { q: "Who are the partners?", a: <>Industry experts, service providers and investors who joined through partner-onboarding events like the <a href={BSSC_URL}>BSSC Startup Partner Onboarding Initiative</a>, each listed against the services they offer.</> },
        { q: "How do I get started?", a: <>Email <a href={POST}>{EMAIL}</a> with your problem statement and how much help you want. Partners can write to the same address to join the network.</> },
      ]} />

      <Related current="/solution-architecture" />
    </SubPage>
  );
}
