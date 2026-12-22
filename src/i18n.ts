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
    about: 'À propos',
    experience: 'Parcours',
    experienceTitle: 'Du support technique au backend en production',
    ctaTitle: 'Le parcours complet est dans mon CV',
    ctaText: 'Expériences, missions et formation, en une ou deux pages.',
    featured: 'Projets phares',
    otherProjects: 'Autres projets',
    projects: 'Projets',
    contributions: 'Contributions open source',
    pullStates: { merged: 'Mergée', open: 'En revue', closed: 'Fermée' },
    skills: 'Compétences',
    projectCount: (n: number) => `${n} projet${n > 1 ? 's' : ''}`,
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
    about: 'About',
    experience: 'Experience',
    experienceTitle: 'From technical sales to production backends',
    ctaTitle: 'The full story is in my CV',
    ctaText: 'Experience, client work and education, on one or two pages.',
    featured: 'Featured projects',
    otherProjects: 'Other projects',
    projects: 'Projects',
    contributions: 'Open source contributions',
    pullStates: { merged: 'Merged', open: 'In review', closed: 'Closed' },
    skills: 'Skills',
    projectCount: (n: number) => `${n} project${n > 1 ? 's' : ''}`,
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
