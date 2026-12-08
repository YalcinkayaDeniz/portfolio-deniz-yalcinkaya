import type { Language } from '../contexts/LanguageContext';
import type { CompetenceName, ProjectCategory } from '../types/portfolio';

export interface UiDictionary {
  nav: {
    home: string;
    projects: string;
    competences: string;
    contact: string;
    cvPdf: string;
    backHomeAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    langSwitchAria: string;
    toLightLabel: string;
    toDarkLabel: string;
  };
  footer: {
    tagline: string;
    home: string;
    projects: string;
    competences: string;
    cvPdf: string;
    email: string;
    backToTop: string;
    geiiLogoAlt: string;
  };
  hero: {
    eyebrow: string;
    badgeLocation: string;
    h1: string;
    pcbHint: string;
    changeMaterialTitle: string;
    summaryBeforeCompany: string;
    summaryCompany: string;
    summaryMiddle: string;
    summarySkills: string;
    browseProjects: string;
    exploreSkills: string;
    downloadCv: string;
    materials: Record<
      'copper' | 'steel' | 'carbon' | 'amber-glass',
      { name: string; spec: string }
    >;
  };
  home: {
    yearsOld: string;
    iutName: string;
    geiiPeriod: string;
    plaque01Eyebrow: string;
    companyTutorLabel: string;
    universityTutorLabel: string;
    navalDeptLabel: string;
    plaque02Eyebrow: string;
    plaque02Title: string;
    plaque02Desc: string;
    accessCardCta: string;
    cvEyebrow: string;
    cvTitlePrefix: string;
    downloadCvBtn: string;
    contactPreviewBtn: string;
    plaque03Eyebrow: string;
    plaque03Title: string;
    hoverHint: string;
    plaque03Footer: string;
    viewAllProjects: string;
  };
  projectCard: {
    levelShort: string;
    viewSkillTooltip: string;
    caseStudy: string;
    synergyBtn: string;
  };
  projectsPage: {
    eyebrow: string;
    title: string;
    description: string;
    filterAll: string;
    filterUniv: string;
    filterPro: string;
    filterPerso: string;
    activeToolPrefix: string;
    resultSingular: string;
    resultPlural: string;
    resetFilter: string;
    tipBefore: string;
    tipHighlight: string;
    tipAfter: string;
    goCompetencesBtn: string;
    secAEyebrow: string;
    secATitle: string;
    emptyUniv: string;
    secBEyebrow: string;
    secBTitle: string;
    missionSingular: string;
    missionPlural: string;
    projectSingular: string;
    projectPlural: string;
    emptyPro: string;
    secCEyebrow: string;
    secCTitle: string;
    emptyPerso: string;
    couplageBadge: string;
    couplageTitle: string;
    couplageDesc: string;
    terrainEyebrow: string;
    terrainTitle: string;
    terrainHint: string;
    openFullscreenPrefix: string;
    bridgeEyebrow: string;
    bridgeTitle: string;
    bridgeDesc: string;
    openCompetencesBtn: string;
  };
  projectDetail: {
    notFoundEyebrow: string;
    notFoundTitle: string;
    notFoundDesc: string;
    back: string;
    nextProject: string;
    nextShort: string;
    skillsMobilized: string;
    enlarge: string;
    noPhotoTitle: string;
    noPhotoDesc: string;
    photoSlotTitle: string;
    photoSlotDesc: string;
    ctxEyebrow: string;
    ctxTitle: string;
    operationalSummary: string;
    realEyebrow: string;
    realTitle: string;
    toolsUsed: string;
    proofsEyebrow: string;
    proofsTitle: string;
    proofsHint: string;
    openFullscreen: string;
    synergyEyebrow: string;
    synergyTitle: string;
    filterPersoBtn: string;
    compSectionEyebrow: string;
    compSectionTitle: string;
    compSectionHint: string;
    validatedLabel: string;
    rangeLabel: string;
    linkedAcsSuffix: string;
    exploreCompBtn: string;
    prevProject: string;
    projectsList: string;
    nextProjectLabel: string;
  };
  competencesPage: {
    eyebrow: string;
    title: string;
    descPrefix: string;
    descBlocksStrong: string;
    descMiddle: string;
    descToolsStrong: string;
    descSuffix: string;
    tabAll: string;
    tabBlocks: string;
    tabTools: string;
    validatedBadge: string;
    inProgressBadge: string;
    chainLabel: string;
    chainValue: string;
    case01Eyebrow: string;
    case01Title: string;
    blocksShownSuffix: string;
    competenceFilterLabel: string;
    allFem: string;
    levelFilterLabel: string;
    levelAll: string;
    levelBut1: string;
    levelBut2: string;
    levelBut3: string;
    validatedBlocksEyebrow: string;
    validatedBlocksTitle: string;
    validatedBlockSingular: string;
    validatedBlockPlural: string;
    blockPrefix: string;
    validatedSuffix: string;
    rangeLabel: string;
    acSheetsSuffix: string;
    attachedProjectsLabel: string;
    traceSingular: string;
    tracePlural: string;
    projectProofsLabel: string;
    openAcSheet: string;
    but3Eyebrow: string;
    but3Title: string;
    but3Desc: string;
    but3Badge: string;
    but3InProgress: string;
    targetLevelPrefix: string;
    but3ProjectsSoon: string;
    but3AttachedProjectsLabel: string;
    but3AcPending: string;
    case02Eyebrow: string;
    case02Title: string;
    case02Desc: string;
    toolsCountSuffix: string;
    filterInProjects: string;
    toolProjectsLabel: string;
    toolCompetencesLabel: string;
    acCountSuffix: string;
    toolBut3Badge: string;
    toolNoProjectFallback: string;
  };
  acDetail: {
    notFoundEyebrow: string;
    notFoundTitlePrefix: string;
    notFoundDesc: string;
    backToSkills: string;
    skillsBreadcrumb: string;
    validatedSuffix: string;
    inProgressSuffix: string;
    evalPending: string;
    acquiredEval: string;
    iutConformity: string;
    bloc01Eyebrow: string;
    bloc01Title: string;
    allTraces: string;
    traceLabel: string;
    scoreTraceLabel: string;
    zoomProofPrefix: string;
    photoSlotTitle: string;
    photoSlotDesc: string;
    axisOnTrace: string;
    bloc02Eyebrow: string;
    bloc02Title: string;
    bloc02Hint: string;
    noPhotoLabel: string;
    openCaseStudy: string;
    bloc03Eyebrow: string;
    acquiredLevelPrefix: string;
    masteryLabel: string;
    ac2201ProgressNote: string;
    detailedJustification: string;
    blockPrefix: string;
    statusValidated: string;
    bloc04Eyebrow: string;
    bloc04Title: string;
    but3GrowthBefore: string;
    but3GrowthStrong: string;
    but3GrowthAfter: string;
    prevAc: string;
    frameworkBtn: string;
    nextAc: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    directEmail: string;
    copy: string;
    copied: string;
    linkedinLabel: string;
    linkedinValue: string;
    githubLabel: string;
    cvEyebrow: string;
    updated2026: string;
    cvBullets: { bold: string; rest: string }[];
    downloadCv: string;
    openTab: string;
    formEyebrow: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    errRequired: string;
    errInvalidEmail: string;
    sentStatusPrefix: string;
    directMailClient: string;
    sendBtn: string;
  };
  lightbox: {
    viewerAria: string;
    hints: string;
    zoomOut: string;
    resetZoom: string;
    zoomIn: string;
    close: string;
    prevImg: string;
    nextImg: string;
    captionLabel: string;
    showProofPrefix: string;
  };
  schematics: {
    inspectAriaHint: string;
    swipeMobile: string;
    linkedSkills: string;
    openProjectPrefix: string;
    cmt: {
      badgeAc: string;
      badgeSkill: string;
      subtitle: string;
      title: string;
      faultBtnActive: string;
      faultBtnNominal: string;
      branchMain: string;
      branchAlarm: string;
      drift: string;
      inhibited: string;
      command: string;
      faultOutOn: string;
      standby: string;
      alarm24v: string;
      openContact: string;
      systemRole: string;
      folioChecksTitle: string;
      stepsTitleAc: string;
      stepsTitleSkill: string;
    };
    sae401: {
      badge: string;
      subtitle: string;
      title: string;
      legendSensors: string;
      legendGateway: string;
      legendAuto: string;
      band1: string;
      band2: string;
      clamp1: string;
      clamp2: string;
      webHttpFlow: string;
      httpGetFlow: string;
    };
    solar: {
      badgeSae: string;
      badgePerso: string;
      subSae: string;
      subPerso: string;
      titleSae: string;
      titlePerso: string;
      legendPower: string;
      legendMetro: string;
      legendData: string;
      bandPower: string;
      bandMetroSae: string;
      bandMetroPerso: string;
      clamp1Sae: string;
      clamp1Perso: string;
      clamp2Sae: string;
      clamp2Perso: string;
      espFlowPerso: string;
    };
  };
}

