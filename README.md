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
| `DB_USER`, `DB_PASSWORD`, `DB_CONNECT_STRING` | `.env.local` | Oracle connection, same as the Events app. |
| `DB_WALLET_DIR` or `DB_WALLET_PEM_BASE64`, `DB_WALLET_PASSWORD` | `.env.local` | Autonomous DB wallet (base64 PEM on Vercel). |
| `AUTH_SECRET` | `.env.local` | Signs the `gcode_session` JWT. Same value as Events, so one session works on both. |
| `APP_URL` | `.env.local` | Origin for password-reset links. Defaults to the request's origin. |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | `.env.local` | The "Continue with Google" button and `/api/v1/auth/google`. Unset: no Google button. The site's origin must be under Authorized JavaScript origins for this Client ID; the client secret is not used. |
| `NEXT_PUBLIC_DISABLE_ANIMATIONS` | `.env` | `true` turns off all animations (handy for screenshots). |

`.env.local` is git-ignored. The site needs a Node server (`next start`), not static hosting, because of the auth API
routes. On Vercel, set the same variables for Production and Preview.

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/about-advisory`, `/about-events`, `/solution-architecture` | Offerings: GCODE Advisory, GCODE Events, Solution Architecture |
| `/advisory`, `/events` | Proxied to the Advisory and Events apps (`proxy.ts`) |
| `/for-startups`, `/for-institutions`, `/for-experts`, `/for-interns`, `/for-partners`, `/for-investors` | Audience pages |
| `/internships`, `/guest-lectures`, `/opportunities` | Upcoming offerings |
| `/sign-in`, `/sign-up`, `/forgot-password`, `/reset-password` | Full-page auth |
| `/api/v1/auth/*` | Auth API (sign-up, verify-otp, select-role, sign-in, me, sign-out, forgot/reset password, google) |

## Project layout

```
app/(site)/          marketing pages, with the site header
app/(auth)/          sign-in / sign-up pages, own full-page layout
app/api/v1/auth/     auth routes, copied from GCODE Events
server/              Events server code: auth module, session, HTTP handler, rate limit
infrastructure/      Events database layer (node-oracledb)
components/          layout, home sections, UI kit, Advisory/Events mock-ups
data/                page copy (home, audiences, events, solution areas)
lib/site.ts          URLs, nav items, shared constants
lib/auth/            browser auth client, validators, password rules
```

## Accounts

Auth is the GCODE Events server code (`server/`, `infrastructure/database`, `app/api/v1/auth`), copied as-is and run
here against the same database, so accounts, sign-up codes and rate limits are shared with Events. Keep those folders
in sync with the Events repo when its auth changes. The session is the same `gcode_session` JWT Events issues; with the
same `AUTH_SECRET` it is valid on both apps.
