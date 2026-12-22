import type { Lang } from '../i18n';

export interface Contribution {
  number: number;
  summary: Record<Lang, string>;
}

// Public pull requests to projects I don't own, most recent first within each repository.
// Their state (open, merged) is fetched at build time: see `getPullRequestState()`.
export const contributions: { repo: string; pulls: Contribution[] }[] = [
  {
    repo: 'symfony/symfony',
    pulls: [
      {
        number: 69636,
        summary: {
          fr: 'Déprécier les paramètres de route comme {_locale} dans access_control et les firewalls, où ils ne sont jamais remplacés',
          en: 'Deprecate route placeholders like {_locale} in access_control and firewalls, where they are never replaced',
        },
      },
    ],
  },
  {
    repo: 'symfony/symfony-docs',
    pulls: [
      {
        number: 23713,
        summary: {
          fr: 'Documenter la dépréciation des paramètres de route dans access_control',
          en: 'Document the deprecation of route placeholders in access_control',
        },
      },
      {
        number: 23119,
        summary: {
          fr: 'Clarifier la section sur l’interface des Voters',
          en: 'Clarify the Voter interface section',
        },
      },
    ],
  },
  {
    repo: 'symfony/ai',
    pulls: [
      {
        number: 2905,
        summary: {
          fr: 'Corriger la sortie structurée quand le serializer ou property-info est désactivé',
          en: 'Fix structured output when the serializer or property-info is disabled',
        },
      },
    ],
  },
  {
    repo: 'twigphp/Twig',
    pulls: [
      {
        number: 4862,
        summary: {
          fr: 'Documenter loop.parent : boucles imbriquées et variables masquées',
          en: 'Document loop.parent: nested loops and shadowed variables',
        },
      },
    ],
  },
  {
    repo: 'pylint-dev/pylint',
    pulls: [
      {
        number: 11812,
        summary: {
          fr: 'Signaler les dépréciations de Python 3.14 que pylint ne connaissait pas encore',
          en: 'Report the Python 3.14 deprecations pylint didn’t know about yet',
        },
      },
    ],
  },
  {
    repo: 'sensiolabs/AssetMapperTypeScriptBundle',
    pulls: [
      {
        number: 68,
        summary: {
          fr: 'Ajouter la commande typescript:types:install, qui télécharge les définitions de types de l’importmap',
          en: 'Add the typescript:types:install command, which downloads the importmap’s type definitions',
        },
      },
    ],
  },
  {
    repo: 'sensiolabs/GotenbergBundle',
    pulls: [
      {
        number: 330,
        summary: {
          fr: 'Ne vérifier en CI que les liens de documentation des fichiers modifiés',
          en: 'Only check the documentation links of changed files in CI',
        },
      },
      {
        number: 320,
        summary: {
          fr: 'Relancer la vérification des liens de documentation après une erreur passagère, et ne charger chaque page qu’une fois',
          en: 'Retry the documentation link check after a transient error, and load each page only once',
        },
      },
      {
        number: 319,
        summary: {
          fr: 'Retirer tous les en-têtes hop-by-hop des réponses streamées',
          en: 'Strip all hop-by-hop headers from streamed responses',
        },
      },
      {
        number: 292,
        summary: {
          fr: 'Corriger un type incompatible entre BuilderStack et BuilderConfigurator',
          en: 'Fix a type mismatch between BuilderStack and BuilderConfigurator',
        },
      },
      {
        number: 290,
        summary: {
          fr: 'Séparer le contenu des PDF de celui des captures d’écran et déprécier les options que Gotenberg ignore',
          en: 'Split PDF content from screenshot content and deprecate the options Gotenberg ignores',
        },
      },
      {
        number: 289,
        summary: {
          fr: 'Conserver les exemples de la documentation générée quand une méthode vient de plusieurs traits',
          en: 'Keep the generated documentation’s examples when a method comes from several traits',
        },
      },
      {
        number: 267,
        summary: {
          fr: 'Corriger l’échappement des guillemets de gotenberg_font_face en contexte HTML',
          en: 'Fix the quote escaping of gotenberg_font_face in HTML context',
        },
      },
    ],
  },
];
