"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { callAuth } from "@/lib/auth/client";
import AuthHeader from "./AuthHeader";
import { Field, FormError, LINK, SubmitButton, TextInput } from "./fields";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);
    const res = await callAuth("forgot-password", { email: email.trim() });
    setSubmitting(false);
    if (!res.ok) return setError(res.error ?? null);
    setSent(true);
  }

  const back = <p className="mt-6 text-[14px]"><Link href="/sign-in" className={LINK}>← Back to sign in</Link></p>;

  if (sent) {
    return (
      <>
        <span aria-hidden className="mb-6 grid size-12 place-items-center rounded-full bg-[#29a3561a] text-[22px] text-green">✉</span>
        <AuthHeader
          title="Check your inbox"
          subtitle={<>If <span className="font-semibold text-navy">{email}</span> has a GCODE account, we&apos;ve sent it a link to reset your password.</>}
        />
        <button type="button" onClick={() => setSent(false)} className={`${LINK} cursor-pointer text-[15px]`}>Use a different email</button>
        {back}
      </>
    );
  }

  return (
    <>
      <AuthHeader title="Forgot your password?" subtitle="Enter the email you signed up with and we'll send you a reset link." />
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <Field label="Email" htmlFor="fp-email">
          <TextInput id="fp-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" maxLength={254} required />
        </Field>
        {error && <FormError>{error}</FormError>}
        <SubmitButton loading={submitting} disabled={!email}>Send reset link</SubmitButton>
      </form>
      {back}
    </>
  );
}
