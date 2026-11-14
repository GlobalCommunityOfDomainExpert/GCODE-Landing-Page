import { Chapter } from "@/components/ui";
import { cn } from "@/lib/cn";
import { START_OPTIONS } from "@/data/home";
import { EVENTS_APP, SIGNUP, icon } from "@/lib/site";

const OPT = "group/opt flex items-center gap-3.5 rounded-[14px] border border-white/12 bg-white/5 px-[18px] py-4 text-[15px] font-semibold text-white transition-[background-color,border-color,translate] duration-[250ms] ease-brand hover:-translate-y-0.5 hover:border-pink hover:bg-white/10";
const ARROW = "ml-auto not-italic opacity-70 transition-transform duration-200 ease-brand group-hover/opt:translate-x-1 group-hover/opt:opacity-100";

/** "07 Your first step" chooser shown at the top of the home page footer. */
export default function StartChooser() {
  return (
    <div className="grid grid-cols-[0.8fr_1.2fr] items-center gap-14 border-b border-white/10 pb-[72px] pt-24 upto-960:grid-cols-1 upto-960:gap-8 upto-960:pb-14 upto-960:pt-[72px]">
      <div>
        <Chapter light><span>07</span> Your first step</Chapter>
        <h2 className="mb-3.5 text-[clamp(34px,4.6vw,56px)] text-white">Where do you start?</h2>
        <p className="text-[17px]">Choose who you are. We&apos;ll take it from there.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 upto-560:grid-cols-1">
        {START_OPTIONS.map((o) => (
          <a key={o.label} href={SIGNUP} className={OPT}>
            <img className="size-[34px] flex-none rounded-[10px] bg-white p-[5px]" src={icon(o.icon)} alt="" /><span>{o.label}</span><i aria-hidden="true" className={ARROW}>→</i>
          </a>
        ))}
        <a href={EVENTS_APP} className={cn(OPT, "border-dashed bg-transparent font-medium text-white/80")}>
          <span>Just exploring? Browse upcoming events</span><i aria-hidden="true" className={ARROW}>↗</i>
        </a>
      </div>
    </div>
  );
}
