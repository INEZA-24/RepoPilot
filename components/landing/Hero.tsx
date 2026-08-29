import Link from "next/link";

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">Open source, made navigable</p>
          <h1 className="display-heading">Every contribution starts with finding where you belong.</h1>
          <p className="hero-copy">
            Repo OS helps new and growing developers understand unfamiliar repositories, see what is actually happening inside them, and find a realistic place to begin.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/analyze">Explore a repository <span aria-hidden="true">→</span></Link>
            <a className="btn btn-secondary" href="https://github.com/INEZA-24/RepoPilot" target="_blank" rel="noreferrer">View the project <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-trust" aria-label="Product highlights">
            <span>Public repositories</span><span>Repository evidence</span><span>Built for contributors</span>
          </div>
        </div>
        <div className="hero-photo" role="img" aria-label="Developer learning and working on a laptop">
          <div className="hero-photo__caption">A clearer starting point for your open-source journey.</div>
        </div>
      </div>
    </section>
  );
}
