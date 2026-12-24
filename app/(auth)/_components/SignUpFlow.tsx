"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/cn";
import { AFTER_SIGN_IN, icon, isProxiedPath, type IconName } from "@/lib/site";
import { callAuth } from "@/lib/auth/client";
import { hashPassword } from "@/lib/auth/hash-password";
import { isPasswordValid } from "@/lib/auth/password-rules";
import { isEmail, maskEmail, normalizeEmail, normalizeFullName, normalizePhone, type SignUpRole } from "@/lib/auth/validators";
import AuthHeader from "./AuthHeader";
import OtpInput from "./OtpInput";
import GoogleButton from "./GoogleButton";
import { Checkbox, Field, FormError, LINK, PasswordInput, PasswordRules, SubmitButton, TextInput } from "./fields";

type Step = 0 | 1 | 2;

const STEPS = ["Your details", "Verify email", "Who you are"] as const;

const ROLES: { role: SignUpRole; title: string; subtitle: string; icon: IconName }[] = [
  { role: "FRESHER", title: "Student / Fresher", subtitle: "Students and freshers starting out", icon: "home-interns" },
  { role: "BUSINESS", title: "Business", subtitle: "Corporates, MSMEs, startups and entrepreneurs", icon: "home-startups" },
  { role: "INSTITUTION", title: "Institution", subtitle: "Universities, colleges, government bodies, incubation centres and NGOs", icon: "home-institutions" },
  { role: "EXPERT", title: "Domain Expert", subtitle: "Consultants, corporate professionals, advisors, mentors and tech experts", icon: "home-domain-experts" },
  { role: "INVESTOR", title: "Investor", subtitle: "Angel investors and investment firms", icon: "home-partners" },
];

function Progress({ step }: { step: Step }) {
  return (
    <ol aria-label="Sign-up progress" className="mb-6 grid grid-cols-3 gap-2">
      {STEPS.map((label, i) => (
        <li key={label} aria-current={i === step ? "step" : undefined}>
          <span className={cn("block h-1 rounded-full transition-colors duration-300", i <= step ? "bg-navy" : "bg-line")} />
          <span className={cn("mt-1.5 flex items-center gap-1 text-[12.5px] font-medium", i === step ? "text-navy" : "text-ink-2")}>
            {i < step && <span aria-hidden className="text-green">✓</span>}
            {label}
          </span>
        </li>
      ))}
    </ol>
  );
}

export interface SignUpFlowProps {
  /** Set when a signed-in account has no role yet: skip straight to "Who are you?". */
  roleOnlyEmail: string | null;
  /** Already checked by `safeRedirect` on the server. */
  redirectTo: string;
}

/** Details → email code → role, against the same /api/v1/auth routes as GCODE Events. */
export default function SignUpFlow({ roleOnlyEmail, redirectTo }: SignUpFlowProps) {
  const [step, setStep] = useState<Step>(roleOnlyEmail ? 2 : 0);
  // The API identifies the sign-up by email at every step, so the flow carries it.
  const [email, setEmail] = useState(roleOnlyEmail ?? "");
  const signInHref = redirectTo === AFTER_SIGN_IN ? "/sign-in" : `/sign-in?redirect=${encodeURIComponent(redirectTo)}`;

  return (
    <>
      <Progress step={step} />
      {step === 0 && (
        <>
          <AuthHeader title="Create your account" subtitle="One GCODE account for Advisory, Events and more." />
          <div className="mb-4">
            <GoogleButton redirectTo={redirectTo} text="signup_with" />
          </div>
          <DetailsStep onDone={(e) => { setEmail(e); setStep(1); }} />
          <p className="mt-6 text-center text-[14.5px] text-ink-2">
            Already have an account? <Link href={signInHref} className={LINK}>Sign in</Link>
          </p>
        </>
      )}
      {step === 1 && (
        <>
          <AuthHeader title="Check your email" subtitle={<>We sent a 6-character code to <span className="font-semibold text-navy">{maskEmail(email)}</span>.</>} />
          <VerifyStep email={email} onVerified={() => setStep(2)} onRestart={() => setStep(0)} />
        </>
      )}
      {step === 2 && (
        <>
          <AuthHeader title="Who are you?" subtitle="Pick the one that fits best. It shapes what GCODE shows you." />
          <RoleStep email={email} redirectTo={redirectTo} />
        </>
      )}
    </>
  );
}

