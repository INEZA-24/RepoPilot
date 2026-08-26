import Link from "next/link";

export function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="eyebrow">OPEN SOURCE, MADE NAVIGABLE</p>
          <h1 className="display-heading">Find your place in open source.</h1>
          <p className="hero-copy">
            Repo OS helps developers understand unfamiliar repositories, discover meaningful contribution opportunities, and move from “Where do I start?” to a clear next move.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/analyze">Explore a repository <span aria-hidden="true">→</span></Link>
            <a className="btn btn-secondary" href="https://github.com/INEZA-24/RepoPilot" target="_blank" rel="noreferrer">View on GitHub <span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-trust" aria-label="Product highlights">
            <span>Public repositories</span><span>Evidence-backed</span><span>Built for contributors</span>
          </div>
        </div>
        <div className="repo-map" aria-label="Example Repo OS repository map">
          <div className="repo-map__header"><span className="repo-map__signal" /> REPOSITORY MAP</div>
          <div className="repo-map__body">
            <div className="repo-name"><span className="repo-icon">⌘</span><div><small>EXPLORING</small><strong>vercel / next.js</strong></div></div>
            <div className="map-path">
              <div className="map-node active"><span>01</span><div><strong>Understand</strong><small>Stack, README, project context</small></div></div>
              <div className="map-node"><span>02</span><div><strong>Discover</strong><small>Issues and contribution signals</small></div></div>
              <div className="map-node"><span>03</span><div><strong>Match</strong><small>A mission that fits your direction</small></div></div>
            </div>
            <div className="next-move"><small>YOUR NEXT MOVE</small><strong>Contribution mission ready</strong><span>89% match</span></div>
          </div>
        </div>
      </div>
    </section>
  );
}
