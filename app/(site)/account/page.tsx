import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Footer from "@/components/layout/Footer";
import { buttonClass } from "@/components/ui/Button";
import { LaunchPill } from "@/components/ui";
import { getSessionUser } from "@/server/auth/session";
import { ADVISORY, EVENTS_APP } from "@/lib/site";
import SignOutButton from "./SignOutButton";

export const metadata: Metadata = { title: "Your account", robots: { index: false } };

const ROLE_LABEL: Record<string, string> = {
  EXPERT: "Domain Expert",
  FRESHER: "Intern / Fresher",
  STARTUP: "Startup / MSME",
  INSTITUTION: "Institution",
};

const APPS = [
  {
    name: "GCODE Advisory",
    domain: "advisory.gcode.in",
    text: "Book 1:1 video sessions with domain experts, or offer your own.",
    href: ADVISORY,
    cta: "Open Advisory",
    dark: false,
  },
  {
    name: "GCODE Events",
    domain: "events.gcode.in",
    text: "Hackathons, ideathons, AMAs and webinars. Reserve a seat and get your ticket.",
    href: EVENTS_APP,
    cta: "Browse events",
    dark: true,
  },
];

/** Where people land after signing in on gcode.in: who they are, and the live GCODE apps. */
export default async function AccountPage() {
  const session = await getSessionUser();
  if (!session) redirect("/sign-in?redirect=/account");
  const first = session.fullName.split(" ")[0] || "there";

  return (
    <>
      <main id="main" className="wrap py-20 upto-720:py-14">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-[14px] font-semibold text-red">Your GCODE account</p>
            <h1 className="text-[clamp(2.2rem,4vw,3.2rem)]">Welcome, {first}.</h1>
            <p className="mt-3 max-w-[560px] text-[16px] text-ink-2">
              {session.email && <>Signed in as <span className="font-semibold text-navy">{session.email}</span>
                {ROLE_LABEL[session.role] && <> · {ROLE_LABEL[session.role]}</>}. </>}
              Use the same email and password on every GCODE app.
            </p>
          </div>
          <SignOutButton />
        </div>

        <div className="grid grid-cols-2 gap-5 upto-900:grid-cols-1">
          {APPS.map((a) => (
            <article
              key={a.name}
              className={a.dark
                ? "flex flex-col gap-4 rounded-[20px] bg-navy p-8 text-white"
                : "flex flex-col gap-4 rounded-[20px] border border-line bg-white p-8"}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className={a.dark ? "text-[24px] text-white" : "text-[24px]"}>{a.name}</h2>
                <LaunchPill live className={a.dark ? "border-[#6ee09a40] bg-[#6ee09a1a] text-[#7ee8a6]" : undefined}>Live · {a.domain}</LaunchPill>
              </div>
              <p className={a.dark ? "text-white/75" : "text-ink-2"}>{a.text}</p>
              <a href={a.href} className={buttonClass(a.dark ? "white" : "navy", "md", "mt-auto w-fit")}>
                {a.cta} <span aria-hidden>→</span>
              </a>
            </article>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
