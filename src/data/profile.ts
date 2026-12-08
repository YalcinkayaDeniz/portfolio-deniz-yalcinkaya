import type {
  ContactLinks,
  ProfileData,
  QuickAccessCard,
  TimelineItem,
  ToolTag,
} from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assetUrl';

export const CONTACT_LINKS: ContactLinks = {
  email: 'deniz233@outlook.fr',
  linkedinUrl: 'https://www.linkedin.com/in/deniz-yalcinkaya-b23651359',
  githubUrl: 'https://github.com/YalcinkayaDeniz',
  cvUrl: resolveAssetUrl('./docs/CV_YALCINKAYA_Deniz.pdf'),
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
  geiiLogoUrl: resolveAssetUrl('./images/logogeii.png'),
};

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'bac-sti2d',
    period: '2021–2024',
    title: 'Lycée · Baccalauréat STI2D — Option SIN',
    organization: 'Lycée Paul Langevin',
    location: 'La Seyne-sur-Mer',
    description:
      "Acquisition des bases en Systèmes d'Information et Numérique, prototypage électronique et algorithmique embarquée.",
    badge: 'Lycée',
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
    organization: 'IUT de Toulon & Naval Group · Département 2EA',
    location: 'La Garde & Base navale de Toulon',
    description:
      'MCO bâtiments de surface & sous-marins (FDI, FLF Aconit, CMT Andromède, SNA Rubis) : banc de régulation de température, essais GCF 64 kVA, maintenance préventive/corrective et supervision Shelly EM / LabView.',
    badge: 'Alternance Naval Group',
  },
  {
    id: 'but3-objectif',
    period: '2026–2027',
    title: "Aujourd’hui · BUT 3 GEII (AII) & Alternance Naval Group",
    organization: 'IUT de Toulon & Naval Group Toulon',
    location: 'La Garde & Toulon',
    description:
      'Consolidation de l’autonomie terrain (Concevoir & Vérifier Niv. 3, Maintenir & Intégrer Niv. 2) — Tuteur entreprise : M. Christophe MEISSONIER · Tutrice IUT : Mme Sylvia LE BEUX.',
    badge: 'Aujourd’hui',
  },
];

