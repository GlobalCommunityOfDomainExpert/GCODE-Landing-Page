import type { Metadata } from "next";
import { isResetToken } from "@/lib/auth/validators";
import AuthHeader from "../_components/AuthHeader";
import ResetPasswordForm from "../_components/ResetPasswordForm";

export const metadata: Metadata = { title: "Reset password" };

export default async function ResetPasswordPage({ searchParams }: { searchParams: Promise<{ token?: string }> }) {
  const { token } = await searchParams;
  return (
    <>
      <AuthHeader title="Set a new password" subtitle="Choose a strong password you haven't used before." />
      <ResetPasswordForm token={isResetToken(token) ? token : null} />
    </>
  );
}
