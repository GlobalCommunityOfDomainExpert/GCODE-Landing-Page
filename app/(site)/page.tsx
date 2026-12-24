import Footer from "@/components/layout/Footer";
import Belong from "@/components/home/Belong";
import Dock from "@/components/home/Dock";
import GapMap from "@/components/home/GapMap";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import Needs from "@/components/home/Needs";
import Paths from "@/components/home/Paths";
import { Button, Faq } from "@/components/ui";
import { HOME_FAQ } from "@/data/home";
import { EMAIL, EVENTS_APP, SIGNUP } from "@/lib/site";

export const metadata = {
  title: { absolute: "GCODE | Global Community of Domain Experts" },
  openGraph: {
    title: "GCODE | Global Community of Domain Experts",
    description: "Connect, collaborate and contribute with domain experts, businesses, institutions, investors, students and freshers.",
    url: "/",
  },
};

/**
 * Home storyboard, one job per section:
 * Hero (who it's for) -> 01 the gap (why) -> 02 your next step (job to be done -> product explainer page)
 * -> 03 how it works (how) -> word band + 04 is this you (belonging) -> 05 your move (pick a track, sign up)
 * -> 06 FAQ (doubts) -> closing CTA.
 * Backgrounds: page / white / navy (02) / white / navy band + white / page / white / navy footer,
 * so each step reads as a new scene.
 */
export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <GapMap />
        <Needs />
        <HowItWorks />
        <Belong />
        <Paths />
        {/* Faq sizes itself to the content column, so the white band is a full-width wrapper */}
        <div className="border-t border-line bg-white">
          <Faq
            items={HOME_FAQ}
            className="py-24 upto-720:py-16"
            chapter={<><span>06</span> Still wondering?</>}
            title="Frequently asked questions"
            intro={<>Can&apos;t find your answer? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
          />
        </div>
      </main>
      <Footer
        top={
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/10 pb-14 pt-[72px]">
            <h2 className="max-w-[640px] text-[clamp(28px,3.6vw,44px)] text-white">Your community is already here. Come say hello.</h2>
            <div className="flex flex-wrap gap-3">
              <Button href={SIGNUP} kind="red" arrow>Join the GCODE community</Button>
              <Button href={EVENTS_APP} kind="white">Browse events</Button>
            </div>
          </div>
        }
      />
      <Dock />
    </>
  );
}
