import { cookies } from "next/headers";
import { isProd } from "./env";

/**
 * The GCODE Events session JWT, kept in our own httpOnly cookie under the same name Events uses. Same name means
 * the Events app proxied under this domain (/events/*) sees the same sign-in.
 */
export const SESSION_COOKIE = "gcode_session";
const MAX_AGE = 60 * 60 * 24 * 7;

export interface Session {
  token: string;
  userId: string;
  roleName: string;
  fullName: string;
  email?: string;
}

type Claims = Omit<Session, "token"> & { exp?: number };

/**
 * Reads the JWT's claims (Events' signSession: sub, role, name, email, exp) for display and routing only.
 * The signature is checked by Events whenever it matters (GET /api/v1/auth/me); the browser never sees the token.
 */
function decode(token: string): Claims | null {
  try {
    const part = token.split(".")[1];
    if (!part) return null;
    const payload = JSON.parse(Buffer.from(part, "base64url").toString("utf8"));
    if (typeof payload.sub !== "string" || !payload.sub) return null;
    return {
      userId: payload.sub,
      roleName: typeof payload.role === "string" ? payload.role : "NONE",
      fullName: typeof payload.name === "string" ? payload.name : "",
      email: typeof payload.email === "string" ? payload.email : undefined,
      exp: typeof payload.exp === "number" ? payload.exp : undefined,
    };
  } catch {
    return null;
  }
}

const now = () => Math.floor(Date.now() / 1000);

export async function setSession(token: string): Promise<boolean> {
  const claims = decode(token);
  if (!claims || (claims.exp !== undefined && claims.exp <= now())) return false;
  const maxAge = Math.min(MAX_AGE, claims.exp !== undefined ? claims.exp - now() : MAX_AGE);
  (await cookies()).set(SESSION_COOKIE, token, { httpOnly: true, secure: isProd, sameSite: "lax", path: "/", maxAge });
  return true;
}

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const claims = decode(token);
  if (!claims || (claims.exp !== undefined && claims.exp <= now())) return null;
  return { token, userId: claims.userId, roleName: claims.roleName, fullName: claims.fullName, email: claims.email };
}

export async function clearSession(): Promise<void> {
  // Expire with the same attributes it was set with, so a Secure cookie is really cleared.
  (await cookies()).set(SESSION_COOKIE, "", { httpOnly: true, secure: isProd, sameSite: "lax", path: "/", maxAge: 0 });
}
