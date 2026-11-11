// Central place for links and navigation data shared across every page.

export const APP = "https://www.gcode.in/ords/r/gcode2/gcode";
export const SIGNUP = `${APP}/sign-up`;
export const SIGNIN = `${APP}/home`;
export const EVENTS_APP = "https://events.gcode.in/events";
export const EMAIL = "connect@gcode.in";

// Unreleased products never link out; <SoonDialog> intercepts these hashes and opens a "coming soon" dialog.
export const ADVISORY = "#soon-advisory";
export const DIRECTORY = "#soon-advisory";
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
  { href: "/advisory", label: "Advisory", desc: "1:1 expert sessions · launching Nov", icon: "home-domain-experts" },
  { href: "/events", label: "Events", desc: "Hackathons, AMAs, webinars & more", icon: "home-partners" },
  { href: "/internships", label: "Internships", desc: "Real projects with startups · coming soon", icon: "home-interns", hidden: true },
  { href: "/guest-lectures", label: "Guest Lectures", desc: "Practitioners in your classroom", icon: "home-institutions", hidden: true },
  { href: "/opportunities", label: "Jobs & Projects", desc: "Roles and project work · coming soon", icon: "home-startups", hidden: true },
];

/** Offerings shown in the header menu and footer. */
export const NAV_OFFERINGS = OFFERINGS.filter((o) => !o.hidden);

export const AUDIENCES: NavItem[] = [
  { href: "/for-startups", label: "Startups & MSMEs", desc: "Expertise and talent without heavy costs", icon: "home-startups" },
  { href: "/for-institutions", label: "Institutions", desc: "Bridge academia and industry", icon: "home-institutions" },
  { href: "/for-experts", label: "Domain Experts", desc: "Mentor, advise and earn", icon: "home-domain-experts" },
  { href: "/for-interns", label: "Interns & Freshers", desc: "Real-world experience, faster", icon: "home-interns" },
  { href: "/for-partners", label: "Partners", desc: "Accelerate the community", icon: "home-partners" },
];

export const icon = (name: IconName) => `/assets/img/${name}.png`;

export const mailto = (subject?: string) => `mailto:${EMAIL}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
