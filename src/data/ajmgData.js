export const ASSOCIATION = {
  abbr: "AJMG",
  name: "Amical pour une Jeunesse Meilleure à Gao",
  motto: "Un Peuple • Un But • Une Foi",
  law: "Loi N°04-038/AN du 05 Août 2004",
  nature: "Association apolitique et à but non lucratif",
  duration: "Durée indéterminée",
  createdAt: "27 Février 2023",
  agHours: "9h00 à 12h30",
  address: "Gao / Château Secteur IV",
  commune: "Commune Urbaine de Gao, Cercle & Région de Gao",
  country: "République du Mali",
  email: "amicaljmg@gmail.com",
  phones: [
    { display: "76 60 05 78", href: "tel:+22376600578" },
    { display: "78 19 61 41", href: "tel:+22378196141" },
    { display: "90 54 29 73", href: "tel:+22390542973" },
  ],
  fees: {
    adhesion: "1 000 FCFA",
    monthly: "500 FCFA",
  },
  preamble:
    "Conscient que tout développement n'est possible que par l'aide et l'union, conscient de la pauvreté et des défis liés au développement pour apporter son appui au développement harmonieux, nous jeunes décidons de créer conformément aux dispositions pertinentes de la loi sur les associations en République du Mali.",
  vision:
    "Organiser les membres afin qu'ils assurent leur auto-développement et lutter pour la paix et l'entente entre les membres et les communautés.",
};

export const OBJECTIVES = [
  {
    num: "01",
    title: "Cultiver la paix",
    desc: "Ancrer la culture de la paix et du dialogue constructif au cœur de la vie citoyenne à Gao.",
  },
  {
    num: "02",
    title: "Entente intercommunautaire",
    desc: "Favoriser l'entente et le vivre-ensemble harmonieux entre toutes les communautés du territoire.",
  },
  {
    num: "03",
    title: "Développement du territoire",
    desc: "Contribuer concrètement au progrès local par des actions de développement durables.",
  },
  {
    num: "04",
    title: "Services sociaux de base",
    desc: "Favoriser l'accès des populations aux services sociaux essentiels et améliorer le quotidien.",
  },
  {
    num: "05",
    title: "Cohésion interne",
    desc: "Renforcer l'entente, la fraternité et la cohésion sociale entre tous les membres de l'AJMG.",
  },
  {
    num: "06",
    title: "Jeunes & Femmes",
    desc: "Coordonner et soutenir les activités économiques des jeunes et des femmes de la commune de Gao.",
  },
  {
    num: "07",
    title: "Culture & Pédagogie",
    desc: "Renforcer les activités socioculturelles, éducatives, formatrices et sportives pour la jeunesse.",
  },
];

export const ACTIONS = [
  {
    id: "salubrite",
    tag: "Environnement & Cadre de vie",
    title: "Journées de salubrité urbaine",
    desc: "Organisation de campagnes citoyennes de nettoyage et d'assainissement dans les quartiers de Gao pour un cadre de vie sain.",
    iconName: "Sparkles",
    image: "/images/action-salubrite.jpg",
    imageAlt: "Jeunes volontaires à Gao lors d'une journée de salubrité urbaine",
  },
  {
    id: "filles-ecole",
    tag: "Éducation & Égalité",
    title: "Maintien des filles à l'école",
    desc: "Actions de sensibilisation auprès des familles et des établissements scolaires pour lutter contre le décrochage scolaire des jeunes filles.",
    iconName: "GraduationCap",
    image: "/images/action-filles-ecole.jpg",
    imageAlt: "Jeunes élèves filles étudiant ensemble à l'école à Gao",
  },
  {
    id: "prevention-drogue",
    tag: "Santé & Jeunesse",
    title: "Prévention contre les stupéfiants",
    desc: "Conférences publiques et causeries éducatives sur les dangers des drogues et stupéfiants qui fragilisent la jeunesse.",
    iconName: "ShieldAlert",
    image: "/images/action-prevention-drogue.jpg",
    imageAlt: "Causerie éducative et sensibilisation des jeunes à Gao",
  },
  {
    id: "solidarite",
    tag: "Action humanitaire",
    title: "Dons aux réfugiés et démunis",
    desc: "Collectes de solidarité et appui matériel en faveur des personnes démunies, des familles vulnérables et des déplacés/réfugiés.",
    iconName: "HeartHandshake",
    image: "/images/action-solidarite.jpg",
    imageAlt: "Distribution de dons et solidarité communautaire à Gao",
  },
  {
    id: "culture-sport",
    tag: "Patrimoine & Sport",
    title: "Valorisation culturelle de Gao",
    desc: "Mise en valeur des richesses du patrimoine culturel des populations de Gao, couplée à des initiatives éducatives et sportives.",
    iconName: "Landmark",
    image: "/images/action-culture-sport.jpg",
    imageAlt: "Activités culturelles et sportives des jeunes à Gao",
  },
  {
    id: "agr",
    tag: "Autonomisation économique",
    title: "Activités génératrices de revenus",
    desc: "Conception de projets locaux et recherche de partenaires institutionnels pour réduire les inégalités et soutenir jeunes et femmes.",
    iconName: "Briefcase",
    image: "/images/action-agr.jpg",
    imageAlt: "Coopérative locale et activités économiques des jeunes et femmes à Gao",
  },
];

