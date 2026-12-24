export const langs = ['fr', 'en'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'fr';

/** `[...lang]` route param: the default language is served at the root. */
export const langParam = (lang: Lang): string | undefined => (lang === defaultLang ? undefined : lang);

/** Prefixes a root-relative path with the language segment. */
export const localePath = (lang: Lang, path = '/'): string => (lang === defaultLang ? path : `/${lang}${path}`);

export const ui = {
  fr: {
    locale: 'fr-FR',
    ogLocale: 'fr_FR',
    home: 'Accueil',
    language: 'Langue',
    seeProjects: 'Voir les projets',
    experienceTitle: 'Du support technique au backend en production',
    jobDetails: 'Voir le détail des missions',
    mapLabel: 'Les trois lignes du plan',
    lines: {
      'open-source': {
        name: 'Open source',
        title: 'Mes contributions open source',
        lead: 'Des pull requests sur des projets que d’autres maintiennent, en PHP, en Python et en documentation.',
      },
      adaptation: {
        name: 'Adaptation',
        title: 'Un nouveau domaine, presque à chaque mission',
        lead: 'Avec le conseil, je change de domaine, et souvent de stack, tous les ans ou tous les deux ans. Il me faut en général quelques semaines pour être efficace.',
      },
      product: {
        name: 'Produit et utilisateurs',
        title: 'Partir de la personne qui s’en sert',
        lead: 'Je travaille en direct avec les product managers et des interlocuteurs non techniques. Voici trois décisions qui partent du problème de l’utilisateur.',
      },
    },
    legend: {
      merged: (n: number, repos: number) => `${n} pull requests mergées, ${repos} projets`,
      pulls: (n: number, repos: number) => `${n} pull requests, ${repos} projets`,
      domains: (n: number) => `${n} domaines, de la physique aux scellés de police`,
      product: 'Le problème avant le langage',
    },
    figures: { merged: 'pull requests mergées', open: 'en revue', pulls: 'pull requests', repos: 'projets' },
    caseSteps: { seen: 'Le constat', decided: 'La décision', result: 'Pour l’utilisateur' },
    ctaTitle: 'Le parcours complet est dans mon CV',
    ctaText: 'Expériences, missions et formation, en une ou deux pages.',
    projects: 'Projets',
    pullStates: { merged: 'Mergée', open: 'En revue', closed: 'Fermée' },
    skills: 'Compétences',
    downloadCv: 'Télécharger le CV',
    allProjects: '← Tous les projets',
    present: 'aujourd’hui',
    period: 'Période',
    role: 'Rôle',
    context: 'Contexte',
    visibility: 'Visibilité',
    public: 'Public',
    private: 'Privé',
    updatedOn: 'mis à jour le',
    contexts: {
      personal: 'Personnel',
      professional: 'Professionnel',
      freelance: 'Freelance',
      'open-source': 'Open source',
    },
  },
  en: {
    locale: 'en-GB',
    ogLocale: 'en_GB',
    home: 'Home',
    language: 'Language',
    seeProjects: 'See the projects',
    experienceTitle: 'From technical sales to production backends',
    jobDetails: 'See the work in detail',
    mapLabel: 'The three lines of the map',
    lines: {
      'open-source': {
        name: 'Open source',
        title: 'My open source contributions',
        lead: 'Pull requests to projects other people maintain, in PHP, Python and documentation.',
      },
      adaptation: {
        name: 'Adaptation',
        title: 'A new domain on almost every project',
        lead: 'In consulting, I change domain, and often stack, every year or two. I’m usually productive within a few weeks.',
      },
      product: {
        name: 'Product and users',
        title: 'Starting from the person who uses it',
        lead: 'I work directly with product managers and non-technical people. Here are three decisions that start from the user’s problem.',
      },
    },
    legend: {
      merged: (n: number, repos: number) => `${n} merged pull requests, ${repos} projects`,
      pulls: (n: number, repos: number) => `${n} pull requests, ${repos} projects`,
      domains: (n: number) => `${n} domains, from physics to police evidence`,
      product: 'The problem before the language',
    },
    figures: { merged: 'merged pull requests', open: 'in review', pulls: 'pull requests', repos: 'projects' },
    caseSteps: { seen: 'What I saw', decided: 'What we changed', result: 'For the user' },
    ctaTitle: 'The full story is in my CV',
    ctaText: 'Experience, client work and education, on one or two pages.',
    projects: 'Projects',
    pullStates: { merged: 'Merged', open: 'In review', closed: 'Closed' },
    skills: 'Skills',
    downloadCv: 'Download my CV',
    allProjects: '← All projects',
    present: 'present',
    period: 'Period',
    role: 'Role',
    context: 'Context',
    visibility: 'Visibility',
    public: 'Public',
    private: 'Private',
    updatedOn: 'updated on',
    contexts: {
      personal: 'Personal',
      professional: 'Professional',
      freelance: 'Freelance',
      'open-source': 'Open source',
    },
  },
} satisfies Record<Lang, unknown>;
