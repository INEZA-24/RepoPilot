export function MissionPreview() {
  const points = [
    ["01", "What to look at", "See the repository context, technologies, documentation, and active work before getting lost in the codebase."],
    ["02", "Where to begin", "Surface contribution signals from issues and project context instead of inventing a path that does not exist."],
    ["03", "How to contribute", "Use Contribution Missions as practical starting points grounded in what the repository actually shows."]
  ];

  return (
    <section className="mission-section" id="missions">
      <div className="container mission-layout">
        <div>
          <p className="eyebrow">Contribution missions</p>
          <h2 className="section-heading">Turn uncertainty into a next step.</h2>
          <p className="section-copy">
            A Contribution Mission is not a decorative score or a fake promise. It is a practical starting point based on repository context and the contribution opportunities Repo OS can verify.
          </p>
        </div>
        <div className="mission-list">
          {points.map(([number, title, description]) => (
            <article className="mission-list__item" key={number}>
              <span>{number}</span>
              <div><strong>{title}</strong><p>{description}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
