---
title: Fonds manquants
summary: Étude de cas AI Product Engineer, un job qui propose des décisions sur des demandes clients, un écran de revue et une évaluation chiffrée.
role: Conception et développement
context: personal
start: 2026-12-07
stack: [TypeScript, Node.js, Claude API, Docker, Vitest]
visibility: public
repo: marilenaRM/ai-test-in-app-missing-funds
---

## Contexte

Des clients signalent par message libre des fonds absents de leur contrat. Un opérateur doit identifier l'instrument exact, classe de parts comprise, puis ajouter, rapprocher, rejeter ou poser une question.

## Ce que j'ai fait

- J'ai commencé par les deux décisions qui pèsent le plus dans le temps de traitement (ajout et rapprochement), en code déterministe qui suit la politique métier.
- Le modèle ne fait que lire le texte libre et en extraire des faits, en un appel structuré mis en cache. Il ne voit ni le référentiel ni les coordonnées du client et ne décide jamais.
- Une évaluation qui pondère chaque erreur par son coût et la ventile par décision et par chemin, plus des scénarios de stress, de conflit et d'injection de prompt.
- Une approbation automatique activable paire par paire, avec un mode « shadow » pour la mesurer sur du trafic réel avant de l'activer.
- Un écran de revue pour les propositions laissées à une personne.

## Résultat

30 sur 30 sur le jeu étiqueté, et les mêmes 50 décisions sur quatre exécutions sans cache.
