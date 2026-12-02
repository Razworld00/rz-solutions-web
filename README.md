# Raznet Solutions — Corporate Website

Source for the corporate website of **Raznet Solutions (Pty) Ltd**. Built with Next.js 16 App Router, Tailwind CSS v4, and PostgreSQL-backed enquiry and business-assessment storage. Published from `https://github.com/Razworld00/rz-solutions-web` to `https://raznet-solutions.vercel.app/` — see **Deployment** below.

**Deployment record (28 November 2026):** the full change log, commit list, verification results and known limitations for this site and the Intelligence Hub are kept in `/home/raz/Documents/Raznet_Deployment_Records/` (see `README.md`, `2026-11-28-Change-Log.md`, `Website-Deployment.md`, `Hub-Deployment.md`, `Operations-and-Limitations.md` and `SECURITY-POLICY.md`). All production URLs changed on 28 November use `raznet-solutions.vercel.app` for this website.

**Secrets:** never commit real passwords, tokens, `.env` values or connection strings. Use placeholders only and store real values in Vercel Environment Variables or a password manager; never paste secrets into chat or documentation.

**Production environment (29 November 2026):** `DATABASE_URL` (Neon) and `RESEND_API_KEY` are configured as Vercel Secret environment variables in the Production environment. Values are not stored in this repository.

## Pages

| Page | Covers |
| --- | --- |
| `/` | Home — hero with the AI/tech theme background, animated stats (6 service divisions, 17 Intelligence Hub modules, 1 flagship product: RazCode), service-division previews, assessment call-to-action. |
| `/about` | Corporate profile: company overview, at-a-glance facts, vision & mission, customer commitment, how we deliver, what we do, technology focus (RazCode), why work with us. |
| `/services` | The six service divisions: details, engagement models, indicative ZAR price anchors, how we engage, commercial notes. |
| `/razcode` | RazCode — AI-assisted software engineering product: what it is, core capabilities, availability & pricing, roadmap direction. |
| `/hub` | Raznet Intelligence Hub showcase — a separate internal operations platform: 17-module directory with search and group filters, how the Hub works, how to access. |
| `/industries` | Industry solutions: professional services, industrial & infrastructure, enterprises, institutions, SMBs, technology start-ups. |
| `/assessments` | Interactive business assessments: Business Automation Readiness scorecard + AI Readiness self-assessment (client-side scoring; results stored via PostgreSQL). |
| `/features` | Customer-facing features: customer portal, document centre, support, renewals, BI/reporting, automation, governance & delivery, enquiry + assessment storage. |
| `/contact` | Lead capture: enquiry form (name, organisation, email, phone, service interest, message) — stored in PostgreSQL via `/api/enquiry`. |

## Social profiles

The shared footer links to Raznet's official channels on every page. Profile URLs are defined in `lib/site.ts` and the icons are rendered by `components/Footer.tsx`.

| Platform | URL |
| --- | --- |
| Instagram | https://www.instagram.com/raznet_solutions/ |
| LinkedIn | https://www.linkedin.com/company/145535474/ (public company page) |
| X | https://x.com/RaznetSolutions |
| WhatsApp | https://wa.me/27836701391 (enquiries) |

WhatsApp, Instagram and LinkedIn retain their existing brand colours; X uses a near-white glyph for contrast on the dark footer.

## Theme visuals

- Abstract AI/tech background artwork in `public/images/`: `hero-tech-bg.svg` (home), `about-ai-vision.svg` (about), `razcode-concept.svg` (RazCode), `services-collage.svg` (services). Regenerate with `node scripts/generate-images.mjs`.
- CSS animations: scroll-reveal, scroll pulses, count-up stats, shimmer text, floating glows.

## Tech

- Next.js 16.4.6 (App Router, Turbopack), React 19.3.1, TypeScript 5.9.3, Tailwind CSS v4.3.5 (`@theme` tokens, custom `@utility` animations).
- Fonts: Inter via `next/font/google`.
- Database: PostgreSQL via `pg` (node-postgres) — connection string in `DATABASE_URL` (also reads `POSTGRES_URL`).

## Setup

```bash
cd raznet-corporate
npm install
```

## Development

```bash
npm run dev           # http://localhost:3000
npm run typecheck
```

## Production build

```bash
npm run build         # production build
npm start             # serve it (http://localhost:3000)
```

## Tests

```bash
npm run test:scoring  # unit tests for the assessment scoring logic
```

## Database — PostgreSQL

Run the schema once against your database:

```bash
psql "$DATABASE_URL" -f db/schema.sql
```

Tables:

- `enquiries` — lead capture from `/contact`: `company_name`, `contact_name`, `email`, `phone`, `service_interest`, `message`, `source`, `created_at`.
- `assessments` — interactive business assessment results: `assessment_id`, `score`, `tier`, `responses` (jsonb), `email`, `created_at`.

