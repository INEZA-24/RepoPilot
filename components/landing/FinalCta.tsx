import Link from "next/link";

export function FinalCta() {
  return (
    <section className="final-cta">
      <div className="container final-cta__inner">
        <p className="eyebrow">READY TO EXPLORE?</p>
        <h2 className="display-heading">Your next contribution might already be waiting.</h2>
        <p className="section-copy">Start with a public repository. Repo OS will help you understand the landscape before you decide where to contribute.</p>
        <Link className="btn btn-primary" href="/analyze">Explore a repository <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
