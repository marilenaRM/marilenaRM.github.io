---
title: Lumine Admin Bundle
summary: Un panneau d'administration Symfony qui génère le CRUD à partir de classes Resource annotées, en Symfony UX et Tailwind CSS.
role: Conception et développement
context: open-source
start: 2026-07-22
stack: [PHP, Symfony, Symfony UX, LiveComponent, Turbo, Stimulus, Tailwind CSS, Playwright, Vitest]
visibility: public
repo: marilenaRM/lumine-admin-bundle
links:
  - label: Application de démo
    url: https://github.com/marilenaRM/lumine-admin-app
featured: true
---

## Contexte

Monter un back-office Symfony reste répétitif : listes, filtres, formulaires, exports. L'objectif est de décrire une ressource une fois et d'obtenir une interface complète.

## Ce que j'ai fait

- Génération du CRUD à partir de classes Resource, avec recherche en direct (LiveComponent), barre latérale et tableau de bord Chart.js.
- Actions en modale chargées via Turbo Frames, export Excel optionnel, import et recherche indépendants de l'ORM : Doctrine est optionnel.
- Champs riches (éditeur de code, avatar, tableaux), traductions dont l'arabe en RTL.
- Contraintes compatibles Symfony 8 et correction des dépréciations.
- Tests PHPUnit, tests des contrôleurs Stimulus avec Vitest et parcours de bout en bout avec Playwright, application de démo documentée.
- Développement piloté par un backlog et des décisions d'architecture tracées.

## Résultat

Pas encore publié, ni utilisé ailleurs que dans l'application de démo.
