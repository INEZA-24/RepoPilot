import { githubRequest } from "./client";
import { getOpenPullsCount } from "./getPullsCount";
import type { RepositoryMetadata } from "@/types/github";

export async function getRepo(owner: string, repo: string): Promise<RepositoryMetadata> {
  const [rawRepo, openPrsCount] = await Promise.all([
    githubRequest<RepositoryMetadata & { open_issues?: number }>(`/repos/${owner}/${repo}`),
    getOpenPullsCount(owner, repo),
  ]);

  // GitHub's raw `open_issues_count` includes both open issues AND open PRs.
  // Subtracting the open PR count gives the true number of open issues.
  const rawIssuesCount = rawRepo.open_issues_count ?? rawRepo.open_issues ?? 0;
  const actualIssuesCount = Math.max(0, rawIssuesCount - openPrsCount);

  return {
    ...rawRepo,
    open_issues_count: actualIssuesCount,
    open_prs_count: openPrsCount,
  };
}
