# Stream Index — Project Bootstrap Prompt

This project has completed the discovery audit. The owner has authorized a real, free-feed foundation and explicitly rejected invented product data. Continue from `docs/REAL_DATA_IMPLEMENTATION.md` and the current repository; do not repeat the audit unless assumptions or evidence materially change.

## Product intent

Build Stream Index: an independent, transparent country-specific streaming catalogue and ranking product. Users compare which services have the best-rated catalogues by country, format, genre, and access type, and can inspect the title evidence behind every result.

## Owner-confirmed direction

- Use real source feeds and real values only. No synthetic titles, rankings, counts, or freshness timestamps in the product UI.
- Start with a free non-commercial source. Paid providers and infrastructure are not authorized now; consider a paid dependency only if materially needed and ask before any cost or contract.
- Use India, US, and UK as initial country choices.
- Show source-native ratings and coverage first. Do not claim IMDb, Rotten Tomatoes, critic consensus, or an approved Stream Index composite unless those fields are licensed and their semantics are confirmed.
- Genre selection is one at a time. A combined movies+TV genre average must use unique rated titles across both formats; show movie and TV breakdowns separately.
- Defer period filters to v2, but preserve separate release and availability dates in the future temporal model.
- Keep cancellation campaigns separate from catalogue rankings; don't turn petition activity into a popularity/quality score.

## First free source path

TMDB developer API is selected for a local/private non-commercial prototype, conditional on the account holder obtaining a key under current terms and accepting those terms. TMDB's watch-provider endpoints use data powered by JustWatch. Show TMDB's required logo/notice and JustWatch attribution. The API has no SLA and the endpoint does not verify playback. Keep the credential server-only in `apps/web/.env.local`; never ask the owner to paste secrets into chat. The code must make no requests until the key is configured. Commercial use is blocked unless a commercial agreement covers each used field and derived ranking.

Do not use IMDb datasets, Rotten Tomatoes, or Trakt in the product until their intended use and required rights are confirmed. Do not mix TMDB ratings with a second source. Watchmode Developer is a possible future zero-cost alternative but has a monthly credit limit, non-commercial-only terms, attribution, limited three-country scope, and distinct rating field semantics; see `docs/REAL_DATA_IMPLEMENTATION.md`.

## Implementation rules

1. Keep the app a modular monolith. The first implementation uses Next.js App Router route handlers for its server-side adapter and API. Defer FastAPI, PostgreSQL, job queues, and Redis until ingestion volume, permitted retention, and history needs justify them.
2. Keep calculations in typed server-side domain modules, not in browser code.
3. Use actual country/provider/offer scopes. Never imply every service is covered or availability was playback-verified.
4. Record application fetch time accurately; do not relabel it as an upstream update or verification timestamp.
5. Preserve source-native `vote_average`, `vote_count`, source IDs, and metric semantics. Missing data is null, not zero.
6. Equal-title descriptive averages give each unique rated title one vote; do not weight by vote counts or add counts across sources. A partial/capped feed must not receive a definitive rank.
7. Respect rate limits, retry safely, return consistent source errors, and avoid persistent cache/history until the current terms have been reviewed for retention and derived-use rights.
8. If a credential or legal dependency is missing, show a truthful setup/error state. Do not add mock results.
9. Awards, world aggregation, originals classification, petitions, playback checks, and period filters are deferred until they have reliable data and explicit rules.

## Acceptance criteria for the first code slice

- The workspace is one Git repository with the handover documents and app together.
- `npm run dev` starts the Next.js app from the root.
- The app includes country selection and an analytical editorial shell.
- With no credential, there are no platform/ranking rows and the setup state explains how to configure the free source.
- With a credential, server-only API routes can query actual TMDB provider/genre/catalogue responses by country and offer type; errors and fetch timestamps are explicit.
- Required TMDB and JustWatch attribution appears in the application.
- No paid service, account, or agreement is purchased or accepted by the implementation.
- Relevant type/lint/build checks are run after the code slice; report anything blocked by the user's missing credential or tooling.