DB-layer test against your Postgres:

```bash
DATABASE_URL=postgres://... node scripts/test-db.mjs
```

> Note: a local PostgreSQL server is running in this environment, but it is not reachable from this session (connection refused on 5432, no socket, docker daemon not accessible here), so the API was verified without a live DB — see **Verification performed**.

## Deployment to Vercel

1. The source lives in the `main` branch of `https://github.com/Razworld00/rz-solutions-web`.

2. That repo is connected to the Vercel project serving `https://raznet-solutions.vercel.app/`, so a push to `main` triggers a production build and deployment automatically. Local builds must pass with `npm run build` before pushing.

3. Set environment variables in the Vercel project:

- `DATABASE_URL` — PostgreSQL connection string (standard `pg` connection strings work with Supabase/Neon/RDS etc.).

4. Verify before going live:

- Open each page: `/`, `/about`, `/services`, `/razcode`, `/hub`, `/industries`, `/assessments`, `/features`, `/contact`.
- Submit the enquiry form on `/contact` — expect the success message and a new row in `enquiries` in your database.
- Run the Business Automation Readiness assessment on `/assessments` and submit — expect a new row in `assessments`.
- Once verified, confirm the production deployment at `https://raznet-solutions.vercel.app/`.

## Verification performed in this environment

**Latest production change (2 December 2026):** added the official X profile link to the shared footer. See the dated deployment record for commit and verification details.

All run from the `raznet-corporate` directory:

- `npm run build` — production build succeeds: "Compiled successfully" (Turbopack), "Finished TypeScript" (passes), all 13 routes generated.
- `npm run typecheck` — `tsc --noEmit` passes (exit 0).
- `npm run test:scoring` — scoring logic unit tests pass (Business Automation Readiness and AI Readiness scorecards).
- `npm start -p 3100` + `curl` smoke tests (server now running at http://localhost:3100):
  - All pages return HTTP 200: `/`, `/about`, `/services`, `/razcode`, `/hub`, `/industries`, `/assessments`, `/features`, `/contact`.
  - SSR content markers: `/about` ("Our vision and mission"), `/services` ("Custom Software"), `/hub` ("One connected workspace", "Search hub modules", "17 modules"), `/assessments` ("Business Automation Readiness Scorecard"), `/contact` ("Send enquiry"), `/razcode` ("RazCode is in active development"), `/industries` ("Professional services firms"), `/features` ("Customer portal").
  - `/images/hero-tech-bg.svg` serves the background artwork (HTTP 200, ~43 KB).
  - `POST /api/enquiry` with `{}` → 400 `{"error":"Contact name is required. Email address is required. Message is required."}`.
  - `POST /api/enquiry` with a valid payload (no `DATABASE_URL` set) → 500 `{"error":"We could not save your enquiry. Please try again later."}` — route, validation and error handling verified; the DB insert is covered by `scripts/test-db.mjs` (see Database).
  - `POST /api/assessment` with unknown assessment id → 400; valid payload without `DATABASE_URL` → 500.
  - `GET /api/enquiry` → 405.

> Note: a local PostgreSQL server is running in this environment, but it is not reachable from this session (connection refused on 5432, no socket access, docker daemon not accessible here), so the API was verified without a live DB — see **Database** for how to test the inserts on your Postgres.

## Notes

- Form data: only validated fields reach the DB; inserts use parameterized queries (`$1..$n`).
- Craft Anything MCP asset generation was attempted first (the product was open, the "projects" toolset was enabled, `project_assets_allow` was set and `craft.json` was crafted — but the provider reports no asset provider credentials in this environment: `Invalid credential`). The four theme-layout images are therefore abstract SVG artwork generated by `scripts/generate-images.mjs`, which needs no provider keys. The user can re-run the Craft Anything asset tools for provider-rendered images later.
- Profile details that are placeholders in the source pack (registered address, telephone, VAT status, official website URL, business email) are shown as "to be verified" text rather than invented — see `/about` and `/contact`.
- The Raznet Intelligence Hub remains a separate internal platform; this website has a showcase/overview (`/hub`) and is not integrated with it.

## Visual image assets

This version adds premium AI, software engineering, data-centre and industrial automation photography from the Unsplash CDN, plus a small director portrait already included in the source package. Image source links, photographer credits, licensing notes, and RazCode preview provenance are documented in [`VISUAL_ASSETS.md`](./VISUAL_ASSETS.md).

The RazCode terminal panel is a styled preview based on text displayed on the public RazCode product website; it is not represented as an authentic application screenshot. The live product website is linked from the RazCode page.

Production environment variables configured via Vercel CLI on 29 November 2026.

Rotated Resend Production secret on 29 November 2026.
