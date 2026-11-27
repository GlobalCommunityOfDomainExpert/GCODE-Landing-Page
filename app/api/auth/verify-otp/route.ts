import { clientIp, fail, isResponse, json, limited, readJson, str } from "@/lib/server/guard";
import { eventsAuth } from "@/lib/server/events-api";
import { reset } from "@/lib/server/rate-limit";
import { getTicket, setTicket } from "@/lib/server/ticket";
import { normalizeOtp } from "@/lib/auth/validators";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (isResponse(body)) return body;

  // Who is verifying comes from the signed ticket, never from the request.
  const ticket = await getTicket();
  if (!ticket) return fail("Your sign-up session expired. Please start again.", 401);
  if (ticket.stage === "verified") return json({ ok: true });

  const code = normalizeOtp(str(body.code));
  if (!code) return fail("Enter the 6-character code.");

  const ip = clientIp(request);
  const accountKey = `otp:acct:${ticket.email.toLowerCase()}`;
  const blocked = limited([
    [accountKey, 5, 10 * 60],
    [`otp:ip:${ip}`, 30, 10 * 60],
  ]);
  if (blocked) return blocked;

  const result = await eventsAuth("/verify-otp", { body: { email: ticket.email, code, purpose: "REGISTRATION" }, ip });
  if (!result.ok) {
    if (result.status === 502) return fail("Could not verify the code. Please try again.", 502);
    if (result.status === 429) return fail("Too many attempts. Please wait a few minutes and try again.", 429);
    return fail("That code is not correct or has expired.", 400);
  }

  reset(accountKey);
  await setTicket({ ...ticket, stage: "verified" });
  return json({ ok: true });
}
