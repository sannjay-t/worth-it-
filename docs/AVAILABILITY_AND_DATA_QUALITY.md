# Availability and Data Quality

## 1. Product promise

Stream Index reports observed country-specific streaming offers. It must not promise guaranteed playback or instant freshness unless the product can substantiate that exact claim.

Preferred public wording:
- “Reported available in India”
- “Subscription”
- “Rent”
- “Buy”
- “Free with ads”
- “Last verified [timestamp]”
- “Availability source: [provider]”

Avoid unqualified “watch now,” “guaranteed available,” or generic “live” labels.

The default catalogue offer universe has not been approved. A working proposal is to rank no-extra-title-fee offers, display subscription and ad-supported/free coverage separately, and keep rent/buy and add-on-channel offers out of the default ranking. Never silently mix these scopes. The platform/provider coverage list is country-specific and must be visible; “every service” is not an evidence-backed claim until completeness is measured.

## 2. Offer model

An offer is not simply `(title, platform, country)`. It should identify:
- Canonical title
- Country/territory
- Provider/platform
- Provider offer ID
- Access model: subscription, free, ads, rent, buy, add-on/channel, other
- Optional tier/package
- Deep link
- Language/audio/subtitle/quality attributes when reliably supplied
- First observed timestamp
- Last source update timestamp
- Last ingested timestamp
- Last verified timestamp
- Availability interval
- Current state
- Source provenance and permission record

Do not conflate Prime Video subscription catalogue with third-party add-on channels or rent/buy storefront offers. Model these as distinct offers.

## 3. Verification states

Suggested states:
- `source_reported_current`
- `stale_needs_recheck`
- `removal_candidate`
- `confirmed_unavailable`
- `verification_unknown`

If direct lawful checks are available, add a separate verification dimension:
- `not_directly_checked`
- `direct_check_passed`
- `direct_check_failed`
Do not merge source-report and direct-check evidence into one vague status.

## 4. Removal workflow

1. Ingest a complete, successful provider sync with coverage metadata.
2. If an offer is absent, mark it as a removal candidate.
3. Confirm that the sync was complete for the relevant country/provider/content scope.
4. Retry or compare an independent source if contractually permitted.
5. Apply a defined confirmation rule.
6. Close the availability interval only when confirmation passes.
7. Retain the event and evidence permanently according to retention rights.

Never delete an offer due to a timeout, partial response, rate limit, parser error, or failed sync.

## 5. Freshness

Store distinct timestamps:
- `source_updated_at`
- `ingested_at`
- `first_observed_at`
- `last_verified_at`
- `available_from`
- `available_until`
- `snapshot_date`

Show actual values. A daily refresh target is an engineering objective, not proof of real-time accuracy. The upstream provider's own collection lag may be unknown.

## 6. Data quality metrics

Track by source, country, provider, and content type:
- Feed success/completeness
- Age of latest successful feed
- Provider record count and changes
- Duplicate offer rate
- Title matching confidence
- Unmatched records
- Conflicting provider identifiers
- Stale offers
- Removal candidates
- False positive and false negative rates from manual audit
- Offer-type classification accuracy
- Deep-link validity where lawful
- Source coverage compared with a manually sampled baseline

## 7. Manual audit

Before public release, manually audit stratified samples across:
- India, US, UK
- Major and smaller platforms
- Movies and TV shows
- Subscription, rent, buy, free/ad offers
- Major and regional-language content
- New, old, and recently removed titles

Measure precision and recall. Report confidence intervals only with an appropriate sampling design. Keep evidence and audit date.

## 8. Data completeness

A provider's catalogue feed may not cover every service or offer. Display coverage scope. Do not rank platforms across incomparable coverage without a clear limitation. If the data source does not cover a platform adequately, exclude it or mark the result provisional rather than inventing completeness.

For a real feed, report the actual country/provider/content/access scope, source update timestamp, ingestion timestamp, last verification, and completeness status. A paid feed or a provider's broad country count does not prove coverage of every service or exact offer. Set numeric release thresholds only after a pilot and an approved audit method.
