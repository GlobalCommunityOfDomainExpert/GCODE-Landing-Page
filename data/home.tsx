import Link from "next/link";
import type { FaqItem } from "@/components/ui";
import { ADVISORY, ADVISORY_SIGNUP, EMAIL, EVENTS_APP, SIGNUP, type IconName } from "@/lib/site";

/* ---------------------------------------------------------------- Hero "I'm a ___" card */
/** `photo` names a file pair in /assets/img (.webp + .jpg) shown behind the card for that role. */
export type MatchRole = { role: string; label: string; cta: string; photo: string; alt: string; items: [IconName, string][] };

export const MATCH_ROLES: MatchRole[] = [
  { role: "a business", label: "Business", cta: "Join as a business", photo: "photo-mentorship", alt: "A senior advisor and a founder going through a business plan together in a café", items: [
    ["home-domain-experts", "Expert direction for your problems"],
    ["home-interns", "Students with fresh, modern skills"],
    ["home-partners", "Pitch events & investor meets"]] },
  { role: "a student", label: "Student or fresher", cta: "Join as a student", photo: "photo-internship", alt: "Interns presenting their work on a laptop to a mentor", items: [
    ["home-startups", "Real problems from real businesses"],
    ["home-domain-experts", "Mentors from industry & academia"],
    ["home-institutions", "Hackathons, ideathons & workshops"]] },
  { role: "an expert", label: "Domain expert", cta: "Join as an expert", photo: "photo-expert", alt: "A senior domain expert leading a workshop around a process diagram", items: [
    ["home-interns", "Students & founders to mentor"],
    ["home-startups", "Paid direction sessions & projects"],
    ["home-partners", "Consulting, co-founding & investing"]] },
  { role: "an institution", label: "Institution", cta: "Join as an institution", photo: "photo-lecture", alt: "An industry expert giving a guest lecture to university students", items: [
    ["home-domain-experts", "Guest lectures by practitioners"],
    ["home-startups", "Live problems for your students"],
    ["home-interns", "Internship & placement pipelines"]] },
  { role: "an investor", label: "Investor", cta: "Join as an investor", photo: "photo-investor", alt: "An investor listening to two founders pitch on a tablet", items: [
    ["home-startups", "Founders with a plan, met early"],
    ["home-domain-experts", "Experts to sense-check deals"],
    ["home-partners", "Pitch events & co-investors"]] },
  // Last slide: everyone together, before the loop starts again.
  { role: "ready to connect", label: "Everyone", cta: "Join the GCODE community", photo: "hero", alt: "A senior domain expert walking two interns and a founder through a plan on a laptop", items: [
    ["home-interns", "Students, freshers & institutions"],
    ["home-startups", "Businesses with problems to solve"],
    ["home-domain-experts", "Domain experts & investors"]] },
];

/* ---------------------------------------------------------------- 01 The gap: ecosystem map */
export type GroupKey = "experts" | "startups" | "institutions" | "interns" | "partners";

export type GapGroup = {
  key: GroupKey;
  label: string;
  aria: string;
  icon: IconName;
  /** Node centre in the 500×500 SVG */
  pos: [number, number];
  /** Inner end of the "silo" spoke (without GCODE) */
  spokeEnd: [number, number];
  /** Pronoun for "I bring" / "We need" */
  p: "I" | "We";
  quote: string;
  has: string;
  need: string;
  off: string;
  on: string;
  from: GroupKey[];
};

// Ordered for the map; tab order is GAP_TAB_ORDER.
export const GAP_GROUPS: GapGroup[] = [
  { key: "experts", label: "Domain Experts", aria: "Domain Experts", icon: "home-domain-experts", pos: [250, 65], spokeEnd: [250, 167], p: "I",
    quote: "“Decades of experience — and nowhere to put it to work.”",
    has: "Deep industry knowledge and hard-won judgement", need: "People to mentor and ventures worth backing",
    off: "My experience sits idle while the next generation figures it out alone.",
    on: "I mentor interns and founders, run paid 1:1 sessions and lecture on campus.", from: ["interns", "startups", "institutions"] },
  { key: "startups", label: "Businesses", aria: "Businesses", icon: "home-startups", pos: [426, 193], spokeEnd: [329, 224], p: "We",
    quote: "“We need senior expertise we can't afford full-time.”",
    has: "Real problems worth solving — and the drive to grow", need: "Senior guidance, affordable talent and access to funding",
    off: "We make the hardest calls alone, long before we can afford senior hires.",
    on: "We book experts when we need them, bring in interns with modern skills and meet partners at pitch events.", from: ["experts", "interns", "partners"] },
  { key: "institutions", label: "Institutions", aria: "Institutions", icon: "home-institutions", pos: [359, 400], spokeEnd: [299, 318], p: "We",
    quote: "“Our programs need to keep pace with industry.”",
    has: "Students, faculty and research", need: "Industry exposure, live projects and placements",
    off: "Our curriculum drifts away from what employers actually need.",
    on: "Practitioners teach on our campus, students work on live startup projects and placements follow.", from: ["experts", "startups"] },
  { key: "interns", label: "Students & Freshers", aria: "Students and Freshers", icon: "home-interns", pos: [141, 400], spokeEnd: [201, 318], p: "I",
    quote: "“I know the theory. Nobody will let me practise.”",
    has: "Fresh perspectives, creativity and the energy to learn fast", need: "Real projects and people who've done it before",
    off: "Internships are short, guidance is thin and most doors stay shut.",
    on: "I work on live startup projects, with domain experts as my mentors.", from: ["startups", "experts"] },
  { key: "partners", label: "Investors", aria: "Investors", icon: "home-partners", pos: [74, 193], spokeEnd: [171, 224], p: "We",
    quote: "“We want to back the right founders, early.”",
    has: "Capital, networks and operating experience", need: "Founders worth backing, with the groundwork done",
    off: "Finding and vetting the businesses worth investing in is slow and hit-and-miss.",
    on: "We meet founders at pitch events, with experts on hand to sense-check every deal.", from: ["startups", "experts", "institutions"] },
];

