import type { RepositoryMetadata } from "@/types/github";

export function OverviewCard({ repository }: { repository: RepositoryMetadata }) {
  return (
    <article className="card" style={{ padding: 24 }} id="overview-card">
      <h2 style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 16 }}>
        Repository Overview
      </h2>
      <dl style={{ display: "grid", gap: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: 8 }}>
          <dt style={{ color: "var(--text-muted)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em" }}>Owner</dt>
          <dd style={{ color: "var(--text)", margin: 0, fontWeight: 600 }}>{repository.owner.login}</dd>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: 8 }}>
          <dt style={{ color: "var(--text-muted)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em" }}>License</dt>
          <dd style={{ color: "var(--text)", margin: 0, fontWeight: 600 }}>{repository.license?.name ?? "Not declared"}</dd>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--border)", paddingBottom: 8 }}>
          <dt style={{ color: "var(--text-muted)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em" }}>Last Pushed</dt>
          <dd style={{ color: "var(--text)", margin: 0, fontWeight: 600 }}>{new Date(repository.pushed_at).toLocaleDateString()}</dd>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <dt style={{ color: "var(--text-muted)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em" }}>Created</dt>
          <dd style={{ color: "var(--text)", margin: 0, fontWeight: 600 }}>{new Date(repository.created_at).toLocaleDateString()}</dd>
        </div>
      </dl>
    </article>
  );
}
