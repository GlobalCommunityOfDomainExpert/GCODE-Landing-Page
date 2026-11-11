import Footer from "@/components/layout/Footer";
import Belong from "@/components/home/Belong";
import Dock from "@/components/home/Dock";
import GapMap from "@/components/home/GapMap";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import Offerings from "@/components/home/Offerings";
import Paths from "@/components/home/Paths";
import StartChooser from "@/components/home/StartChooser";
import { Faq } from "@/components/ui";
import { HOME_FAQ } from "@/data/home";
import { EMAIL } from "@/lib/site";

export const metadata = {
  title: { absolute: "GCODE | Global Community of Domain Experts" },
  openGraph: {
    title: "GCODE | Global Community of Domain Experts",
    description: "Connect, collaborate and contribute with domain experts, startups, MSMEs, institutions, partners, interns and freshers.",
    url: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <main id="main">
        <Hero />
        <GapMap />
        <HowItWorks />
        <Offerings />
        <Belong />
        <Paths />
        <Faq
          items={HOME_FAQ}
          chapter={<><span>06</span> Still wondering?</>}
          title="Frequently asked questions"
          intro={<>Can&apos;t find your answer? Write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}
        />
      </main>
      <Footer top={<StartChooser />} />
      <Dock />
    </>
  );
}