export const QUICK_ACCESS_CARDS: QuickAccessCard[] = [
  {
    id: 'qa-sae',
    title: 'Projets Univ · SAÉ IUT',
    subtitle: 'BUT 1, 2 & 3 · De KiCad à M340 & AIS',
    description:
      '7 projets universitaires documentés : SmartLight, Maquette Domotique, Robot & Filtre de Rauch, Ventilateur, Shelly EM, Simulateur AIS OpenCPN et Robot cartésien M340.',
    route: 'projets',
    categoryFilter: 'sae',
    metric: '7 SAÉ Univ',
  },
  {
    id: 'qa-naval',
    title: 'Projets Pro · Naval Group',
    subtitle: 'Alternance · MCO Défense & Bancs',
    description:
      'Banc FDI, essais GCF SNA Rubis, MCO CMT Andromède / FLF Aconit, dépannage alimentation X650 PSU et qualification variateur ACS355 (SNA Suffren).',
    route: 'projets',
    categoryFilter: 'naval',
    metric: '5 missions Pro',
  },
  {
    id: 'qa-perso',
    title: 'Projets Perso · Solaire & ESP32',
    subtitle: 'ESP32 · Impression 3D · 3 kW',
    description:
      'Centrale photovoltaïque 3 kW en autoconsommation, boîtier de protection solaire, Shelly EM à 2 pinces et afficheur numérique ESP32 imprimé en 3D.',
    route: 'projets',
    categoryFilter: 'perso',
    metric: '2 projets Perso',
  },
  {
    id: 'qa-competences',
    title: 'Compétences & Outils Pro',
    subtitle: '10 blocs · 22 AC · 13 outils métier',
    description:
      'Les 10 blocs de niveaux de compétence reliés aux projets et fiches AC (BUT 1 à BUT 3), complétés par la case Outils Pro (KiCad, Fusion 360, Bambu Studio, EcoStruxure…).',
    route: 'competences',
    metric: '10 blocs · 13 outils',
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
    id: 'cao-3d',
    label: 'Fusion 360',
    category: 'CAO 3D & Intégration Mécanique',
    description:
      'Modélisation CAO 3D maîtrisée sous Fusion 360 : étude d’encombrement et conception des équerres de fixation du banc de régulation de température FDI (Naval Group) ainsi que du boîtier de l’afficheur solaire ESP32.',
    projectIds: ['naval-fdi-regulation', 'perso-afficheur-esp32'],
    acCodes: ['AC21.01', 'AC24.01'],
  },
  {
    id: 'bambu-studio',
    label: 'Bambu Studio (Slicer)',
    category: 'Fabrication Additive & Impression 3D',
    description:
      'Préparation et tranchage (slicing) des pièces CAO pour impression 3D FDM (paramétrage supports, remplissage, profils ABS/PLA) : fabrication des équerres de fixation du banc FDI et du boîtier de l’afficheur ESP32.',
    projectIds: ['naval-fdi-regulation', 'perso-afficheur-esp32'],
    acCodes: ['AC21.01', 'AC24.01'],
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
      'Tests de signaux TOR et analogiques (PT100), mise en œuvre UniLogic/UniStream, variateurs ACS355, Modicon M340 / Lexium 32 et diagnostic naval.',
    projectIds: [
      'sae-domotique',
      'naval-cmt-andromede',
      'naval-acs355-variateur',
      'sae-robot-cartesien',
    ],
    acCodes: ['AC12.01', 'AC23.03', 'AC32.03', 'AC34.01', 'AC34.02'],
    but3BlockIds: ['but3-verifier-3', 'but3-integrer-2'],
  },
  {
    id: 'ecostruxure-control-expert',
    label: 'EcoStruxure Control Expert',
    category: 'Automatisme Industriel · Schneider Electric',
    description:
      'Programmation, configuration matérielle et mise en service d’automates Schneider Electric Modicon M340 (Ladder, FBD, blocs Motion CANopen pour Lexium 32), mis en œuvre sur la SAÉ 5.01 (Robot cartésien 2 axes).',
    projectIds: ['sae-robot-cartesien'],
    acCodes: ['AC34.01', 'AC34.02'],
    but3BlockIds: ['but3-integrer-2'],
  },
  {
    id: 'vijeo-designer',
    label: 'Vijeo Designer · IHM',
    category: 'Supervision Locale & Bus Terrain',
    description:
      'Développement d’interfaces opérateur Harmony (HMIGTO4310), configuration Modbus RTU maître sur liaison série RS485 (19 200 bauds, parité paire) et alignement des tables d’échange M340.',
    projectIds: ['sae-robot-cartesien'],
    acCodes: ['AC34.01', 'AC34.02'],
    but3BlockIds: ['but3-integrer-2'],
  },
  {
    id: 'python-ais',
    label: 'Python · Réseaux & AIS',
    category: 'Informatique Industrielle & Réseaux',
    description:
      'Développement Python de décodeurs de trames AIS réelles, encodage de trames PGN, interface cartographique et diffusion broadcast réseau vers OpenCPN sous Linux (R5.AII).',
    projectIds: ['sae-ais-opencpn'],
    acCodes: ['AC31.03'],
    but3BlockIds: ['but3-concevoir-3'],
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
      'Mesures de capacité de racks de puissance (BK880), analyse de puissance GCF (jusqu’à 64 kVA), essais variateur ACS355, diagnostic X650 PSU et caractérisation fréquentielle.',
    projectIds: [
      'naval-sna-rubis',
      'naval-cmt-andromede',
      'naval-x650-psu',
      'naval-acs355-variateur',
      'sae-robot-rauch',
    ],
    acCodes: ['AC12.03', 'AC22.01', 'AC23.01', 'AC32.01', 'AC32.02', 'AC32.03'],
    but3BlockIds: ['but3-verifier-3'],
  },
];
