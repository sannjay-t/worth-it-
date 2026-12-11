# Roadmap

The earlier 10–12 week estimate is a rough planning hypothesis for one developer, not a commitment. Provider contracting and source access can take longer than engineering.

## Phase 0 — Discovery audit and source decision (complete)
- Completed adversarial product, source-rights, schema, calculation, and paid/free audit.
- Owner clarified: real source feeds and values only; no synthetic UI data; free source first; no paid source now.
- Selected TMDB Developer API for a private non-commercial prototype, powered by JustWatch for availability. Account-holder terms acceptance, key configuration, and required attribution remain outstanding.
- Owner clarified there is no revenue model; this is intended as a free public-interest product. Public display is not automatically commercial under every provider's terms; verify source-by-source conditions. Reassess before any future monetization.

## Phase 1 — Real-feed application foundation (in progress)
- One root Git repository and Next.js App Router modular monolith.
- Server-only TMDB connector, country/provider/genre/catalogue API routes, and a responsive editorial UI.
- `.env.example` and credential-missing connection state. No real calls until the owner adds a key issued under accepted terms.
- TMDB and JustWatch attribution, source timestamps, explicit offer types, source-native rating fields, and honest errors/empty states.
- Do not add synthetic product data or persistent source-data storage.
- Defer paid vendors, managed infrastructure, PostgreSQL, and job queues until rights and measurable operational needs justify them; get owner approval before any cost or contract.

## Phase 2 — Live-feed feasibility and complete snapshots
- Owner creates a source account only after reviewing the current terms and configures the key locally. Public-interest/non-revenue use is the stated intent, but provider-specific permission/attribution/caching rules still apply.
- Evaluate Watchmode's free non-commercial developer tier as a second source after the account holder reviews its terms; compare it to TMDB on real scoped samples before selecting either as an authoritative availability source.
- Measure provider/offer/country coverage, pagination depth, source lag, title matching, rating coverage, API request volume, and failure behavior against actual responses.
- Request a JustWatch partner sample and written coverage/retention/derived-use terms if free sources cannot support the intended breadth; no purchase without owner approval.
- Decide whether terms allow necessary caching/history and derived catalogue summaries; do not persist until the answer is clear.
- If the feed cannot support a complete comparison within allowed rate limits, narrow the scope or revisit a paid feed only with owner approval.

## Phase 3 — Catalogue quality and scoring research
- Preserve TMDB source-native audience scores and vote counts.
- Audit coverage and missingness by country, provider, format, genre, language, and popularity.
- Validate title identity, unique counts, pagination completeness, and rank sensitivity.
- Publish a source-native descriptive mean only with eligible title counts and coverage. Do not call it an objective quality or multi-source score.
- Prioritize owner-requested IMDb and Rotten Tomatoes source access. Seek approved no-cost APIs/data feeds; keep their measures separate and do not substitute TMDB. If the requested no-cost use is not permitted, document that exact blocker before proposing another metric or any paid option.

## Phase 4 — Complete ranking engine
- Overall, movie, TV, and mapped genre scopes.
- Genre combined/movie/show breakdown using unique titles and direct title-weighted aggregation.
- Explicit eligibility, incomplete/stale status, and immutable reproducible snapshots, only if retention is permitted.

## Phase 5 — Ranking and evidence UX
- Home, rankings, genre, platform, title, explore, awards, and methodology pages.
- Responsive analytical tables, source attributions, scope, coverage, and freshness.
- No invented demo rows; unsupported awards/petition/original pages state their availability honestly.

## Phase 6 — Operations and history
- Add a database, scheduled sync worker, monitoring, audit tools, and retention/deletion workflow only after source rights permit it and measured sync volume requires it.
- Track additions/removals only from complete successful source scopes and preserve state history.
- Awards only after comparable frozen snapshots and public eligibility rules.

## Phase 7 — Release gates
- Rights audit.
- Data-quality audit.
- Scoring validation.
- Security, load, and data-quality review.
- Public methodology and limitation disclosures.

## v2
- Period filters by release date or availability date.
- Historical catalogue period rankings.
- Additional analytics only after v1 data quality is proven.

## Full-scale source/product plan
- See `FULL_SCALE_DATA_PLAN.md` for the multi-source architecture, licensing/country gates, source roles, feature data requirements, world-view semantics, and full release sequence.