function DetailsStep({ onDone }: { onDone: (email: string) => void }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const valid =
    terms &&
    normalizeFullName(fullName) !== null &&
    isEmail(normalizeEmail(email)) &&
    normalizePhone(phone) !== null &&
    isPasswordValid(password);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valid) return;
    setSubmitting(true);
    setError(null);
    const res = await callAuth("sign-up", {
      email: normalizeEmail(email),
      fullName: normalizeFullName(fullName),
      phone: normalizePhone(phone),
      password: await hashPassword(password),
    });
    setSubmitting(false);
    if (!res.ok) return setError(res.error ?? null);
    setPassword("");
    onDone(normalizeEmail(email));
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <Field label="Full name" htmlFor="su-name" required>
        <TextInput id="su-name" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Your full name" autoComplete="name" maxLength={100} required />
      </Field>
      <div className="grid grid-cols-2 gap-4 upto-480:grid-cols-1">
        <Field label="Email" htmlFor="su-email" required>
          <TextInput id="su-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" maxLength={254} required />
        </Field>
        <Field label="Mobile" htmlFor="su-phone" required>
          <TextInput id="su-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="98765 43210" autoComplete="tel-national" maxLength={16} required />
        </Field>
      </div>
      <Field label="Password" htmlFor="su-pw" required>
        <PasswordInput id="su-pw" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a strong password" autoComplete="new-password" maxLength={128} required />
      </Field>
      <PasswordRules password={password} />

      <Checkbox id="su-terms" checked={terms} onChange={setTerms}>
        I agree to the{" "}
        <a className={LINK} href="https://www.gcode.in/ords/r/gcode2/gcode/terms-of-services" target="_blank" rel="noreferrer">Terms of Service</a> and{" "}
        <a className={LINK} href="https://www.gcode.in/ords/r/gcode2/gcode/privacy-policy" target="_blank" rel="noreferrer">Privacy Policy</a>
      </Checkbox>

      {error && <FormError>{error}</FormError>}

      <SubmitButton loading={submitting} disabled={!valid}>Continue</SubmitButton>
    </form>
  );
}

function VerifyStep({ email, onVerified, onRestart }: { email: string; onVerified: () => void; onRestart: () => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [checking, setChecking] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecking(true);
    setError(null);
    const res = await callAuth("verify-otp", { email, code, purpose: "REGISTRATION" });
    setChecking(false);
    if (!res.ok) return setError(res.error ?? null);
    onVerified();
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <OtpInput error={!!error} disabled={checking} onChange={setCode} />
      {error && <FormError center>{error}</FormError>}
      <SubmitButton loading={checking} disabled={code.length !== 6}>Verify email</SubmitButton>
      <p className="text-center text-[14px] text-ink-2">
        Wrong email? <button type="button" onClick={onRestart} className={cn(LINK, "cursor-pointer")}>Start over</button>
      </p>
    </form>
  );
}

function RoleStep({ email, redirectTo }: { email: string; redirectTo: string }) {
  const router = useRouter();
  const [role, setRole] = useState<SignUpRole | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleComplete() {
    if (!role) return;
    setSubmitting(true);
    setError(null);
    // Signs the user in (sets the session cookie).
    const res = await callAuth("select-role", { email, role });
    if (!res.ok) {
      setSubmitting(false);
      if (res.status === 403) return setError("Your email isn't verified yet, or your session expired. Start sign-up again.");
      return setError(res.error ?? null);
    }
    if (isProxiedPath(redirectTo)) return window.location.assign(redirectTo);
    router.replace(redirectTo);
    router.refresh();
  }

  return (
    <div className="grid gap-4">
      <div role="radiogroup" aria-label="Who are you" className="grid grid-cols-2 gap-3 upto-420:grid-cols-1">
        {ROLES.map((r) => {
          const selected = role === r.role;
          return (
            <button
              key={r.role}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => setRole(r.role)}
              className={cn(
                "relative flex cursor-pointer flex-col items-start gap-2 rounded-[14px] last:col-span-2 upto-420:last:col-span-1 border-[1.5px] bg-white p-3.5 text-left transition-[border-color,box-shadow,background-color] duration-200",
                selected ? "border-navy bg-[#1b304108] shadow-[0_0_0_4px_rgba(27,48,65,.08)]" : "border-line-2 hover:border-[#1a2f3f55]",
              )}
            >
              <img src={icon(r.icon)} alt="" width={40} height={40} className="size-9" />
              <span className="font-semibold text-navy">{r.title}</span>
              <span className="text-[13px] leading-snug text-ink-2">{r.subtitle}</span>
              <span aria-hidden className={cn("absolute right-3 top-3 grid size-5 place-items-center rounded-full border-[1.5px] text-[11px] text-white", selected ? "border-navy bg-navy" : "border-line-2")}>
                {selected && "✓"}
              </span>
            </button>
          );
        })}
      </div>
      {error && <FormError>{error}</FormError>}
      <SubmitButton type="button" loading={submitting} disabled={!role} onClick={handleComplete}>Finish setup</SubmitButton>
    </div>
  );
}
