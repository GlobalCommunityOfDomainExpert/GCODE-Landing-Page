"""
Builds the GCODE sub-pages and keeps the shared nav + footer in sync across every page.

    python tools/build.py

Edit page content in the PAGES section below, then re-run. index.html is hand-written; this script only
replaces its <header> and footer link grid so navigation stays identical everywhere.
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
V = "27"  # cache-busting version for styles.css / script.js

APP = "https://www.gcode.in/ords/r/gcode2/gcode"
SIGNUP = f"{APP}/sign-up"
SIGNIN = f"{APP}/home"
# Unreleased products: these never link out; script.js opens a "coming soon" dialog instead.
DIRECTORY = "#soon-advisory"
OPPS = "#soon-opps"
EVENTS_APP = "https://events.gcode.in/events"
ADVISORY = "#soon-advisory"

OFFERINGS = [
    ("advisory.html", "Advisory", "1:1 expert sessions · launching Nov", "home-domain-experts"),
    ("events.html", "Events", "Hackathons, AMAs, webinars & more", "home-partners"),
    ("internships.html", "Internships", "Real projects with startups · coming soon", "home-interns"),
    ("guest-lectures.html", "Guest Lectures", "Practitioners in your classroom", "home-institutions"),
    ("opportunities.html", "Jobs & Projects", "Roles and project work · coming soon", "home-startups"),
]
AUDIENCES = [
    ("for-startups.html", "Startups & MSMEs", "Expertise and talent without heavy costs", "home-startups"),
    ("for-institutions.html", "Institutions", "Bridge academia and industry", "home-institutions"),
    ("for-experts.html", "Domain Experts", "Mentor, advise and earn", "home-domain-experts"),
    ("for-interns.html", "Interns & Freshers", "Real-world experience, faster", "home-interns"),
    ("for-partners.html", "Partners", "Accelerate the community", "home-partners"),
]


def esc(s):
    return s.replace("&", "&amp;")


# ---------------------------------------------------------------- shared chrome
def dd_menu(items, current):
    out = []
    for href, label, desc, icon in items:
        cur = ' aria-current="page"' if href == current else ""
        out.append(
            f'<a href="{href}"{cur}><img src="assets/img/{icon}.png" alt="" />'
            f'<span><b>{esc(label)}</b><small>{esc(desc)}</small></span></a>'
        )
    return "\n            ".join(out)


def header(current="index.html"):
    home = "" if current == "index.html" else "index.html"
    return f'''<header class="nav" id="nav">
    <div class="nav__inner">
      <a href="{home or '#top'}" class="nav__logo" aria-label="GCODE home">
        <img src="assets/gcode-logo.png" alt="GCODE – Power it up" width="111" height="48" />
      </a>
      <nav class="nav__links" id="navLinks" aria-label="Primary">
        <div class="dd">
          <button class="dd__btn" type="button" aria-expanded="false">Offerings</button>
          <div class="dd__menu">
            {dd_menu(OFFERINGS, current)}
          </div>
        </div>
        <div class="dd">
          <button class="dd__btn" type="button" aria-expanded="false">Who it's for</button>
          <div class="dd__menu">
            {dd_menu(AUDIENCES, current)}
          </div>
        </div>
        <a href="{home}#how">How it works</a>
        <a href="{home}#faq">FAQ</a>
        <div class="nav__mobile-cta">
          <a class="btn btn--line" href="{SIGNIN}">Sign in</a>
          <a class="btn btn--navy" href="{SIGNUP}">Join now</a>
        </div>
      </nav>
      <div class="nav__cta">
        <a class="nav__pill" href="{EVENTS_APP}"><span class="live"></span> GCODE Events <span aria-hidden="true">↗</span></a>
        <a class="nav__signin" href="{SIGNIN}">Sign in</a>
        <a class="btn btn--navy btn--sm" href="{SIGNUP}">Join now</a>
      </div>
      <button class="nav__burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span></button>
    </div>
    <div class="progress" aria-hidden="true"><span id="progressBar"></span></div>
  </header>'''


def footer_grid():
    explore = "\n          ".join(f'<a href="{h}">{esc(l)}</a>' for h, l, _, _ in OFFERINGS)
    aud = "\n          ".join(f'<a href="{h}">{esc(l)}</a>' for h, l, _, _ in AUDIENCES)
    return f'''<div class="footer__grid">
        <div class="footer__brand">
          <span class="footer__logo"><img src="assets/gcode-logo.png" alt="GCODE" width="111" height="48" /></span>
          <p>A global platform that connects domain experts, industry professionals and interns to collaborate, share expertise and drive innovation.</p>
          <address>1st Floor, SPD Plaza, Koramangala,<br />Bengaluru South, Karnataka 560034, India</address>
          <a href="mailto:connect@gcode.in" class="footer__mail">connect@gcode.in</a>
        </div>
        <div>
          <p class="footer__title">Offerings</p>
          {explore}
        </div>
        <div>
          <p class="footer__title">GCODE for</p>
          {aud}
        </div>
        <div>
          <p class="footer__title">Platforms</p>
          <a href="{EVENTS_APP}">GCODE Events ↗</a>
          <a href="{ADVISORY}">GCODE Advisory <em class="soon-tag">Nov</em></a>
          <a href="{DIRECTORY}">Expert directory <em class="soon-tag">Soon</em></a>
          <a href="{SIGNUP}">Register</a>
          <a href="{SIGNIN}">Sign in</a>
        </div>
        <div>
          <p class="footer__title">About</p>
          <a href="{APP}/privacy-policy">Privacy</a>
          <a href="{APP}/terms-of-services">Terms of Service</a>
          <a href="{APP}/cancellation-and-refunds-policy">Cancellation &amp; Refunds</a>
          <a href="{APP}/shipping-and-delivery-policy">Shipping &amp; Delivery</a>
        </div>
      </div>
      '''


def page(slug, title, desc, body, cta_title, cta_buttons, og="assets/img/hero.jpg"):
    return f'''<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>{esc(title)} | GCODE</title>
  <meta name="description" content="{esc(desc)}" />
  <meta name="theme-color" content="#1b3041" />
  <meta property="og:title" content="{esc(title)} | GCODE" />
  <meta property="og:description" content="{esc(desc)}" />
  <meta property="og:url" content="https://www.gcode.in/{slug}" />
  <meta property="og:site_name" content="GCODE" />
  <meta property="og:type" content="website" />
  <meta property="og:image" content="{og}" />
  <link rel="icon" href="favicon.ico" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700;12..96,800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css?v={V}" />
</head>
<body class="sub">
  <a class="skip" href="#main">Skip to content</a>

  {header(slug)}

  <main id="main">
{body}
  </main>

  <footer class="footer" id="footer">
    <div class="wrap">
      <div class="cta-mini">
        <h2>{cta_title}</h2>
        <div class="btn-row">{cta_buttons}</div>
      </div>
      {footer_grid()}<p class="footer__giant" aria-hidden="true">POWER IT UP</p>
      <div class="footer__bottom">
        <span>© <span id="year">2026</span> GCODE – Global Community of Domain Experts. All rights reserved.</span>
      </div>
    </div>
  </footer>

  <script src="script.js?v={V}" defer></script>
</body>
</html>
'''


# ---------------------------------------------------------------- building blocks
def crumbs(label):
    return f'<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span>{esc(label)}</span></nav>'


def page_hero(crumb, kicker, h1, lead, buttons, visual, extra=""):
    return f'''    <section class="ph" id="top">
      <div class="wrap ph__inner">
        <div class="ph__copy">
          {crumbs(crumb)}
          <p class="kicker reveal">{kicker}</p>
          <h1 class="reveal">{h1}</h1>
          <p class="ph__lead reveal">{lead}</p>
          <div class="hero__actions reveal">{buttons}</div>
          {extra}
        </div>
        <div class="ph__visual reveal">{visual}</div>
      </div>
    </section>'''


def btn(href, label, kind="navy", arrow=False):
    a = ' <span aria-hidden="true">→</span>' if arrow else ""
    return f'<a class="btn btn--{kind} btn--lg" href="{href}">{label}{a}</a>'


def head(chapter, h2, p="", center=True, light=False):
    cls = "head head--center" if center else "head"
    ch = "chapter chapter--light" if light else "chapter"
    pp = f"<p>{p}</p>" if p else ""
    return f'<div class="{cls} reveal"><p class="{ch}">{chapter}</p><h2>{h2}</h2>{pp}</div>'


def photo(src, alt, webp=None):
    if webp:
        return f'<picture class="ph__photo"><source srcset="{webp}" type="image/webp" /><img src="{src}" alt="{alt}" /></picture>'
    return f'<figure class="ph__photo"><img src="{src}" alt="{alt}" /></figure>'


def browser(src, url, alt, cls=""):
    return f'''<figure class="browser {cls}">
            <div class="browser__bar"><i></i><i></i><i></i><span>{url}</span></div>
            <img src="{src}" alt="{alt}" loading="lazy" />
          </figure>'''


def phone(src, alt, cls=""):
    return f'<figure class="phone {cls}"><img src="{src}" alt="{alt}" loading="lazy" /></figure>'


def feature(num, title, text, bullets, visual, flip=False):
    lis = "".join(f"<li>{b}</li>" for b in bullets)
    return f'''      <div class="feat{' feat--flip' if flip else ''}">
        <div class="feat__copy reveal">
          <span class="feat__n">{num}</span>
          <h3>{title}</h3>
          <p>{text}</p>
          <ul class="ticks">{lis}</ul>
        </div>
        <div class="feat__visual reveal">{visual}</div>
      </div>'''


def cards(items, cols=3):
    out = []
    for title, text in items:
        out.append(f'<article class="card reveal"><h3>{title}</h3><p>{text}</p></article>')
    return f'<div class="cards cards--{cols}">' + "".join(out) + "</div>"


def benefit_groups(groups):
    out = []
    for i, (title, bullets) in enumerate(groups, 1):
        lis = "".join(f"<li>{b}</li>" for b in bullets)
        out.append(f'<article class="bgroup reveal"><span class="bgroup__n">{i:02d}</span><h3>{title}</h3><ul>{lis}</ul></article>')
    return '<div class="bgroups">' + "".join(out) + "</div>"


def steps_row(items):
    out = []
    for i, (t, d) in enumerate(items, 1):
        out.append(f'<li class="srow__item reveal"><span>{i:02d}</span><h3>{t}</h3><p>{d}</p></li>')
    return '<ol class="srow">' + "".join(out) + "</ol>"


def facts(items):
    return '<ul class="factbar reveal">' + "".join(f"<li><b>{a}</b><span>{b}</span></li>" for a, b in items) + "</ul>"


def faq(items):
    det = "".join(f'<details class="reveal"><summary>{q}</summary><p>{a}</p></details>' for q, a in items)
    return f'''    <section class="faq wrap" id="faq">
      <div class="faq__side">
        <p class="chapter reveal">Questions</p>
        <h2 class="reveal">Good to know</h2>
        <p class="reveal">Still curious? Write to <a href="mailto:connect@gcode.in">connect@gcode.in</a>.</p>
      </div>
      <div class="faq__list">{det}</div>
    </section>'''


def related(exclude):
    is_aud = any(exclude == a[0] for a in AUDIENCES)
    pool = AUDIENCES if is_aud else OFFERINGS
    items = [o for o in pool if o[0] != exclude]
    links = "".join(
        f'<a class="rel reveal" href="{h}"><img src="assets/img/{ic}.png" alt="" /><span><b>{esc(l)}</b><small>{esc(d)}</small></span><i aria-hidden="true">→</i></a>'
        for h, l, d, ic in items
    )
    return f'''    <section class="wrap related">
      <h2 class="reveal">{"GCODE for everyone else" if is_aud else "More ways to get involved"}</h2>
      <div class="rels rels--4">{links}</div>
    </section>'''


def section(inner, cls="", id_=""):
    i = f' id="{id_}"' if id_ else ""
    return f'    <section class="sec {cls}"{i}><div class="wrap">\n{inner}\n    </div></section>'


SAMPLE = '<p class="sample">Illustration of the GCODE Advisory interface · sample data</p>'

# ---------------------------------------------------------------- Advisory UI snippets
UI_TOOLBAR = '''<div class="ui ui-toolbar">
            <div class="ui-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>Find an expert</div>
            <span class="ui-chip">All expertise ▾</span><span class="ui-chip">All services ▾</span><span class="ui-chip ui-chip--on">Free sessions</span><span class="ui-chip">Highest rated ▾</span>
          </div>'''


def ui_dircard(ini, tone, name, role, loc, tags, price, badge="Available", cert=True):
    t = "".join(f"<span>{x}</span>" for x in tags)
    c = '<span class="ui-pill ui-pill--navy">✓ Certified</span>' if cert else ""
    return f'''<article class="ui ui-dir">
              <div class="ui-dir__photo ui-tone-{tone}"><b>{ini}</b>{c}<span class="ui-pill ui-pill--green"><i></i>{badge}</span><span class="ui-bm">♡</span></div>
              <div class="ui-dir__body">
                <div class="ui-dir__top"><h4>{name}</h4><span class="ui-star">★ 4.9</span></div>
                <p class="ui-dir__role">{role}</p>
                <p class="ui-dir__loc">⌖ {loc}</p>
                <div class="ui-tags">{t}</div>
                <div class="ui-dir__foot"><span><small>From</small><b>{price}</b><small>/ session</small></span><button>Book</button></div>
              </div>
            </article>'''


UI_DIR_PAIR = f'''<div class="ui-stack">
            {UI_TOOLBAR}
            <div class="ui-dir-row">
            {ui_dircard("AR", "navy", "Product strategy mentor", "Product &amp; growth · 18 yrs", "Bengaluru", ["Product", "Go-to-market"], "₹1,500")}
            {ui_dircard("SK", "green", "Compliance advisor", "Regulatory &amp; legal · 12 yrs", "Online", ["Compliance", "MSME"], "Free", badge="Free session", cert=False)}
            </div>
          </div>'''

UI_CAL = '''<div class="ui ui-cal">
            <div class="ui-cal__head"><b>Choose time</b><span>India (IST)</span></div>
            <div class="ui-cal__month"><button aria-hidden="true">‹</button><b>November 2026</b><button aria-hidden="true">›</button></div>
            <div class="ui-cal__grid">
              <i>M</i><i>T</i><i>W</i><i>T</i><i>F</i><i>S</i><i>S</i>
              <span class="off">9</span><span>10</span><span class="has">11</span><span class="has">12</span><span class="sel">13</span><span class="off">14</span><span class="off">15</span>
              <span class="has">16</span><span>17</span><span class="has">18</span><span class="has">19</span><span>20</span><span class="off">21</span><span class="off">22</span>
            </div>
            <p class="ui-cal__day">Fri, 13 Nov · 45 min</p>
            <div class="ui-slots"><span>10:00 AM</span><span class="on">11:30 AM</span><span>2:00 PM</span><span>5:00 PM</span></div>
            <div class="ui-note"><small>Add a note</small><p>I'm preparing our seed pitch and want feedback on pricing and positioning…</p></div>
          </div>'''

UI_CHECKOUT = '''<div class="ui ui-pay">
            <div class="ui-pay__who"><span class="ui-av">AR</span><div><b>Product strategy mentor</b><small>Fri, 13 Nov · 11:30 AM · 45 min</small></div></div>
            <div class="ui-pay__rows">
              <p><span>1:1 session · Product strategy</span><span>₹1,500</span></p>
              <p class="tot"><span>Total</span><span>₹1,500</span></p>
            </div>
            <button class="ui-btn">Continue to payment</button>
            <p class="ui-pay__note">🔒 Keep this page open while we confirm with the payment provider — a closed page never loses a payment.</p>
          </div>'''

UI_ROOM = '''<div class="ui ui-room">
            <div class="ui-room__top"><span class="ui-live"><i></i>Session live</span><span class="ui-time">Time left <b>32:14</b></span></div>
            <div class="ui-room__tiles">
              <div class="ui-tile ui-tile--big"><span class="ui-av ui-av--lg">AR</span><small>Product strategy mentor</small></div>
              <div class="ui-tile ui-tile--me"><span class="ui-av">You</span></div>
            </div>
            <div class="ui-room__bar"><span>🎙</span><span>📷</span><span>🖥</span><span class="end">Leave</span></div>
          </div>'''

UI_REQUEST = '''<div class="ui ui-req">
            <div class="ui-req__row">
              <span class="ui-av">PN</span>
              <div class="ui-req__info"><b>Founder · Seed-stage fintech</b><small>Fri · 5:00 PM · 45 min</small></div>
              <span class="ui-pill ui-pill--amber">New request</span>
            </div>
            <p class="ui-req__note">“Looking for advice on structuring our first compliance audit.”</p>
            <div class="ui-req__actions"><button class="ui-btn">Accept</button><button class="ui-btn ui-btn--line">Suggest a new time</button><button class="ui-btn ui-btn--ghost">Decline</button></div>
            <p class="ui-req__hint">The person who booked is told as soon as you respond. Requests expire after 24 hours.</p>
          </div>'''

UI_PAYOUT = '''<div class="ui ui-earn">
            <div class="ui-earn__head"><b>Earnings</b><span>Next payout · Monday</span></div>
            <div class="ui-earn__stats">
              <p><small>In escrow</small><b>₹4,500</b></p>
              <p><small>Net to you</small><b>₹3,825</b></p>
            </div>
            <div class="ui-earn__bar"><span style="width:62%"></span></div>
            <p class="ui-earn__note">GCODE keeps 15% of paid sessions. Each session's money is released a week after it, then paid out every Monday to your bank account or UPI ID.</p>
          </div>'''

# ---------------------------------------------------------------- PAGES
PAGES = {}

# ---- Mentorship (GCODE Advisory) ----
PAGES["advisory.html"] = dict(
    title="GCODE Advisory",
    desc="Book domain experts, mentors and institutions for focused 1:1 video sessions on GCODE Advisory.",
    cta_title="GCODE Advisory launches at the end of November.",
    cta=btn(ADVISORY, "Notify me at launch", "red", True) + btn(EVENTS_APP, "Explore events meanwhile", "white"),
    body="\n".join([
        page_hero(
            "Advisory",
            '<span class="launch-pill"><i></i>Launching end of November 2026</span>',
            "Get unstuck in <span>one conversation.</span>",
            "GCODE Advisory lets you book domain experts, mentors and institutions for focused 1:1 video sessions. "
            "Pick a slot, pay securely and meet in a built-in room — no cold emails, no back-and-forth.",
            btn(ADVISORY, "Notify me at launch", "navy", True) + btn("#how", "See how it works", "line"),
            f'<div class="snipstack">{ui_dircard("AR", "navy", "Product strategy mentor", "Product &amp; growth · 18 yrs", "Bengaluru", ["Product", "Go-to-market", "Pricing"], "₹1,500")}'
            f'<div class="snipstack__b">{UI_CAL}</div></div>{SAMPLE}',
        ),
        section(
            facts([("1:1", "video sessions with domain experts"), ("10 min", "room opens before your session"),
                   ("24 h", "for experts to respond to requests"), ("Free", "or paid sessions — experts decide")]),
            "sec--tight",
        ),
        section(
            head("How booking works", "From question to call in four steps",
                 "Everything happens inside GCODE Advisory — discovery, scheduling, payment and the session itself.")
            + "\n".join([
                feature("01", "Find the right expert",
                        "Browse a directory of experts who have finished and published their profile. Filter by expertise, service, location and price — or show only free sessions.",
                        ["Sort by highest rated, lowest or highest price", "Certified badges and clear availability", "Bookmark experts to come back later"],
                        UI_DIR_PAIR),
                feature("02", "Pick a time that works",
                        "See open slots for the next two weeks in your time zone, choose a duration and tell the expert what you need help with.",
                        ["Live availability set by the expert", "A short note helps them prepare", "Request a reschedule if plans change"],
                        UI_CAL, flip=True),
                feature("03", "Pay securely — or not at all",
                        "Paid sessions go through a secure checkout. Free sessions skip payment entirely. Your booking is confirmed as soon as the payment provider confirms.",
                        ["Transparent total before you pay", "Free sessions need no payment", "Booking appears under My bookings"],
                        UI_CHECKOUT),
                feature("04", "Meet in the built-in room",
                        "No links to juggle. The room opens 10 minutes before the session, shows the time left, and closes 15 minutes after the scheduled end.",
                        ["Camera and mic check before you join", "Works in the browser — nothing to install", "Rate the session when it ends"],
                        UI_ROOM, flip=True),
            ]),
            id_="how",
        ),
        f'''    <section class="sec sec--dark" id="experts"><div class="wrap">
      {head("For experts", "Turn experience into impact — and income", "Publish your services and weekly hours, accept the requests that fit, and get paid automatically.", light=True)}
      <div class="duo">
        <div class="duo__col reveal">
          {UI_REQUEST}
          <h3>Stay in control of your calendar</h3>
          <p>Accept, decline or propose a new time. The other person can accept the new time, or decline and the original time stands.</p>
        </div>
        <div class="duo__col reveal">
          {UI_PAYOUT}
          <h3>Simple, predictable payouts</h3>
          <p>Add a bank account or UPI ID once. Earnings move from escrow to your account on a weekly schedule.</p>
        </div>
      </div>
      {steps_row([("Sign up as an expert", "Or as an institution — then complete your profile with a clear pitch and photo."),
                  ("Add services & hours", "List the sessions you offer, set prices (or make them free) and your weekly availability."),
                  ("Publish & get booked", "Your profile goes live in the directory. Share it to get your first request.")])}
      <div class="center reveal"><a class="btn btn--red btn--lg" href="{ADVISORY}">Join the expert waitlist <span aria-hidden="true">→</span></a></div>
    </div></section>''',
        faq([
            ("When does GCODE Advisory launch?", "The platform is built and launches at the end of November 2026. Tap Notify me at launch and we will let you know the moment it is live."),
            ("Who can offer sessions?", "Domain experts and institutions will be able to sign up on GCODE Advisory, add their services and weekly hours, and publish their profile."),
            ("Can sessions be free?", "Yes. Experts choose whether each service is free or paid. Free sessions skip payment entirely."),
            ("What if I need a different time?", "Either side can suggest a new time with a short reason. The other person can accept it, or decline and the original time stands."),
            ("How do expert payouts work?", "GCODE keeps 15% of paid sessions. Each session's money is released a week after it, then paid out every Monday to the bank account or UPI ID in your payout settings."),
            ("What do I need for the call?", "A browser with camera and mic access. The room opens 10 minutes before the session and closes 15 minutes after the scheduled end."),
        ]),
        related("advisory.html"),
    ]),
)

# ---- Events ----
def ev_card(id_, title, meta, tag, price=None, upcoming=False):
    p = f'<span class="evc__price">{price}</span>' if price else ""
    up = '<span class="evc__up">Upcoming</span>' if upcoming else '<span class="evc__past">Past event</span>'
    return f'''<a class="evc reveal" href="https://events.gcode.in/events/{id_}">
          <div class="evc__img"><img src="assets/events/ev-{id_}.webp" alt="" loading="lazy" />{up}</div>
          <div class="evc__body"><div class="evc__tags"><span>{tag}</span>{p}</div><h3>{title}</h3><p>{meta}</p></div>
        </a>'''


FORMATS = [("Hackathon", "Build against the clock in teams, judged across rounds."),
           ("Ideathon", "Pitch and pressure-test ideas with mentors and judges."),
           ("Expert AMA", "Ask practitioners anything — live and unfiltered."),
           ("Webinar", "Focused online sessions on a single topic."),
           ("Community Meetup", "Meet people in your field and city."),
           ("Fest", "Multi-activity showcases with partners and campuses."),
           ("Cultural Event", "Talent shows, music and community celebrations.")]

PAGES["events.html"] = dict(
    title="GCODE Events",
    desc="Hackathons, ideathons, expert AMAs, webinars and community events from the GCODE community.",
    og="assets/shots/events-hero.webp",
    cta_title="Find your next event.",
    cta=btn(EVENTS_APP, "Explore events", "red", True) + btn("mailto:connect@gcode.in?subject=Host%20an%20event%20with%20GCODE", "Host an event", "white"),
    body="\n".join([
        page_hero(
            "Events",
            "GCODE Events · events.gcode.in",
            "Where the community <span>shows up.</span>",
            "Hackathons, ideathons, expert AMAs, webinars and community sessions — learn from practitioners, "
            "solve real-world problems and build professional connections. Free and paid events, online and in person.",
            btn(EVENTS_APP, "Explore events", "navy", True) + btn("#upcoming", "See what's on", "line"),
            '<div class="devices">'
            + browser("assets/shots/events-hero.webp", "events.gcode.in/events", "The GCODE Events homepage with search and event categories", "devices__browser")
            + phone("assets/shots/event-mobile.webp", "An event page on GCODE Events on a phone", "devices__phone")
            + "</div>",
        ),
        section(
            head("Formats", "Seven ways to show up", "Every event on GCODE belongs to one of these formats — filter by any of them on events.gcode.in.")
            + '<div class="formats">' + "".join(
                f'<div class="fmt reveal"><b>{t}</b><span>{d}</span></div>' for t, d in FORMATS) + "</div>",
        ),
        section(
            head("Upcoming", "On the calendar", 'A snapshot from events.gcode.in — the live list is always on <a href="https://events.gcode.in/events">the Events site</a>.')
            + '<div class="evgrid evgrid--2">'
            + ev_card(481, "BSSC Startup Partner Onboarding Initiative | Pinnacle School of Commerce and Management", "Thu, 12 Nov 2026 · 11:00 AM · Pinnacle School of Commerce and Management, Bengaluru", "Fest", "Free early bird", True)
            + ev_card(561, "Sarjapur Got Talent – Community Talent Championship | KAY KOY", "Fri, 27 Nov 2026 · 10:00 AM · Sarjapur, Bengaluru", "Cultural Event", "₹999", True)
            + "</div>",
            "sec--tint", "upcoming",
        ),
        section(
            head("How it works", "From discovery to your seat", "A quick tour of the real GCODE Events experience.")
            + "\n".join([
                feature("01", "Browse and filter",
                        "Search by name, or filter by format, free or paid, and online or in person. Featured events are hand-picked by the GCODE team.",
                        ["Upcoming and past events in one place", "See how many people are attending", "Reserve a seat straight from the list"],
                        browser("assets/shots/events-grid.webp", "events.gcode.in/events", "Event cards with dates, venues and Reserve Seat buttons")),
                feature("02", "Everything on one page",
                        "Each event page covers what it's about, the schedule, location and who it's for — with ticket tiers, early-bird offers and the host.",
                        ["Share, ask the host, or mark yourself interested", "Clear ticket tiers and closing times", "Free and paid tickets"],
                        browser("assets/shots/event-detail.webp", "events.gcode.in/events/481", "An event detail page with a ticket panel"), flip=True),
                feature("03", "Register and get your ticket",
                        "Register in a few taps on any device. You get a booking reference and a ticket with a QR code for check-in.",
                        ["Works beautifully on mobile", "Booking reference and QR ticket", "Join instructions in one place"],
                        phone("assets/shots/event-mobile.webp", "GCODE Events on a phone", "phone--solo")),
            ]),
        ),
        section(
            head("Past events", "The community has been busy", "A few recent events hosted on GCODE.")
            + '<div class="evgrid">'
            + ev_card(501, "When Growth Becomes The Problem", "Sun, 25 Oct 2026 · Bengaluru", "Fest", "₹799")
            + ev_card(422, "Industry &amp; Academia Roundtable, facilitated by The Solutions Company", "Sun, 11 Oct 2026 · Online", "Webinar", "Free")
            + ev_card(401, "Ganesh Utsav 2026 Karaoke Singing Competition", "Mon, 14 Sept 2026 · Bengaluru", "Cultural Event", "Free")
            + ev_card(381, "G24's Society Got Talent: Karaoke Session", "Community talent session", "Community")
            + ev_card(341, "Shravana Sandhya 2026 | Naada Payana – Journey of Indian Classical Music", "Presented by Kalanandanam", "Cultural")
            + "</div>",
            "sec--tint",
        ),
        section(
            head("For organisers", "Run events people remember", "GCODE Events gives organisers the tools to plan, run and judge events end to end.")
            + cards([("Event wizard", "Set up details, schedule, venue, media and ticket tiers step by step."),
                     ("Free &amp; paid tickets", "Early-bird and general tiers with opening and closing times."),
                     ("Judged rounds", "Multi-round competitions with rubrics and scores."),
                     ("Live scoreboard", "Keep audiences engaged with live results and reactions."),
                     ("Attendee management", "Registrations, booking references and QR check-in."),
                     ("Community reach", "Get discovered by GCODE's experts, interns, startups and institutions.")])
            + '<div class="center reveal"><a class="btn btn--navy btn--lg" href="mailto:connect@gcode.in?subject=Host%20an%20event%20with%20GCODE">Talk to us about hosting</a></div>',
        ),
        faq([
            ("Are events free?", "Both. Each event page shows whether it's free or paid, and any ticket tiers and conditions."),
            ("Do I need an account?", "You'll sign in to register so we can issue your booking reference and ticket."),
            ("Can I get a refund?", 'See the <a href="https://events.gcode.in/refund-policy">refund policy</a> for paid events.'),
            ("How do I host an event?", 'Write to <a href="mailto:connect@gcode.in">connect@gcode.in</a> with your event idea and we\'ll get you set up.'),
        ]),
        related("events.html"),
    ]),
)

# ---- Internships ----
PAGES["internships.html"] = dict(
    title="Internships",
    desc="Real-world internships with startups and MSMEs, backed by domain-expert mentorship.",
    cta_title="Internships on GCODE are coming soon.",
    cta=btn(OPPS, "Notify me", "red", True) + btn(EVENTS_APP, "Explore events meanwhile", "white"),
    body="\n".join([
        page_hero(
            "Internships",
            '<span class="launch-pill launch-pill--grey"><i></i>Coming soon</span>',
            "Internships that <span>actually teach.</span>",
            "Work on live projects with startups and MSMEs, guided by domain experts who've done it before. "
            "Interns gain practical skills and a network; organisations gain fresh thinking and future hires.",
            btn(OPPS, "Notify me", "navy", True) + btn("#steps", "How it will work", "line"),
            photo("assets/img/card-internship.jpg", "Interns collaborating around laptops"),
        ),
        section(
            head("The problem", "Why internships often fall short", "Organisations face real challenges with interns — and interns often leave without the experience they came for.")
            + cards([("Uneven preparedness", "Interns come from varied institutions and regions, so readiness and quality of work vary widely."),
                     ("Theory, not practice", "Many interns have theoretical knowledge but lack practical, industry-relevant skills."),
                     ("Workplace readiness", "Without prior experience, discipline, communication and etiquette can be a struggle."),
                     ("Limited industry awareness", "Little understanding of industry expectations, trends or the organisation's business model."),
                     ("Short tenures", "Internships last 2–6 months — hard to plug into meaningful, long-term projects."),
                     ("Late acclimatisation", "By the time interns settle in, their tenure is often nearly over.")]),
        ),
        section(
            head("The GCODE way", "Internships inside a community", "On GCODE, interns don't work alone — they work alongside domain experts, founders and researchers.")
            + '<div class="split">'
            + '<div class="split__col reveal"><h3>For interns &amp; freshers</h3><ul class="ticks">'
            + "".join(f"<li>{x}</li>" for x in ["Collaborate on real-world projects with startups and MSMEs", "Learn from industry veterans, startup innovators and academic researchers",
                                                "Mentorship tailored to your career goals", "Build technical, managerial and soft skills", "Stand out with practical, cross-domain experience"])
            + '</ul><a class="link-arrow link-arrow--dark" href="for-interns.html">GCODE for Interns &amp; Freshers <span aria-hidden="true">→</span></a></div>'
            + '<div class="split__col split__col--alt reveal"><h3>For startups &amp; MSMEs</h3><ul class="ticks">'
            + "".join(f"<li>{x}</li>" for x in ["Cost-effective talent for projects, R&amp;D and innovation", "Fresh ideas, modern skill sets and technological proficiency",
                                                "Domain experts help guide interns' work", "Identify potential hires from a motivated talent pool", "Build a talent pipeline for future growth"])
            + '</ul><a class="link-arrow link-arrow--dark" href="for-startups.html">GCODE for Startups &amp; MSMEs <span aria-hidden="true">→</span></a></div>'
            + "</div>",
            "sec--tint",
        ),
        section(
            head("How it will work", "Four steps to your internship")
            + steps_row([("Create your profile", "Register on GCODE as an intern or fresher and showcase your skills."),
                         ("Browse internships", "Explore internships posted by startups, MSMEs and partners on the opportunities board."),
                         ("Apply", "Apply in a few clicks with your GCODE profile."),
                         ("Learn with mentors", "Work on live projects with guidance from domain experts.")]), "", "steps",
        ),
        related("internships.html"),
    ]),
)

# ---- Guest lectures ----
PAGES["guest-lectures.html"] = dict(
    title="Guest Lectures",
    desc="Bring industry practitioners into classrooms and campus programs with GCODE's domain experts.",
    cta_title="Bring industry into your classroom.",
    cta=btn("mailto:connect@gcode.in?subject=Guest%20lecture%20request", "Request a guest lecture", "red", True) + btn(DIRECTORY, "Browse experts", "white"),
    body="\n".join([
        page_hero(
            "Guest Lectures",
            "Guest Lectures",
            "Bring industry <span>into the classroom.</span>",
            "Invite domain experts from technology, consulting, analytics, law and more to teach, run workshops "
            "and mentor students — so your programs stay relevant to what industry needs.",
            btn("mailto:connect@gcode.in?subject=Guest%20lecture%20request", "Request a lecture", "navy", True) + btn(DIRECTORY, "Browse experts", "line"),
            photo("assets/img/card-lecture.jpg", "An expert presenting to a lecture hall"),
        ),
        section(
            head("Why it matters", "Industry-ready graduates start in the classroom")
            + cards([("Relevant curricula", "Keep academic programs aligned with industry trends and needs."),
                     ("Practitioner-led learning", "Workshops, seminars and training sessions led by corporate and startup experts."),
                     ("Emerging skills", "Help students build skills in emerging technologies and entrepreneurial thinking."),
                     ("Faculty development", "Faculty stay current with cutting-edge trends and practical applications."),
                     ("Pathways to work", "Lectures open doors to internships, live projects and placements."),
                     ("Reputation", "Position your institution as a hub for innovation and collaboration.")]),
        ),
        section(
            head("Formats", "Choose the format that fits")
            + '<div class="formats">' + "".join(f'<div class="fmt reveal"><b>{t}</b><span>{d}</span></div>' for t, d in [
                ("Guest lecture", "A single session on a topic from a practitioner."),
                ("Workshop", "Hands-on, skill-focused sessions for a cohort."),
                ("Seminar", "Deep dives into trends, case studies and careers."),
                ("Expert AMA", "Open Q&amp;A with an industry leader — on campus or on GCODE Events."),
                ("Mentorship follow-up", "Students continue 1:1 on GCODE Advisory."),
                ("Live projects", "Turn a lecture into an internship or project brief.")]) + "</div>",
            "sec--tint",
        ),
        section(
            head("How it works", "From request to lecture hall")
            + steps_row([("Tell us what you need", "Share the topic, audience and level with our team."),
                         ("We match an expert", "We connect you with a domain expert and coordinate dates."),
                         ("Run the session", "On campus or online, as a lecture, workshop or seminar."),
                         ("Keep the momentum", "Follow up with mentorship, internships or live projects on GCODE.")]),
        ),
        related("guest-lectures.html"),
    ]),
)

# ---- Jobs & projects ----
PAGES["opportunities.html"] = dict(
    title="Jobs & Projects",
    desc="Full-time roles, internships and project work posted by the GCODE community.",
    cta_title="Jobs &amp; projects on GCODE are coming soon.",
    cta=btn(OPPS, "Notify me", "red", True) + btn(EVENTS_APP, "Explore events meanwhile", "white"),
    body="\n".join([
        page_hero(
            "Jobs & Projects",
            '<span class="launch-pill launch-pill--grey"><i></i>Coming soon</span>',
            "Opportunities, posted by <span>the community.</span>",
            "Startups, MSMEs, institutions and partners post full-time roles, internships and project work on GCODE — "
            "and reach domain experts, interns and freshers directly.",
            btn(OPPS, "Notify me", "navy", True) + btn("#types", "What is coming", "line"),
            photo("assets/img/card-job.jpg", "A professional reviewing an opportunity"),
        ),
        section(
            head("Types", "Three kinds of opportunity")
            + cards([("Full-time jobs", "Roles at startups, MSMEs and growing companies across industries."),
                     ("Internships", 'Real projects with mentorship. <a href="internships.html">How GCODE internships work →</a>'),
                     ("Projects", "Short-term and contract work for experts, freshers and teams.")]), "", "types",
        ),
        section(
            '<div class="split">'
            + '<div class="split__col reveal"><h3>Looking for work?</h3><ul class="ticks">'
            + "".join(f"<li>{x}</li>" for x in ["Browse jobs, internships and projects in one place", "Apply with your GCODE profile", "Get noticed by founders and domain experts", "Grow with mentorship along the way"])
            + f'</ul><a class="btn btn--navy" href="{OPPS}">Notify me</a></div>'
            + '<div class="split__col split__col--alt reveal"><h3>Hiring or building?</h3><ul class="ticks">'
            + "".join(f"<li>{x}</li>" for x in ["Post a job, internship or project", "Reach domain experts, interns and freshers", "Find cost-effective talent for R&amp;D and projects", "Build a pipeline for future hires"])
            + f'</ul><a class="btn btn--red" href="{OPPS}">Notify me</a></div>'
            + "</div>"
            + '<p class="center muted reveal">Jobs, internships and projects are coming soon to GCODE.</p>',
            "sec--tint",
        ),
        related("opportunities.html"),
    ]),
)

# ---- Audience pages (content from gcode.in "GCODE for…" pages) ----
def audience(slug, crumb, h1, lead, img, img_alt, intro_title, intro, groups, starts, cta_title):
    start_links = "".join(
        f'<a class="rel reveal" href="{h}"><img src="assets/img/{ic}.png" alt="" /><span><b>{esc(l)}</b><small>{esc(d)}</small></span><i aria-hidden="true">→</i></a>'
        for h, l, d, ic in [o for o in OFFERINGS if o[0] in starts])
    PAGES[slug] = dict(
        title=f"GCODE for {crumb}",
        desc=lead,
        cta_title=cta_title,
        cta=btn(SIGNUP, "Join GCODE", "red", True) + btn("mailto:connect@gcode.in", "Talk to us", "white"),
        body="\n".join([
            page_hero(crumb, f"GCODE for {esc(crumb)}", h1, lead, btn(SIGNUP, "Join GCODE", "navy", True) + btn("#benefits", "See the benefits", "line"),
                      photo(img, img_alt, img.replace(".jpg", ".webp") if img.endswith(("hero.jpg", "belong.jpg")) else None)),
            section(f'<div class="intro reveal"><p class="chapter">Why GCODE</p><h2>{intro_title}</h2><p>{intro}</p></div>'),
            section(head("Benefits", f"Benefits for {esc(crumb)}", "How the GCODE community helps, area by area.") + benefit_groups(groups), "sec--tint", "benefits"),
            section(head("Start here", "Where to begin") + f'<div class="rels rels--4">{start_links}</div>'),
            related(slug),
        ]),
    )


audience(
    "for-startups.html", "Startups & MSMEs",
    "Expert guidance and fresh talent — <span>without heavy costs.</span>",
    "Domain experts and interns working together on your problems: deep industry knowledge plus fresh perspectives, for an innovative, cost-effective way to grow.",
    "assets/img/card-mentorship.jpg", "A mentor advising a founder",
    "The synergy of experts and interns",
    "Domain experts bring deep industry knowledge, strategic insights and experience to address complex challenges, while interns offer fresh perspectives, creativity and a willingness to experiment. Together they let a startup or MSME leverage expert guidance and youthful energy without heavy costs — building sustainable solutions, fostering mentorship and nurturing talent pipelines for future growth.",
    [("Access to industry expertise", ["Learn from established industry players to understand market trends and best practices.", "Gain insights into effective business strategies, operations and supply chain management."]),
     ("Intern support", ["Leverage enthusiastic interns for cost-effective human resources.", "Access fresh ideas, modern skill sets and technological proficiency from young talent."]),
     ("Mentorship from domain experts", ["Receive guidance on challenges such as product development, scaling or financial planning.", "Tap into professionals' experience on regulatory and compliance issues."]),
     ("Collaboration with startups", ["Explore partnerships to co-develop products or services.", "Learn from fellow startups and avoid common pitfalls."]),
     ("Networking", ["Connect with investors, potential clients and collaborators.", "Build strategic partnerships with corporates and other MSMEs."]),
     ("Shared resources", ["Utilise incubators, coworking spaces and shared R&amp;D facilities.", "Reduce costs by accessing shared resources across the community."]),
     ("Knowledge sharing", ["Participate in workshops, seminars and knowledge-exchange programs.", "Encourage cross-pollination of ideas between academia, startups and industry."]),
     ("Market access &amp; visibility", ["Gain exposure to larger customer bases through GCODE-backed platforms and events.", "Showcase products and services at trade fairs, exhibitions and corporate networks."]),
     ("Funding &amp; investment", ["Improve your chances of funding through GCODE-backed pitch events and investor meets.", "Access grants, subsidies or loans through institutional collaborations."]),
     ("Government &amp; institutional support", ["Leverage GCODE-backed connections to access government schemes and incentives.", "Benefit from partnerships with academic institutions for research and innovation."]),
     ("Problem-solving support", ["Access diverse expertise to tackle technical, operational or strategic challenges swiftly.", "Build a community-driven support system for continuous growth."]),
     ("Credibility", ["Association with GCODE enhances brand trust and market credibility.", "Make it easier to partner with larger corporates or secure key clients."])],
    ["advisory.html", "internships.html", "opportunities.html", "events.html"],
    "Build smarter with the right people around you.",
)

audience(
    "for-institutions.html", "Institutions",
    "Bridge academia and <span>industry.</span>",
    "Bring cutting-edge industry knowledge, real-world projects and entrepreneurial insight to students and faculty — and produce industry-ready graduates.",
    "assets/img/card-lecture.jpg", "An expert lecturing students",
    "From classroom to career",
    "An institute or college can benefit immensely from startups and domain experts. By leveraging their interns, colleges create a bridge between academia and industry — students work on live startup projects and gain hands-on experience, while startups access fresh perspectives and talent. Such partnerships produce industry-ready graduates while fostering innovation and research on campus.",
    [("Industry–academia collaboration", ["Facilitates real-world problem-solving through collaborative research projects.", "Ensures academic programs stay relevant to industry trends and needs."]),
     ("Internships &amp; placements", ["Provides students with hands-on experience and exposure to diverse work environments.", "Creates a talent pipeline for industries, improving placement rates."]),
     ("Skill development", ["Workshops, seminars and training sessions led by corporate and startup experts.", "Skills in emerging technologies and entrepreneurial thinking."]),
     ("Funding &amp; resources", ["Collaborations with startups and MSMEs can attract funding for innovative research.", "Leverage industry resources, including labs, equipment and mentorship."]),
     ("Innovation &amp; entrepreneurship", ["Encourage students and faculty to develop startups within incubation centres.", "Foster a culture of innovation through hackathons and business plan competitions."]),
     ("Knowledge exchange", ["Joint academic and technical programs with other institutes and industries.", "Stronger professional networks for students, faculty and researchers."]),
     ("Support for MSMEs", ["Give MSMEs access to research insights and skilled interns for growth.", "Build a feedback loop to adapt curricula to MSME needs."]),
     ("Faculty development", ["Faculty participate in industry projects, workshops and training.", "Keep faculty updated with cutting-edge trends and practical applications."]),
     ("Global collaboration &amp; prestige", ["Position the institution as a hub for innovation and interdisciplinary collaboration.", "Enhance reputation and attract top students and faculty."]),
     ("Economic &amp; social impact", ["Drive local and regional growth by empowering startups and MSMEs.", "Contribute to society through applied research and community engagement."])],
    ["guest-lectures.html", "internships.html", "events.html", "advisory.html"],
    "Make your campus the bridge to industry.",
)

audience(
    "for-experts.html", "Domain Experts",
    "Your experience, <span>put to work.</span>",
    "Mentor young talent, help transform startups, MSMEs and institutes, and open doors to co-founding roles, consulting gigs and investments.",
    "assets/img/hero.jpg", "A senior expert mentoring interns and a founder",
    "Stay relevant. Grow your influence.",
    "By mentoring and collaborating with young talent and innovative teams, experts gain fresh perspectives, expand their professional network and stay current on emerging trends and technologies. It builds your reputation as a thought leader and opens doors to future opportunities — keeping your career dynamic, relevant and future-proof.",
    [("Diverse perspectives", ["Gain insights from startups' innovative approaches and MSMEs' niche expertise.", "Leverage academic inputs for cutting-edge research and frameworks."]),
     ("Networking", ["Build strategic relationships to collaborate on industry-wide challenges.", "Connect with aspiring interns and mentor future talent."]),
     ("Innovation", ["Collaborate with startups to pilot new technologies or solutions.", "Co-create advanced tools, techniques or methodologies with institutes."]),
     ("Resource sharing", ["Access shared resources like incubators, labs and mentorship programs.", "Partner with MSMEs for cost-effective production, distribution or services."]),
     ("Talent development", ["Work with interns to gain fresh ideas while grooming the next generation.", "Identify potential hires from a pool of motivated individuals."]),
     ("Market insights", ["Stay updated on emerging trends via startups and MSMEs on the ground.", "Access industry reports and analytics through collaborations."]),
     ("Continuous learning", ["Participate in workshops, seminars and courses.", "Exposure to new technologies and methodologies."]),
     ("Collaborative problem-solving", ["Tackle real-world challenges with multiple stakeholders.", "Benefit from multidisciplinary solutions to complex issues."]),
     ("Recognition &amp; thought leadership", ["Contribute as a mentor or advisor and enhance your reputation.", "Publish joint papers or lead collaborative projects."]),
     ("Funding &amp; earnings", ["Access funding opportunities via partnerships or startup investments.", 'Offer paid 1:1 sessions on <a href="advisory.html">GCODE Advisory</a>.']),
     ("Community impact", ["Drive socially impactful projects with institutes and startups.", "Foster innovation that addresses local and global challenges."])],
    ["advisory.html", "guest-lectures.html", "events.html", "opportunities.html"],
    "Pass on what you know — and grow while you do.",
)

audience(
    "for-interns.html", "Interns & Freshers",
    "Real-world experience, <span>faster.</span>",
    "Learn directly from seasoned professionals, work on real problems and build the skills and network that set you apart.",
    "assets/img/card-internship.jpg", "Interns working together",
    "Accelerate your learning curve",
    "Working within GCODE — alongside industry domain experts, enabling partners, startups, scaleups, MSMEs and institutes — gives you exposure to diverse perspectives, cutting-edge innovation and real-world problem-solving. You build adaptability, networking and entrepreneurial thinking, and the connections and experience you gain lay a strong foundation for your career.",
    [("Diverse perspectives", ["Insights from industry veterans, startup innovators and academic researchers.", "Understand different approaches to problem-solving across sectors."]),
     ("Mentorship", ["Guidance from industry and academic leaders with years of expertise.", "Tailored advice to align career aspirations with market demand."]),
     ("Networking", ["Build relationships with domain experts, founders and academic mentors.", "Expand career opportunities across diverse industries."]),
     ("Skill development", ["Develop technical, managerial and soft skills by working with professionals in many roles."]),
     ("Problem-solving", ["Collaborate on real-world internship projects with startups and MSMEs.", "Apply theoretical knowledge to practical scenarios."]),
     ("Business dynamics", ["Observe how MSMEs balance resources, innovation and growth.", "Study the operational intricacies of scaling businesses."]),
     ("Research &amp; innovation", ["Collaborate with institutes on cutting-edge research projects.", "Contribute to innovative solutions for real-world problems."]),
     ("Career edge", ["Stand out in the job market with practical, multi-faceted experience.", "Showcase adaptability, cross-domain knowledge and networking skills."])],
    ["internships.html", "events.html", "advisory.html", "opportunities.html"],
    "Start building your career today.",
)

audience(
    "for-partners.html", "Partners",
    "Connect and accelerate <span>the community.</span>",
    "Incubators, accelerators, industry associations, financial institutions and skill-development organisations drive growth, innovation and sustainable development across GCODE.",
    "assets/img/card-training.jpg", "A training session in progress",
    "Connectors and accelerators",
    "Tech and non-tech enabling partners play a pivotal role across industry, startups, MSMEs, interns, domain experts and academic institutions — fostering innovation, providing access to funding, infrastructure and mentorship, facilitating collaborations, enabling skill development and advocating for favourable policies. In return, partners unlock new business opportunities in one of India's most vibrant collaboration networks.",
    [("Diverse talent pool", ["Engage interns to build affordable talent pipelines for projects, R&amp;D and innovation.", "Partner with academic institutions for research and training programs."]),
     ("Startup &amp; MSME collaboration", ["Enter niche markets with innovative startup solutions.", "Co-develop products or services to accelerate go-to-market.", "Provide tech solutions that help MSMEs scale."]),
     ("Cross-domain expertise", ["Leverage corporate domain expertise to enhance solutions or train teams.", "Run joint workshops and webinars to attract new clients and partners."]),
     ("Innovation &amp; R&amp;D", ["Create or manage incubators and accelerators with early access to disruptive ideas.", "Showcase technologies that address industry challenges."]),
     ("Ecosystem building", ["Engage in forums, conferences and GCODE-driven events.", "Form alliances with other partners to share resources and expand influence."]),
     ("New revenue streams", ["Offer tailored tech or non-tech solutions to startups, MSMEs and corporates.", "Provide training and certifications aligned to industry needs."]),
     ("Sustainability &amp; CSR", ["Collaborate on social-impact areas like green tech or rural development.", "Strengthen your CSR profile by supporting emerging sectors."]),
     ("Data-driven insight", ["Offer analytics and reporting tools that help members decide better.", "Build digital platforms that connect community members."]),
     ("Government &amp; policy alignment", ["Tap into government-backed programs that foster innovation and growth.", "Work with institutes and experts to shape beneficial policy frameworks."])],
    ["events.html", "internships.html", "advisory.html", "guest-lectures.html"],
    "Accelerate innovation with GCODE.",
)


# ---------------------------------------------------------------- write
def main():
    for slug, p in PAGES.items():
        html = page(slug, p["title"], p["desc"], p["body"], p["cta_title"], p["cta"], p.get("og", "assets/img/hero.jpg"))
        (ROOT / slug).write_text(html, encoding="utf-8")
        print("wrote", slug)

    # Sync index.html: shared header + footer grid, local links, asset version
    idx = (ROOT / "index.html").read_text(encoding="utf-8")
    idx = re.sub(r'<header class="nav" id="nav">.*?</header>', header("index.html"), idx, count=1, flags=re.S)
    idx = re.sub(r'<div class="footer__grid">.*?(?=<p class="footer__giant")', footer_grid(), idx, count=1, flags=re.S)
    repl = {
        f"{APP}/gcode-for-startups-msmes": "for-startups.html",
        f"{APP}/gcode-for-institutes": "for-institutions.html",
        f"{APP}/gcode-for-domain-experts": "for-experts.html",
        f"{APP}/gcode-for-interns-freshers": "for-interns.html",
        f"{APP}/gcode-for-partners": "for-partners.html",
    }
    for a, b in repl.items():
        idx = idx.replace(a, b)
    frame_map = {"card-internship": "internships.html", "card-mentorship": "advisory.html", "card-lecture": "guest-lectures.html",
                 "card-job": "opportunities.html", "card-training": "events.html"}
    for img, href in frame_map.items():
        idx = re.sub(r'(<a class="frame reveal" href=")[^"]*(">\s*<div class="frame__img"><img src="assets/img/' + img + r')', r"\g<1>" + href + r"\g<2>", idx)
    idx = re.sub(r'<a class="app app--events reveal" href="[^"]*"', '<a class="app app--events reveal" href="events.html"', idx)
    idx = re.sub(r'<a class="app app--advisory reveal" href="[^"]*"', '<a class="app app--advisory reveal" href="advisory.html"', idx)
    idx = re.sub(r"styles\.css\?v=\d+", f"styles.css?v={V}", idx)
    idx = re.sub(r"script\.js\?v=\d+", f"script.js?v={V}", idx)
    (ROOT / "index.html").write_text(idx, encoding="utf-8")
    print("synced index.html")


if __name__ == "__main__":
    main()
