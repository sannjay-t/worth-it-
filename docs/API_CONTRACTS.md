# API Contracts — Initial Proposal

Use `/api/v1`. Source requests must be server-side, country- and offer-scoped, and identify the actual source and application fetch time. The base API must not return synthetic/example catalogue rows. The ranking endpoint remains unavailable until complete collection and retention/derived-use rights are established; do not calculate an official score in the browser or from a first-page sample.

## Candidate public endpoints

- `GET /api/v1/connection` — reports credential/configuration and upstream connectivity without returning secrets.
- `GET /api/v1/providers?country=IN&media=movie` — actual provider list returned by TMDB for the selected country and format.
- `GET /api/v1/genres?media=movie` — actual source genre IDs/names for the selected format.
- `GET /api/v1/catalogue?country=IN&provider_id=...&media=movie&offer=flatrate&page=1` — one actual source page with original pagination and rating fields; `page` must stay within the upstream limit.
- `GET /api/v1/methodology` — metric definitions and live-source limitations.

Future, rights-gated endpoints may include `/rankings`, `/platforms/{id}/history`, `/awards`, and `/titles/{id}/availability`. Do not claim they are implemented or return fabricated records.

Admin endpoints must be separately authenticated and not exposed through public API access.

## Genre ranking response requirements

One response/snapshot should contain:
- `metric`: source, metric key, semantics, scale/model version, and market scope if known
- `overall`: combined score, observed catalogue title count, rated/eligible title count, and source coverage
- `movies`: movie score and corresponding counts/coverage
- `shows`: TV-series score and corresponding counts/coverage
- source coverage and freshness
- rank and sorting metric
- methodology and eligibility versions

The combined score must be calculated from unique eligible titles in the genre. It is not the arithmetic average of movie and show averages.

When the credential is absent, the response has no catalogue data:
```json
{
  "status": "not_configured",
  "source": "TMDB",
  "availability_source": "JustWatch",
  "data": []
}
```

## Ranking metadata

Include:
- country
- category/genre
- source-native metric identifier and semantics
- methodology version
- eligibility policy version
- snapshot timestamp
- generated timestamp
- source freshness
- completeness status
- provisional/eligible status

For a future composite, add a separately named score type and cite the approved methodology version and component/source coverage. Do not change a response from a source-native metric to a composite without changing its identifier/version.

## Platform ranking member

Include:
- platform ID/slug/name
- rank
- score
- score components or links to breakdown
- catalogue count
- rated count
- source coverage
- previous rank only for comparable snapshots
- evidence/confidence label

Every successful live provider/catalogue response must also include `source_fetched_at`, country, media type, provider/source IDs, offer type, upstream page and total-page metadata, source metric semantics, and a completeness status. The application fetch time is not an upstream update time or direct verification time. A response that has not fetched all required pages is incomplete and cannot become an official rank.

## API behavior

- Stable pagination and sorting.
- Validate country/category/score type.
- ETags and cache headers for immutable snapshots.
- Consistent error shape.
- OpenAPI generated from typed schemas.
- Idempotent ingestion.
- Never leak credentials or raw restricted payloads.
- Use SSE only as a “new snapshot available” notification; clients fetch the snapshot.
- Do not expose a period filter in v1, but reserve a backward-compatible contract design for v2.
