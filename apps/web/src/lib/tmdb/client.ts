export const TMDB_BASE_URL = "https://api.themoviedb.org/3";

export const COUNTRIES = {
  IN: "India",
  US: "United States",
  GB: "United Kingdom",
} as const;

export type CountryCode = keyof typeof COUNTRIES;
export type MediaKind = "movie" | "tv";
export type OfferKind = "flatrate" | "ads" | "free" | "rent" | "buy";

export const OFFER_KINDS: readonly OfferKind[] = [
  "flatrate",
  "ads",
  "free",
  "rent",
  "buy",
];

export class TmdbRequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
    readonly retryAfterSeconds?: number,
  ) {
    super(message);
    this.name = "TmdbRequestError";
  }
}

export interface TmdbProvider {
  provider_id: number;
  provider_name: string;
  display_priority?: number;
  logo_path?: string | null;
}

export interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbDiscoverItem {
  id: number;
  title?: string;
  name?: string;
  original_title?: string;
  original_name?: string;
  release_date?: string;
  first_air_date?: string;
  overview?: string;
  genre_ids?: number[];
  original_language?: string;
  vote_average?: number;
  vote_count?: number;
}

export interface TmdbPage<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPositiveSafeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

export function isTmdbProvider(value: unknown): value is TmdbProvider {
  return (
    isRecord(value) &&
    isPositiveSafeInteger(value.provider_id) &&
    typeof value.provider_name === "string" &&
    (value.display_priority === undefined ||
      (typeof value.display_priority === "number" && Number.isFinite(value.display_priority)))
  );
}

export function isTmdbGenre(value: unknown): value is TmdbGenre {
  return isRecord(value) && isPositiveSafeInteger(value.id) && typeof value.name === "string";
}

export function isTmdbDiscoverItem(value: unknown): value is TmdbDiscoverItem {
  return (
    isRecord(value) &&
    isPositiveSafeInteger(value.id) &&
    (value.title === undefined || typeof value.title === "string") &&
    (value.name === undefined || typeof value.name === "string") &&
    (value.original_title === undefined || typeof value.original_title === "string") &&
    (value.original_name === undefined || typeof value.original_name === "string") &&
    (value.release_date === undefined || typeof value.release_date === "string") &&
    (value.first_air_date === undefined || typeof value.first_air_date === "string") &&
    (value.overview === undefined || typeof value.overview === "string") &&
    (value.original_language === undefined || typeof value.original_language === "string") &&
    (value.genre_ids === undefined ||
      (Array.isArray(value.genre_ids) && value.genre_ids.every(isPositiveSafeInteger))) &&
    (value.vote_average === undefined ||
      (typeof value.vote_average === "number" &&
        Number.isFinite(value.vote_average) &&
        value.vote_average >= 0 &&
        value.vote_average <= 10)) &&
    (value.vote_count === undefined ||
      (typeof value.vote_count === "number" &&
        Number.isSafeInteger(value.vote_count) &&
        value.vote_count >= 0))
  );
}

export function requireTmdbRows<T>(
  payload: unknown,
  field: "results" | "genres",
  isRow: (value: unknown) => value is T,
): T[] {
  if (!isRecord(payload) || !Array.isArray(payload[field])) {
    throw new TmdbRequestError(
      "TMDB returned a response without the expected records.",
      502,
      "invalid_upstream_response",
    );
  }

  const rows = payload[field];
  if (!rows.every(isRow)) {
    throw new TmdbRequestError(
      "TMDB returned records that did not match the expected fields.",
      502,
      "invalid_upstream_response",
    );
  }
  return rows;
}

export function requireTmdbPage<T>(
  payload: unknown,
  isRow: (value: unknown) => value is T,
): TmdbPage<T> {
  if (
    !isRecord(payload) ||
    !Number.isSafeInteger(payload.page) ||
    (payload.page as number) < 1 ||
    !Number.isSafeInteger(payload.total_pages) ||
    (payload.total_pages as number) < 0 ||
    !Number.isSafeInteger(payload.total_results) ||
    (payload.total_results as number) < 0 ||
    !Array.isArray(payload.results) ||
    !payload.results.every(isRow)
  ) {
    throw new TmdbRequestError(
      "TMDB returned a page that did not match the expected fields.",
      502,
      "invalid_upstream_response",
    );
  }
  return payload as unknown as TmdbPage<T>;
}

