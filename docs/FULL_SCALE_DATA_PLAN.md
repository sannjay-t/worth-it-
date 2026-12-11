# Stream Index — Full-Scale Product and Data Plan

**Purpose:** Build the user's full multi-source product, not a TMDB-only site. This document translates the conversation into a buildable system and distinguishes what can be measured from what needs a licensed source, owner evidence, or a later release.

**Current status:** planning and real-feed foundation only. The current code connects to TMDB when an account holder configures a token. There is no live credential, second source, persisted catalogue, full-platform ranking, user-vote system, or provider contract configured.

**Revenue intent:** the owner has clarified that this is a free public-interest product with no revenue model. Do not call it commercial solely because the site is public. TMDB describes commercial use by revenue purpose; other providers may define non-commercial use differently. Each source's field, public-display, attribution, retention, and derived-data terms remain binding. Reassess if revenue is later introduced.

## Product interpretation

Stream Index helps a viewer answer: *Which streaming service has a stronger catalogue for me, in this country, for the kind of content I want?* The answer must show its source, covered offer, title and rated-title counts, evidence volume semantics, data age, and known gaps.

The user's intended surface is:

- A global overview and country-specific rankings, with India, the United States, and the United Kingdom as the first target markets.
- One selected genre at a time. Each provider row shows combined movies + TV, movies-only, and TV-only measures; the combined measure sets the default order.
- Movie, TV-series, documentary, anime, animation, genre, and original-content discovery. Documentary/anime/animation are cross-cutting facets, not mutually exclusive formats.
- Original movies, shows, and documentaries as subviews only where the service's original/commissioning claim has dated evidence.
- Provider and title detail pages with offer-level country availability, source ratings, counts, and the titles behind an eligible ranking.
- Monthly/annual Stream Index awards produced from frozen, reproducible ranking snapshots.
- A separate canceled-show renewal area that can link to outside petitions and/or host clearly labelled Stream Index interest votes.
- Current-catalogue rankings first. Period filters by release date or availability date are reserved for v2.

“Every country” is an architecture goal, not a claim that every country has a complete feed on day one. A country is enabled for a ranking only after its provider/offer coverage, permission, completeness and freshness have been measured. Unsupported countries show a specific not-covered state; the system never borrows another country's availability.

## Source plan: multiple, purpose-specific feeds

No single public source currently supplies all the data, legal rights, geographic coverage, update guarantees, and independent ratings this product needs. Use adapters and keep measurements separate. Use cross-source comparisons to detect disagreements and missing coverage; do not union records blindly or treat duplicate ratings/votes as independent.

