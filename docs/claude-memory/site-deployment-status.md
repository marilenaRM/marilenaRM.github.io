---
name: site-deployment-status
description: "State of the GitHub repo and Pages deployment for marilenaRM.github.io as of 2026-12-11 — Pages source still legacy, PR #1 open"
metadata:
  node_type: memory
  type: project
  modified: 2026-12-15T17:40:40.416Z
---

- GitHub repo `marilenaRM/marilenaRM.github.io` created public on 2026-12-10; `main` holds the initial commit (the initial commit on `main` was explicitly approved by the user, as the repo was empty).
- PR #1 (browser-language redirect) and PR #2 (dark-first redesign + harmonised copy) were squash-merged; PR #2 on 2026-12-15 at the user's explicit "merge" request, and the Deploy run succeeded. Since then Pages `build_type` is `workflow` (fixed), and https://marilenarm.github.io/ serves the Astro build. PRs get no CI checks: the Deploy workflow only runs on push to main.
- main is squash-merged: a branch cut from a feature branch that was later merged must be rebased with `git rebase --onto origin/main <old-commit>` before pushing.
- Pages source was still `legacy` (branch build) on 2026-12-11, so the Jekyll `pages-build-deployment` runs alongside the `Deploy` workflow and would publish raw sources. The user must switch Settings → Pages → Source to **GitHub Actions** (check with `gh api repos/marilenaRM/marilenaRM.github.io/pages --jq .build_type`, expected `workflow`).

**Why:** the site is not correctly served until that setting is changed.
**How to apply:** next session, check build_type and PR #1 state before assuming the site is live.

Related: [[gh-keyring-sandbox]]
