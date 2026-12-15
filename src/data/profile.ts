// Texts taken verbatim from the LinkedIn profile (headline, About, Experience), FR and EN.
export const profile = {
  name: 'Marilena Ruffelaere',
  role: 'Senior Software Engineer',
  company: 'SensioLabs',
  // The rest of the LinkedIn headline, one item per "·" segment.
  headline: {
    fr: [
      'Backend et API à fort trafic, architectures event-driven, modernisation de legacy',
      'PHP/Symfony, TypeScript',
      'Développement assisté par IA, validation humaine',
      'Speaker Forum PHP 2026',
    ],
    en: [
      'Backend & APIs at scale, event-driven systems, legacy modernisation',
      'PHP/Symfony, TypeScript',
      'Human-in-the-loop AI delivery',
      'Forum PHP 2026 speaker',
    ],
  },
  // First paragraph of About: the hook, shown in the hero.
  intro: {
    fr: 'Je conçois et fais tourner des systèmes backend en production, jusqu’à 500 000 requêtes par jour, et avant d’en écrire une ligne, je vérifie qu’on s’attaque au bon problème : chez Decathlon, remettre en question une seule demande a fait baisser de 90 % les erreurs de notre API publique.',
    en: 'I build and run backend systems in production, up to 500,000 requests a day, and before I write any of it, I like to check that we’re solving the right problem: at Decathlon, questioning a single requirement cut errors on our public API by 90%.',
  },
  // Figures quoted in the LinkedIn About and Experience sections, shown as key numbers.
  metrics: [
    { value: { fr: '500 000', en: '500,000' }, label: { fr: 'requêtes par jour sur l’API publique de Decathlon', en: 'requests a day on Decathlon’s public API' } },
    { value: { fr: '−90 %', en: '−90%' }, label: { fr: 'd’erreurs après l’onboarding individuel des équipes', en: 'errors after one-to-one team onboarding' } },
    { value: { fr: '50+', en: '50+' }, label: { fr: 'consommateurs, aucune intégration cassée', en: 'consumers, no integration ever broken' } },
    { value: { fr: '< 1 h', en: '< 1 h' }, label: { fr: 'pour un audit projet, contre plusieurs jours', en: 'per project audit, down from several days' } },
  ],
  // Rest of About, in order: paragraphs, then the three achievements, then the closing paragraphs.
  about: {
    fr: {
      before: [
        'Je fais ça depuis près de 8 ans : pour Decathlon, un site de vente de pneus en ligne (flux de paiement et de commande, jusqu’à 12 000 commandes par jour), un client new-yorkais, le ministère de l’Intérieur et SensioLabs, l’entreprise à l’origine de Symfony. Avec le conseil, je change de domaine, et souvent de stack, tous les ans ou tous les deux ans. Il me faut en général quelques semaines pour être efficace, alors le langage compte moins pour moi que le problème et les gens.',
      ],
      achievementsTitle: 'Trois réalisations qui me tiennent à cœur',
      achievements: [
        'Chez Decathlon, j’ai fait tourner cette API publique pendant plus de deux ans pour plus de cinquante consommateurs, et aucune montée de version n’a cassé d’intégration. La baisse de 90 % est venue d’un onboarding individuel des équipes internes, à la place de l’inscription automatique.',
        'J’ai construit un moteur d’audit sur une quarantaine de règles PHPStan maison : un audit projet qui prenait plusieurs jours prend maintenant moins d’une heure.',
        'Mon équipe livre désormais avec le pipeline multi-agents que j’ai mis au point sur Claude Code : près de la moitié d’un backlog de 160 fonctionnalités est partie en deux mois. Des revues automatisées vérifient chaque changement, mais c’est un développeur qui décide de chaque merge. L’IA est un levier, elle ne me décharge de rien : le code livré, j’en réponds.',
      ],
      after: [
        'Communiquer, c’était mon métier avant le code. Cinq ans en avant-vente technique chez COMSOL : j’animais des séminaires et j’aidais des équipes R&D à transformer des problèmes issus de tous les domaines de la physique en modèles qui tournent. Je travaille toujours comme ça, en direct avec les product managers et des interlocuteurs non techniques, en français comme en anglais. Au Forum PHP 2026, j’ai donné un talk sur la gestion des autorisations avec les Voters Symfony.',
        'Stack à ce jour : PHP, Symfony, TypeScript/React, PostgreSQL, Kafka, RabbitMQ, Docker, Kubernetes, GCP, et Python sur un projet RAG perso. Master en ingénierie mathématique. Français et roumain langues maternelles, anglais courant.',
      ],
    },
    en: {
      before: [
        'I’ve been doing that for almost 8 years: for Decathlon, an online tyre retailer (payment and order flows, up to 12,000 orders a day), a New York client, the French Ministry of the Interior and SensioLabs, the company behind Symfony. With a new domain, and often a new stack, every year or two in consulting, the language matters less to me than the problem and the people: I’m usually productive within a few weeks.',
      ],
      achievementsTitle: 'Three things I’m proud of',
      achievements: [
        'At Decathlon, I ran that public API for more than fifty consumers over two years, and no version change ever broke an integration. The 90% drop came from replacing automatic sign-ups with one-to-one onboarding of internal teams.',
        'I built an audit engine on about 40 custom PHPStan rules: a project audit that used to take several days now takes under an hour.',
        'My team now ships through the multi-agent pipeline I set up on Claude Code, and nearly half of a 160-feature backlog went out in two months. Automated reviews check every change, but a developer makes the call on every merge. AI is leverage, never a transfer of responsibility: the code that ships is mine.',
      ],
      after: [
        'Communication was my job before code was. For five years as a technical sales engineer at COMSOL, I ran seminars and helped R&D teams turn problems from every field of physics into working models. I still work that way, directly with product managers and non-technical people, in French or English. At Forum PHP 2026, I gave a talk on authorisation with Symfony Voters.',
        'Stack so far: PHP, Symfony, TypeScript/React, PostgreSQL, Kafka, RabbitMQ, Docker, Kubernetes, GCP, and Python on a personal RAG project. MSc in Mathematical Engineering. Native French and Romanian, fluent English.',
      ],
    },
  },
  experience: [
    {
      company: 'SensioLabs',
      period: { fr: 'juin 2023 — aujourd’hui', en: 'Jun 2023 — present' },
      title: { fr: 'Consultant (Software Engineer)', en: 'Consultant (Software Engineer)' },
      summary: {
        fr: 'Missions clients et produits internes chez l’éditeur de Symfony.',
        en: 'Engineering for client engagements and internal products, at the company behind Symfony.',
      },
      items: {
        fr: [
          ['Application interne de suivi de projets, AI-first.', 'Construite avec un Product Manager dans une équipe de trois et livrée via le pipeline multi-agents que j’ai conçu : tickets et maquettes lus dans YouTrack, implémentation et tests par les agents, puis revue automatisée du code, des maquettes, du design system et de l’accessibilité. Un développeur valide avant chaque merge. Plusieurs user stories complètes par jour ; près de la moitié d’un backlog d’environ 160 fonctionnalités livrée en deux mois.'],
          ['Stealth Communications, New York.', 'Contribution à une migration d’un legacy vers une architecture hexagonale, par petites étapes et sans interruption de service. En équipe : API d’administration et back-office, recherche Meilisearch, interfaces temps réel avec Mercure. Full remote, asynchrone, en anglais.'],
          ['Moteur d’audit de qualité de code.', 'Une quarantaine de règles PHPStan sur mesure en remplacement d’une revue manuelle : un audit projet est passé de plusieurs jours à moins d’une heure, avec des livrables homogènes d’un projet à l’autre.'],
          ['Allopneus, vente de pneus en ligne.', 'Flux de paiement, de commande et de facturation pour 5 000 à 12 000 commandes par jour, avec des données financières cohérentes entre entités ; astreinte et gestion des incidents.'],
          ['Ministère de l’Intérieur.', 'Renfort sur un système de suivi des scellés de la police : corrections, export de données récurrent, tests et CI.'],
          ['Open source et conférences.', 'Auteur de TurboToastBundle ; contributions mergées sur pylint, la documentation Symfony, GotenbergBundle et Twig, pull requests en revue sur symfony/ai et AssetMapperTypeScriptBundle ; speaker au Forum PHP 2026, talk redonné au meetup PHP d’EPITECH Nancy.'],
        ],
        en: [
          ['Internal project-tracking application, AI-first.', 'Built with a Product Manager in a team of three and delivered through the multi-agent pipeline I built: tickets and mockups are read from YouTrack, agents implement and test, then automated review skills check the code, the mockups, the design system and accessibility. A developer validates before every merge. Several complete user stories a day; nearly half of a ~160-feature backlog shipped in two months.'],
          ['Stealth Communications, New York.', 'Contributed to a legacy-to-hexagonal migration, done in small steps with no downtime. With the team, developed the Admin API and back-office, Meilisearch search and real-time interfaces with Mercure. Fully remote, async, in English.'],
          ['Code-quality audit engine.', 'About 40 custom PHPStan rules that replaced a manual review: a project audit went from several days to under an hour, and deliverables became consistent from one project to the next.'],
          ['Allopneus, online tyre retailer.', 'Payment, order and invoicing flows for 5,000 to 12,000 orders a day, where financial data had to stay consistent across business units; on call and incident response.'],
          ['French Ministry of the Interior.', 'Reinforcement on a police evidence chain-of-custody system: fixes, a recurring data export, tests and CI.'],
          ['Open source & speaking.', 'Author of TurboToastBundle; merged contributions to pylint, Symfony docs, GotenbergBundle and Twig, with pull requests under review on symfony/ai and AssetMapperTypeScriptBundle; Forum PHP 2026 speaker, talk given again at the EPITECH Nancy PHP meetup.'],
        ],
      },
    },
    {
      company: 'Groupe SII',
      period: { fr: 'févr. 2019 — mars 2023', en: 'Feb 2019 — Mar 2023' },
      title: { fr: 'Consultant (Software Engineer), en mission chez Decathlon', en: 'Consultant (Software Engineer) at Decathlon' },
      summary: { fr: 'Quatre ans chez Decathlon, sur deux produits.', en: 'Four years at Decathlon, on two products.' },
      items: {
        fr: [
          ['API publique de référentiel sportif', '(Symfony, API Platform, Kafka, PostgreSQL, Kubernetes, GCP). Conçue, développée et exploitée pour plus de cinquante consommateurs internes et externes, à environ 500 000 requêtes par jour. J’ai proposé le modèle de données à partir de l’existant et du contexte utilisateur apporté par le data owner, puis nous l’avons affiné ensemble. Aucune intégration cassée par le versioning.'],
          ['L’onboarding plutôt que l’automatisation.', 'Validation automatique des abonnements remplacée par un onboarding individuel des équipes internes, et prise en charge des formats de locale réellement envoyés, avec repli sur l’anglais. 90 % d’erreurs en moins, et moins de demandes de support.'],
          ['Décider à partir des données.', 'L’usage, le taux d’erreur et la latence par consommateur remontés par la gateway Gravitee.io indiquaient quoi mettre en cache, limiter ou déprécier. Les événements de modification passaient par un pipeline Kafka avec retries et dead letters.'],
          ['Plateforme d’enquêtes collaborateurs', '(Symfony, API Platform, React). Responsable du backend complet d’un outil utilisé par environ 100 000 collaborateurs dans une cinquantaine de pays, du besoin au support utilisateurs : cycle de vie des enquêtes, droits par rôle, traductions, résultats.'],
          ['Mentorat', 'de développeurs juniors et d’alternants par la revue de code et de conception.'],
        ],
        en: [
          ['Public sports-reference API', '(Symfony, API Platform, Kafka, PostgreSQL, Kubernetes, GCP). Designed, built and run for more than fifty internal and external consumers, at around 500,000 requests a day. I proposed the data model from the existing system and the user context brought by the data owner, then we refined it together. No integration broken by versioning.'],
          ['Onboarding over automation.', 'Automatic subscription approval replaced with one-to-one onboarding of internal teams, and the locale formats consumers actually sent accepted, with an English fallback. 90% fewer errors, and fewer support requests.'],
          ['Decisions from data.', 'Per-consumer usage, error rates and latency from the Gravitee.io gateway showed what to cache, rate-limit or deprecate. Change events went through a Kafka pipeline with retries and dead letters.'],
          ['Employee-survey platform', '(Symfony, API Platform, React). I owned the complete backend of a tool used by about 100,000 employees in some 50 countries, from requirements to user support: survey lifecycle, role-based access, translations, results.'],
          ['Mentoring', 'junior developers and apprentices through code and design review.'],
        ],
      },
    },
    {
      company: 'Argor le Marché d’Or',
      period: { fr: '2012 — 2016', en: '2012 — 2016' },
      title: { fr: 'Responsable de magasin', en: 'Store Manager' },
      summary: {
        fr: 'Achat et vente de bijoux d’occasion, métaux précieux et produits de luxe. Gestion du stock, des ventes et des négociations.',
        en: 'Buying and selling second-hand jewellery, precious metals and luxury goods. Stock, sales and negotiations.',
      },
      items: { fr: [], en: [] },
    },
    {
      company: 'COMSOL',
      period: { fr: '2007 — 2012', en: '2007 — 2012' },
      title: { fr: 'Ingénieur technico-commercial', en: 'Technical Sales Engineer' },
      summary: {
        fr: 'Chez COMSOL France, à Grenoble. Support technique, séminaires et formations COMSOL Multiphysics pour des équipes R&D industrielles et académiques du monde entier. Modélisation de problèmes clients dans tous les domaines de la physique, recueil des besoins et qualification d’opportunités.',
        en: 'At COMSOL France, Grenoble. Technical support, seminars and COMSOL Multiphysics training for industrial and academic R&D teams worldwide. Modelling customer problems from every field of physics, gathering requirements and qualifying opportunities.',
      },
      items: { fr: [], en: [] },
    },
  ],
  // Public, checkable facts, rendered as the hero's code snippet: one method call per fact.
  facts: [
    { method: 'talks', comment: { fr: 'Forum PHP 2026 · les Voters de Symfony', en: 'Forum PHP 2026 · Symfony Voters' } },
    { method: 'openSource', comment: { fr: 'TurboToastBundle, Twig, GotenbergBundle', en: 'TurboToastBundle, Twig, GotenbergBundle' } },
    { method: 'scale', comment: { fr: 'jusqu’à 500 000 requêtes par jour', en: 'up to 500,000 requests a day' } },
  ],
  // Contact links. Add e.g. { label: 'LinkedIn', url: '…' } or { label: 'E-mail', url: 'mailto:…' }.
  links: [
    { label: 'GitHub', url: 'https://github.com/marilenaRM' },
  ],
};