export const UI_TEXT: Record<Language, UiDictionary> = {
  fr: {
    nav: {
      home: 'Accueil',
      projects: 'Projets',
      competences: 'Compétences',
      contact: 'Contact / CV',
      cvPdf: 'CV (PDF)',
      backHomeAria: 'Retour à l’accueil — YALCINKAYA Deniz',
      openMenuAria: 'Ouvrir le menu de navigation',
      closeMenuAria: 'Fermer le menu de navigation',
      mainNavAria: 'Navigation principale',
      mobileNavAria: 'Navigation mobile',
      langSwitchAria: 'Changer de langue',
      toLightLabel: 'Passer en mode clair',
      toDarkLabel: 'Passer en mode sombre',
    },
    footer: {
      tagline:
        'BUT 3 GEII Parcours AII (IUT de Toulon) · Alternant Naval Group',
      home: 'Accueil',
      projects: 'Projets',
      competences: 'Compétences',
      cvPdf: 'CV (PDF)',
      email: 'Email',
      backToTop: 'Haut de page',
      geiiLogoAlt: 'Logo IUT de Toulon — Département GEII',
    },
    hero: {
      eyebrow: 'BUT 3 GEII · PARCOURS AII · ALTERNANT NAVAL GROUP TOULON',
      badgeLocation: 'Base navale de Toulon',
      h1: 'Automatisme, Électronique & Systèmes Critiques.',
      pcbHint:
        'MODULE PCB 3D « DY · GEII » · GLISSER POUR TOURNER · CLIQUER POUR CHANGER DE MATÉRIAU',
      changeMaterialTitle: 'Changer de matériau',
      summaryBeforeCompany: 'Alternant au ',
      summaryCompany: 'Département 2EA de Naval Group Toulon',
      summaryMiddle:
        ' (MCO bâtiments de surface & sous-marins — FDI, FLF Aconit, CMT Andromède, SNA Rubis), je conçois et maintiens des systèmes mêlant ',
      summarySkills:
        'conception électronique, automatisme industriel et supervision IoT',
      browseProjects: 'Parcourir les 10 réalisations & preuves terrain',
      exploreSkills: 'Explorer mes compétences',
      downloadCv: 'Télécharger le CV (PDF)',
      materials: {
        copper: {
          name: 'PCB Cuivre & Or',
          spec: 'FR4 Obsidienne · Pistes Cuivre & Or ENIG',
        },
        steel: {
          name: 'Acier Naval Brossé',
          spec: 'Châssis Métal · Metalness 0.92 · Roughness 0.24',
        },
        carbon: {
          name: 'Carbone Industriel',
          spec: 'Composite Carbone · Wireframe Ambre',
        },
        'amber-glass': {
          name: 'Verre Ambré',
          spec: 'Substrat Optique · Transmission 0.55 · IOR 1.50',
        },
      },
    },
    home: {
      yearsOld: 'ans',
      iutName: 'IUT de Toulon',
      geiiPeriod: 'Département GEII',
      plaque01Eyebrow:
        '01 · MON PARCOURS · FRISE CHRONOLOGIQUE (DU LYCÉE À AUJOURD’HUI)',
      companyTutorLabel: 'Tuteur entreprise :',
      universityTutorLabel: 'Tutrice universitaire :',
      navalDeptLabel: 'Naval Group Toulon',
      plaque02Eyebrow: '02 · ACCÈS RAPIDES CLÉS',
      plaque02Title: 'Explorer le portfolio en 1 clic',
      plaque02Desc:
        'Navigation directe vers les Projets (Univ, Pro, Perso), les 10 blocs Compétences & Outils Pro, et le CV.',
      accessCardCta: 'Accéder à la rubrique',
      cvEyebrow: 'DOSSIER CANDIDATURE · DOCUMENT OFFICIEL',
      cvTitlePrefix: 'Télécharger le CV complet de',
      downloadCvBtn: 'Télécharger le CV (PDF)',
      contactPreviewBtn: 'Page Contact & Aperçu',
      plaque03Eyebrow: '03 · APERÇU PROJETS SIGNATURES',
      plaque03Title: 'Réalisations emblématiques',
      hoverHint: 'Survoler ou cliquer pour déployer l’aperçu',
      plaque03Footer:
        'Chaque projet est relié aux blocs de compétences BUT GEII, eux-mêmes détaillés en Apprentissages Critiques (AC).',
      viewAllProjects: 'Voir tous les projets (10)',
    },
    projectCard: {
      levelShort: 'Niv.',
      viewSkillTooltip: 'Voir la compétence et ses AC',
      caseStudy: 'Étude de cas',
      synergyBtn: 'Synergie Solaire/IoT ↗',
    },
    projectsPage: {
      eyebrow: 'RUBRIQUE 02 · PROJETS UNIV, PRO & PERSO',
      title: 'Projets',
      description:
        '5 projets universitaires menés à l’IUT de Toulon (SAÉ), 3 missions professionnelles en alternance chez Naval Group Toulon (Département 2EA) et 2 réalisations personnelles (solaire 3 kW & afficheur IoT ESP32).',
      filterAll: 'Tous (10)',
      filterUniv: 'Projets Univ (5)',
      filterPro: 'Projets Pro (3)',
      filterPerso: 'Projets Perso (2)',
      activeToolPrefix: 'Filtre outil actif :',
      resultSingular: 'résultat',
      resultPlural: 'résultats',
      resetFilter: 'Réinitialiser le filtre',
      tipBefore: 'Astuce : cliquez sur un badge',
      tipHighlight: 'Compétence',
      tipAfter:
        'sur n’importe quel projet pour accéder au bloc correspondant et à ses Apprentissages Critiques (AC).',
      goCompetencesBtn: 'Compétences & Outils Pro',
      secAEyebrow: 'SECTION A · PROJETS UNIV · IUT DE TOULON',
      secATitle: 'Projets Universitaires (SAÉ)',
      emptyUniv:
        'Aucun projet universitaire ne correspond au filtre outil actif.',
      secBEyebrow: 'SECTION B · PROJETS PRO · DÉPARTEMENT 2EA · TOULON',
      secBTitle: 'Projets Pro — Naval Group (Alternance MCO & Prototypage)',
      missionSingular: 'mission',
      missionPlural: 'missions',
      projectSingular: 'projet',
      projectPlural: 'projets',
      emptyPro:
        'Aucun projet professionnel ne correspond au filtre outil actif.',
      secCEyebrow: 'SECTION C · PROJETS PERSO · IOT ESP32 & SOLAIRE 3 KW',
      secCTitle: 'Projets Personnels',
      emptyPerso:
        'Aucun projet personnel ne correspond au filtre outil actif.',
      couplageBadge: 'COUPLAGE PROJETS PERSO · ÉNERGIE 3 KW & IOT ESP32',
      couplageTitle:
        'Écosystème domestique : Panneaux 3 kW → Micro-onduleur 6 voies → Shelly EM → Afficheur ESP32',
      couplageDesc:
        'Les 6 panneaux de 3 kW fournissent le courant continu (DC) à un micro-onduleur à 6 voies dont la sortie AC rejoint le boîtier de protection solaire. Le Shelly EM reçoit les mesures des 2 pinces ampèremétriques et les renvoie par requêtes HTTP sur le réseau local de la maison ; l’afficheur ESP32, branché sur le secteur dans le salon, se connecte en Wi-Fi pour les afficher en temps réel.',
      terrainEyebrow: 'PREUVES TERRAIN · PROJETS PERSONNELS',
      terrainTitle:
        'Photos réelles de l’installation 3 kW, des protections, du Shelly EM & du boîtier ESP32',
      terrainHint: 'Cliquer pour inspecter dans la visionneuse',
      openFullscreenPrefix: 'Ouvrir en plein écran :',
      bridgeEyebrow: 'PASSERELLE · COMPÉTENCES BUT GEII & OUTILS PRO',
      bridgeTitle:
        'Explorer les 10 blocs de compétences, les AC et les Outils Pro',
      bridgeDesc:
        'Retrouvez chaque compétence rattachée à ses projets, ses fiches d’Apprentissages Critiques (AC) détaillées ainsi que la case Outils Pro (KiCad, Fusion 360, LabView…).',
      openCompetencesBtn: 'Ouvrir Compétences',
    },
    projectDetail: {
      notFoundEyebrow: 'ÉTUDE DE CAS INTROUVABLE',
      notFoundTitle: 'Ce projet n’est pas disponible',
      notFoundDesc:
        'L’identifiant demandé ne correspond à aucune réalisation enregistrée.',
      back: 'Retour',
      nextProject: 'Voir le projet suivant',
      nextShort: 'Suivant',
      skillsMobilized: 'Compétences mobilisées :',
      enlarge: 'Agrandir',
      noPhotoTitle: 'Fiche technique & schéma d’architecture',
      noPhotoDesc:
        'Aucune photographie terrain n’a encore été ajoutée pour ce projet. Le détail technique ci-dessous reste complet.',
      photoSlotTitle: 'Emplacement photo réservé (à venir)',
      photoSlotDesc:
        'Les photographies et captures d’écran de ce projet seront ajoutées prochainement.',
      ctxEyebrow: '01 · CONTEXTE & ENJEUX',
      ctxTitle: 'Cadre technique et objectifs',
      operationalSummary: 'Synthèse opérationnelle',
      realEyebrow: '02 · RÉALISATION & ARCHITECTURE',
      realTitle: 'Démarche d’ingénierie mise en œuvre',
      toolsUsed: 'Outils & Technologies mobilisés',
      proofsEyebrow: '03 · PREUVES & MESURES',
      proofsTitle: 'Éléments factuels, schémas & galerie terrain',
      proofsHint:
        'Cliquer sur une photographie pour ouvrir la visionneuse haute définition',
      openFullscreen: 'Ouvrir en plein écran',
      synergyEyebrow: 'COUPLAGE ÉNERGIE & IOT',
      synergyTitle: 'Projets en synergie directe',
      filterPersoBtn: 'Filtrer les Projets Perso',
      compSectionEyebrow: '04 · COMPÉTENCES MOBILISÉES',
      compSectionTitle: 'Blocs de compétences BUT GEII associés à ce projet',
      compSectionHint:
        'Chaque compétence ouvre ses Apprentissages Critiques (AC) dans l’onglet Compétences',
      validatedLabel: 'Validé',
      rangeLabel: 'Plage :',
      linkedAcsSuffix: 'AC liés',
      exploreCompBtn: 'Explorer cette compétence et ses AC',
      prevProject: 'Projet précédent',
      projectsList: 'Liste des projets',
      nextProjectLabel: 'Projet suivant',
    },
    competencesPage: {
      eyebrow: 'RUBRIQUE 03 · RÉFÉRENTIEL BUT GEII & OUTILS MÉTIER',
      title: 'Compétences & Outils Pro',
      descPrefix: 'Organisation structurée en deux cases : d’un côté les ',
      descBlocksStrong: '10 blocs de niveaux de compétence',
      descMiddle:
        ' rattachés à leurs projets et Apprentissages Critiques (AC), et de l’autre les ',
      descToolsStrong: 'Outils Pro',
      descSuffix:
        ' (KiCad, Fusion 360, Bambu Studio, EcoStruxure, LabView…) également rattachés aux projets et au parcours BUT 3.',
      tabAll: 'Les 2 cases',
      tabBlocks: 'Case 01 · 10 Blocs Compétences',
      tabTools: 'Case 02 · Outils Pro',
      validatedBadge: '6 blocs validés · 16 AC (BUT 1 & 2)',
      inProgressBadge: '4 blocs BUT 3 · 6 AC renseignées / 13 visées',
      chainLabel: 'Chaîne pédagogique :',
      chainValue: 'Projet → Compétence → Apprentissage Critique (AC)',
      case01Eyebrow: 'CASE 01 · LES 10 BLOCS DE NIVEAUX DE COMPÉTENCE',
      case01Title: 'Référentiel Concevoir, Vérifier, Maintenir & Intégrer',
      blocksShownSuffix: '/ 10 blocs affichés',
      competenceFilterLabel: 'Compétence :',
      allFem: 'Toutes',
      levelFilterLabel: 'Niveau :',
      levelAll: 'Tous (10 blocs)',
      levelBut1: 'BUT1 Validé',
      levelBut2: 'BUT2 Validé',
      levelBut3: 'BUT3 En cours',
      validatedBlocksEyebrow: 'BLOCS 01 À 06 · BUT 1 & BUT 2 VALIDÉS',
      validatedBlocksTitle:
        'Niveaux de compétence acquis, projets rattachés & fiches AC',
      validatedBlockSingular: 'bloc validé',
      validatedBlockPlural: 'blocs validés',
      blockPrefix: 'Bloc',
      validatedSuffix: 'Validé',
      rangeLabel: 'Plage :',
      acSheetsSuffix: 'Fiches AC',
      attachedProjectsLabel: 'Projets rattachés à cette compétence',
      traceSingular: 'trace',
      tracePlural: 'traces',
      projectProofsLabel: 'Preuves projets :',
      openAcSheet: 'Ouvrir la fiche AC',
      but3Eyebrow: 'BLOCS 07 À 10 · BUT 3 PARCOURS AII (2026–2027)',
      but3Title: 'Blocs BUT 3 — En cours d’acquisition',
      but3Desc:
        'Niveaux terminaux du diplôme BUT GEII parcours AII, en cours de validation à l’IUT de Toulon et chez Naval Group (Département 2EA).',
      but3Badge: '4 blocs · BUT 3 2026–2027',
      but3InProgress: 'BUT 3 · En cours',
      targetLevelPrefix: 'Niveau cible',
      but3ProjectsSoon:
        'Projets rattachés : IUT & Naval Group 2026–2027 (à venir)',
      but3AttachedProjectsLabel: 'Projets BUT 3 rattachés à cette compétence',
      but3AcPending: 'À venir',
      case02Eyebrow: 'CASE 02 · OUTILS PRO & LOGICIELS MÉTIER',
      case02Title: 'Outils Pro rattachés aux projets',
      case02Desc:
        'Sélectionnez un outil professionnel (KiCad, Fusion 360, Bambu Studio, EcoStruxure Control Expert, LabView…) pour consulter les projets ou compétences BUT 3 dans lesquels il est mobilisé.',
      toolsCountSuffix: 'outils & environnements',
      filterInProjects: 'Filtrer dans Projets',
      toolProjectsLabel: 'Projets rattachés',
      toolCompetencesLabel: 'Compétences mobilisées',
      acCountSuffix: 'AC',
      toolBut3Badge: 'BUT 3',
      toolNoProjectFallback:
        'Outil mobilisé sur le parcours BUT 3 (fiche projet à venir).',
    },
    acDetail: {
      notFoundEyebrow: 'FICHE AC INTROUVABLE',
      notFoundTitlePrefix: 'Code compétence inconnu',
      notFoundDesc:
        'Aucune fiche d’Apprentissage Critique ne correspond à ce code.',
      backToSkills: 'Retour aux compétences',
      skillsBreadcrumb: 'Compétences',
      validatedSuffix: 'Validé',
      inProgressSuffix: 'En cours',
      evalPending: 'À définir',
      acquiredEval: 'Évaluation acquise',
      iutConformity: 'Conformité Portfolio IUT de Toulon · GEII',
      bloc01Eyebrow: '01 · TRACES & PREUVES',
      bloc01Title: 'Éléments factuels et réalisations documentées',
      allTraces: 'Toutes les traces',
      traceLabel: 'Trace',
      scoreTraceLabel: 'Score trace',
      zoomProofPrefix: 'Zoomer sur la preuve :',
      photoSlotTitle: 'Emplacement photo réservé (à venir)',
      photoSlotDesc:
        'Les photographies et captures associées à cette trace seront ajoutées prochainement.',
      axisOnTrace: 'Axe d’amélioration constaté sur cette trace :',
      bloc02Eyebrow: '02 · PROJETS LIÉS',
      bloc02Title: 'Situations professionnelles & SAÉ associées',
      bloc02Hint: 'Navigation directe en 1 clic vers l’étude de cas complète',
      noPhotoLabel: 'Fiche technique · sans photo terrain',
      openCaseStudy: 'Ouvrir l’étude de cas',
      bloc03Eyebrow: '03 · AUTO-ÉVALUATION JUSTIFIÉE',
      acquiredLevelPrefix: 'Niveau acquis :',
      masteryLabel: 'Maîtrise de la compétence',
      ac2201ProgressNote:
        'Progression démontrée sur le terrain : 50 % (SNA Rubis) → 100 % (Validation complète du banc FDI).',
      detailedJustification: 'Justification technique détaillée',
      blockPrefix: 'Bloc :',
      statusValidated: 'Statut : Validé',
      bloc04Eyebrow: '04 · AXES D’AMÉLIORATION',
      bloc04Title: 'Recul critique professionnel & pistes de progrès',
      but3GrowthBefore:
        'Ces axes alimentent directement la montée en autonomie visée en ',
      but3GrowthStrong: 'BUT 3 GEII Parcours AII (2026–2027)',
      but3GrowthAfter: ' dans le cadre de l’alternance chez Naval Group.',
      prevAc: 'Fiche AC précédente',
      frameworkBtn: 'Référentiel (22 AC)',
      nextAc: 'Fiche AC suivante',
    },
    contact: {
      eyebrow:
        'TOULON, FRANCE · DISPONIBLE POUR ÉCHANGES & OPPORTUNITÉS INGÉNIEUR / INDUSTRIE',
      title: 'Construisons des systèmes fiables.',
      intro:
        'Apprenti en BUT 3 GEII (Parcours AII) à l’IUT de Toulon et alternant au Département 2EA de Naval Group, je suis à votre disposition pour échanger autour de projets d’électronique, d’automatisme industriel, de MCO ou d’une poursuite en école d’ingénieurs.',
      directEmail: 'E-MAIL DIRECT',
      copy: 'Copier',
      copied: 'Copié !',
      linkedinLabel: 'LINKEDIN',
      linkedinValue: 'Deniz YALCINKAYA — Profil professionnel',
      githubLabel: 'GITHUB',
      cvEyebrow: 'CURRICULUM VITAE · PDF',
      updated2026: 'Mise à jour 2026',
      cvBullets: [
        {
          bold: 'BUT 3 GEII Parcours AII',
          rest: '— IUT de Toulon (Campus de La Garde)',
        },
        {
          bold: '3 ans d’alternance Naval Group Toulon',
          rest: '— Département 2EA (MCO Bâtiments de surface & Sous-marins)',
        },
        {
          bold: 'Habilitation électrique BR',
          rest: '· Électronique (KiCad), Automatisme, Supervision (LabView / ESP32 / Shelly EM)',
        },
      ],
      downloadCv: 'Télécharger le CV (PDF) ↓',
      openTab: 'Aperçu dans un onglet ↗',
      formEyebrow: 'MESSAGE DIRECT',
      formTitle: 'Envoyer un message rapide',
      nameLabel: 'Nom / Entreprise',
      namePlaceholder: 'Ex. Jean Dupont · Naval Group',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'nom@entreprise.fr',
      subjectLabel: 'Objet',
      subjectPlaceholder: 'Ex. Échange alternance / poursuite d’études / projet',
      messageLabel: 'Message',
      messagePlaceholder: 'Votre message...',
      errRequired: 'Veuillez renseigner tous les champs avant l’envoi.',
      errInvalidEmail: 'Veuillez saisir une adresse e-mail valide.',
      sentStatusPrefix:
        'Votre messagerie vient d’être ouverte avec le message pré-rempli à destination de',
      directMailClient: 'Ouverture directe via client mail',
      sendBtn: 'Envoyer le message',
    },
    lightbox: {
      viewerAria: 'Visionneuse technique',
      hints: 'Flèches ← → · Échap pour fermer · Double-clic pour zoomer',
      zoomOut: 'Dézoomer',
      resetZoom: 'Réinitialiser le zoom à 1x',
      zoomIn: 'Zoomer',
      close: 'Fermer la visionneuse',
      prevImg: 'Image précédente',
      nextImg: 'Image suivante',
      captionLabel: 'Légende technique',
      showProofPrefix: 'Afficher la preuve',
    },
    schematics: {
      inspectAriaHint: 'Appuyer sur Entrée pour inspecter.',
      swipeMobile: 'Glisser horizontalement pour explorer le schéma ↔',
      linkedSkills: 'Compétences liées',
      openProjectPrefix: 'Ouvrir le projet :',
      cmt: {
        badgeAc: 'AC23.03 · CMT Andromède',
        badgeSkill: 'Maintenir · Niv. 1 · CMT Andromède',
        subtitle: 'Chaîne de stabilisation & alarme',
        title: 'Diagnostic pas-à-pas sur schémas électroniques',
        faultBtnActive: 'Défaut simulé · Passer en mode nominal',
        faultBtnNominal: 'Mode nominal · Simuler le défaut',
        branchMain: 'BRANCHE PRINCIPALE · ASSERVISSEMENT STABILISATION',
        branchAlarm: 'BRANCHE ALARME · SIGNALISATION & SÉCURITÉ',
        drift: 'DÉRIVE',
        inhibited: 'INHIBÉ',
        command: 'COMMANDE',
        faultOutOn: 'SORTIE DÉFAUT ON',
        standby: 'VEILLE',
        alarm24v: '24V ALARME',
        openContact: 'OUVERT',
        systemRole: 'Rôle système :',
        folioChecksTitle: 'Vérifications sur folios électroniques',
        stepsTitleAc: 'Diagnostic pas-à-pas (AC23.03)',
        stepsTitleSkill: 'Diagnostic pas-à-pas (Maintenir · Niv. 1)',
      },
      sae401: {
        badge: 'SAÉ 4.01 · Supervision Énergétique',
        subtitle: 'Double Pince & Automatisme LabView',
        title:
          'Architecture Mesure Puissance 1 & 2 → Shelly EM → Web HTTP & LabView',
        legendSensors: 'Pinces (Voie 1 & 2)',
        legendGateway: 'Shelly EM · Web HTTP',
        legendAuto: 'LabView (Automatisme)',
        band1:
          'ACQUISITION TERRAIN · MESURE DE PUISSANCE SUR 2 APPAREILS QUELCONQUES',
        band2:
          'PASSERELLE SHELLY EM & DOUBLE VISUALISATION (SITE HTTP + LABVIEW AUTOMATISME)',
        clamp1: 'Pince 1 · Puissance 1',
        clamp2: 'Pince 2 · Puissance 2',
        webHttpFlow: 'Interface Web HTTP locale',
        httpGetFlow: 'HTTP GET /emeter/1 · JSON',
      },
      solar: {
        badgeSae: 'Synergie Projets Perso ↔ SAÉ 4.01',
        badgePerso: 'Couplage Projets Perso',
        subSae: 'Écosystème Énergie 3 kW & Supervision',
        subPerso: 'Écosystème Domestique 3 kW & ESP32',
        titleSae: 'Architecture Puissance, Métrologie Shelly EM & Supervision',
        titlePerso: 'Architecture Solaire 3 kW, Shelly EM & Afficheur ESP32',
        legendPower: 'Flux Puissance · Ambre',
        legendMetro: 'Flux Métrologie · Émeraude',
        legendData: 'Données HTTP/JSON · Or',
        bandPower: 'CHAÎNE PUISSANCE · AUTOCONSOMMATION 3 kW',
        bandMetroSae:
          'CHAÎNE MÉTROLOGIE & DONNÉES IoT · API HTTP / JSON (242.82 V · PF)',
        bandMetroPerso:
          'CHAÎNE MÉTROLOGIE & AFFICHAGE EMBARQUÉ · SHELLY EM → ESP32',
        clamp1Sae: 'Pince 1 · Production PV',
        clamp1Perso: 'Pince 1 · Phase arrivée boîtier solaire',
        clamp2Sae: 'Pince 2 · Bilan Réseau (Soutirage / Injection)',
        clamp2Perso: 'Pince 2 · Phase arrivée gros disjoncteur',
        espFlowPerso: 'Wi-Fi · Requêtes HTTP réseau local → ESP32 (salon)',
      },
    },
  },
  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      competences: 'Skills',
      contact: 'Contact / CV',
      cvPdf: 'Resume (PDF)',
      backHomeAria: 'Back to home — YALCINKAYA Deniz',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      mainNavAria: 'Main navigation',
      mobileNavAria: 'Mobile navigation',
      langSwitchAria: 'Switch language',
      toLightLabel: 'Switch to light mode',
      toDarkLabel: 'Switch to dark mode',
    },
    footer: {
      tagline:
        'BUT 3 GEII AII Track (IUT of Toulon) · Naval Group Apprentice',
      home: 'Home',
      projects: 'Projects',
      competences: 'Skills',
      cvPdf: 'Resume (PDF)',
      email: 'Email',
      backToTop: 'Back to top',
      geiiLogoAlt: 'IUT of Toulon — GEII Department Logo',
    },
    hero: {
      eyebrow:
        'BUT 3 GEII · AUTOMATION & INDUSTRIAL IT · NAVAL GROUP TOULON APPRENTICE',
      badgeLocation: 'Toulon Naval Base',
      h1: 'Automation, Electronics & Critical Systems.',
      pcbHint:
        '3D PCB MODULE « DY · GEII » · DRAG TO ROTATE · CLICK TO SWITCH MATERIAL',
      changeMaterialTitle: 'Switch material',
      summaryBeforeCompany: 'Apprentice at ',
      summaryCompany: 'Naval Group Toulon — Department 2EA',
      summaryMiddle:
        ' (In-Service Support for surface vessels & submarines — FDI, FLF Aconit, CMT Andromède, SSN Rubis), I design and maintain systems combining ',
      summarySkills:
        'electronic design, industrial automation and IoT supervision',
      browseProjects: 'Browse all 10 projects & field evidence',
      exploreSkills: 'Explore my skills',
      downloadCv: 'Download Resume (PDF)',
      materials: {
        copper: {
          name: 'Copper & Gold PCB',
          spec: 'Obsidian FR4 · Copper & ENIG Gold Traces',
        },
        steel: {
          name: 'Brushed Naval Steel',
          spec: 'Metal Chassis · Metalness 0.92 · Roughness 0.24',
        },
        carbon: {
          name: 'Industrial Carbon',
          spec: 'Carbon Composite · Amber Wireframe',
        },
        'amber-glass': {
          name: 'Amber Glass',
          spec: 'Optical Substrate · Transmission 0.55 · IOR 1.50',
        },
      },
    },
    home: {
      yearsOld: 'y/o',
      iutName: 'IUT of Toulon',
      geiiPeriod: 'GEII Dept.',
      plaque01Eyebrow:
        '01 · MY BACKGROUND · TIMELINE (HIGH SCHOOL TO PRESENT)',
      companyTutorLabel: 'Company mentor:',
      universityTutorLabel: 'University tutor:',
      navalDeptLabel: 'Naval Group Toulon',
      plaque02Eyebrow: '02 · KEY QUICK ACCESS',
      plaque02Title: 'Explore the portfolio in 1 click',
      plaque02Desc:
        'Direct navigation to Projects (Academic, Industry, Personal), the 10 Skill Blocks & Pro Tools, and Resume.',
      accessCardCta: 'Open section',
      cvEyebrow: 'APPLICATION FILE · OFFICIAL DOCUMENT',
      cvTitlePrefix: 'Download full resume of',
      downloadCvBtn: 'Download Resume (PDF)',
      contactPreviewBtn: 'Contact & Preview',
      plaque03Eyebrow: '03 · FEATURED PROJECTS',
      plaque03Title: 'Signature achievements',
      hoverHint: 'Hover or click to expand preview',
      plaque03Footer:
        'Each project is linked to BUT GEII skill blocks, which break down into detailed Critical Learning Outcomes (AC).',
      viewAllProjects: 'View all projects (10)',
    },
    projectCard: {
      levelShort: 'Lvl.',
      viewSkillTooltip: 'View skill block and its Critical Outcomes',
      caseStudy: 'Case study',
      synergyBtn: 'Solar/IoT Synergy ↗',
    },
    projectsPage: {
      eyebrow: 'SECTION 02 · ACADEMIC, INDUSTRY & PERSONAL PROJECTS',
      title: 'Projects',
      description:
        '5 academic projects carried out at IUT of Toulon (SAÉ), 3 industrial apprenticeship missions at Naval Group Toulon (Department 2EA), and 2 personal builds (3 kW solar array & ESP32 IoT display).',
      filterAll: 'All (10)',
      filterUniv: 'Academic (5)',
      filterPro: 'Industry Pro (3)',
      filterPerso: 'Personal (2)',
      activeToolPrefix: 'Active tool filter:',
      resultSingular: 'result',
      resultPlural: 'results',
      resetFilter: 'Reset filter',
      tipBefore: 'Tip: click any',
      tipHighlight: 'Skill',
      tipAfter:
        'badge on a project card to open its skill block and Critical Learning Outcomes (AC).',
      goCompetencesBtn: 'Skills & Pro Tools',
      secAEyebrow: 'SECTION A · ACADEMIC PROJECTS · IUT OF TOULON',
      secATitle: 'University Projects (SAÉ)',
      emptyUniv: 'No academic project matches the active tool filter.',
      secBEyebrow: 'SECTION B · INDUSTRY PROJECTS · DEPT 2EA · TOULON',
      secBTitle:
        'Industry Pro — Naval Group (Apprenticeship ISS & Prototyping)',
      missionSingular: 'mission',
      missionPlural: 'missions',
      projectSingular: 'project',
      projectPlural: 'projects',
      emptyPro: 'No industry project matches the active tool filter.',
      secCEyebrow: 'SECTION C · PERSONAL PROJECTS · IOT ESP32 & 3 KW SOLAR',
      secCTitle: 'Personal Projects',
      emptyPerso: 'No personal project matches the active tool filter.',
      couplageBadge: 'PERSONAL PROJECTS COUPLING · 3 KW SOLAR & ESP32 IOT',
      couplageTitle:
        'Home Ecosystem: 3 kW Panels → 6-Channel Micro-inverter → Shelly EM → ESP32 Display',
      couplageDesc:
        'The 6 solar panels (3 kW) feed DC power to a 6-channel micro-inverter whose AC output runs to the solar protection enclosure. The Shelly EM receives data from the 2 current clamps and exposes it via HTTP requests on the home LAN; the ESP32 display, plugged into mains power in the living room, connects over Wi-Fi to display live readings.',
      terrainEyebrow: 'FIELD EVIDENCE · PERSONAL PROJECTS',
      terrainTitle:
        'Real photos of the 3 kW array, protection box, Shelly EM & ESP32 3D-printed unit',
      terrainHint: 'Click to inspect in full-resolution viewer',
      openFullscreenPrefix: 'Open fullscreen:',
      bridgeEyebrow: 'BRIDGE · BUT GEII SKILLS & PRO TOOLS',
      bridgeTitle:
        'Explore the 10 Skill Blocks, Critical Outcomes & Pro Tools',
      bridgeDesc:
        'Browse every skill linked to its supporting projects, detailed Critical Learning Outcome (AC) sheets, and the Pro Tools catalog (KiCad, Fusion 360, LabView…).',
      openCompetencesBtn: 'Open Skills',
    },
    projectDetail: {
      notFoundEyebrow: 'CASE STUDY NOT FOUND',
      notFoundTitle: 'This project is unavailable',
      notFoundDesc:
        'The requested identifier does not match any recorded project.',
      back: 'Back',
      nextProject: 'Next project',
      nextShort: 'Next',
      skillsMobilized: 'Skills mobilized:',
      enlarge: 'Enlarge',
      noPhotoTitle: 'Technical sheet & architecture diagram',
      noPhotoDesc:
        'No field photograph has been added yet for this project. Full technical details remain available below.',
      photoSlotTitle: 'Reserved photo slot (upcoming)',
      photoSlotDesc:
        'Field photos and screenshots for this project will be added soon.',
      ctxEyebrow: '01 · CONTEXT & CHALLENGES',
      ctxTitle: 'Technical scope and objectives',
      operationalSummary: 'Operational summary',
      realEyebrow: '02 · IMPLEMENTATION & ARCHITECTURE',
      realTitle: 'Engineering workflow applied',
      toolsUsed: 'Tools & Technologies used',
      proofsEyebrow: '03 · EVIDENCE & MEASUREMENTS',
      proofsTitle: 'Factual evidence, schematics & field gallery',
      proofsHint: 'Click any photo to open the high-resolution viewer',
      openFullscreen: 'Open fullscreen',
      synergyEyebrow: 'ENERGY & IOT COUPLING',
      synergyTitle: 'Directly coupled projects',
      filterPersoBtn: 'Filter Personal Projects',
      compSectionEyebrow: '04 · SKILLS MOBILIZED',
      compSectionTitle: 'BUT GEII skill blocks linked to this project',
      compSectionHint:
        'Each skill opens its Critical Learning Outcomes (AC) in the Skills section',
      validatedLabel: 'Validated',
      rangeLabel: 'Range:',
      linkedAcsSuffix: 'linked ACs',
      exploreCompBtn: 'Explore this skill & its ACs',
      prevProject: 'Previous project',
      projectsList: 'All projects',
      nextProjectLabel: 'Next project',
    },
    competencesPage: {
      eyebrow: 'SECTION 03 · BUT GEII FRAMEWORK & ENGINEERING TOOLS',
      title: 'Skills & Pro Tools',
      descPrefix: 'Organized into two panels: first the ',
      descBlocksStrong: '10 competency level blocks',
      descMiddle:
        ' linked to their projects and Critical Learning Outcomes (AC), and second the ',
      descToolsStrong: 'Pro Tools',
      descSuffix:
        ' (KiCad, Fusion 360, Bambu Studio, EcoStruxure, LabView…) linked to projects and the BUT 3 track.',
      tabAll: 'Both panels',
      tabBlocks: 'Panel 01 · 10 Skill Blocks',
      tabTools: 'Panel 02 · Pro Tools',
      validatedBadge: '6 validated blocks · 16 ACs (BUT 1 & 2)',
      inProgressBadge: '4 BUT 3 blocks · 6 ACs documented / 13 targeted',
      chainLabel: 'Academic structure:',
      chainValue: 'Project → Skill Block → Critical Learning Outcome (AC)',
      case01Eyebrow: 'PANEL 01 · THE 10 COMPETENCY LEVEL BLOCKS',
      case01Title: 'Design, Verify, Maintain & Integrate Framework',
      blocksShownSuffix: '/ 10 blocks shown',
      competenceFilterLabel: 'Skill:',
      allFem: 'All',
      levelFilterLabel: 'Level:',
      levelAll: 'All (10 blocks)',
      levelBut1: 'BUT1 Validated',
      levelBut2: 'BUT2 Validated',
      levelBut3: 'BUT3 In progress',
      validatedBlocksEyebrow: 'BLOCKS 01 TO 06 · BUT 1 & BUT 2 VALIDATED',
      validatedBlocksTitle:
        'Acquired competency levels, linked projects & AC sheets',
      validatedBlockSingular: 'validated block',
      validatedBlockPlural: 'validated blocks',
      blockPrefix: 'Block',
      validatedSuffix: 'Validated',
      rangeLabel: 'Range:',
      acSheetsSuffix: 'AC Sheets',
      attachedProjectsLabel: 'Projects linked to this skill',
      traceSingular: 'trace',
      tracePlural: 'traces',
      projectProofsLabel: 'Project evidence:',
      openAcSheet: 'Open AC sheet',
      but3Eyebrow: 'BLOCKS 07 TO 10 · BUT 3 AII TRACK (2026–2027)',
      but3Title: 'BUT 3 Blocks — Currently in progress',
      but3Desc:
        'Final-year competency targets for the BUT GEII Automation & Industrial IT degree, currently being validated at IUT of Toulon and Naval Group (Dept. 2EA).',
      but3Badge: '4 blocks · BUT 3 2026–2027',
      but3InProgress: 'BUT 3 · In progress',
      targetLevelPrefix: 'Target level',
      but3ProjectsSoon:
        'Linked projects: IUT & Naval Group 2026–2027 (upcoming)',
      but3AttachedProjectsLabel: 'BUT 3 projects linked to this skill',
      but3AcPending: 'Upcoming',
      case02Eyebrow: 'PANEL 02 · PRO TOOLS & ENGINEERING SOFTWARE',
      case02Title: 'Pro Tools linked to projects',
      case02Desc:
        'Select a professional tool (KiCad, Fusion 360, Bambu Studio, EcoStruxure Control Expert, LabView…) to inspect the projects or BUT 3 skills where it is used.',
      toolsCountSuffix: 'tools & environments',
      filterInProjects: 'Filter in Projects',
      toolProjectsLabel: 'Linked projects',
      toolCompetencesLabel: 'Skills mobilized',
      acCountSuffix: 'ACs',
      toolBut3Badge: 'BUT 3',
      toolNoProjectFallback:
        'Tool mobilized on the BUT 3 track (project sheet upcoming).',
    },
    acDetail: {
      notFoundEyebrow: 'AC SHEET NOT FOUND',
      notFoundTitlePrefix: 'Unknown skill code',
      notFoundDesc: 'No Critical Learning Outcome sheet matches this code.',
      backToSkills: 'Back to Skills',
      skillsBreadcrumb: 'Skills',
      validatedSuffix: 'Validated',
      inProgressSuffix: 'In progress',
      evalPending: 'TBD',
      acquiredEval: 'Acquired evaluation',
      iutConformity: 'IUT of Toulon Portfolio Compliance · GEII',
      bloc01Eyebrow: '01 · EVIDENCE & TRACES',
      bloc01Title: 'Factual evidence and documented achievements',
      allTraces: 'All traces',
      traceLabel: 'Trace',
      scoreTraceLabel: 'Trace score',
      zoomProofPrefix: 'Zoom on evidence:',
      photoSlotTitle: 'Reserved photo slot (upcoming)',
      photoSlotDesc:
        'Field photos and screenshots for this trace will be added soon.',
      axisOnTrace: 'Observed improvement area on this trace:',
      bloc02Eyebrow: '02 · LINKED PROJECTS',
      bloc02Title: 'Associated professional & academic situations',
      bloc02Hint: '1-click navigation to the complete case study',
      noPhotoLabel: 'Technical sheet · no field photo',
      openCaseStudy: 'Open case study',
      bloc03Eyebrow: '03 · JUSTIFIED SELF-ASSESSMENT',
      acquiredLevelPrefix: 'Acquired level:',
      masteryLabel: 'Skill mastery',
      ac2201ProgressNote:
        'Field progression demonstrated: 50% (SSN Rubis) → 100% (Full FDI test bench validation).',
      detailedJustification: 'Detailed technical justification',
      blockPrefix: 'Block:',
      statusValidated: 'Status: Validated',
      bloc04Eyebrow: '04 · IMPROVEMENT AXES',
      bloc04Title: 'Professional reflection & growth targets',
      but3GrowthBefore:
        'These improvement axes directly drive autonomy growth targeted in ',
      but3GrowthStrong: 'BUT 3 GEII AII Track (2026–2027)',
      but3GrowthAfter: ' during the Naval Group apprenticeship.',
      prevAc: 'Previous AC sheet',
      frameworkBtn: 'Framework (22 ACs)',
      nextAc: 'Next AC sheet',
    },
    contact: {
      eyebrow:
        'TOULON, FRANCE · AVAILABLE FOR ENGINEERING & INDUSTRY OPPORTUNITIES',
      title: 'Let’s build reliable systems.',
      intro:
        'BUT 3 GEII apprentice (Automation & Industrial IT) at IUT of Toulon and Naval Group Department 2EA, I am available to discuss electronics, industrial automation, naval maintenance (ISS) or engineering school opportunities.',
      directEmail: 'DIRECT EMAIL',
      copy: 'Copy',
      copied: 'Copied!',
      linkedinLabel: 'LINKEDIN',
      linkedinValue: 'Deniz YALCINKAYA — Professional profile',
      githubLabel: 'GITHUB',
      cvEyebrow: 'CURRICULUM VITAE · PDF',
      updated2026: 'Updated 2026',
      cvBullets: [
        {
          bold: 'BUT 3 GEII AII Track',
          rest: '— IUT of Toulon (La Garde Campus)',
        },
        {
          bold: '3-year Apprenticeship at Naval Group Toulon',
          rest: '— Dept. 2EA (ISS for Surface Ships & Submarines)',
        },
        {
          bold: 'BR Electrical Clearance',
          rest: '· Electronics (KiCad), Automation, Supervision (LabView / ESP32 / Shelly EM)',
        },
      ],
      downloadCv: 'Download Resume (PDF) ↓',
      openTab: 'Preview in new tab ↗',
      formEyebrow: 'DIRECT MESSAGE',
      formTitle: 'Send a quick message',
      nameLabel: 'Name / Company',
      namePlaceholder: 'e.g. Jane Doe · Naval Group',
      emailLabel: 'Email address',
      emailPlaceholder: 'name@company.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'e.g. Apprenticeship / Engineering / Project',
      messageLabel: 'Message',
      messagePlaceholder: 'Your message...',
      errRequired: 'Please fill in all fields before sending.',
      errInvalidEmail: 'Please enter a valid email address.',
      sentStatusPrefix:
        'Your mail client has been opened with a pre-filled message to',
      directMailClient: 'Opens directly in your email client',
      sendBtn: 'Send message',
    },
    lightbox: {
      viewerAria: 'Technical image viewer',
      hints: 'Arrows ← → · Esc to close · Double-click to zoom',
      zoomOut: 'Zoom out',
      resetZoom: 'Reset zoom to 1x',
      zoomIn: 'Zoom in',
      close: 'Close viewer',
      prevImg: 'Previous image',
      nextImg: 'Next image',
      captionLabel: 'Technical caption',
      showProofPrefix: 'Show evidence',
    },
    schematics: {
      inspectAriaHint: 'Press Enter to inspect.',
      swipeMobile: 'Swipe horizontally to explore the diagram ↔',
      linkedSkills: 'Linked skills',
      openProjectPrefix: 'Open project:',
      cmt: {
        badgeAc: 'AC23.03 · CMT Andromède',
        badgeSkill: 'Maintain · Lvl. 1 · CMT Andromède',
        subtitle: 'Stabilization & alarm chain',
        title: 'Step-by-step troubleshooting on electronic schematics',
        faultBtnActive: 'Fault simulated · Switch to nominal',
        faultBtnNominal: 'Nominal mode · Simulate fault',
        branchMain: 'MAIN BRANCH · STABILIZATION CONTROL LOOP',
        branchAlarm: 'ALARM BRANCH · SIGNALING & SAFETY',
        drift: 'DRIFT',
        inhibited: 'INHIBITED',
        command: 'COMMAND',
        faultOutOn: 'FAULT OUT ON',
        standby: 'STANDBY',
        alarm24v: '24V ALARM',
        openContact: 'OPEN',
        systemRole: 'System role:',
        folioChecksTitle: 'Electronic schematic folio checks',
        stepsTitleAc: 'Step-by-step troubleshooting (AC23.03)',
        stepsTitleSkill: 'Step-by-step troubleshooting (Maintain · Lvl. 1)',
      },
      sae401: {
        badge: 'SAÉ 4.01 · Energy Supervision',
        subtitle: 'Dual Clamp & LabView Automation',
        title:
          'Power 1 & 2 Measurement Architecture → Shelly EM → Web HTTP & LabView',
        legendSensors: 'Clamps (Ch. 1 & 2)',
        legendGateway: 'Shelly EM · Web HTTP',
        legendAuto: 'LabView (Automation)',
        band1: 'FIELD ACQUISITION · POWER MEASUREMENT ON ANY 2 DEVICES',
        band2:
          'SHELLY EM GATEWAY & DUAL VISUALIZATION (HTTP WEB + LABVIEW AUTOMATION)',
        clamp1: 'Clamp 1 · Power 1',
        clamp2: 'Clamp 2 · Power 2',
        webHttpFlow: 'Local HTTP Web UI',
        httpGetFlow: 'HTTP GET /emeter/1 · JSON',
      },
      solar: {
        badgeSae: 'Personal Projects ↔ SAÉ 4.01 Synergy',
        badgePerso: 'Personal Projects Coupling',
        subSae: '3 kW Energy Ecosystem & Supervision',
        subPerso: 'Home 3 kW Ecosystem & ESP32',
        titleSae: 'Power, Shelly EM Metrology & Supervision Architecture',
        titlePerso: '3 kW Solar, Shelly EM & ESP32 Display Architecture',
        legendPower: 'Power Flow · Amber',
        legendMetro: 'Metrology Flow · Emerald',
        legendData: 'HTTP/JSON Data · Gold',
        bandPower: 'POWER CHAIN · 3 kW SELF-CONSUMPTION',
        bandMetroSae:
          'METROLOGY & IoT DATA CHAIN · HTTP / JSON API (242.82 V · PF)',
        bandMetroPerso:
          'METROLOGY & EMBEDDED DISPLAY CHAIN · SHELLY EM → ESP32',
        clamp1Sae: 'Clamp 1 · PV Production',
        clamp1Perso: 'Clamp 1 · Solar enclosure incoming phase',
        clamp2Sae: 'Clamp 2 · Grid Balance (Import / Export)',
        clamp2Perso: 'Clamp 2 · Main breaker incoming phase',
        espFlowPerso: 'Wi-Fi · Local LAN HTTP requests → ESP32 (living room)',
      },
    },
  },
};

