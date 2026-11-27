"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { buttonClass } from "@/components/ui/Button";
import { postAuth } from "@/lib/auth/client";

export default function SignOutButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function signOut() {
    setBusy(true);
    await postAuth("sign-out", {});
    router.replace("/");
    router.refresh();
  }

  return (
    <button type="button" onClick={signOut} disabled={busy} className={buttonClass("line", "md", "disabled:opacity-50")}>
      {busy ? "Signing out…" : "Sign out"}
    </button>
  );
}
