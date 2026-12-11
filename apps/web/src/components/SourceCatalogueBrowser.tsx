"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Country = "IN" | "US" | "GB";
type Media = "movie" | "tv";
type Offer = "flatrate" | "ads" | "free" | "rent" | "buy";

type Provider = {
  provider_id: number;
  provider_name: string;
  display_priority: number | null;
};

type Genre = { id: number; name: string };

type Connection = {
  status: "credential_missing" | "connected" | "source_error" | "unavailable";
  message?: string;
  error?: { code: string; message: string; retry_after_seconds?: number };
  source_fetched_at?: string;
};

type CatalogueTitle = {
  source_title_id: number;
  title: string;
  original_title: string | null;
  media: Media;
  release_date: string | null;
  overview: string | null;
  genre_ids: number[];
  original_language: string | null;
  tmdb_vote_average: number | null;
  tmdb_vote_count: number | null;
};

type CatalogueResponse = {
  status: "ok";
  source_fetched_at: string;
  scope: {
    country: Country;
    provider_id: number;
    provider_name: string;
    media: Media;
    offer_type: Offer;
    genre_id: number | null;
  };
  pagination: {
    page: number;
    total_pages: number;
    source_reported_total_results: number;
    upstream_page_limit: number;
    exceeds_upstream_page_limit: boolean;
    completeness: string;
  };
  titles: CatalogueTitle[];
  error?: { code: string; message: string; retry_after_seconds?: number };
};

const countryNames: Record<Country, string> = {
  IN: "India",
  US: "United States",
  GB: "United Kingdom",
};

const offerNames: Record<Offer, string> = {
  flatrate: "Subscription",
  ads: "Ad-supported",
  free: "Free",
  rent: "Rent",
  buy: "Buy",
};

