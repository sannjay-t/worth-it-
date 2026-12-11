# Conversation Handover — User Goals, Prompts, Decisions and Suggestions

## Provenance

This is a structured handover reconstructed from the available conversation summary and latest messages. It is not a verbatim transcript or full account export. Preserve the original ChatGPT export separately if exact wording of every message is required.

## User's original goal

The user wants to build a live-updating website that ranks streaming platforms by the quality of their available catalogues, country by country. The product should aggregate trusted ratings/reviews where legally permitted, calculate independent Stream Index scores, track which movies and shows are available on which platforms in each country, and show evidence behind rankings.

Questions the product should answer:
- Which streaming service has the best overall catalogue in a country or worldwide?
- Which has the best movies, TV shows, originals, documentaries, anime, and genres?
- Which titles contribute to a score?
- How many titles are available and rated?
- What is rating coverage and source evidence volume?
- How do catalogues and rankings change over time?
- What monthly/annual awards can be supported by frozen data?

## User's confirmed decisions

1. Position the product as an independent ranking authority/index, not merely a catalogue aggregator.
2. Publish catalogue-quality and popularity-weighted views as distinct concepts.
3. Initial countries: India, US, UK.
4. Prototype first; commercial licensing is required before public commercial launch.
5. Genre UX: user selects one genre only. Leaderboard ranks platforms by combined movie + show score. Every platform row displays combined score, movies-only score, shows-only score, and corresponding counts. Combined score determines default rank. Platform detail reveals deeper evidence and title lists.
6. Do not require separate movie/show category selections for genre ranking.
7. Period filter is deferred to v2, but design database/API now so it can be added without redesign.
8. v2 period concepts must distinguish title release date from platform availability date.
9. No misleading live claim: show last verified timestamps and actual source freshness.

## User's recent request

The user said to start building, but insisted that the rating calculation system be robust and that results reflect actual films/shows genuinely available. The response explained that data accuracy and ranking accuracy are separate and that true real-time cannot be promised unless upstream sources provide it. It recommended licensed country-specific availability data, source rights review, a rigorous scoring methodology, offer-level availability records, freshness labels, and a modular technical architecture.

The user then asked how to move the idea/chat into Codex and whether the whole chat could be exported. The guidance given:
- ChatGPT account export via Settings → Data Controls → Export Data.
- The export contains `conversations.json`.
- This is account-wide, not a one-chat transfer.
- A project handover with `AGENTS.md`, product spec, methodology, architecture, schema, API contracts, and a separate chat-history reference is more useful to Codex.
- Codex reads `AGENTS.md` project instructions.

The user then asked for an adversarial review of the entire discussion and recommendations, to ensure nothing was missed, and asked for prompts/goals packaged so Codex can read them before working. The current package is the response to that request.

## Earlier product and UX suggestions

### Navigation
Home, Rankings, Platforms, Explore, Awards, Methodology/Data Sources.

### Ranking categories
Overall, Movies, TV Shows, Originals, Documentaries, Anime, Animation, Genres, and special categories. Originals may later split into original movies, shows, and documentaries.

### Genre leaderboard
Columns/metrics:
- Rank
- Platform
- Combined genre score
- Movie-only score
- TV-only score
- Counts

The combined score is calculated over all eligible unique genre titles. It is not an average of the movie and TV averages unless counts happen to make that mathematically equivalent. Sorting by movie/show score may be offered but must be labelled.

### Platform profiles
Overview, Catalogue, Ratings, History. Include score, rank, counts, coverage, source metrics, category performance, title evidence, additions/removals, and history.

### Genre profiles
Combined ranking, movie/show breakdown, title lists, subgenre and rating distributions if taxonomy/data support them.

### Title profiles
Artwork, synopsis, release year, runtime, genres, source ratings/counts, Stream Index score if validated, availability by country/platform/offer type, availability history, and original classification. All displayed fields require rights.

### Awards
Monthly and annual awards based on frozen snapshots and minimum coverage/eligibility. Separate overall catalogue awards from new-content awards.

### Other potential features
Platform comparisons, catalogue overlap, hidden gems, critic/audience disagreement, quality/quantity, trends, availability changes, custom weighting later.

## Earlier scoring proposal — now explicitly superseded as an approved formula

Earlier assistant suggestions included:
- IMDb 0–10 mapped to 0–100.
- RT critics and audience percentages treated as distinct.
- Example audience composite `0.70*IMDb + 0.20*RT_audience + 0.10*Trakt`.
- Example combined title score `0.65*audience + 0.35*critics`.
- Generic shrinkage `R* = v/(v+m)R + m/(v+m)P`.
- Catalogue quality as equal title average.
- Popularity weighting using capped log vote count.
- Illustrative minimum thresholds (100 overall, 30 movies, 20 shows, etc.).
- Bootstrap confidence intervals.

