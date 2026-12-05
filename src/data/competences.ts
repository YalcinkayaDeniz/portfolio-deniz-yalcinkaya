import type {
  AcFiche,
  But3CompetenceBlock,
  CompetenceBlock,
} from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assetUrl';

export const COMPETENCE_BLOCKS: CompetenceBlock[] = [
  {
    id: 'concevoir-1',
    competence: 'Concevoir',
    levelNumber: 1,
    butLevel: 'BUT1',
    title: 'Concevoir · Niveau 1',
    subtitle:
      "Mener une conception partielle intégrant une démarche projet jusqu'au dossier de fabrication",
    evalRange: '50–80 %',
    acCodes: ['AC11.01', 'AC11.02', 'AC11.03'],
  },
  {
    id: 'verifier-1',
    competence: 'Vérifier',
    levelNumber: 1,
    butLevel: 'BUT1',
    title: 'Vérifier · Niveau 1',
    subtitle:
      "Effectuer des mesures et essais simples pour vérifier les performances d'un système",
    evalRange: '30–50 %',
    acCodes: ['AC12.01', 'AC12.02', 'AC12.03'],
  },
  {
    id: 'concevoir-2',
    competence: 'Concevoir',
    levelNumber: 2,
    butLevel: 'BUT2',
    title: 'Concevoir · Niveau 2',
    subtitle:
      "Concevoir la partie GEII d'un système complexe en maîtrisant les risques techniques",
    evalRange: '70–90 %',
    acCodes: ['AC21.01', 'AC21.02'],
  },
  {
    id: 'verifier-2',
    competence: 'Vérifier',
    levelNumber: 2,
    butLevel: 'BUT2',
    title: 'Vérifier · Niveau 2',
    subtitle:
      'Mettre en place un protocole de tests et mesures pour valider un système industriel',
    evalRange: '50–100 %',
    highlightRing: true,
    acCodes: ['AC22.01', 'AC22.02'],
  },
  {
    id: 'maintenir-1',
    competence: 'Maintenir',
    levelNumber: 1,
    butLevel: 'BUT2',
    title: 'Maintenir · Niveau 1',
    subtitle:
      'Assurer la maintenance préventive, corrective et le diagnostic pas à pas',
    evalRange: '50–80 %',
    highlightRing: true,
    acCodes: ['AC23.01', 'AC23.02', 'AC23.03', 'AC23.04'],
  },
  {
    id: 'integrer-1',
    competence: 'Intégrer',
    levelNumber: 1,
    butLevel: 'BUT2',
    title: 'Intégrer · Niveau 1',
    subtitle:
      "Installer, câbler et mettre en service un système conformément aux procédures",
    evalRange: '60–80 %',
    highlightRing: true,
    acCodes: ['AC24.01', 'AC24.02'],
  },
];

