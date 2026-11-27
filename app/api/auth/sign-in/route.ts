import { clientIp, fail, isResponse, json, limited, readJson, str } from "@/lib/server/guard";
import { eventsAuth, type EventsUser } from "@/lib/server/events-api";
import { passwordForBackend } from "@/lib/server/password";
import { reset } from "@/lib/server/rate-limit";
import { setSession } from "@/lib/server/session";
import { setTicket } from "@/lib/server/ticket";
import { isEmail, normalizeEmail } from "@/lib/auth/validators";

const BAD_CREDENTIALS = "Incorrect email or password.";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (isResponse(body)) return body;

  const email = normalizeEmail(str(body.email));
  const password = str(body.password);
  // Same answer for malformed input, unknown email and wrong password, so the form can't be used to find accounts.
  if (!isEmail(email) || !password || password.length > 128) return fail(BAD_CREDENTIALS, 401);

  const ip = clientIp(request);
  const accountKey = `signin:acct:${email.toLowerCase()}`;
  const blocked = limited([
    [`signin:ip:${ip}`, 20, 10 * 60],
    [accountKey, 8, 10 * 60],
  ]);
  if (blocked) return blocked;

  const result = await eventsAuth<EventsUser>("/sign-in", { body: { email, password: passwordForBackend(password) }, ip });
  if (!result.ok) {
    if (result.status === 429) return fail("Too many attempts. Please wait a few minutes and try again.", 429);
    return result.status === 502 ? fail("Could not sign in right now. Please try again.", 502) : fail(BAD_CREDENTIALS, 401);
  }
  reset(accountKey);

  if (!result.session || !(await setSession(result.session))) return fail("Could not start your session. Please try again.", 502);

  // An account with no role yet (e.g. created by a first Google sign-in on Events) picks one first.
  if (result.data.role === "NONE") {
    await setTicket({ email, stage: "verified" });
    return json({ ok: true, next: "role" });
  }
  return json({ ok: true, next: "app" });
}
