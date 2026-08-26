export default function AboutPage() {
  return (
    <main className="site-main">
      <section className="section-block">
        <div className="container" style={{ maxWidth: 900 }}>
          <p className="eyebrow">WHY REPO OS EXISTS</p>
          <h1 className="display-heading" style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}>Open source has opportunities. Orientation should not be one of the barriers.</h1>
          <p className="hero-copy">Repo OS was built around a simple problem: joining an unfamiliar repository can feel like arriving in a new city without a map. The code, documentation, issues, and contribution paths may all be public — but knowing where to begin still takes time.</p>
          <p className="section-copy">The product brings together repository context and contributor preferences to help developers discover evidence-backed Contribution Missions. It is designed to guide exploration, not pretend to understand a project on your behalf.</p>
        </div>
      </section>
      <section className="section-block how-section">
        <div className="container feature-grid feature-grid--three">
          <article className="feature-card"><span className="feature-number">01</span><h3>Public by design</h3><p>Repo OS works from public repository information and keeps the scope focused on what can be verified.</p></article>
          <article className="feature-card"><span className="feature-number">02</span><h3>Evidence first</h3><p>Repository issues, paths, and project context are used to ground contribution recommendations.</p></article>
          <article className="feature-card"><span className="feature-number">03</span><h3>Guidance, not fiction</h3><p>AI assistance is paired with deterministic fallback behavior so the experience remains useful and transparent.</p></article>
        </div>
      </section>
    </main>
  );
}