| Data need | Candidate/source | What it can contribute | Limitation / gate | Planned role |
|---|---|---|---|---|
| Canonical movie/series metadata, genres, TMDB audience score and vote count | TMDB Developer API | Useful metadata and a first source-native rating; country/provider discovery and watch-provider listings | Free use is non-commercial with attribution; no SLA; watch data is powered by JustWatch; not proof of all-market coverage, last-change time, or playback | Existing first adapter for a private prototype. Keep the TMDB score identified as TMDB, not IMDb or RT. |
| Catalogue availability, offer types, provider directory, links and wider markets | Watchmode API | Publicly advertises streaming data in 54 countries; Developer tier offers up to three countries and 2,500 credits/month; paid tiers add broader commercial use and change/history features | Free plan is non-commercial with attribution; cache up to 30 days; delete data when the account ends. Paid non-image storage is tied to active subscription, third-party image rights are excluded, and terms disclaim accuracy/completeness. Verify actual IN/US/GB provider/offer coverage, credit cost, fields, and derivative rights before coding against it. | Best second-source pilot candidate because a free non-commercial tier is available. Compare it against TMDB in a rights-cleared, small live pilot; do not assume it is the final global source. |
| Broad country/provider coverage and full/changed availability data | JustWatch Content Partner API/data dump | Partner docs describe more than 100 countries and daily updates, plus provider/offer records and title links | Requires partner access/contract; public docs do not establish this project's price, exact provider-country coverage, retention, historical rights, derived-ranking rights, or contractual update SLA | Preferred commercial availability RFI candidate if measured free-source coverage cannot support the product. Seek written field/country/cadence/retention/derivative terms before selection. |
| Owner-required audience rating and vote count | IMDb | Widely recognized audience signal; commercial content licensing is available by request | Free downloadable datasets are for personal/non-commercial use and cannot be republished as an online movie database under those terms | First-priority rating-source target. Seek an approved no-cost API/feed and written rights for public display and derivation. Never scrape. If no permitted free route exists, report the blocker; TMDB is not a replacement. |
| Owner-required critic/audience metrics | Rotten Tomatoes | Distinct critic/audience measures, subject to the exact fields approved | RT asks apps/data-feed integrators to submit a business proposal; attribution and links are required. Tomatometer/Popcornmeter percentages are not mean ratings. | First-priority rating-source target. Submit an integration request asking about no-cost access and exact rights. Keep approved metrics separate. If no permitted free route exists, report the blocker rather than substitute. |
| Supplemental title identity/classification | Open or first-party records, after review | Could help reconcile identifiers or support evidenced classification claims | Open data may be incomplete; licences/attribution vary by source and field. It does not replace availability or ratings feeds. | Use only for fields whose provenance, licence, update behavior, and mapping are documented. |
| Service originals/commissioning | Service press releases, permitted structured metadata, licensed catalogue fields | Evidence that a title was produced, commissioned, co-produced, branded, or exclusively licensed by a service | “Original” is ambiguous and changes by territory/time. Brand treatment alone is not proof of production; cross-country exclusivity differs. | Build a versioned claim taxonomy with cited evidence and valid dates; label unknown instead of inferring. |
| Cancellation status | Permitted title/status feed plus official service/studio statements | A title's announced or source-reported production status | Status is not the same as the provider's reason, and a series can be complete, ended, on hiatus, or canceled. Sources can conflict. | Store claims, source, observed date, confidence, and correction trail; surface disputed/unknown status. |
| Renewal petitions and audience interest | External petition link and separate Stream Index votes | External petition destination and/or a measurable poll owned by this product | External petition signature totals may be hidden, stale, non-comparable, or subject to third-party restrictions. Open voting invites bots/brigading. | Separate third-party petitions from first-party votes; do not add either to platform quality ranks. Build abuse controls before public voting. |
| Stream Index awards | Our own frozen ranking snapshots | Monthly/annual awards derived from the published method | Requires comparable eligible inputs, versioned calculation and correction policy | Award only after the underlying category ranking meets its eligibility gate. This is distinct from awards data supplied by third parties. |

Published plans, prices, credits, and source statements are volatile and are not a guarantee of coverage. They were checked on 11 December 2026. Re-check current official terms and get written answers before each integration or purchase. No plan, contract, account, or key is being purchased or accepted by this implementation.

## Building an availability dataset better than an aggregator

The differentiator should be **auditable accuracy and local coverage**, not claiming to have more titles than aggregators. There is no lawful shortcut that produces a complete global availability feed for free. Build independent evidence over time:

1. Start with permitted feeds as coverage baselines, each with its own provenance and field rights.
2. Negotiate direct provider feeds or correction channels, beginning with launch-country services that are missing or disputed in the baseline feeds. Ask for stable IDs, offer definitions, change records, timestamp semantics, allowed display/history, and an SLA/correction process.
3. Add a moderated community correction flow. Ask for country, provider, title, offer type, observation time, and optional public evidence URL; do not request streaming passwords, account data, private screenshots, or bypass controls. Mark these as user reports until reviewed.
4. Have a small human QA operation review a stratified sample by country/provider/offer/content type/language. Track false-positive and false-negative rates, source disagreement, and observed staleness.
5. Store country-specific offer history only where licences permit. Derive additions/removals only from complete successful observations; record reversals and correction history.
6. Publish source coverage and measured freshness (for example, observed median/90th percentile lag when the source supplies timestamps), not unsupported promises of real-time status.
7. Use independent corroboration carefully: feeds may share upstream data, so two matching records are not necessarily two independent confirmations. Preserve data lineage.

Better means that a viewer can tell what is known, what is uncertain, when it was observed, and how a correction was handled. Any in-house coverage gaps are shown as unknown rather than filled with predictions or scraped pages.

## Security, scraping resistance, and disclosure

Source names and score meanings must be disclosed where attribution or user trust requires it. Concealing them is not a security control. A public web app cannot guarantee that an outsider or AI agent will never inspect its browser code or collect information intentionally shown to users. Public page HTML, scripts, images, and rendered values can be inspected; obfuscation only raises inconvenience. Next.js production browser source maps are disabled by default and now explicitly remain off in this project, but that does not hide delivered JavaScript.

