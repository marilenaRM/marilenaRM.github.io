---
title: mago-migrate
summary: Migre la configuration des outils de qualité PHP vers Mago, puis vérifie sur le code que Mago signale les mêmes problèmes.
role: Conception et développement
context: open-source
start: 2026-12-19
stack: [PHP, Mago, PHPStan]
visibility: public
repo: marilenaRM/mago-migrate
---

## Contexte

Mago est une suite d'outils PHP écrite en Rust, bien plus rapide que les outils historiques. Traduire un fichier de configuration prend quelques secondes, mais rien ne dit ensuite si le nouvel outil trouve la même chose que l'ancien.

## Ce que j'ai fait

- La traduction vers un `mago.toml` des configurations PHPMD, PHP-CS-Fixer, Deptrac et phpArkitect. Pour PHPStan, le niveau et les règles maison sont repris aussi.
- Une commande `parity` qui lance les deux outils sur le même code et liste, règle par règle, ce qu'un seul des deux signale.
- Une extension Mago pour les 17 règles PHPMD qui n'y existaient pas.
- Un rapport de migration qui classe chaque règle (équivalente, approchée ou manquante) et décrit les différences connues.

## Résultat

Les six jeux de règles de PHPMD sont couverts, avec 28 règles équivalentes et 17 approchées. Sur le code de Kimai (1 047 fichiers), PHPMD met environ 22 secondes, contre 75 ms pour `mago lint` avec les règles migrées et moins d'une seconde pour `mago analyze`. Les règles de l'extension sont plus lentes que celles de Mago, parce qu'elles tournent en PHP.
