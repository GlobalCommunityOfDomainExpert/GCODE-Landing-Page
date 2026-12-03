import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/server/auth/session";
import { safeRedirect } from "@/lib/auth/safe-redirect";
import { AFTER_SIGN_IN } from "@/lib/site";
import SignUpFlow from "../_components/SignUpFlow";

export const metadata: Metadata = { title: "Create account" };

export default async function SignUpPage({ searchParams }: { searchParams: Promise<{ redirect?: string; role?: string }> }) {
  const params = await searchParams;
  const redirectTo = safeRedirect(params.redirect, AFTER_SIGN_IN);
  const user = await getSessionUser();

  // Signed in with a role: nothing to do here. Signed in without one: finish "Who are you?" for that account.
  if (user && user.role !== "NONE") redirect(redirectTo);
  const roleOnlyEmail = user && params.role === "1" ? (user.email ?? null) : null;

  return <SignUpFlow roleOnlyEmail={roleOnlyEmail} redirectTo={redirectTo} />;
}