const RAW_AC_FICHES: AcFiche[] = [
  {
    code: 'AC11.01',
    title: "Produire une analyse fonctionnelle d'un système simple",
    competenceName: 'Concevoir',
    levelLabel: 'Concevoir · Niveau 1',
    butLevel: 'BUT1',
    status: 'validated',
    blockId: 'concevoir-1',
    evaluation: 60,
    evaluationDisplay: '60 %',
    justification:
      "Identification des entrées/sorties et modélisation des fonctions de la carte intelligente SmartLight via un diagramme SysML BDD en début de SAÉ 1.01.",
    improvementAxes: [
      'Intégrer des contraintes industrielles réelles plus complexes dès le cahier des charges.',
    ],
    projectIds: ['sae-smartlight'],
    traces: [
      {
        id: 'trace-ac1101-1',
        label: 'SAÉ 1.01 — SmartLight (SysML BDD)',
        context: 'SAÉ 1.01 SmartLight · IUT de Toulon',
        score: 60,
        description:
          "Identification des entrées/sorties et conception fonctionnelle de la carte d'éclairage intelligent sous diagramme de définition de blocs SysML.",
        improvementAxis:
          'Intégrer des contraintes industrielles réelles plus complexes.',
        images: [
          {
            src: './images/preuves/smartlight-sysml-bdd.png',
            alt: 'Diagramme SysML BDD du projet SmartLight',
            caption: 'Diagramme de définition de blocs SysML — SmartLight',
          },
        ],
      },
    ],
  },
  {
    code: 'AC11.02',
    title:
      'Réaliser un prototype pour des solutions techniques matériel et/ou logiciel',
    competenceName: 'Concevoir',
    levelLabel: 'Concevoir · Niveau 1',
    butLevel: 'BUT1',
    status: 'validated',
    blockId: 'concevoir-1',
    evaluation: 80,
    evaluationDisplay: '80 %',
    justification:
      'Routage complet du circuit imprimé SmartLight sous KiCad, brasage des composants sur PCB et programmation embarquée Arduino.',
    improvementAxes: [
      'Améliorer la propreté des soudures au four (refusion CMS).',
    ],
    projectIds: ['sae-smartlight'],
    traces: [
      {
        id: 'trace-ac1102-1',
        label: 'SAÉ 1.01 — Routage PCB KiCad & Assemblage',
        context: 'SAÉ 1.01 SmartLight · IUT de Toulon',
        score: 80,
        description:
          'Routage de la carte SmartLight en utilisant le logiciel KiCad, brasage des composants sur le circuit imprimé et validation logicielle.',
        improvementAxis: 'Améliorer la propreté des soudures au four.',
        images: [
          {
            src: './images/preuves/smartlight-pcb-kicad-3d.png',
            alt: 'Vue 3D du PCB SmartLight sous KiCad',
            caption: 'Rendu 3D du prototype PCB SmartLight sous KiCad',
          },
        ],
      },
    ],
  },
  {
    code: 'AC11.03',
    title: "Rédiger un dossier de fabrication à partir d'un dossier de conception",
    competenceName: 'Concevoir',
    levelLabel: 'Concevoir · Niveau 1',
    butLevel: 'BUT1',
    status: 'validated',
    blockId: 'concevoir-1',
    evaluation: 50,
    evaluationDisplay: '50 %',
    justification:
      "Génération de l'ensemble des fichiers de production industrielle (couches cuivre, vernis épargne, sérigraphie, perçage Gerber) depuis KiCad.",
    improvementAxes: [
      "Nommer rigoureusement les fichiers afin d'y associer une nomenclature (BOM) normalisée.",
    ],
    projectIds: ['sae-smartlight'],
    traces: [
      {
        id: 'trace-ac1103-1',
        label: 'SAÉ 1.01 — Exportation des fichiers Gerber',
        context: 'SAÉ 1.01 SmartLight · IUT de Toulon',
        score: 50,
        description:
          "Génération de l'ensemble des fichiers nécessaires à la production de la carte électronique SmartLight.",
        improvementAxis:
          "Nommer les fichiers afin d'y insérer une nomenclature.",
        images: [
          {
            src: './images/preuves/smartlight-gerber-files.png',
            alt: 'Fichiers Gerber générés pour la carte SmartLight',
            caption: 'Jeu de fichiers Gerber prêts pour la fabrication du PCB',
          },
        ],
      },
    ],
  },
  {
    code: 'AC12.01',
    title: "Appliquer une procédure d'essai",
    competenceName: 'Vérifier',
    levelLabel: 'Vérifier · Niveau 1',
    butLevel: 'BUT1',
    status: 'validated',
    blockId: 'verifier-1',
    evaluation: 50,
    evaluationDisplay: '50 %',
    justification:
      "Exécution d'essais méthodiques sur une maquette domotique pilotée par automate : mesures de température par sonde PT100 et contrôle des signaux TOR.",
    improvementAxes: [
      'Être encore plus rigoureux sur la traçabilité des mesures effectuées sur la maquette.',
    ],
    projectIds: ['sae-domotique'],
    traces: [
      {
        id: 'trace-ac1201-1',
        label: 'SAÉ 1.02 — Essais PT100 & Signaux TOR',
        context: 'SAÉ 1.02 Maquette Domotique · IUT de Toulon',
        score: 50,
        description:
          "Exécution d'essais méthodiques (mesure de température par sonde PT100, tests de signaux TOR) commandés par automate UniLogic / UniStream.",
        improvementAxis:
          'Être rigoureux sur les mesures effectuées sur la maquette.',
        images: [
          {
            src: './images/preuves/maquette-domotique-automate.png',
            alt: 'Maquette domotique et automate programmable lors des essais',
            caption: 'Banc d’essai maquette domotique et automate',
          },
        ],
      },
    ],
  },
  {
    code: 'AC12.02',
    title: 'Identifier un dysfonctionnement',
    competenceName: 'Vérifier',
    levelLabel: 'Vérifier · Niveau 1',
    butLevel: 'BUT1',
    status: 'validated',
    blockId: 'verifier-1',
    evaluation: 40,
    evaluationDisplay: '40 %',
    justification:
      "Détection d'une anomalie sur le signal de retour du capteur infrarouge lors des tests embarqués du robot détecteur d'obstacles sous Arduino.",
    improvementAxes: [
      'Être rigoureux sur les mesures effectuées sur la maquette et systématiser les contrôles à l’oscilloscope.',
    ],
    projectIds: ['sae-robot-rauch'],
    traces: [
      {
        id: 'trace-ac1202-1',
        label: "SAÉ 2.01 — Diagnostic retour capteur IR (Robot)",
        context: "SAÉ 2.01 Robot détecteur d'obstacle · IUT de Toulon",
        score: 40,
        description:
          "Détection d'une erreur de retour du signal du capteur infrarouge dans la boucle de commande Arduino.",
        improvementAxis:
          'Être rigoureux sur les mesures effectuées sur la maquette.',
        images: [
          {
            src: './images/preuves/robot-ir-code-arduino.png',
            alt: 'Code Arduino et test du capteur infrarouge',
            caption: 'Code Arduino et mise en évidence du retour capteur IR',
          },
        ],
      },
    ],
  },
  {
    code: 'AC12.03',
    title: 'Décrire un dysfonctionnement',
    competenceName: 'Vérifier',
    levelLabel: 'Vérifier · Niveau 1',
    butLevel: 'BUT1',
    status: 'validated',
    blockId: 'verifier-1',
    evaluation: 30,
    evaluationDisplay: '30 %',
    justification:
      'Interprétation et rédaction des écarts fréquentiels et de gain observés entre le modèle théorique et les relevés pratiques sur un filtre passe-bande de Rauch.',
    improvementAxes: [
      'Améliorer la clarté des graphiques comparatifs (théorique vs réel) dans les rapports.',
    ],
    projectIds: ['sae-robot-rauch'],
    traces: [
      {
        id: 'trace-ac1203-1',
        label: 'SAÉ 2.01 — Écarts théorique vs réel (Filtre de Rauch)',
        context: 'SAÉ 2.01 Filtre passe-bande structure de Rauch · IUT de Toulon',
        score: 30,
        description:
          'Interprétation et rédaction des écarts observés entre les valeurs théoriques calculées et les mesures pratiques sur le filtre passe-bande.',
        improvementAxis:
          'Améliorer la clarté des graphiques comparatifs (théorique vs réel) dans les rapports.',
        images: [
          {
            src: './images/preuves/filtre-rauch-bode.png',
            alt: 'Diagramme de Bode comparatif du filtre passe-bande de Rauch',
            caption: 'Relevé fréquentiel comparatif du filtre de Rauch',
          },
        ],
      },
    ],
  },
  {
    code: 'AC21.01',
    title: "Proposer des solutions techniques liées à l'analyse fonctionnelle",
    competenceName: 'Concevoir',
    levelLabel: 'Concevoir · Niveau 2',
    butLevel: 'BUT2',
    status: 'validated',
    blockId: 'concevoir-2',
    evaluation: 70,
    evaluationDisplay: '70 %',
    justification:
      "Étude d'encombrement mécanique, choix du matériau (ABS), modélisation CAO et impression 3D d'équerres de fixation internes pour le banc de régulation FDI, ainsi que l'intégration d'un boîtier 3D pour l'afficheur ESP32.",
    improvementAxes: [
      'Améliorer la finition des pièces mécaniques imprimées en 3D et optimiser les tolérances d’assemblage.',
    ],
    projectIds: ['naval-fdi-regulation', 'perso-afficheur-esp32'],
    traces: [
      {
        id: 'trace-ac2101-1',
        label: 'Naval Group — Équerres 3D ABS (Banc FDI)',
        context: 'Naval Group · Banc de régulation de température FDI',
        score: 70,
        description:
          "Étude d'encombrement mécanique, sélection du matériau, modélisation et impression 3D d'équerres de fixation internes en plastique ABS.",
        improvementAxis: 'Améliorer la finition des pièces mécaniques.',
        images: [
          {
            src: './images/preuves/fdi-banc-equerre-3d-abs.png',
            alt: 'Équerre 3D ABS du banc FDI',
            caption: 'Équerres de fixation internes imprimées en 3D ABS (Banc FDI)',
          },
        ],
      },
    ],
  },
  {
    code: 'AC21.02',
    title: 'Dérisquer les solutions techniques retenues',
    competenceName: 'Concevoir',
    levelLabel: 'Concevoir · Niveau 2',
    butLevel: 'BUT2',
    status: 'validated',
    blockId: 'concevoir-2',
    evaluation: 90,
    evaluationDisplay: '90 %',
    justification:
      "Insertion et dimensionnement d'un fusible en entrée sur la carte de puissance du ventilateur industriel (SAÉ 3.01-02), complété par le dimensionnement des protections AC/DC du projet photovoltaïque 3 kW.",
    improvementAxes: [
      'Sélectionner systématiquement des fusibles rapides ou temporisés selon les courbes d’appel de courant.',
    ],
    projectIds: ['sae-ventilateur', 'perso-photovoltaique-3kw'],
    traces: [
      {
        id: 'trace-ac2102-1',
        label: 'SAÉ 3.01-02 — Protection fusible carte de puissance',
        context: "SAÉ 3.01-02 · Contrôle d'un Ventilateur industriel",
        score: 90,
        description:
          "Insertion d'un fusible en entrée du circuit sur la carte de puissance afin de la protéger contre un courant trop important.",
        improvementAxis: 'Utiliser des fusibles rapides ou temporisés.',
        images: [
          {
            src: './images/preuves/ventilateur-industriel-schema-fusible.png',
            alt: 'Schéma électrique avec fusible de protection en entrée',
            caption: 'Schéma de protection par fusible en entrée de carte',
          },
        ],
      },
    ],
  },
  {
    code: 'AC22.01',
    title:
      "Identifier les tests et mesures à mettre en place pour valider le fonctionnement d'un système",
    competenceName: 'Vérifier',
    levelLabel: 'Vérifier · Niveau 2',
    butLevel: 'BUT2',
    status: 'validated',
    blockId: 'verifier-2',
    evaluation: 100,
    evaluationDisplay: '50 % → 100 %',
    justification:
      "Progression nette entre deux interventions majeures chez Naval Group : d'abord la définition d'un protocole à l'analyseur de puissance sur le GCF du SNA type Rubis (50 %, limite 64 kVA), puis la maîtrise complète (100 %) sur la validation thermique par cycles de chauffe du banc de régulation FDI.",
    improvementAxes: [
      'Être plus précis sur l’analyse de la variation de fréquence du moteur (GCF).',
      'Maintenir la résistance chauffante sur un support résistant aux hautes températures (Banc FDI).',
    ],
    projectIds: [
      'naval-sna-rubis',
      'naval-fdi-regulation',
      'perso-afficheur-esp32',
    ],
    traces: [
      {
        id: 'trace-ac2201-rubis',
        label: 'Trace 1 · Naval Group — GCF SNA type Rubis (50 %)',
        context: 'Naval Group · Test et mesure sur SNA type Rubis (Améthyste)',
        score: 50,
        description:
          "Définition d'un protocole de contrôle sur un Groupe Convertisseur Force réversible 450V (AC) ↔ 150V (DC). Planification de mesures à l'analyseur de puissance à vide et en charge (limite à 64 kVA) pour valider la régulation.",
        improvementAxis:
          'Être plus précis sur la variation de fréquence du moteur.',
        images: [
          {
            src: './images/preuves/sna-rubis-groupe-convertisseur-force.jpg',
            alt: 'Groupe Convertisseur Force SNA Rubis',
            caption: 'Groupe Convertisseur Force 450V AC ↔ 150V DC (64 kVA)',
          },
        ],
      },
      {
        id: 'trace-ac2201-fdi',
        label: 'Trace 2 · Naval Group — Banc Régulation FDI (100 %)',
        context: 'Naval Group · Prototype du banc de régulation de température FDI',
        score: 100,
        description:
          'Validation finale de la chaîne de régulation de température avec exécution de tests complets de cycles de chauffe sur sonde PT et cartouche chauffante.',
        improvementAxis:
          'Maintenir la résistance chauffante sur un support résistant à la chaleur.',
        images: [
          {
            src: './images/preuves/fdi-coffret-connectique-essais.png',
            alt: 'Connectique et essais cycles de chauffe du banc FDI',
            caption: 'Campagne de validation complète sur banc FDI',
          },
          {
            src: './images/preuves/fdi-sonde-pt.png',
            alt: 'Sonde de température PT du banc FDI',
            caption: 'Sonde PT de mesure de la boucle thermique',
          },
          {
            src: './images/preuves/fdi-cartouche-chauffante.png',
            alt: 'Cartouche chauffante du banc FDI',
            caption: 'Cartouche chauffante testée en cycles de chauffe',
          },
        ],
      },
    ],
  },
  {
    code: 'AC22.02',
    title:
      "Élaborer et exécuter une procédure d'essai pour valider la conformité d'un système",
    competenceName: 'Vérifier',
    levelLabel: 'Vérifier · Niveau 2',
    butLevel: 'BUT2',
    status: 'validated',
    blockId: 'verifier-2',
    evaluation: 85,
    evaluationDisplay: '85 %',
    justification:
      "Élaboration et exécution de protocoles de qualification sur les cycles de chauffe du banc FDI (contrôle de dérive, sécurité thermique et connectique essais) ainsi que la vérification des grandeurs électriques en charge sur l'installation photovoltaïque 3 kW.",
    improvementAxes: [
      "Formaliser systématiquement des fiches d'essais avec critères de conformité chiffrés avant campagne.",
    ],
    projectIds: ['naval-fdi-regulation', 'perso-photovoltaique-3kw'],
    traces: [
      {
        id: 'trace-ac2202-1',
        label: 'Naval Group — Protocole de qualification thermique FDI',
        context: 'Naval Group · Banc de régulation de température FDI',
        score: 85,
        description:
          "Mise en place et exécution du protocole d'essai sur la chaîne complète (sonde PT, régulateur, sécurité et cartouche chauffante) jusqu'à validation de la conformité.",
        improvementAxis:
          'Formaliser davantage les procès-verbaux d’essais et critères d’acceptation.',
        images: [
          {
            src: './images/preuves/fdi-coffret-connectique-essais.png',
            alt: 'Interface d’essais du banc de régulation FDI',
            caption: 'Protocole et connectique de validation du banc FDI',
          },
        ],
      },
    ],
  },
  {
    code: 'AC23.01',
    title:
      "Exécuter l'entretien et le contrôle d'un système en respectant une procédure",
    competenceName: 'Maintenir',
    levelLabel: 'Maintenir · Niveau 1',
    butLevel: 'BUT2',
    status: 'validated',
    blockId: 'maintenir-1',
    evaluation: 70,
    evaluationDisplay: '70 %',
    justification:
      'Contrôle préventif et mesure des valeurs de capacité des racks de condensateurs sur la propulsion électrique du CMT Andromède au LCR-mètre BK880 selon la gamme de maintenance.',
    improvementAxes: [
      'Utiliser systématiquement le VAT (Vérificateur d’Absence de Tension) après décharge des condensateurs.',
    ],
    projectIds: ['naval-cmt-andromede'],
    traces: [
      {
        id: 'trace-ac2301-1',
        label: 'Naval Group — Contrôle condensateurs (CMT Andromède)',
        context:
          'Naval Group · Maintenance préventive propulsion électrique (CMT Andromède)',
        score: 70,
        description:
          'Mesure méthodique des valeurs de capacité des racks de condensateurs de puissance à l’aide du LCR-mètre BK880.',
        improvementAxis:
          'Utiliser le VAT après décharge des condensateurs.',
        images: [
          {
            src: './images/preuves/cmt-condensateur-puissance.png',
            alt: 'Rack de condensateurs de puissance du CMT Andromède',
            caption: 'Racks de condensateurs de puissance contrôlés',
          },
          {
            src: './images/preuves/cmt-lcrmetre-bk880.png',
            alt: 'LCR-mètre BK880 utilisé pour les mesures de capacité',
            caption: 'Relevé capacitif au LCR-mètre BK880',
          },
        ],
      },
    ],
  },
  {
    code: 'AC23.02',
    title:
      'Exécuter une opération de maintenance (corrective, préventive, améliorative)',
    competenceName: 'Maintenir',
    levelLabel: 'Maintenir · Niveau 1',
    butLevel: 'BUT2',
    status: 'validated',
    blockId: 'maintenir-1',
    evaluation: 80,
    evaluationDisplay: '80 %',
    justification:
      'Intervention corrective sur la chaîne de mesure de cran du Moteur Principal du CMT Andromède avec remise en état du bornier de la carte électronique.',
    improvementAxes: [
      'Utiliser du frein filet pour éviter un desserrage des vis lors des vibrations du moteur.',
    ],
    projectIds: ['naval-cmt-andromede'],
    traces: [
      {
        id: 'trace-ac2302-1',
        label: 'Naval Group — Remise en état carte cran moteur',
        context:
          'Naval Group · Intervention corrective chaîne de cran Moteur Principal (CMT Andromède)',
        score: 80,
        description:
          'Remise en état du bornier et vérification mécanique/électrique de la carte électronique de mesure de cran moteur.',
        improvementAxis:
          'Utiliser du frein filet pour éviter un desserrage des vis lors des vibrations du moteur.',
        images: [
          {
            src: './images/preuves/cmt-carte-electronique-cran-moteur.png',
            alt: 'Carte électronique de la chaîne de mesure de cran moteur',
            caption: 'Carte électronique du cran moteur remise en état',
          },
        ],
      },
    ],
  },
  {
    code: 'AC23.03',
    title: 'Diagnostiquer un dysfonctionnement dans le système',
    competenceName: 'Maintenir',
    levelLabel: 'Maintenir · Niveau 1',
    butLevel: 'BUT2',
    status: 'validated',
    blockId: 'maintenir-1',
    evaluation: 50,
    evaluationDisplay: '50 %',
    justification:
      "Expertise d'une panne (blocage avec alarme visuelle) sur l'appareil à stabiliser du CMT Andromède par analyse pas à pas des schémas électroniques sur la chaîne Gyromètre → Automate → Alarme visuelle → Relais → Stabilisation.",
    improvementAxes: [
      "Être plus méthodique sur la recherche d'éléments et de renvois de folios sur les schémas électroniques.",
    ],
    projectIds: ['naval-cmt-andromede'],
    hasInteractiveSchematic: 'ac2303',
    traces: [
      {
        id: 'trace-ac2303-1',
        label: 'Naval Group — Expertise panne appareil à stabiliser',
        context:
          "Naval Group · Expertise de panne sur l'appareil à stabiliser (CMT Andromède)",
        score: 50,
        description:
          "Recherche de l'origine d'un blocage (alarme visuelle) en analysant pas à pas les schémas électroniques : Gyromètre, Automate, Alarme visuelle, Relais et Stabilisation.",
        improvementAxis:
          "Être plus méthodique sur la recherche d'éléments sur les schémas électroniques.",
        images: [
          {
            src: './images/preuves/naval-cmt-andromede.jpg',
            alt: 'CMT Andromède',
            caption: 'Chasseur de Mines Tripartite (CMT) Andromède',
          },
          {
            src: './images/preuves/flf-banc-hydraulique-1.jpg',
            alt: 'Banc d’essai pompes hydrauliques de stabilisation',
            caption: 'Banc d’essai des systèmes de stabilisation (FLF Aconit)',
          },
        ],
      },
    ],
  },
  {
    code: 'AC23.04',
    title: 'Identifier la cause racine du dysfonctionnement',
    competenceName: 'Maintenir',
    levelLabel: 'Maintenir · Niveau 1',
    butLevel: 'BUT2',
    status: 'validated',
    blockId: 'maintenir-1',
    evaluation: 80,
    evaluationDisplay: '80 %',
    justification:
      "Analyse d'un dysfonctionnement de réception des mesures du compteur d'énergie Shelly EM vers un indicateur numérique sur le logiciel de supervision LabView jusqu'à l'identification précise de la cause racine dans le VI HTTP.",
    improvementAxes: [
      'Simplifier le programme en utilisant des librairies natives proposées par LabView.',
    ],
    projectIds: ['sae-shelly-em'],
    traces: [
      {
        id: 'trace-ac2304-1',
        label: 'SAÉ 4.01 — Diagnostic réception HTTP sous LabView',
        context: "SAÉ 4.01 · Amélioration d'un système (LabView & Shelly EM)",
        score: 80,
        description:
          "Analyse d'un dysfonctionnement sur la réception de mesure du compteur d'énergie sur un indicateur numérique sous LabView.",
        improvementAxis:
          'Simplifier le programme en utilisant des librairies proposées par LabView.',
        images: [
          {
            src: './images/preuves/sae401-labview-vi-http.png',
            alt: 'Diagramme bloc LabView pour requête HTTP Shelly EM',
            caption: 'VI LabView — Diagnostic de la chaîne de requête HTTP',
          },
        ],
      },
    ],
  },
  {
    code: 'AC24.01',
    title: "Appliquer la procédure d'installation d'un système",
    competenceName: 'Intégrer',
    levelLabel: 'Intégrer · Niveau 1',
    butLevel: 'BUT2',
    status: 'validated',
    blockId: 'integrer-1',
    evaluation: 60,
    evaluationDisplay: '60 %',
    justification:
      "Implantation mécanique et raccordement électrique complet de tous les composants de commande, de mesure et de sécurité sur les faces usinées du boîtier du banc de régulation de température FDI, ainsi que l'intégration de l'installation solaire 3 kW.",
    improvementAxes: [
      'Améliorer la qualité des fixations mécaniques afin d’assurer un maintien durable des composants.',
    ],
    projectIds: ['naval-fdi-regulation', 'perso-photovoltaique-3kw'],
    traces: [
      {
        id: 'trace-ac2401-1',
        label: 'Naval Group — Implantation & Câblage coffret FDI',
        context:
          'Naval Group · Prototype du banc de régulation de température FDI',
        score: 60,
        description:
          'Implantation mécanique et raccordement électrique de tous les composants de commande et de sécurité sur les faces usinées du boîtier.',
        improvementAxis:
          'Améliorer les qualités des fixations afin d’assurer le bon maintien des composants.',
        images: [
          {
            src: './images/preuves/fdi-coffret-face-avant-cablee.jpg',
            alt: 'Face avant câblée du coffret FDI',
            caption: 'Implantation et câblage complet en face avant du coffret FDI',
          },
          {
            src: './images/preuves/fdi-banc-coffret-usine.jpg',
            alt: 'Coffret métallique usiné du banc FDI',
            caption: 'Usinage mécanique du boîtier avant implantation',
          },
        ],
      },
    ],
  },
  {
    code: 'AC24.02',
    title: 'Exécuter la mise en service d’un système en respectant la procédure',
    competenceName: 'Intégrer',
    levelLabel: 'Intégrer · Niveau 1',
    butLevel: 'BUT2',
    status: 'validated',
    blockId: 'integrer-1',
    evaluation: 80,
    evaluationDisplay: '80 %',
    justification:
      'Raccordement des deux pinces ampèremétriques du Shelly EM, configuration de sa communication réseau et validation des affichages en service (SAÉ 4.01, afficheur ESP32 et centrale solaire 3 kW).',
    improvementAxes: [
      'Nommer et repérer physiquement les 2 pinces ampèremétriques dès le câblage.',
    ],
    projectIds: [
      'sae-shelly-em',
      'perso-afficheur-esp32',
      'perso-photovoltaique-3kw',
    ],
    traces: [
      {
        id: 'trace-ac2402-1',
        label: 'SAÉ 4.01 — Mise en service Shelly EM',
        context: "SAÉ 4.01 · Amélioration d'un système",
        score: 80,
        description:
          'Raccordement des pinces ampèremétriques pour mesurer les données électriques, configuration de la communication réseau et validation sur l’interface du Shelly EM.',
        improvementAxis: 'Nommer physiquement les 2 pinces ampèremétriques.',
        images: [
          {
            src: './images/preuves/sae401-shelly-em-ui.png',
            alt: 'Interface utilisateur Shelly EM après mise en service',
            caption: 'Interface Shelly EM opérationnelle après mise en service',
          },
        ],
      },
    ],
  },
];

