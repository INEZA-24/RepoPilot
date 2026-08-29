const GITHUB_API_BASE = "https://api.github.com";

export async function getOpenPullsCount(owner: string, repo: string): Promise<number> {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "RepoPilot-MVP",
    };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetch(`${GITHUB_API_BASE}/repos/${owner}/${repo}/pulls?state=open&per_page=1`, {
      headers,
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return 0;
    }

    const link = response.headers.get("link");
    if (link) {
      const match = link.match(/&page=(\d+)>;\s*rel="last"/);
      if (match && match[1]) {
        return parseInt(match[1], 10);
      }
    }

    const data = (await response.json()) as unknown[];
    return Array.isArray(data) ? data.length : 0;
  } catch {
    return 0;
  }
}