The defensible security plan is:

- Keep source keys, raw feed ingestion, canonical identity resolution, scoring, and admin tools on the server. Never send API keys or internal credentials to client code.
- Keep the Git repository and deployment secrets private; use least-privilege service credentials, rotation, dependency/security updates, and separate local/staging/production keys.
- Minimize public output to what the feature needs. Expose paginated catalogue pages and approved aggregate results, not raw upstream payloads, bulk export, or source credentials. Assume any public result can be copied.
- Before public deployment, put rate limits and bot controls at an edge/WAF or a durable shared limiter. Bound requests by IP/session/account, use concurrency and per-source quotas, add adaptive challenges for suspicious behavior, monitor patterns, and protect origin access. An in-memory per-process limiter is not sufficient for multi-instance/serverless deployment.
- Add request validation, safe output encoding, secure headers, strict admin authentication, audit trails, backups, alerting, and incident/key-revocation procedures. Do not trust `robots.txt`, hidden fields, randomized markup, or user-agent checks as access controls.
- Keep the source and methodology disclosure public while keeping secrets, operational internals, unreleased weights, and admin routes private. Where a data provider requires attribution, show it; hiding it can breach the source terms.

These measures raise the cost of abuse and protect the upstream account and infrastructure; they cannot make public data impossible to scrape or make an exposed site immune to attacks. OWASP recommends layered bot management and rate limits tailored to each endpoint rather than promising to block every bot.

## Acquisition and permissions gates

Maintain a `source_rights` register before enabling each source-field-country combination. Record the legal entity, source/product/version, reviewed terms date, account/contract owner, allowed purpose, exact countries/providers/offers, endpoints/fields, public display, derived calculation, storage/cache duration, history/post-termination retention, image rights, attribution/deep-link rules, request quota/rate limit, data-correction process, SLA if contracted, and deletion obligation.

Before launch for a market/category:

1. Confirm that each source legally covers the intended field, display, combination, calculation, and retention use.
2. Obtain a real source key or partner credentials from the account holder; keep them in server environment secrets.
3. Measure exact provider/offer/country coverage and title matching on real feeds. A vendor's country count is not the product's achieved coverage.
4. Test completeness and lag against permitted sources and document disagreement/missingness.
5. Define the allowed cache/retention model. Until then, use live on-demand reads only; do not silently persist data.
6. Do not deploy a public credential-backed proxy before per-source request abuse controls and terms are addressed.

The owner must accept third-party terms personally and approve any paid plan or contract. Do not request or paste keys into chat. The local owner can configure them in ignored `.env.local` files.

## Multi-source data architecture

Use the current Next.js/TypeScript modular monolith as the web and API boundary. The product needs persistent snapshots and scheduled jobs once legal rights permit them; those are justified by country-level catalogues, history, and reproducible rankings. Add PostgreSQL plus a simple worker/scheduler at that point. Do not introduce microservices, Kafka, or Redis without measured scale. Keep calculation logic in backend domain modules, never in browser code.

Pipeline:

1. **Source adapters:** one isolated adapter per provider; each states supported countries, media, offer types, rating metrics, limits, terms reference, and source timestamp semantics. Adapters emit typed source observations, not product scores.
2. **Ingestion run:** persist a run ID, source, requested scope, start/end times, success/partial/failure, cursor/page progress, request counts, response identifiers, and completeness assessment. Retry transient failures with bounded backoff; respect `Retry-After` and stop safely on quota/rate limits.
3. **Observation layer:** retain raw payload only if its licence permits it. Otherwise store permitted normalized fields and source record IDs. Preserve source-fetched time separately from source-updated time and verification time.
4. **Canonical identity:** map source title IDs to canonical movie/series entities with external IDs, match method/confidence, and review state. Never merge movie, series, season, remake, or localized variants solely on similar names.
5. **Availability facts:** model an offer as `(title, country, provider, offer_type, source, valid/observed interval)`. Subscription, ads, free, rent, buy, and add-on access remain distinct. Failed/partial syncs cannot close an offer. A source-feed listing is not a playback check.
6. **Evidence and classifications:** store each rating metric independently with scale/semantics/count type; store original/cancellation claims separately with source, citation, country, dates, confidence and review state.
7. **Frozen calculation inputs:** if permitted, create immutable manifests/snapshots with included/excluded title IDs, source versions, taxonomy, eligibility rule, model/methodology version, code version and input fingerprint. Honor deletion/retention terms even for derived snapshots.
8. **Backend scoring:** deterministic, versioned functions compute only approved source-native measures. API reports source coverage, observed catalogue count, rated count, missingness, completeness, and snapshot time. No client-side scoring.

