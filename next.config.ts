import type { NextConfig } from "next";

// Old static URLs (e.g. /events.html) keep working by redirecting to the new routes.
// Offering pages moved to /about-* (the bare /advisory and /events names point people at the apps, not the pitch).
const renamed: Record<string, string> = { advisory: "about-advisory", events: "about-events" };

const legacyPages = [
  "advisory", "events", "internships", "guest-lectures", "opportunities",
  "for-startups", "for-institutions", "for-experts", "for-interns", "for-partners",
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...legacyPages.map((p) => ({ source: `/${p}.html`, destination: `/${renamed[p] ?? p}`, permanent: true })),
      ...Object.entries(renamed).map(([from, to]) => ({ source: `/${from}`, destination: `/${to}`, permanent: true })),
    ];
  },
};

export default nextConfig;
