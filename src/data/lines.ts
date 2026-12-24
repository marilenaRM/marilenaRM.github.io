import type { Lang } from '../i18n';

type Text = Record<Lang, string>;

/** The three lines of the home page map, in order. Each one is also a section of the page. */
export const lineIds = ['open-source', 'adaptation', 'product'] as const;
export type LineId = (typeof lineIds)[number];

// Domains worked in, oldest first. Facts come from the experience section of `profile.ts`.
export const domains: { domain: Text; where: string; period?: string; change: Text; stack: string[] }[] = [
  {
    domain: { fr: 'Physique et simulation', en: 'Physics and simulation' },
    where: 'COMSOL',
    period: '2007 – 2012',
    change: {
      fr: 'Transformer les problèmes d’équipes R&D en modèles qui tournent, et leur apprendre à s’en servir.',
      en: 'Turning R&D teams’ problems into working models, and teaching them how to use them.',
    },
    stack: ['COMSOL Multiphysics'],
  },
  {
    domain: { fr: 'Bijoux et métaux précieux', en: 'Jewellery and precious metals' },
    where: 'Argor le Marché d’Or',
    period: '2012 – 2016',
    change: {
      fr: 'Tenir un magasin : le stock, les ventes et la négociation, face au client.',
      en: 'Running a shop: stock, sales and negotiation, face to face with customers.',
    },
    stack: [],
  },
  {
    domain: { fr: 'Référentiel sportif', en: 'Sports reference data' },
    where: 'Decathlon',
    period: '2019 – 2023',
    change: {
      fr: 'Une API publique à concevoir puis à exploiter, avec des consommateurs internes et externes.',
      en: 'A public API to design, then run, for internal and external consumers.',
    },
    stack: ['Symfony', 'API Platform', 'Kafka', 'PostgreSQL', 'Kubernetes', 'GCP'],
  },
  {
    domain: { fr: 'Enquêtes auprès des salariés', en: 'Employee surveys' },
    where: 'Decathlon',
    period: '2019 – 2023',
    change: {
      fr: 'Un outil interne traduit et ouvert dans une cinquantaine de pays, du besoin au support.',
      en: 'An internal tool, translated and open in some 50 countries, from requirements to support.',
    },
    stack: ['Symfony', 'API Platform', 'React'],
  },
  {
    domain: { fr: 'Paiement et commandes', en: 'Payments and orders' },
    where: 'Allopneus',
    change: {
      fr: 'Des données financières qui doivent rester cohérentes entre entités, et l’astreinte.',
      en: 'Financial data that has to stay consistent across business units, and being on call.',
    },
    stack: ['Symfony', 'TypeScript', 'React', 'GraphQL', 'RabbitMQ'],
  },
  {
    domain: { fr: 'Migration d’un legacy, à New York', en: 'A legacy migration, in New York' },
    where: 'Stealth Communications',
    change: {
      fr: 'Une architecture hexagonale par petites étapes, à distance, en asynchrone et en anglais.',
      en: 'A hexagonal architecture in small steps, fully remote, async and in English.',
    },
    stack: ['Symfony', 'PostgreSQL', 'Meilisearch', 'Mercure'],
  },
  {
    domain: { fr: 'Scellés de police', en: 'Police evidence' },
    where: 'Ministère de l’Intérieur',
    change: {
      fr: 'Rejoindre une équipe en place : corrections, export de données, tests et CI.',
      en: 'Joining an existing team: fixes, a data export, tests and CI.',
    },
    stack: ['PHPUnit'],
  },
  {
    domain: { fr: 'Suivi de projets, AI-first', en: 'Project tracking, AI-first' },
    where: 'SensioLabs',
    change: {
      fr: 'Changer de façon de livrer : des agents implémentent et testent, un développeur valide chaque merge.',
      en: 'A new way to ship: agents implement and test, a developer validates every merge.',
    },
    stack: ['Symfony UX', 'Playwright', 'Claude Code', 'YouTrack'],
  },
];

