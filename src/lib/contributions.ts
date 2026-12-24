import { contributions, type Contribution } from '../data/contributions';
import { getPullRequestState, type PullRequestState } from './github';

export interface ContributedRepo {
  repo: string;
  pulls: (Contribution & { state: PullRequestState | null })[];
}

/** Contributions with their current state; pull requests closed without a merge are left out. */
export async function getContributions(): Promise<ContributedRepo[]> {
  const repos = await Promise.all(
    contributions.map(async ({ repo, pulls }) => ({
      repo,
      pulls: (
        await Promise.all(pulls.map(async (pull) => ({ ...pull, state: await getPullRequestState(repo, pull.number) })))
      ).filter((pull) => pull.state !== 'closed'),
    })),
  );

  return repos.filter(({ pulls }) => pulls.length > 0);
}

export interface ContributionTotals {
  repos: number;
  pulls: number;
  /** Null when at least one state could not be fetched: a partial count would be wrong. */
  merged: number | null;
  open: number | null;
  /** Projects with at least one merged pull request. */
  mergedRepos: number;
}

export function countContributions(repos: ContributedRepo[]): ContributionTotals {
  const states = repos.flatMap(({ pulls }) => pulls.map((pull) => pull.state));
  const known = !states.includes(null);
  const count = (state: PullRequestState) => (known ? states.filter((s) => s === state).length : null);
  const mergedRepos = repos.filter(({ pulls }) => pulls.some((pull) => pull.state === 'merged')).length;

  return { repos: repos.length, pulls: states.length, merged: count('merged'), open: count('open'), mergedRepos };
}
