import { Fragment } from "react";

const BAND =["Connect", "Collaborate", "Contribute", "Mentor", "Build", "Grow"];

/** Scrolling word band. Words are rendered twice so the CSS loop is seamless. */
function Band() {
  return (
    <div className="band" aria-hidden="true">
      <div className="band__track">
        {[...BAND, ...BAND].map((w, i) => <Fragment key={i}><span>{w}</span><i></i></Fragment>)}
      </div>
    </div>
  );
}

/** "04 Is this you?" identity section. */
export default function Belong() {
  return (
    <section className="belong">
      <Band />
      <div className="wrap belong__inner">
        <div className="belong__copy">
          <p className="chapter reveal"><span>04</span> Is this you?</p>
          <h2 className="reveal">Who belongs at GCODE</h2>
          <div className="check reveal">
            <p>You believe <b>experience</b> should be passed on, not locked away. You&apos;d rather <b>build</b> with others than wait for permission. <b>Impact</b> over titles. <b>Learning</b> over comfort.</p>
          </div>
          <div className="check reveal">
            <p>You might be:</p>
            <ul>
              <li>An <b>intern or fresher</b> looking for real-world experience</li>
              <li>A <b>founder</b> scaling a startup or MSME</li>
              <li>A <b>domain expert</b> ready to mentor and advise</li>
              <li>An <b>institution</b> preparing industry-ready graduates</li>
              <li>A <b>partner</b> that accelerates innovation</li>
            </ul>
          </div>
          <div className="check reveal">
            <p>Whoever you are, growth shouldn&apos;t be a solo act. That&apos;s why <b>GCODE</b> exists — a global community designed for people who connect, collaborate and contribute.</p>
          </div>
        </div>
        <figure className="belong__media reveal">
          <picture>
            <source srcSet="/assets/img/belong.webp" type="image/webp" />
            <img src="/assets/img/belong.jpg" width={1199} height={1312} loading="lazy"
              alt="Interns, a founder, a senior expert and a professional talking together around a high table in a co-working space" />
          </picture>
        </figure>
      </div>
    </section>
  );
}
