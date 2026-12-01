import type {
  ContactLinks,
  ProfileData,
  QuickAccessCard,
  TimelineItem,
  ToolTag,
} from '../types/portfolio';

export const CONTACT_LINKS: ContactLinks = {
  email: 'deniz233@outlook.fr',
  linkedinUrl: 'https://www.linkedin.com/in/deniz-yalcinkaya/',
  githubUrl: 'https://github.com/deniz-yalcinkaya',
  cvUrl: './docs/CV_YALCINKAYA_Deniz.pdf',
  cvDownloadName: 'CV_YALCINKAYA_Deniz.pdf',
};

export const PROFILE_DATA: ProfileData = {
  fullName: 'YALCINKAYA Deniz',
  firstName: 'Deniz',
  lastName: 'YALCINKAYA',
  age: 20,
  headline: 'Apprenti Technicien Électronique & Automatisme · Naval Group Toulon',
  formation: 'BUT 3 Génie Électrique et Informatique Industrielle (GEII)',
  parcours: 'Parcours Automatisme et Informatique Industrielle (AII)',
  school: 'IUT de Toulon (Campus de La Garde, 2024–2027)',
  period: '2024–2027',
  alternance: {
    company: 'Naval Group — Site de Toulon (Base navale de Toulon)',
    site: 'Site de Toulon · Base navale de Toulon',
    department:
      'Département 2EA (Production Électricité, Électronique et Automatisme)',
    service:
      'Service Électronique Système de Plateforme (MCO Bâtiments de surface & Sous-marins)',
    scope:
      'Maintien en Condition Opérationnelle (AT Intermédiaire, AT Majeur, Avarie hors AT, IE/IEI) — Interventions à bord et en atelier',
  },
  supervision: {
    companyTutor: 'M. Christophe MEISSONIER',
    universityTutor: 'Mme Sylvia LE BEUX',
  },
  objective:
    "Concevoir, intégrer, diagnostiquer et maintenir des systèmes électroniques, automatisés et de supervision industrielle à haute criticité (naval de défense, énergie, systèmes embarqués), avec une autonomie opérationnelle complète du prototype jusqu'à la mise en service à bord ou en atelier.",
  highlights: [
    'Alternance Naval Group Toulon : interventions bord & atelier sur bâtiments de surface (FDI, FLF Aconit, CMT Andromède) et sous-marins (SNA type Rubis)',
    'Double compétence électronique embarquée / automatisme industriel & supervision IoT (KiCad, LabView, ESP32, Shelly EM)',
    'Culture essais, sécurité électrique et traçabilité rigoureuse de la conception jusqu’au MCO',
  ],
  certifications: [
    "Habilitation électrique BR (chargé d'interventions générales, 2025)",
    'Concours régional WorldSkills Électronique',
    'BDE GEII La Garde (pôle événementiel)',
  ],
  languages: ['Bilingue Turc-Français', 'Anglais technique'],
  mobility: 'Permis B & Permis Côtier',
  geiiLogoUrl: './images/logogeii.png',
};

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'bac-sti2d',
    period: '2024',
    title: 'Baccalauréat STI2D — Option SIN',
    organization: 'Lycée Paul Langevin',
    location: 'La Seyne-sur-Mer',
    description:
      "Acquisition des bases en Systèmes d'Information et Numérique, prototypage électronique et algorithmique embarquée.",
    badge: 'Formation initiale',
  },
  {
    id: 'but1-geii',
    period: '2024–2025',
    title: 'BUT 1 GEII — Socle Électronique & Automatisme',
    organization: 'IUT de Toulon · Campus de La Garde',
    location: 'La Garde',
    description:
      'Premières SAÉ complètes (SmartLight sous KiCad, maquette domotique automate, robot détecteur IR & filtre de Rauch), habilitation électrique BR et WorldSkills Électronique.',
    badge: 'BUT 1 validé',
  },
  {
    id: 'but2-alternance',
    period: '2025–2026',
    title: 'BUT 2 GEII (AII) & Alternance Naval Group',
    organization: 'Naval Group · Département 2EA (Base navale de Toulon)',
    location: 'Toulon',
    description:
      'MCO bâtiments de surface & sous-marins (FDI, FLF Aconit, CMT Andromède, SNA Rubis) : banc de régulation de température, essais GCF 64 kVA, maintenance préventive/corrective et supervision Shelly EM / LabView.',
    badge: 'Alternance Naval Group',
  },
  {
    id: 'but3-objectif',
    period: '2026–2027',
    title: 'BUT 3 GEII (AII) — Montée en autonomie Niveau 3 / Niveau 2',
    organization: 'IUT de Toulon & Naval Group Toulon',
    location: 'La Garde & Toulon',
    description:
      'Validation des compétences terminales (Concevoir & Vérifier Niv. 3, Maintenir & Intégrer Niv. 2) et consolidation de la synergie IoT / énergie / systèmes critiques.',
    badge: 'En cours',
  },
];

