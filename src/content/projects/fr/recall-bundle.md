---
title: RecallBundle
summary: De la répétition espacée pour intégrer un projet Symfony, avec des cartes générées depuis les routes, les entités et les ADR du code.
role: Conception et développement
context: open-source
start: 2026-11-17
stack: [PHP, Symfony, Symfony AI, Claude API]
visibility: public
repo: marilenaRM/recall-bundle
---

## Contexte

Un développeur qui arrive sur un projet lit beaucoup et oublie vite. Ce spike mesure si des cartes de révision générées à partir du code valent la peine d'être révisées.

## Ce que j'ai fait

- Des extracteurs qui lisent ce que le projet sait de lui-même (routes et contrôleurs, entités Doctrine, ADR) et une plateforme Symfony AI qui transforme chaque fait en quelques cartes.
- Des cartes ancrées : chacune pointe vers le fichier et la ligne d'où elle vient, et le modèle n'a pas le droit de demander ce que la source ne dit pas.
- Des cartes qui expirent avec le code : chaque fait a une empreinte, et une modification régénère ses cartes au prochain `recall:sync`.
- Une déduplication par le modèle après chaque synchronisation, sans jamais supprimer une carte déjà dans le paquet.
- Une planification FSRS par développeur : le paquet est commité, la progression reste locale.
- Un comparatif des cartes produites par le prompt avant et après chaque modification.

## Résultat

Spike fonctionnel, PHPStan au niveau max et CI sur GitHub Actions. L'API est encore appelée à changer.
