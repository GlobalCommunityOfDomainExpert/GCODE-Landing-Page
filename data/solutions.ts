// The stages a startup goes through, and the services under each. These are the categories partners chose from when
// registering at the BSSC Startup Partner Onboarding Initiative (GCODE Events, event 481), so every service here has
// partners mapped to it.

export type SolutionArea = { title: string; services: string[] };

export const SOLUTION_AREAS: SolutionArea[] = [
  { title: "Idea & Market Validation", services: ["Idea Validation", "Market Research", "Feasibility Study", "Competitor Benchmarking", "Solution Modelling"] },
  { title: "Business & Financial Planning", services: ["Business Modelling", "Pricing Strategy", "Go-to-Market Plan", "Budget Projections", "Funding Strategy", "Revenue & Fund Management"] },
  { title: "Founders & Company Setup", services: ["Founder Alignment", "Equity & Stakeholding", "Company Type Selection", "Company Name & Trademark", "Entity Registration", "Director & Governance Modelling", "PAN / TAN / GST", "Bank Account Setup"] },
  { title: "Branding & Digital Presence", services: ["Brand Name Finalisation", "Logo & Brand Identity", "Website Creation", "Digital Marketing"] },
  { title: "Product & Technology", services: ["Product Development", "Intellectual Property (IP)", "Automation Solutions", "Agentic AI & Plugins"] },
  { title: "Team & Operations", services: ["Intern Hiring", "Team Hiring", "Process Mapping", "Accounting & Bookkeeping", "Quality Management"] },
  { title: "Sales & Business Growth", services: ["Sales Development", "Channel Partner Development", "Product-Market Fit", "Customer Feedback & Improvement"] },
  { title: "Funding & Ecosystem", services: ["Investor Pitch Deck", "Grants & Funding Opportunities", "Incubator & Accelerator Access", "Strategic Partnerships", "Alliances & MOUs"] },
];

export const SERVICE_COUNT = SOLUTION_AREAS.reduce((n, a) => n + a.services.length, 0);

/** The partner-onboarding event this offering is modelled on. */
export const BSSC_EVENT = {
  id: 481,
  title: "BSSC Startup Partner Onboarding Initiative",
  venue: "Pinnacle School of Commerce and Management, Bengaluru",
  date: "12 Nov 2026",
};
