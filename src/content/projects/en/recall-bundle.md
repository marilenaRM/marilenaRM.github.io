---
title: RecallBundle
summary: Spaced-repetition onboarding for Symfony projects, with cards generated from the code's routes, entities and ADRs.
role: Design and development
---

## Context

A developer joining a project reads a lot and forgets fast. This spike measures whether review cards generated from the code are worth reviewing.

## What I did

- Extractors that read what the project knows about itself (routes and controllers, Doctrine entities, ADRs), and a Symfony AI platform that turns each fact into a few cards.
- Grounded cards: each one points at the file and line it was written from, and the model may not ask anything the source doesn't say.
- Cards that expire with the code: every fact is fingerprinted, and a change regenerates its cards on the next `recall:sync`.
- Model-based deduplication after each sync, never dropping a card already in the deck.
- FSRS scheduling per developer: the deck is committed, progress stays local.
- A side-by-side comparison of the cards the prompt produces before and after each change.

## Outcome

A working spike, PHPStan at max level and CI on GitHub Actions. The API is still expected to change.