export const GAP_TAB_ORDER: GroupKey[] = ["interns", "startups", "institutions", "experts", "partners"];

/* ---------------------------------------------------------------- 02 How it works */
export const HOW_STEPS = [
  { phase: "Start", title: "Join the circle", tags: ["Register", "Choose your role", "Build your profile"],
    text: "Register on gcode.in and tell us how you'll use GCODE — as a student or fresher, business, institution, domain expert or investor. Build a profile people can find and trust." },
  { phase: "Connect", title: "Connect with the right people", tags: ["Expert directory", "Opportunities board", "Events calendar"],
    text: "Search domain experts across industries, find interns and freshers, and browse jobs, internships, projects and upcoming events." },
  { phase: "Collaborate", title: "Collaborate on real work", tags: ["Problem statements", "Expert direction", "Hackathons", "Mentorship"],
    text: "Run internships on live projects, get mentorship, invite guest lecturers, compete in hackathons and ideathons, or book a focused 1:1 session in a built-in video room." },
  { phase: "Contribute", title: "Contribute and grow", tags: ["Experience", "Hiring", "Earnings", "Reputation"],
    text: "Students graduate with practical experience and a network. Businesses solve problems and build talent pipelines. Experts earn, build reputation and find new ventures. Institutions lift placements." },
];

/* ---------------------------------------------------------------- 05 Find your path */
export type Tier = {
  variant: "learn" | "build" | "lead";
  name: string;
  tag: string;
  /** Tag colour; navy when omitted */
  tagTone?: "red" | "light";
  flag?: string;
  for: string;
  /** Big line: [before, emphasised, after] */
  big: [string, string, string?];
  cta: string;
  ctaKind: "line" | "red" | "white";
  perks: string[];
  more: string;
};

export const TIERS: Tier[] = [
  { variant: "learn", name: "Learn", tag: "Students & Freshers", for: "For students and early-career talent who learn by doing.",
    big: ["Get ", "real", " work."], cta: "Join as a student", ctaKind: "line", more: "/for-interns",
    perks: ["Internships with startups and MSMEs", "Mentorship from industry and academic leaders", "Exposure to veterans, founders and researchers", "Hackathons and ideathons to sharpen your edge", "A network that opens career doors"] },
  { variant: "build", name: "Build", tag: "Businesses", tagTone: "red", flag: "Most collaborative",
    for: "For corporates, MSMEs, startups and entrepreneurs solving hard problems.",
    big: ["Scale ", "smarter."], cta: "Join as a business", ctaKind: "red", more: "/for-startups",
    perks: ["Access to industry expertise and best practices", "Cost-effective intern support with fresh skills", "Mentorship on product, scaling and compliance", "Visibility through GCODE-backed platforms and events", "Pitch events and investor meets"] },
  { variant: "lead", name: "Lead", tag: "Domain Experts", tagTone: "light", for: "For seasoned professionals ready to give back — and grow.",
    big: ["Pass it ", "on."], cta: "Join as an expert", ctaKind: "white", more: "/for-experts",
    perks: ["Mentor interns and transform startups and MSMEs", "Paid direction sessions through Solution Architecture", "Recognition as a mentor and thought leader", "Doors to co-founding, consulting and investing", "A network across industry and academia"] },
];

/* ---------------------------------------------------------------- FAQ */
export const HOME_FAQ: FaqItem[] = [
  { q: "How do I join GCODE?", a: <><a href={SIGNUP}>Create a GCODE account</a> and tell us how you&apos;ll use GCODE — as a student or fresher, business, institution, domain expert or investor.</> },
  { q: "Who can join?", a: "GCODE is built for five groups: domain experts, interns & freshers, startups & MSMEs, institutions and enabling partners such as incubators, accelerators, industry associations and financial institutions." },
  { q: "What can I do on GCODE?", a: "Find internships, jobs and projects, get mentorship, invite experts for guest lectures, join events like hackathons and AMAs, and post your problems to Solution Architecture for ideas, expert direction or a partner to solve them." },
  { q: "What is live today?", a: <>GCODE Events is live at <a href={EVENTS_APP}>events.gcode.in</a>, <a href={ADVISORY}>GCODE Advisory</a> is open for 1:1 expert sessions, and <Link href="/solution-architecture">Solution Architecture</Link> takes problem statements. Internships and jobs &amp; projects are coming soon.</> },
  { q: "How do I work with businesses as an expert?", a: <>Join <Link href="/solution-architecture">Solution Architecture</Link> as a partner: give paid direction sessions, join teams assembled for a problem, or quote to solve projects in your area. You can also <a href={ADVISORY_SIGNUP}>offer paid 1:1 sessions on GCODE Advisory</a>.</> },
  { q: "Are events free?", a: <>GCODE Events hosts both free and paid events depending on the organiser and format. Fees and conditions are shown on each event page. See the <a href={`${EVENTS_APP}/refund-policy`}>refund policy</a> for paid events.</> },
  { q: "How do I reach the team?", a: <>Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> — we&apos;re available Monday to Friday, 10:00 AM to 6:00 PM IST.</> },
];
