import Image from "next/image";

export function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="container">
        <div className="hero-grid">
          {/* Left Column: Story & Action */}
          <div className="hero-content" id="hero-text-container">
            <span className="eyebrow" id="hero-eyebrow">
              OPEN SOURCE, MADE EASIER TO ENTER
            </span>
            <h1 className="headline-hero" id="hero-heading">
              Understand the codebase. Find your place to contribute.
            </h1>
            <p className="lead-text" id="hero-description">
              Repo OS helps developers explore unfamiliar open-source repositories, understand how they are structured, and discover realistic places to begin contributing.
            </p>

            {/* Analysis Action Form */}
            <form id="analyze-repository" action="/analyze" method="GET" className="hero-action-form" style={{ marginTop: 24 }}>
              <div className="input-group" id="hero-input-group">
                <input
                  type="text"
                  name="repo"
                  id="hero-repo-input"
                  className="input-editorial"
                  placeholder="https://github.com/owner/repository"
                  aria-label="GitHub repository URL"
                  required
                />
                <button type="submit" className="btn btn-primary" id="hero-submit-btn">
                  Explore a repository →
                </button>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 14, flexWrap: "wrap" }}>
                <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
                  Sample repositories:
                </span>
                <a
                  href="/analyze?repo=https%3A%2F%2Fgithub.com%2Fvercel%2Fnext.js"
                  style={{ fontSize: 13, color: "var(--paper)", textDecoration: "underline", textUnderlineOffset: 3 }}
                  id="sample-nextjs-link"
                >
                  vercel/next.js
                </a>
                <a
                  href="/analyze?repo=https%3A%2F%2Fgithub.com%2Ffacebook%2Freact"
                  style={{ fontSize: 13, color: "var(--paper)", textDecoration: "underline", textUnderlineOffset: 3 }}
                  id="sample-react-link"
                >
                  facebook/react
                </a>
              </div>
            </form>

            <div style={{ display: "flex", gap: 12, marginTop: 28, alignItems: "center" }}>
              <a
                className="btn btn-secondary"
                href="https://github.com/INEZA-24/RepoPilot"
                target="_blank"
                rel="noreferrer"
                id="hero-github-btn"
              >
                View on GitHub ↗
              </a>
              <a
                className="btn btn-ghost"
                href="#the-problem"
                id="hero-learn-more-btn"
              >
                Read product story ↓
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Photograph */}
          <div className="hero-visual" id="hero-visual-frame">
            <div className="hero-image-wrapper">
              <div className="hero-image-frame">
                <Image
                  src="/hero.jpg"
                  alt="Developer analyzing software architecture notes in natural light"
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 45vw"
                  className="hero-image"
                />
              </div>
              <div className="hero-image-meta">
                <span>ARCHITECTURAL CONTEXT · ONBOARDING</span>
                <span>FIG. 01</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
