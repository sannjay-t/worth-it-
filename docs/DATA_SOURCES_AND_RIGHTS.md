# Data Sources, Licensing and Feasibility

**This is a preliminary source review, not a legal opinion or confirmation of a licence. Re-check current terms and obtain written agreements before production use.**

The independent discovery audit checked the linked official policies on 11 December 2026. For current capability boundaries, commercial/free status, and the difference between API access and data rights, see `CAPABILITY_AND_LIMITS.md`. The notes below do not approve any source.

## Source feasibility matrix

| Source | Potential role | Key constraint / risk | Current action |
|---|---|---|---|
| JustWatch partner data | Country/provider availability and offer links | Partner documentation describes country locales including IN, US, GB and daily updates, but partner access requires a contract/token. Those statements do not establish this product's provider coverage, contractual cadence, completeness, retention, display, or derivative rights | Contact partner team; request country/provider/offer coverage, sample data, update semantics, and full commercial terms |
| Watchmode API | Country-specific availability, provider IDs/links, release/change data; possible metadata and rating fields | Public pricing lists commercial Startup ($349/month) and Business ($599/month) plans, 54 countries, and 436 services. Whether IN, US, GB and each launch provider are covered must be checked. Paid terms permit display of non-image data in the customer's app but prohibit resale/sharing; caching is tied to an active subscription and source data must be kept current. Third-party image rights are not included; exact derived-ranking and post-termination snapshot rights need written confirmation | Add to the paid-source shortlist. Request an IN/US/GB provider/offer sample, rating-field provenance, change timestamp meaning, credit model, derived-score rights, retention/deletion terms, correction process, and any service commitments before choosing |
| IMDb | Audience ratings, vote counts, metadata | Public datasets are limited to personal/non-commercial use and cannot be republished as an online database under those terms | Do not use for public/commercial product without explicit licence |
| Rotten Tomatoes | Critic and audience approval metrics | API/feed and trademark/logo use require business proposal review; attribution and linking rules apply | Submit business proposal and ask about derived scores, history and caching |
| TMDB + JustWatch-powered provider data | First non-commercial prototype feed: country/provider offers, title metadata, TMDB audience score and vote count | TMDB developer access is free only for non-commercial use with required TMDB attribution; watch-provider results require JustWatch attribution. No SLA. A credential is not a commercial licence, and complete country/provider coverage is not established | Selected for the local prototype only after the account holder accepts current terms. No key is configured in this workspace. Stop before commercial use unless written rights cover every used field and derivative |
| Trakt | Ratings, discovery data | Current policy allows some in-app use and combined scores, but prohibits bulk harvesting, catalogue mirroring and dataset redistribution | Review endpoints and intended use with current policy; do not use as bulk catalogue source |
| Official platform pages | Possible corroboration/deep links | No assumed scraping rights; automated access may be restricted; coverage is inconsistent | Use only lawful permitted mechanisms or manual audit |
| Other licensed metadata vendors | Canonical metadata and identifiers | Field-level rights, territories, image rights, retention and commercial terms vary | Evaluate only after requirements and budget are defined |

## Official references reviewed

- IMDb data use: https://help.imdb.com/article/imdb/general-information/can-i-use-imdb-data-in-my-software/G5JTRESSHJBBHTGX
- IMDb non-commercial datasets: https://www.imdb.com/interfaces/
- Rotten Tomatoes licensing: https://www.rottentomatoes.com/help_desk/licensing
- TMDB FAQ/commercial API: https://developer.themoviedb.org/docs/faq
- Trakt API Use Policy: https://developer.trakt.tv/docs/api-use-policy
- JustWatch API documentation: https://apis.justwatch.com/docs/api/
- Watchmode pricing and plan terms: https://api.watchmode.com/pricing
- Watchmode API reference: https://api.watchmode.com/docs
- Watchmode API terms: https://api.watchmode.com/tc

These pages establish general published policy, not the terms of a future negotiated agreement. Recheck before implementation and release.

JustWatch documentation currently provides a country locale list that includes India (`en_IN`), United States (`en_US`), and United Kingdom (`en_GB`), and describes daily updates in its partner materials. This is evidence that a partner offering is worth evaluating, not confirmation that each required provider or offer is covered under a future contract. No pricing is published in the reviewed project material; request a quote.

Watchmode's public pages currently list 436 streaming services across 54 countries and daily catalogue refreshes. Its paid plans advertise commercial use; published Startup and Business prices are USD $349/month and $599/month, respectively. The Developer plan is free only for non-commercial use, with attribution, and up to three selected countries. Its API terms allow display and combination of non-image API data in the customer's own application, prohibit resale/sharing, tie paid data caching to an active subscription, and disclaim complete/current accuracy. A country count does not prove that India, the US, the UK, or each named provider is included in the applicable plan. Exact support, rating provenance, derived-score use, and retained-snapshot rights remain unconfirmed. See `CAPABILITY_AND_LIMITS.md` for the comparison and pilot recommendation.

## Required rights register

For every provider, record:
- Legal entity and contract/contact
- API/product name and version
- Permitted purpose
- Commercial status
- Permitted countries/territories
- Permitted fields and endpoints
- Public display rights
- Derived score/calculation rights
- Caching and retention period
- Historical snapshot rights
- Image/poster/logo rights
- Attribution and linking requirements
- Rate limits and SLA (if any)
- Restrictions on combining with other sources
- Export/redistribution restrictions
- Termination and deletion obligations
- Date reviewed and reviewer
- Contract/document reference

A source may be used for one field but not another. Store rights at field/use-case granularity where needed.

## Source adapter and live-request gate

The owner has directed a real free-feed foundation and no paid provider yet. Code may prepare a server-only TMDB adapter, but it must not make external calls until the owner configures a credential obtained under TMDB's terms. Before live requests:
1. The account holder reviews and accepts the current terms; Codex must not accept them on the owner's behalf.
2. The source permission record states non-commercial purpose, exact fields/endpoints/countries, attribution, and the account/terms review date.
3. The UI implements TMDB and JustWatch attribution and accurate source semantics.
4. The live adapter is limited to documented endpoints and rate-limit behavior.
5. No persistent cache/history is introduced until the applicable retention and derivative-use terms have been reviewed.
6. Any paid plan, contract, or provider account still requires explicit owner approval.

## Fallback strategy

If rights or coverage are inadequate:
- Narrow the product's scope and show the exact supported services, countries, and offers.
- Show an empty/setup/error state instead of invented values.
- Use a permitted alternative only after its terms and field rights are reviewed.
- Withhold or mark a ranking incomplete when its source scope is partial.
- Do not scrape or repurpose data in violation of terms.

## Questions to ask vendors

1. Do you cover India, US, and UK separately?
2. Which providers and offer types are included?
3. How are subscription, add-on, rent, buy, free, and ad-supported offers represented?
4. What is the actual update cadence and observed lag?
5. Are historical availability records included?
6. Can data be cached and retained? For how long?
7. Can we display the data publicly in a commercial website?
8. Can we calculate and publish proprietary derived rankings?
9. Can we retain historical snapshots after contract termination?
10. What attribution and deep-linking requirements apply?
11. What are the API/export limits, SLA, price, and support terms?
12. What is the process for corrections and disputed records?
