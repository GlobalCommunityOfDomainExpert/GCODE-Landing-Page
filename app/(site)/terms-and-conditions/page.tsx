import LegalSubPage from "@/components/legal/LegalSubPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Terms & Conditions", "The terms that apply when you use GCODE, register for an event or purchase a ticket.", "/terms-and-conditions");

export default function Page() {
  return <LegalSubPage slug="terms-and-conditions" />;
}
