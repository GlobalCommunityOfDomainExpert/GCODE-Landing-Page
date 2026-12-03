"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { callAuth, type AuthUser } from "@/lib/auth/client";
import { AFTER_SIGN_IN, isProxiedPath } from "@/lib/site";
import { FormError } from "./fields";

/**
 * "Continue with Google", using Google Identity Services directly (no npm package). Google gives the browser a signed
 * ID token; /api/v1/auth/google verifies it against Google's public keys (server/auth/google.ts), so only the public
 * Client ID is needed, never the client secret. The page's origin must be listed under "Authorized JavaScript origins"
 * for this Client ID in Google Cloud.
 */
const CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

type GoogleIdApi = {
  initialize(config: { client_id: string; callback: (r: { credential: string }) => void; ux_mode?: "popup"; auto_select?: boolean; context?: string }): void;
  renderButton(el: HTMLElement, options: Record<string, unknown>): void;
};
declare global {
  interface Window {
    google?: { accounts: { id: GoogleIdApi } };
  }
}

/** Matches GoogleSignInResult in server/modules/auth/auth.schemas.ts. */
type GoogleSignInResult = { user: AuthUser; needsRole: boolean };

export default function GoogleButton({ redirectTo, text = "continue_with" }: { redirectTo: string; text?: "continue_with" | "signup_with" }) {
  const router = useRouter();
  const slot = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id = window.google?.accounts.id;
    if (!ready || !id || !CLIENT_ID || !slot.current) return;

    async function onCredential({ credential }: { credential: string }) {
      setBusy(true);
      setError(null);
      const res = await callAuth<GoogleSignInResult>("google", { idToken: credential });
      if (!res.ok || !res.data) {
        setError(res.error ?? "Google sign-in didn't work. Please try again.");
        setBusy(false);
        return;
      }
      // A first Google sign-in has no role yet: pick one on sign-up. A full load, so the sign-up page starts at that step.
      if (res.data.needsRole) {
        window.location.assign(`/sign-up?role=1${redirectTo === AFTER_SIGN_IN ? "" : `&redirect=${encodeURIComponent(redirectTo)}`}`);
        return;
      }
      if (isProxiedPath(redirectTo)) {
        window.location.assign(redirectTo);
        return;
      }
      router.replace(redirectTo);
      router.refresh();
    }

    id.initialize({ client_id: CLIENT_ID, callback: onCredential, ux_mode: "popup", auto_select: false, context: "signin" });
    id.renderButton(slot.current, {
      type: "standard",
      theme: "outline",
      size: "large",
      shape: "pill",
      text,
      logo_alignment: "center",
      // Google wants a pixel width, at most 400.
      width: Math.min(400, Math.max(200, Math.round(slot.current.offsetWidth))),
    });
  }, [ready, redirectTo, router, text]);

  // No Client ID configured (e.g. local development): no Google button rather than a broken one.
  if (!CLIENT_ID) return null;

  return (
    <div className="grid gap-4">
      {/* onReady also fires when the script is already loaded from an earlier page. */}
      <Script src="https://accounts.google.com/gsi/client" strategy="afterInteractive" onReady={() => setReady(true)} />
      <div ref={slot} aria-busy={busy} className={`flex min-h-[44px] justify-center ${busy ? "pointer-events-none opacity-60" : ""}`} />
      {error && <FormError center>{error}</FormError>}
      <div className="flex items-center gap-3 text-[13px] text-ink-2" aria-hidden="true">
        <span className="h-px flex-1 bg-line" />
        or
        <span className="h-px flex-1 bg-line" />
      </div>
    </div>
  );
}