export const AC_FICHES: AcFiche[] = RAW_AC_FICHES.map((ac) => ({
  ...ac,
  traces: ac.traces.map((trace) => ({
    ...trace,
    images: trace.images.map((img) => ({
      ...img,
      src: resolveAssetUrl(img.src),
    })),
  })),
}));

export const BUT3_BLOCKS: But3CompetenceBlock[] = [
  {
    id: 'but3-concevoir-3',
    competence: 'Concevoir',
    levelNumber: 3,
    title: 'Concevoir · Niveau 3',
    subtitle:
      "Concevoir l'architecture complète d'un système complexe en intégrant les contraintes normatives, sûreté et environnementales",
    acTargets: [
      {
        code: 'AC31.01',
        title:
          'Rédiger un dossier de spécification en intégrant les normes et contraintes industrielles',
      },
      {
        code: 'AC31.02',
        title:
          'Optimiser et justifier les choix d’architecture matérielle et logicielle',
      },
      {
        code: 'AC31.03',
        title:
          'Piloter la réalisation d’un système pluritechnologique jusqu’à la recette',
      },
    ],
  },
  {
    id: 'but3-verifier-3',
    competence: 'Vérifier',
    levelNumber: 3,
    title: 'Vérifier · Niveau 3',
    subtitle:
      'Élaborer une stratégie globale de qualification et de recette sur systèmes complexes en autonomie',
    acTargets: [
      {
        code: 'AC32.01',
        title:
          'Définir un plan de validation et de recette complet (usine et bord)',
      },
      {
        code: 'AC32.02',
        title:
          'Mettre en œuvre des moyens d’essais avancés et analyser la dispersion des mesures',
      },
      {
        code: 'AC32.03',
        title:
          'Statuer sur la conformité du système et émettre des réserves techniques argumentées',
      },
    ],
  },
  {
    id: 'but3-maintenir-2',
    competence: 'Maintenir',
    levelNumber: 2,
    title: 'Maintenir · Niveau 2',
    subtitle:
      'Piloter le diagnostic de pannes complexes, l’expertise multi-systèmes et la fiabilisation MCO',
    acTargets: [
      {
        code: 'AC33.01',
        title:
          'Organiser et planifier des opérations de maintenance préventive et conditionnelle',
      },
      {
        code: 'AC33.02',
        title:
          'Diagnostiquer un dysfonctionnement complexe sur système pluritechnologique',
      },
      {
        code: 'AC33.03',
        title:
          'Proposer et qualifier des actions d’amélioration et de fiabilisation (RETEX)',
      },
    ],
  },
  {
    id: 'but3-integrer-2',
    competence: 'Intégrer',
    levelNumber: 2,
    title: 'Intégrer · Niveau 2',
    subtitle:
      'Coordonner l’installation, l’interfaçage terrain et la mise en service opérationnelle en autonomie',
    acTargets: [
      {
        code: 'AC34.01',
        title:
          'Préparer et sécuriser l’implantation sur site ou à bord selon les habilitations',
      },
      {
        code: 'AC34.02',
        title:
          'Interfacer et paramétrer les sous-ensembles automatisme, puissance et supervision',
      },
      {
        code: 'AC34.03',
        title:
          'Conduire les essais à la mer / mise en service industrielle et livrer la documentation',
      },
    ],
  },
];
