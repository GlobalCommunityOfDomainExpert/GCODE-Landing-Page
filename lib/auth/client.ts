/**
 * Browser side of the auth API: /api/v1/auth/* on this site, the same routes (server/modules/auth) GCODE Events runs.
 * Responses are `{ data }` or `{ error: { code, message } }` with a real HTTP status.
 */

export interface AuthResult<T = unknown> {
  ok: boolean;
  status: number;
  /** Safe, user-facing text. */
  error?: string;
  data?: T;
}

/** What the API returns about a signed-in user (AuthUser in server/modules/auth/auth.schemas.ts). */
export interface AuthUser {
  userId: string;
  role: string;
  fullName: string;
  email: string;
  expiresAt: string;
}

export async function callAuth<T = unknown>(path: string, body?: unknown): Promise<AuthResult<T>> {
  try {
    const res = await fetch(`/api/v1/auth/${path}`, {
      method: body === undefined ? "GET" : "POST",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      credentials: "same-origin",
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    if (res.status === 204) return { ok: true, status: 204 };
    const json = (await res.json().catch(() => null)) as { data?: T; error?: { message?: string } } | null;
    if (!res.ok || !json || json.error) {
      const retry = res.headers.get("Retry-After");
      const fallback =
        res.status === 429
          ? `Too many attempts. Try again in ${retry ? `${Math.ceil(Number(retry) / 60)} min` : "a few minutes"}.`
          : "Something went wrong. Please try again.";
      return { ok: false, status: res.status, error: json?.error?.message ?? fallback };
    }
    return { ok: true, status: res.status, data: json.data };
  } catch {
    return { ok: false, status: 0, error: "Network problem. Check your connection and try again." };
  }
}