Period support is reserved in the schema as `period_type`, `period_start`, `period_end`, and `date_basis` (`release_date` or `availability_date`). Do not confuse a title's release date with when it entered a country's provider catalogue.

## Scoring and ranking policy

### Phase A: transparent source measures

- Display each licensed audience or critics metric under its exact source name and construct. TMDB audience mean, IMDb rating, RT Tomatometer, and RT Popcornmeter are separate measures.
- A basic equal-title source mean is a descriptive average among eligible unique titles with that source metric. Show both the observed catalogue count and rated-title count/coverage. Missing is NULL, never zero.
- Keep source evidence counts separate. Do not sum counts across providers and call them people or independent votes.
- For combined genre results, calculate directly over unique eligible movie and series titles in that genre; do not average two platform sub-means. Each title can be present once in each applicable genre.
- Do not publish rank from a single page, a capped feed without a completeness policy, or a scope with unresolved rights/source coverage.

### Phase B: requested IMDb/RT measures and validated cross-source score

First implement the owner's requested IMDb and Rotten Tomatoes measures if approved no-cost access is available, and display them by their exact source meanings. The requested single overall score is a separate model decision. Do not treat “take the highest” or min-max normalization as evidence that different measures are comparable. First establish field rights, source populations and rating scales; build a title overlap panel; calibrate each measure to a declared audience/critic construct; test country/genre/language/content-type bias, missingness, evidence volume, source dropout, and rank stability; then publish model version, weights, uncertainty/eligibility, and component scores. If calibration is not robust, keep source scores side-by-side and do not claim a consensus score. TMDB remains a separate signal, not a fallback label for IMDb or RT.

No minimum title count, vote threshold, shrinkage constant, critic/audience weighting, or confidence cut-off is approved yet. Derive policy from permitted data and a documented validation study.

### World and country rankings

Country-specific rankings are the primary unit. Do not average country scores to create a world score without an explicit user-facing meaning. Future world views should be separate:

- **Global catalogue view:** deduplicate the union of titles available to a platform across eligible markets, then calculate one title-level measure over that union. Show country coverage and the market/time scope.
- **Average market view:** calculate each eligible country's platform result first, then weight markets by a published rule (equal-country weighting is a defensible default to test). Show countries included and excluded.

Never silently weight by provider popularity, available source coverage, or number of titles. Incomplete countries are excluded transparently, not treated as zero.

## Feature map and trust boundaries

| Feature | Data/logic needed | Trust boundary |
|---|---|---|
| Home and live status | Latest successful source-run times and coverage | Show actual timestamps and stale/error state; no fake live counter. |
| Country rankings | Complete eligible snapshots per provider/offer/format/metric | No cross-country inference; no exact rank below validated policy. |
| Genre pages | Governed genre mapping and deduplicated title set | Combined score uses all eligible genre titles directly; row shows movie/TV subscores. |
| Platform pages | Provider identity, offers, catalog snapshots, source measures | State feed coverage and exact offer universe; no “all services” claim. |
| Originals | Dated service-specific production/commissioning/exclusivity claims | Separate produced/commissioned/co-produced/branded/exclusive licensed; never infer from marketing alone. |
| Documentaries/anime/animation | Versioned taxonomy and source evidence | Facets may overlap movie/TV; disclose mapping and unknowns. |
| Cancelled shows | Status claims plus official/source evidence | Distinguish canceled, ended, complete, hiatus, and uncertain. Keep separate from platform score. |
| Renewal petitions | Permitted external URL, title match, petition publisher and checked date | Link out; do not scrape signatures or imply representative demand. Own votes need anti-abuse, moderation, and privacy design. |
| Monthly/annual awards | Frozen, eligible snapshot and published category rule | No awards until history/completeness/eligibility gates pass; correction history required. |
| Period filters (v2) | Availability history and release dates | Make date basis explicit; only activate when retention rights permit. |

## Delivery roadmap

### 0. Current base — completed/in progress

