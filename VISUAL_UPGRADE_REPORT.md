# Raznet Solutions — Visual Enhancement Report

## What changed

- Added a cinematic AI/neural-network visual to the home hero, balanced with a systems-status overlay.
- Added technology photography to the six service preview cards and service catalogue cards.
- Added relevant imagery to the industry cards: software workspaces, server infrastructure and industrial robotics.
- Added dark photographic backgrounds to the Intelligence Hub, Assessments, Features and Contact hero sections.
- Added a compact circular Bathandwa Samfumfana director portrait on the About page using the image already present in the supplied ZIP.
- Upgraded the RazCode hero with a photographic developer-workstation backdrop and a terminal preview based on the actual text and product details shown on the public RazCode website.
- Added a live-product-site link from the RazCode page.
- Self-hosted Geist and Geist Mono font files from the installed Next.js distribution so the build no longer depends on fetching Google Fonts at build time.
- Added `VISUAL_ASSETS.md` with photographer credits, image source URLs, licensing notes, and a clear explanation of the RazCode preview provenance.

## Image sources

All external photography is served from Unsplash's image CDN. The corresponding public Unsplash photo pages and photographer credits are listed in `VISUAL_ASSETS.md`. The external image URLs use width and quality parameters appropriate to their presentation size. Below-the-fold images are lazy-loaded.

## RazCode authenticity note

The public RazCode site inspected at https://raznet-solutions.vercel.app/ describes the terminal agent, RazCode Build, local-first model support, and agentic workflows. Its public page content did not expose a separate gallery of authentic app screenshots. The website therefore uses a terminal preview based on the exact public sample text and links to the live site; it does not claim that the preview is a screenshot of the running application. Genuine app screenshots can replace or supplement this panel when available.

## Verification

- TypeScript: passed (`tsc --noEmit`).
- Assessment scoring: passed using Node's built-in TypeScript stripping (`node --experimental-strip-types scripts/test-scoring.mjs`).
- Next.js production build: passed.
- Production HTTP smoke test: all nine public routes returned HTTP 200.
- API routes remain present: `/api/enquiry` and `/api/assessment`.
- No database schema or API handler changes were made in this visual-only pass.

## Runtime note

External Unsplash images require network access in visitors' browsers. If a self-hosted image-only deployment is preferred, download the licensed originals from the source pages, retain the attribution file, and replace the CDN URLs with local `/images/` paths.
