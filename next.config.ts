import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Serve the Advisory and Events apps under this domain (proxied, the URL stays on gcode.in).
  async rewrites() {
    return [
      { source: "/events", destination: "https://events-uat.vercel.app/" },
      { source: "/events/:path*", destination: "https://events-uat.vercel.app/:path*" },
      { source: "/advisory", destination: "https://advisory-uat.vercel.app/" },
      { source: "/advisory/:path*", destination: "https://advisory-uat.vercel.app/:path*" },
    ];
  },
};

export default nextConfig;