export default function SourceAttribution() {
  return (
    <div className="source-attribution">
      <div className="tmdb-credit">
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noreferrer"
          aria-label="The Movie Database"
        >
          {/* TMDB requires an approved logo in the app's About/Credits area. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://www.themoviedb.org/assets/2/v4/logos/v2/blue_square_2-d537fb228cf3ded904ef09b136fe3fec72548ebc1fea3fbbd1ad9e36364db38b.svg"
            alt="The Movie Database logo"
            width="42"
            height="42"
          />
        </a>
        <p>
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>
      </div>
      <p className="justwatch-credit">
        Streaming availability data powered by{" "}
        <a href="https://www.justwatch.com/" target="_blank" rel="noreferrer">
          JustWatch
        </a>
        .
      </p>
    </div>
  );
}
