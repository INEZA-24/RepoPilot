import type { RepositoryIssue } from "@/types/github";

export function IssuesCard({ issues }: { issues: RepositoryIssue[] }) {
  return (
    <article className="card" style={{ padding: 24 }} id="issues-card">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h2 style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em", margin: 0 }}>
          Open Issues Sample
        </h2>
        <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "monospace" }}>
          {issues.length} SAMPLE ISSUES
        </span>
      </div>

      <div style={{ display: "grid", gap: 12 }}>
        {issues.length === 0 ? (
          <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
            No open issues found in the latest repository sample.
          </p>
        ) : null}
        {issues.map((issue) => (
          <a
            key={issue.id}
            href={issue.html_url}
            target="_blank"
            rel="noreferrer"
            style={{
              border: "1px solid var(--border)",
              padding: 16,
              display: "block",
              backgroundColor: "var(--bg)",
              transition: "border-color 0.15s ease",
            }}
            id={`issue-item-${issue.number}`}
          >
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
              <strong style={{ fontSize: 14, color: "#FFFFFF", lineHeight: 1.4 }}>
                #{issue.number} {issue.title}
              </strong>
            </div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10, alignItems: "center" }}>
              {issue.labels.slice(0, 4).map((label) => (
                <span key={label} className="badge" style={{ padding: "2px 8px", fontSize: 11 }}>
                  {label}
                </span>
              ))}
              <span style={{ color: "var(--text-muted)", fontSize: 12, marginLeft: "auto" }}>
                {issue.comments} {issue.comments === 1 ? "comment" : "comments"} ↗
              </span>
            </div>
          </a>
        ))}
      </div>
    </article>
  );
}