function formatTimestamp(value: string | undefined): string {
  if (!value) return "Not fetched";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Timestamp unavailable";
  return new Intl.DateTimeFormat(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
}

async function readJson<T>(response: Response): Promise<T> {
  return (await response.json()) as T;
}

export default function SourceCatalogueBrowser({
  mode = "catalogue",
}: {
  mode?: "catalogue" | "providers";
}) {
  const [country, setCountry] = useState<Country>("IN");
  const [media, setMedia] = useState<Media>("movie");
  const [offer, setOffer] = useState<Offer>("flatrate");
  const [genreId, setGenreId] = useState("");
  const [providerId, setProviderId] = useState("");
  const [connection, setConnection] = useState<Connection | null>(null);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [directoryFetchedAt, setDirectoryFetchedAt] = useState<string>();
  const [catalogue, setCatalogue] = useState<CatalogueResponse | null>(null);
  const [page, setPage] = useState(1);
  const [isChecking, setIsChecking] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const catalogueRequestId = useRef(0);
  const catalogueAbortController = useRef<AbortController | null>(null);

  const clearCatalogue = useCallback(() => {
    catalogueRequestId.current += 1;
    catalogueAbortController.current?.abort();
    catalogueAbortController.current = null;
    setCatalogue(null);
    setIsLoading(false);
  }, []);

  const loadDirectory = useCallback(async (signal: AbortSignal) => {
    setConnection(null);
    setProviders([]);
    setGenres([]);
    setDirectoryFetchedAt(undefined);
    setProviderId("");
    setError(null);
    clearCatalogue();

    try {
      const connectionResponse = await fetch("/api/v1/connection", {
        cache: "no-store",
        signal,
      });
      const connectionData = await readJson<Connection>(connectionResponse);
      if (signal.aborted) return;
      setConnection(connectionData);

      if (!connectionResponse.ok) {
        throw new Error(
          connectionData.error?.message ?? "TMDB could not confirm the source connection.",
        );
      }

      if (connectionData.status !== "connected") {
        setProviders([]);
        setGenres([]);
        setProviderId("");
        return;
      }

      const [providerResponse, genreResponse] = await Promise.all([
        fetch(`/api/v1/providers?country=${country}&media=${media}`, {
          cache: "no-store",
          signal,
        }),
        fetch(`/api/v1/genres?media=${media}`, { cache: "no-store", signal }),
      ]);
      const providerData = await readJson<{
        providers?: Provider[];
        source_fetched_at?: string;
        error?: { message: string };
      }>(providerResponse);
      const genreData = await readJson<{ genres?: Genre[]; error?: { message: string } }>(
        genreResponse,
      );
      if (signal.aborted) return;

      if (!providerResponse.ok) {
        throw new Error(providerData.error?.message ?? "The provider list could not be loaded.");
      }
      if (!genreResponse.ok) {
        throw new Error(genreData.error?.message ?? "The source genre list could not be loaded.");
      }

      const nextProviders = providerData.providers ?? [];
      setProviders(nextProviders);
      setGenres(genreData.genres ?? []);
      setDirectoryFetchedAt(providerData.source_fetched_at);
      setProviderId((current) =>
        nextProviders.some((provider) => String(provider.provider_id) === current)
          ? current
          : "",
      );
    } catch (loadError) {
      if (signal.aborted || (loadError instanceof Error && loadError.name === "AbortError")) return;
      setError(
        loadError instanceof Error
          ? loadError.message
          : "The source data could not be loaded.",
      );
    } finally {
      if (!signal.aborted) setIsChecking(false);
    }
  }, [clearCatalogue, country, media]);

  useEffect(() => {
    const controller = new AbortController();
    // Start the async source fetch; state is updated only after its network response arrives.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void loadDirectory(controller.signal);
    return () => controller.abort();
  }, [loadDirectory]);

  useEffect(
    () => () => {
      catalogueRequestId.current += 1;
      catalogueAbortController.current?.abort();
    },
    [],
  );

  async function loadCatalogue(nextPage = 1) {
    if (!providerId) return;
    catalogueAbortController.current?.abort();
    const controller = new AbortController();
    catalogueAbortController.current = controller;
    const requestId = ++catalogueRequestId.current;
    setIsLoading(true);
    setError(null);

    const params = new URLSearchParams({
      country,
      media,
      offer,
      provider_id: providerId,
      page: String(nextPage),
    });
    if (genreId) params.set("genre_id", genreId);

    try {
      const response = await fetch(`/api/v1/catalogue?${params.toString()}`, {
        cache: "no-store",
        signal: controller.signal,
      });
      const data = await readJson<CatalogueResponse>(response);
      if (requestId !== catalogueRequestId.current) return;
      if (!response.ok) {
        throw new Error(data.error?.message ?? "The catalogue page could not be loaded.");
      }
      setCatalogue(data);
      setPage(nextPage);
    } catch (loadError) {
      if (controller.signal.aborted || requestId !== catalogueRequestId.current) return;
      setError(
        loadError instanceof Error
          ? loadError.message
          : "The catalogue page could not be loaded.",
      );
    } finally {
      if (requestId === catalogueRequestId.current) {
        catalogueAbortController.current = null;
        setIsLoading(false);
      }
    }
  }

  const providerOnly = mode === "providers";
  const credentialMissing = connection?.status === "credential_missing";
  const hasDirectory = connection?.status === "connected";

  return (
    <div>
      <div className="status-line" aria-live="polite">
        <span className={`status-dot${hasDirectory ? " is-connected" : ""}`} />
        {isChecking
          ? "Checking source configuration"
          : credentialMissing
            ? "Source credential not configured"
            : hasDirectory
              ? "TMDB source connected"
              : "Source not confirmed"}
      </div>

      {credentialMissing ? (
        <section className="empty-panel" id="connect-a-source">
          <p className="eyebrow">Real data only</p>
          <h2>No catalogue rows until the source is connected.</h2>
          <p>
            The app will not fill this page with sample services or invented
            scores. The first source is TMDB&apos;s free developer API for
            non-commercial use. Availability data is powered by JustWatch.
          </p>
          <ol className="setup-steps">
            <li>
              The account holder reviews the current terms and requests a TMDB
              API Read Access Token from the account&apos;s API settings.
            </li>
            <li>
              Copy <code>apps/web/.env.example</code> to{" "}
              <code>apps/web/.env.local</code> and add the token there.
            </li>
            <li>Restart the app. The token stays on the server.</li>
          </ol>
          <a
            className="text-link"
            href="https://developer.themoviedb.org/docs/getting-started"
            target="_blank"
            rel="noreferrer"
          >
            TMDB API setup and terms <span aria-hidden="true">↗</span>
          </a>
        </section>
      ) : null}

      {!credentialMissing ? (
        <>
          <section className="form-panel" aria-label="Source filters">
            <div className="form-grid">
              <div className="field">
                <label htmlFor="country">Country</label>
                <select
                  id="country"
                  value={country}
                  onChange={(event) => {
                    setCountry(event.target.value as Country);
                    setIsChecking(true);
                    setError(null);
                    clearCatalogue();
                  }}
                >
                  <option value="IN">India</option>
                  <option value="US">United States</option>
                  <option value="GB">United Kingdom</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="media">Format</label>
                <select
                  id="media"
                  value={media}
                  onChange={(event) => {
                    setMedia(event.target.value as Media);
                    setGenreId("");
                    setIsChecking(true);
                    setError(null);
                    clearCatalogue();
                  }}
                >
                  <option value="movie">Movies</option>
                  <option value="tv">TV shows</option>
                </select>
              </div>
              {!providerOnly ? (
                <>
                  <div className="field">
                    <label htmlFor="provider">Provider</label>
                    <select
                      id="provider"
                      value={providerId}
                      onChange={(event) => {
                        setProviderId(event.target.value);
                        clearCatalogue();
                      }}
                      disabled={!hasDirectory || isChecking || providers.length === 0}
                    >
                      <option value="">
                        {providers.length === 0 ? "No source list" : "Choose a provider"}
                      </option>
                      {providers.map((provider) => (
                        <option key={provider.provider_id} value={provider.provider_id}>
                          {provider.provider_name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="offer">Offer type</label>
                    <select
                      id="offer"
                      value={offer}
                      onChange={(event) => {
                        setOffer(event.target.value as Offer);
                        clearCatalogue();
                      }}
                    >
                      {Object.entries(offerNames).map(([value, label]) => (
                        <option value={value} key={value}>{label}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="genre">Source genre</label>
                    <select
                      id="genre"
                      value={genreId}
                      onChange={(event) => {
                        setGenreId(event.target.value);
                        clearCatalogue();
                      }}
                      disabled={!hasDirectory || isChecking}
                    >
                      <option value="">All source genres</option>
                      {genres.map((genre) => (
                        <option key={genre.id} value={genre.id}>{genre.name}</option>
                      ))}
                    </select>
                  </div>
                </>
              ) : null}
            </div>

            <div className="form-footer">
              <p className="form-help">
                {providerOnly
                  ? "The directory is returned by TMDB for this country and format. It is not filtered by offer type and does not claim every service is included."
                  : "This opens one actual TMDB source page. It does not calculate a catalogue average from an incomplete page."}
              </p>
              {!providerOnly ? (
                <button
                  className="button button-primary"
                  type="button"
                  onClick={() => void loadCatalogue(1)}
                  disabled={!providerId || !hasDirectory || isChecking || isLoading}
                >
                  {isLoading ? "Fetching source page…" : "Fetch catalogue page"}
                </button>
              ) : null}
            </div>
          </section>

          {error ? (
            <section className="empty-panel error-panel" role="alert">
              <h2>Source request failed</h2>
              <p>{error}</p>
              <button className="button button-secondary" onClick={() => window.location.reload()}>
                Check again
              </button>
            </section>
          ) : null}

          {providerOnly && isChecking ? (
            <section className="empty-panel" aria-live="polite">
              <h2>Loading the provider directory.</h2>
              <p>The selected country and format are being checked against the source.</p>
            </section>
          ) : null}

          {providerOnly && hasDirectory && !isChecking && !error ? (
            <section className="results-toolbar">
              <h2>{countryNames[country]} providers · {media === "movie" ? "Movies" : "TV shows"}</h2>
              <span className="results-meta">
                Source list fetched {formatTimestamp(directoryFetchedAt)}
              </span>
            </section>
          ) : null}

          {providerOnly && hasDirectory && !isChecking && !error ? (
            providers.length === 0 ? (
              <section className="empty-panel">
                <h2>No providers were returned for this selection.</h2>
                <p>An empty response is shown as received; it is not proof that a market has no streaming services.</p>
              </section>
            ) : (
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr><th>Provider returned by source</th><th>Source ID</th><th>Source display order</th></tr>
                  </thead>
                  <tbody>
                    {providers.map((provider) => (
                      <tr key={provider.provider_id}>
                        <td className="title-cell">{provider.provider_name}</td>
                        <td className="numeric">{provider.provider_id}</td>
                        <td className="numeric">{provider.display_priority ?? "Not supplied"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : null}

          {providerOnly && !hasDirectory && !isChecking && !error ? (
            <section className="empty-panel">
              <h2>Provider data is not ready.</h2>
              <p>{connection?.message ?? "The source connection must be checked before provider data can be requested."}</p>
            </section>
          ) : null}

          {!providerOnly && !hasDirectory && !isChecking && !error ? (
            <section className="empty-panel">
              <h2>Provider data is not ready.</h2>
              <p>{connection?.message ?? "The source connection must be checked before catalogue data can be requested."}</p>
            </section>
          ) : null}

          {!providerOnly && catalogue ? (
            <>
              <section className="results-toolbar">
                <div>
                  <h2>{catalogue.scope.provider_name}</h2>
                  <span className="results-meta">
                    {countryNames[catalogue.scope.country]} · {catalogue.scope.media === "movie" ? "Movies" : "TV shows"} · {offerNames[catalogue.scope.offer_type]}
                  </span>
                </div>
                <span className="results-meta">Fetched {formatTimestamp(catalogue.source_fetched_at)}</span>
              </section>
              <p className="source-note">
                <strong>Availability data powered by JustWatch.</strong> This is
                page {catalogue.pagination.page} of {catalogue.pagination.total_pages.toLocaleString()} returned by TMDB. The displayed records are a source page, not a complete catalogue snapshot or playback check.
              </p>
              <div className="table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Title from source</th>
                      <th>Release</th>
                      <th>TMDB audience score</th>
                      <th>TMDB votes</th>
                      <th>Original language</th>
                    </tr>
                  </thead>
                  <tbody>
                    {catalogue.titles.map((title) => (
                      <tr key={`${title.media}-${title.source_title_id}`}>
                        <td className="title-cell">
                          {title.title || "Title name not supplied"}
                          {title.original_title && title.original_title !== title.title ? (
                            <span className="title-subline">Original: {title.original_title}</span>
                          ) : null}
                        </td>
                        <td className="numeric">{title.release_date?.slice(0, 4) ?? "Not supplied"}</td>
                        <td className="numeric">
                          {title.tmdb_vote_average === null || title.tmdb_vote_count === 0
                            ? "No TMDB score"
                            : `${title.tmdb_vote_average.toFixed(1)} / 10`}
                        </td>
                        <td className="numeric">
                          {title.tmdb_vote_count === null
                            ? "Not supplied"
                            : title.tmdb_vote_count.toLocaleString()}
                        </td>
                        <td className="numeric">{title.original_language ?? "Not supplied"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {catalogue.titles.length === 0 ? (
                <section className="empty-panel">
                  <h2>No titles were returned for this exact source filter.</h2>
                  <p>This means the selected source query returned no rows. It does not establish that the provider has no catalogue.</p>
                </section>
              ) : null}
              <div className="form-footer page-pagination">
                <p className="form-help">
                  Source-reported matching titles: {catalogue.pagination.source_reported_total_results.toLocaleString()}. This count is not independently verified.
                  {catalogue.pagination.exceeds_upstream_page_limit
                    ? " TMDB reports more pages than the endpoint allows; the full result cannot be retrieved here."
                    : ""}
                </p>
                <div className="pagination-actions">
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={() => void loadCatalogue(page - 1)}
                    disabled={page <= 1 || isLoading}
                  >Previous page</button>
                  <span className="results-meta">
                    {page} / {Math.max(1, Math.min(catalogue.pagination.total_pages, 500))}
                  </span>
                  <button
                    className="button button-secondary"
                    type="button"
                    onClick={() => void loadCatalogue(page + 1)}
                    disabled={page >= Math.max(1, Math.min(catalogue.pagination.total_pages, 500)) || isLoading}
                  >Next page</button>
                </div>
              </div>
            </>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
