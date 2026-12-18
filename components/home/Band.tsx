import { Fragment } from "react";

const WORDS = ["Connect", "Collaborate", "Contribute", "Mentor", "Build", "Grow"];

/** Navy word band that opens the "Is this you?" section. Words are rendered twice so it can loop seamlessly if animated. */
export default function Band() {
  return (
    <div className="overflow-hidden bg-navy py-5 text-white" aria-hidden="true">
      <div className="flex w-max items-center gap-9">
        {[...WORDS, ...WORDS].map((w, i) => (
          <Fragment key={i}>
            <span className="whitespace-nowrap font-display text-[clamp(20px,2.2vw,28px)] font-semibold tracking-[-0.02em] opacity-[.92]">{w}</span>
            <i className="size-[7px] flex-none rounded-full bg-red"></i>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
