---
title: Missing funds
summary: An AI Product Engineer case study, with a job that proposes decisions on client requests, a review screen and a cost-weighted evaluation.
role: Design and development
---

## Context

Clients report, in free-text messages, funds missing from their contract. An operator has to identify the exact instrument, share class included, then add, map, reject or ask a question.

## What I did

- I started with the two decisions that weigh most in handling time (add and map), in deterministic code following the business policy.
- The model only reads the free text and extracts facts, in one cached structured call. It never sees the reference data or the client's contact details, and never decides.
- An evaluation that weights each mistake by its cost and breaks it down by decision and path, plus stress, conflict and prompt-injection scenarios.
- Auto-approval that can be switched on pair by pair, with a shadow mode to measure it on real traffic before turning it on.
- A review screen for the proposals left to a person.

## Outcome

30 out of 30 on the labelled set, and the same 50 decisions across four uncached runs.
