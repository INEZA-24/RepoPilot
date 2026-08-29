import Link from "next/link";
import { AIEntryPointsCard } from "@/components/dashboard/AIEntryPointsCard";
import { IssuesCard } from "@/components/dashboard/IssuesCard";
import { OverviewCard } from "@/components/dashboard/OverviewCard";
import { ReadmeCard } from "@/components/dashboard/ReadmeCard";
import { RepoHeader } from "@/components/dashboard/RepoHeader";
import { TechStackCard } from "@/components/dashboard/TechStackCard";
import { analyzeRepository } from "@/lib/github/analyzeRepository";
import { parseRepoUrl } from "@/lib/utils/parseRepoUrl";

function DashboardActions() {
  return (
    <div className="action-toolbar" aria-label="Repository analysis actions" id="dashboard-actions-toolbar">
      <div className="breadcrumb" id="dashboard-breadcrumb">
        <Link href="/">Home</Link>
        <span>/</span>
        <span style={{ color: "var(--text)" }}>Repository Analysis</span>
      </div>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <Link className="btn btn-ghost" href="/" id="action-back-home">
          ← Back home
        </Link>
        <Link className="btn btn-secondary" href="/#analyze-repository" id="action-analyze-another">
          Analyze another repository
        </Link>
      </div>
    </div>
  );
}

export default async function AnalyzePage({ searchParams }: { searchParams: Promise<{ repo?: string }> }) {
  const { repo: repoUrl } = await searchParams;

  if (!repoUrl) {
    return (
      <main className="site-main container" style={{ padding: "64px 0 88px" }} id="analyze-empty-state">
        <DashboardActions />
        <div className="card" style={{ padding: 40 }}>
          <span className="eyebrow">REPOSITORY SELECTION</span>
          <h1 className="headline-section" style={{ marginTop: 8, marginBottom: 12 }}>
            Paste a GitHub repository URL to begin.
          </h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: 28, maxWidth: 640 }}>
            Enter any public GitHub repository to extract structural metadata, tech stack breakdown, recent issues, and guided contribution missions.
          </p>
          <form action="/analyze" method="GET" style={{ maxWidth: 600 }}>
            <div className="input-group">
              <input
                type="text"
                name="repo"
                className="input-editorial"
                placeholder="https://github.com/owner/repository"
                aria-label="GitHub repository URL"
                required
              />
              <button type="submit" className="btn btn-primary">
                Explore repository →
              </button>
            </div>
          </form>
        </div>
      </main>
    );
  }

  let analysis;
  try {
    const { owner, repo } = parseRepoUrl(repoUrl);
    analysis = await analyzeRepository(owner, repo);
  } catch (error) {
    return (
      <main className="container" style={{ padding: "80px 0" }} id="analyze-error-state">
        <div className="card" style={{ padding: 40 }}>
          <span className="eyebrow" style={{ color: "#D18D8D" }}>ANALYSIS ERROR</span>
          <h1 className="headline-section" style={{ marginTop: 8, marginBottom: 12 }}>
            We could not analyze that repository.
          </h1>
          <p style={{ color: "var(--text-secondary)", marginBottom: 24, maxWidth: 600 }}>
            {error instanceof Error
              ? error.message
              : "Please check the URL format, ensure the repository is public, and verify network connectivity or GitHub rate limits."}
          </p>
          <Link href="/" className="btn btn-primary">
            Try another repository →
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="site-main container" style={{ padding: "40px 0 96px" }} id="analyze-dashboard">
      <DashboardActions />
      <RepoHeader repository={analysis.repository} />
      <AIEntryPointsCard repoUrl={repoUrl} />
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20, marginTop: 24 }}>
        <div style={{ display: "grid", gap: 20 }}>
          <OverviewCard repository={analysis.repository} />
          <TechStackCard languages={analysis.languages} />
        </div>
        <div style={{ display: "grid", gap: 20 }}>
          <ReadmeCard readme={analysis.readme} />
          <IssuesCard issues={analysis.issues} />
        </div>
      </section>
    </main>
  );
}
