---
title: SecurityAuditBundle
summary: A command that goes through the routes of a Symfony application and flags the ones an anonymous visitor can reach.
role: Design and development
links:
  - label: Pull request on Symfony
    url: https://github.com/symfony/symfony/pull/69636
---

## Context

Static analysers look for injections and dangerous calls, but they have nothing to say about a controller someone forgot to protect, or an `access_control` rule that matches no route.

## What I did

- A `security:audit` command that asks the application's own services (firewalls, `access_control` rules, `#[IsGranted]` attributes) instead of parsing its configuration.
- Findings ranked by severity, starting with the `POST`, `PUT`, `PATCH` or `DELETE` routes open to anyone.
- A `--probe` mode to check the findings against a local or staging instance. It only sends anonymous `GET` requests.
- A baseline for the routes that are public on purpose (the login page, for instance), so that CI only fails on new findings.

## Outcome

The code is under the MIT license. One of the mistakes it catches is a route placeholder in an `access_control` rule (`^/{_locale}/admin`), which Symfony accepts without a word: I opened a pull request to deprecate it.
