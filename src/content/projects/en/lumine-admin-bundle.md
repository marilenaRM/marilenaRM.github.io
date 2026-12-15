---
title: Lumine Admin Bundle
summary: A Symfony admin panel that generates CRUD from annotated Resource classes, built on Symfony UX and Tailwind CSS.
role: Design and development
links:
  - label: Demo application
    url: https://github.com/marilenaRM/lumine-admin-app
---

## Context

Building a Symfony back office is still repetitive: lists, filters, forms, exports. The goal is to describe a resource once and get a complete interface.

## What I did

- CRUD generated from Resource classes, with live search (LiveComponent), a sidebar and a Chart.js dashboard.
- Modal actions loaded through Turbo Frames, optional Excel export, ORM-agnostic import and search: Doctrine is optional.
- Rich fields (code editor, avatar, arrays), translations including right-to-left Arabic.
- Symfony 8-ready constraints and deprecation fixes.
- PHPUnit tests, Vitest tests for the Stimulus controllers and Playwright end-to-end runs, with a documented demo application.
- Development driven by a backlog and recorded architecture decisions.

## Outcome

Not released yet, and not used anywhere outside the demo application.
