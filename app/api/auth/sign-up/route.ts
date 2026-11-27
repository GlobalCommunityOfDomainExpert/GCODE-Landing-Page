import { clientIp, fail, isResponse, json, limited, readJson, str } from "@/lib/server/guard";
import { authSecret } from "@/lib/server/env";
import { eventsAuth } from "@/lib/server/events-api";
import { passwordForBackend } from "@/lib/server/password";
import { setTicket } from "@/lib/server/ticket";
import { isPasswordValid } from "@/lib/auth/password-rules";
import { isEmail, normalizeEmail, normalizeFullName, normalizePhone } from "@/lib/auth/validators";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (isResponse(body)) return body;

  const email = normalizeEmail(str(body.email));
  const fullName = normalizeFullName(str(body.fullName));
  const phone = normalizePhone(str(body.phone));
  const password = str(body.password);

  if (!fullName) return fail("Enter your full name.");
  if (!isEmail(email)) return fail("Enter a valid email address.");
  if (!phone) return fail("Enter a 10-digit mobile number.");
  if (!isPasswordValid(password) || password.toLowerCase() === email.toLowerCase()) return fail("Password does not meet the requirements.");

  // Fail before touching Events if the server isn't configured: otherwise the code is emailed, saving the signed
  // cookie then throws, and the person can't finish signing up.
  try {
    authSecret();
  } catch {
    return fail("Sign-up isn't available right now.", 503);
  }

  const ip = clientIp(request);
  const blocked = limited([
    [`signup:ip:${ip}`, 10, 60 * 60],
    [`signup:email:${email.toLowerCase()}`, 5, 60 * 60],
  ]);
  if (blocked) return blocked;

  // Events parks the details and emails a code; the account is created when a role is chosen.
  const result = await eventsAuth("/sign-up", {
    body: { email, fullName, phone, password: passwordForBackend(password) },
    ip,
  });

  if (!result.ok) {
    // Naming the clash tells a visitor the email is registered. The form needs it to be usable; the limit above
    // caps how fast it can be used to probe addresses.
    if (result.status === 409) return fail("An account with this email already exists. Try signing in instead.", 409);
    if (result.status === 429) return fail("Too many attempts. Please wait a few minutes and try again.", 429);
    return fail("Could not create your account. Please try again.", result.status === 502 ? 502 : 400);
  }

  await setTicket({ email, stage: "created" });
  return json({ ok: true });
}
