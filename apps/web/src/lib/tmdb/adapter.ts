import {
  isCountryCode,
  isMediaKind,
  isOfferKind,
  isTmdbDiscoverItem,
  isTmdbGenre,
  isTmdbProvider,
  requireTmdbPage,
  requireTmdbRows,
  tmdbGet,
  TmdbRequestError,
  type TmdbDiscoverItem,
  type TmdbGenre,
  type TmdbPage,
  type TmdbProvider,
} from "@/lib/tmdb/client";
import type {
  CatalogueScope,
  CatalogueSourceAdapter,
  ProviderDirectoryScope,
  SourceMediaKind,
  SourceResult,
} from "@/lib/sources/contract";

function validateScope(scope: ProviderDirectoryScope): void {
  if (!isCountryCode(scope.country)) {
    throw new TmdbRequestError("This country is not enabled in the TMDB prototype.", 400, "unsupported_country");
  }
  if (!isMediaKind(scope.media)) {
    throw new TmdbRequestError("This media type is not supported by TMDB.", 400, "unsupported_media");
  }
}

async function fetchProviders(scope: ProviderDirectoryScope) {
  validateScope(scope);
  const { data, fetchedAt } = await tmdbGet<{ results?: TmdbProvider[] }>(
    `watch/providers/${scope.media}`,
    { watch_region: scope.country, language: "en-US" },
  );
  return {
    sourceFetchedAt: fetchedAt,
    sourceUpdatedAt: null,
    data: requireTmdbRows(data, "results", isTmdbProvider).map((provider) => ({
      sourceProviderId: String(provider.provider_id),
      name: provider.provider_name,
      displayPriority: provider.display_priority ?? null,
    })),
  } satisfies SourceResult<Array<{ sourceProviderId: string; name: string; displayPriority: number | null }>>;
}

async function fetchGenres(media: SourceMediaKind) {
  if (!isMediaKind(media)) {
    throw new TmdbRequestError("This media type is not supported by TMDB.", 400, "unsupported_media");
  }
  const { data, fetchedAt } = await tmdbGet<{ genres?: TmdbGenre[] }>(
    `genre/${media}/list`,
    { language: "en-US" },
  );
  return {
    sourceFetchedAt: fetchedAt,
    sourceUpdatedAt: null,
    data: requireTmdbRows(data, "genres", isTmdbGenre).map((genre) => ({
      sourceGenreId: String(genre.id),
      name: genre.name,
    })),
  };
}

async function fetchCatalogue(scope: CatalogueScope) {
  validateScope(scope);
  if (!isOfferKind(scope.offerType)) {
    throw new TmdbRequestError("This offer type is not supported by TMDB.", 400, "unsupported_offer");
  }
  const providerId = Number(scope.providerId);
  const genreId = scope.genreId === undefined ? undefined : Number(scope.genreId);
  if (!Number.isSafeInteger(providerId) || providerId <= 0) {
    throw new TmdbRequestError("Choose a valid source provider.", 400, "invalid_provider");
  }
  if (genreId !== undefined && (!Number.isSafeInteger(genreId) || genreId <= 0)) {
    throw new TmdbRequestError("Choose a valid source genre.", 400, "invalid_genre");
  }
  if (!Number.isSafeInteger(scope.page) || scope.page < 1 || scope.page > 500) {
    throw new TmdbRequestError("The requested page is outside the source limit.", 400, "page_limit");
  }

  const providerDirectory = await fetchProviders(scope);
  const provider = providerDirectory.data.find((item) => item.sourceProviderId === String(providerId));
  if (!provider) {
    throw new TmdbRequestError(
      "This provider was not returned for the selected country and media type.",
      404,
      "provider_not_in_country_feed",
    );
  }

  const params: Record<string, string | number | boolean | undefined> = {
    watch_region: scope.country,
    with_watch_providers: providerId,
    with_watch_monetization_types: scope.offerType,
    language: "en-US",
    page: scope.page,
    include_adult: false,
    ...(genreId === undefined ? {} : { with_genres: genreId }),
  };
  const { data, fetchedAt } = await tmdbGet<TmdbPage<TmdbDiscoverItem>>(
    `discover/${scope.media}`,
    params,
  );
  const page = requireTmdbPage(data, isTmdbDiscoverItem);

  return {
    sourceFetchedAt: fetchedAt,
    sourceUpdatedAt: null,
    data: {
      page: page.page,
      totalPages: page.total_pages,
      sourceReportedTotalResults: page.total_results,
      upstreamPageLimit: 500,
      exceedsUpstreamPageLimit: page.total_pages > 500,
      completeness: "one_source_page" as const,
      provider,
      providerDirectoryFetchedAt: providerDirectory.sourceFetchedAt,
      titles: page.results.map((item) => mapTitle(item, scope.media)),
    },
  };
}

function mapTitle(item: TmdbDiscoverItem, media: SourceMediaKind) {
  return {
    sourceTitleId: String(item.id),
    title: item.title ?? item.name ?? "",
    originalTitle: item.original_title ?? item.original_name ?? null,
    media,
    releaseDate: item.release_date ?? item.first_air_date ?? null,
    overview: item.overview ?? null,
    genreIds: (item.genre_ids ?? []).map(String),
    originalLanguage: item.original_language ?? null,
    metrics: [
      {
        key: "tmdb.vote_average",
        label: "TMDB audience rating",
        value: item.vote_average ?? null,
        scaleMin: 0,
        scaleMax: 10,
        evidenceCount: item.vote_count ?? null,
        evidenceSemantics: "TMDB-reported vote count for this title; not a unique-person count across titles.",
      },
    ],
  };
}

export const tmdbAdapter: CatalogueSourceAdapter = {
  id: "tmdb",
  listProviders: fetchProviders,
  listGenres: fetchGenres,
  fetchCataloguePage: fetchCatalogue,
};