export function getCompetenceDisplayName(
  name: CompetenceName,
  lang: Language
): string {
  if (lang === 'fr') return name;
  switch (name) {
    case 'Concevoir':
      return 'Design';
    case 'Vérifier':
      return 'Verify';
    case 'Maintenir':
      return 'Maintain';
    case 'Intégrer':
      return 'Integrate';
  }
}

export function getCategoryLabel(
  category: ProjectCategory,
  lang: Language,
  variant: 'short' | 'medium' | 'long' = 'medium'
): string {
  if (lang === 'fr') {
    if (variant === 'short') {
      return category === 'sae' ? 'Univ' : category === 'naval' ? 'Pro' : 'Perso';
    }
    if (variant === 'long') {
      return category === 'sae'
        ? 'Projet Univ · SAÉ IUT'
        : category === 'naval'
          ? 'Projet Pro · Naval Group'
          : 'Projet Perso';
    }
    return category === 'sae'
      ? 'Projet Univ · SAÉ'
      : category === 'naval'
        ? 'Projet Pro · Naval Group'
        : 'Projet Perso';
  }

  if (variant === 'short') {
    return category === 'sae' ? 'Acad' : category === 'naval' ? 'Pro' : 'Pers';
  }
  if (variant === 'long') {
    return category === 'sae'
      ? 'Academic · IUT SAÉ'
      : category === 'naval'
        ? 'Industry Pro · Naval Group'
        : 'Personal Project';
  }
  return category === 'sae'
    ? 'Academic · SAÉ'
    : category === 'naval'
      ? 'Pro · Naval Group'
      : 'Personal';
}
