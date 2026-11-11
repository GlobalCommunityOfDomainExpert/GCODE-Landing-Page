# GCODE landing site (Next.js)

Next.js 16 App Router + TypeScript. Every page is statically prerendered.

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
  globals.css             site stylesheet (was styles.css)
components/
  ui/                     reusable building blocks — import from "@/components/ui"
                          Button, Section, SectionHead, PageHero, Feature, Cards, Formats,
                          StepsRow, FactBar, BenefitGroups, Split/SplitCol, Faq, Related,
                          LinkCard(Grid), Photo, BrowserFrame, PhoneFrame, LaunchPill, Ticks
  layout/                 Header, Footer, SubPage (inner-page shell + CTA), SoonDialog, ScrollReveal
  home/                   home-page sections (Hero, MatchCard, GapMap, HowItWorks, Offerings, …)
  advisory/mocks.tsx      Advisory UI illustrations (directory card, calendar, checkout, …)
  events/EventCard.tsx    event tile + grid
  AudiencePage.tsx        template for the audience pages
data/                     page content kept out of the markup (audiences, events, home)
lib/site.ts               links + nav data (OFFERINGS, AUDIENCES) shared by header, footer, related links
public/assets/            images
_legacy/                  the previous static HTML site and its Python build script (reference only)
```

## Common edits

- **Nav / footer links** — `lib/site.ts`. Header, footer and "More ways to get involved" all read from it.
- **Audience page copy** — `data/audiences.tsx`. Add an entry there and to `AUDIENCES` in `lib/site.ts` to create a new one.
- **Events lists** — `data/events.ts`. Images are read from `public/assets/events/ev-{id}.webp`.
- **New inner page** — create `app/<slug>/page.tsx`, wrap it in `<SubPage ctaTitle cta>`, and compose it from `@/components/ui`.
- **"Coming soon" links** — link to `#soon-advisory` or `#soon-opps` (constants `ADVISORY`, `OPPS`); `SoonDialog` opens instead of navigating.
- **Scroll fade-in** — add `className="reveal"`. Don't put `reveal` on an element whose `className` React changes after mount (the change would drop the `is-in` class).

URLs dropped the `.html` suffix (`/events`, not `/events.html`); `next.config.ts` redirects the old URLs.
