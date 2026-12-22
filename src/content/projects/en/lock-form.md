---
title: lock-form
summary: Detects that a record changed between the moment a Symfony form was displayed and the moment it was submitted, with no change to form types and no Doctrine dependency.
role: Design and development
links:
  - label: RFC opened on Symfony
    url: https://github.com/symfony/symfony/issues/68357
---

## Context

Two people edit the same product in a back office: whoever saves second silently overwrites the other's changes. Doctrine's optimistic locking needs a version column and only covers entities.

## What I did

- A hidden token added to every root form, modelled on CSRF protection and checked on submit. GET forms (searches, filters) are left alone.
- On a conflict: an error on each field changed in the meantime, showing its current value, and a checkbox to save anyway. A field set back to its current value is no longer a conflict.
- Works with LiveComponents using `ComponentWithFormTrait`.
- An opt-in event to count conflicts before investing in a presence indicator, which is also available as an option.
- A Docker demo where two users edit the same product side by side, replayed in a browser on every pull request.

## Outcome

A prototype released under the MIT license, with a design document covering the options that were ruled out and the limits.
