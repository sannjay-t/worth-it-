import {
  isCountryCode,
  isMediaKind,
  isSourceProxyEnabled,
  sourceErrorResponse,
  sourceProxyDisabledResponse,
} from "@/lib/tmdb/client";
import { tmdbAdapter } from "@/lib/tmdb/adapter";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!isSourceProxyEnabled()) return sourceProxyDisabledResponse();

  const query = new URL(request.url).searchParams;
  const country = query.get("country") ?? "IN";
  const media = query.get("media") ?? "movie";

  if (!isCountryCode(country)) {
    return Response.json(
      { status: "invalid_request", error: { code: "invalid_country", message: "Choose India, the United States, or the United Kingdom." } },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }
  if (!isMediaKind(media)) {
    return Response.json(
      { status: "invalid_request", error: { code: "invalid_media", message: "Media must be movie or tv." } },
      { status: 400, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    const result = await tmdbAdapter.listProviders({ country, media });
    return Response.json(
      {
        status: "ok",
        source: "TMDB",
        availability_source: "JustWatch",
        country,
        media,
        source_fetched_at: result.sourceFetchedAt,
        coverage_note:
          "These are the providers returned by TMDB for this country and media type. The list does not establish that every service is covered and is not filtered by offer type.",
        providers: result.data.map((provider) => ({
          provider_id: Number(provider.sourceProviderId),
          provider_name: provider.name,
          display_priority: provider.displayPriority,
        })),
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    return sourceErrorResponse(error);
  }
}
