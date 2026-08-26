export function MissionPreview() {
  return (
    <section className="mission-section" id="missions">
      <div className="container mission-layout">
        <div>
          <p className="eyebrow">CONTRIBUTION MISSIONS</p>
          <h2 className="section-heading">From unfamiliar codebase to a meaningful next move.</h2>
          <p className="section-copy">
            Repo OS turns repository context into practical missions. Each recommendation explains what to work on, why it matters, and the repository evidence behind it.
          </p>
        </div>
        <article className="mission-card">
          <div className="mission-card__top">
            <span className="mission-label">RECOMMENDED MISSION</span>
            <span className="match-score">89% match</span>
          </div>
          <h3>Improve API authentication documentation</h3>
          <p>Clarify the setup path around existing authentication endpoints and contributor-facing documentation.</p>
          <div className="mission-meta">
            <span>Documentation</span><span>1–3 hours</span><span>Beginner-friendly</span>
          </div>
          <div className="mission-evidence">
            <span className="evidence-dot" />
            Grounded in repository issues and project context
          </div>
        </article>
      </div>
    </section>
  );
}
