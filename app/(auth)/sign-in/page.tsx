import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/server/auth/session";
import { safeRedirect } from "@/lib/auth/safe-redirect";
import { AFTER_SIGN_IN } from "@/lib/site";
import AuthHeader from "../_components/AuthHeader";
import SignInForm from "../_components/SignInForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ redirect?: string }> }) {
  const redirectTo = safeRedirect((await searchParams).redirect, AFTER_SIGN_IN);
  if (await getSessionUser()) redirect(redirectTo);

  return (
    <>
      <AuthHeader title="Welcome back" subtitle="Sign in with your GCODE account. It's the same one you use on GCODE Events." />
      <SignInForm redirectTo={redirectTo} />
    </>
  );
}