export function isCountryCode(value: string): value is CountryCode {
  return Object.hasOwn(COUNTRIES, value);
}

export function isMediaKind(value: string): value is MediaKind {
  return value === "movie" || value === "tv";
}

export function isOfferKind(value: string): value is OfferKind {
  return OFFER_KINDS.includes(value as OfferKind);
}

export function hasTmdbCredential(): boolean {
  return Boolean(process.env.TMDB_API_READ_ACCESS_TOKEN?.trim());
}

export function isSourceProxyEnabled(): boolean {
  return process.env.NODE_ENV !== "production" || process.env.ENABLE_PUBLIC_SOURCE_PROXY === "true";
}

export function sourceProxyDisabledResponse(): Response {
  return Response.json(
    {
      status: "unavailable",
      error: {
        code: "public_source_proxy_disabled",
        message:
          "Source requests are disabled in production until a shared rate limit and abuse controls are configured.",
      },
    },
    { status: 503, headers: { "Cache-Control": "no-store" } },
  );
}

function readRetryAfter(value: string | null): number | undefined {
  if (!value) return undefined;
  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(0, seconds);
  const date = Date.parse(value);
  if (!Number.isNaN(date)) return Math.max(0, Math.ceil((date - Date.now()) / 1000));
  return undefined;
}

export async function tmdbGet<T>(
  path: string,
  searchParams: Record<string, string | number | boolean | undefined> = {},
): Promise<{ data: T; fetchedAt: string }> {
  const token = process.env.TMDB_API_READ_ACCESS_TOKEN?.trim();
  if (!token) {
    throw new TmdbRequestError(
      "The TMDB API Read Access Token is not configured.",
      503,
      "credential_missing",
    );
  }

  const url = new URL(`${TMDB_BASE_URL}/${path.replace(/^\/+/, "")}`);
  for (const [key, value] of Object.entries(searchParams)) {
    if (value !== undefined) url.searchParams.set(key, String(value));
  }

  let response: Response;
  try {
    response = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
  } catch (error) {
    if (error instanceof Error && error.name === "TimeoutError") {
      throw new TmdbRequestError(
        "TMDB did not respond before the request timed out.",
        504,
        "upstream_timeout",
      );
    }
    throw new TmdbRequestError(
      "TMDB could not be reached. Check the connection and try again.",
      502,
      "upstream_unreachable",
    );
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new TmdbRequestError(
        "TMDB rejected the configured credential. Check the token and account access.",
        502,
        "credential_rejected",
      );
    }
    if (response.status === 429) {
      throw new TmdbRequestError(
        "TMDB rate-limited this request. Wait before retrying.",
        503,
        "rate_limited",
        readRetryAfter(response.headers.get("retry-after")),
      );
    }
    throw new TmdbRequestError(
      "TMDB returned an upstream error. No catalogue changes were applied.",
      502,
      "upstream_error",
    );
  }

  let data: T;
  try {
    const payload: unknown = await response.json();
    if (!isRecord(payload)) {
      throw new Error("Expected an object response.");
    }
    data = payload as T;
  } catch {
    throw new TmdbRequestError(
      "TMDB returned a response that could not be read.",
      502,
      "invalid_upstream_response",
    );
  }

  return { data, fetchedAt: new Date().toISOString() };
}

export function sourceErrorResponse(error: unknown): Response {
  if (error instanceof TmdbRequestError) {
    return Response.json(
      {
        status: "source_error",
        error: {
          code: error.code,
          message: error.message,
          ...(error.retryAfterSeconds === undefined
            ? {}
            : { retry_after_seconds: error.retryAfterSeconds }),
        },
      },
      { status: error.status, headers: { "Cache-Control": "no-store" } },
    );
  }
  return Response.json(
    {
      status: "source_error",
      error: {
        code: "unexpected_error",
        message: "The source request could not be completed.",
      },
    },
    { status: 500, headers: { "Cache-Control": "no-store" } },
  );
}