export const GOVERNANCE_ORGANS = [
  {
    title: "Assemblée Générale (AG)",
    frequency: "1 fois / mois (ordinaire)",
    summary:
      "Organe suprême de décision réunissant l'ensemble des membres. Elle approuve les orientations, vote les sanctions graves (suspension/exclusion) et reçoit le rapport de gestion.",
  },
  {
    title: "Comité de Gestion (CG)",
    frequency: "Mandat de 2 ans • Réunion mensuelle",
    summary:
      "Organe exécutif élu en AG (président rééligible après 2 ans). Il exécute la politique générale, prépare les programmes d'activités et représente l'AJMG devant les institutions.",
  },
  {
    title: "Commission de Contrôle (CC)",
    frequency: "2 membres élus pour 2 ans",
    summary:
      "Dirigée par le Commissaire aux comptes, elle vérifie les comptes, assure le contrôle interne, contrôle les procédures et présente un rapport de moralité financière à l'AG.",
  },
];

export const MEMBERS = [
  { id: 1, name: "Ahamadou Idrissa", role: "Président", group: "presidence", isBureau: true },
  { id: 2, name: "Mohamed Dicko", role: "Vice-président", group: "presidence", isBureau: true },
  { id: 3, name: "Kadiatou Coulibaly", role: "Secrétaire Générale", group: "secretariat", isBureau: true },
  { id: 4, name: "Abdoul Nasser Dicko", role: "Secrétaire Administratif", group: "secretariat", isBureau: true },
  { id: 5, name: "Zan Togola", role: "Secrétaire Adm. Adjoint", group: "secretariat", isBureau: true },
  { id: 6, name: "Ramla Touré", role: "S. Chargée de la Communication", group: "comm-org", isBureau: true },
  { id: 7, name: "Barazi Abacar", role: "S. Communication Adjoint", group: "comm-org", isBureau: true },
  { id: 8, name: "Tinalher Dicko", role: "Secrétaire à l'Organisation", group: "comm-org", isBureau: true },
  { id: 9, name: "Ibrahim Sadou", role: "S. Organisation Adjoint", group: "comm-org", isBureau: true },
  { id: 10, name: "Mohamed Souma", role: "S. Développement & Culture", group: "dev-conflits", isBureau: true },
  { id: 11, name: "Mohamed Ibrahim", role: "Adj. S. Développement & Culture", group: "dev-conflits", isBureau: true },
  { id: 12, name: "Habib Abdoulhamid", role: "Trésorier Général", group: "finances", isBureau: true },
  { id: 13, name: "Hawa Hachimi", role: "Adjointe Trésorier", group: "finances", isBureau: true },
  { id: 14, name: "Aminata Adama", role: "Commissaire aux Comptes", group: "finances", isBureau: true },
  { id: 15, name: "Boubacar Nouhou", role: "Adj. Commissaire aux Comptes", group: "finances", isBureau: true },
  { id: 16, name: "Mohamed Agaly", role: "Secrétaire aux Conflits", group: "dev-conflits", isBureau: true },
  { id: 17, name: "Mohamed Abdourazack", role: "Adj. Secrétaire aux Conflits", group: "dev-conflits", isBureau: true },
  { id: 18, name: "Fatoumata AbdoulKarim", role: "Membre fondateur", group: "fondateur", isBureau: false },
  { id: 19, name: "Alhousseiny Mahamane", role: "Membre fondateur", group: "fondateur", isBureau: false },
  { id: 20, name: "Aissata Mawiatou", role: "Membre fondateur", group: "fondateur", isBureau: false },
  { id: 21, name: "Habiboulaye Maiga", role: "Membre fondateur", group: "fondateur", isBureau: false },
  { id: 22, name: "Idrissa Diabaté", role: "Membre fondateur", group: "fondateur", isBureau: false },
];

