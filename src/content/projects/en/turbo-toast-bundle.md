---
title: TurboToastBundle
summary: Symfony flash messages that never touch the session, so pages stay cacheable behind Varnish or a CDN.
role: Design and development
links:
  - label: Overview and live demo
    url: https://marilenarm.github.io/turbo-toast-demo/
  - label: Demo application
    url: https://github.com/marilenaRM/turbo-toast-demo
---

## Context

A plain `addFlash()` opens the session: Symfony then marks the response private and a shared HTTP cache stops storing it. On anonymous pages, one "Item saved" notification is enough to break the cache and queue concurrent requests behind the session lock.

## What I did

- Two session-free transports: a Turbo Stream rendered in the same response for AJAX flows, and a short-lived cookie read client-side after a classic redirect.
- A controller trait (`toast()`, `deferToast()`) and a Twig function for the container, whose identifiers are injected from the PHP configuration so the JS side can't drift.
- A Symfony profiler panel.
- A Dagger CI matrix covering Symfony 6.4, 7.x and 8.x, Symfony UX 2 and 3, plus a `--prefer-lowest` run.
- A demo application where every feature can be clicked through, tested end to end with Playwright.

## Outcome

The bundle is released under the MIT license. The README also says when not to use it: on authenticated pages the session opens anyway, so there is nothing to gain.
