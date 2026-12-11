import type { Metadata } from "next";
import SourceCatalogueBrowser from "@/components/SourceCatalogueBrowser";

export const metadata: Metadata = { title: "Platforms" };

export default function PlatformsPage() {
  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">Platforms</p>
        <h1>Services returned by the source.</h1>
        <p>
          Browse TMDB’s country and format provider directory. It is a source
          list, not a claim that every service or every offer in that market is
          represented.
        </p>
      </header>
      <p className="source-note">
        <strong>Availability data powered by JustWatch.</strong> These records
        indicate listings in the source. They do not independently confirm that
        a title will play for a particular account.
      </p>
      <SourceCatalogueBrowser mode="providers" />
    </>
  );
}
