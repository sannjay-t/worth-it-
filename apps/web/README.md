# Worth It? web application

This is a Next.js App Router and TypeScript modular monolith. Route handlers keep provider credentials server-side. Source integrations implement the shared `CatalogueSourceAdapter` contract; TMDB is the only configured adapter today. Requests are on demand with `cache: "no-store"`; there is no background poller or persistent data store. The product's multi-source scope and rollout gates are in `docs/FULL_SCALE_DATA_PLAN.md`.

## Start

Requirements: Node.js 20.9 or newer and npm.

From the repository root:

```bash
npm install --prefix apps/web
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Connect TMDB

The app does not call TMDB until `TMDB_API_READ_ACCESS_TOKEN` is set. First, the account holder must review the current terms, request a token, and accept the conditions directly with TMDB. Copy `.env.example` to `.env.local` in this directory, set the token there, and restart the dev server. The root ignore rules exclude `.env.local`.

The free developer API path is for non-commercial use with required attribution. It is not approval for a commercial launch. Availability comes from the TMDB/JustWatch feed, which does not independently verify playback or guarantee a refresh schedule. Production source routes are disabled unless `ENABLE_PUBLIC_SOURCE_PROXY=true`. Keep that setting off until a shared rate limiter, bot controls, and the intended source rights are addressed; enabling the flag alone does not provide those protections.

## Pages

- `/rankings` explains why scores are withheld until full, rights-cleared source snapshots exist.
- `/platforms` fetches the source-returned provider directory for a selected country and format.
- `/explore` fetches one actual catalogue page for a country, provider, offer, format, and optional genre.
- `/awards` shows the eligibility rule; it does not invent winners before ranking snapshots exist.
- `/methodology` explains setup, source semantics, score limits, freshness, and rights.

## Checks

From the repository root, `npm run typecheck`, `npm run lint`, and `npm run build` validate the web application. There are currently no automated product-data fixtures and no real-feed credentials in the repository.
