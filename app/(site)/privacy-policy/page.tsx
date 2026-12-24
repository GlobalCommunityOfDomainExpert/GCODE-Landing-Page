import LegalSubPage from "@/components/legal/LegalSubPage";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("Privacy Policy", "How GCODE collects, uses and protects your information.", "/privacy-policy");

export default function Page() {
  return <LegalSubPage slug="privacy-policy" />;
}
