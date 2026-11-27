# GCODE's Official Landing Page

Marketing site for GCODE (Global Community of Domain Experts), with its own sign-in and sign-up.
Built with Next.js 16 (App Router), React 19 and Tailwind CSS v4.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000 (or: npx next dev -p 3003)
```

Other scripts: `npm run build`, `npm start`, `npm run typecheck`.

## Environment

| Variable | Where | Purpose |
|---|---|---|
| `ORDS_BASE_URL` | `.env.local` | ORDS base for the shared `AUTH_PKG` (same backend as GCODE Advisory and Events). Server-only. |
| `AUTH_SECRET` | `.env.local` | Signs the short-lived sign-up cookie. 32+ random characters. |
| `NEXT_PUBLIC_SITE_URL` | `.env.local` | Public origin of this site. Used for the request origin check and password-reset links. |
| `NEXT_PUBLIC_DISABLE_ANIMATIONS` | `.env` | `true` turns off all animations (handy for screenshots). |
| `DISABLE_RATE_LIMIT` | `.env.local` | `true` skips auth rate limits in local dev only. |

`.env.local` is git-ignored. The site needs a Node server (`next start`), not static hosting, because of the auth API routes.

### Vercel

Set `ORDS_BASE_URL` and `AUTH_SECRET` for Production and Preview, and `NEXT_PUBLIC_SITE_URL` for Production only.
Preview links change on every push, so previews use Vercel's own URLs instead: the auth API accepts the deployment,
branch and production URLs Vercel provides, and reset emails link to the stable branch URL.
`ORDS_BASE_URL` must be reachable from Vercel (the cloud ORDS, not `localhost`).

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about-advisory`, `/about-events` | GCODE Advisory and GCODE Events offerings |
| `/advisory`, `/events` | Proxied to the Advisory and Events apps (rewrites in `next.config.ts`) |
| `/for-startups`, `/for-institutions`, `/for-experts`, `/for-interns`, `/for-partners` | Audience pages |
| `/internships`, `/guest-lectures`, `/opportunities` | Upcoming offerings |
| `/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password` | Full-page auth |
| `/account` | Landing page after sign-in |

## Project layout

```
app/(site)/        marketing pages, with the site header
app/(auth)/        sign-in / sign-up pages, own full-page layout
app/api/auth/      auth routes; call ORDS server-side, set httpOnly cookies
components/        layout, home sections, UI kit, Advisory/Events mock-ups
data/              page copy (home, audiences)
lib/site.ts        URLs, nav items, shared constants
lib/server/        server-only auth helpers (ORDS client, session, rate limit)
lib/auth/          shared validators and password rules
```

## Accounts

One GCODE account works across this site, GCODE Advisory and GCODE Events: all three call the same `AUTH_PKG`.
Each site keeps its own session cookie, so people sign in on each app with the same email and password.
