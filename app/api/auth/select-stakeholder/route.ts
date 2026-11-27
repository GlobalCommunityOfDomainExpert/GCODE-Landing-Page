import { fail, isResponse, json, limited, readJson } from "@/lib/server/guard";
import { eventsAuth } from "@/lib/server/events-api";
import { getSession, setSession } from "@/lib/server/session";
import { clearTicket, getTicket } from "@/lib/server/ticket";
import { isSignUpRole } from "@/lib/auth/validators";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (isResponse(body)) return body;

  // Only someone who passed the email-code step (or signed in to a role-less account) holds a verified ticket.
  // The email comes from it; a client-supplied email is never read.
  const ticket = await getTicket();
  if (!ticket || ticket.stage !== "verified") return fail("Verify your email first.", 401);

  if (!isSignUpRole(body.role)) return fail("Choose who you are.");

  const blocked = limited([[`role:acct:${ticket.email.toLowerCase()}`, 10, 10 * 60]]);
  if (blocked) return blocked;

  // The session goes along for a role-less account that is already signed in (Events checks it's the same one).
  const session = await getSession();
  const result = await eventsAuth("/select-role", {
    body: { email: ticket.email, role: body.role },
    session: session?.token,
  });
  if (!result.ok || !result.session) return fail("Could not complete setup. Please try again.", 502);

  if (!(await setSession(result.session))) return fail("Could not start your session. Please sign in.", 502);
  await clearTicket();
  return json({ ok: true });
}