export const QUICK_ACCESS_CARDS: QuickAccessCard[] = [
  {
    id: 'qa-naval',
    title: 'Missions Naval Group',
    subtitle: 'MCO Défense & Bancs d’essai',
    description:
      'Banc de régulation de température FDI, essais Groupe Convertisseur Force sur SNA Rubis, maintenance et diagnostic sur CMT Andromède et FLF Aconit.',
    route: 'projets',
    categoryFilter: 'naval',
    metric: '3 missions majeures',
  },
  {
    id: 'qa-sae',
    title: 'SAÉ BUT 1 & BUT 2',
    subtitle: 'De KiCad à LabView & Shelly EM',
    description:
      '5 projets académiques structurés : SmartLight, Maquette Domotique, Robot IR & Filtre de Rauch, Ventilateur industriel et Supervision énergétique.',
    route: 'projets',
    categoryFilter: 'sae',
    metric: '5 SAÉ documentées',
  },
  {
    id: 'qa-competences',
    title: 'Référentiel BUT GEII',
    subtitle: '16 fiches AC · Preuves & Axes',
    description:
      'Exploration interactive des blocs Concevoir, Vérifier, Maintenir et Intégrer (BUT 1/2 validés + cible BUT 3) reliés aux preuves terrain.',
    route: 'competences',
    metric: '16 AC validés',
  },
  {
    id: 'qa-perso',
    title: 'Projets Perso · Solaire & ESP32',
    subtitle: 'ESP32 · Impression 3D · 3 kW',
    description:
      'Centrale photovoltaïque 3 kW en autoconsommation, boîtier de protection solaire, Shelly EM à 2 pinces et afficheur numérique ESP32 imprimé en 3D.',
    route: 'projets-perso',
    metric: 'Écosystème 3 kW',
  },
];

export const TOOL_TAGS: ToolTag[] = [
  {
    id: 'kicad-pcb',
    label: 'KiCad / PCB',
    category: 'Conception Électronique',
    description:
      'Saisie de schéma, routage multicouche, génération des fichiers Gerber, sécurisation par fusible et intervention sur cartes électroniques.',
    projectIds: ['sae-smartlight', 'sae-ventilateur', 'naval-cmt-andromede'],
    acCodes: ['AC11.01', 'AC11.02', 'AC11.03', 'AC21.02', 'AC23.02'],
  },
  {
    id: 'labview',
    label: 'LabView',
    category: 'Supervision & Acquisition',
    description:
      'Développement de VI d’acquisition HTTP, décodage JSON/trames et indicateurs numériques temps réel.',
    projectIds: ['sae-shelly-em'],
    acCodes: ['AC23.04', 'AC24.02'],
  },
  {
    id: 'esp32-arduino',
    label: 'ESP32 / Arduino',
    category: 'Systèmes Embarqués',
    description:
      'Microcontrôleurs Wi-Fi/IoT, lecture de capteurs IR/énergie, pilotage d’afficheurs embarqués et logique temps réel.',
    projectIds: ['sae-smartlight', 'sae-robot-rauch', 'perso-afficheur-esp32'],
    acCodes: ['AC11.02', 'AC12.02', 'AC21.01', 'AC22.01', 'AC24.02'],
  },
  {
    id: 'c-cpp',
    label: 'C / C++',
    category: 'Programmation Embarquée',
    description:
      'Programmation structurée sur microcontrôleurs, traitement de capteurs, requêtes réseau et automatismes embarqués.',
    projectIds: ['sae-smartlight', 'sae-robot-rauch', 'perso-afficheur-esp32'],
    acCodes: ['AC11.02', 'AC12.02', 'AC21.01'],
  },
  {
    id: 'automates',
    label: 'Automates',
    category: 'Automatisme Industriel',
    description:
      'Tests de signaux TOR et analogiques (PT100), mise en œuvre UniLogic/UniStream et diagnostic de chaînes automatisées navales.',
    projectIds: ['sae-domotique', 'naval-cmt-andromede'],
    acCodes: ['AC12.01', 'AC23.03'],
  },
  {
    id: 'shelly-em',
    label: 'Shelly EM',
    category: 'Comptage Énergétique & IoT',
    description:
      'Installation de pinces ampèremétriques double voie, configuration réseau et exploitation des données de puissance en autoconsommation.',
    projectIds: [
      'sae-shelly-em',
      'perso-afficheur-esp32',
      'perso-photovoltaique-3kw',
    ],
    acCodes: ['AC23.04', 'AC24.02'],
  },
  {
    id: 'cao-3d',
    label: 'CAO & Imp. 3D',
    category: 'Intégration Mécanique',
    description:
      'Étude d’encombrement, modélisation CAO et fabrication additive ABS/PLA pour équerres industrielles et boîtiers embarqués.',
    projectIds: ['naval-fdi-regulation', 'perso-afficheur-esp32'],
    acCodes: ['AC21.01', 'AC24.01'],
  },
  {
    id: 'sysml',
    label: 'SysML',
    category: 'Ingénierie Système',
    description:
      'Modélisation fonctionnelle et structurelle (diagramme de définition de blocs BDD) en phase d’avant-projet.',
    projectIds: ['sae-smartlight'],
    acCodes: ['AC11.01'],
  },
  {
    id: 'lcr-analyseur',
    label: 'LCR / Analyseur de puissance',
    category: 'Instrumentation & Essais',
    description:
      'Mesures de capacité de racks de puissance (BK880), analyse de puissance GCF (jusqu’à 64 kVA) et caractérisation fréquentielle.',
    projectIds: [
      'naval-sna-rubis',
      'naval-cmt-andromede',
      'sae-robot-rauch',
    ],
    acCodes: ['AC12.03', 'AC22.01', 'AC23.01'],
  },
];
