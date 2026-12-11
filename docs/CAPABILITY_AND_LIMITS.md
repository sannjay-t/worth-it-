# Worth It? — What We Can and Cannot Promise

**Reviewed:** 11 December 2026  
**Purpose:** Convert the product idea into claims the service can support, and give each current limit a dependable way to handle it. This is the full can/cannot register and companion calculation review for `CODEX_DISCOVERY_AUDIT.md`.  
**Owner correction (11 December 2026):** Product UI must use real source data only. No invented titles, ratings, catalogue counts, or platform rows. If a source is not configured, show a truthful empty/setup state. The selected first feed is the free, non-commercial TMDB developer API, conditional on the account holder accepting its terms and the app meeting TMDB and JustWatch attribution requirements. No credential is currently configured, no live call has been made, and no commercial rights are confirmed. See `REAL_DATA_IMPLEMENTATION.md`.

## Capability matrix

| User goal | Can the product do it? | What it cannot honestly promise today | Dependable approach |
|---|---|---|---|
| Rank services in India, US, and UK | A non-commercial prototype can query TMDB's actual country/provider/offer-scoped data after a credential is configured | That every service/title is represented, that TMDB is licensed for commercial use, or that a feed result is playback verified | Publish only source-returned provider scope. Show covered, excluded, stale, capped, and unsupported scope. Mark partial results incomplete and do not give them a definitive rank. |
| Say which service has the best catalogue | Yes, as a defined comparison of the observed catalogue's reception | One objective, universal answer; an average over rated titles is not necessarily the average of the full catalogue | Name the metric and population, show title count and score coverage, and label the result “highest measured [source] reception among eligible titles.” Add quality/availability limitations beside the rank. |
| Identify what is available now | The service can report an offer observed by a licensed source at a stated time | Guaranteed playback, account-tier access, or second-by-second truth from a delayed feed | Store offer type, country, provider, package/tier, source update, ingestion and verification timestamps. Say “reported by [source]” and “last verified.” Use direct checks only where lawful, and label them separately. |
| Track additions and removals | Yes, when it receives repeat, scoped, complete observations and can retain history | Treat an omitted title as removed after a timeout, failed job, or incomplete feed | Keep append-only observations and events. A removal candidate requires a successful complete sync for that exact scope and the pre-approved confirmation workflow. A failed/partial sync changes freshness, not availability. |
| Show current and historical catalogue counts | Yes, for a source and provider scope that has a completeness definition and permitted retained snapshots | A complete title count from a partial or unknown feed; valid old history before collection began | Display the feed scope and snapshot date. Start history when the licensed feed starts; do not backfill guessed history. Use “observed count” when completeness is unknown. |
| Keep historical results after a vendor contract ends | Only if the licence explicitly permits retaining source fields and derived snapshots after termination | Assume that a paid subscription gives perpetual rights to its cached or derived history | Negotiate post-termination retention rights before using that source for awards/trends. If the vendor requires deletion, comply and show a clearly disclosed history gap or stop using those results. |
| Show movies, shows, documentaries, anime, animation, and originals | Yes, as governed facets over canonical movie/series units | Mutually exclusive or globally consistent classifications from unverified provider labels | Keep movie/series as the primary v1 format. Treat documentary/anime/animation/genre as facets. Store original-type, country, evidence, source, confidence, and effective dates. |
| Rank a genre by combined movies and shows and show each split | Yes, and the calculation is straightforward for a single compatible metric and eligible set | A mean of the movie and show means as the combined score; a stable taxonomy without governed mappings | Deduplicate each canonical title once per genre. Calculate the combined mean from all eligible scored titles in that genre. Show the movie and series subsets as separate columns. Version the taxonomy. |
| Blend audience and critics into one score | It may be possible after measurement and licence validation | A defensible composite from arbitrary weights, scale conversion alone, or mixed vote/review counts | Initially show source-specific audience and critics' measures. Later define the target construct, license each field, calibrate transformations, test missingness/bias/rank sensitivity, and version the validated method. |
| Compare ratings across countries | The same title catalogue offer can be country-specific while its reception metric is shown with source scope | That a global IMDb/RT/source rating represents local audience reception in India, US, or UK | Label the rating population as source-global or market-specific. Use market-specific ratings only when a source actually provides them. Never copy an offer or rating into another country by inference. |
| Show review/vote evidence volume | Yes, source by source and with each count's definition | One “total reviews from everything” that implies independent or comparable evidence | Show distinct titles with data, source vote counts, critic-review counts, and audience-rating counts separately. Do not sum counts across sources. |
| Produce one “world” rank | A future global view is possible after defining its population and weighting | A meaningful global score by casually combining country ranks or catalogues | Keep v1 country-specific. Later define either a title-deduplicated global catalogue or a market-level aggregate, state market/title weights, analyze bias, and label it as a different metric. |
| Rank popularity-weighted quality | Yes, as a separate metric if an attention source and derived-use rights exist | Popularity as quality; combined vote totals from sources with overlap or different semantics | Use one licensed attention measure first, disclose it, choose a documented transformation/cap from validation, and publish alongside equal-title catalogue reception. |
| Give monthly awards | Yes, once repeated snapshots are comparable | An award that changes retrospectively with an unversioned formula or current source corrections | Freeze each eligible snapshot and methodology version, state coverage/eligibility, and publish an explicit correction policy. Separate current-catalogue awards from new-release awards. |
| Show canceled shows people want renewed | A separate, moderated campaign feature is technically possible | Petition activity as representative demand, verified signatures from a link preview, or a score contribution to the current catalogue | Defer from v1. If built later, accept identified campaign links/submissions, retain provenance and dates, moderate abuse, explain that participation is self-selected, and rank only by a clearly named campaign metric. Do not call it “most wanted by viewers.” |
| Use posters, logos, artwork, synopsis, ratings, and deep links | Yes, field by field when the rights permit | Public visibility or an API key as permission to reproduce any of these fields | Obtain field/use-specific public display, cache, derivative, and attribution rights. Use neutral text-only presentation or cleared/licensed assets until then. |
| Update continuously | The app can recalculate after a permitted upstream update and notify readers of a new snapshot | “Real-time” when the source itself updates daily, on an unknown cadence, or with unknown collection lag | Show source timestamp, ingestion timestamp, verification timestamp, snapshot time, and status. A paid source's contractual cadence can improve freshness but must be observed and measured. |