Adversarial review correction:
- Those weights and thresholds were illustrative and not empirically validated.
- Generic shrinkage is not appropriate for all source types.
- RT approval percentages are not critic mean scores.
- Vote/review counts are not interchangeable and should not be summed across overlapping sources.
- Bootstrap title intervals are not automatically confidence intervals for a fully enumerated catalogue.
- Composite score needs a calibration study, missingness analysis, sensitivity testing, and rights review.
- Keep source-native metrics separate until a composite is defensible.

## Data sources discussed

- IMDb: public dataset terms restrict use to personal/non-commercial; commercial/public online database requires permission/licensing.
- Rotten Tomatoes: data/API/feed and trademark use require business proposal review and applicable permissions/attribution.
- TMDB: free developer API is for non-commercial use; commercial data/images require a commercial arrangement.
- JustWatch: potential country-specific availability partner; confirm exact partner feed coverage, terms, refresh cadence, storage, display, derived use and historical rights.
- Trakt: current API policy permits some in-app ratings display/combined scores but prohibits bulk harvesting, catalogue mirroring, and dataset redistribution.

No licence has been obtained or confirmed.

## Earlier architecture proposal

- Frontend: Next.js App Router, React, TypeScript, Tailwind.
- Backend: Python FastAPI, Pydantic, SQLAlchemy, Alembic.
- Database: PostgreSQL.
- Jobs: Dramatiq or Celery.
- Redis cache when justified.
- ECharts.
- Testing: Pytest, Vitest, Playwright.
- SSE for new snapshot notification; not to claim upstream data is real-time.
- Modular monolith, not microservices.
- Docker and managed deployment.

## Earlier API route concepts

- `/countries`
- `/platforms`
- `/rankings`
- `/rankings/categories`
- `/rankings/history`
- `/platforms/{slug}`
- `/platforms/{slug}/catalogue`
- `/platforms/{slug}/breakdown`
- `/platforms/{slug}/history`
- `/titles`
- `/titles/{id}`
- `/titles/{id}/ratings`
- `/titles/{id}/availability`
- `/genres`
- `/genres/{slug}`
- `/awards`
- `/awards/{id}`
- `/methodology`
- `/events/stream`

## Earlier data lifecycle recommendations

- Availability daily if licensed and source supports it.
- Ratings according to provider update cadence.
- Metadata weekly/on change.
- Rankings recalculated after material changes.
- Historical snapshots daily.
- Awards monthly.
- Never delete on one failed sync; use candidate and confirmation states.
- Keep provenance and audit logs.
- Admin quality dashboard for sync health, duplicates, missing ratings, unmatched titles, unverified offers, and ranking jobs.

## Earlier repository layout idea

```text
stream-index/
  apps/
    web/
    api/
  engine/
    ingestion/
    ratings/
    rankings/
    awards/
  database/
    migrations/
    seeds/
  docs/
  tests/
  docker-compose.yml
  .env.example
  README.md
```

Codex should adapt this to the actual repository rather than blindly create the exact structure.

## Open questions at the time of this handover

- Is this a new repository or an existing project?
- What is the budget for licensed data and hosting?
- Will the first prototype be private/local or deployed to a private staging site?
- Is a single composite score essential for v1, or can v1 launch with separate audience/critics indicators until validation is complete?
- What is the intended commercial model: ads, subscription, affiliate, sponsorship, B2B data, or undecided?
- Which platforms are launch-critical in each of India, US, and UK?
- Is the target to show every title on a platform or a defensible covered subset?
- What is the desired update freshness and acceptable stale-data window?
- Are source-provider contacts/agreements already available? (No such agreement is present in this conversation.)

## User's preferred working style inferred from requests

- Wants thorough research and careful reasoning before implementation.
- Wants direct, practical recommendations, not generic “AI slop.”
- Values accuracy, robustness, compatibility, performance, and transparent limitations.
- Wants the product to be genuinely useful and polished, not just a mock dashboard.
- Wants Codex to understand the full intent before it starts coding.

## Decisions after this handover

- The public product name is **Worth It?**; earlier project files used Stream Index as a working name.
- The existing private GitHub repository is `sannjay-t/worth-it-`, on branch `main`.
- The product is intended to be free and public-interest with no revenue model. Start with no-cost real-data sources and consider paid providers only if materially necessary and explicitly approved.
- IMDb and Rotten Tomatoes remain priority rating-source requests. Current official documentation does not give blanket free public database permission: IMDb's free dataset terms restrict reuse in online movie databases, while Rotten Tomatoes requires an integration request and does not promise no-cost access. Do not scrape or bypass those limits; show an unavailable-source state until the exact use is approved.
- The current application is only a source browser. It has no platform ranking calculation or complete catalogue snapshot. Production source API routes are disabled by default until shared rate limiting and abuse controls are in place.
