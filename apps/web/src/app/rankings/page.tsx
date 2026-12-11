import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Rankings" };

export default function RankingsPage() {
  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">Rankings</p>
        <h1>Evidence before a leaderboard.</h1>
        <p>
          Stream Index rankings will compare full country-specific catalogues.
          A single page of source results cannot support a trustworthy platform
          average, so no ranks or scores are published yet.
        </p>
      </header>

      <section className="notice">
        <h2>What must be in place before a rank appears</h2>
        <ul>
          <li>A real, permitted feed for each country, provider, offer, and format.</li>
          <li>A completed and deduplicated catalogue snapshot, with pagination limits disclosed.</li>
          <li>Source-native rating values, rated-title coverage, and source retrieval time.</li>
          <li>Rights to calculate and publish a derived ranking from those records.</li>
        </ul>
        <p>
          TMDB is the first no-cost source being prepared for a private,
          non-commercial prototype. Its terms require an account credential
          and attribution. The API has no service-level guarantee.
        </p>
        <Link className="button button-secondary" href="/explore">
          Explore current source data
        </Link>
      </section>
    </>
  );
}
