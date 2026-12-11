# Worth It? — Independent Discovery Audit

**Review date:** 11 December 2026  
**Status:** Product and data feasibility review; not legal advice, a vendor commitment, or statistical validation.  
**Evidence boundary:** Public official documentation was checked on the review date. No provider contract, sample feed, licence, observed sync, or real catalogue data was supplied.

For the full feature-by-feature can/cannot map, reliability workarounds, paid/free distinctions, and worked scoring review, see `CAPABILITY_AND_LIMITS.md`.

## Owner direction update (11 December 2026)

After this audit was delivered, the owner explicitly rejected synthetic product data and directed the project to use real free feeds first, with no paid source yet. The owner has now clarified that the full product must use multiple purpose-specific sources and cannot rely on TMDB alone. TMDB remains the first local non-commercial connector; Watchmode is a possible second free-tier pilot after the account holder reviews its current terms. Neither is assumed complete or authoritative. No credentials or production licences are present. See `REAL_DATA_IMPLEMENTATION.md` and `FULL_SCALE_DATA_PLAN.md` for the active source decision and multi-source build plan.

## 1. Executive verdict

**Viable with constraints.** The idea has a useful, understandable core: compare the titles people can access through streaming services in a chosen country, show reception evidence and catalogue coverage, and let readers inspect why a service ranks where it does. The country, genre, evidence, freshness, and history requirements fit a data product with a modular backend and an editorial-style web experience.

The current handover is unusually careful about source rights, availability history, missing data, and score reproducibility. It correctly rejects invented coefficients and “real-time” claims. Its main weakness is that it still reads as if a universal platform score is the natural first output. It is not. Different ratings sources measure different things, their coverage may differ by market and title, and a score over only the rated subset can reward a platform whose unrated catalogue is simply missing from the calculation.

The strongest product definition is therefore **a transparent comparison of country-specific catalogues, with separate reception measures and explicit evidence coverage**. A single Worth It? composite can remain a product goal, but it should be published only after rights, field semantics, coverage, missingness, calibration, and rank sensitivity have been demonstrated. Until then, use source-specific audience and critics' views; do not describe either as an objective measure of quality.

The most consequential constraints are:

- **No source rights or production data are confirmed.** Public API documentation does not grant the needed commercial display, caching, historical retention, or derived-score rights.
- **Availability feeds can establish what a source reported, not guaranteed playback.** “Live” should mean an internal snapshot is recent only if the UI says when its data was observed and by whom.
- **“Every service” is not a workable coverage promise without a contracted, measurable provider list.** Publish exactly which providers and offer types are covered in each country.
- **A “world” ranking is undefined.** Pooling each country's catalogue, averaging country ranks, or weighting by population produce different products. Keep it out of v1 pending a decision.
- **The cancellations/petitions idea is a separate community product.** It should not affect current catalogue rankings and needs its own evidence, moderation, and source-rights design.

At audit time, the right next engineering step was the real-feed foundation described in `REAL_DATA_IMPLEMENTATION.md`. Since then, a Next.js base app and server-side TMDB connector have been added, with no synthetic product data. The workspace's initial state had no source tree or Git repository; the current state has both. The next step is a permitted, measured, multi-source pilot—not treating the first connector as the final data system. `FULL_SCALE_DATA_PLAN.md` defines the country-by-country source and release gates.

## 2. What I understand the idea to be

From the original prompts, the intended service is more than a “where to watch” list. A reader chooses a country and a category, then compares services by the reception of the movies and shows available there. The reader can inspect the included titles, counts, rating evidence, access type, and freshness. A genre view is one genre at a time and shows the combined movie-and-show result alongside movie-only and show-only results. The product may later cover originals, documentaries, anime, awards, catalogue changes, and canceled shows with renewal petitions.

That interpretation is broadly preserved in the handover. The handover correctly carries forward the three launch markets (India, US, UK), the one-genre leaderboard, the combined plus movie/show breakdown, the v2 period filter, and the need to disclose freshness and source coverage. The owner later clarified that the prototype must use real free-source data rather than synthetic product data.

There are several places where the handover turns an idea into a decision too early or leaves a key definition implicit:

- **“Overall world”** was not resolved. A global aggregate is not the same question as “best catalogue in a country.” The country catalogues overlap, country sizes differ, and rating populations are not necessarily local. A global result needs a named aggregation rule and should be a separately labelled measure.
- **“Average score”** can mean a platform mean of title ratings, a title-weighted mean, a pooled vote mean, a critics' approval percentage, or a blended index. These have different meanings. Equal-title weighting is a reasonable transparent starting point for one source-native catalogue mean, but it does not make ratings from different sources comparable.
- **“Number of reviews combined from everything”** should not be implemented as one sum. A critic-review count, audience-vote count, and platform rating count can overlap and have different definitions. Show counts by source and evidence type, and show the count of titles with that source's metric.
- **“Available”** needs to distinguish subscription/included, ad-supported, free, rent, buy, and add-on-channel offers. The handover models these well but does not recommend a clear default ranking universe. A sensible proposal is to rank no-extra-title-fee catalogue offers by default, report subscription and ad-supported coverage separately, and keep rent/buy and add-on channels outside that default unless the owner chooses otherwise.
- **Movies, shows, documentaries, anime, animation, originals, and genres are not all exclusive categories.** A documentary can be a film or series; anime can be a film or series; a title can have several genres; “original” is a territory- and evidence-dependent relationship. These should be separate facets with clear definitions, not one mutually exclusive category list.
- **Canceled shows and renewal petitions** were carried into the handover but not integrated into a clear information architecture. They are not current catalogue inventory. Give them a later, separate “Renewal campaigns” experience and never mix petition volume into a catalogue score.
- **“Live”** is a user aspiration, not a verified source characteristic. Update the site when sources actually update; label the feed's observed timestamp and status, rather than implying guaranteed real-time playback.

