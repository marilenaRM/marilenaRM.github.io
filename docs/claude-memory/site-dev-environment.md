---
name: site-dev-environment
description: "Pitfalls running this Astro portfolio from Claude's sandbox — wrong default Node, fake dotfiles in the repo root, shared preview server"
metadata:
  node_type: memory
  type: project
  modified: 2026-12-11T06:27:12.057Z
---

- **Node**: the sandbox shell's default `node` is v21, Astro refuses it. Prefix commands with `export PATH=$HOME/.nvm/versions/node/v$(cat .nvmrc | tr -d v)/bin:$PATH` (the version pinned in `.nvmrc`) before `npm run check` / `npm run build`.
- **Never `git add -A`** in this repo: the sandbox mounts placeholder files in the repo root (`.bashrc`, `.zshrc`, `.mcp.json`, `.idea`, `.vscode`, `.gitconfig`…) that show as untracked and make `git add` fail. Stage explicit paths (`src public scripts .github README.md package*.json …`).
- **Preview**: `.claude/launch.json` defines `astro-preview` on port 4321 and is read-only for Claude. Another session's `astro preview` may already hold 4321; the Browser pane can still reach it, and since `astro preview` serves `dist/`, running `npm run build` is enough to see changes there.

**Why:** each of these cost a failed command on 2026-12-10.
**How to apply:** set PATH first, stage explicit paths, rebuild instead of restarting the preview.

Related: [[gh-keyring-sandbox]]
