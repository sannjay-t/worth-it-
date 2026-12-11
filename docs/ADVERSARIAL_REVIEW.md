# Adversarial Review — Stream Index

**Status:** Earlier independent design review of the proposed product and assistant recommendations. The more recent `CODEX_DISCOVERY_AUDIT.md` and `CAPABILITY_AND_LIMITS.md` extend this review with current source documentation, capability boundaries, calculation review, and paid/free distinctions. Neither is legal advice, a statistical validation report, or confirmation of provider access.

**Owner direction update (11 December 2026):** The owner now requires real free-source feeds first and no synthetic product data. This supersedes the earlier recommendation near the end of this historical review to use a synthetic prototype. See `REAL_DATA_IMPLEMENTATION.md` for the active source and implementation rules.

## Executive verdict

The product concept is viable as a data product, but the earlier plan was too confident in three areas:

1. It treated several data sources as if their data could simply be combined after obtaining an API key. Rights are source-, field-, purpose-, territory-, display-, caching-, and redistribution-specific.
2. It proposed numeric scoring coefficients and eligibility thresholds before examining source distributions, overlap, coverage, bias, and validation results.
3. It used “live/real-time” language too loosely. A daily catalogue feed can be fresh and useful, but it is not second-by-second live. Provider feeds may themselves be delayed or incomplete.

The correct next step is not immediate feature coding. It is a discovery and validation phase that proves data rights, data coverage, title identity, availability semantics, and score behavior. Build the architecture to support the product, but do not publish real-world scores until the evidence and rights gates pass.

## What remains sound

- Independent ranking authority rather than a simple watchlist/availability aggregator.
- Country-specific rankings for India, US, and UK.
- Separate catalogue-quality and popularity-weighted views.
- Genre leaderboards showing combined, movies-only, and shows-only scores at once.
- Combined genre score calculated across the unique eligible titles in that genre.
- A reusable genre template.
- Period filtering deferred to v2 while reserving temporal data fields now.
- Immutable ranking snapshots and methodology versions.
- Source provenance, data-quality administration, and audit logs.
- Modular monolith rather than premature microservices.
- Synthetic fixtures are acceptable only in authorized automated tests; never use them as product data.
- Explicit freshness and coverage disclosure.

## Critical corrections

### 1. Do not assume a single “true” title score exists

IMDb user rating, Trakt rating, Rotten Tomatoes critic approval, Rotten Tomatoes audience approval, and critic mean scores measure different populations and constructs. They are not interchangeable. A Tomatometer of 90% means 90% of counted critic reviews are positive under RT's criteria; it does not mean critics rated the title 9/10.

A single Stream Index score is a product decision, not a fact discovered by averaging APIs. It requires:
- A stated target construct (e.g. broad audience reception, critical reception, or balanced reception).
- A source-specific transformation and calibration.
- A documented policy for missing sources.
- Validation for language, country, age, genre, format, and popularity biases.
- Sensitivity analysis showing whether ranks change materially under reasonable alternatives.

**Correction:** Keep source-native measures visible. Initially publish separate Audience Reception and Critics' Reception indicators. Add a composite only after the calibration study passes. If the product insists on a v1 composite, call it an explicitly provisional Stream Index composite and publish its formula and evidence limitations.

### 2. Generic Bayesian shrinkage is not one-size-fits-all

The earlier formula `R* = v/(v+m)R + m/(v+m)P` is a common conceptual shrinkage form, but it is not a universally valid adjustment:
- IMDb numeric ratings need a model appropriate to bounded/ordinal ratings and their vote distribution.
- RT Tomatometer is a proportion derived from positive/total critic reviews; a Beta-Binomial model is more appropriate if counts are available and the source permits use.
- RT audience approval may have a different numerator/denominator and audience process.
- Trakt rating aggregation may have different vote semantics and policy limits.
- A review count is not interchangeable with a user vote count.
- The prior `P` and strength `m` must be estimated/calibrated per source and appropriate population; arbitrary constants can distort smaller genres.

**Correction:** Implement source-specific statistical adapters. Do not force every source into one generic function. Record raw count semantics, denominators, priors, model version, and adjusted output. If the provider does not expose enough information, do not pretend to have statistically adjusted confidence.

### 3. Bootstrap confidence intervals need careful interpretation

A bootstrap over titles can describe how sensitive a catalogue mean is to the particular mix of titles, but if the catalogue is a finite, fully enumerated population, the title list is not a random sample from that catalogue. It is not automatically a confidence interval for the true score. It also does not capture:
- rating measurement error,
- missing-not-at-random titles,
- availability feed errors,
- source population bias,
- identity/matching errors,
- temporal staleness.

**Correction:** In v1, publish coverage, source composition, freshness, and a transparent evidence/confidence label. If using bootstrap, label it as title-mix sensitivity or model-based uncertainty and explain assumptions. Do not present it as a generic 95% confidence interval without a defensible sampling model.

### 4. Fixed minimum thresholds were invented too early

Earlier suggested minimums (e.g. 100 overall titles, 30 movies, 20 shows, 10 genre titles) were examples, not evidence-based thresholds. A fixed title count and coverage percentage do not guarantee representativeness. A niche genre with 12 titles may be complete; a large genre with 100 titles may be missing an entire provider segment.

**Correction:** Build an eligibility policy with configurable thresholds, but select values after data profiling and sensitivity analysis. Show provisional/unranked status where required. Include both rated-title coverage and source-specific coverage.

### 5. Availability data is not the same as guaranteed playback

A partner feed may be authoritative about its own collected catalogue observation, but that is not proof a user can play the title at this moment. Offers can be geo-restricted, account-tier-specific, temporarily unavailable, misclassified, or delayed in removal. Some services offer add-on channels, rent/buy, or third-party storefront offers.

