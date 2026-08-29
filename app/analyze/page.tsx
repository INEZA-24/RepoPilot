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
    <div className="action-toolbar" aria-label="Repository analysis actions" style={{ justifyContent: "space-between", marginBottom: 24 }}>
      <div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Explore repository</span></div>
      <Link className="btn btn-secondary" href="/analyze">Explore another repository</Link>
    </div>
  );
}

export default async function AnalyzePage({ searchParams }: { searchParams: Promise<{ repo?: string }> }) {
  const { repo: repoUrl } = await searchParams;

  if (!repoUrl) {
    return (
      <main className="site-main container" style={{ padding: "72px 0 100px" }}>
        <div style={{ maxWidth: 760 }}>
          <p className="eyebrow">START EXPLORING</p>
          <h1 className="section-heading">Bring a repository. We will help you find the landscape.</h1>
          <p className="hero-copy">Enter the URL of a public GitHub repository to map its context, technologies, documentation, issues, and potential Contribution Missions.</p>
          <form action="/analyze" className="elevated-card" style={{ padding: 18, display: "flex", gap: 12, flexWrap: "wrap", marginTop: 30 }}>
            <input className="input" style={{ flex: "1 1 380px" }} aria-label="GitHub repository URL" name="repo" placeholder="https://github.com/vercel/next.js" required />
            <button className="btn btn-primary" type="submit">Explore repository <span aria-hidden="true">→</span></button>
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
      <main className="site-main container" style={{ padding: "80px 0" }}>
        <div className="card" style={{ padding: 32 }}>
          <p className="eyebrow">EXPLORATION INTERRUPTED</p>
          <h1 className="section-heading" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>We could not explore that repository.</h1>
          <p className="muted" style={{ lineHeight: 1.7 }}>{error instanceof Error ? error.message : "Check the URL, repository visibility, network connection, or GitHub rate limit."}</p>
          <Link className="btn btn-primary" href="/analyze">Try another repository <span aria-hidden="true">→</span></Link>
        </div>
      </main>
    );
  }

  return (
    <main className="site-main container" style={{ padding: "32px 0 80px" }}>
      <DashboardActions />
      <RepoHeader repository={analysis.repository} />
      <AIEntryPointsCard repoUrl={repoUrl} />
      <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginTop: 16 }}>
        <div style={{ display: "grid", gap: 16 }}>
          <OverviewCard repository={analysis.repository} />
          <TechStackCard languages={analysis.languages} />
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          <ReadmeCard readme={analysis.readme} />
          <IssuesCard issues={analysis.issues} />
        </div>
      </section>
    </main>
  );
}
