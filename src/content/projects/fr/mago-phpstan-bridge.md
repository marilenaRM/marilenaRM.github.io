---
title: mago-phpstan-bridge
summary: Un prototype qui exécute des règles PHPStan dans Mago, sans les modifier.
role: Conception et développement
context: open-source
start: 2026-12-18
stack: [PHP, Mago, PHPStan]
visibility: public
repo: marilenaRM/mago-phpstan-bridge
---

## Contexte

Pour passer à Mago, une équipe qui a ses propres règles PHPStan devrait les réécrire. J'ai voulu savoir si on pouvait les garder telles quelles.

## Ce que j'ai fait

- Une extension de Mago qui fournit aux règles le `Scope` qu'elles attendent, rempli avec les types inférés par Mago.
- L'analyse de flux de PHPStan (fins d'exécution, exceptions, effets de bord), refaite de mon côté parce que Mago ne l'expose pas.
- Un avertissement quand une règle demande une information que le prototype ne sait pas fournir. Elle ne s'exécute pas sur une supposition.
- Un contrôle de parité qui échoue dès que PHPStan et Mago divergent sur un fichier, une ligne, un identifiant ou un message.

## Résultat

mago-migrate s'en sert déjà pour les règles PHPStan maison, mais cela reste un prototype, à ne pas installer en production. Le README détaille les écarts qui subsistent avec PHPStan, mesurés sur le code de Kimai.
