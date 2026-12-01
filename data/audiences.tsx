import Link from "next/link";
import type { ReactNode } from "react";
import type { BenefitGroup, FaqItem, PlatformPitch } from "@/components/ui";
import { ADVISORY, ADVISORY_SIGNUP, EMAIL, EVENTS_APP, OPPS, SIGNUP, mailto } from "@/lib/site";

const Mail = ({ subject, children }: { subject?: string; children?: ReactNode }) =>
  <a href={mailto(subject)}>{children ?? EMAIL}</a>;
const EventsLink = () => <a href={EVENTS_APP}>events.gcode.in</a>;
const Register = () => <a href={SIGNUP}>Create a GCODE account</a>;

export type Audience = {
  /** Route segment, e.g. "for-startups" */
  slug: string;
  name: string;
  /** Hero heading: [plain part, accent part] */
  title: [string, string];
  lead: string;
  image: string;
  imageWebp?: string;
  imageAlt: string;
  introTitle: string;
  intro: string;
  benefits: BenefitGroup[];
  /** The "Start here" section: what GCODE Advisory and GCODE Events offer this reader, with tailored CTAs */
  platforms: { advisory: PlatformPitch; events: PlatformPitch };
  ctaTitle: string;
  /** Questions shown in the FAQ section near the bottom of the page */
  faq: FaqItem[];
};

