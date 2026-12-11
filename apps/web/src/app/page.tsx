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
          <p className="eyebrow">Independent streaming catalogue research</p>
          <h1>
            Find out what a service does <em>well.</em>
          </h1>
          <p className="hero-description">
            See how streaming catalogues compare by country, genre, and format.
            Every result will show its source, coverage, and freshness.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/explore">
              Explore source data <span aria-hidden="true">↗</span>
            </Link>
            <Link className="text-link" href="/methodology">
              Read how it works
            </Link>
          </div>
        </div>
        <aside className="hero-note" aria-label="Current data status">
          <span className="note-index">RANKING STATUS</span>
          <h2>No platform scores yet</h2>
          <p>
            Rankings are withheld until their source coverage and complete
            catalogue scope can be established. Explore shows the current
            source connection and the records it returns.
          </p>
          <Link href="/explore">
            Check source status <span aria-hidden="true">→</span>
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
            The first prototype uses TMDB&apos;s free developer API for the stated
            non-commercial project, after the account holder accepts its terms.
            Its country-specific streaming offers are powered by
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
