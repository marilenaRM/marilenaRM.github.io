---
title: SecurityAuditBundle
summary: Une commande qui passe en revue les routes d'une application Symfony et signale celles qu'un visiteur anonyme peut atteindre.
role: Conception et développement
context: open-source
start: 2026-12-17
stack: [PHP, Symfony]
visibility: public
repo: marilenaRM/security-audit-bundle
links:
  - label: Pull request sur Symfony
    url: https://github.com/symfony/symfony/pull/69636
---

## Contexte

Les analyseurs statiques cherchent des injections et des appels dangereux, mais ils ne disent rien d'un contrôleur qu'on a oublié de protéger, ni d'une règle `access_control` qui ne correspond à aucune route.

## Ce que j'ai fait

- Une commande `security:audit` qui interroge les services de l'application (firewalls, règles `access_control`, attributs `#[IsGranted]`) au lieu de relire sa configuration.
- Des constats classés par gravité, avec en tête les routes `POST`, `PUT`, `PATCH` ou `DELETE` ouvertes à tous.
- Un mode `--probe` pour vérifier les constats sur une instance locale ou de recette. Il n'envoie que des requêtes `GET` anonymes.
- Une baseline où ranger les routes publiques assumées (la page de connexion, par exemple), pour que la CI n'échoue que sur les nouveautés.

## Résultat

Le code est sous licence MIT. Parmi les erreurs détectées, il y a le paramètre de route écrit dans une règle `access_control` (`^/{_locale}/admin`), que Symfony accepte sans rien dire : j'ai ouvert une pull request pour le déprécier.