## A reliable response to the hard limits

Some promises cannot be made reliable by adding code. The reliable solution is to narrow the claim and measure the remaining error:

1. **“Every streaming service” → a declared coverage universe.** For each country list included services, offer classes, exclusions, last successful sync, and known gaps. Expand only when source rights and audited coverage pass.
2. **“Live” → timestamped freshness.** Show when the source updated, when Worth It? ingested it, and whether the scope was complete. If the feed goes stale, preserve the last snapshot but label it stale or provisional.
3. **“Actually watchable” → source-reported versus directly checked.** A licensed offer feed supports “reported available,” not playback guarantee. If a lawful direct check is feasible, show it as a separate check with time and limitations; never imply account-specific access when it was not tested.
4. **“Most accurate catalogue” → audited error rates.** Sample across country, provider size, content type, language, and offer type. Measure matching precision/recall and classification error. Agree thresholds before scoring, publish scope and audit date, and block unsupported rows.
5. **“One trusted average” → parallel source measures first.** Use each source's native semantics. Only introduce a composite after rights, model calibration, missingness and bias analysis, and rank sensitivity pass.
6. **“All reviews combined” → evidence panels.** Show counts per source and semantic type. Any future deduplication requires review-level identifiers and rights; absent that, overlap is unknown.
7. **“World best” → defer or define a separate statistic.** Do not pool or average country ranks. A global score needs an explicit market and title sampling rule and sensitivity analysis.
8. **“Most requested cancellation reversal” → a moderated campaign list.** Show petition links and dates as individual campaigns, identify the campaign source, and disclose self-selection. Do not claim the count measures all fans or affected viewers.
9. **Unknown historical catalogue → prospective history.** Preserve authorized snapshots from the first approved ingest onward. Never present reconstructed history as observed fact.

