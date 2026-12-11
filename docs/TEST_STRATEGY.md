# Test and Validation Strategy

Synthetic fixtures are allowed only inside automated tests when tests are authorized. They must never appear in the product UI as sample catalogue, platform, rating, vote-count, award, or freshness data. With no source credential, the running UI shows a no-data setup state.

## Golden synthetic fixtures

Start with a small hand-checkable fixture set before scaling it. It should be large enough to expose identity, missingness, offer, and aggregation edge cases, but it should not imitate a real provider feed. Expand toward 100–200 synthetic titles only after schema and metric definitions are settled. Fixtures should cover:
- Movies, series, limited series, specials
- Multi-season shows counted once at series level
- Multi-genre titles
- Multiple countries
- Different offer types
- Duplicate IDs and title matching conflicts
- Missing ratings and partial source coverage
- Very low and high vote counts
- RT approval with different review counts
- Source disagreement
- Re-availability after removal
- Incomplete and failed syncs
- Uncertain original classifications
- Low-volume genres and platforms
- Multiple methodology versions

Fixtures must be clearly synthetic.

## Unit tests
- Normalisation and source-specific count semantics
- Statistical adjustment and prior estimation
- Missing-source behavior
- Composite eligibility
- Catalogue equal-title weighting
- Popularity weighting and caps
- Unique-title deduplication
- Genre aggregation and movie/show subsets
- Original classification rules
- Eligibility policy
- Snapshot determinism

## Integration tests
- Database constraints and migrations
- Provider adapter contract using fixtures
- Idempotent ingestion
- Retry/backoff and rate limits
- Source permission gate
- Availability state transitions
- Historical interval handling
- Canonical title merge/split behavior

## Ranking tests
- Same inputs/version produce same outputs.
- Combined genre score is not average of movie and show means.
- Overall catalogue counts each unique title once.
- Multi-genre title appears once per relevant genre.
- Missing ratings are not zero.
- Ineligible platform is not silently ranked.
- Rank comparison is disabled or qualified across methodology changes.

## Availability tests
- A timeout does not delete offers.
- A partial sync does not create removal candidates for omitted scopes.
- Only complete syncs can initiate removal workflow.
- Reappearance creates a new interval or correct reactivation event.
- Rent/buy is never mislabelled as subscription.
- Country offers are not copied across territories.
- Stale source data is visibly stale.

## Validation before public launch
- Manually audited, stratified availability sample in IN/US/GB.
- Precision/recall and matching accuracy.
- Source coverage and missingness analysis.
- Score distribution and rank sensitivity analysis.
- Language, genre, format, and territory bias checks.
- Rights and attribution audit.
- Security and load tests.

## Acceptance targets

Set numeric targets only after baseline measurement. Avoid arbitrary promises such as 85% test coverage as a proxy for correctness. Critical calculation and state-transition logic should have exhaustive edge-case tests. Performance targets (e.g. cached ranking P95) should be measured and agreed after a representative workload exists.
