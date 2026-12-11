/** Shared source boundary. Adapters return evidence; scoring stays elsewhere. */
export type SourceMediaKind = "movie" | "tv";
export type SourceOfferKind = "flatrate" | "ads" | "free" | "rent" | "buy";

export type ProviderDirectoryScope = {
  country: string;
  media: SourceMediaKind;
};

export type CatalogueScope = ProviderDirectoryScope & {
  providerId: string;
  offerType: SourceOfferKind;
  genreId?: string;
  page: number;
};

export type SourceProvider = {
  sourceProviderId: string;
  name: string;
  displayPriority: number | null;
};

export type SourceGenre = {
  sourceGenreId: string;
  name: string;
};

export type SourceMetric = {
  key: string;
  label: string;
  value: number | null;
  scaleMin: number;
  scaleMax: number;
  evidenceCount: number | null;
  evidenceSemantics: string;
};

export type SourceTitle = {
  sourceTitleId: string;
  title: string;
  originalTitle: string | null;
  media: SourceMediaKind;
  releaseDate: string | null;
  overview: string | null;
  genreIds: string[];
  originalLanguage: string | null;
  metrics: SourceMetric[];
};

export type SourcePage = {
  provider: SourceProvider;
  providerDirectoryFetchedAt: string;
  page: number;
  totalPages: number;
  sourceReportedTotalResults: number;
  upstreamPageLimit: number;
  exceedsUpstreamPageLimit: boolean;
  completeness: "one_source_page";
  titles: SourceTitle[];
};

export type SourceResult<T> = {
  /** Time this application fetched the response; not the source's update time. */
  sourceFetchedAt: string;
  /** Null when the source does not return a trustworthy update timestamp. */
  sourceUpdatedAt: string | null;
  data: T;
};

export interface CatalogueSourceAdapter {
  readonly id: string;
  listProviders(scope: ProviderDirectoryScope): Promise<SourceResult<SourceProvider[]>>;
  listGenres(media: SourceMediaKind): Promise<SourceResult<SourceGenre[]>>;
  fetchCataloguePage(scope: CatalogueScope): Promise<SourceResult<SourcePage>>;
}
