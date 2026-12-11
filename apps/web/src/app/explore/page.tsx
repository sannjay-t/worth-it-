import type { Metadata } from "next";
import SourceCatalogueBrowser from "@/components/SourceCatalogueBrowser";

export const metadata: Metadata = { title: "Explore" };

export default function ExplorePage() {
  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">Explore the source feed</p>
        <h1>Look inside a country’s catalogue.</h1>
        <p>
          Choose a country, service, offer, format, and source genre, then fetch
          a current page directly from TMDB. Results are returned on demand;
          the timestamp records when this app fetched the response, not when the
          source last changed it.
        </p>
      </header>
      <SourceCatalogueBrowser />
    </>
  );
}
