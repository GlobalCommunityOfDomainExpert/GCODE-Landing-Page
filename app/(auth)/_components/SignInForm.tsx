"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { callAuth, type AuthUser } from "@/lib/auth/client";
import { hashPassword } from "@/lib/auth/hash-password";
import { AFTER_SIGN_IN, isProxiedPath } from "@/lib/site";
import { Field, FormError, LINK, PasswordInput, SubmitButton, TextInput } from "./fields";
import GoogleButton from "./GoogleButton";

/** `redirectTo` is already checked by `safeRedirect` on the server. */
export default function SignInForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const withRedirect = (href: string) => (redirectTo === AFTER_SIGN_IN ? href : `${href}?redirect=${encodeURIComponent(redirectTo)}`);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSubmitting(true);
    setError(null);
    const email = String(data.get("email") ?? "").trim();
    const res = await callAuth<AuthUser>("sign-in", {
      email,
      // The API takes the SHA-256 hex, same as the Events app (what GCODE_USERS.PASSWORD_HASH holds).
      password: await hashPassword(String(data.get("password") ?? "")),
    });
    if (!res.ok) {
      setError(res.error ?? null);
      setSubmitting(false);
      return;
    }
    // An account with no role yet (e.g. a first Google sign-in on Events) picks one first.
    const next = res.data?.role === "NONE" ? `/sign-up?role=1&email=${encodeURIComponent(email)}&redirect=${encodeURIComponent(redirectTo)}` : redirectTo;
    if (isProxiedPath(next)) {
      window.location.assign(next);
      return;
    }
    router.replace(next);
    router.refresh();
  }

  return (
    <>
      <div className="mb-4">
        <GoogleButton redirectTo={redirectTo} />
      </div>
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <Field label="Email" htmlFor="si-email">
          <TextInput id="si-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" maxLength={254} required />
        </Field>
        <div className="grid gap-2">
          <Field label="Password" htmlFor="si-pw">
            <PasswordInput id="si-pw" name="password" placeholder="Your password" autoComplete="current-password" maxLength={128} required />
          </Field>
          <Link href="/forgot-password" className={`${LINK} justify-self-end text-[14px]`}>Forgot password?</Link>
        </div>

        {error && <FormError>{error}</FormError>}

        <SubmitButton loading={submitting}>Sign in</SubmitButton>
      </form>

      <p className="mt-6 text-center text-[14.5px] text-ink-2">
        New to GCODE? <Link href={withRedirect("/sign-up")} className={LINK}>Create an account</Link>
      </p>
    </>
  );
}
