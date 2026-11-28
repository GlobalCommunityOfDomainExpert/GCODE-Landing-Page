import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // oracledb (infrastructure/database) loads optional native modules and reads wallet files at runtime; bundling it
  // breaks both, so Node require()s it instead (same as the Events app).
  serverExternalPackages: ["oracledb"],
  // Serve the Advisory and Events apps under this domain (proxied, the URL stays on gcode.in).
  async rewrites() {
    return [
      // The Events app runs with basePath "/events", so the prefix is kept.
      { source: "/events", destination: "https://events-uat.vercel.app/events" },
      { source: "/events/:path*", destination: "https://events-uat.vercel.app/events/:path*" },
      // Advisory runs with basePath "/advisory" too.
      { source: "/advisory", destination: "https://advisory-uat.vercel.app/advisory" },
      { source: "/advisory/:path*", destination: "https://advisory-uat.vercel.app/advisory/:path*" },
    ];
  },
};

export default nextConfig;