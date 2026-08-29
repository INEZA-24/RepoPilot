import Link from "next/link";

export function FinalCta() {
  return (
    <section className="final-cta">
      <div className="container final-cta__inner">
        <p className="eyebrow">Start somewhere real</p>
        <h2 className="display-heading">Bring a repository. Find your way in.</h2>
        <p className="section-copy">Paste a public GitHub repository and start from what the project actually contains.</p>
        <Link className="btn btn-primary" href="/analyze">Explore a repository <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
