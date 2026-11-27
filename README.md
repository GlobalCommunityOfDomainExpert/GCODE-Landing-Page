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
| `EVENTS_API_URL` | `.env.local` | GCODE Events app origin. Its `/api/v1/auth/*` owns accounts; called server-side only. |
| `AUTH_SECRET` | `.env.local` | Signs the short-lived sign-up cookie. 32+ random characters. |
| `NEXT_PUBLIC_SITE_URL` | `.env.local` | Public origin of this site, for the request origin check. Optional on Vercel. |
| `NEXT_PUBLIC_DISABLE_ANIMATIONS` | `.env` | `true` turns off all animations (handy for screenshots). |
| `DISABLE_RATE_LIMIT` | `.env.local` | `true` skips auth rate limits in local dev only. |

`.env.local` is git-ignored. The site needs a Node server (`next start`), not static hosting, because of the auth API routes.

### Vercel

Set `EVENTS_API_URL` and `AUTH_SECRET` for Production and Preview. `NEXT_PUBLIC_SITE_URL` is optional: preview links
change on every push, so the auth API accepts the deployment, branch and production URLs Vercel provides.
The Events deployment must not sit behind Vercel Deployment Protection, or every call is redirected to a login page.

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
app/api/auth/      auth routes; forward to the Events auth API, set httpOnly cookies
components/        layout, home sections, UI kit, Advisory/Events mock-ups
data/              page copy (home, audiences)
lib/site.ts        URLs, nav items, shared constants
lib/server/        server-only auth helpers (Events API client, session, rate limit)
lib/auth/          shared validators and password rules
```

## Accounts

Accounts live in GCODE Events. This site never touches the database: its `/api/auth/*` routes call the Events
`/api/v1/auth/*` API from the server and keep the Events session JWT in an httpOnly `gcode_session` cookie, the same
name Events uses, so the Events app proxied under `/events` shares the sign-in. Password-reset emails come from Events
and link to its own reset page.
