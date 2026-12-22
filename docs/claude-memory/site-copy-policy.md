---
name: site-copy-policy
description: "The portfolio's About/Experience copy is adapted from LinkedIn, not verbatim — harmonised voice, no invented facts"
metadata:
  node_type: memory
  type: project
  modified: 2026-12-15T17:34:50.443Z
---

On 2026-12-15 the user chose to **harmonise** the site copy rather than keep it verbatim from LinkedIn (source: the user's local LinkedIn texts, FR and EN, kept outside this repo). Experience items are first person, past tense, FR and EN; each section must read on its own (no "ça"/"cette API" pointing to another section); a key figure should not be repeated across hero, metrics band, terminal snippet and Experience.

**Why:** the user wanted the site text "humanisé et harmonisé" with `/article-humanizer`, and accepted that the site drifts slightly from LinkedIn.
**How to apply:** when editing `src/data/profile.ts` or project pages, keep facts from the user's sources only (ask for missing facts, e.g. Lumine had no result until the user said "not released yet"), and keep the single voice.

Related: [[site-dev-environment]]
