import Link from "next/link";
import type { ReactNode } from "react";
import type { BenefitGroup, Cta, FaqItem, PlatformPitch } from "@/components/ui";
import { ADVISORY_SIGNUP, EMAIL, EVENTS_APP, OPPS, SIGNUP, mailto } from "@/lib/site";

const Mail = ({ subject, children }: { subject?: string; children?: ReactNode }) =>
  <a href={mailto(subject)}>{children ?? EMAIL}</a>;
const EventsLink = () => <a href={EVENTS_APP}>events.gcode.in</a>;
const Register = () => <a href={SIGNUP}>Create a GCODE account</a>;
const POST = mailto("My problem statement");
const PARTNER = mailto("Become a Solution Architecture partner");

export type Audience = {
  /** Route segment, e.g. "for-startups" */
  slug: string;
  name: string;
  /** Hero and closing button that signs up with this role, e.g. "Join as a business" */
  join: string;
  /** The role's own next step, shown beside the join button */
  action: Cta;
  /** Hero heading: [plain part, accent part] */
  title: [string, string];
  lead: string;
  image: string;
  imageWebp?: string;
  imageAlt: string;
  introTitle: string;
  intro: string;
  benefits: BenefitGroup[];
  /** The "Start here" section: what Solution Architecture and GCODE Events offer this reader, with tailored CTAs */
  platforms: { solutions: PlatformPitch; events: PlatformPitch };
  ctaTitle: string;
  /** Questions shown in the FAQ section near the bottom of the page */
  faq: FaqItem[];
};

