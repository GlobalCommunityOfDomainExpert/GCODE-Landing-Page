"use client";

import { useRef, type ChangeEvent, type ClipboardEvent, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { OTP_LENGTH } from "@/lib/auth/validators";

/** One box per character; paste fills them all. Reports the joined code on every change. */
export default function OtpInput({ error, disabled, onChange }: {
  error?: boolean;
  disabled?: boolean;
  onChange: (code: string) => void;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const emit = () => onChange(refs.current.map((el) => el?.value ?? "").join(""));
  const clean = (v: string) => v.replace(/[^a-zA-Z0-9]/g, "").toUpperCase();

  function handleChange(e: ChangeEvent<HTMLInputElement>, i: number) {
    const v = clean(e.target.value).slice(-1);
    e.target.value = v;
    if (v && i < OTP_LENGTH - 1) refs.current[i + 1]?.focus();
    emit();
  }

  function handleKey(e: KeyboardEvent<HTMLInputElement>, i: number) {
    if (e.key === "Backspace" && !e.currentTarget.value && i > 0) refs.current[i - 1]?.focus();
  }

  function handlePaste(e: ClipboardEvent<HTMLInputElement>) {
    e.preventDefault();
    const pasted = clean(e.clipboardData.getData("text")).slice(0, OTP_LENGTH);
    if (!pasted) return;
    pasted.split("").forEach((c, i) => {
      const el = refs.current[i];
      if (el) el.value = c;
    });
    refs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
    emit();
  }

  return (
    <div role="group" aria-label="Verification code" className="flex justify-between gap-2">
      {Array.from({ length: OTP_LENGTH }, (_, i) => (
        <input
          key={i}
          ref={(el) => { refs.current[i] = el; }}
          type="text"
          inputMode="text"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={1}
          autoFocus={i === 0}
          disabled={disabled}
          aria-label={`Character ${i + 1}`}
          aria-invalid={error || undefined}
          onChange={(e) => handleChange(e, i)}
          onKeyDown={(e) => handleKey(e, i)}
          onPaste={handlePaste}
          className={cn(
            "aspect-square w-full max-w-14 rounded-[12px] border-[1.5px] bg-white text-center font-display text-[22px] font-bold text-navy",
            "transition-[border-color,box-shadow] focus:outline-none focus:ring-4 disabled:opacity-50",
            error ? "border-red focus:ring-red/10" : "border-line-2 focus:border-navy focus:ring-navy/10",
          )}
        />
      ))}
    </div>
  );
}
