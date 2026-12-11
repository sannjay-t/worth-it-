# Stream Index — Codex Project Instructions

## Mission

Build Stream Index: an independent, transparent, country-specific streaming-catalogue intelligence and ranking product. It must answer which services have the strongest catalogues and show the evidence, coverage, availability status, methodology, and data freshness behind every result.

## Mandatory first step

Before implementing application code, read the entire `docs/` folder and `research/CONVERSATION_HANDOVER.md`. Then execute `prompts/FIRST_CODEX_TASK.md`. Produce an adversarial audit, decision register, source-rights feasibility matrix, proposed schema review, and phased implementation plan. Do not skip this gate.

## Non-negotiable truth and data rules

- Never claim second-by-second or guaranteed real-time data unless a source contract and observed service behavior support it. Display actual source timestamps and last verification times.
- Never label a title as included with a subscription if it is only available to rent, buy, free-with-ads, or through another access model.
- Availability is keyed by title, country, provider, offer/access type, and time interval.
- A failed sync must never delete or close availability records.
- Absence from one incomplete feed is not proof of removal.
- Distinguish provider-feed confirmation from direct playback verification. Do not imply that either is perfect.
- Preserve source provenance, source record IDs, ingestion time, source update time, terms/permission reference, and verification status.
- Do not scrape websites, bypass access controls, or use data outside its licence.
- Do not use IMDb non-commercial datasets for a public or commercial product without the necessary permission/licence.
- Do not integrate Rotten Tomatoes data without approval and the applicable licence/attribution conditions.
- Do not use TMDB under non-commercial developer terms for a commercial product without a commercial agreement.
- Trakt's current policy permits some in-app display and combined scores but prohibits bulk harvesting, catalogue mirroring, and dataset redistribution. Confirm intended usage against current policy and endpoint rules before integration.
- Treat provider-specific licensing as a release gate, not a TODO that can be ignored.
- Product UI must never use synthetic or invented catalogue rows, ratings, counts, or availability. If live data is unavailable, show a clear setup, no-results, stale-data, or source-error state. Synthetic fixtures may be used only in tests when tests are explicitly requested.
- A free API key is not a blanket licence. The account holder must accept the current source terms; preserve required attribution and restrict the prototype to the permitted use.
- Do not invent provider coverage, API capabilities, prices, SLAs, refresh intervals, or commercial terms.

## Scoring integrity

- Treat every numerical formula, coefficient, confidence threshold, minimum catalogue size, and weighting in the handover as a proposal requiring validation, not an approved truth.
- Keep audience rating, critics' approval, critics' mean rating, popularity/attention, and evidence volume as distinct measures.
- Rotten Tomatoes Tomatometer/Popcornmeter approval percentages are not mean ratings on a 0–10 scale.
- Do not average heterogeneous source metrics without an explicit, validated calibration model and clear disclosure.
- Never add vote counts from different providers as if they were independent or comparable.
- Missing data is not zero. Report missingness and source coverage.
- Confidence/sample-size adjustment must be source-specific and statistically justified. Do not apply a generic shrinkage formula indiscriminately.
- Any approved equal-title catalogue measure gives each eligible unique title equal weight; identify the source metric/model explicitly. Popularity-weighted quality is separate and must be labelled as such.
- For a genre leaderboard, combined genre score is calculated over the eligible unique titles in that genre, not by averaging movie and show averages.
- A title can appear in multiple genre leaderboards, but only once per genre. In the overall catalogue, count a unique title once.
- Keep calculations deterministic, versioned, testable, and reproducible from immutable input snapshots.
- Do not publish a precise rank where data quality or coverage does not meet an explicitly validated eligibility policy.

## Availability integrity

- Use offer-level records; separate subscription, free, ad-supported, rent, and buy.
- Keep availability history. A removal is a state transition supported by evidence, not a destructive delete.
- Require complete/successful source sync evidence and a configured confirmation process before marking unavailable.
- Expose `last_verified_at`, source freshness, and status to the API/UI.
- Country-specific rights and offers must never be inferred from another country.

## Engineering principles

- Prefer a modular monolith for v1; do not introduce microservices, Kubernetes, Kafka, or a warehouse without measured need.
- First implementation: Next.js App Router + React + TypeScript as a modular monolith with server-only route handlers. Add FastAPI, PostgreSQL, and background workers only when ingestion volume, permitted retention, or statistical workloads demonstrate the need.
- Keep ranking calculations in a backend/domain engine, never in browser code.
- Keep source adapters isolated behind stable interfaces.
- Store raw/normalised source observations separately from canonical entities and derived rankings.
- Use migrations, typed API schemas, idempotent ingestion, retry/backoff, rate-limit handling, structured logs, and audit trails.
- Avoid premature abstraction and avoid building provider adapters before rights and access are confirmed.
- Build integrations from real source responses. Do not substitute demo fixtures when a real source is unavailable.
- Include tests for missing data, duplicates, country differences, partial feeds, stale data, failed syncs, re-availability, and formula version changes.
- No credentials or secrets in source control. Provide `.env.example` only.
- Use small, reviewable changes. Explain assumptions and trade-offs. Ask before incurring paid provider costs or accepting legal terms.
- The owner wants free real-data sources first and paid sources/technology only if materially necessary. Do not treat “paid” as proof of accuracy, and do not purchase a plan or accept a vendor contract without explicit approval. Keep mature open-source application components where they are the better technical choice.
- Current owner intent: a free public-interest product with no revenue model. Do not label public availability as commercial by itself. Re-check each vendor's own definition and restrictions; if the owner later adds revenue, sponsorship, ads, subscriptions, or another business model, pause and re-check source permissions before continuing that use.

## Product and UX rules

- Main navigation: Home, Rankings, Platforms, Explore, Awards, Methodology/Data Sources.
- Initial countries: India, United States, United Kingdom.
- v1 ranks the current catalogue; period filtering is deferred to v2, but schema and API should be designed to support it without a redesign.
- Genre selection is one genre at a time. Its leaderboard shows combined movies+shows score, movies-only score, and TV-shows-only score on each platform row. Combined score determines default rank.
- Platform/genre detail exposes title lists and the movie/show breakdown.
- Avoid generic AI-dashboard patterns: no gratuitous gradients, glass/glow, fake live counters, excessive cards, fake testimonials, or invented data.
- Design direction: editorial, analytical data publication; restrained palette; strong typography; tabular numerals; clear tables and charts; posters only where useful; responsive layout.
- Clearly identify the source and semantics of every real score, offer, count, and freshness timestamp.

## Working protocol

1. Inspect repository state before changing files.
2. Do not overwrite existing work without explaining the conflict.
3. Before a feature, state acceptance criteria and data assumptions.
4. Run relevant tests, lint, type checks, and builds after changes.
5. Report exactly what was implemented, what was tested, what failed, and what remains unverified.
6. If a data-source or legal dependency is unavailable, build a truthful empty/setup/error state. Do not invent rows or simulate a real integration.