Keep the editorial UI, no-invented-data states, attribution, server-only TMDB connector, credential setup, source error handling, and exact source timestamps. No paid sources.

### 1. Source accounts and live pilot

The account holder reviews/accepts terms and configures TMDB locally. Obtain the requested IMDb and Rotten Tomatoes rating access through approved no-cost routes if offered; do not scrape or bypass their terms. Separately evaluate a Watchmode Developer key as a second non-commercial availability feed after reviewing the current terms; it is a pilot, not an automatic purchase. Compare permitted feeds on real scoped samples across India, US, and UK by provider, offer, movie/series, genre, language and popularity. Capture missing records, identity mismatch, availability disagreement, rating coverage, API calls/credits, and response lag. No external terms accepted by Codex.

### 2. Coverage and rights decision

Build a source-by-country/provider/offer/field coverage matrix from actual feeds. Request free approved IMDb and RT integration access as priorities. Ask JustWatch for a partner sample/quote and written rights if free sources fail breadth, cadence, complete snapshots, commercial use, or history needs. No purchasing without owner approval; do not silently replace the requested ratings if no permitted free access is offered.

### 3. Multi-source domain and ingestion

Once terms allow required storage/use, introduce PostgreSQL migrations, source/rights registry, ingestion runs, normalized observations, canonical entity mappings, offer history, and a scheduled worker. Add idempotence, bounded retries, reconciliation and manual correction audit trails. Keep current UI working without a source credential.

### 4. Rating evidence and ranking engine

Validate per-source metric semantics, mapping coverage, identity, completeness and eligibility. Implement deterministic backend source-native averages and separate movie/show/genre rankings; show title counts and missingness. Do not implement a composite until a calibration study supports it.

### 5. Product features

Platform/title detail, filters and evidence drill-down; taxonomy-backed documentary/anime/original pages; frozen awards after sufficient eligible history; cancellation/status facts; later petition links or first-party votes after abuse/privacy design.

### 6. World view and all-market rollout

Enable countries one by one when source access, provider mapping, completeness, freshness, and rights pass. Define global-catalogue and average-market views separately and publish inclusion/coverage. Do not promise all countries until the measured coverage matrix supports that claim.

### 7. Public release gates

Field-by-field rights and attribution review; coverage/completeness audit; scoring validation and rank-sensitivity review; secret isolation, endpoint abuse limits, data deletion/retention workflow, backups and restore drills; accessibility/performance/security review; public source/methodology/limitations pages. A paid source or managed service needs owner approval and measured need.

## What not to do

- Do not treat TMDB as the definitive or only future source.
- Do not scrape provider sites, IMDb, Rotten Tomatoes, or petition pages.
- Do not equate an API key with permission to cache, republish, commercialize, or derive a rank.
- Do not combine data just because two APIs return the same-looking field.
- Do not count seasons/episodes as extra shows in a series catalogue mean.
- Do not hide source coverage or make missing data look like zero.
- Do not present a free-tier pilot's supported countries as an all-country product.
- Do not let campaign votes or petition size change catalogue quality ranks.
- Do not purchase a source, hosting tier, or agreement without explicit approval.

## Current official source references

- [TMDB API FAQ, non-commercial use, attribution and no SLA](https://developer.themoviedb.org/docs/faq)
- [TMDB movie discovery API](https://developer.themoviedb.org/reference/discover-movie)
- [TMDB provider data and JustWatch attribution](https://developer.themoviedb.org/reference/movie-watch-providers)
- [Watchmode plans and country/credit limits](https://api.watchmode.com/pricing)
- [Watchmode API terms, cache/storage and image rights](https://api.watchmode.com/tc)
- [JustWatch Content Partner documentation](https://apis.justwatch.com/docs/content_partner/)
- [IMDb dataset use limits and commercial licensing path](https://help.imdb.com/article/imdb/general-information/can-i-use-imdb-data-in-my-software/G5JTRESSHJBBHTGX)
- [Rotten Tomatoes data licensing request](https://www.rottentomatoes.com/help_desk/licensing)
- [Next.js security headers](https://nextjs.org/docs/app/api-reference/config/next-config-js/headers)
- [Next.js production browser source maps](https://nextjs.org/docs/pages/api-reference/config/next-config-js/productionBrowserSourceMaps)
- [OWASP Bot Management and Anti-Automation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Bot_Management_and_Anti-Automation_Cheat_Sheet)
