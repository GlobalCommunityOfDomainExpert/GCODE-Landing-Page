import { json } from "@/lib/server/guard";
import { eventsAuth, type EventsUser } from "@/lib/server/events-api";
import { clearSession, getSession } from "@/lib/server/session";

/** Who is signed in, for the UI. Events verifies the token; the token itself is never returned. */
export async function GET() {
  const session = await getSession();
  if (!session) return json({ authenticated: false });

  const me = await eventsAuth<EventsUser | null>("/me", { session: session.token });
  if (me.ok && !me.data) {
    // Events rejected the token (expired, or signed with an old secret): drop it.
    await clearSession();
    return json({ authenticated: false });
  }
  // If Events is unreachable, fall back to the cookie's own claims rather than signing people out.
  const user = me.ok && me.data ? me.data : { userId: session.userId, role: session.roleName, fullName: session.fullName };
  return json({ authenticated: true, user: { userId: user.userId, role: user.role, fullName: user.fullName } });
}
