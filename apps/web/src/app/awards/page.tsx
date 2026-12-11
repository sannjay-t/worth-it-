import type { Metadata } from "next";

export const metadata: Metadata = { title: "Awards" };

export default function AwardsPage() {
  return (
    <>
      <header className="page-heading">
        <p className="eyebrow">Awards</p>
        <h1>Monthly awards need a frozen record.</h1>
        <p>
          Awards will be based on an eligible, versioned ranking snapshot for a
          defined period. There are no verified snapshots yet, so no winners or
          nominees are shown.
        </p>
      </header>
      <section className="notice">
        <h2>How this will work</h2>
        <p>
          Once complete data collection, source permissions, and ranking
          eligibility are established, each month’s results can be reproduced
          from that month’s frozen inputs and methodology version. Missing or
          incomplete source data will be disclosed instead of filled in.
        </p>
      </section>
    </>
  );
}
