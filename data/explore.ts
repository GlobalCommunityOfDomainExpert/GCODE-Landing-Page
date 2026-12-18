import { DIRECTORY, NAV_OFFERINGS, type IconName } from "@/lib/site";

/**
 * Directory for each member group. Only the domain expert directory exists so far, so every group opens it for
 * now (to try the menu end to end). Point each entry at its own directory once those ship.
 */
const MEMBER_DIRECTORY = {
  students: DIRECTORY,
  businesses: DIRECTORY,
  institutions: DIRECTORY,
  experts: DIRECTORY,
  investors: DIRECTORY,
};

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
      { href: "/opportunities", label: "Jobs & projects", desc: "Roles and project work from the community", icon: "home-startups", soon: true },
      { href: "/opportunities", label: "Internships", desc: "Live projects with startups and MSMEs", icon: "home-interns", soon: true },
    ],
  },
];