export const AUDIENCE_PAGES: Audience[] = [
  {
    slug: "for-startups",
    join: "Join as a business",
    action: { label: "Post my problems", href: POST },
    name: "Businesses",
    title: ["Expert guidance and fresh talent — ", "without heavy costs."],
    lead: "Domain experts and interns working together on your problems: deep industry knowledge plus fresh perspectives, for an innovative, cost-effective way to grow.",
    image: "/assets/img/photo-mentorship.jpg",
    imageWebp: "/assets/img/photo-mentorship.webp",
    imageAlt: "A senior advisor and a founder going through a business plan together in a café",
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
      solutions: {
        title: "Post your business problems and get them solved",
        text: "Send one problem or a whole list. Pick up ideas, book an expert for a direction, or get quotations from partners who solve it for you.",
        points: ["Free to post, and free ideas from the community", "Expert direction at ₹4,999 per hour", "Strategy, orchestration and governance from one place"],
        primary: { label: "Post my problems", href: POST },
        secondary: { label: "How it works", href: "/solution-architecture" },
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
      { q: "How do I join GCODE as a business?", a: <><Register /> and choose Business as your role. Build a profile so experts, interns and partners can find you.</> },
      { q: "How do I find a domain expert for a specific problem?", a: <>Post the problem on <Link href="/solution-architecture">Solution Architecture</Link> and book an expert for a direction session (₹4,999 per hour), or meet experts at AMAs and workshops on <EventsLink />.</> },
      { q: "Can I hire interns through GCODE?", a: <>Internships and jobs &amp; projects are coming soon. You&apos;ll be able to post live projects and roles and reach interns, freshers and experts directly. <a href={OPPS}>Get notified</a> when they open.</> },
      { q: "Does GCODE help with funding?", a: "GCODE runs pitch events and investor meets, and connects members to grants, subsidies and government schemes through its institutional partners." },
      { q: "Can we take part in or host events?", a: <>Yes. Browse hackathons, AMAs, webinars and workshops on <EventsLink />. To host one, write to <Mail subject="Host an event on GCODE" />.</> },
      { q: "Who do I talk to about a partnership or a larger engagement?", a: <>Email <Mail subject="Business enquiry" /> — the team replies Monday to Friday, 10:00 AM to 6:00 PM IST.</> },
    ],
  },
  {
    slug: "for-institutions",
    join: "Join as an institution",
    action: { label: "Host a campus event", href: mailto("Host a campus event with GCODE") },
    name: "Institutions",
    title: ["Bridge academia and ", "industry."],
    lead: "Bring cutting-edge industry knowledge, real-world projects and entrepreneurial insight to students and faculty — and produce industry-ready graduates.",
    image: "/assets/img/photo-lecture.jpg",
    imageWebp: "/assets/img/photo-lecture.webp",
    imageAlt: "An industry expert giving a guest lecture to university students",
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
      solutions: {
        title: "Bring real problems to your campus",
        text: "Post the challenges your institution, incubatees or partners face, and get ideas, expert direction or partners who can deliver.",
        points: ["Live problem statements for students and faculty", "Experts and service providers for your incubation centre", "Partners who quote to solve larger projects"],
        primary: { label: "Post a problem statement", href: POST },
        secondary: { label: "How it works", href: "/solution-architecture" },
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
      { q: "Can our faculty offer 1:1 sessions?", a: <>Yes. Faculty can join the <Link href="/solution-architecture">Solution Architecture</Link> partner network to give direction sessions and quote on projects. Write to <Mail subject="Faculty as solution partners" /> to get started.</> },
      { q: "Can we run a hackathon or ideathon with GCODE?", a: <>Yes. Write to <Mail subject="Campus event with GCODE" /> with your idea. Events are listed and registered on <EventsLink />.</> },
      { q: "How do we sign up as an institution?", a: <><Register /> and choose Institution as your role, or email <Mail subject="Institution partnership" /> to talk it through first.</> },
    ],
  },
  {
    slug: "for-experts",
    join: "Join as a domain expert",
    action: { label: "Become a partner", href: PARTNER },
    name: "Domain Experts",
    title: ["Your experience, ", "put to work."],
    lead: "Mentor young talent, help transform startups, MSMEs and institutes, and open doors to co-founding roles, consulting gigs and investments.",
    image: "/assets/img/photo-expert.jpg",
    imageWebp: "/assets/img/photo-expert.webp",
    imageAlt: "A senior domain expert leading a workshop around a process diagram",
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
      { title: "Funding & earnings", bullets: ["Access funding opportunities via partnerships or startup investments.", <>Give paid direction sessions and quote on projects through <Link href="/solution-architecture">Solution Architecture</Link>.</>] },
      { title: "Community impact", bullets: ["Drive socially impactful projects with institutes and startups.", "Foster innovation that addresses local and global challenges."] },
    ],
    platforms: {
      solutions: {
        title: "Solve real problems as a solution partner",
        text: "Businesses post their problems to GCODE. Give direction sessions, join best-fit teams, or quote to solve projects in your area.",
        points: ["Paid direction sessions with businesses", "Join teams assembled for specific problems", "Quote directly on projects that match your expertise"],
        primary: { label: "Become a partner", href: PARTNER },
        secondary: { label: "How it works", href: "/solution-architecture" },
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
      { q: "How do I earn on GCODE?", a: <>Join <Link href="/solution-architecture">Solution Architecture</Link> as a partner: give paid direction sessions, join teams assembled for a problem, or quote to solve projects in your area. You can also <a href={ADVISORY_SIGNUP}>offer paid 1:1 sessions on GCODE Advisory</a>.</> },
      { q: "Can I offer free sessions?", a: "Yes. You choose whether each service is free or paid. Free sessions skip payment entirely." },
      { q: "How much time do I need to commit?", a: "As much as you like. You publish your own weekly hours and accept or reschedule each booking request." },
      { q: "What else can I do besides 1:1 sessions?", a: <>Give guest lectures at institutions, mentor interns, speak at AMAs and webinars on <EventsLink />, and find consulting, co-founding and investment opportunities through the community.</> },
      { q: "Do I need any special setup for calls?", a: "Just a browser with camera and mic access. Calls happen in GCODE's built-in video room — no extra apps." },
    ],
  },
  {
    slug: "for-interns",
    join: "Join as a student",
    action: { label: "Join an event", href: EVENTS_APP },
    name: "Students & Freshers",
    title: ["Real-world experience, ", "faster."],
    lead: "Learn directly from seasoned professionals, work on real problems and build the skills and network that set you apart.",
    image: "/assets/img/photo-internship.jpg",
    imageWebp: "/assets/img/photo-internship.webp",
    imageAlt: "Interns presenting their work on a laptop to a mentor",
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
      solutions: {
        title: "Stuck on a problem? Post it",
        text: "Whether it's a project, an idea or a career question, post it and pick up ideas from the community, or book an expert for a direction.",
        points: ["Free to post, with ideas from experts and peers", "Book an expert by the hour when you need a direction", "See the real problems businesses are trying to solve"],
        primary: { label: "Post my problem", href: POST },
        secondary: { label: "How it works", href: "/solution-architecture" },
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
      { q: "Can I get mentorship?", a: <>Yes. Post your problem on <Link href="/solution-architecture">Solution Architecture</Link> and book an expert for a direction session, or meet mentors at events. Experts also mentor through internships.</> },
      { q: "What events can I join right now?", a: <>Hackathons, ideathons, expert AMAs, webinars and workshops are live on <EventsLink />. Some are free, some paid — each event page shows the details.</> },
      { q: "How do I build a profile that stands out?", a: <><Register />, choose Student / Fresher and add your skills, projects and interests. Taking part in events and projects builds your track record.</> },
      { q: "Can GCODE help me get a full-time job?", a: <>Jobs &amp; projects posted by startups, MSMEs and partners are coming soon. <a href={OPPS}>Get notified</a> when they open.</> },
    ],
  },
  {
    slug: "for-partners",
    join: "Join GCODE",
    action: { label: "Become a partner", href: PARTNER },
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
      solutions: {
        title: "Deliver solutions to businesses",
        text: "Join the partner network behind Solution Architecture and quote directly on the problems businesses post.",
        points: ["Problems matched to the areas you cover", "Send your quotation to the business directly", "Work alongside experts on one plan"],
        primary: { label: "Become a partner", href: PARTNER },
        secondary: { label: "How it works", href: "/solution-architecture" },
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
    join: "Join as an investor",
    action: { label: "Meet founders at events", href: EVENTS_APP },
    name: "Investors",
    title: ["Meet startups early, ", "with the groundwork done."],
    lead: "Angels, funds and investor networks: find founders while they're still shaping the plan, backed by domain experts who've already pressure-tested it.",
    image: "/assets/img/photo-investor.jpg",
    imageWebp: "/assets/img/photo-investor.webp",
    imageAlt: "An investor listening to two founders pitch on a tablet",
    introTitle: "Better deal flow, less legwork",
    intro: "GCODE sees startups from the first idea onward: through hackathons and pitch events, and through Solution Architecture, where domain experts and service providers help founders validate, plan, set up and grow. Investors who join the community meet those founders earlier, with clearer plans and fewer gaps, and can lend their own expertise along the way.",
    benefits: [
      { title: "Early deal flow", bullets: ["Meet founders at pitch events, ideathons and investor meets before they go to market.", "See startups move through validation, planning and setup on GCODE."] },
      { title: "Diligence support", bullets: ["Domain experts across industries can sense-check markets, products and teams.", "Startups in Solution Architecture arrive with business models, projections and governance in place."] },
      { title: "Sector expertise on tap", bullets: ["Book direction sessions with operators and specialists through Solution Architecture.", "Pull in legal, financial and technical experts when a deal needs them."] },
      { title: "Portfolio support", bullets: ["Point portfolio companies to vetted service providers and experts.", "Help founders with hiring, operations and go-to-market through the community."] },
      { title: "Co-investment & networks", bullets: ["Connect with other angels, funds, incubators and accelerators.", "Form syndicates and strategic partnerships through GCODE events."] },
      { title: "Visibility & thought leadership", bullets: ["Judge hackathons, speak at AMAs and mentor founders.", "Build your reputation with startups, institutions and experts."] },
    ],
    platforms: {
      solutions: {
        title: "See the problems founders are solving",
        text: "Businesses bring their problems to GCODE and work through them with experts. Meet them early, with strategy and governance already in place.",
        points: ["Startups arrive with a plan and the right partners", "Experts across industries to sense-check deals", "Point portfolio companies to vetted solution partners"],
        primary: { label: "Talk to us", href: mailto("Investor enquiry") },
        secondary: { label: "How it works", href: "/solution-architecture" },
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
      { q: "Can I mentor or judge without investing?", a: "Yes. Investors often judge hackathons and pitch events, speak at AMAs or work with founders through Solution Architecture." },
      { q: "Can my portfolio companies use GCODE?", a: <>Yes. They can post their problems on <Link href="/solution-architecture">Solution Architecture</Link> and get expert direction and partners to solve them.</> },
    ],
  },
];

export const getAudience = (slug: string) => AUDIENCE_PAGES.find((a) => a.slug === slug);
