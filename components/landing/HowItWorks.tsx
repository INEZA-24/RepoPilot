const steps = [
  ["01", "Explore", "Choose a public GitHub repository you want to understand."],
  ["02", "Map", "Repo OS brings together the project context, technologies, documentation, and active signals."],
  ["03", "Move", "Review Contribution Missions and choose a meaningful place to begin."],
];

export function HowItWorks() {
  return (
    <section className="section-block how-section" id="how-it-works">
      <div className="container">
        <div className="section-intro section-intro--split">
          <div><p className="eyebrow">HOW IT WORKS</p><h2 className="section-heading">A map before the journey.</h2></div>
          <p className="section-copy">You do not need to understand an entire codebase before you can begin exploring it. Repo OS helps establish the context first.</p>
        </div>
        <div className="journey-list">
          {steps.map(([number, title, description]) => (
            <article className="journey-step" key={number}>
              <span className="journey-number">{number}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
              <span className="journey-arrow" aria-hidden="true">→</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
