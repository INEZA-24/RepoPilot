export function HowRepoOSHelps() {
  return (
    <section className="section-paper" id="product-story">
      <div className="container">
        <div style={{ maxWidth: 720 }}>
          <span className="eyebrow eyebrow-accent" id="helps-eyebrow">
            02 · THE SOLUTION
          </span>
          <h2 className="headline-section" id="helps-heading">
            A structured path from unfamiliar repository to verified contribution.
          </h2>
          <p className="lead-text" id="helps-lead">
            Repo OS removes the guesswork by distilling public GitHub repositories into three distinct phases of orientation.
          </p>
        </div>

        <div className="steps-structured" id="helps-steps-grid">
          {/* Step 1: Understand */}
          <div className="step-card" id="step-understand">
            <div>
              <div className="step-number">01 / UNDERSTAND</div>
              <h3 className="step-title">Understand the Stack</h3>
              <p className="step-desc">
                Instantly inspect repository metadata, active license status, primary languages, tech stack distribution, and README excerpts without cloning gigabytes of source code.
              </p>
            </div>
            <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid var(--border)", fontSize: 12, color: "var(--accent-blue-light)", fontWeight: 700, letterSpacing: "0.05em" }}>
              METADATA · LANGUAGES · README
            </div>
          </div>

          {/* Step 2: Discover */}
          <div className="step-card" id="step-discover">
            <div>
              <div className="step-number">02 / DISCOVER</div>
              <h3 className="step-title">Discover Open Issues</h3>
              <p className="step-desc">
                Filter real GitHub issues to isolate candidate tasks, inspect labels, gauge comment activity, and identify realistic opportunities suitable for new contributors.
              </p>
            </div>
            <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid var(--border)", fontSize: 12, color: "var(--accent-blue-light)", fontWeight: 700, letterSpacing: "0.05em" }}>
              ISSUE TRIAGE · LABELS · COMMUNITY
            </div>
          </div>

          {/* Step 3: Contribute */}
          <div className="step-card" id="step-contribute">
            <div>
              <div className="step-number">03 / CONTRIBUTE</div>
              <h3 className="step-title">Contribute with Context</h3>
              <p className="step-desc">
                Generate personalized contribution missions matched to your language skills, experience level, and available time—grounded in verified file paths and real issue evidence.
              </p>
            </div>
            <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid var(--border)", fontSize: 12, color: "var(--accent-blue-light)", fontWeight: 700, letterSpacing: "0.05em" }}>
              VERIFIED MISSIONS · FIRST STEPS
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
