export function ProblemSection() {
  return (
    <section className="section-editorial" id="the-problem">
      <div className="container">
        <div style={{ maxWidth: 680 }}>
          <span className="eyebrow" id="problem-eyebrow">
            01 · THE PROBLEM
          </span>
          <h2 className="headline-section" id="problem-heading">
            Open-source codebases are vast. Finding where to begin shouldn’t be guesswork.
          </h2>
          <p className="lead-text" id="problem-lead">
            Most first-time contributors don’t stall because they lack coding ability. They stall because unfamiliar repositories bury structural context behind hundreds of nested directories, stale documentation, and overwhelming issue backlogs.
          </p>
        </div>

        {/* Structured Comparison Grid */}
        <div className="comparison-grid" id="problem-comparison-grid">
          {/* Left: What a newcomer sees */}
          <div className="comparison-column comparison-column-left" id="column-newcomer-sees">
            <span className="comparison-tag tag-negative">
              What a newcomer sees
            </span>
            <ul className="comparison-list">
              <li className="comparison-item">
                <span className="comparison-item-bullet" style={{ color: "#D18D8D" }}>—</span>
                <span>Hundreds of sprawling files across directories without clear architectural hierarchy.</span>
              </li>
              <li className="comparison-item">
                <span className="comparison-item-bullet" style={{ color: "#D18D8D" }}>—</span>
                <span>Issue trackers flooded with stale reports, feature requests, and untagged discussions.</span>
              </li>
              <li className="comparison-item">
                <span className="comparison-item-bullet" style={{ color: "#D18D8D" }}>—</span>
                <span>README files that explain installation commands but omit module boundaries or contribution workflows.</span>
              </li>
              <li className="comparison-item">
                <span className="comparison-item-bullet" style={{ color: "#D18D8D" }}>—</span>
                <span>Uncertainty regarding which tasks match their current skillset or available hours.</span>
              </li>
            </ul>
          </div>

          {/* Right: What they actually need to know */}
          <div className="comparison-column comparison-column-right" id="column-actually-needs">
            <span className="comparison-tag tag-positive">
              What they actually need to know
            </span>
            <ul className="comparison-list">
              <li className="comparison-item">
                <span className="comparison-item-bullet" style={{ color: "#98D198" }}>+</span>
                <span>Which languages and frameworks power the core codebase, with exact percentage breakdown.</span>
              </li>
              <li className="comparison-item">
                <span className="comparison-item-bullet" style={{ color: "#98D198" }}>+</span>
                <span>A curated set of recent open issues filtered for actionable entry-point labels.</span>
              </li>
              <li className="comparison-item">
                <span className="comparison-item-bullet" style={{ color: "#98D198" }}>+</span>
                <span>Specific source files and modules tied directly to concrete starting tasks.</span>
              </li>
              <li className="comparison-item">
                <span className="comparison-item-bullet" style={{ color: "#98D198" }}>+</span>
                <span>Verified contribution missions tailored to experience level and estimated effort.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
