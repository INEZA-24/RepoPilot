import type { RepositoryMetadata } from "@/types/github";
import { Stat } from "@/components/ui/Stat";

export function RepoHeader({ repository }: { repository: RepositoryMetadata }) {
  return (
    <header className="elevated-card" style={{ padding: 32 }} id="repo-dashboard-header">
      <div className="repo-header__top">
        <div>
          <div className="chip-row">
            <span className="chip">Public repository</span>
            <span className="chip">Branch: {repository.default_branch}</span>
            {repository.license ? (
              <span className="chip">License: {repository.license.name}</span>
            ) : null}
          </div>
          <h1 className="repo-title">{repository.full_name}</h1>
        </div>
        <a
          className="btn btn-secondary"
          href={repository.html_url}
          target="_blank"
          rel="noreferrer"
          aria-label={`View ${repository.full_name} on GitHub`}
          id="repo-header-github-link"
        >
          View on GitHub ↗
        </a>
      </div>
      <p style={{ fontSize: 16, color: "var(--text-secondary)", maxWidth: 840, lineHeight: 1.6, marginTop: 12 }}>
        {repository.description ?? "No repository description provided."}
      </p>
      <div className="dashboard-grid" style={{ marginTop: 28 }}>
        <Stat label="Stars" value={repository.stargazers_count.toLocaleString()} />
        <Stat label="Forks" value={repository.forks_count.toLocaleString()} />
        <Stat label="Open issues" value={repository.open_issues_count.toLocaleString()} />
        <Stat label="Open PRs" value={(repository.open_prs_count ?? 0).toLocaleString()} />
        <Stat label="Default branch" value={repository.default_branch} />
      </div>
    </header>
  );
}
