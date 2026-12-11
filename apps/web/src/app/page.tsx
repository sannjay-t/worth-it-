import Link from "next/link";

const principles = [
  {
    number: "01",
    title: "A country is part of the question",
    body: "A service's catalogue changes by market. Availability is never copied from one country to another.",
  },
  {
    number: "02",
    title: "A rating keeps its source",
    body: "Audience scores, critic measures, and popularity stay separate until the evidence supports a fair comparison.",
  },
  {
    number: "03",
    title: "Coverage is visible",
    body: "Every result should show how many titles were observed, how many had a rating, and when the source was queried.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <p className="eyebrow">An independent streaming catalogue index</p>
          <h1>
            Find out what a service does <em>well.</em>
          </h1>
          <p className="hero-description">
            Compare streaming catalogues by country, genre, and format, with
            the source data and coverage visible beside every result.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/explore">
              Open the live data browser <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/methodology">
              Read how it works
            </Link>
          </div>
        </div>
        <aside className="hero-note" aria-label="Current data status">
          <span className="note-index">DATA STATUS</span>
          <h2>Source connection required</h2>
          <p>
            No API credential is configured in this workspace, so no platform
            lists, catalogue counts, or ratings are shown yet.
          </p>
          <Link href="/methodology#connect-a-source">
            Set up the free source <span aria-hidden="true">→</span>
          </Link>
        </aside>
      </section>

      <section className="section-block principle-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">The comparison standard</p>
            <h2>Useful rankings start with honest data.</h2>
          </div>
          <p className="section-intro">
            A score is only useful when readers can see what it includes and
            what the source does not know.
          </p>
        </div>
        <div className="principle-list">
          {principles.map((principle) => (
            <article className="principle-row" key={principle.number}>
              <span className="principle-number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block next-step-panel">
        <div>
          <p className="eyebrow">First source</p>
          <h2>Real catalogues, not sample rows.</h2>
          <p>
            The first prototype uses TMDB&apos;s free developer API for non-commercial
            research. Its country-specific streaming offers are powered by
            JustWatch. The source has no SLA, and its feed does not verify that a
            title will play for a particular account.
          </p>
        </div>
        <Link className="button button-secondary" href="/platforms">
          Browse source coverage
        </Link>
      </section>
    </>
  );
}