### How well the prior conversation was interpreted

The previous assistant captured the central product correctly and improved it materially by surfacing rights, offer-level availability, source-specific metrics, missingness, immutable snapshots, and honest freshness. It also correctly moved period filtering to v2 and retained the combined/movie/show genre row.

It did not fully resolve whether “worldwide” means an aggregate, omitted non-film/series content types and the distinction between facets and categories, and left the default access model and first score construct open. Monthly awards and petitions were kept as features without enough emphasis that they depend on frozen, comparable snapshots and separate source governance. The handover also presents a large conceptual architecture before confirming source feasibility or the smallest useful release. This audit narrows the base project to a small, real-feed prototype. The later owner direction selects a free non-commercial TMDB/JustWatch path and forbids invented product data.

## 3. Product ambiguity register

| Term | Risk if left undefined | Recommended working definition |
|---|---|---|
| Best catalogue | Suggests objective truth; conceals size, missing titles, and the rating population | “Highest measured reception among eligible titles in the stated country and access universe,” accompanied by coverage and the measure used |
| Catalogue | May include anything a service sells, including add-ons and TVOD | A country/provider-specific set of offers observed in a snapshot; show title count and offer-type scope |
| Available | Can be misread as guaranteed playback or subscription inclusion | An offer reported by a named source for a named country, provider, access model, and time; show verification state and last observation |
| Live / real-time | Implies immediate, complete, playback-confirmed data | Avoid “live” unless upstream behavior is contracted and observed; show source update, ingestion, verification, and ranking timestamps |
| Overall / worldwide | Ambiguous population and weighting | V1 is one country at a time. Defer a global aggregate until its market/title weighting and interpretation are approved |
| Quality | Combines craft, critics, audiences, and platform strategy into one claim | Call source-native values audience reception, critics' approval/mean, or a named Worth It? measure. Document any later composite as a model, not fact |
| Average | Can mean title-equal, vote-pooled, or source-mixed | For one source-native catalogue mean, begin with the arithmetic mean of eligible unique-title values, with stated exclusions. Keep vote-pooled metrics separate |
| Popularity | Can be mistaken for quality or inferred from incompatible counts | A distinct attention metric from one licensed signal, or a validated composite; disclose its source and transformation |
| Review / vote count | Count types and populations differ | Preserve source-specific evidence counts and labels; never add cross-source counts as independent evidence |
| Original | Marketing label, exclusive licence, commissioning, and production ownership differ | Versioned classification types with market, source, evidence, confidence, and validity dates |
| Genre | Provider taxonomies vary; titles can have multiple genres | Govern an internal versioned taxonomy and provenance-backed mappings; count a title once within each genre |
| Anime / animation / documentary | These can be media/format or subject classifications, not mutually exclusive title types | Make these cross-cutting facets. Keep film and series as the primary v1 format split |
| Platform | Storefront, add-on channel, bundle, and service may be conflated | Model the consumer-facing provider separately from an add-on/channel offer and package |
| Canceled / renewal demand | Cancellation status and petition activity have different sources and meanings | Separate title status from user-submitted campaign evidence; no effect on current availability or quality ranking |
| Award | Monthly “best” can shift due to source refresh or method changes | Decide award population and freeze the exact input and methodology snapshot; distinguish current-catalogue awards from new-release awards |

## 4. Source-rights feasibility matrix

The review below records public documentation, not permission for Worth It?. “Unknown” means no contract or written vendor response is available in the project. Reviewed 11 December 2026.

