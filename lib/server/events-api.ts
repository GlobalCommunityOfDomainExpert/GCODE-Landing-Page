import { eventsApiUrl } from "./env";
import { SESSION_COOKIE } from "./session";

/**
 * Server-side client for the GCODE Events auth API (/api/v1/auth/*), the one place GCODE accounts live.
 * The browser never calls it directly: our /api/auth routes do, and pass the session cookie through.
 */
export type EventsResult<T> =
  | { ok: true; status: number; data: T; session: string | null }
  | { ok: false; status: number; code?: string; message: string };

interface Options {
  method?: "GET" | "POST";
  body?: unknown;
  /** The visitor's session JWT, sent as Events' own cookie (select-role for a Google account, /me). */
  session?: string;
  /** Visitor IP, so Events' per-IP limits count people rather than this server. */
  ip?: string;
}

export async function eventsAuth<T>(path: string, { method, body, session, ip }: Options = {}): Promise<EventsResult<T>> {
  let res: Response;
  try {
    res = await fetch(`${eventsApiUrl()}/api/v1/auth${path}`, {
      method: method ?? (body === undefined ? "GET" : "POST"),
      headers: {
        Accept: "application/json",
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...(session ? { Cookie: `${SESSION_COOKIE}=${session}` } : {}),
        ...(ip && ip !== "unknown" ? { "X-Forwarded-For": ip } : {}),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(10_000),
    });
  } catch (e) {
    // Shows in the server / Vercel function logs: wrong EVENTS_API_URL, DNS, timeout, TLS…
    console.error(`[events-api] ${path} unreachable:`, e instanceof Error ? `${e.name}: ${e.message}` : e);
    return { ok: false, status: 502, message: "backend unreachable" };
  }

  // A redirect here means a login wall in front of the API (e.g. Vercel Deployment Protection), not an answer.
  if (res.status >= 300 && res.status < 400) {
    console.error(`[events-api] ${path} redirected to ${res.headers.get("location")}: is the Events deployment protected?`);
    return { ok: false, status: 502, message: "backend redirected" };
  }

  const json = (await res.json().catch(() => null)) as { data?: T; error?: { code?: string; message?: string } } | null;

  if (!res.ok || !json || json.error) {
    const message = json?.error?.message ?? `HTTP ${res.status}`;
    if (res.status >= 500 || !json) console.error(`[events-api] ${path} HTTP ${res.status}: ${message}`);
    return { ok: false, status: res.status >= 500 || !json ? 502 : res.status, code: json?.error?.code, message };
  }

  return { ok: true, status: res.status, data: json.data as T, session: readSessionCookie(res) };
}

/** The session JWT Events set on its response, if any. */
function readSessionCookie(res: Response): string | null {
  for (const line of res.headers.getSetCookie()) {
    const [pair] = line.split(";");
    const eq = pair.indexOf("=");
    if (pair.slice(0, eq).trim() === SESSION_COOKIE) return pair.slice(eq + 1).trim() || null;
  }
  return null;
}

/** What Events returns about a signed-in user (AuthUser in its auth.schemas.ts). */
export interface EventsUser {
  userId: string;
  role: string;
  fullName: string;
  email: string;
  expiresAt: string;
}
