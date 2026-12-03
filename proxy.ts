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
const ZONES: Record<string, string> = {
  "/events": "https://events-uat.vercel.app",
  "/advisory": "https://advisory-uat.vercel.app",
};

/**
 * GCODE Events' pages from before it moved under /events (events.gcode.in/my-organized-events, /481, ...). Old
 * bookmarks, autocomplete and shared links still use them; on this domain they'd 404, so send them to /events/...
 * Sign-in, sign-up and the password pages are this site's own and stay here.
 */
const EVENTS_ONLY =
  /^\/(?:\d+|my-events|my-organized-events|judge|panelist-invites|partner|client|profile|about-us|contact-us|our-team|privacy-policy|refund-policy|terms-and-conditions)(?:\/|$)/;

/**
 * Signed-in visitors belong in Advisory, so this site's pages send them to the Advisory dashboard. The exception is
 * someone who chose to come here from an app's footer: those links carry ?via=footer, which sets a browser-session cookie
 * so the rest of the visit stays on this site. Sign-in, sign-up and the password pages are never redirected here.
 */
const BROWSE_COOKIE = "gcode_browse";
const VIA_FOOTER = "via";
const AUTH_PAGES = /^\/(?:sign-in|sign-up|forgot-password|reset-password)(?:\/|$)/;

async function sitePage(request: NextRequest): Promise<NextResponse> {
  const url = request.nextUrl;
  if (url.searchParams.get(VIA_FOOTER) === "footer") {
    const clean = url.clone();
    clean.searchParams.delete(VIA_FOOTER);
    const res = NextResponse.redirect(clean);
    // No maxAge: it ends with the browser session.
    res.cookies.set(BROWSE_COOKIE, "1", { path: "/", httpOnly: true, sameSite: "lax", secure: url.protocol === "https:" });
    return res;
  }
  if (AUTH_PAGES.test(url.pathname) || request.cookies.has(BROWSE_COOKIE)) return NextResponse.next();
  // Only a valid session counts: an expired or foreign cookie must not bounce people off the site.
  if (!(await verifySession(request.cookies.get(SESSION_COOKIE)?.value))) return NextResponse.next();
  return NextResponse.redirect(new URL(AFTER_SIGN_IN, request.url));
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (EVENTS_ONLY.test(pathname)) return NextResponse.redirect(new URL(`/events${pathname}${search}`, request.url), 308);

  const zone = Object.keys(ZONES).find((p) => pathname === p || pathname.startsWith(`${p}/`));
  if (!zone) return sitePage(request);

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
    "/(my-events|my-organized-events|judge|panelist-invites|partner|client|profile|about-us|contact-us|our-team|privacy-policy|refund-policy|terms-and-conditions)/:path*",
    // This site's own pages (signed-in visitors go to Advisory): everything but the API, build output and static files.
    "/((?!api/|_next/|assets/|.*\\.).*)",
  ],
};
