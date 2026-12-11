# Product Specification

## V1 scope

The owner intends a free public-interest product with no revenue model. The first code/data slice uses real feed responses only, beginning with TMDB Developer API and JustWatch-powered availability after account-holder terms acceptance. No API credential is present yet. Public display alone is not necessarily commercial, but every source's specific terms govern. Do not render synthetic product data or persist source fields until caching/retention and derived-use permission are clear. See `REAL_DATA_IMPLEMENTATION.md`.

The first public experience is country-specific. A “world” result is deferred until its population and market/title weighting are explicitly defined. “Every streaming service” is not a launch claim: show the exact covered providers and known gaps for each country.

IMDb and Rotten Tomatoes are owner-required priority rating sources. Seek permitted no-cost access first; keep IMDb audience rating/vote count and each Rotten Tomatoes audience/critic metric source-native and clearly attributed. TMDB is a separate prototype signal and must not be presented as a replacement for those requested sources. Until permitted access is confirmed, show a truthful unavailable-source state for IMDb/RT rather than invented values. A single combined Stream Index score still needs a validated model; popularity-weighted quality remains distinct.

The default catalogue offer universe is still an owner decision. Working proposal: compare offers that require no extra per-title payment, report subscription versus ad-supported/free coverage separately, and keep rent/buy and add-on-channel offers outside the default catalogue ranking unless explicitly selected.

### Global navigation
- Home
- Rankings
- Platforms
- Explore
- Awards
- Methodology / Data Sources

### Global controls
- Country: India, US, UK
- Ranking category
- Genre (one selected genre at a time)
- Reception measure: source-native audience or critics' metric; a named composite only after validation
- Popularity-weighted view, only when its licensed attention source and transformation are approved
- Availability/offer-type controls where useful

V1 defaults to the current catalogue. Do not expose a release-period or availability-period filter in v1. Reserve the temporal model for v2.

### Ranking dimensions
- Primary format: overall eligible catalogue, Movies, and TV Shows. A series counts once regardless of seasons or episodes.
- Cross-cutting facets: Genres, Documentaries, Anime, Animation, and carefully governed special classifications. A title may qualify for more than one facet.
- Originals: a classification view with a documented definition and dated evidence, not a mutually exclusive content format.

Documentaries, anime, and animation can apply to movies or series; they must not be treated as exclusive primary formats. Use a versioned taxonomy and show how each classification is assigned.

Originals can later have subtypes: Original Movies, Original Shows, Original Documentaries. Their classification definitions must be explicit.

### Genre leaderboard UX
The user selects one genre (e.g. Horror). One leaderboard is shown, ranked by combined eligible movie + TV score. Each platform row shows:
- Rank
- Platform
- Combined genre score
- Movies-only score
- TV-shows-only score
- Total genre title count
- Movie count
- TV-show count
- Data freshness/coverage cue

The overall combined score determines default rank. Movie and TV scores are visible without opening the row. Clicking a platform opens its genre detail with source breakdowns, title lists, and movie/show breakdown.

The combined score is calculated from all eligible unique titles in the genre, not by averaging movie and TV averages. A title can appear in several genre pages, once per genre. In overall catalogue ranking, each unique title is counted once.

Optional sort by movie score, show score, or title count is acceptable if the selected sorting metric is unmistakable and the combined score remains visible.

### Platform profile
Suggested tabs:
- Overview
- Catalogue
- Ratings
- History

Show:
- Current country-specific rank and score
- Catalogue count and rated count
- Rating coverage and source coverage
- Offer type distribution
- Audience/critics reception indicators
- Category and genre performance
- Top contributing titles
- Full catalogue with filters
- Availability additions/removals
- Historical snapshots and methodology version

### Genre profile
- Combined leaderboard
- Movie-only and TV-only scores
- Title counts
- Rating/source coverage
- Top contributing titles
- Full title list
- Optional subgenre and rating distribution after taxonomy is governed
- Historical trend when enough snapshots exist

### Title profile
- Artwork only when rights permit
- Title name, type, release date/year, runtime, synopsis, genres, external IDs
- Source-native audience and critic measures, with attribution
- Stream Index composite only if validated and licensed
- Country/platform availability offers and offer types
- Source and last-verified timestamps
- Original/classification status with evidence where permitted
- Availability history where permitted

### Awards
Monthly and annual awards are a later v1/v1.5 feature, not a launch dependency. Freeze immutable ranking snapshots. Define minimum data coverage and eligibility before awards. Separate catalogue awards from new-content/recent-addition awards. Do not retroactively alter a frozen award without an explicit correction policy.

Canceled-show status and renewal petitions are outside the initial rankings. If added later, place them in a separate, moderated campaign area. A self-selected petition is not a representative measure of audience demand and cannot affect a platform's catalogue score.

### Additional ideas (not launch blockers)
- Platform comparison
- Catalogue overlap
- Hidden gems (define popularity threshold and quality evidence)
- Critics/audience disagreement
- Quality vs quantity analysis
- Trends and additions/removals
- Custom weighting (later; avoid user-adjustable score fragmentation in v1)

## V2 time-period support

V2 may filter by:
- `period_type`
- `period_start`
- `period_end`
- `date_basis` (`release_date` vs `availability_date`)

Possible placements:
- Global ranking filters
- Platform and genre profiles
- Historical ranking/catalogue pages

Do not confuse a title's release date with the date it became available on a platform. Preserve observations and availability intervals from v1.

## Out of scope for initial build
- Guaranteed live playback verification
- Personalized recommendations
- Social network/watchlists
- User-generated ratings
- Microservices/Kubernetes/Kafka
- Fully automated awards without data-quality gates
- Commercial public launch before rights are secured
