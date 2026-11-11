import type { NextConfig } from "next";

// Old static URLs (e.g. /events.html) keep working by redirecting to the new routes.
const legacyPages = [
  "advisory", "events", "internships", "guest-lectures", "opportunities",
  "for-startups", "for-institutions", "for-experts", "for-interns", "for-partners",
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...legacyPages.map((p) => ({ source: `/${p}.html`, destination: `/${p}`, permanent: true })),
    ];
  },
};

export default nextConfig;
