import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE, verifySession } from "@/server/auth/session";
import { AFTER_SIGN_IN } from "@/lib/site";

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
// Production deployments use the production apps; previews and local dev use UAT.
// EVENTS_ZONE_URL / ADVISORY_ZONE_URL override either, e.g. to point at the apps' dev servers on localhost.
const PRODUCTION = process.env.VERCEL_ENV === "production";
const ZONES: Record<string, string> = {
  "/events":
    process.env.EVENTS_ZONE_URL || (PRODUCTION ? "https://gcode-events.vercel.app" : "https://events-uat.vercel.app"),
  "/advisory":
    process.env.ADVISORY_ZONE_URL ||
    (PRODUCTION ? "https://gcode-advisory.vercel.app" : "https://advisory-uat.vercel.app"),
};

/**
 * GCODE Events' pages from before it moved under /events (events.gcode.in/my-organized-events, /481, ...). Old
 * bookmarks, autocomplete and shared links still use them; on this domain they'd 404, so send them to /events/...
 * Sign-in, sign-up, the password pages and the policy pages (/privacy-policy, ...) are this site's own and stay here.
 */
const EVENTS_ONLY =
  /^\/(?:\d+|my-events|my-organized-events|judge|panelist-invites|partner|client|profile|about-us|contact-us|our-team)(?:\/|$)/;

/**
 * Signed-in visitors who open the bare home page go to their Advisory dashboard: the pitch is for newcomers. Any other
 * page (/for-investors, /solution-architecture, ...) always shows, since opening one means they want it, and so does
 * the home page when the link says so with ?via= (an app's footer, or this site's own header for signed-in people).
 */
async function home(request: NextRequest): Promise<NextResponse> {
  if (request.nextUrl.searchParams.has("via")) return NextResponse.next();
  // Only a valid session counts: an expired or foreign cookie must not bounce people off the site.
  if (!(await verifySession(request.cookies.get(SESSION_COOKIE)?.value))) return NextResponse.next();
  return NextResponse.redirect(new URL(AFTER_SIGN_IN, request.url));
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (EVENTS_ONLY.test(pathname)) return NextResponse.redirect(new URL(`/events${pathname}${search}`, request.url), 308);

  const zone = Object.keys(ZONES).find((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (!zone) return pathname === "/" ? home(request) : NextResponse.next();

  // If the segment suffix was already added before this ran, take it off again.
  const path = pathname.replace(/\.segments\/.*$/, "").replace(/\.rsc$/, "");
  const headers = new Headers(request.headers);
  headers.delete("next-router-segment-prefetch");
  // The zone only sees its own *.vercel.app host; this tells it which GCODE site the visitor is on, for links it
  // builds (payment returns, share links). The zone accepts it only for its allowed origins, so a forged one is ignored.
  headers.set("x-gcode-origin", request.nextUrl.origin);

  return NextResponse.rewrite(new URL(`${path}${search}`, ZONES[zone]), { request: { headers } });
}

export const config = {
  matcher: [
    "/events",
    "/events/:path*",
    "/advisory",
    "/advisory/:path*",
    // EVENTS_ONLY: old Events paths without the /events prefix.
    "/:id(\\d+)/:path*",
    "/(my-events|my-organized-events|judge|panelist-invites|partner|client|profile|about-us|contact-us|our-team)/:path*",
    // The home page: signed-in visitors go to Events.
    "/",
  ],
};
