import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // oracledb (infrastructure/database) loads optional native modules and reads wallet files at runtime; bundling it
  // breaks both, so Node require()s it instead (same as the Events app).
  serverExternalPackages: ["oracledb", "pg"],
  // /events and /advisory are proxied to the Events and Advisory apps by proxy.ts (not rewrites: see the note there).
};

export default nextConfig;