## Reliability controls required before a defensible public ranking

- Signed/approved field-level rights record and an identified source of record for each field.
- Vendor sample profile: field definitions, exact market/provider coverage, timestamp meaning, completeness semantics, update lag, and correction process.
- Canonical identity controls for remakes, alternate cuts, title/season/series scope, and duplicate source IDs.
- Sync completeness by country/provider/content/access scope; idempotent ingestion; bounded retries; backoff and rate-limit handling.
- Append-only observations and auditable corrections. Missing from a partial feed never means removed.
- Manual stratified audits and error rates for title matching, offer type, country, and status.
- Check source lineage: two vendors can share an upstream dataset, so agreement between them is not automatically independent confirmation. Preserve provenance and compare with a manual sample.
- Per-source coverage and freshness attached to every result; no precise rank for a scope failing its published eligibility policy.
- Snapshot and method versions, reproducible input manifest, and source termination/deletion handling.
- Spend alerts, backups/restore, secrets management, access separation, security review, and an operational owner before public release.

No single paid feed, monitoring service, or algorithm makes these controls unnecessary. Paid contracts can grant access and define service obligations; they do not eliminate source lag, missing titles, identity errors, or biased ratings. A private non-commercial prototype may make live requests after the account holder accepts the source terms and attribution is implemented, but it must expose these limitations.

## Calculation review

### Is the existing equal-title formula acceptable?

The handover's `mean(adjusted_title_quality for eligible unique titles)` is **mathematically sound as a defined equal-title catalogue summary**, provided every included value is a compatible measure from the same source/model, each title is counted once, eligibility is explicit, and missingness is reported. It answers: “What is the mean of this source's measure across the eligible titles in this observed catalogue?”

It does **not** prove objective catalogue quality, represent unrated titles, correct source bias, or make different providers' rating systems comparable. If ratings are missing for many titles, the name should be “mean [source] reception among rated titles,” alongside the percentage of the observed catalogue rated. A source-specific adjustment is not mandatory until evidence supports it; do not insert `adjusted_title_quality` as if an approved model already exists.

Use these separate quantities:

```text
observed_catalogue_count = unique canonical titles in the declared offer scope
source_rated_count       = unique titles with a valid metric from source S
source_coverage          = source_rated_count / observed_catalogue_count
source_mean              = sum(source-native title value for eligible titles) / eligible rated title count
```

`source_mean` is null when no eligible titles have a valid value. A missing title score is never zero. If source-specific evidence counts exist, display them with their own meaning; do not merge them into one count.

### Genre aggregation check

For a single source and metric, if there are 90 eligible horror movies with a mean of 80 and 10 eligible horror series with a mean of 60, the combined equal-title result is:

```text
(90 × 80 + 10 × 60) / (90 + 10) = 78
```

The simple average `(80 + 60) / 2 = 70` is wrong for this title-equal population. The combined result should be calculated from the unique scored titles, with the movie and series scores shown separately. This assumes the same source semantics, scale/model, genre mapping, eligibility rule, and scoring unit apply to both subsets. If any of those differ, do not present a single combined score without a validated alignment.

For Rotten Tomatoes, an equal-title average of Tomatometer percentages means “the mean title-level percentage of positive critic reviews.” Pooling all positive and total critic reviews across the catalogue would weight titles by review volume and answer a different question. Both can be mathematically defined, but the equal-title version matches the proposed one-title-one-weight principle. Exact positive/total counts and permission to retain/derive from them must be confirmed; a rounded percentage alone is not enough to reconstruct them reliably.

### Low-evidence titles and rank stability

