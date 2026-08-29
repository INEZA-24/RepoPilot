export function RealCapabilities() {
  return (
    <section className="section-editorial" id="capabilities">
      <div className="container">
        <div style={{ maxWidth: 720 }}>
          <span className="eyebrow" id="capabilities-eyebrow">
            03 · REAL CAPABILITIES
          </span>
          <h2 className="headline-section" id="capabilities-heading">
            Ground-truth analysis directly from GitHub.
          </h2>
          <p className="lead-text" id="capabilities-lead">
            Repo OS does not invent synthetic metrics, arbitrary health scores, or automated pull-request bots. Every insight is tied to public repository data and verifiable evidence.
          </p>
        </div>

        {/* Real Capabilities 2x2 Grid */}
        <div className="capability-grid" id="capabilities-grid">
          {/* Module 1: Metadata & Tech Stack */}
          <div className="capability-cell" id="capability-tech-stack">
            <span className="capability-meta">Phase 1 Analysis</span>
            <h3 className="capability-title">Repository Metadata & Stack Breakdown</h3>
            <p className="capability-body">
              Fetches repository stargazers, fork count, default branch, license declaration, and exact language percentages using the GitHub REST API.
            </p>
            <div className="capability-data-preview">
              <span>{`{ owner: "vercel", repo: "next.js", default_branch: "canary", license: "MIT" }`}</span>
            </div>
          </div>

          {/* Module 2: Documentation & README */}
          <div className="capability-cell" id="capability-readme">
            <span className="capability-meta">Phase 1 Analysis</span>
            <h3 className="capability-title">README Context & Excerpt Extraction</h3>
            <p className="capability-body">
              Extracts and formats project summaries from the root README, allowing developers to inspect project mission statements and setup guidelines immediately.
            </p>
            <div className="capability-data-preview">
              <span>{`[README] "The React Framework for the Web. Next.js enables full-stack React apps..."`}</span>
            </div>
          </div>

          {/* Module 3: Real Issue Triage */}
          <div className="capability-cell" id="capability-issues">
            <span className="capability-meta">Phase 1 Analysis</span>
            <h3 className="capability-title">Live Issue Sampling & Label Inspection</h3>
            <p className="capability-body">
              Pulls active open issues with direct links to GitHub discussions, comment counts, and topic tags such as bug, documentation, and good-first-issue.
            </p>
            <div className="capability-data-preview">
              <span>{`[Issue #74102] "docs: clarify metadata API options" · 4 comments · labels: [documentation]`}</span>
            </div>
          </div>

          {/* Module 4: Verified Contribution Missions */}
          <div className="capability-cell" id="capability-missions">
            <span className="capability-meta">Phase 2 AI & Heuristic Layer</span>
            <h3 className="capability-title">Verified Contribution Missions</h3>
            <p className="capability-body">
              Generates tailored starting steps based on your experience level and skills. Every recommendation is verified against real repository issue numbers and valid file paths.
            </p>
            <div className="capability-data-preview">
              <span>{`[Mission] "Update documentation examples" · Effort: 1–3h · Files: packages/next/README.md`}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
