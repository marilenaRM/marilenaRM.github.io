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
  const data = await fetchGitHub(`repos/${repo}`);

  return data && { url: data.html_url, pushedAt: new Date(data.pushed_at) };
}

export type PullRequestState = 'open' | 'merged' | 'closed';

const pullRequests = new Map<string, Promise<PullRequestState | null>>();

/** Fetches the state of a public pull request at build time, null on any failure. */
export function getPullRequestState(repo: string, number: number): Promise<PullRequestState | null> {
  const path = `repos/${repo}/pulls/${number}`;
  let state = pullRequests.get(path);
  if (!state) {
    state = fetchGitHub(path).then((data) => data && (data.merged ? 'merged' : data.state));
    pullRequests.set(path, state);
  }

  return state;
}

async function fetchGitHub(path: string): Promise<any> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const response = await fetch(`https://api.github.com/${path}`, { headers });
    if (!response.ok) {
      console.warn(`[github] ${path}: HTTP ${response.status}, skipped`);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.warn(`[github] ${path}: ${(error as Error).message}, skipped`);
    return null;
  }
}
