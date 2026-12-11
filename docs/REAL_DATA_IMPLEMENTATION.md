# Real Data Implementation — Free Prototype

**Decision date:** 11 December 2026  
**Product rule:** Show real source observations only. If a source is not configured or a request fails, show an honest setup/error state with no substitute values.

## Selected first source

The owner intends a free public-interest product with no revenue model. Use the TMDB developer API for this non-commercial purpose only after the account holder registers for a credential and accepts TMDB's current terms. Public display by itself is not automatically commercial under TMDB's published definition, but the account holder must verify the use against current terms. Use its country/provider availability endpoints, which TMDB says are powered by its JustWatch partnership. Display both required credits:

- TMDB's approved logo and the notice: “This product uses the TMDB API but is not endorsed or certified by TMDB.” Place the notice in the app's About/Credits area.
- “Streaming availability data powered by JustWatch” wherever availability data is presented.

TMDB's developer API is free for non-commercial use with attribution. It has no SLA. Its FAQ describes a project as commercial when its primary purpose is to create revenue for its owner. The owner says there will be no revenue; if that changes, stop using these fields until a commercial agreement covers them.

The API key/read token is not present in this workspace. Never expose it in the browser, logs, source control, screenshots, or API responses. Configure it as `TMDB_API_READ_ACCESS_TOKEN` in a local, ignored `.env.local` file. Do not send the credential in chat. Until configured, the app must not call TMDB and must not display platform or ranking records.

## What the first feed can show

Use these TMDB API v3 endpoints behind the server:

- `/watch/providers/movie?watch_region={country}` and `/watch/providers/tv?watch_region={country}` for the source's provider directory.
- `/genre/movie/list` and `/genre/tv/list` for source-defined genre IDs and names.
- `/discover/movie` and `/discover/tv` filtered by `watch_region`, a provider ID, an explicit `with_watch_monetization_types` value, and optionally a source genre ID.

Discover results include TMDB's own `vote_average`, `vote_count`, and genre IDs. These are TMDB audience-rating fields. Preserve them as TMDB metrics; do not rename them IMDb, Rotten Tomatoes, critics, or Stream Index consensus. The watch-provider endpoints expose availability by country and access type, but do not provide playback verification or per-offer verification timestamps.

### First displayed metric

The first ranking is a **TMDB audience-rating catalogue mean**:

`sum of TMDB vote_average across unique eligible titles / number of those titles with a non-null, positive vote_average`

Give each title equal weight. Do not use `vote_count` as a weight and do not shrink low-vote titles with an invented formula. Show the metric's scale (TMDB's 0–10 source scale), the number of unique titles in the scoped catalogue, the number with a rating, and coverage. Preserve per-title `vote_count`; if a sum is shown, label it as the sum of per-title TMDB vote records, not unique people or independent reviews.

Subscription (`flatrate`), ad-supported (`ads`), free (`free`), rent, and buy are separate scopes. The default view is subscription-only (`flatrate`) so a rental or purchase is never described as included. Do not combine offer types unless a reader selects an explicitly named combined scope. A genre's combined movie + TV score is calculated over the unique rated title rows from both formats, not by averaging two means.

This is a descriptive source-native average, not an objectively validated measure of catalogue quality. Do not publish it as the definitive best-service ranking. Keep a source and coverage explanation close to the table. Do not set a minimum catalogue/rating threshold until the required source-specific eligibility policy is validated; rows below the eventual threshold should be marked ineligible rather than silently omitted.

## Freshness, completeness, and limits

- Record `source_fetched_at` for each successful API response. This is when Stream Index retrieved that response, not when TMDB or JustWatch last changed the underlying record.
- The current browser makes explicit on-demand source requests and does not poll in the background. “Live” means newly fetched from the API for that user action; it does not mean second-by-second updates or a guaranteed current source record.
- TMDB explicitly has no SLA. Its public rate-limit guidance says to respect `429` responses and that the approximate upper limit may change. Use bounded concurrency, backoff, and `Retry-After` when supplied.
- Discover pagination is capped at page 500. A capped, failed, or partial provider/type/country/genre query is incomplete. Preserve the last complete result if storage is allowed, label any visible result stale/incomplete, and never call its count total or assign a definitive rank.
- A returned provider directory means TMDB has records for that market; it does not prove that every streaming service or every offer is covered. Show the actual source-returned service set and known gaps, not “all services.”
- A negative result or a provider absent from one response is not proof of removal. Do not close availability without successful complete sync evidence and the configured confirmation process.
- This feed does not independently confirm playback. User-facing wording must say “listed by TMDB/JustWatch” or equivalent, not “verified playable.”
- Current upstream availability can change without an API timestamp. Do not use automatic polling intervals that imply second-by-second freshness. Display the retrieval time and source freshness limitation.

