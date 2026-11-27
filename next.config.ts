import type { NextConfig } from "next";


const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
     { source: "/events", destination: "https://events-uat.vercel.app/", permanent: true},
     {source: "/advisory", destination : "https://advisory-uat.vercel.app", permanent: true}
    ];
  },
};

export default nextConfig;
