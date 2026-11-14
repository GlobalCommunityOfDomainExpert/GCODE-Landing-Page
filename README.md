# GCODE landing site (Next.js)

Next.js 16 App Router + TypeScript + Tailwind CSS v4. Every page is statically prerendered.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the build
```

## Structure

```
app/                      routes (one folder per page)
  layout.tsx              <html>, fonts, shared header, "coming soon" dialog, scroll reveal
  page.tsx                home
  advisory/ events/ internships/ guest-lectures/ opportunities/
  [audience]/page.tsx     the five "GCODE for …" pages, generated from data/audiences.tsx
  globals.css             Tailwind entry: brand tokens (@theme), base styles, keyframes, custom variants
components/
  ui/                     reusable building blocks — import from "@/components/ui"
                          Button (+ buttonClass), Section, SectionHead, Chapter, Kicker, PageHero, Actions,
                          Feature, Cards, Formats, StepsRow, FactBar, BenefitGroups, Split/SplitCol, Faq,
                          Related, LinkCard(Grid), Photo, BrowserFrame, PhoneFrame, LaunchPill, Ticks
  layout/                 Header, Footer, SubPage (inner-page shell + CTA), SoonDialog, ScrollReveal
  home/                   home-page sections (Hero, MatchCard, GapMap, HowItWorks, Offerings, …)
  advisory/mocks.tsx      Advisory UI illustrations (directory card, calendar, checkout, …)
  events/EventCard.tsx    event tile + grid
  AudiencePage.tsx        template for the audience pages
data/                     page content kept out of the markup (audiences, events, home)
lib/site.ts               links + nav data (OFFERINGS, AUDIENCES) shared by header, footer, related links
lib/cn.ts                 cn(...) — joins class names and resolves Tailwind conflicts (tailwind-merge)
lib/motion.ts             NEXT_PUBLIC_DISABLE_ANIMATIONS switch
public/assets/            images
_legacy/                  the previous static HTML site and its Python build script (reference only)
```

## Common edits

- **Nav / footer links** — `lib/site.ts`. Header, footer and "More ways to get involved" all read from it.
- **Audience page copy** — `data/audiences.tsx`. Add an entry there and to `AUDIENCES` in `lib/site.ts` to create a new one.
- **Events lists** — `data/events.ts`. Images are read from `public/assets/events/ev-{id}.webp`.
- **New inner page** — create `app/<slug>/page.tsx`, wrap it in `<SubPage ctaTitle cta>`, and compose it from `@/components/ui`.
- **"Coming soon" links** — link to `#soon-advisory` or `#soon-opps` (constants `ADVISORY`, `OPPS`); `SoonDialog` opens instead of navigating.
- **Scroll fade-in** — add `reveal` to the element's classes. Don't put `reveal` on an element whose `className` React changes after mount (the change would drop the `is-in` class).
- **Turn off animations** (e.g. for annotation tools) — set `NEXT_PUBLIC_DISABLE_ANIMATIONS=true` in `.env.local` and restart the dev server.

## Styling (Tailwind v4)

- **Brand tokens** live in `@theme` in `app/globals.css`: colours (`navy`, `navy-2`, `navy-deep`, `red`, `red-soft`, `pink`, `green`, `ink`, `ink-2`, `page`, `card`, `line`, `line-2`), fonts (`font-display`, `font-sans`), `ease-brand`, `rounded-card`. Use them as normal utilities: `bg-navy text-ink-2 border-line`.
- **Breakpoints** — use `upto-960:`, `upto-720:` etc. They apply at that width *and below*, like the original `max-width` media queries. (Tailwind's own `max-[960px]:` stops 1px short.) Available: 1080, 1024, 960, 900, 880, 860, 720, 640, 600, 560, 480, 420, 400.
- **Container** — `wrap` (max 1200px, 16/28px side padding).
- **Section backgrounds** — `<Section tone="tint">` / `<Section tone="dark">` / `<Section tight>`. Cards inside adapt with `group-data-[tone=tint]/sec:` and `group-data-[tone=dark]/sec:` classes.
- **Overriding a component's classes** — components that take `className` merge it with `cn()`, so `<Button className="rounded-full">` replaces the default radius.
- Write class names out in full. Tailwind only generates classes it can see in the source, so don't build them from variables (`` `upto-${bp}:hidden` `` won't work).

URLs dropped the `.html` suffix (`/events`, not `/events.html`); `next.config.ts` redirects the old URLs.
