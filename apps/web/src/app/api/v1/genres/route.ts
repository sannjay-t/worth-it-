import {
  isMediaKind,
  isSourceProxyEnabled,
  sourceErrorResponse,
  sourceProxyDisabledResponse,
} from "@/lib/tmdb/client";
import { tmdbAdapter } from "@/lib/tmdb/adapter";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!isSourceProxyEnabled()) return sourceProxyDisabledResponse();

  const media = new URL(request.url).searchParams.get("media") ?? "movie";
  if (!isMediaKind(media)) {
    return Response.json(
      { status: "invalid_request", error: { code: "invalid_media", message: "Media must be movie or tv." } },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const result = await tmdbAdapter.listGenres(media);
    return Response.json(
      {
        status: "ok",
        source: "TMDB",
        media,
        source_fetched_at: result.sourceFetchedAt,
        genres: result.data.map((genre) => ({ id: Number(genre.sourceGenreId), name: genre.name })),
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return sourceErrorResponse(error);
  }
}
