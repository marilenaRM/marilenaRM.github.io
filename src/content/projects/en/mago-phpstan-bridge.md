---
title: mago-phpstan-bridge
summary: A prototype that runs PHPStan rules inside Mago, unmodified.
role: Design and development
---

## Context

To move to Mago, a team with its own PHPStan rules would have to rewrite them. I wanted to know whether they could be kept as they are.

## What I did

- A Mago extension that gives rules the `Scope` they expect, filled with the types Mago infers.
- PHPStan's flow analysis (where execution ends, exceptions, side effects), redone on my side because Mago doesn't expose it.
- A warning when a rule asks for something the prototype can't provide. The rule doesn't run on a guess.
- A parity check that fails as soon as PHPStan and Mago differ on a file, a line, an identifier or a message.

## Outcome

mago-migrate already uses it for custom PHPStan rules, but it's still a prototype and shouldn't be installed in production. The README details the remaining differences with PHPStan, measured on Kimai's code.
