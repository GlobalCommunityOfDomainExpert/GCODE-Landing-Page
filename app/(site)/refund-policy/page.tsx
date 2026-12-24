import LegalSubPage from "@/components/legal/LegalSubPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Refund & Cancellation Policy", "Refund and cancellation terms for registrations and payments made through GCODE.", "/refund-policy");

export default function Page() {
  return <LegalSubPage slug="refund-policy" />;
}