export const OFFICIAL_DOCUMENTS = [
  {
    id: "statuts",
    title: "Statuts de l'Association (Chapitres I à VI)",
    subtitle: "Adoptés à Gao le 27 Février 2023",
    sections: [
      {
        heading: "Chapitre I — Création, Dénomination, Durée, Siège & Adhésion",
        points: [
          "Art. 1 : Association apolitique et à but non lucratif créée conformément à la loi N°04-038/AN du 05 Août 2004.",
          "Art. 2–4 : Dénommée « AMICAL POUR UNE JEUNESSE MEILLEURE A GAO (AJMG) », durée indéterminée, siège à Gao / Secteur IV.",
          "Art. 5 : Ouverte aux personnes physiques et morales, soumise au paiement d'une cotisation mensuelle de 500 FCFA.",
        ],
      },
      {
        heading: "Chapitre II & III — Vision, Objectifs & Organes",
        points: [
          "Art. 6–7 : Auto-développement des membres, paix, entente communautaire, accès aux services sociaux de base, appui aux jeunes et femmes, activités socioculturelles et pédagogiques.",
          "Art. 9–12 : Gouvernance assurée par un Comité de Gestion (mandat 2 ans) et une Commission de Contrôle (2 membres élus pour 2 ans dirigés par un commissaire aux comptes).",
        ],
      },
      {
        heading: "Chapitre IV à VI — Discipline, Ressources & Dispositions",
        points: [
          "Art. 13 : Sanctions graduées en cas d'indiscipline : avertissement, blâme (CG) et suspension (AG sur proposition du président).",
          "Art. 14 : Ressources issues des cotisations des membres, contributions des partenaires, dons et legs, gérées selon un manuel administratif et financier.",
          "Art. 15 : Statuts complétés par le règlement intérieur, modifiables uniquement en Assemblée Générale.",
        ],
      },
    ],
  },
  {
    id: "reglement",
    title: "Règlement Intérieur (Titres 1 à 3)",
    subtitle: "Signé par Ahamadou Idrissa (Président) & Zan Togola (Secrétaire de séance)",
    sections: [
      {
        heading: "Titre 1 — Attributions des membres du Bureau",
        points: [
          "Président : Représente l'association devant les tiers, convoque et préside les réunions, ordonne le budget, cosigne les chèques.",
          "Secrétaire Général : Appuie et supplée le président, rédige et diffuse rapports, avis et PV, coordonne les commissions de travail.",
          "Trésorier : Gère les fonds et biens, cosigne les chèques, établit les rapports financiers et budgets.",
          "Secrétaire au Développement & Culture : Identifie les contraintes de développement, initie des AGR et valorise le patrimoine culturel de Gao.",
          "Secrétaire à la Communication & Organisation : Organise les AG/réunions et renforce l'image de l'AJMG.",
        ],
      },
      {
        heading: "Titre 2 & 3 — Réunions, Qualité de membre & Sanctions",
        points: [
          "AG ordinaire mensuelle (avis envoyé au moins 3 jours avant) ; AG extraordinaire en cas d'urgence.",
          "Perte de qualité : démission écrite (sans remboursement), non-paiement des cotisations pendant 3 mois, ou non-respect des objectifs.",
          "Modification du règlement intérieur uniquement par décision de l'AG prise aux 2/3 des membres.",
        ],
      },
    ],
  },
  {
    id: "pv",
    title: "Procès-Verbal d'Assemblée Générale Constitutive",
    subtitle: "Séance du 27 Février 2023 • 9h00 à 12h30 à Gao",
    sections: [
      {
        heading: "Déroulement & Résolutions adoptées à l'unanimité",
        points: [
          "Présidence de séance : M. Ahamadou Idrissa ; Secrétariat de séance : M. Zan Togola.",
          "Élection à main levée à l'unanimité du Bureau Exécutif et des membres fondateurs (22 membres).",
          "Adoption unanime des Statuts et du Règlement Intérieur après lecture et amendements.",
          "Fixation des cotisations : 1 000 FCFA de frais d'adhésion et 500 FCFA de cotisation mensuelle.",
          "Clôture à 12h30 avec appel du Président à la transparence, au courage et à la persévérance.",
        ],
      },
    ],
  },
  {
    id: "prefet",
    title: "Déclaration d'Intention & Demande de Reconnaissance",
    subtitle: "Adressée à Monsieur le Préfet de Gao • 27 Février 2023",
    sections: [
      {
        heading: "Engagement institutionnel et programme d'activités",
        points: [
          "Déclaration officielle de création conformément à la loi N°04-038/AN du 05/08/2004, signée par le Secrétaire Administratif, le Trésorier Général et le Président.",
          "Demande de reconnaissance formelle auprès du Préfet afin d'exercer légalement les activités socio-éducatives et culturelles.",
          "Activités déclarées : journées de salubrité, sensibilisations sur le maintien des filles à l'école, conférences sur les stupéfiants et drogues, dons aux réfugiés et personnes démunies.",
        ],
      },
    ],
  },
];
