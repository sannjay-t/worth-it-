# Architecture Proposal

## Status

Implementation decision for the real-feed foundation and future multi-source system. The full source strategy is in `FULL_SCALE_DATA_PLAN.md`; this codebase remains a modular monolith.

## Principles

- Modular monolith for v1.
- Backend owns canonical scoring and ranking.
- Provider adapters isolated from domain logic.
- Raw source observations preserved separately from canonical entities.
- Immutable snapshots for reproducibility.
- Rights and provenance attached to source records.
- No live claims beyond observed provider freshness.

## V1 stack decision

- Web and request API: Next.js App Router, React, TypeScript, with server-only route handlers.
- Domain: typed TypeScript modules, kept separate from UI code. The browser never calculates an official score.
- External feed: a shared `CatalogueSourceAdapter` contract is implemented in `apps/web/src/lib/sources/contract.ts`; TMDB is the first adapter in `apps/web/src/lib/tmdb/adapter.ts`. No credential is in client code and no upstream request is made when configuration is absent. Additional provider adapters remain gated on reviewed terms and measured country/field coverage.
- The current adapter is only a prototype boundary for TMDB's combined discovery response. When another source is approved, keep availability, metadata/identity, and rating adapters separate; do not force sources that supply only one data domain into this TMDB-shaped interface.
- Persistence: deferred until the source's retention/derived-data terms are confirmed and a real sync scope is measured. PostgreSQL is the first candidate for immutable observations and ranking snapshots.
- Background jobs and cache: deferred until a complete feed and permitted retention path are established. Do not make expensive whole-catalogue ranking calls from a page request.
- FastAPI: deferred. A second runtime is not justified before the source ingestion workload or Python-specific modeling requires it.
- Local development: npm scripts and `.env.local`; Docker is not required for the feed-connected UI.

## Logical modules

1. `catalogue`: canonical titles, external IDs, title identity, genres, credits
2. `availability`: providers, offers, sync observations, availability intervals
3. `sources`: adapters, permissions, provenance, rate limits, sync logs
4. `ratings`: source-native ratings, count semantics, transformations, confidence models
5. `scoring`: title-level measures and composite methodology versions
6. `rankings`: catalogue/category/genre aggregation and snapshots
7. `awards`: frozen periods and evidence
8. `admin`: quality issues, manual corrections, audit logs
9. `api`: public and admin endpoints
10. `web`: public site and admin interface

For the current real-feed slice, source connection status, country/provider/genre discovery, strict offer scoping, validated source pages, and honest no-data/error states are implemented. Do not claim a ranking until a complete permitted catalogue can be collected and aggregated. Awards, user petitions, admin tooling, popularity models, provider jobs, and notification streams are later modules. Do not create empty implementations for them now.

## Data flow

Source → adapter → validated real response → scoped canonical records → source-native title measures → complete-scope aggregate → ranking snapshot → API → frontend.

Do not let the browser calculate official scores. Do not store raw payloads or historical fields until rights allow it. SSE, if used later, should only notify clients that a new snapshot is available; the client then fetches the authoritative snapshot.

## Deployment

Keep local, staging, and production environments separate. Use managed PostgreSQL and container deployment for the API if appropriate. Vercel or equivalent can host the frontend. Do not select a provider until costs, region, operational needs, and deployment constraints are understood.

## Avoid initially

- Kubernetes
- Kafka
- Microservices
- Dedicated data warehouse
- Search cluster
- WebSockets where SSE/polling suffices
- Premature event sourcing
- Complex recommendation systems
- Real provider adapters before a written rights record and sample feed
- Redis/job queues/SSE before measured operational need

The owner prefers a free real-data path now and paid services only if materially necessary. Compare contract terms, data portability, total cost, backups/restore, region, and spend controls before any purchase. Do not incur a subscription without explicit approval.

## Security

- Secrets only in environment/secret manager.
- Least-privilege DB and provider credentials.
- Separate public/admin APIs.
- Audit admin changes.
- Rate limit public endpoints.
- Validate external IDs and provider payloads.
- Protect against SSRF and malicious deep links.
- No untrusted provider payload is treated as executable instructions.