An unadjusted title-equal mean is a clear descriptive baseline, but a title with very few ratings can exert the same weight as a title with many ratings. This is not fixed by adding vote counts across sources or by inventing a universal shrinkage constant. The safe sequence is:

1. Show the source-published title value and source-specific evidence count separately.
2. Profile whether the source exposes meaningful counts/denominators and how the metric changes at low counts.
3. If the fields are licensed, fit a source-specific model that estimates a title-level expected value and uncertainty. For binary positive/total counts, a beta-binomial or hierarchical proportion model is a candidate; for bounded/ordinal audience ratings, use a model that fits that source's rating distribution. These are candidate families, not selected production models.
4. Estimate priors/hyperparameters from permitted data and validate them by genre, format, language, territory, and title age. Compare the adjusted catalogue result with the raw source-native mean.
5. Derive minimum evidence/coverage and rank-stability policy from the measured pilot. If the platform ordering changes materially under reasonable missingness/model/source perturbations, mark the result provisional or withhold a precise rank.

Do not advertise a generic confidence interval based on resampling titles from a fully enumerated catalogue. If uncertainty is modeled from rating samples, call it rating-model uncertainty and disclose assumptions; keep title-mix sensitivity as a separate analysis.

### Composite decision

The current document is right to reject its earlier example weights as production logic. A normalized 0–100 display scale is not a calibration. RT Tomatometer is positive-review approval, not a 0–10 critic mean; RT's Average of Rated Reviews is a separate metric. IMDb-style numeric audience ratings, RT audience approval, critic approval, critic mean ratings, and popularity are different constructs.

The proposed idea of taking the highest of the IMDb and Rotten Tomatoes platform averages is not a valid cross-source ranking rule. Those averages can have different scales, meanings, title coverage, and missingness. The maximum also rewards whichever source tends to report the larger number. Show separate source-specific rankings first; publish one composite only after a calibrated and validated model supports it.

For a future composite, use licensed source data to define a target construct and source-specific model. Only adjust small-sample title measures if count semantics and sufficient data support a model and its priors are estimated/validated. For critic positive/total counts, a proportion model can be considered if those exact counts are available and licensed; for bounded/ordinal audience ratings, choose a model appropriate to that source's rating distribution. Validate by market, language, genre, format, and title age. Test rank changes under source dropout, missingness assumptions, and plausible model choices. If rankings are unstable, publish source measures and coverage instead of a precise composite rank.

Popularity-weighted quality remains a separate future measure. A formula of `sum(weight × title reception) / sum(weight)` is only a mathematical shell until a licensed attention signal, weight transformation, and cap are validated. A logarithm does not make vote counts from different sites comparable.

## Paid versus free: what is actually known

“Free” can mean the code has no licence fee, an API tier is free for a narrow use, or the source data is free to republish. These are not equivalent.

