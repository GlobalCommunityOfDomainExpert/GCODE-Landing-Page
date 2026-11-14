import Link from "next/link";
import type { FaqItem } from "@/components/ui";
import { EMAIL, EVENTS_APP, SIGNUP, type IconName } from "@/lib/site";

/* ---------------------------------------------------------------- Hero "I'm a ___" card */
export type MatchRole = { role: string; label: string; cta: string; items: [IconName, string][] };

export const MATCH_ROLES: MatchRole[] = [
  { role: "a founder", label: "Founder", cta: "Join as a founder", items: [
    ["home-domain-experts", "Mentors for product, scaling & compliance"],
    ["home-interns", "Interns with fresh, modern skills"],
    ["home-partners", "Pitch events & investor meets"]] },
  { role: "an intern", label: "Intern or fresher", cta: "Join as an intern", items: [
    ["home-startups", "Internships on live startup projects"],
    ["home-domain-experts", "Mentors from industry & academia"],
    ["home-institutions", "Hackathons, ideathons & workshops"]] },
  { role: "an expert", label: "Domain expert", cta: "Join as an expert", items: [
    ["home-interns", "Interns & founders to mentor"],
    ["home-startups", "Paid 1:1 sessions on GCODE Advisory"],
    ["home-partners", "Consulting, co-founding & investing"]] },
  { role: "an institution", label: "Institution", cta: "Join as an institution", items: [
    ["home-domain-experts", "Guest lectures by practitioners"],
    ["home-startups", "Live projects for your students"],
    ["home-interns", "Internship & placement pipelines"]] },
  { role: "a partner", label: "Partner", cta: "Join as a partner", items: [
    ["home-startups", "Startups & MSMEs to co-build with"],
    ["home-interns", "An affordable talent pipeline"],
    ["home-domain-experts", "Joint workshops with industry experts"]] },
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
  { key: "startups", label: "Startups & MSMEs", aria: "Startups and MSMEs", icon: "home-startups", pos: [426, 193], spokeEnd: [329, 224], p: "We",
    quote: "“We need senior expertise we can't afford full-time.”",
    has: "Real problems worth solving — and the drive to grow", need: "Senior guidance, affordable talent and access to funding",
    off: "We make the hardest calls alone, long before we can afford senior hires.",
    on: "We book experts when we need them, bring in interns with modern skills and meet partners at pitch events.", from: ["experts", "interns", "partners"] },
  { key: "institutions", label: "Institutions", aria: "Institutions", icon: "home-institutions", pos: [359, 400], spokeEnd: [299, 318], p: "We",
    quote: "“Our programs need to keep pace with industry.”",
    has: "Students, faculty and research", need: "Industry exposure, live projects and placements",
    off: "Our curriculum drifts away from what employers actually need.",
    on: "Practitioners teach on our campus, students work on live startup projects and placements follow.", from: ["experts", "startups"] },
  { key: "interns", label: "Interns & Freshers", aria: "Interns and Freshers", icon: "home-interns", pos: [141, 400], spokeEnd: [201, 318], p: "I",
    quote: "“I know the theory. Nobody will let me practise.”",
    has: "Fresh perspectives, creativity and the energy to learn fast", need: "Real projects and people who've done it before",
    off: "Internships are short, guidance is thin and most doors stay shut.",
    on: "I work on live startup projects, with domain experts as my mentors.", from: ["startups", "experts"] },
  { key: "partners", label: "Partners", aria: "Partners", icon: "home-partners", pos: [74, 193], spokeEnd: [171, 224], p: "We",
    quote: "“We want to back the right startups and talent.”",
    has: "Funding, infrastructure and programs", need: "Startups to accelerate and talent to train",
    off: "Finding and vetting the people worth investing in is slow and hit-and-miss.",
    on: "We get a steady pipeline of startups, MSMEs and interns — and experts to co-run our programs.", from: ["startups", "interns", "experts"] },
];

export const GAP_TAB_ORDER: GroupKey[] = ["interns", "startups", "institutions", "experts", "partners"];

