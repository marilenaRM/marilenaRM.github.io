---
title: TurboToastBundle
summary: Des messages flash Symfony qui ne touchent pas la session, pour que les pages restent en cache chez Varnish ou un CDN.
role: Conception et développement
context: open-source
start: 2026-07-07
stack: [PHP, Symfony, Symfony UX, Turbo, Stimulus, Dagger]
visibility: public
repo: marilenaRM/turbo-toast-bundle
links:
  - label: Présentation et démo en ligne
    url: https://marilenarm.github.io/turbo-toast-demo/
  - label: Application de démo
    url: https://github.com/marilenaRM/turbo-toast-demo
featured: true
---

## Contexte

Un simple `addFlash()` ouvre la session : Symfony marque alors la réponse comme privée et un cache HTTP partagé ne la stocke plus. Sur des pages anonymes, une notification « Élément enregistré » suffit à casser le cache et à sérialiser les requêtes concurrentes derrière le verrou de session.

## Ce que j'ai fait

- Deux transports sans session : un Turbo Stream rendu dans la même réponse pour les flux AJAX, et un cookie de courte durée lu côté client après une redirection classique.
- Un trait de contrôleur (`toast()`, `deferToast()`) et une fonction Twig pour le conteneur, dont les identifiants sont injectés depuis la configuration PHP pour que le JS reste aligné sur le PHP.
- Un panneau dans le profiler Symfony.
- Une matrice CI sous Dagger qui couvre Symfony 6.4, 7.x et 8.x, Symfony UX 2 et 3, plus un passage en `--prefer-lowest`.
- Une application de démo où chaque fonctionnalité est cliquable, testée de bout en bout avec Playwright.

## Résultat

Le bundle est publié sous licence MIT. Le README dit aussi quand ne pas l'utiliser : sur des pages authentifiées, la session s'ouvre de toute façon et le gain est nul.
