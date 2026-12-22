---
name: gh-keyring-sandbox
description: "gh CLI token lives in the system keyring; sandboxed Bash only sees a stale hosts.yml token, so gh/git push must run outside the sandbox; workflow scope must be re-added after each re-login"
metadata:
  node_type: memory
  type: reference
  modified: 2026-12-11T06:27:07.397Z
---

On this machine `gh` stores its token in the system keyring (account marilenaRM). Inside the Bash sandbox the keyring is unreachable, so `gh auth status` reports "token in hosts.yml is invalid" / HTTP 401 even when the user is logged in. Run `gh` and `git push` with the sandbox disabled — do not ask the user to log in again.

Pushing anything under `.github/workflows/` needs the `workflow` scope. A plain `gh auth login` drops it (default scopes: repo, read:org, gist, admin:public_key — observed 2026-12-11). Before such a push, check `gh auth status` and run `gh auth refresh -h github.com -s workflow` if missing.

gh `git_protocol` is `ssh` (since 2026-12-11), but `origin` is an HTTPS URL; pushes over HTTPS go through gh's credential helper.

When the user is away from the desk (on the phone), log in with the device flow from a Terminal tab: `echo | GH_BROWSER=true gh auth login -h github.com -p https --web` (or `echo | GH_BROWSER=true gh auth refresh -h github.com -s <scope>`), then give them the one-time code to enter at github.com/login/device.

Related: [[site-dev-environment]], [[site-deployment-status]]
