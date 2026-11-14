import { Fragment, type ReactNode } from "react";
import { Chapter } from "@/components/ui";

const BAND = ["Connect", "Collaborate", "Contribute", "Mentor", "Build", "Grow"];

/** Navy word band. Words are rendered twice so it can loop seamlessly if animated. */
function Band() {
  return (
    <div className="overflow-hidden bg-navy py-5 text-white" aria-hidden="true">
      <div className="flex w-max items-center gap-9">
        {[...BAND, ...BAND].map((w, i) => (
          <Fragment key={i}>
            <span className="whitespace-nowrap font-display text-[clamp(20px,2.2vw,28px)] font-semibold tracking-[-0.02em] opacity-[.92]">{w}</span>
            <i className="size-[7px] flex-none rounded-full bg-red"></i>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

/** Paragraph block with a circled red tick on the left. */
function Check({ children }: { children: ReactNode }) {
  return (
    <div className="reveal relative mb-[26px] border-b border-line pb-[26px] pl-[38px] text-ink-2 before:absolute before:left-0 before:top-0.5 before:size-6 before:rounded-full before:border-[1.5px] before:border-red before:bg-(image:--check-red) before:bg-[length:13px] before:bg-center before:bg-no-repeat before:content-[''] [&_b]:text-navy">
      {children}
    </div>
  );
}

/** "04 Is this you?" identity section. */
export default function Belong() {
  return (
    <section className="overflow-x-clip border-y border-line bg-white">
      <Band />
      <div className="wrap grid grid-cols-[1.05fr_1fr] items-center gap-16 pb-[120px] pt-24 upto-880:grid-cols-1 upto-880:gap-12 upto-720:pb-20 upto-720:pt-16">
        <div>
          <Chapter className="reveal"><span>04</span> Is this you?</Chapter>
          <h2 className="reveal mb-9 text-[clamp(32px,4vw,48px)]">Who belongs at GCODE</h2>
          <Check>
            <p>You believe <b>experience</b> should be passed on, not locked away. You&apos;d rather <b>build</b> with others than wait for permission. <b>Impact</b> over titles. <b>Learning</b> over comfort.</p>
          </Check>
          <Check>
            <p>You might be:</p>
            <ul className="mt-3 grid gap-2">
              {[
                <>An <b>intern or fresher</b> looking for real-world experience</>,
                <>A <b>founder</b> scaling a startup or MSME</>,
                <>A <b>domain expert</b> ready to mentor and advise</>,
                <>An <b>institution</b> preparing industry-ready graduates</>,
                <>A <b>partner</b> that accelerates innovation</>,
              ].map((li, i) => (
                <li key={i} className="relative pl-[22px] text-[15px] before:absolute before:left-0 before:text-red before:content-['→']">{li}</li>
              ))}
            </ul>
          </Check>
          <Check>
            <p>Whoever you are, growth shouldn&apos;t be a solo act. That&apos;s why <b>GCODE</b> exists — a global community designed for people who connect, collaborate and contribute.</p>
          </Check>
        </div>
        {/* Offset outline card behind the photo */}
        <figure className="reveal relative isolate z-0 before:absolute before:-bottom-[18px] before:-right-[18px] before:left-[18px] before:top-[18px] before:-z-10 before:rounded-[22px] before:border before:border-line-2 before:bg-[#1b30410a] before:content-[''] upto-880:mr-[18px]">
          <picture className="contents">
            <source srcSet="/assets/img/belong.webp" type="image/webp" />
            <img className="aspect-[4/4.4] h-auto w-full rounded-[22px] object-cover object-[50%_30%]" src="/assets/img/belong.jpg" width={1199} height={1312} loading="lazy"
              alt="Interns, a founder, a senior expert and a professional talking together around a high table in a co-working space" />
          </picture>
        </figure>
      </div>
    </section>
  );
}
