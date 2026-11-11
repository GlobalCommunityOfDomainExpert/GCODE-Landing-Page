import { START_OPTIONS } from "@/data/home";
import { EVENTS_APP, SIGNUP, icon } from "@/lib/site";

/** "07 Your first step" chooser shown at the top of the home page footer. */
export default function StartChooser() {
  return (
    <div className="start">
      <div className="start__copy">
        <p className="chapter chapter--light"><span>07</span> Your first step</p>
        <h2>Where do you start?</h2>
        <p>Choose who you are. We&apos;ll take it from there.</p>
      </div>
      <div className="start__grid">
        {START_OPTIONS.map((o) => (
          <a key={o.label} href={SIGNUP} className="start__opt">
            <img src={icon(o.icon)} alt="" /><span>{o.label}</span><i aria-hidden="true">→</i>
          </a>
        ))}
        <a href={EVENTS_APP} className="start__opt start__opt--alt">
          <span>Just exploring? Browse upcoming events</span><i aria-hidden="true">↗</i>
        </a>
      </div>
    </div>
  );
}
