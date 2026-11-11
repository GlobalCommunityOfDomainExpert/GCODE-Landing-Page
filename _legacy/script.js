(() => {
  // Nav border once the page scrolls
  const nav = document.getElementById("nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const burger = document.getElementById("burger");
  const links = document.getElementById("navLinks");
  const setMenu = (open) => {
    links.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => setMenu(!links.classList.contains("is-open")));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  // Nav dropdowns: click/keyboard toggle (hover handled in CSS on desktop)
  const dds = Array.from(document.querySelectorAll(".dd"));
  dds.forEach((dd) => {
    const b = dd.querySelector(".dd__btn");
    b.addEventListener("click", () => {
      const open = !dd.classList.contains("is-open");
      dds.forEach((o) => { o.classList.remove("is-open"); o.querySelector(".dd__btn").setAttribute("aria-expanded", "false"); });
      dd.classList.toggle("is-open", open);
      b.setAttribute("aria-expanded", String(open));
    });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".dd")) dds.forEach((o) => { o.classList.remove("is-open"); o.querySelector(".dd__btn").setAttribute("aria-expanded", "false"); });
  });

  // Reveal on scroll, staggered among siblings
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const sibs = Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal"));
        el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 6) * 70}ms`;
        el.classList.add("is-in");
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("is-in"));
  }

  // FAQ: keep one answer open at a time
  const faqs = document.querySelectorAll(".faq details");
  faqs.forEach((d) => d.addEventListener("toggle", () => {
    if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
  }));

  // Reading progress bar
  const bar = document.getElementById("progressBar");
  const setProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  setProgress();
  window.addEventListener("scroll", setProgress, { passive: true });
  window.addEventListener("resize", setProgress);

  // How-it-works: highlight the step nearest the middle of the viewport
  const steps = Array.from(document.querySelectorAll(".step"));
  if (steps.length && "IntersectionObserver" in window) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) steps.forEach((s) => s.classList.toggle("is-active", s === e.target));
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    steps.forEach((s) => so.observe(s));
    steps[0].classList.add("is-active");
  }

  // Sticky join bar: visible after the hero, hidden once the footer chooser is on screen
  const dock = document.getElementById("dock");
  const hero = document.getElementById("top");
  const footer = document.getElementById("footer");
  if (dock && "IntersectionObserver" in window) {
    let pastHero = false, atFooter = false;
    const update = () => {
      const on = pastHero && !atFooter;
      dock.classList.toggle("is-on", on);
      dock.setAttribute("aria-hidden", String(!on));
      dock.querySelector("a").tabIndex = on ? 0 : -1;
    };
    new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; update(); }, { threshold: 0.05 }).observe(hero);
    new IntersectionObserver(([e]) => { atFooter = e.isIntersecting; update(); }).observe(footer);
  }

  // Hero "I'm a ___" match card: cycles through member groups
  const match = document.getElementById("match");
  if (match) {
    const SIGNUP = "https://www.gcode.in/ords/r/gcode2/gcode/sign-up";
    const icon = (n) => `assets/img/home-${n}.png`;
    const roles = [
      { role: "a founder", cta: "Join as a founder", items: [
        ["domain-experts", "Mentors for product, scaling &amp; compliance"],
        ["interns", "Interns with fresh, modern skills"],
        ["partners", "Pitch events &amp; investor meets"]] },
      { role: "an intern", cta: "Join as an intern", items: [
        ["startups", "Internships on live startup projects"],
        ["domain-experts", "Mentors from industry &amp; academia"],
        ["institutions", "Hackathons, ideathons &amp; workshops"]] },
      { role: "an expert", cta: "Join as an expert", items: [
        ["interns", "Interns &amp; founders to mentor"],
        ["startups", "Paid 1:1 sessions on GCODE Advisory"],
        ["partners", "Consulting, co-founding &amp; investing"]] },
      { role: "an institution", cta: "Join as an institution", items: [
        ["domain-experts", "Guest lectures by practitioners"],
        ["startups", "Live projects for your students"],
        ["interns", "Internship &amp; placement pipelines"]] },
      { role: "a partner", cta: "Join as a partner", items: [
        ["startups", "Startups &amp; MSMEs to co-build with"],
        ["interns", "An affordable talent pipeline"],
        ["domain-experts", "Joint workshops with industry experts"]] },
    ];
    const roleEl = document.getElementById("matchRole");
    const listEl = document.getElementById("matchList");
    const ctaEl = document.getElementById("matchCta");
    const dots = Array.from(match.querySelectorAll(".match__dots button"));
    const MS = 3800;
    match.style.setProperty("--match-ms", `${MS}ms`);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0, timer = null, paused = false;

    const render = (n) => {
      i = n;
      match.classList.add("is-swapping");
      setTimeout(() => {
        const r = roles[n];
        roleEl.textContent = r.role;
        listEl.innerHTML = r.items.map(([ic, t]) => `<li><img src="${icon(ic)}" alt="" />${t}</li>`).join("");
        ctaEl.innerHTML = `${r.cta} <span aria-hidden="true">→</span>`;
        ctaEl.href = SIGNUP;
        dots.forEach((d, k) => {
          d.classList.remove("is-on");
          d.setAttribute("aria-selected", String(k === n));
        });
        void match.offsetWidth; // restart the dot fill animation
        dots[n].classList.add("is-on");
        match.classList.remove("is-swapping");
      }, 220);
    };
    const schedule = () => {
      clearTimeout(timer);
      if (reduce || paused) return;
      timer = setTimeout(() => { render((i + 1) % roles.length); schedule(); }, MS);
    };
    dots.forEach((d, k) => d.addEventListener("click", () => { render(k); schedule(); }));
    const pause = (p) => { paused = p; match.classList.toggle("is-paused", p); schedule(); };
    match.addEventListener("mouseenter", () => pause(true));
    match.addEventListener("mouseleave", () => pause(false));
    match.addEventListener("focusin", () => pause(true));
    match.addEventListener("focusout", () => pause(false));
    // Only rotate while the hero is visible
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { if (e.isIntersecting) schedule(); else clearTimeout(timer); }).observe(match);
    } else schedule();
  }

  // 01 The gap: interactive ecosystem map (without / with GCODE)
  const gmap = document.getElementById("gmap");
  if (gmap) {
    const sec = document.getElementById("gap");
    const P = { experts: [250, 65], startups: [426, 193], institutions: [359, 400], interns: [141, 400], partners: [74, 193] };
    // Each story is told in that group's own voice, start to finish.
    const D = {
      interns: { p: "I", quote: "“I know the theory. Nobody will let me practise.”",
        has: "Fresh perspectives, creativity and the energy to learn fast", need: "Real projects and people who've done it before",
        off: "Internships are short, guidance is thin and most doors stay shut.",
        on: "I work on live startup projects, with domain experts as my mentors.", from: ["startups", "experts"] },
      startups: { p: "We", quote: "“We need senior expertise we can't afford full-time.”",
        has: "Real problems worth solving — and the drive to grow", need: "Senior guidance, affordable talent and access to funding",
        off: "We make the hardest calls alone, long before we can afford senior hires.",
        on: "We book experts when we need them, bring in interns with modern skills and meet partners at pitch events.", from: ["experts", "interns", "partners"] },
      institutions: { p: "We", quote: "“Our programs need to keep pace with industry.”",
        has: "Students, faculty and research", need: "Industry exposure, live projects and placements",
        off: "Our curriculum drifts away from what employers actually need.",
        on: "Practitioners teach on our campus, students work on live startup projects and placements follow.", from: ["experts", "startups"] },
      experts: { p: "I", quote: "“Decades of experience — and nowhere to put it to work.”",
        has: "Deep industry knowledge and hard-won judgement", need: "People to mentor and ventures worth backing",
        off: "My experience sits idle while the next generation figures it out alone.",
        on: "I mentor interns and founders, run paid 1:1 sessions and lecture on campus.", from: ["interns", "startups", "institutions"] },
      partners: { p: "We", quote: "“We want to back the right startups and talent.”",
        has: "Funding, infrastructure and programs", need: "Startups to accelerate and talent to train",
        off: "Finding and vetting the people worth investing in is slow and hit-and-miss.",
        on: "We get a steady pipeline of startups, MSMEs and interns — and experts to co-run our programs.", from: ["startups", "interns", "experts"] },
    };
    const linksG = document.getElementById("gLinks");
    const nodes = Array.from(gmap.querySelectorAll(".gnode"));
    const tabs = Array.from(document.querySelectorAll(".gp"));
    const sw = document.getElementById("gSwitch");
    const detail = document.getElementById("gdetail");
    const $ = (id) => document.getElementById(id);
    const NS = "http://www.w3.org/2000/svg";
    let state = "off", sel = "interns", touched = false, cycle = null;

    const draw = () => {
      linksG.innerHTML = "";
      const [ax, ay] = P[sel];
      D[sel].from.forEach((k) => {
        const [bx, by] = P[k];
        const path = document.createElementNS(NS, "path");
        if (state === "on") {
          path.setAttribute("d", `M${ax},${ay} Q250,250 ${bx},${by}`);
          path.setAttribute("class", "glink glink--on");
        } else {
          // Direct attempt that never connects: dotted line broken by an ✕ in the middle
          path.setAttribute("d", `M${ax},${ay} L${bx},${by}`);
          path.setAttribute("class", "glink glink--off");
          const g = document.createElementNS(NS, "g");
          g.setAttribute("class", "gx");
          const mx = (ax + bx) / 2, my = (ay + by) / 2;
          g.innerHTML = `<circle cx="${mx}" cy="${my}" r="11"/><text x="${mx}" y="${my}">✕</text>`;
          linksG.appendChild(path);
          linksG.appendChild(g);
          return;
        }
        linksG.appendChild(path);
      });
      gmap.querySelectorAll(".spoke-on").forEach((l) => l.classList.toggle("is-hot", l.dataset.k === sel || D[sel].from.includes(l.dataset.k)));
      nodes.forEach((n) => {
        n.classList.toggle("is-sel", n.dataset.k === sel);
        n.classList.toggle("is-match", D[sel].from.includes(n.dataset.k));
      });
    };
    const text = () => {
      detail.classList.add("is-swap");
      setTimeout(() => {
        const d = D[sel];
        $("gQuote").textContent = d.quote;
        $("gHasLabel").textContent = `${d.p} bring`;
        $("gNeedLabel").textContent = `${d.p} need`;
        $("gHas").textContent = d.has;
        $("gNeed").textContent = d.need;
        $("gFixLabel").textContent = state === "on" ? "With GCODE" : "Without GCODE";
        $("gFix").textContent = state === "on" ? d.on : d.off;
        detail.classList.remove("is-swap");
      }, 180);
    };
    const setState = (s) => {
      state = s;
      gmap.dataset.state = s;
      sec.classList.toggle("gmap-on", s === "on");
      sw.setAttribute("aria-checked", String(s === "on"));
      $("gCap").textContent = s === "on" ? "One community. Every need has a match." : "Five groups, working in silos.";
      draw(); text();
    };
    const setSel = (k) => {
      sel = k;
      tabs.forEach((t) => { const on = t.dataset.k === k; t.classList.toggle("is-on", on); t.setAttribute("aria-selected", String(on)); });
      draw(); text();
    };
    const stop = () => { touched = true; clearInterval(cycle); };
    sw.addEventListener("click", () => { stop(); setState(state === "on" ? "off" : "on"); });
    tabs.forEach((t) => t.addEventListener("click", () => { stop(); setSel(t.dataset.k); }));
    nodes.forEach((n) => n.addEventListener("click", () => { stop(); setSel(n.dataset.k); }));
    draw();

    // On first view: show the silos, then switch GCODE on and gently cycle groups until the visitor interacts
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ("IntersectionObserver" in window && !reduce) {
      const order = ["interns", "startups", "institutions", "experts", "partners"];
      let started = false;
      new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) { clearInterval(cycle); return; }
        if (touched) return;
        if (!started) {
          started = true;
          setTimeout(() => { if (!touched) setState("on"); }, 2600);
        }
        clearInterval(cycle);
        cycle = setInterval(() => { if (!touched && state === "on") setSel(order[(order.indexOf(sel) + 1) % order.length]); }, 4200);
      }, { threshold: 0.45 }).observe(gmap);
    }
  }

  // "Coming soon" dialog for unreleased products (#soon-advisory, #soon-opps)
  const SOON = {
    advisory: {
      tag: '<span class="launch-pill"><i></i>Launching end of November 2026</span>',
      title: "GCODE Advisory is almost here",
      body: "1:1 video sessions with domain experts — discovery, booking, payments and the call itself, all in one place. The platform is built and launches at the end of this month.",
      subject: "Notify me when GCODE Advisory launches",
    },
    opps: {
      tag: '<span class="launch-pill launch-pill--grey"><i></i>Coming soon</span>',
      title: "Internships, jobs & projects are coming soon",
      body: "We're building a better way to post and find opportunities across the GCODE community. Leave your email and we'll tell you when it opens.",
      subject: "Notify me when GCODE internships and jobs open",
    },
  };
  let soonEl = null, lastFocus = null;
  const closeSoon = () => {
    if (!soonEl) return;
    soonEl.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  };
  const openSoon = (key) => {
    const c = SOON[key];
    if (!c) return;
    if (!soonEl) {
      soonEl = document.createElement("div");
      soonEl.className = "soon";
      soonEl.setAttribute("role", "dialog");
      soonEl.setAttribute("aria-modal", "true");
      soonEl.setAttribute("aria-labelledby", "soonTitle");
      soonEl.addEventListener("click", (e) => { if (e.target === soonEl || e.target.closest(".soon__x")) closeSoon(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSoon(); });
      document.body.appendChild(soonEl);
    }
    soonEl.innerHTML = `<div class="soon__box">
        <button class="soon__x" type="button" aria-label="Close">×</button>
        <div class="soon__tag">${c.tag}</div>
        <h3 id="soonTitle">${c.title}</h3>
        <p>${c.body}</p>
        <div class="soon__actions">
          <a class="btn btn--navy" href="mailto:connect@gcode.in?subject=${encodeURIComponent(c.subject)}">Notify me</a>
          <a class="btn btn--line" href="https://events.gcode.in/events">Explore events</a>
        </div>
      </div>`;
    lastFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => {
      soonEl.classList.add("is-open");
      soonEl.querySelector(".soon__x").focus();
    });
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#soon-"]');
    if (!a) return;
    e.preventDefault();
    openSoon(a.getAttribute("href").slice(6));
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
