export interface RepoStats {
  url: string;
  pushedAt: Date;
}

const cache = new Map<string, Promise<RepoStats | null>>();

/**
 * Fetches the last push date of a public repository at build time.
 * Returns null on any failure so an offline or rate-limited build still succeeds.
 */
export function getRepoStats(repo: string): Promise<RepoStats | null> {
  let stats = cache.get(repo);
  if (!stats) {
    stats = fetchRepoStats(repo);
    cache.set(repo, stats);
  }

  return stats;
}

async function fetchRepoStats(repo: string): Promise<RepoStats | null> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, { headers });
    if (!response.ok) {
      console.warn(`[github] ${repo}: HTTP ${response.status}, stats skipped`);
      return null;
    }
    const data = await response.json();

    return {
      url: data.html_url,
      pushedAt: new Date(data.pushed_at),
    };
  } catch (error) {
    console.warn(`[github] ${repo}: ${(error as Error).message}, stats skipped`);
    return null;
  }
}
