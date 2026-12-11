import {
  hasTmdbCredential,
  isSourceProxyEnabled,
  isTmdbGenre,
  requireTmdbRows,
  sourceProxyDisabledResponse,
  sourceErrorResponse,
  tmdbGet,
} from "@/lib/tmdb/client";

export const runtime = "nodejs";

export async function GET() {
  if (!isSourceProxyEnabled()) return sourceProxyDisabledResponse();

  if (!hasTmdbCredential()) {
    return Response.json(
      {
        status: "credential_missing",
        source: "TMDB",
        availability_source: "JustWatch",
        commercial_use: false,
        message:
          "Add a TMDB API Read Access Token to apps/web/.env.local after the account holder has reviewed and accepted the current terms.",
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const { data, fetchedAt } = await tmdbGet<unknown>(
      "genre/movie/list",
      { language: "en-US" },
    );
    requireTmdbRows(data, "genres", isTmdbGenre);
    return Response.json(
      {
        status: "connected",
        source: "TMDB",
        availability_source: "JustWatch",
        commercial_use: false,
        source_fetched_at: fetchedAt,
        message:
          "TMDB responded. This confirms API connectivity only; it does not establish catalogue completeness or playback availability.",
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return sourceErrorResponse(error);
  }
}
