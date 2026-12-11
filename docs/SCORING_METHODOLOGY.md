# Scoring Methodology — Proposal for Validation

**Status: NOT APPROVED FOR PRODUCTION.** This document describes the desired metrics and a research plan. Earlier coefficients and thresholds are not accepted defaults.

**Prototype metric selected:** a source-native TMDB audience-rating mean over unique eligible titles in a declared country/provider/offer/format/genre scope. Use TMDB's 0–10 `vote_average` and preserve each title's `vote_count`. Give each title equal weight; do not add vote counts to other sources or apply an unvalidated shrinkage formula. This is descriptive reception among rated titles, not an objective catalogue-quality score. Do not publish a cross-platform rank until source completeness and an explicit eligibility policy are supported by actual feed evidence. The API key is not yet configured; no real results are available in this workspace.

## 1. Define what is being measured

Do not collapse different constructs:
- Audience reception: ratings from audience/user populations.
- Critics' reception: critic approval or critic mean ratings, depending on the source.
- Popularity/attention: a permitted attention measure, not quality.
- Evidence volume: votes, ratings, or reviews supporting a source measure.
- Coverage: proportion of catalogue titles with valid data from each source.

The product must explain that source populations, rating scales, moderation rules, and coverage differ.

## 2. Source-native values

Store source-native values and their semantics before normalisation:
- Source rating/percentage
- Scale min/max or percentage definition
- Numerator/denominator where applicable
- Vote count or review count, clearly typed
- Source update timestamp
- Retrieval timestamp
- Source title ID
- Source policy/permission record

Never treat RT Tomatometer as a critic mean score. Never treat review count as user vote count.

## 3. Normalisation

A simple linear transformation can map a numeric source scale to 0–100 for display:
`normalised = 100 * (raw - min_scale) / (max_scale - min_scale)`

This is only a scale conversion, not a calibration that makes two sources statistically equivalent.

Percent approval metrics may already be 0–100, but their meaning remains “approval percentage,” not a 0–10 rating.

Cross-source composite calculation requires empirical calibration. Do not assume that mapping all values to 0–100 makes them comparable.

## 4. Confidence / sample size

Do not implement a single generic shrinkage formula for all sources.

Potential source-specific approaches:
- Numeric audience ratings: estimate a source-specific hierarchical/empirical-Bayes model appropriate to the bounded rating distribution and source vote semantics.
- Binary positive/negative critic approval: if exact positive and total counts are licensed, consider a Beta-Binomial model. Store the prior and model version.
- Audience approval proportions: determine the exact denominator and sampling mechanism first; use an appropriate model only if counts and assumptions are available.
- Sources with insufficient count semantics: display the raw measure and a low-evidence flag rather than manufacturing adjusted precision.

Priors, hyperparameters, and model calibration must be estimated from permitted historical data and checked across content type, genre, language, and market. Freeze each model version.

## 5. Proposed ranking outputs

### A. Equal-title source-native catalogue mean

Before a cross-source composite is validated, calculate and label one source-specific mean at a time:

`source_mean = mean(source_native_title_value for eligible unique titles with a valid value from that source)`

This is the mean of the source's measure among eligible rated titles, not the mean of every title in the catalogue and not an objective measure of quality. Report the observed catalogue count, eligible/rated title count, source coverage, metric semantics, and missingness beside it. Missing values remain NULL. Do not call the result a generic `catalogue_quality` score when its meaning is a named source's audience rating or critics' approval.

Use an adjusted per-title value only after a source-specific model is supported by licensed count semantics, calibrated on permitted data, versioned, and validated. The expression `adjusted_title_quality` is not an approved field or model by itself. Equal-title weighting is the proposed descriptive estimand; it does not correct non-random missingness or source-population bias.

### B. Popularity-Weighted Quality
`popularity_weighted_quality = sum(attention_weight_i * quality_i) / sum(attention_weight_i)`

Use only one permitted attention signal initially, or a validated composite with overlap analysis. Do not sum raw votes from sources with unknown overlap. Apply a documented cap/transformation if needed and test rank sensitivity. Label this metric as popularity-weighted quality, not pure quality.

### C. Source-specific reception
Keep separate audience and critics' reception rankings wherever coverage permits. This avoids a composite concealing contradictory evidence.

## 6. Composite score gate

Do not “take the highest” platform average across sources. The source means may use different populations, scales, denominators, title coverage, and rating constructs; a maximum would favor whichever source happens to score higher and would change when one source is missing. Keep source-native leaderboards side by side. A single composite needs an explicit construct and a validated calibration model, not a maximum, a scale conversion, or arbitrary weights.

A Worth It? composite may combine audience and critics' reception only after:
- Defining the target construct and rationale for weights.
- Confirming rights for every contributing field and derived score.
- Calibrating source scales and coverage.
- Testing source correlations and population differences.
- Testing missing-data behavior and source dropout.
- Performing genre, format, language, territory, and popularity bias checks.
- Running sensitivity analyses across plausible weights.
- Publishing a methodology note and version.

The earlier illustrative formula `0.70 * audience + 0.20 * RT audience + 0.10 * Trakt`, and `0.65 * audience + 0.35 * critics`, are NOT approved. Do not implement them as production defaults.

If v1 needs a composite before this work is complete, label it experimental/provisional, make the component measures visible, and do not market it as validated.

## 7. Missing data

- Missing source value is NULL, not zero.
- Report catalogue coverage, audience coverage, critic coverage, and composite-eligible coverage separately.
- Avoid renormalising remaining source weights in a way that changes the meaning of a title score without disclosure.
- Establish minimum evidence requirements before publishing a composite.
- Test whether missingness is systematic by platform, country, language, genre, format, and age.

## 8. Platform and genre aggregation

For each ranking population and source-native metric:
- Deduplicate canonical titles.
- Include only titles meeting the published eligibility policy.
- Calculate combined genre score across unique eligible titles in that genre.
- Calculate movie and TV subsets independently.
- Never derive combined genre score by averaging the movie and TV averages.
- For overall catalogue, count a title once even if it has multiple genres.
- Document how co-productions, specials, anthologies, miniseries, and multiple cuts are counted.

The combined genre score can only combine values with the same source semantics, scale/model, subject unit, and eligibility rule. If movie and TV metrics are not comparable under those rules, show separate subtotals and withhold the combined value until alignment is validated.

## 9. Eligibility and uncertainty

Earlier fixed minimum counts/coverage percentages were illustrative and are not approved.

Build configurable policy fields, then choose thresholds based on:
- Source coverage and distributions
- Catalogue size
- Genre size
- Missingness and representativeness
- Rank stability under perturbation
- False precision and practical significance

A bootstrap across titles is not automatically a confidence interval for a fully enumerated finite catalogue. If used, label it as title-mix sensitivity unless a valid inferential model justifies a confidence interval. It does not capture source bias, stale availability, matching errors, or rating measurement error.

Initially show:
- Rated title count
- Total catalogue count
- Source coverage
- Freshness
- Provisional/eligible state
- Rank movement only when comparable snapshots and methodology versions permit it

## 10. Reproducibility

Every score/ranking snapshot must retain:
- Input snapshot IDs
- Methodology version
- Source/model versions
- Eligibility policy version
- Calculation timestamp
- Included/excluded title IDs and reasons
- Component values and weights
- Output score and rank

A deterministic recalculation from the same immutable inputs and versions must produce the same output.
