// Central place for links and navigation data shared across every page.

export const APP = "https://www.gcode.in/ords/r/gcode2/gcode";
// GCODE accounts: this site's own pages; the server forwards to the GCODE Events auth API (lib/server/events-api.ts).
// APP stays only for the Shipping & Delivery policy, which hasn't moved yet.
export const SIGNUP = "/sign-up";
export const SIGNIN = "/sign-in";
// GCODE Events and Advisory are separate deployments that proxy.ts serves under this domain, so links stay
// same-origin and the gcode_session cookie reaches them.
export const EVENTS_APP = "/events";
export const EMAIL = "support@gcode.in";

// GCODE Advisory (live): the app root sends signed-out visitors to sign-in and signed-in ones to their dashboard.
export const ADVISORY = "/advisory";
export const ADVISORY_SIGNUP = `${ADVISORY}/sign-up`;
export const ADVISORY_SIGNIN = `${ADVISORY}/sign-in`;
/** The expert directory inside the Advisory app; public, so signed-out visitors can browse it too. */
export const DIRECTORY = `${ADVISORY}/directory`;
export const ADVISORY_DASHBOARD = `${ADVISORY}/dashboard`;
/**
 * Where signing in (or up) lands when nothing asked for a page: the GCODE Advisory dashboard. A ?redirect=
 * from Events, Advisory or a page here still wins.
 */
export const AFTER_SIGN_IN = ADVISORY_DASHBOARD;
/**
 * The home page for someone signed in: the bare "/" sends them to their Advisory dashboard (proxy.ts), ?via= says they asked for it.
 * Footers in Events and Advisory use ?via=footer.
 */
export const homeFor = (signedIn: boolean) => (signedIn ? "/?via=nav" : "/");

/** Paths served by the rewritten Events/Advisory apps. They need a full page load: next/link would ask this app for them. */
export const isProxiedPath = (href: string) => /^\/(events|advisory)(?=[/?#]|$)/.test(href);

// Unreleased products never link out; <SoonDialog> intercepts these hashes and opens a "coming soon" dialog.
export const OPPS = "#soon-opps";

export type IconName = "home-domain-experts" | "home-partners" | "home-interns" | "home-institutions" | "home-startups";

export type NavItem = {
  href: string;
  label: string;
  desc: string;
  icon: IconName;
  /** Hidden from the header "Offerings" menu and the footer (the page itself still exists). */
  hidden?: boolean;
};

export const OFFERINGS: NavItem[] = [
  { href: "/about-advisory", label: "Advisory", desc: "1:1 expert sessions", icon: "home-domain-experts" },
  { href: "/about-events", label: "Events", desc: "Hackathons, AMAs, webinars & more", icon: "home-partners" },
  { href: "/solution-architecture", label: "Solution Architecture", desc: "Post a problem, get a direction or a partner", icon: "home-startups" },
  { href: "/internships", label: "Internships", desc: "Real projects with startups · coming soon", icon: "home-interns", hidden: true },
  { href: "/guest-lectures", label: "Guest Lectures", desc: "Practitioners in your classroom", icon: "home-institutions", hidden: true },
  { href: "/opportunities", label: "Jobs & Projects", desc: "Roles and project work · coming soon", icon: "home-startups", hidden: true },
];

/** Offerings shown in the header menu and footer. */
export const NAV_OFFERINGS = OFFERINGS.filter((o) => !o.hidden);

/** The five sign-up roles (GCODE_ROLES), in sign-up order. Partners keep their page but aren't a role. */
export const AUDIENCES: NavItem[] = [
  { href: "/for-interns", label: "Students & Freshers", desc: "Students and freshers starting out", icon: "home-interns" },
  { href: "/for-startups", label: "Businesses", desc: "Corporates, MSMEs, startups & entrepreneurs", icon: "home-startups" },
  { href: "/for-institutions", label: "Institutions", desc: "Universities, colleges, government bodies, incubators & NGOs", icon: "home-institutions" },
  { href: "/for-experts", label: "Domain Experts", desc: "Consultants, professionals, advisors & mentors", icon: "home-domain-experts" },
  { href: "/for-investors", label: "Investors", desc: "Angel investors & investment firms", icon: "home-partners" },
  { href: "/for-partners", label: "Partners", desc: "Accelerate the community", icon: "home-partners", hidden: true },
];

/** Audiences shown in the header menu, footer and related links. */
export const NAV_AUDIENCES = AUDIENCES.filter((a) => !a.hidden);

export const icon = (name: IconName) => `/assets/img/${name}.png`;

export const mailto = (subject?: string) => `mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
