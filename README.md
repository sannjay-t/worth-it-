# Worth It?

Worth It? is an independent, country-specific guide to streaming catalogues. The product is being built around source evidence: country, provider, offer type, title, source rating, coverage, and retrieval time should be visible before a platform score is published.

## Current state

The repository contains the project audit and product decisions, a Next.js application, and a server-side connector for the TMDB developer API. The app has no source credential, so it does not currently fetch or display catalogue values. It does not show invented titles, sample scores, catalogue counts, or awards.

The owner intends a free public-interest product with no revenue model. Public display alone is not automatically commercial under every provider's rules, but each source has its own conditions. The account holder must review and accept TMDB's current terms and configure a token locally. TMDB's watch-provider records are powered by JustWatch and require attribution. This API has no SLA, and the listing is not a playback check. Any future revenue model requires a fresh rights review.

## Run locally

Requirements: Node.js 20.9 or newer and npm. From the repository root:

```bash
npm install --prefix apps/web
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Without a credential, the source browser shows setup guidance and no source values.

To connect the first feed, review [the TMDB API terms and FAQ](https://developer.themoviedb.org/docs/faq), obtain an API Read Access Token through the account, copy `apps/web/.env.example` to `apps/web/.env.local`, add `TMDB_API_READ_ACCESS_TOKEN`, and restart the app. Keep the token on the server; never commit it or paste it into chat.

## Project documents

- `docs/CODEX_DISCOVERY_AUDIT.md` — adversarial review, key risks, and phased plan.
- `docs/CAPABILITY_AND_LIMITS.md` — source feasibility, calculations, and can/cannot claims.
- `docs/REAL_DATA_IMPLEMENTATION.md` — active real-feed decision, rights, and source limitations.
- `docs/FULL_SCALE_DATA_PLAN.md` — complete multi-source, multi-country build and data plan.
- `docs/SCORING_METHODOLOGY.md` — proposed ranking rules; they are not yet approved for publication.
- `research/CONVERSATION_HANDOVER.md` — consolidated record of the user’s product intent.

## Current feature boundary

The current browser uses TMDB as its first prototype connector; it is not the planned final source set. Additional adapters and broader country coverage are gated on source-specific terms, actual coverage checks, and any required account credentials. Country and provider directories and one-page title exploration can be fetched from TMDB after setup. Rankings, cross-service averages, awards, persistent catalogue snapshots, historical periods, original-content labels, cancellation/petition tracking, and playback checks are not yet implemented. The app must not calculate a platform score from one incomplete page.

See `apps/web/README.md` for the application architecture and local commands.