## Why this is the first free path

TMDB can return provider-filtered catalogue results and its audience rating plus `vote_count` in the same paginated discovery response. Its documented rate ceiling is suitable for a restrained scheduled prototype; there is no published monthly credit allowance. JustWatch partner access is more direct but requires a contract and quote. Watchmode Developer is a credible alternative: its current public plan offers 2,500 monthly credits, up to three selected countries, non-commercial use, attribution, and up to 30 days of cached non-image data. However, its catalogue list pages do not carry the rating fields: details calls cost another credit per title; its audience field has no vote count, and its 0–100 critic score is not documented as the Rotten Tomatoes Tomatometer or as a critic mean. This makes it a useful fallback/pilot candidate, but less suitable for this first equal-title catalogue calculation.

The user selected a real free feed first and no paid provider yet. Do not create a Watchmode account, accept either provider's terms, or incur a charge on the user's behalf. An account holder must review and accept the chosen current terms.

## Explicitly excluded until rights/semantics are resolved

- IMDb datasets/API: no use under public non-commercial dataset terms for a public product without the appropriate rights.
- Rotten Tomatoes: no integration without the applicable licence, metric documentation, and attribution approval.
- Watchmode-derived critic/user ratings: do not treat as IMDb or RT, and do not use its critic metric until its source, population, denominator, and semantics are confirmed. Do not mix with TMDB.
- TMDB ratings and any second provider's metric: do not normalize and blend into a composite without field rights and a validated calibration study.
- TMDB artwork/posters: omit from the first UI until the exact asset display requirements are implemented. Do not use Watchmode image URLs; its terms expressly disclaim image rights.
- Originals, cancellation status, renewal petitions, awards, historical periods, world scores, and direct playback checks: keep visibly out of scored results until each has reliable source evidence, permissions, and explicit definitions. Awards may be a separate later feature based on frozen eligible snapshots.

## First implementation acceptance criteria

1. The credential stays server-only and is absent from source control and client payloads.
2. Without the credential, the app shows setup guidance and zero catalogue/ranking rows.
3. With an accepted account credential, each request is explicitly scoped by country, provider, content type, genre, and offer type.
4. API results retain source IDs, source-native rating values/counts, and retrieval timestamps; pagination is bounded and partial data is never presented as complete.
5. Movie, series, and combined genre means use unique title rows and equal title weights. Missing ratings stay missing.
6. TMDB and JustWatch attribution appears as required; the methodology says the data is not playback-verified and does not claim completeness or a guaranteed live cadence.
7. API errors, rate limits, stale data, and partial pagination are distinguishable from valid empty results.
8. No paid provider, paid infrastructure, legal agreement, or third-party account is purchased or accepted by the implementation.
9. Do not expose the token-backed API routes as a public proxy until abuse/rate controls and the allowed deployment scope have been addressed.

## Official references

- [TMDB API FAQ, free/non-commercial status, SLA, and attribution](https://developer.themoviedb.org/docs/faq)
- [TMDB API authentication](https://developer.themoviedb.org/docs/authentication-application)
- [TMDB movie discovery fields and filters](https://developer.themoviedb.org/reference/discover-movie)
- [TMDB TV discovery fields and filters](https://developer.themoviedb.org/reference/discover-tv)
- [TMDB movie providers, powered by JustWatch, with mandatory JustWatch attribution](https://developer.themoviedb.org/reference/movie-watch-providers)
- [TMDB TV providers, powered by JustWatch, with mandatory JustWatch attribution](https://developer.themoviedb.org/reference/tv-series-watch-providers)
- [TMDB available watch-provider regions](https://developer.themoviedb.org/reference/watch-providers-available-regions)
- [TMDB rate limiting](https://developer.themoviedb.org/docs/rate-limiting)
- [Watchmode pricing and free-plan limits](https://api.watchmode.com/pricing)
- [Watchmode data-use, 30-day free cache, and image rights terms](https://api.watchmode.com/tc)
- [Watchmode API OpenAPI specification](https://api.watchmode.com/openapi.json)