| Provider | Intended fields and use | Territory / commercial status | Cache, retention, derived scores, public display, attribution | Unresolved items and evidence |
|---|---|---|---|---|
| **JustWatch Partner API/data dump** | Country-specific title offers, provider, access type, prices, deep links, identifiers; availability universe for ranking and title pages | Official partner documentation describes products, supported country locales including India (`en_IN`), US (`en_US`) and UK (`en_GB`), and says access follows a concluded contract and partner token. It describes daily data updates, but that is not an SLA or a promise for every provider. Commercial rights for this product are unconfirmed. | Documentation requires a JustWatch link beside availability integrations and describes branded links. Contract determines exact caching/retention, historical use, derived-ranking rights, coverage, permitted display, and termination. | Obtain written territory/provider/offer coverage, completeness definition, source lag, refresh behavior, retention, public display, derivative score, history, pricing, and correction terms. [Partner getting-started documentation](https://apis.justwatch.com/docs/content_partner/) and [API documentation](https://apis.justwatch.com/docs/api/). |
| **Watchmode API** | Country/provider offers and links; candidate IDs, metadata, rating fields, changes and departures | Official pricing currently lists 54 countries/436 services and commercial Startup ($349/month, 40,000 monthly credits)/Business ($599/month, 100,000 credits) plans; endpoint credit cost varies. Its free Developer plan is non-commercial. Exact IN/US/GB and provider scope must be confirmed. No contract/account has been selected. | Paid terms allow display/combination of non-image data in the customer's app, forbid resale/sharing, permit caching while the subscription is active, and require data to be kept current. Third-party image rights are not included. Terms disclaim complete/current accuracy. Whether derived ranking outputs and historical snapshots may persist after termination needs written confirmation. | Request a country/provider sample, metric provenance, timestamp/completeness definitions, credit cost for a full sync, derived-score permission, termination/deletion treatment, corrections, and service commitments. [Pricing](https://api.watchmode.com/pricing), [API docs](https://api.watchmode.com/docs), [API terms](https://api.watchmode.com/tc). |
| **IMDb** | Audience rating and vote count; possibly identifiers/metadata; per-title source-native audience measure | Public IMDb datasets are limited to personal, non-commercial use and may not be republished/repurposed as an online database. IMDb separately offers content licensing, but no Worth It? agreement exists. Dataset policy does not establish country-specific rating semantics. | Public dataset terms do not authorize this public/commercial product. Commercial storage, display, cache, retention, historical snapshots, and derived-score use must be in a written licence. Any attribution is licence-specific. | Ask which fields and derived measures can be licensed, in which territories, with what retention and public display rights. [IMDb data-use policy](https://help.imdb.com/article/imdb/general-information/can-i-use-imdb-data-in-my-software/G5JTRESSHJBBHTGX), [commercial content licensing](https://help.imdb.com/article/imdb/general-information/content-licensing/GZGA5HDQ8NE97LVR). |
| **Rotten Tomatoes** | Tomatometer, Popcornmeter, possible critic mean where licensed, and source-defined review/rating counts | Integrating data or trademarks requires a business proposal and access review. Territory, commercial terms, and available fields are not confirmed. | Public licensing instructions require attribution where RT content is displayed and linking scores/reviews back to the corresponding title page. Caching, retention, history, and derived-score use require written terms. | Confirm which metrics/counts are available, whether market-specific measures exist, source update and snapshot rights, commercial price, display/branding/link requirements, and derived use. [RT licensing guidance](https://www.rottentomatoes.com/help_desk/licensing), [RT metric definitions](https://www.rottentomatoes.com/faq). |
| **TMDB** | Candidate metadata, IDs, and artwork for title identity/display | Free API terms are for non-commercial use with attribution; the FAQ directs commercial projects to a commercial licence. No licence exists. The FAQ also states TMDB does not currently provide an SLA. The API's existence does not establish territory completeness or production use rights. | Commercial caching, retention, artwork, display, and derivative use are not confirmed; must be covered by the commercial agreement. | Request terms for metadata, artwork, matching, retention, public use, derived rankings, and service commitments. [TMDB FAQ](https://developer.themoviedb.org/docs/faq). |
| **Trakt** | Candidate public title information, ratings, votes, and discovery lists | Current policy allows commercial apps and permits displaying ratings and combining them with other sources inside the app, but forbids bulk harvesting, catalogue mirroring, and supplying datasets/feeds. This product's population-wide catalogue/ranking use may cross that line. Trakt does not establish country-specific availability. | Caching is allowed to support app features but not to build a reusable catalogue mirror; continued use of Trakt-sourced catalogue content after integration ends is restricted. Equivalent attribution is required on an About/credits page; do not imply endorsement. | Do not use as bulk catalogue/rating ingestion for this ranking product without a documented endpoint-specific basis and written clarification where needed. [Trakt API Use Policy](https://developer.trakt.tv/docs/api-use-policy). |
| **Official streaming-service pages** | Potential manual corroboration, deep links, and stratified availability audit | A page may be country-specific, but no general permission or API/feed is confirmed for systematic use. Commercial use and scope vary by service. | No scraping or automated collection is approved. Manual checks for research are not permission to copy/store/re-publish page content. Link use and retention need service-specific review. | Identify lawful, permitted corroboration methods and allowed use per service. Do not treat public accessibility as a licence. No provider page has been approved for ingestion. |
| **Other licensed data vendors / rating sources** | Potential alternatives for title identity, ratings, critics, popularity, and offers | No vendor is selected or assessed; market and commercial terms are unknown. | All rights and terms are unknown until source-by-source review. | Evaluate only against field, country, title, access-type, derived-use, and budget requirements; no capability or coverage is assumed. |

### Source-rights decision

No source is approved for production ingestion. For each proposed source, maintain a dated field-level rights record covering legal entity, contract, product/version, endpoint, territories, commercial use, retention, caching, display, attribution, derived calculations, historical retention, restrictions on combining, rate limits/SLA if any, correction process, termination/deletion, and evidence reference. A key or publicly documented API is not a permission record.

## 5. Availability feasibility — India, US, UK

**Finding: technically plausible, commercially and operationally unproven.** JustWatch's partner documentation describes an API, data dump, and widget; offers by country; access types including flat-rate/subscription, rent, buy, ads, and free; daily updates; and locales for India, the US, and UK. Partner API access requires a concluded contract and token. Watchmode's public documentation currently advertises 436 services across 54 countries, daily catalogue refreshes, and commercial plans from $349/month; its paid terms permit displaying/combining non-image data in the customer's own application but prohibit resale/sharing and limit caching to an active subscription. These facts make both vendors worth evaluating. Neither vendor's public country/service totals prove that the product's required providers, offer types, fields, update behavior, completeness, or derived/history rights are covered for the contract Worth It? would receive.

The public documentation's broad headline coverage cannot substitute for a country-by-provider coverage matrix. No sample feed was supplied, so these remain unverified for each launch country:

- which exact platforms and add-on channels are covered;
- whether all relevant films and series are included and how catalogue completeness is defined;
- whether offers distinguish subscription tiers, ad-supported tiers, free, rent, buy, and channels consistently;
- the actual source observation timestamp, delay distribution, update failures, and historical availability;
- match quality and false inclusion/removal rates;
- whether terms allow the required public display, retention, derived ranking, and historical snapshots.

No official platform API has been verified. Do not promise “every streaming service.” Make the provider list and exclusions visible by country. For a licensed pilot, compare JustWatch and Watchmode sample feeds and quotes against the same stratified sample of major and smaller providers, films and series, languages, and all access types. Measure feed completeness, precision/recall, match accuracy, actual update lag, offer classification, rights scope, and total credit/caching cost. Agree pass thresholds before the pilot; the current documents do not contain evidence to choose defensible numeric thresholds.

Keep provider-feed status separate from direct playback checking. A source-reported offer can still be stale, tier-restricted, temporarily unavailable, or inaccessible to a particular account. Do not say “guaranteed to watch.”

## 6. Scoring critique and recommendation

### What can be calculated before a composite is justified

For each licensed source independently, a platform's catalogue can have a source-native reception summary over eligible unique titles with that metric. Report the number of included titles, total catalogue titles, the source-specific coverage rate, and source-specific evidence counts. Keep ratings and critic approval as different metrics. For a numeric rating source, preserve its scale and semantics. For an approval percentage, preserve the positive/total denominator when licensed and call it an approval percentage.

For TV, decide whether the product unit is a series or season. Do not average episode/season source ratings into a series rating unless the source itself defines and licenses that aggregation. A platform can have separate audience and critic tables until calibration is complete.

### What is not justified now

- The handover's example weights and cutoffs are explicitly unapproved and must not enter production defaults.
- Mapping two sources to 0–100 only aligns display ranges; it does not calibrate their audiences, review processes, or meaning.
- RT's Tomatometer is the percentage of approved critic reviews that are positive; it is not a mean score out of 10. The Popcornmeter is a separate audience metric. RT also describes an “Average of Rated Reviews” out of 10, which is a different field and should not be conflated with the Tomatometer.
- A review count and an audience vote count are not interchangeable. Cross-source counts must not be summed as if independent.
- A generic shrinkage equation is not a statistically defensible adjustment for every source. Use a source-specific model only when licensed inputs, denominator semantics, and calibration data support it.
- Missing a rating cannot be scored as zero. Dropping unrated titles can make a platform look better or worse depending on source coverage. Catalogue counts and source-specific missingness must be visible.
- A title bootstrap is not automatically a confidence interval for the complete, finite catalogue. If used, describe the target as title-mix sensitivity unless a justified inference model supports a confidence interval.
- Taking the highest platform average across IMDb, Rotten Tomatoes, or another source is not a defensible fallback composite. The metrics can differ in scale, construct, coverage, and missingness, and a maximum systematically selects the source with the larger reported values. Keep source-specific leaderboards separate until a calibration study validates a composite.

### Recommended score rollout

1. For automated tests, use clearly synthetic fixtures to exercise deterministic aggregation. Never show those fixtures in the product UI or use them as evidence for live rankings.
2. For any licensed pilot, publish source-specific reception panels and coverage first. Define one-title-one-vote for a source-native catalogue summary unless validation gives a reason to change it.
3. Run source overlap, coverage/missingness, distribution, rank sensitivity, and subgroup checks. Evaluate country, language, genre, format, title age, platform size, and popularity. Compare possible composite constructions without selecting weights in advance.
4. A composite requires a stated construct, field rights, calibration study, explicit missing-data policy, bias checks, sensitivity analysis, and a frozen methodology version. Until then, label it experimental if one is shown at all, and show its components next to it.
5. Treat popularity-weighted quality as a different metric and use only one permitted attention source initially. Do not use total votes as a proxy for independent evidence or quality.

### Ranking population and eligibility

Default rank should be the mean over unique eligible titles in the exact country, category, genre, provider, and declared access universe. The combined genre result should average its eligible unique movie and series titles directly; the displayed movies and series summaries are subsets, not inputs to a mean-of-means. A multi-genre title appears once in each relevant genre and once in the overall catalogue. Publish the included title count, rated count, per-source coverage, access scope, freshness, and eligibility policy. Do not issue a precise rank for platforms whose feed or evidence fails an explicitly validated policy.

## 7. Missingness and bias analysis plan

Before real-world rankings, create a source/country/platform/title analysis dataset with licensed fields and inspect:

- **Country and market:** catalogue availability and rating-source reach may differ by country; do not infer one country's offers from another.
- **Language and region:** compare title and score coverage by original language, production region, and locally important language groups. Global English-language sources may underrepresent regional titles.
- **Genre and format:** measure rating availability and source mix for each governed genre, film, series, documentary, animation, and anime subset.
- **Popularity and title age:** check if older, niche, or low-attention titles are disproportionately unrated or poorly matched.
- **Provider and offer type:** compare source/feed completeness across each provider and subscription, ad-supported, free, rent, buy, and add-on offers.
- **Evidence quantity:** distinguish title counts, titles with a score, source vote counts, critic review counts, and coverage denominators.
- **Identity/matching:** inspect duplicate, unmatched, ambiguous, remake, alternate-language, and multi-cut records; measure false match and split/merge rates.
- **Time and source change:** compare source snapshots and refresh delays; flag source definition changes and prevent rank comparisons across incompatible methods.
- **Rank sensitivity:** rerun with reasonable inclusion and model alternatives, missingness bounds, and source dropout. Identify platforms whose apparent rank depends on one source or a small subset.

For each analysis, retain definitions, population, sample design, dates, exclusions, and code/version. Do not publish a coverage-adjusted or imputed result unless its assumptions are validated and disclosed. A low coverage label is not a statistical remedy.

## 8. Catalogue identity and taxonomy decisions

Adopt these working domain rules for the prototype; validate them against licensed source examples before production:

- **Primary v1 formats:** movie and TV series. Count a series once regardless of seasons/episodes. Represent seasons, episodes, specials, mini-series, and related works as separate linked records only when required by the source or product question; do not inflate the show count.
- **Cross-cutting labels:** documentary, anime, animation, children's content, and genres may apply to films or series. Store them as governed facets/classifications, not mutually exclusive formats. A title may have several genres, but one membership per genre.
- **Original status:** store a dated, country-aware claim with type (`produced`, `commissioned`, `co-produced`, `exclusive licence`, `platform-branded original`, or `other licensed`), source evidence, confidence, and validity. The product should state whether an Originals page uses a strict production/commissioning definition or a broader platform-labelled definition.
- **Identity:** use a canonical work/title identifier linked to source IDs and aliases. Define whether alternate cuts, dubs, remakes, anthologies, and specials are separate scoring units. Preserve merge/split correction history.
- **Ratings subject:** support ratings for a film, series, season, or episode where the licensed source defines those subjects. Do not silently transfer a season score to a series.
- **Offer universe:** distinguish provider, country, offer type, tier/package, and add-on channel. Recommended default ranking universe is offers requiring no extra per-title payment, with included subscription and ad-supported offers reported separately. TVOD rent/buy and add-on channels should not silently qualify as the main platform subscription catalogue.
- **Other content:** live sports, linear channels, shorts, concerts, music, news, podcasts, games, and user-generated video are outside the movie/series v1 model. Add them only if a source and explicit ranking unit support them.
- **Cancellations:** cancellation status needs a reliable source and an effective date. A renewal petition/campaign is separate user-generated evidence; do not present signatures, petition counts, or previews as verified demand unless provenance and terms permit it. Keep this feature out of v1 rankings.

## 9. Database model review

The conceptual schema is a good checklist and already captures many critical concepts: country/provider offers, source permissions, raw observations, rating snapshots, classification evidence, ranking snapshots, membership, and v2 date basis. It is not ready to turn directly into migrations. Resolve or explicitly defer the following:

1. **Subject hierarchy:** `titles` plus generic relations do not yet specify a stable work/movie/series/season/episode identity model. Add explicit subject types/relations and point each rating and offer at the correct scoring/availability subject.
2. **Offer identity and state:** a single mutable `provider_offers` row can obscure provider ID reuse and state transitions. Use append-only observations/events plus a current projection keyed by source offer identity, provider, country, access type, and relevant package/tier. Treat `available_until` as evidence-backed, not an inference from missing data.
3. **Sync completeness:** record sync scope (country, provider, content type, offer types), success, coverage/completeness evidence, and source snapshot. A timeout or partial sync must never create removal candidates outside its complete scope.
4. **Rights versioning:** link observations and derived fields to the exact permission/terms version and field-level allowed use. Retain only payloads and history whose terms allow retention; a raw-payload reference is not blanket permission.
5. **Rating semantics:** persist source metric definition/version, subject level, scale/denominator/count type, source timestamp, retrieval time, rights record, and market scope if applicable. Keep source-native snapshots immutable.
6. **Reproducible inputs:** a fingerprint alone is not enough if source data may later be corrected or deleted. Store a permitted immutable input manifest, included/excluded title IDs and reasons, source/model versions, taxonomy version, eligibility policy, code version, and methodology version. Respect source deletion terms when constructing it.
7. **Genre/classification history:** taxonomy mappings and original-status evidence must be versioned and time-aware, with correction history.
8. **Corrections/auditability:** title merge/split, manual match corrections, and award corrections must preserve prior states and actor/reason/evidence.
9. **No premature awards/campaign schema:** defer detailed awards and petition models until eligibility, snapshot rules, source permissions, and moderation are decided.

The v2 time dimensions are correctly anticipated. Keep release date distinct from `available_from` and store source/observation times independently. Do not add period filters in v1.

## 10. Architecture review

The modular-monolith proposal is appropriate. The suggested Next.js + TypeScript web, FastAPI/Python domain API, and PostgreSQL stack is credible for a product whose ranking analysis may use Python's statistical ecosystem. It also creates two runtimes and deployment surfaces, so the benefit should be proven by the prototype rather than assumed. Keep the scoring/domain logic in one backend and do not duplicate it in React.

For the first real-feed foundation:

- Use one Next.js modular monolith and typed API contracts. Keep domain calculations pure and deterministic.
- Defer FastAPI, PostgreSQL, Redis, job queues, SSE, admin tooling, and production deployment until retention rights and ingestion needs are measured.
- Prepare the TMDB adapter but do not call it until the account holder has accepted current terms and configured a credential. Keep storage disabled until retention and derived-use terms are understood.
- Keep provider code at an adapter boundary, but avoid a generic plugin framework before a second source exists.
- Separate public read paths from any later administrative ingestion surface. Protect secrets, rate-limit public APIs, validate deep links and external IDs, and audit manual corrections.
- Include migrations and structured logs when the real base app begins. Avoid raw payload storage until the source terms are known.
- Do not ship a “live” stream endpoint just because SSE is in the proposal. Poll or fetch immutable snapshots until users need notifications.

The major missing reliability concern is source deletion/termination obligations: the system needs a way to stop using a source, purge fields it must delete, and rebuild rankings from permitted sources. Also define how a provider contract expires, a feed schema changes, and an incomplete sync is detected before choosing a job framework.

## 11. MVP recommendation

### Smallest honest real-feed foundation

Build a private non-commercial prototype that displays real source responses only and never suggests unverified provider coverage:

1. Country selector for India, US, and UK. Without a configured credential, provider and ranking tables remain empty and explain setup.
2. Server-only connection status, actual country-specific provider directory, source genre lists, and paginated provider/title feed by format and explicit offer type.
3. Display TMDB's actual `vote_average` and `vote_count` as source-native values. Do not show an aggregate rank until complete provider scopes and a permitted snapshot process exist.
4. Platform detail with source-returned title evidence, rated/unrated counts, offer scope, source coverage, and application fetch time.
5. Methodology/data page explaining the source, field semantics, attribution, terms, commercial restriction, missingness, and feed limitations.
6. A minimal typed server API and pure domain functions; no raw payload database/cache until rights for persistence are confirmed.

Defer a complete cross-platform leaderboard until an ingestion/snapshot workflow can collect complete scopes within the source's limits and persistence/derived-use rights are confirmed. Defer a world aggregate, popularity-weighted results, monthly awards, cancellation petitions, direct playback checking, Redis, job queues, and historical period controls. No fake data is needed for the product UI.

### Acceptance criteria for this foundation

- No synthetic product data is rendered. Without a credential, the site shows setup guidance and no source values.
- With an accepted, configured credential, source responses are real and attributed; the API exposes actual country, provider, format, offer type, IDs, rating values/counts, and fetch time.
- Missing ratings remain missing and coverage is visible.
- Partial/capped data cannot be described as a total catalogue or receive a definitive rank.
- Offer type and country are explicit; a failed/partial request cannot close an offer.
- Every displayed metric has source-native semantics, and credentials remain server-only.

## 12. Go/no-go gates

### Gate A — Source rights (before any real source adapter)

Pass only when a written permission record identifies the exact legal entity, product/endpoint, fields, countries, public/commercial purpose, caching, retention/history, display/attribution, derived use, combination restrictions, and termination/deletion obligations. Record the reviewed contract or terms version. If any critical right is unknown, do not ingest that field into the real product.

### Gate B — Availability pilot (before country rankings use real offers)

Pass only after a permitted sample feed is profiled and the product has an explicit country-by-provider/offer scope. Measure feed completeness, age/lag, title matching, offer-type accuracy, and precision/recall on a stratified manual audit. Set numerical acceptance thresholds from pilot evidence and owner risk tolerance before the measurement is scored; no defensible target can be inferred from the handover alone. Exclude or mark unsupported provider scopes rather than infer them.

### Gate C — Score publication (before any production composite or precise cross-platform rank)

Pass only after the construct and ranking population are written, each field is licensed, source metrics are defined, missingness/coverage are measured, and sensitivity/bias tests are run across market, language, genre, format, age, popularity, and platform. Approve an eligibility policy and comparison rule; preserve immutable permitted inputs and versioned calculations. Until then, show source-native summaries with coverage and a provisional/ineligible state.

### Gate D — Product claims and release

Pass only when “catalogue,” “available,” “original,” “score,” “coverage,” and freshness language match the evidence; offer types cannot be confused; real platform logos/posters/synopses are cleared; privacy/security controls are reviewed; and public methodology and source attribution are present. Monthly awards require comparable frozen snapshots and announced eligibility rules.

### Gate E — Operational continuity

Before commercial public release, demonstrate monitoring and alerting for stale/incomplete/failed feeds, safe retries, source schema changes, permission expiry, deletion requests, backups/restore, and a way to rebuild a snapshot without restricted data. A real-time claim requires separate written and observed evidence of upstream behavior; otherwise display actual timestamps.

## 13. Prioritized owner decisions

These do not block a local source connector, but they do block a defensible public product. The first three should be answered before commercial release or locking a production scoring interface:

1. **Commercial intent and data budget:** is this intended to become a public revenue-generating product, a non-commercial project, or is that undecided? What licensing budget range can be explored? This determines which sources are viable.
2. **First public score:** is a v1 with separate source-specific audience and critics' views acceptable while a composite is researched, or is a single combined Worth It? score a launch requirement? Recommendation: accept separate views first.
3. **Catalogue universe:** should the default ranking include only included/subscription offers, include no-extra-fee ad-supported/free offers as well, or treat each access type as a separate leaderboard? Recommendation: include included and no-extra-title-fee offers with explicit subtype coverage; separate rent/buy and add-on channels.
4. **World ranking and renewal campaigns:** should a global aggregation be deferred until a rule is agreed, and should canceled-show petitions remain a later separate feature? Recommendation: defer both from the initial product release.

Other decisions—launch-critical services per country, accepted staleness windows, release award policy, and formal original definitions—can be made after the source feasibility pilot identifies what data is actually available.

## 14. Phased implementation plan

| Phase | Work | Exit evidence |
|---|---|---|
| 0. Decide and source discovery | Resolve commercial intent, budget range, initial access universe, and first score experience. Ask candidate vendors for field/country/provider coverage, terms, sample data, cadence, and cost. | Written decision register; vendor replies or explicit no-go; no assumption based on a key or marketing page |
| 1. Real-feed foundation | Implement server-only TMDB access, country/provider/genre/catalogue routes, attribution, credential-empty state, provenance, and typed source-native fields. Do not persist source data or expose rankings until rights and complete-feed behavior are confirmed. | No credential means no data rows; with an accepted credential, UI shows only actual source responses and exact fetch/scope metadata |
| 2. Licensed data pilot | Only after Gate A, ingest a permitted limited sample in agreed market/provider scope; profile source behavior; audit matching, offer semantics, freshness, and completeness. | Rights record and measured Gate B report; scope, thresholds, and known error modes approved |
| 3. Reception and scoring study | Preserve source-native measures; evaluate missingness, overlap, bias, and rank stability; validate any candidate adjustments or composite. | Gate C report, methodology and eligibility version; owner approves public score framing |
| 4. Honest v1 product | Expand supported countries/providers only where gates pass; add platform/title detail, history, methodology, and robust freshness/coverage cues. | Release checklist passes; all public data fields and claims cleared |
| 5. Awards and extensions | Add frozen awards, comparisons/trends, then cancellation/renewal campaigns only with distinct provenance and moderation model. | Each extension has its own data/rights rules and does not distort catalogue ranking |
| 6. V2 period analytics | Add release-date versus availability-date period filters using retained permitted history. | Historical snapshots comparable and rights allow retention; v2 contract/API/UI reviewed |

## 15. Official source references reviewed

- IMDb, [Can I use IMDb data in my software?](https://help.imdb.com/article/imdb/general-information/can-i-use-imdb-data-in-my-software/G5JTRESSHJBBHTGX) and [Content Licensing](https://help.imdb.com/article/imdb/general-information/content-licensing/GZGA5HDQ8NE97LVR).
- Rotten Tomatoes, [Licensing](https://www.rottentomatoes.com/help_desk/licensing), [FAQ and metric semantics](https://www.rottentomatoes.com/faq).
- TMDB, [API FAQ](https://developer.themoviedb.org/docs/faq).
- Trakt, [API Use Policy](https://developer.trakt.tv/docs/api-use-policy).
- JustWatch, [Content Partner documentation](https://apis.justwatch.com/docs/content_partner/) and [Partner API documentation](https://apis.justwatch.com/docs/api/).
- Watchmode, [pricing and plans](https://api.watchmode.com/pricing), [API documentation](https://api.watchmode.com/docs), and [API terms](https://api.watchmode.com/tc), including plan use, caching and data accuracy disclaimers.

These links are evidence for the public statements summarized above. They do not establish a contract or legal opinion for Worth It?.

## 16. Independent workspace and code audit

### Product and architecture verdict

The handover interpreted the central idea correctly: a country-specific catalogue comparison that exposes what is included, the metric source, the title population, source coverage, and freshness. The strongest first architecture remains a Next.js/TypeScript modular monolith. It keeps the first slice simple, keeps credentials server-side, and leaves room for a proper ingestion and scoring layer after source rights and retention are known. A second runtime, database, and worker should be added when the product can legally retain complete observations and needs scheduled snapshots—not to make a partially collected feed appear complete.

The latest project name is **Worth It?**. Existing planning docs used “Stream Index” as a working name; it is no longer the public brand.

### What the current application actually does

- Provides static Home, Rankings, Platforms, Explore, Awards, and Methodology pages.
- Calls TMDB on demand from server-side route handlers when a credential is configured.
- Lists the country/format provider directory and source genres, and displays one paginated TMDB discovery page with TMDB's own rating and vote-count fields.
- Keeps source responses out of a database and does not calculate a platform average, ranking, world result, award, or historical trend.
- Cannot be used to claim that the source returns a complete catalogue or that an offer is playable for a particular account.

The UI is therefore a prototype source browser, not the requested full-scale ranking website. This is a reasonable first slice while data access is unproven, provided the boundary remains explicit.

### Code-level issues found and corrected in this pass

- The home page used a hard-coded “no API credential” message that could be false after deployment. It now states the stable fact that no scores are published and sends readers to the source status page.
- The home CTA called the browser “live,” which overstated the source contract. It now describes source exploration; fetch times include the reader's time-zone abbreviation.
- The provider page could briefly keep the previous country's directory visible after changing market, and could describe a failed fetch as an empty directory. It now clears old results, hides the table while loading or after an error, and prevents a superseded catalogue request from overwriting newer filters.
- The production source API was an unauthenticated proxy to the configured source credential. It is now disabled by default in production. The opt-in flag is not a rate limiter; a shared abuse-control layer must be in place before anyone enables public source routes.
- The source credit was in the global footer but had no dedicated Credits section. A Credits section now provides a clear attribution location.
- The generated Next starter favicon and unused public starter icons were removed. The product now uses its own Worth It? icon. Unused Tailwind packages were removed, and the app declares Next.js's minimum Node version.

The current source adapter still represents only TMDB's combined discovery response. Before adding sources with separate availability, metadata, and rating roles, define those interfaces separately rather than bending every source into this initial contract.

### Data-source feasibility verified against current official pages

- **TMDB:** its FAQ says the developer API is free for non-commercial use with attribution, defines commercial projects by revenue purpose, requires its approved logo and notice in an About/Credits area, and says it does not provide an SLA. Its rate-limit page says the historical limit is disabled, approximate upper limits are around 40 requests/second, and limits can change; the app must respect 429 responses. Its JustWatch-powered provider endpoints require JustWatch attribution. These terms support a carefully scoped non-revenue prototype after the account holder accepts the current terms; they do not prove complete catalogue coverage, persistent-retention rights, or playback verification.
- **IMDb:** the free contributor datasets are restricted to personal/non-commercial usage and may not be republished or repurposed into an online movie database. That blocks this public catalogue product under the free dataset terms even with no revenue. Use only a separately approved licence or keep the IMDb panel unavailable.
- **Rotten Tomatoes:** the public licensing page requires an integration request for API/feed data and trademarks, with per-location attribution and links to RT title pages. It does not promise a free integration. No RT adapter should be implemented until access and exact field/derived-use terms are approved.
- **Watchmode:** its current free Developer tier offers 2,500 monthly credits, up to three countries, non-commercial use with attribution, and a 30-day cache limit; stored data must be deleted when the account ends. The terms disclaim completeness/accuracy and do not license third-party images. It is a possible constrained pilot, not proof of full-market coverage.
- **Trakt:** the current policy allows ratings and combined scores inside an app but prohibits bulk harvesting, catalogue mirroring, and supplying a reusable ranking feed. That policy is not a fit for bulk catalogue scoring without a documented permitted usage path.

Publicly accessible data and a free key are not blanket permission. The user's no-revenue intent is relevant to vendors that define non-commercial by revenue, but it does not override field-specific restrictions such as IMDb's prohibition on turning its free dataset into an online database.

### Scoring decision

The proposed equal-title average is acceptable only as a clearly named descriptive mean of one source's measure among eligible rated titles. It must report the observed catalogue count, rated-title count, source coverage, metric semantics, and completeness. Missing ratings remain missing. The original idea of taking the **highest** of IMDb and Rotten Tomatoes averages is not defensible: the source measures differ, and a maximum selects whichever source reports larger values or has different coverage. Start with separate source-native leaderboards; a composite needs rights, calibration, missingness analysis, and rank-sensitivity evidence.

No scoring formula is currently implemented in the application. The genre rule in the planning docs is sound: calculate directly over unique eligible titles in the selected genre, with movie and series subsets displayed separately. Do not calculate the combined result as the unweighted average of those two sub-averages.

### Go/no-go findings and remaining limits

1. Keep public production source routes closed until a shared rate limiter, bot controls, origin protection, monitoring, and the source-specific permission record are in place. A private repository and disabled source maps do not prevent copying data intentionally delivered to a browser.
2. Keep ranking endpoints unavailable until complete permitted snapshots exist. On-demand page fetches are not enough to calculate catalogue averages.
3. Do not build IMDb or Rotten Tomatoes integrations from the free public datasets or website. Seek the actual integration/licence path; if no-cost public display/derivation is not granted, keep those metrics unavailable and use another metric only as a clearly separate source.
4. Do not add persistent snapshots or historical awards until retention and derived-data rights are confirmed.
5. Do not call catalogue availability real-time or verified playable. Show the application fetch time and the source's reported scope.

The app has no source credentials, so no live provider call was verified. The baseline `npm run lint` and `npm run typecheck` passed before this code pass; rerun them after the edits. The local dev server started, but the computer-use browser could not connect to the sandbox's localhost address, so visual layout remains unverified in a browser.
