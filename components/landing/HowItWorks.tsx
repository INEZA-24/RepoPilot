export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Paste a public repository",
      description: "Enter any public GitHub URL (e.g. https://github.com/owner/repository) into the search field.",
    },
    {
      number: "02",
      title: "Repo OS analyzes the context",
      description: "Our engine queries GitHub APIs to extract metadata, language distribution, README excerpts, and open issue samples.",
    },
    {
      number: "03",
      title: "Explore practical starting points",
      description: "Review repository architecture and generate verified contribution missions matched to your skillset and schedule.",
    },
  ];

  return (
    <section className="section-warm" id="how-it-works">
      <div className="container">
        <div style={{ maxWidth: 680 }}>
          <span className="eyebrow eyebrow-accent" id="how-it-works-eyebrow">
            04 · WORKFLOW
          </span>
          <h2 className="headline-section" id="how-it-works-heading">
            How it works
          </h2>
          <p className="lead-text" id="how-it-works-lead">
            Three straightforward steps to orient yourself in any public open-source project.
          </p>
        </div>

        <div className="flow-strip" id="how-it-works-strip">
          {steps.map((step) => (
            <div className="flow-node" key={step.number} id={`flow-step-${step.number}`}>
              <div className="flow-index">{step.number}</div>
              <h3 className="flow-heading">{step.title}</h3>
              <p className="flow-copy">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
