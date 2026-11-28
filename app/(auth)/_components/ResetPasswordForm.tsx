"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { callAuth } from "@/lib/auth/client";
import { hashPassword } from "@/lib/auth/hash-password";
import { isPasswordValid } from "@/lib/auth/password-rules";
import { Field, FormError, LINK, PasswordInput, PasswordRules, SubmitButton } from "./fields";

/** `token` comes from the emailed link; the server page only passes it when it has a plausible shape. */
export default function ResetPasswordForm({ token }: { token: string | null }) {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  // A secret in the address bar ends up in history and Referer headers: keep it in memory and drop it from the URL.
  useEffect(() => {
    if (token) window.history.replaceState(null, "", window.location.pathname);
  }, [token]);

  if (done) {
    return (
      <div className="grid gap-4">
        <p role="status" className="rounded-[10px] bg-[#29a3561a] px-3.5 py-3 text-[15px] text-[#1f8a47]">Password updated. Sign in with your new password.</p>
        <Link href="/sign-in" className={LINK}>Go to sign in →</Link>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="grid gap-4">
        <FormError>This reset link is invalid or has expired.</FormError>
        <Link href="/forgot-password" className={LINK}>Request a new link →</Link>
      </div>
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!isPasswordValid(password)) return setError("Password does not meet the requirements below.");
    if (password !== confirm) return setError("Passwords do not match.");
    setSubmitting(true);
    setError(null);
    const res = await callAuth("reset-password", { token, password: await hashPassword(password) });
    setSubmitting(false);
    if (!res.ok) return setError(res.error ?? null);
    setPassword("");
    setConfirm("");
    setDone(true);
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <Field label="New password" htmlFor="rp-pw" required>
        <PasswordInput id="rp-pw" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a strong password" autoComplete="new-password" maxLength={128} required />
      </Field>
      <PasswordRules password={password} />
      <Field label="Confirm new password" htmlFor="rp-confirm" required>
        <PasswordInput id="rp-confirm" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat the password" autoComplete="new-password" maxLength={128} required />
      </Field>
      {error && <FormError>{error}</FormError>}
      <SubmitButton loading={submitting} disabled={!password || !confirm}>Save new password</SubmitButton>
    </form>
  );
}