/* ---------------------------------------------------------------- 02 How it works */
export const HOW_STEPS = [
  { phase: "Start", title: "Join the circle", tags: ["Register", "Choose your role", "Build your profile"],
    text: "Register on gcode.in and tell us how you'll use GCODE — as a domain expert, intern or fresher, startup or MSME, institution or partner. Build a profile people can find and trust." },
  { phase: "Connect", title: "Connect with the right people", tags: ["Expert directory", "Opportunities board", "Events calendar"],
    text: "Search domain experts across industries, find interns and freshers, and browse jobs, internships, projects and upcoming events." },
  { phase: "Collaborate", title: "Collaborate on real work", tags: ["Internships", "Mentorship", "Hackathons", "1:1 Advisory"],
    text: "Run internships on live projects, get mentorship, invite guest lecturers, compete in hackathons and ideathons, or book a focused 1:1 session in a built-in video room." },
  { phase: "Contribute", title: "Contribute and grow", tags: ["Experience", "Hiring", "Earnings", "Reputation"],
    text: "Interns graduate with practical experience and a network. Startups solve problems and build talent pipelines. Experts earn, build reputation and find new ventures. Institutions lift placements." },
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
  { variant: "learn", name: "Learn", tag: "Interns & Freshers", for: "For students and early-career talent who learn by doing.",
    big: ["Get ", "real", " work."], cta: "Join as an intern", ctaKind: "line", more: "/for-interns",
    perks: ["Internships with startups and MSMEs", "Mentorship from industry and academic leaders", "Exposure to veterans, founders and researchers", "Hackathons and ideathons to sharpen your edge", "A network that opens career doors"] },
  { variant: "build", name: "Build", tag: "Startups & MSMEs", tagTone: "red", flag: "Most collaborative",
    for: "For founders and growing businesses solving hard problems.",
    big: ["Scale ", "smarter."], cta: "Join as a startup", ctaKind: "red", more: "/for-startups",
    perks: ["Access to industry expertise and best practices", "Cost-effective intern support with fresh skills", "Mentorship on product, scaling and compliance", "Visibility through GCODE-backed platforms and events", "Pitch events and investor meets"] },
  { variant: "lead", name: "Lead", tag: "Domain Experts", tagTone: "light", for: "For seasoned professionals ready to give back — and grow.",
    big: ["Pass it ", "on."], cta: "Join as an expert", ctaKind: "white", more: "/for-experts",
    perks: ["Mentor interns and transform startups and MSMEs", "Paid 1:1 sessions on GCODE Advisory", "Recognition as a mentor and thought leader", "Doors to co-founding, consulting and investing", "A network across industry and academia"] },
];

/* ---------------------------------------------------------------- 07 Footer chooser */
export const START_OPTIONS: { icon: IconName; label: string }[] = [
  { icon: "home-interns", label: "I'm an intern or fresher" },
  { icon: "home-startups", label: "I'm building a startup or MSME" },
  { icon: "home-domain-experts", label: "I'm a domain expert" },
  { icon: "home-institutions", label: "I represent an institution" },
  { icon: "home-partners", label: "I'm an enabling partner" },
];

/* ---------------------------------------------------------------- FAQ */
export const HOME_FAQ: FaqItem[] = [
  { q: "How do I join GCODE?", a: <>Register on <a href={SIGNUP}>gcode.in</a> and tell us how you&apos;ll use GCODE — as a domain expert, intern or fresher, startup or MSME, institution or partner.</> },
  { q: "Who can join?", a: "GCODE is built for five groups: domain experts, interns & freshers, startups & MSMEs, institutions and enabling partners such as incubators, accelerators, industry associations and financial institutions." },
  { q: "What can I do on GCODE?", a: "Find internships, jobs and projects, get mentorship, invite experts for guest lectures, join events like hackathons and AMAs, and book 1:1 sessions with experts on GCODE Advisory (launching end of November)." },
  { q: "When do Advisory, internships and jobs launch?", a: <>GCODE Advisory launches at the end of November 2026. Internships and jobs &amp; projects are coming soon after. GCODE Events is live today at <a href={EVENTS_APP}>events.gcode.in</a>.</> },
  { q: "How do I offer 1:1 sessions as an expert?", a: <>Once <Link href="/advisory">GCODE Advisory</Link> launches at the end of November, sign up as an expert or institution, add your services and weekly hours, then publish your profile so people can book you. Accept requests, meet in the built-in video room and track payouts from your dashboard.</> },
  { q: "Are events free?", a: <>GCODE Events hosts both free and paid events depending on the organiser and format. Fees and conditions are shown on each event page. See the <a href="https://events.gcode.in/refund-policy">refund policy</a> for paid events.</> },
  { q: "How do I reach the team?", a: <>Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> — we&apos;re available Monday to Friday, 10:00 AM to 6:00 PM IST.</> },
];