| Layer | Status for Worth It? | Cost/rights conclusion |
|---|---|---|
| Next.js, React, FastAPI, PostgreSQL | Open-source software in the proposed stack | No software licence fee for ordinary use under their published open-source licences. Hosting, support, operations, and engineering still cost money. See [Next.js MIT licence](https://github.com/vercel/next.js/blob/canary/license.md), [React package licence](https://github.com/facebook/react/blob/main/packages/react/package.json), [FastAPI licence](https://github.com/fastapi/fastapi), and [PostgreSQL licence](https://www.postgresql.org/about/licence/). |
| JustWatch partner offers | Contract/partner access | Current public documentation says a partner contract and token are required. It lists locales for IN, US, and GB and daily updates, but no public price or Worth It? rights are confirmed; request a quote and written terms. |
| Watchmode API | Free Developer tier or paid Startup/Business/Enterprise plans | Developer is free for non-commercial use with attribution and up to 3 countries. Public pricing lists Startup at $349/month with 40,000 monthly credits and Business at $599/month with 100,000 credits for commercial use; endpoint costs vary. The plans advertise 54 countries/436 services. Paid terms allow non-image data in the customer's own app but prohibit resale/sharing, limit cache retention to an active subscription, and disclaim data accuracy/completeness/currentness. Confirm India/US/UK provider coverage, expected full-sync credit consumption, and the right to publish derived rankings and retain history after termination. |
| IMDb public datasets | Free only within stated personal/non-commercial limits | Not a free commercial source for this product. IMDb separately offers content licensing; price and permissions require a quote. |
| Rotten Tomatoes data | Business proposal/access review | No free commercial integration permission or public rate card confirmed. Fields, price, terms, display, and derivatives need written approval. |
| TMDB developer API | Free for non-commercial use with attribution | Not a commercial licence. Commercial use is available by contacting TMDB; price and terms are not stated in the public FAQ. |
| Trakt API Standard | Public policy permits certain commercial app uses without an individual commercial agreement | It is not a licence to bulk-harvest or mirror a catalogue or redistribute rankings data. Standard access is not suitable as a bulk source for this product. Premium can provide higher limits/endpoint access, but does not permit prohibited use. |
| Official streaming-service pages | Publicly viewable, but no general ingestion permission | Do not scrape or treat public visibility as a free data licence. Use only a permitted feed, contract, or narrowly scoped lawful manual audit. |
| Local development | Can use open-source libraries and a free non-commercial TMDB API credential | No paid provider or cloud bill is required for a local source-connected prototype. The workspace currently has no API credential, so it will show no source data until one is configured. |
| Production hosting/database | Can choose paid managed services | Recommended for lower operational burden if the plan meets backup, restore, security, support, and deployment needs. Plans have usage charges and provider dependency; compare export/restore, region, support/SLA, and spend controls before purchase. |

As examples only, public pricing pages reviewed 11 December 2026 showed Vercel Pro at **US$20/month**, Supabase Pro starting at **US$25/month** for a project, and Watchmode's paid commercial API plans at **US$349/month (Startup, 40,000 credits)** and **US$599/month (Business, 100,000 credits)**. At unchanged prices, Watchmode is US$4,188/year or US$7,188/year before taxes, usage changes, or other services. Usage, extra compute, taxes, and prices may change. These are not selected vendors or total project estimates. See [Vercel pricing](https://vercel.com/pricing), [Supabase pricing](https://supabase.com/pricing), and [Watchmode pricing and plan details](https://api.watchmode.com/pricing). A price or paid plan alone does not prove source accuracy, country/provider coverage, or a suitable service level.

### Technology spending recommendation

The owner now prefers real free feeds first and paid providers only if materially necessary. The TMDB developer API is the selected non-commercial prototype route. Watchmode Developer is a credible zero-cost alternative with a strict monthly credit budget; JustWatch partner access requires a contract and quote. Do not register or accept terms on the owner's behalf. If the project becomes commercial or needs broader coverage/reliability, compare Watchmode and JustWatch against the same audited sample and field-rights checklist. The owner must approve any purchase or paid contract. Paid infrastructure can wait until operational needs justify it.

## Official references checked

- Data terms/semantics: [JustWatch Partner documentation](https://apis.justwatch.com/docs/content_partner/), [Watchmode pricing](https://api.watchmode.com/pricing), [Watchmode API docs](https://api.watchmode.com/docs), [Watchmode terms](https://api.watchmode.com/tc), [IMDb data-use policy](https://help.imdb.com/article/imdb/general-information/can-i-use-imdb-data-in-my-software/G5JTRESSHJBBHTGX), [Rotten Tomatoes licensing](https://www.rottentomatoes.com/help_desk/licensing), [RT FAQ](https://www.rottentomatoes.com/faq), [TMDB FAQ](https://developer.themoviedb.org/docs/faq), [Trakt API Use Policy](https://developer.trakt.tv/docs/api-use-policy).
- Managed technology examples/prices: [Vercel pricing](https://vercel.com/pricing), [Supabase pricing](https://supabase.com/pricing), reviewed 11 December 2026.
