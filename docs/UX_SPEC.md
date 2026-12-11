# UX and Design Specification

## Direction

An analytical editorial data publication. Reference qualities: the clarity of IMDb/Letterboxd/JustWatch and the information density of financial/data publications, without copying their identity.

## Visual rules

- Restrained neutral palette with deliberate accent color.
- Strong typography and clear hierarchy.
- Tabular numerals for scores/counts.
- High-quality data tables and useful charts.
- Posters/artwork only where they add context and rights allow.
- Dark and light themes.
- Mobile-first responsive behavior.
- Avoid generic AI dashboard design.

## Avoid

- Purple-to-blue gradients
- Glassmorphism, glow, blurred shadows
- Repeated rows of three identical rounded cards
- Everything centered
- Fake logos, testimonials, sample provider claims
- Fake live animations/counters
- Excessive badges
- Emoji as core interface icons
- Unsupported claims like “live now” or “100% accurate”

## Main pages

### Home
- Explain what Stream Index measures.
- Current country selection.
- High-level ranking preview only when a real source response is configured and correctly attributed.
- Data freshness and methodology access.
- State which source-native measure the preview uses. Do not advertise one “best platform” without the eligible population and coverage.
- If the source credential is missing, show a useful setup state with no fabricated provider rows, counts, or scores.

### Rankings
- Clear category, country, score type.
- Rank, platform, score, counts, coverage.
- Explain sorting and eligibility.
- Data source/freshness metadata.
- Show covered providers and the access-offer scope. Do not imply all services are present.
- Keep audience, critics' approval/mean, and popularity as separate measures until an approved composite exists.

### Genre rankings
- Single genre selector.
- Combined score determines default rank.
- Each row displays combined, movies, shows scores and their counts.
- Platform detail opens deeper breakdown and title lists.
- Do not require user to choose movie/show as extra filters to understand the combined genre ranking.

### Platform profile
- Overview, Catalogue, Ratings, History.
- Scores, title counts, coverage, offer types, genre strengths, title evidence.

### Title page
- Ratings, source-native metrics, availability by country/platform and offer type.
- Last verification time.
- Artwork only with permitted rights.

### Methodology/data sources
- Explain definitions, formulas, limitations, sources, permissions/attributions, eligibility and version history.
- Show reviewed/confirmed permissions and unresolved source fields without implying that a public API key is a licence.

### Cancellations / renewal campaigns (later, separate area)
- Keep campaign links and their self-selected participation separate from current catalogue rankings.
- Identify campaign source, date, status, and moderation state. Do not label petition volume as representative viewer demand.

## Real-source and empty-state treatment

- Never render invented title names, provider rows, rating values, title counts, vote counts, awards, or petition counts in the product UI.
- When no credential is configured, explain which source credential is missing and where the owner can configure it. Do not replace the empty state with sample rankings.
- Distinguish source-returned update time, application fetch time, last direct verification time, and ranking snapshot time. Never label an application fetch timestamp as the upstream update time.
- Say “listed by TMDB/JustWatch” for source-reported availability. Reserve “verified” for a separate permitted check with its own evidence and timestamp.
- Always show country, provider, offer type, source, rating semantics, rated-title count, and catalogue scope with a ranking.
- Include required TMDB and JustWatch attribution in the application. Do not show posters or provider logos until the required use rights are confirmed.
