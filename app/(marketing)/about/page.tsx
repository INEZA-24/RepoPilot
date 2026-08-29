import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="site-main container" style={{ padding: "72px 0 100px" }} id="about-page-main">
      <div style={{ maxWidth: 760 }}>
        <span className="eyebrow" id="about-eyebrow">
          OPEN SOURCE CONTRIBUTOR ONBOARDING
        </span>
        <h1 className="headline-hero" id="about-heading" style={{ fontSize: "clamp(32px, 4vw, 48px)" }}>
          Repo OS is GPS for open source.
        </h1>
        <p className="lead-text" id="about-lead">
          Developers lose hours discovering where to start in an unfamiliar codebase. Repo OS turns any public GitHub URL into a focused architectural dashboard with verified contribution entry points, allowing first-time contributors to move from confusion to action faster.
        </p>
      </div>

      <div className="capability-grid" style={{ marginTop: 40 }} id="about-pillars-grid">
        <article className="capability-cell" id="about-cell-mission">
          <span className="capability-meta">01 · Mission</span>
          <h2 className="capability-title">Lower the barrier to entry</h2>
          <p className="capability-body">
            Open-source maintainers struggle with onboarding burnout, while willing developers struggle with navigation friction. Repo OS bridges that gap by distilling repository context into clear, actionable entry vectors.
          </p>
        </article>

        <article className="capability-cell" id="about-cell-truth">
          <span className="capability-meta">02 · Architecture</span>
          <h2 className="capability-title">Ground-truth verification</h2>
          <p className="capability-body">
            Unlike superficial AI wrappers, Repo OS cross-references recommendations against real repository tree paths, active issue identifiers, and language telemetry to prevent hallucinated tasks.
          </p>
        </article>

        <article className="capability-cell" id="about-cell-boundaries">
          <span className="capability-meta">03 · Scope Discipline</span>
          <h2 className="capability-title">What stays guarded</h2>
          <p className="capability-body">
            No cloning of private repositories, no unauthorized code execution, no artificial gamification or fake health scores, and no unsolicited pull-request spam.
          </p>
        </article>

        <article className="capability-cell" id="about-cell-author">
          <span className="capability-meta">04 · Creator</span>
          <h2 className="capability-title">Built by Tech Wizard</h2>
          <p className="capability-body">
            Crafted by INEZA Fidele with precision, minimalism, and a focus on human developer ergonomics. Distributed under the permissive MIT open-source license.
          </p>
        </article>
      </div>

      <div style={{ marginTop: 48, display: "flex", gap: 16, flexWrap: "wrap", alignItems: "center" }}>
        <Link className="btn btn-primary" href="/#analyze-repository" id="about-explore-btn">
          Explore a repository →
        </Link>
        <Link className="btn btn-secondary" href="/" id="about-back-home-btn">
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
