import type { ReadmePreview } from "@/types/github";

export function ReadmeCard({ readme }: { readme: ReadmePreview | null }) {
  return (
    <article className="card" style={{ padding: 24 }} id="readme-card">
      <h2 style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.01em", marginBottom: 16 }}>
        README Documentation Preview
      </h2>
      {readme ? (
        <div style={{ display: "grid", gap: 16 }}>
          <p style={{ color: "var(--text-secondary)", lineHeight: 1.65, fontSize: 14 }}>
            {readme.excerpt || "README content is empty."}
          </p>
          <a
            href={readme.html_url}
            target="_blank"
            rel="noreferrer"
            className="btn btn-secondary"
            style={{ alignSelf: "flex-start", fontSize: 13, padding: "8px 16px" }}
            id="readme-github-link"
          >
            Open README on GitHub ↗
          </a>
        </div>
      ) : (
        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>
          No README found in the root repository tree.
        </p>
      )}
    </article>
  );
}
