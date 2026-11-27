"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { postAuth } from "@/lib/auth/client";
import { Field, FormError, LINK, PasswordInput, SubmitButton, TextInput } from "./fields";

/** `redirectTo` is already checked by `safeRedirect` on the server. */
export default function SignInForm({ redirectTo }: { redirectTo: string }) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const withRedirect = (href: string) => (redirectTo === "/account" ? href : `${href}?redirect=${encodeURIComponent(redirectTo)}`);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setSubmitting(true);
    setError(null);
    const res = await postAuth<{ next: "role" | "app" }>("sign-in", {
      email: String(data.get("email") ?? ""),
      password: String(data.get("password") ?? ""),
    });
    if (!res.ok) {
      setError(res.error ?? null);
      setSubmitting(false);
      return;
    }
    // Verified but never picked a role: finish the "Who are you?" step first.
    router.replace(res.data?.next === "role" ? withRedirect("/sign-up") : redirectTo);
    router.refresh();
  }

  return (
    <>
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
