---
title: mago-migrate
summary: Moves the configuration of PHP quality tools to Mago, then checks on real code that Mago reports the same problems.
role: Design and development
---

## Context

Mago is a PHP toolchain written in Rust, far faster than the established tools. Translating a configuration file takes seconds, but nothing tells you afterwards whether the new tool finds what the old one did.

## What I did

- Translation of PHPMD, PHP-CS-Fixer, Deptrac and phpArkitect configurations to a `mago.toml`. For PHPStan, the level and the custom rules carry over too.
- A `parity` command that runs both tools on the same code and lists, rule by rule, what only one of them reports.
- A Mago extension for the 17 PHPMD rules it didn't have.
- A migration report that sorts each rule (equivalent, approximate or missing) and describes the known differences.

## Outcome

PHPMD's six rulesets are covered, with 28 equivalent rules and 17 approximate ones. On Kimai's code (1,047 files), PHPMD takes about 22 seconds, against 75 ms for `mago lint` with the migrated rules and under a second for `mago analyze`. The extension's rules are slower than Mago's own because they run in PHP.
