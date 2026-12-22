---
title: lock-form
summary: Détecte qu'un enregistrement a changé entre l'affichage d'un formulaire Symfony et sa soumission, sans toucher aux FormTypes ni dépendre de Doctrine.
role: Conception et développement
context: open-source
start: 2026-11-23
stack: [PHP, Symfony, Symfony UX, Docker]
visibility: public
repo: marilenaRM/lock-form
links:
  - label: RFC ouverte sur Symfony
    url: https://github.com/symfony/symfony/issues/68357
---

## Contexte

Deux personnes éditent le même produit dans un back-office : la seconde à enregistrer écrase les modifications de la première sans le savoir. Le verrouillage optimiste de Doctrine impose une colonne de version et ne couvre que les entités.

## Ce que j'ai fait

- Un jeton caché ajouté à chaque formulaire racine, sur le modèle de la protection CSRF, vérifié à la soumission. Les formulaires GET (recherches, filtres) ne sont pas concernés.
- En cas de conflit : une erreur sur chaque champ modifié entre-temps, avec sa valeur actuelle, et une case pour enregistrer quand même. Un champ ramené à la valeur actuelle n'est plus un conflit.
- Compatible avec les LiveComponents utilisant `ComponentWithFormTrait`.
- Un événement optionnel pour compter les conflits avant d'investir dans un indicateur de présence, lui aussi disponible en option.
- Une démo Docker où deux utilisateurs éditent le même produit côte à côte, rejouée dans un navigateur sur chaque pull request.

## Résultat

Prototype publié sous licence MIT, avec un document de conception qui détaille les options écartées et les limites.