export const AUDIENCE_PAGES: Audience[] = [
  {
    slug: "for-startups",
    name: "Startups & MSMEs",
    title: ["Expert guidance and fresh talent — ", "without heavy costs."],
    lead: "Domain experts and interns working together on your problems: deep industry knowledge plus fresh perspectives, for an innovative, cost-effective way to grow.",
    image: "/assets/img/card-mentorship.jpg",
    imageAlt: "A mentor advising a founder",
    introTitle: "The synergy of experts and interns",
    intro: "Domain experts bring deep industry knowledge, strategic insights and experience to address complex challenges, while interns offer fresh perspectives, creativity and a willingness to experiment. Together they let a startup or MSME leverage expert guidance and youthful energy without heavy costs — building sustainable solutions, fostering mentorship and nurturing talent pipelines for future growth.",
    benefits: [
      { title: "Access to industry expertise", bullets: ["Learn from established industry players to understand market trends and best practices.", "Gain insights into effective business strategies, operations and supply chain management."] },
      { title: "Intern support", bullets: ["Leverage enthusiastic interns for cost-effective human resources.", "Access fresh ideas, modern skill sets and technological proficiency from young talent."] },
      { title: "Mentorship from domain experts", bullets: ["Receive guidance on challenges such as product development, scaling or financial planning.", "Tap into professionals' experience on regulatory and compliance issues."] },
      { title: "Collaboration with startups", bullets: ["Explore partnerships to co-develop products or services.", "Learn from fellow startups and avoid common pitfalls."] },
      { title: "Networking", bullets: ["Connect with investors, potential clients and collaborators.", "Build strategic partnerships with corporates and other MSMEs."] },
      { title: "Shared resources", bullets: ["Utilise incubators, coworking spaces and shared R&D facilities.", "Reduce costs by accessing shared resources across the community."] },
      { title: "Knowledge sharing", bullets: ["Participate in workshops, seminars and knowledge-exchange programs.", "Encourage cross-pollination of ideas between academia, startups and industry."] },
      { title: "Market access & visibility", bullets: ["Gain exposure to larger customer bases through GCODE-backed platforms and events.", "Showcase products and services at trade fairs, exhibitions and corporate networks."] },
      { title: "Funding & investment", bullets: ["Improve your chances of funding through GCODE-backed pitch events and investor meets.", "Access grants, subsidies or loans through institutional collaborations."] },
      { title: "Government & institutional support", bullets: ["Leverage GCODE-backed connections to access government schemes and incentives.", "Benefit from partnerships with academic institutions for research and innovation."] },
      { title: "Problem-solving support", bullets: ["Access diverse expertise to tackle technical, operational or strategic challenges swiftly.", "Build a community-driven support system for continuous growth."] },
      { title: "Credibility", bullets: ["Association with GCODE enhances brand trust and market credibility.", "Make it easier to partner with larger corporates or secure key clients."] },
    ],
    platforms: {
      advisory: {
        title: "Book an expert for the problem in front of you",
        text: "Get 1:1 time with operators and specialists who have solved it before: product, fundraising, compliance, go-to-market.",
        points: ["Filter by expertise and price, or show only free sessions", "Pay securely and meet in a built-in video room", "Come back whenever the next question comes up"],
        primary: { label: "Book an expert", href: ADVISORY_SIGNUP },
        secondary: { label: "How Advisory works", href: "/about-advisory" },
      },
      events: {
        title: "Pitch, scout talent and find partners",
        text: "Hackathons, AMAs and pitch events put you in a room with experts, investors and fresh talent.",
        points: ["Sponsor a hackathon and see interns work on your brief", "Put your questions to experts at live AMAs", "Meet investors and partners at community events"],
        primary: { label: "Host a challenge", href: mailto("Host a challenge on GCODE Events") },
        secondary: { label: "Browse events", href: EVENTS_APP },
      },
    },
    ctaTitle: "Build smarter with the right people around you.",
    faq: [
      { q: "How do I join GCODE as a startup or MSME?", a: <><Register /> and choose Startup / MSME as your role. Build a profile so experts, interns and partners can find you.</> },
      { q: "How do I find a domain expert for a specific problem?", a: <>Search experts by industry and skill on <Link href="/about-advisory">GCODE Advisory</Link>. Pick a slot, pay securely (some sessions are free) and meet in a built-in video room.</> },
      { q: "Can I hire interns through GCODE?", a: <>Internships and jobs &amp; projects are coming soon. You&apos;ll be able to post live projects and roles and reach interns, freshers and experts directly. <a href={OPPS}>Get notified</a> when they open.</> },
      { q: "Does GCODE help with funding?", a: "GCODE runs pitch events and investor meets, and connects members to grants, subsidies and government schemes through its institutional partners." },
      { q: "Can we take part in or host events?", a: <>Yes. Browse hackathons, AMAs, webinars and workshops on <EventsLink />. To host one, write to <Mail subject="Host an event on GCODE" />.</> },
      { q: "Who do I talk to about a partnership or a larger engagement?", a: <>Email <Mail subject="Startup / MSME enquiry" /> — the team replies Monday to Friday, 10:00 AM to 6:00 PM IST.</> },
    ],
  },
  {
    slug: "for-institutions",
    name: "Institutions",
    title: ["Bridge academia and ", "industry."],
    lead: "Bring cutting-edge industry knowledge, real-world projects and entrepreneurial insight to students and faculty — and produce industry-ready graduates.",
    image: "/assets/img/card-lecture.jpg",
    imageAlt: "An expert lecturing students",
    introTitle: "From classroom to career",
    intro: "An institute or college can benefit immensely from startups and domain experts. By leveraging their interns, colleges create a bridge between academia and industry — students work on live startup projects and gain hands-on experience, while startups access fresh perspectives and talent. Such partnerships produce industry-ready graduates while fostering innovation and research on campus.",
    benefits: [
      { title: "Industry–academia collaboration", bullets: ["Facilitates real-world problem-solving through collaborative research projects.", "Ensures academic programs stay relevant to industry trends and needs."] },
      { title: "Internships & placements", bullets: ["Provides students with hands-on experience and exposure to diverse work environments.", "Creates a talent pipeline for industries, improving placement rates."] },
      { title: "Skill development", bullets: ["Workshops, seminars and training sessions led by corporate and startup experts.", "Skills in emerging technologies and entrepreneurial thinking."] },
      { title: "Funding & resources", bullets: ["Collaborations with startups and MSMEs can attract funding for innovative research.", "Leverage industry resources, including labs, equipment and mentorship."] },
      { title: "Innovation & entrepreneurship", bullets: ["Encourage students and faculty to develop startups within incubation centres.", "Foster a culture of innovation through hackathons and business plan competitions."] },
      { title: "Knowledge exchange", bullets: ["Joint academic and technical programs with other institutes and industries.", "Stronger professional networks for students, faculty and researchers."] },
      { title: "Support for MSMEs", bullets: ["Give MSMEs access to research insights and skilled interns for growth.", "Build a feedback loop to adapt curricula to MSME needs."] },
      { title: "Faculty development", bullets: ["Faculty participate in industry projects, workshops and training.", "Keep faculty updated with cutting-edge trends and practical applications."] },
      { title: "Global collaboration & prestige", bullets: ["Position the institution as a hub for innovation and interdisciplinary collaboration.", "Enhance reputation and attract top students and faculty."] },
      { title: "Economic & social impact", bullets: ["Drive local and regional growth by empowering startups and MSMEs.", "Contribute to society through applied research and community engagement."] },
    ],
    platforms: {
      advisory: {
        title: "Put your faculty in front of industry",
        text: "List your institution on GCODE Advisory, add the services your faculty offer and their weekly hours, and take 1:1 bookings.",
        points: ["One institution profile for many services", "Free or paid sessions, your choice", "Weekly payouts to your bank account or UPI ID"],
        primary: { label: "List your institution", href: ADVISORY_SIGNUP },
        secondary: { label: "How Advisory works", href: "/about-advisory" },
      },
      events: {
        title: "Bring hackathons and expert talks to campus",
        text: "Run hackathons, ideathons and AMAs with GCODE. Students register on events.gcode.in and compete across judged rounds.",
        points: ["On campus or online", "Judges and mentors from the GCODE expert community", "Registration, rounds and results in one place"],
        primary: { label: "Host a campus event", href: mailto("Host a campus event with GCODE") },
        secondary: { label: "See upcoming events", href: EVENTS_APP },
      },
    },
    ctaTitle: "Make your campus the bridge to industry.",
    faq: [
      { q: "How do we invite an expert for a guest lecture?", a: <>Send your topic, format and preferred dates to <Mail subject="Guest lecture request" />. We match you with a domain expert and coordinate the session. See <Link href="/guest-lectures">Guest Lectures</Link> for formats.</> },
      { q: "What subjects do guest experts cover?", a: "Experts come from technology, consulting, analytics, law and more. Sessions can be lectures, hands-on workshops or student mentoring." },
      { q: "Can our students get internships through GCODE?", a: <>Internships on live startup and MSME projects are coming soon. <a href={OPPS}>Get notified</a> when they open, and point your students to <Link href="/for-interns">GCODE for Interns</Link>.</> },
      { q: "Can our faculty offer 1:1 sessions?", a: <>Yes. Institutions can <a href={ADVISORY_SIGNUP}>sign up on GCODE Advisory</a>, list services and weekly hours, and take bookings.</> },
      { q: "Can we run a hackathon or ideathon with GCODE?", a: <>Yes. Write to <Mail subject="Campus event with GCODE" /> with your idea. Events are listed and registered on <EventsLink />.</> },
      { q: "How do we sign up as an institution?", a: <><Register /> and choose Institution as your role, or email <Mail subject="Institution partnership" /> to talk it through first.</> },
    ],
  },
  {
    slug: "for-experts",
    name: "Domain Experts",
    title: ["Your experience, ", "put to work."],
    lead: "Mentor young talent, help transform startups, MSMEs and institutes, and open doors to co-founding roles, consulting gigs and investments.",
    image: "/assets/img/hero.jpg",
    imageWebp: "/assets/img/hero.webp",
    imageAlt: "A senior expert mentoring interns and a founder",
    introTitle: "Stay relevant. Grow your influence.",
    intro: "By mentoring and collaborating with young talent and innovative teams, experts gain fresh perspectives, expand their professional network and stay current on emerging trends and technologies. It builds your reputation as a thought leader and opens doors to future opportunities — keeping your career dynamic, relevant and future-proof.",
    benefits: [
      { title: "Diverse perspectives", bullets: ["Gain insights from startups' innovative approaches and MSMEs' niche expertise.", "Leverage academic inputs for cutting-edge research and frameworks."] },
      { title: "Networking", bullets: ["Build strategic relationships to collaborate on industry-wide challenges.", "Connect with aspiring interns and mentor future talent."] },
      { title: "Innovation", bullets: ["Collaborate with startups to pilot new technologies or solutions.", "Co-create advanced tools, techniques or methodologies with institutes."] },
      { title: "Resource sharing", bullets: ["Access shared resources like incubators, labs and mentorship programs.", "Partner with MSMEs for cost-effective production, distribution or services."] },
      { title: "Talent development", bullets: ["Work with interns to gain fresh ideas while grooming the next generation.", "Identify potential hires from a pool of motivated individuals."] },
      { title: "Market insights", bullets: ["Stay updated on emerging trends via startups and MSMEs on the ground.", "Access industry reports and analytics through collaborations."] },
      { title: "Continuous learning", bullets: ["Participate in workshops, seminars and courses.", "Exposure to new technologies and methodologies."] },
      { title: "Collaborative problem-solving", bullets: ["Tackle real-world challenges with multiple stakeholders.", "Benefit from multidisciplinary solutions to complex issues."] },
      { title: "Recognition & thought leadership", bullets: ["Contribute as a mentor or advisor and enhance your reputation.", "Publish joint papers or lead collaborative projects."] },
      { title: "Funding & earnings", bullets: ["Access funding opportunities via partnerships or startup investments.", <>Offer paid 1:1 sessions on <Link href="/about-advisory">GCODE Advisory</Link>.</>] },
      { title: "Community impact", bullets: ["Drive socially impactful projects with institutes and startups.", "Foster innovation that addresses local and global challenges."] },
    ],
    platforms: {
      advisory: {
        title: "Get paid for 1:1 sessions, on your terms",
        text: "Publish your services and weekly hours, accept the requests that fit, and meet in a built-in room. GCODE handles booking and payments.",
        points: ["Set your own prices, or make sessions free", "Accept, decline or propose a new time", "GCODE keeps 15%; payouts every Monday"],
        primary: { label: "Start offering sessions", href: ADVISORY_SIGNUP },
        secondary: { label: "How it works for experts", href: "/about-advisory#experts" },
      },
      events: {
        title: "Judge, mentor or host an AMA",
        text: "Share what you know with a room full of builders and get discovered by startups and institutions.",
        points: ["Judge and mentor teams at hackathons and ideathons", "Host AMAs, webinars and workshops", "Meet founders and institutions looking for expertise"],
        primary: { label: "Speak at an event", href: mailto("I'd like to speak or judge at a GCODE event") },
        secondary: { label: "Browse events", href: EVENTS_APP },
      },
    },
    ctaTitle: "Pass on what you know — and grow while you do.",
    faq: [
      { q: "How do I join as a domain expert?", a: <><Register />, choose Domain Expert as your role and build a profile that shows your industry, skills and experience.</> },
      { q: "How do I earn on GCODE?", a: <>Offer paid 1:1 sessions on <Link href="/about-advisory">GCODE Advisory</Link>. You set your services, prices and weekly hours. GCODE keeps 15% of paid sessions; payouts go every Monday to your bank account or UPI ID.</> },
      { q: "Can I offer free sessions?", a: "Yes. You choose whether each service is free or paid. Free sessions skip payment entirely." },
      { q: "How much time do I need to commit?", a: "As much as you like. You publish your own weekly hours and accept or reschedule each booking request." },
      { q: "What else can I do besides 1:1 sessions?", a: <>Give guest lectures at institutions, mentor interns, speak at AMAs and webinars on <EventsLink />, and find consulting, co-founding and investment opportunities through the community.</> },
      { q: "Do I need any special setup for calls?", a: "Just a browser with camera and mic access. Calls happen in GCODE's built-in video room — no extra apps." },
    ],
  },
  {
    slug: "for-interns",
    name: "Interns & Freshers",
    title: ["Real-world experience, ", "faster."],
    lead: "Learn directly from seasoned professionals, work on real problems and build the skills and network that set you apart.",
    image: "/assets/img/card-internship.jpg",
    imageAlt: "Interns working together",
    introTitle: "Accelerate your learning curve",
    intro: "Working within GCODE — alongside industry domain experts, enabling partners, startups, scaleups, MSMEs and institutes — gives you exposure to diverse perspectives, cutting-edge innovation and real-world problem-solving. You build adaptability, networking and entrepreneurial thinking, and the connections and experience you gain lay a strong foundation for your career.",
    benefits: [
      { title: "Diverse perspectives", bullets: ["Insights from industry veterans, startup innovators and academic researchers.", "Understand different approaches to problem-solving across sectors."] },
      { title: "Mentorship", bullets: ["Guidance from industry and academic leaders with years of expertise.", "Tailored advice to align career aspirations with market demand."] },
      { title: "Networking", bullets: ["Build relationships with domain experts, founders and academic mentors.", "Expand career opportunities across diverse industries."] },
      { title: "Skill development", bullets: ["Develop technical, managerial and soft skills by working with professionals in many roles."] },
      { title: "Problem-solving", bullets: ["Collaborate on real-world internship projects with startups and MSMEs.", "Apply theoretical knowledge to practical scenarios."] },
      { title: "Business dynamics", bullets: ["Observe how MSMEs balance resources, innovation and growth.", "Study the operational intricacies of scaling businesses."] },
      { title: "Research & innovation", bullets: ["Collaborate with institutes on cutting-edge research projects.", "Contribute to innovative solutions for real-world problems."] },
      { title: "Career edge", bullets: ["Stand out in the job market with practical, multi-faceted experience.", "Showcase adaptability, cross-domain knowledge and networking skills."] },
    ],
    platforms: {
      advisory: {
        title: "Talk to a mentor before your next big step",
        text: "Book 1:1 time with professionals in the field you want to enter: career choices, portfolio reviews, interview prep.",
        points: ["Show only free sessions with one filter", "Add a note so your mentor can prepare", "Meet in your browser, nothing to install"],
        primary: { label: "Find a mentor", href: ADVISORY_SIGNUP },
        secondary: { label: "How Advisory works", href: "/about-advisory" },
      },
      events: {
        title: "Compete, learn and get noticed",
        text: "Join hackathons, ideathons and workshops, work on real briefs and meet the people who hire.",
        points: ["Register in a few taps on events.gcode.in", "Team up and compete across judged rounds", "Meet experts and startups face to face"],
        primary: { label: "Join an event", href: EVENTS_APP },
        secondary: { label: "See past events", href: "/about-events" },
      },
    },
    ctaTitle: "Start building your career today.",
    faq: [
      { q: "Who counts as an intern or fresher?", a: "Students and early-career professionals who want hands-on experience — whether you're still studying or just graduated." },
      { q: "How do I find an internship?", a: <>Internships on live projects with startups and MSMEs are coming soon. <a href={OPPS}>Get notified</a> when they open, and register now so your profile is ready.</> },
      { q: "Can I get mentorship?", a: <>Yes. Book 1:1 sessions with domain experts on <Link href="/about-advisory">GCODE Advisory</Link>. Experts also mentor through internships and events.</> },
      { q: "What events can I join right now?", a: <>Hackathons, ideathons, expert AMAs, webinars and workshops are live on <EventsLink />. Some are free, some paid — each event page shows the details.</> },
      { q: "How do I build a profile that stands out?", a: <><Register />, choose Intern / Fresher and add your skills, projects and interests. Taking part in events and projects builds your track record.</> },
      { q: "Can GCODE help me get a full-time job?", a: <>Jobs &amp; projects posted by startups, MSMEs and partners are coming soon. <a href={OPPS}>Get notified</a> when they open.</> },
    ],
  },
  {
    slug: "for-partners",
    name: "Partners",
    title: ["Connect and accelerate ", "the community."],
    lead: "Incubators, accelerators, industry associations, financial institutions and skill-development organisations drive growth, innovation and sustainable development across GCODE.",
    image: "/assets/img/card-training.jpg",
    imageAlt: "A training session in progress",
    introTitle: "Connectors and accelerators",
    intro: "Tech and non-tech enabling partners play a pivotal role across industry, startups, MSMEs, interns, domain experts and academic institutions — fostering innovation, providing access to funding, infrastructure and mentorship, facilitating collaborations, enabling skill development and advocating for favourable policies. In return, partners unlock new business opportunities in one of India's most vibrant collaboration networks.",
    benefits: [
      { title: "Diverse talent pool", bullets: ["Engage interns to build affordable talent pipelines for projects, R&D and innovation.", "Partner with academic institutions for research and training programs."] },
      { title: "Startup & MSME collaboration", bullets: ["Enter niche markets with innovative startup solutions.", "Co-develop products or services to accelerate go-to-market.", "Provide tech solutions that help MSMEs scale."] },
      { title: "Cross-domain expertise", bullets: ["Leverage corporate domain expertise to enhance solutions or train teams.", "Run joint workshops and webinars to attract new clients and partners."] },
      { title: "Innovation & R&D", bullets: ["Create or manage incubators and accelerators with early access to disruptive ideas.", "Showcase technologies that address industry challenges."] },
      { title: "Ecosystem building", bullets: ["Engage in forums, conferences and GCODE-driven events.", "Form alliances with other partners to share resources and expand influence."] },
      { title: "New revenue streams", bullets: ["Offer tailored tech or non-tech solutions to startups, MSMEs and corporates.", "Provide training and certifications aligned to industry needs."] },
      { title: "Sustainability & CSR", bullets: ["Collaborate on social-impact areas like green tech or rural development.", "Strengthen your CSR profile by supporting emerging sectors."] },
      { title: "Data-driven insight", bullets: ["Offer analytics and reporting tools that help members decide better.", "Build digital platforms that connect community members."] },
      { title: "Government & policy alignment", bullets: ["Tap into government-backed programs that foster innovation and growth.", "Work with institutes and experts to shape beneficial policy frameworks."] },
    ],
    platforms: {
      advisory: {
        title: "Give your community expert access",
        text: "Send your founders, members or portfolio companies to GCODE Advisory for 1:1 help, and list your own specialists as experts.",
        points: ["One place to send people who need expert help", "Your specialists can publish services and take bookings", "Free sessions are supported, ideal for office hours"],
        primary: { label: "Partner on Advisory", href: mailto("Partner with GCODE Advisory") },
        secondary: { label: "Explore Advisory", href: ADVISORY },
      },
      events: {
        title: "Sponsor or co-host an event",
        text: "Put your brand in front of founders, experts and students: sponsor a hackathon, co-host an AMA or back a challenge.",
        points: ["Sponsor hackathons and ideathons", "Co-host webinars, AMAs and workshops", "Scout startups and talent on the ground"],
        primary: { label: "Sponsor an event", href: mailto("Sponsor or co-host a GCODE event") },
        secondary: { label: "Browse events", href: EVENTS_APP },
      },
    },
    ctaTitle: "Accelerate innovation with GCODE.",
    faq: [
      { q: "Who can become a GCODE partner?", a: "Incubators, accelerators, industry associations, financial institutions, skill-development organisations, and tech or non-tech enablers that serve startups, MSMEs, institutions or talent." },
      { q: "What do partners get?", a: "Access to startups, MSMEs, experts, interns and institutions in one network — for new business, co-development, talent pipelines, research collaborations and CSR initiatives." },
      { q: "Can we co-host events with GCODE?", a: <>Yes. Write to <Mail subject="Partner event with GCODE" /> with your idea. Events are listed and registered on <EventsLink />.</> },
      { q: "Can we offer our services or training to members?", a: "Yes. Partners can offer tailored tech and non-tech solutions, training and certifications to startups, MSMEs and corporates in the community." },
      { q: "Can we find interns or post opportunities?", a: <>Internships and jobs &amp; projects are coming soon. <a href={OPPS}>Get notified</a> when they open.</> },
      { q: "How do we start a partnership?", a: <><Register /> as a Partner, or email <Mail subject="Partnership with GCODE" /> — the team replies Monday to Friday, 10:00 AM to 6:00 PM IST.</> },
    ],
  },
  {
    slug: "for-investors",
    name: "Investors",
    title: ["Meet startups early, ", "with the groundwork done."],
    lead: "Angels, funds and investor networks: find founders while they're still shaping the plan, backed by domain experts who've already pressure-tested it.",
    image: "/assets/img/card-job.jpg",
    imageAlt: "An investor reviewing figures at a desk",
    introTitle: "Better deal flow, less legwork",
    intro: "GCODE sees startups from the first idea onward: through Advisory sessions, hackathons and pitch events, and through Solution Architecture, where domain experts and service providers help founders validate, plan, set up and grow. Investors who join the community meet those founders earlier, with clearer plans and fewer gaps, and can lend their own expertise along the way.",
    benefits: [
      { title: "Early deal flow", bullets: ["Meet founders at pitch events, ideathons and investor meets before they go to market.", "See startups move through validation, planning and setup on GCODE."] },
      { title: "Diligence support", bullets: ["Domain experts across industries can sense-check markets, products and teams.", "Startups in Solution Architecture arrive with business models, projections and governance in place."] },
      { title: "Sector expertise on tap", bullets: ["Book 1:1 time with operators and specialists on GCODE Advisory.", "Pull in legal, financial and technical experts when a deal needs them."] },
      { title: "Portfolio support", bullets: ["Point portfolio companies to vetted service providers and experts.", "Help founders with hiring, operations and go-to-market through the community."] },
      { title: "Co-investment & networks", bullets: ["Connect with other angels, funds, incubators and accelerators.", "Form syndicates and strategic partnerships through GCODE events."] },
      { title: "Visibility & thought leadership", bullets: ["Judge hackathons, speak at AMAs and mentor founders.", "Build your reputation with startups, institutions and experts."] },
    ],
    platforms: {
      advisory: {
        title: "Offer office hours, or book an expert",
        text: "List yourself on GCODE Advisory to meet founders 1:1, or book domain experts when you need a second opinion on a deal.",
        points: ["Free sessions work well as office hours", "Filter experts by industry and skill", "Built-in video room, nothing to install"],
        primary: { label: "Join Advisory", href: ADVISORY_SIGNUP },
        secondary: { label: "How Advisory works", href: "/about-advisory" },
      },
      events: {
        title: "Judge, mentor and meet founders",
        text: "Pitch events, ideathons and partner-onboarding events put you in the room with founders, experts and service providers.",
        points: ["Join as an investor at partner-onboarding events", "Judge pitches and ideathons", "Meet founders and co-investors in person"],
        primary: { label: "Browse events", href: EVENTS_APP },
        secondary: { label: "Solution Architecture", href: "/solution-architecture" },
      },
    },
    ctaTitle: "Find the founders worth backing, earlier.",
    faq: [
      { q: "How do investors join GCODE?", a: <>Register as an investor at a partner-onboarding event on <EventsLink />, or email <Mail subject="Investor joining GCODE" />.</> },
      { q: "What kind of startups will I meet?", a: "Early-stage startups and MSMEs across sectors, from founders validating an idea to companies preparing to raise, many working through GCODE's Solution Architecture with domain experts." },
      { q: "Is there a fee for investors?", a: <>Joining the community is free. Write to <Mail subject="Investor enquiry" /> for anything specific to your fund or network.</> },
      { q: "Can I mentor or judge without investing?", a: "Yes. Investors often judge hackathons and pitch events, speak at AMAs or offer office hours on GCODE Advisory." },
      { q: "Can my portfolio companies use GCODE?", a: <>Yes. They can book experts on <Link href="/about-advisory">GCODE Advisory</Link> and get a plan and partners through <Link href="/solution-architecture">Solution Architecture</Link>.</> },
    ],
  },
];

export const getAudience = (slug: string) => AUDIENCE_PAGES.find((a) => a.slug === slug);
