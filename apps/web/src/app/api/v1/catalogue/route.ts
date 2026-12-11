import {
  COUNTRIES,
  isCountryCode,
  isMediaKind,
  isOfferKind,
  isSourceProxyEnabled,
  sourceErrorResponse,
  sourceProxyDisabledResponse,
} from "@/lib/tmdb/client";
import { tmdbAdapter } from "@/lib/tmdb/adapter";

export const runtime = "nodejs";

function positiveInteger(value: string | null): number | null {
  if (!value || !/^\d+$/.test(value)) return null;
  const parsed = Number(value);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

function invalidRequest(code: string, message: string) {
  return Response.json(
    { status: "invalid_request", error: { code, message } },
    { status: 400, headers: { "Cache-Control": "no-store" } },
  );
}

export async function GET(request: Request) {
  if (!isSourceProxyEnabled()) return sourceProxyDisabledResponse();

  const query = new URL(request.url).searchParams;
  const country = query.get("country") ?? "IN";
  const media = query.get("media") ?? "movie";
  const offer = query.get("offer") ?? "flatrate";
  const providerId = positiveInteger(query.get("provider_id"));
  const page = query.has("page") ? positiveInteger(query.get("page")) : 1;
  const genreId = query.has("genre_id") ? positiveInteger(query.get("genre_id")) : undefined;

  if (!isCountryCode(country)) {
    return invalidRequest("invalid_country", "Choose India, the United States, or the United Kingdom.");
  }
  if (!isMediaKind(media)) {
    return invalidRequest("invalid_media", "Media must be movie or tv.");
  }
  if (!isOfferKind(offer)) {
    return invalidRequest("invalid_offer", "Choose subscription, ad-supported, free, rent, or buy.");
  }
  if (!providerId) {
    return invalidRequest("invalid_provider", "Choose a provider returned by the source.");
  }
  if (!page || page > 500) {
    return invalidRequest("page_limit", "Choose a valid page up to TMDB's 500-page endpoint limit.");
  }
  if (query.has("genre_id") && !genreId) {
    return invalidRequest("invalid_genre", "Choose a genre returned by TMDB for this media type.");
  }

  try {
    const result = await tmdbAdapter.fetchCataloguePage({
      country,
      media,
      providerId: String(providerId),
      offerType: offer,
      ...(genreId === undefined ? {} : { genreId: String(genreId) }),
      page,
    });
    const { data } = result;
    const tmdbMetric = data.titles[0]?.metrics.find((metric) => metric.key === "tmdb.vote_average");

    return Response.json(
      {
        status: "ok",
        source: "TMDB",
        availability_source: "JustWatch",
        source_fetched_at: result.sourceFetchedAt,
        provider_directory_fetched_at: data.providerDirectoryFetchedAt,
        scope: {
          country,
          country_name: COUNTRIES[country],
          provider_id: Number(data.provider.sourceProviderId),
          provider_name: data.provider.name,
          media,
          offer_type: offer,
          genre_id: genreId ?? null,
        },
        metric: {
          key: "tmdb.vote_average",
          semantics: "TMDB audience score on TMDB's 0–10 scale",
          scale_min: 0,
          scale_max: 10,
          evidence_key: "tmdb.vote_count",
          evidence_semantics:
            tmdbMetric?.evidenceSemantics ??
            "TMDB-reported vote count for each title; not a unique-person count across titles.",
        },
        pagination: {
          page: data.page,
          total_pages: data.totalPages,
          source_reported_total_results: data.sourceReportedTotalResults,
          upstream_page_limit: data.upstreamPageLimit,
          exceeds_upstream_page_limit: data.exceedsUpstreamPageLimit,
          completeness:
            "This response contains one source page only. The source-reported total has not been independently verified.",
        },
        titles: data.titles.map((title) => {
          const metric = title.metrics.find((item) => item.key === "tmdb.vote_average");
          return {
            source_title_id: Number(title.sourceTitleId),
            title: title.title,
            original_title: title.originalTitle,
            media: title.media,
            release_date: title.releaseDate,
            overview: title.overview,
            genre_ids: title.genreIds.map(Number),
            original_language: title.originalLanguage,
            tmdb_vote_average: metric?.value ?? null,
            tmdb_vote_count: metric?.evidenceCount ?? null,
          };
        }),
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return sourceErrorResponse(error);
  }
}
