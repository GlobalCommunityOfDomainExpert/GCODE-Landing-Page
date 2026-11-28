import { NextResponse, type NextRequest } from "next/server";

/**
 * /events and /advisory are separate Next.js apps (multi-zone), each built with that base path, so the path is
 * forwarded unchanged.
 *
 * This is a proxy, not a next.config rewrite, because of Next 16 segment prefetches. The client router sends
 * `next-router-segment-prefetch: /_tree`, and Vercel turns `/events/481` into `/events/481.segments/_tree.segment.rsc`
 * on this project. The zone then sees the same header and adds the suffix a second time, which 404s (and Vercel caches
 * that 404). Here we forward the original path and drop that header. Per the Next docs, the zone then answers with a
 * full prefetch instead of a per-segment one.
 */
const ZONES: Record<string, string> = {
  "/events": "https://events-uat.vercel.app",
  "/advisory": "https://advisory-uat.vercel.app",
};

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const zone = Object.keys(ZONES).find((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (!zone) return NextResponse.next();

  // If the segment suffix was already added before this ran, take it off again.
  const path = pathname.replace(/\.segments\/.*$/, "").replace(/\.rsc$/, "");
  const headers = new Headers(request.headers);
  headers.delete("next-router-segment-prefetch");

  return NextResponse.rewrite(new URL(`${path}${search}`, ZONES[zone]), { request: { headers } });
}

export const config = {
  matcher: ["/events", "/events/:path*", "/advisory", "/advisory/:path*"],
};