**Correction:** Model source-confirmed availability separately from playback-confirmed availability. Use exact offer types and territory. Display “last checked” and “reported by source” language. Never say “guaranteed available” unless the system performs a lawful, technically valid playback check for the relevant user context—which may not be possible or desirable.

### 6. “Live” needs to be replaced with freshness semantics

A daily feed cannot support a live badge in the ordinary sense. SSE only pushes a notification that a new internal snapshot is ready; it does not make the upstream provider data real-time.

**Correction:** Avoid “Live” as a generic claim. Display e.g. “Availability data last refreshed 08:15 UTC, 11 Dec 2026” and “Source reports daily updates” where supported. Separate source update time, ingestion time, verification time, and ranking generation time.

### 7. Rights are a first-class architecture dependency

A technical API key does not automatically permit:
- long-term storage,
- display of source data,
- commercial use,
- derived scores,
- caching,
- image/poster use,
- redistribution,
- cross-source matching,
- historical snapshots,
- export/download,
- territory-wide catalogue mirroring.

**Correction:** Build a rights register for every source and field. No provider adapter should go live until purpose, territories, retention, caching, attribution, derivative use, commercial/public display, and termination obligations are recorded and approved.

### 8. Popularity weighting is harder than the earlier plan implied

Summing IMDb votes, Trakt votes, and other source counts is invalid if populations overlap or source counts differ in meaning and scale. A logarithm does not solve those semantic problems.

**Correction:** Choose one licensed attention signal, or calibrate a multi-source attention model using overlap/coverage evidence. Keep popularity-weighted results separate and disclose the signal. Do not interpret popularity as quality.

### 9. Originals classification is ambiguous

“Original” can mean commissioned, produced, co-produced, exclusive distribution, first-run, platform-branded, or merely licensed in a market. A platform can label content an Original in one country while licensing it elsewhere.

**Correction:** Store classification type, territory, evidence, validity interval, and confidence. Offer strict and broad definitions only if each is operationally defined. Do not silently combine platform marketing labels with production ownership.

### 10. Genre taxonomy and title identity need governance

Genres are inconsistent across metadata providers. A title can have many genres, regional labels, subgenres, and format-specific taxonomy. Duplicate titles, remakes, different cuts, specials, seasons, and anthology series can corrupt counts.

**Correction:** Create a versioned internal taxonomy and mapping provenance. Define canonical title identity and counting policy. A series counts once as a series in TV catalogue rankings; episodes/seasons do not inflate the number of distinct shows unless a separate episode-level metric is explicitly designed.

## Additional product risks that were under-specified

- **Market definition:** country availability can depend on region, language, account tier, add-on subscription, ad tier, and device.
- **Platform identity:** Prime Video marketplace, add-on channels, and standalone services need distinct provider/offer relationships.
- **Catalogue completeness:** a source may cover only selected platforms or content types; rankings across uneven coverage can be misleading.
- **Source survivorship:** feeds may remove records or change identifiers; retain raw observations and tombstones.
- **Rating manipulation and brigading:** source ratings can be manipulated; do not imply the product independently verifies audience sentiment.
- **Language and regional bias:** global ratings can underrepresent local-language titles and markets.
- **Popularity bias:** popularity-weighting tends to favor high-exposure titles and major-language markets.
- **Availability by tier:** one platform may have multiple subscription tiers or add-on services; “available on platform” needs exact semantics.
- **Legal exposure:** public display of posters, logos, synopsis, ratings, review counts, or derived datasets may each have separate rights.
- **Commercial viability:** source licensing may be expensive or unavailable; product economics must be tested before building around a single vendor.
- **Operational resilience:** provider outages, schema changes, rate limits, and source termination require fallback plans.
- **Ranking gaming:** platforms may promote or change catalogue strategy; methodology and eligibility must resist manipulation.
- **Historical truth:** snapshots must preserve what the system knew at the time, not overwrite history with corrected current data.

## Recommended product positioning

Describe Stream Index as an independent, evidence-led catalogue analysis and ranking product. Avoid calling it an authoritative statement of objective film quality. The scores are a transparent model built from licensed third-party evidence and verified catalogue observations.

## Go / no-go gates

### Gate A — Source feasibility
For each source, obtain written evidence of permission for the intended fields, territories, storage, derived calculations, public display, caching, historical retention, and commercial use. If no source can legally provide sufficient country-specific availability coverage, narrow the launch scope or change the product promise.

### Gate B — Catalogue quality
Measure provider coverage, missingness, stale records, title match accuracy, false positives, false negatives, and offer-type accuracy on a manually audited sample across all three countries.

### Gate C — Scoring validation
Run source distributions, correlations, rank sensitivity, missing-data sensitivity, language/genre/format bias checks, and outlier analysis. Compare alternative weights. Publish no composite as “validated” until this work is complete.

### Gate D — Product claims
Use exact freshness labels. Define “available,” “catalogue,” “original,” “quality,” and “popularity-weighted” in public methodology.

### Gate E — Release readiness
Only publish real-world rankings after rights, data quality, calculation reproducibility, and public disclosures pass review.

## Revised recommendation

Proceed with the real-feed foundation described in `REAL_DATA_IMPLEMENTATION.md`: a server-only, non-commercial TMDB connector, no data rows without an owner-configured credential, and no persistent source storage until retention/derived-use rights are reviewed. Do not build the production ranking model around fixed weights or assume that IMDb, RT, TMDB, JustWatch, or Trakt can be used commercially or at scale without the applicable rights and endpoint rules.
