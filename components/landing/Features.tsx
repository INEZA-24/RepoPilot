const features = [
  ["Understand", "Get the repository context that matters: project metadata, languages, README signals, and the issues shaping active work."],
  ["Discover", "Surface contribution opportunities from the repository instead of asking you to manually hunt across every page and file."],
  ["Match", "Use your skills and contribution preferences to turn repository evidence into practical Contribution Missions."],
];

export function Features() {
  return (
    <section className="section-block feature-section" id="product">
      <div className="container">
        <div className="section-intro">
          <p className="eyebrow">A CLEARER WAY IN</p>
          <h2 className="section-heading">Less repository wandering. More meaningful contribution.</h2>
          <p className="section-copy">Repo OS brings the context around a project into one guided flow, so you can spend less time figuring out where everything is and more time deciding what to do next.</p>
        </div>
        <div className="feature-grid feature-grid--three">
          {features.map(([feature, description], index) => (
            <article className="feature-card" key={feature}>
              <span className="feature-number">0{index + 1}</span>
              <h3>{feature}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