// Decisions that started from a user, told in three stops. `slug` links to a project page.
export const cases: { title: Text; slug?: string; seen: Text; decided: Text; result: Text; figure?: Text }[] = [
  {
    title: { fr: 'Les données sur les sports de Decathlon', en: 'Decathlon’s sports data' },
    seen: {
      fr: 'Plus de cinquante équipes, internes et externes, branchaient leurs applications sur ces données, par une API publique. L’inscription était automatique, mais le suivi des appels montrait trop d’erreurs.',
      en: 'More than fifty teams, internal and external, plugged their applications into this data, through a public API. Sign-up was automatic, but call monitoring showed too many errors.',
    },
    decided: {
      fr: 'Remplacer l’inscription automatique par un accompagnement, une équipe interne à la fois. Et adapter l’API à leur façon d’indiquer la langue, au lieu de renvoyer une erreur.',
      en: 'Replace automatic sign-up with personal support, one internal team at a time. And adapt the API to the way they specified the language, instead of returning an error.',
    },
    result: { fr: 'd’erreurs, et moins de demandes de support.', en: 'errors, and fewer support requests.' },
    figure: { fr: '−90 %', en: '−90%' },
  },
  {
    title: { fr: 'lock-form', en: 'lock-form' },
    slug: 'lock-form',
    seen: {
      fr: 'Deux personnes modifient la même fiche. La seconde à enregistrer écrase le travail de la première sans le savoir.',
      en: 'Two people edit the same record. Whoever saves second overwrites the other’s work without knowing.',
    },
    decided: {
      fr: 'Prévenir au moment d’enregistrer, champ par champ, avec la valeur actuelle sous les yeux.',
      en: 'Warn at the moment of saving, field by field, with the current value in view.',
    },
    result: {
      fr: 'La personne choisit en connaissance de cause. L’idée est aussi proposée à Symfony dans une RFC.',
      en: 'People decide knowing what changed. The idea is also proposed to Symfony in an RFC.',
    },
  },
  {
    title: { fr: 'Le service client d’une appli d’épargne (étude de cas)', en: 'Customer support for a savings app (case study)' },
    slug: 'ai-test-in-app-missing-funds',
    seen: {
      fr: 'Dans une appli fictive de suivi d’épargne, des clients écrivent parce qu’un de leurs placements n’y figure pas. Une personne lit chaque message, cherche le bon produit et répond : environ 24 heures de travail par semaine.',
      en: 'In a fictional app for tracking savings, customers write in because one of their investments isn’t listed. Someone reads each message, looks up the right product and replies: about 24 hours of work a week.',
    },
    decided: {
      fr: 'Confier à l’IA la lecture des messages, et rien d’autre. Ce sont des règles écrites, donc vérifiables, qui proposent la réponse.',
      en: 'Let AI read the messages, and nothing else. Written rules, which can be checked, propose the answer.',
    },
    result: {
      fr: 'Les cas sûrs partent tout seuls. Pour les autres, une personne valide une réponse déjà préparée, et le client ne reçoit pas de réponse au hasard.',
      en: 'Safe cases go out on their own. For the rest, a person approves an answer that is already prepared, and customers don’t get a guess.',
    },
  },
];

// ---------- Map drawing ----------

export interface Station {
  x: number;
  y: number;
  name: string | Text;
  /** Side of the dot the label sits on. */
  side: 'top' | 'bottom' | 'left' | 'right' | 'bottom-right';
  /** Where two lines meet: drawn larger. */
  hub?: boolean;
}

export interface MapDrawing {
  width: number;
  height: number;
  paths: Record<LineId, string>;
  stations: Station[];
}

const savings: Text = { fr: 'Appli d’épargne', en: 'Savings app' };
const surveys: Text = { fr: 'Enquêtes', en: 'Surveys' };
const tracking: Text = { fr: 'Suivi de projets', en: 'Project tracking' };
const ministry: Text = { fr: 'Intérieur', en: 'Ministry' };

export const wideMap: MapDrawing = {
  width: 1200,
  height: 500,
  paths: {
    'open-source': 'M480 50 H620 L720 150 V410 L760 450 H1150',
    adaptation: 'M60 90 H290 L420 220 H850 L920 150 H1150',
    product: 'M420 50 V290 L500 370 H1130',
  },
  stations: [
    { x: 60, y: 90, name: 'COMSOL', side: 'bottom' },
    { x: 220, y: 90, name: 'Argor', side: 'bottom' },
    { x: 420, y: 220, name: 'Decathlon', side: 'left', hub: true },
    { x: 720, y: 220, name: 'SensioLabs', side: 'bottom-right', hub: true },
    { x: 930, y: 150, name: 'Allopneus', side: 'top' },
    { x: 1040, y: 150, name: 'New York', side: 'bottom' },
    { x: 1150, y: 150, name: ministry, side: 'top' },
    { x: 480, y: 50, name: 'pylint', side: 'bottom' },
    { x: 600, y: 50, name: 'Twig', side: 'bottom' },
    { x: 720, y: 295, name: 'GotenbergBundle', side: 'right' },
    { x: 720, y: 370, name: 'lock-form', side: 'bottom-right', hub: true },
    { x: 830, y: 450, name: 'Symfony AI', side: 'bottom' },
    { x: 990, y: 450, name: 'Symfony Docs', side: 'bottom' },
    { x: 1150, y: 450, name: 'Symfony', side: 'bottom' },
    { x: 420, y: 50, name: 'Support', side: 'left' },
    { x: 540, y: 370, name: surveys, side: 'top' },
    { x: 930, y: 370, name: savings, side: 'top' },
    { x: 1130, y: 370, name: tracking, side: 'top' },
  ],
};

export const narrowMap: MapDrawing = {
  width: 360,
  height: 470,
  paths: {
    'open-source': 'M180 30 V130 L250 200 V440',
    adaptation: 'M30 30 V130 L100 200 H250 L330 120 V40',
    product: 'M100 200 V310 L170 380 H325',
  },
  stations: [
    { x: 30, y: 30, name: 'COMSOL', side: 'right' },
    { x: 30, y: 100, name: 'Argor', side: 'right' },
    { x: 100, y: 200, name: 'Decathlon', side: 'left', hub: true },
    { x: 250, y: 200, name: 'SensioLabs', side: 'right', hub: true },
    { x: 330, y: 40, name: 'New York', side: 'left' },
    { x: 330, y: 100, name: 'Allopneus', side: 'left' },
    { x: 180, y: 30, name: 'pylint', side: 'right' },
    { x: 180, y: 90, name: 'Twig', side: 'left' },
    { x: 250, y: 295, name: 'Gotenberg', side: 'right' },
    { x: 250, y: 380, name: 'lock-form', side: 'bottom-right', hub: true },
    { x: 250, y: 440, name: 'Symfony', side: 'right' },
    { x: 180, y: 380, name: savings, side: 'bottom' },
    { x: 325, y: 380, name: surveys, side: 'top' },
  ],
};
