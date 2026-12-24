---
title: "Appli d’épargne : l’IA lit, les règles décident"
summary: "Étude de cas : aider le service client d’une appli d’épargne fictive à répondre plus vite quand un placement manque, sans laisser l’IA décider."
role: Conception et développement
context: personal
start: 2026-12-07
stack: [TypeScript, Node.js, Claude API, Docker, Vitest]
visibility: public
repo: marilenaRM/ai-test-in-app-missing-funds
---

## Contexte

C'est une étude de cas : l'entreprise, ses clients et ses données sont fictifs.

Une application permet de suivre toute son épargne au même endroit. Environ 300 fois par semaine, un client écrit parce qu'un fonds qu'il détient (un placement qui regroupe des actions ou des obligations) n'y figure pas. Son message ressemble à ceci :

> salut, vous pouvez ajouter tanagra flexible allocation i eur acc ? je le trouve pas

Une personne lit chaque message, cherche le fonds dans une base de référence, l'ajoute si besoin, puis répond. Cela prend environ 24 heures par semaine. La difficulté, c'est qu'un même fonds existe souvent en plusieurs versions, avec des frais et des prix différents. Se tromper de version, c'est afficher au client une épargne fausse.

## Ce que j'ai fait

- **L'IA lit, elle ne décide pas.** Elle repère dans le message le nom du fonds et les indices sur sa version. Elle ne voit ni les coordonnées du client ni la base de référence.
- **Des règles écrites choisissent la réponse** : ajouter le fonds, montrer au client qu'il est déjà là, refuser, ou lui poser une question. J'ai commencé par les deux premières, qui pèsent le plus dans le temps de traitement.
- **Une personne garde la main.** Un écran lui présente chaque proposition avec ce qu'il faut pour trancher et la réponse déjà rédigée. Seuls les cas dont la fiabilité a été mesurée partent sans elle.
- **Les erreurs n'ont pas toutes le même poids.** Ajouter le mauvais fonds touche tous les clients, poser une question de trop en dérange un seul. L'évaluation en tient compte.
- **Un mode d'essai** compare ce que le programme aurait fait à ce que la personne décide, avant de le laisser agir seul.

## Résultat

Sur les 30 demandes dont la bonne réponse était connue, les 30 propositions sont justes. Sur les 50 demandes du jeu d'essai, 15 sont traitées sans intervention et 35 attendent une validation. Rapporté au volume de l'étude de cas, cela représente environ 5 des 24 heures hebdomadaires.
