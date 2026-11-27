/** Server-only configuration. Missing values fail closed: no default backend URL, no default signing secret. */

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing environment variable ${name}`);
  return value;
}

export const isProd = process.env.NODE_ENV === "production";

/** GCODE Events app origin, e.g. https://events.gcode.in (no trailing slash). Its /api/v1/auth owns accounts. */
export function eventsApiUrl(): string {
  return required("EVENTS_API_URL").replace(/\/+$/, "");
}

/** Signs the onboarding ticket cookie. At least 32 characters. */
export function authSecret(): string {
  const secret = required("AUTH_SECRET");
  if (secret.length < 32) throw new Error("AUTH_SECRET must be at least 32 characters");
  return secret;
}

const https = (host: string | undefined) => (host ? `https://${host}` : null);

/**
 * Public origin of this app, for links in emails (never taken from the request).
 * On a Vercel preview the per-deployment URL changes every push, so use the branch URL (stable per branch)
 * unless NEXT_PUBLIC_SITE_URL is set explicitly for that environment.
 */
export function siteOrigin(): string {
  const preview = process.env.VERCEL_ENV === "preview";
  const url =
    (preview ? https(process.env.VERCEL_BRANCH_URL) ?? https(process.env.VERCEL_URL) : null) ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    https(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    "http://localhost:3000";
  return new URL(url).origin;
}

/**
 * Origins allowed to call the auth API: the configured site plus this deployment's own Vercel URLs
 * (deployment, branch alias, production domain). All are set by Vercel itself, never by the request.
 */
export function allowedOrigins(): Set<string> {
  const list = [
    siteOrigin(),
    process.env.NEXT_PUBLIC_SITE_URL,
    https(process.env.VERCEL_URL),
    https(process.env.VERCEL_BRANCH_URL),
    https(process.env.VERCEL_PROJECT_PRODUCTION_URL),
  ];
  return new Set(list.filter((u): u is string => !!u).map((u) => new URL(u).origin));
}
