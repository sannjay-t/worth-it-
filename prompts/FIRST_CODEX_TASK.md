# First Codex Task — Audit Before Coding

**Status: completed for this workspace on 11 December 2026.** The owner has since authorized a real free-feed foundation and explicitly rejected synthetic product UI data. Continue using `docs/REAL_DATA_IMPLEMENTATION.md`; the original synthetic-prototype suggestion below is superseded by that later owner direction.

You are entering an existing product-planning handover for Stream Index. Do not begin implementation immediately.

## Read first

Read:
- `AGENTS.md`
- all files in `docs/`
- `research/CONVERSATION_HANDOVER.md`

## Task

Perform an independent adversarial review of the product and technical plan. Your job is to find hidden assumptions, contradictions, unworkable requirements, legal/data dependencies, statistical flaws, and missing product decisions.

Do not simply agree with the documents. Challenge them.

## Required outputs

Create `docs/CODEX_DISCOVERY_AUDIT.md` with:

1. **Executive verdict:** viable, viable with constraints, or not viable under current assumptions.
2. **Product ambiguity register:** terms such as “best catalogue,” “available,” “live,” “original,” “quality,” and “popularity” that need precise definitions.
3. **Source rights matrix:** provider, intended fields, intended use, territory, commercial status, caching, retention, derived score rights, public display, attribution, unresolved questions, and evidence links. Do not infer a licence from API availability.
4. **Availability feasibility:** whether country/platform/offer-level data can be obtained with sufficient coverage and freshness in India, US, and UK. Identify what is verified and what remains unconfirmed.
5. **Scoring critique:** assess whether a composite is scientifically and practically defensible with the data likely to be available. Propose source-specific models, but do not invent validated coefficients.
6. **Missingness and bias analysis plan:** language, country, genre, format, popularity, age, platform coverage, source coverage.
7. **Catalogue identity and taxonomy decisions:** movies, series, seasons, specials, remakes, alternate cuts, multi-genre titles, platform add-on channels.
8. **Database model review:** temporal offers, source permissions, provenance, snapshots, methodology versions, corrections, audit history.
9. **Architecture review:** identify unnecessary complexity and any missing reliability/security requirements.
10. **MVP recommendation:** smallest honest product that can be launched privately with synthetic or properly licensed data.
11. **Go/no-go gates:** measurable conditions before real data ingestion and before public commercial release.
12. **Open questions:** list decisions requiring the owner's answer. Do not ask a large questionnaire; prioritize the few blocking decisions.

## Constraints

- Do not write application code yet.
- Do not scrape IMDb, Rotten Tomatoes, streaming platforms, or any website.
- Do not use real ratings/catalogue data unless terms clearly permit the exact use.
- Do not present invented scores or catalogue examples as factual.
- Do not state that a provider offers a feature, country, SLA, or refresh cadence unless supported by current official documentation or a written vendor response.
- Do not claim “real-time” without proof of upstream refresh behavior.
- Cite current official terms/docs for source claims and note the date reviewed.
- Treat the scoring weights and thresholds in the handover as unvalidated proposals.
- Separate facts, assumptions, recommendations, and questions.

## After the audit

Present the audit summary to the user and wait for approval on blocking decisions before implementing real provider integrations or public ranking logic. You may propose a synthetic-only scaffold after the audit, but do not start it without confirming the repository and scope.
