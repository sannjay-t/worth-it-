# Database Schema — Conceptual Draft

This is a domain model to review, not a final migration specification. The discovery audit found that title/season/episode identity, offer identity reuse, complete sync scope, rights versions, and immutable permitted input manifests need more definition before migrations are generated. See `CODEX_DISCOVERY_AUDIT.md` and `CAPABILITY_AND_LIMITS.md`.

## Core entities

### Geography and providers
- `countries(id, iso_code, name, active)`
- `platforms(id, slug, name, provider_type, website_url, active)`
- `platform_market_presence(platform_id, country_id, status, observed_from, observed_until)`

### Titles and identity
- `titles(id, canonical_title, title_type, release_date, original_language, runtime_minutes, status, created_at, updated_at)`
- `title_external_ids(id, title_id, source_id, external_id, external_type, confidence, verified_at)`
- `title_aliases(id, title_id, alias, language, territory, source_id)`
- `genres(id, slug, name, taxonomy_version)`
- `title_genres(title_id, genre_id, source_id, confidence, valid_from, valid_until)`
- `title_relations(id, from_title_id, to_title_id, relation_type)` for remakes, seasons/specials/related versions where required

### Availability
- `provider_offers(id, title_id, platform_id, country_id, provider_offer_id, access_type, tier, deep_link, first_observed_at, last_source_updated_at, last_ingested_at, last_verified_at, available_from, available_until, state, source_id, permission_id)`
- `availability_observations(id, offer_id, sync_id, observed_state, source_payload_ref, observed_at, match_confidence, validation_status)`
- `availability_events(id, offer_id, event_type, occurred_at, evidence_ref, actor, reason)`
- `catalogue_snapshots(id, platform_id, country_id, source_id, snapshot_date, completeness_status, record_count, generated_at)`

Avoid overwriting temporal offer history. Model re-availability as a new interval or a new offer version with preserved history.

For implementation, treat observations/events as the evidence trail and any current-offer table as a projection. Record sync scope and completeness by country, provider, content type, and access type. A missing record can initiate a removal candidate only inside the successfully completed scope.

### Sources and rights
- `data_sources(id, name, source_type, terms_url, documentation_url, active)`
- `source_permissions(id, source_id, permission_status, purpose, commercial_use, territories, allowed_fields, allowed_endpoints, display_allowed, derived_use_allowed, cache_policy, retention_policy, attribution_text, contract_ref, reviewed_at, expires_at)`
- `source_field_permissions(id, permission_id, field_name, allowed_use, retention_days)`
- `ingestion_jobs(id, source_id, country_id, started_at, finished_at, status, completeness, error_summary, records_seen, records_changed)`
- `source_observations(id, source_id, external_id, entity_type, source_updated_at, ingested_at, payload_hash, payload_storage_ref, permission_id)`

Raw payload retention must obey contract terms. Do not store prohibited fields/payloads simply because the architecture has a raw-observation table.

### Ratings and derived scores
- `rating_sources(id, source_id, metric_key, metric_semantics, scale_min, scale_max, count_semantics)`
- `title_ratings(id, title_id, rating_source_id, raw_value, numerator, denominator, count_value, count_type, source_updated_at, ingested_at, permission_id)`
- `rating_snapshots(id, title_id, rating_source_id, snapshot_at, raw_value, numerator, denominator, count_value, count_type, source_observation_id)`
- `title_score_snapshots(id, title_id, methodology_version_id, score_type, value, evidence_level, coverage_json, calculated_at, input_fingerprint)`
- `score_components(id, title_score_snapshot_id, source_metric_key, raw_value, transformed_value, adjusted_value, model_version, weight, included, exclusion_reason)`

Every rating snapshot should identify the source metric-definition version, rating subject level (movie/series/season/episode), source and retrieval timestamps, count semantics, and exact permission record. Keep source-native metrics distinct; do not create a cross-source composite field until its methodology is approved.

### Methodology and rankings
- `methodology_versions(id, version, status, effective_from, published_at, documentation_ref, config_json, code_version)`
- `eligibility_policies(id, version, policy_json, effective_from)`
- `ranking_categories(id, slug, name, category_type)`
- `ranking_snapshots(id, country_id, category_id, genre_id, score_type, methodology_version_id, eligibility_policy_id, snapshot_at, generated_at, completeness_status, input_fingerprint)`
- `ranking_members(id, ranking_snapshot_id, platform_id, rank, score, title_count, rated_count, coverage, evidence_level, previous_rank, score_components_json)`
- `ranking_member_titles(id, ranking_member_id, title_id, inclusion_reason, title_score_snapshot_id)`

Reproducibility requires permitted input values or a permitted immutable input manifest in addition to a hash. Retain included/excluded IDs and reasons, taxonomy version, source/model versions, eligibility policy, code version, and methodology version. The manifest must still honor source deletion and retention terms.

### Classification
- `title_classifications(id, title_id, platform_id, country_id, classification_type, evidence_ref, confidence, valid_from, valid_until, source_id, verified_at)`
Classification values should distinguish produced, commissioned, co-produced, licensed exclusive, platform-branded original, and other licensed. Definitions must be published.

### Awards and administration
- `award_periods`, `award_categories`, `award_candidates`, `award_winners`, `award_evidence`, `admin_audit_logs`, `data_quality_issues`, `manual_corrections`.

## Temporal support for v2

Reserve and correctly use:
- `first_observed_at`
- `last_verified_at`
- `available_from`
- `available_until`
- `release_date`
- `snapshot_date`

Future API filters:
- `period_type`
- `period_start`
- `period_end`
- `date_basis` (`release_date` or `availability_date`)

Do not activate v2 filters in v1. Preserve sufficient temporal facts now.

## Important modelling decisions to settle

- Whether seasons are separate canonical entities or related records under a series.
- Whether a film's multiple cuts are separate titles.
- Whether add-on channels are separate platforms or offer variants.
- How platform tiers and bundles are represented.
- Whether source payloads can legally be retained, and for how long.
- How canonical title merges/splits preserve historical snapshots.
- Whether a provider offer ID can be reused after removal.
- Whether ranking membership snapshots store full included title IDs or a reproducible query/input fingerprint plus retained inputs.
