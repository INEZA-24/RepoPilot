export function FinalCTA() {
  return (
    <section className="section-editorial" id="final-cta" style={{ borderBottom: "none" }}>
      <div className="container">
        <div className="cta-box" id="final-cta-box">
          <div id="final-cta-text">
            <span className="eyebrow" id="final-cta-eyebrow">
              READY TO CONTRIBUTE
            </span>
            <h2 className="headline-section" style={{ fontSize: "clamp(26px, 3.5vw, 42px)", marginBottom: 14 }}>
              Find your way into the codebase.
            </h2>
            <p style={{ color: "var(--text-secondary)", fontSize: 16, lineHeight: 1.6, margin: 0 }}>
              No cloning required. Enter any public GitHub repository URL to generate a comprehensive orientation dashboard and actionable entry points.
            </p>
          </div>

          <div id="final-cta-form-container">
            <form action="/analyze" method="GET" className="cta-form" id="final-analyze-form">
              <div className="input-group">
                <input
                  type="text"
                  name="repo"
                  className="input-editorial"
                  placeholder="https://github.com/owner/repository"
                  aria-label="GitHub repository URL"
                  required
                  id="final-repo-input"
                />
                <button type="submit" className="btn btn-primary" id="final-submit-btn">
                  Explore a repository →
                </button>
              </div>
              <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 10 }}>
                Supports all public GitHub repositories. Free and open source.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
