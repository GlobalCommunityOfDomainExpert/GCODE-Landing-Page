import { ADVISORY, DIRECTORY, NAV_OFFERINGS, type IconName } from "@/lib/site";

/** The Advisory app's directory, one tab per member group. Public: signed-out visitors can browse, and sign in to act. */
const MEMBER_DIRECTORY = {
  students: `${DIRECTORY}?tab=students`,
  businesses: `${DIRECTORY}?tab=businesses`,
  institutions: `${DIRECTORY}?tab=institutions`,
  experts: DIRECTORY,
  investors: `${DIRECTORY}?tab=investors`,
};

/** Jobs, internships and projects in the Advisory app, public in the same way; ?type= opens it on one kind. */
const OPPORTUNITIES = `${ADVISORY}/opportunities`;

export type ExploreItem = { href: string; label: string; desc: string; icon: IconName; soon?: boolean };
export type ExploreGroup = { title: string; items: ExploreItem[] };

/** Header "Explore" mega menu columns. */
export const EXPLORE_GROUPS: ExploreGroup[] = [
  { title: "Offerings", items: NAV_OFFERINGS },
  {
    title: "Find members",
    items: [
      { href: MEMBER_DIRECTORY.experts, label: "Domain experts", desc: "Mentors & advisors by industry", icon: "home-domain-experts" },
      { href: MEMBER_DIRECTORY.students, label: "Students & freshers", desc: "Talent ready for real projects", icon: "home-interns" },
      { href: MEMBER_DIRECTORY.businesses, label: "Businesses", desc: "Startups, MSMEs & corporates", icon: "home-startups" },
      { href: MEMBER_DIRECTORY.institutions, label: "Institutions", desc: "Universities, colleges & incubators", icon: "home-institutions" },
      { href: MEMBER_DIRECTORY.investors, label: "Investors", desc: "Angels & investment firms", icon: "home-partners" },
    ],
  },
  {
    title: "Opportunities",
    items: [
      { href: `${OPPORTUNITIES}?type=JOB`, label: "Jobs", desc: "Roles at startups, MSMEs and growing companies", icon: "home-startups" },
      { href: `${OPPORTUNITIES}?type=PROJECT`, label: "Projects", desc: "Short-term and contract work", icon: "home-partners" },
      { href: `${OPPORTUNITIES}?type=INTERNSHIP`, label: "Internships", desc: "Real projects with mentorship", icon: "home-interns" },
    ],
  },
];
