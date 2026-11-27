"use client";

import { useState, type InputHTMLAttributes, type ReactNode } from "react";
import { buttonClass } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { PASSWORD_RULES } from "@/lib/auth/password-rules";

/** Shared look for the auth forms. Kept local: the marketing site has no other forms. */

export const INPUT =
  // Matches the Events app input (atoms/input.tsx, size md): 40px tall, 1px border, 8px radius, faint inner shadow
  "block h-10 w-full rounded-[8px] border border-line-2 bg-white px-3.5 text-[14.5px] text-ink shadow-[inset_0_1px_2px_rgba(16,24,40,.04)] placeholder:text-ink-2/60 " +
  "transition-[border-color,box-shadow] duration-200 hover:border-[#1a2f3f55] focus:border-navy focus:outline-none focus:ring-4 focus:ring-navy/10 " +
  "aria-[invalid=true]:border-red aria-[invalid=true]:focus:ring-red/10";

export const LINK = "font-semibold text-navy underline-offset-2 hover:text-red hover:underline";

export function Field({ label, htmlFor, hint, required, children }: {
  label: string;
  htmlFor: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-1">
      <label htmlFor={htmlFor} className="text-[13.5px] font-medium text-ink">
        {label}
        {required && <span className="ml-0.5 text-red" aria-hidden>*</span>}
      </label>
      {children}
      {hint && <p className="text-[13px] text-ink-2">{hint}</p>}
    </div>
  );
}

export function TextInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(INPUT, className)} />;
}

export function PasswordInput({ className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const [shown, setShown] = useState(false);
  return (
    <div className="relative">
      <input {...props} type={shown ? "text" : "password"} className={cn(INPUT, "pr-11", className)} />
      <button
        type="button"
        onClick={() => setShown((v) => !v)}
        aria-label={shown ? "Hide password" : "Show password"}
        aria-pressed={shown}
        className="absolute inset-y-0 right-0.5 grid w-9 cursor-pointer place-items-center rounded-lg text-ink-2 hover:text-navy"
      >
        <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
          {!shown && <path d="M3 3l18 18" />}
        </svg>
      </button>
    </div>
  );
}

/** Live checklist of the password rules the server also enforces. */
export function PasswordRules({ password }: { password: string }) {
  const met = PASSWORD_RULES.filter((r) => r.test(password)).length;
  // Only the strength bar until they start typing, to keep the form short
  return (
    <div className="-mt-1.5">
      <div className="grid grid-cols-5 gap-1" aria-hidden>
        {PASSWORD_RULES.map((r, i) => (
          <span
            key={r.label}
            className={cn("h-1 rounded-full bg-line-2 transition-colors", i < met && (met === PASSWORD_RULES.length ? "bg-green" : met >= 3 ? "bg-[#e0a43a]" : "bg-red"))}
          />
        ))}
      </div>
      {password && <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0.5 text-[12.5px] upto-480:grid-cols-1">
        {PASSWORD_RULES.map((r) => {
          const ok = r.test(password);
          return (
            <li key={r.label} className={cn("flex items-center gap-1.5", ok ? "text-green" : "text-ink-2")}>
              <span aria-hidden className={cn("grid size-3.5 place-items-center rounded-full text-[9px] text-white", ok ? "bg-green" : "bg-line-2")}>✓</span>
              {r.label}
              <span className="sr-only">{ok ? "(met)" : "(not met)"}</span>
            </li>
          );
        })}
      </ul>}
    </div>
  );
}

export function Checkbox({ id, checked, onChange, children }: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  children: ReactNode;
}) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start gap-2.5 text-[13.5px] text-ink-2">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 size-[18px] flex-none cursor-pointer accent-navy"
      />
      <span>{children}</span>
    </label>
  );
}

export function SubmitButton({ loading, disabled, children, onClick, type = "submit" }: {
  loading?: boolean;
  disabled?: boolean;
  children: ReactNode;
  onClick?: () => void;
  type?: "submit" | "button";
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={buttonClass("navy", "md", "h-10 w-full rounded-[8px] py-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0")}
    >
      {loading && <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
      {children}
    </button>
  );
}

export function FormError({ children, center }: { children: ReactNode; center?: boolean }) {
  return (
    <p role="alert" className={cn("rounded-[10px] bg-red-soft px-3.5 py-2 text-[13.5px] text-red", center && "text-center")}>
      {children}
    </p>
  );
}
