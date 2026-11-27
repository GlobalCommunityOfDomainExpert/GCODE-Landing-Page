import { clientIp, fail, isResponse, json, limited, readJson, str } from "@/lib/server/guard";
import { eventsAuth } from "@/lib/server/events-api";
import { isEmail, normalizeEmail } from "@/lib/auth/validators";

export async function POST(request: Request) {
  const body = await readJson(request);
  if (isResponse(body)) return body;

  const email = normalizeEmail(str(body.email));
  if (!isEmail(email)) return fail("Enter a valid email address.");

  const ip = clientIp(request);
  const blocked = limited([
    [`forgot:ip:${ip}`, 10, 60 * 60],
    [`forgot:email:${email.toLowerCase()}`, 3, 60 * 60],
  ]);
  if (blocked) return blocked;

  // Events builds the reset link from its own configured origin (APP_URL), never from anything we send.
  await eventsAuth("/forgot-password", { body: { email }, ip });

  // Same answer whether or not the address has an account, and whether or not the send worked.
  return json({ ok: true });
}
