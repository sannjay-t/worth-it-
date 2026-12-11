import type { Metadata } from "next";
import SourceAttribution from "@/components/SourceAttribution";

export const metadata: Metadata = { title: "Methodology and sources" };

export default function MethodologyPage() {
  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">Methodology and data sources</p>
        <h1>Show the evidence and its limits.</h1>
        <p>
          The first implementation is a free-source, non-commercial prototype.
          The app does not yet publish a Worth It score or claim complete,
          real-time streaming availability.
        </p>
      </header>

      <section className="methodology-section" id="connect-a-source">
        <h2>Connect the first feed</h2>
        <ol>
          <li>
            Review the current <a href="https://developer.themoviedb.org/docs/faq" target="_blank" rel="noreferrer">TMDB API terms and FAQ</a> and its commercial-use conditions. The account holder must accept the terms directly.
          </li>
          <li>
            Request an API Read Access Token through the account’s API settings.
          </li>
          <li>
            Copy <code>apps/web/.env.example</code> to <code>apps/web/.env.local</code>, add the token, and restart the app. The token is server-only and must not be sent in chat or committed.
          </li>
        </ol>
        <p>
          Without a credential, the app makes no TMDB request and shows no
          provider or catalogue values. Do not use this free path for a public
          revenue-generating product without securing the required commercial
          rights.
        </p>
      </section>

      <section className="methodology-section">
        <h2>What a source response means</h2>
        <ul>
          <li>Provider availability is country-, format-, provider-, and offer-specific.</li>
          <li>Subscription, ad-supported, free, rent, and buy are distinct access types.</li>
          <li>TMDB’s <code>vote_average</code> is shown only as a TMDB audience rating on its own 0–10 scale; <code>vote_count</code> stays attached to each title.</li>
          <li>A fetched-at time is when this app received the response. TMDB does not provide a guaranteed update cadence or service-level agreement.</li>
          <li>A source listing is not an independent playback check. An empty or partial result does not prove a service has no titles.</li>
          <li>Rotten Tomatoes and IMDb data are not integrated. Their metrics and rights do not permit treating them as interchangeable free fields.</li>
        </ul>
      </section>

      <section className="methodology-section">
        <h2>Why there are no platform scores yet</h2>
        <p>
          A defensible catalogue mean needs a complete, deduplicated snapshot
          for one exact country, provider, offer, format, and genre scope. The
          current browser fetches one source page on demand and labels its
          pagination limits. Averaging that page would create a biased and
          incomplete platform score. The ranking calculation stays unpublished
          until collection completeness, source rights, and an eligibility
          policy are established.
        </p>
        <p>
          If an eligible source-native mean is later published, each unique
          rated title will have equal weight. Missing ratings will be excluded
          from the mean and reported as coverage, not treated as zero. TMDB
          vote counts will not be added across titles and called unique people
          or independent reviews.
        </p>
      </section>

      <section className="methodology-section">
        <h2>Source permissions and attribution</h2>
        <p>
          TMDB permits free API use for non-commercial projects subject to its
          current terms, attribution, and other conditions. Availability data
          is powered by JustWatch and requires its attribution near those data.
          This implementation does not cache source responses in a database.
          Rights for long-term storage, derived rankings, and commercial use
          must be confirmed before those features are enabled.
        </p>
        <p>
          Read the <a href="https://developer.themoviedb.org/docs/faq" target="_blank" rel="noreferrer">TMDB API FAQ</a>, <a href="https://developer.themoviedb.org/reference/discover-movie" target="_blank" rel="noreferrer">movie discovery documentation</a>, and <a href="https://developer.themoviedb.org/reference/movie-watch-providers" target="_blank" rel="noreferrer">watch-provider documentation</a> for current source details.
        </p>
      </section>

      <section className="methodology-section" id="credits">
        <h2>Credits</h2>
        <p>
          TMDB and JustWatch are credited here as required for the prototype
          source data. Their services do not endorse Worth It?.
        </p>
        <SourceAttribution />
      </section>
    </>
  );
}
