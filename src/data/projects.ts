import type { Project } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assetUrl';

const RAW_PROJECTS: Project[] = [
  {
    id: 'sae-smartlight',
    indexLabel: '01',
    title: 'SmartLight — Système d’éclairage intelligent',
    subtitle: 'SAÉ 1.01 · BUT 1 GEII',
    category: 'sae',
    tag: 'SAÉ 1.01 · Conception & PCB',
    year: '2024–2025',
    summary:
      'Conception complète d’une carte d’éclairage intelligent sous Arduino, de la modélisation SysML jusqu’au routage KiCad, l’assemblage des composants et la génération des fichiers Gerber.',
    context:
      "Projet fondateur de BUT 1 GEII (90 h) visant à concevoir, prototyper et documenter un système d'éclairage intelligent commandé par microcontrôleur, en respectant une chaîne complète d'ingénierie électronique.",
    realization: [
      'Analyse fonctionnelle et modélisation structurelle sous SysML (diagramme BDD) avec identification complète des entrées/sorties de la carte.',
      'Saisie de schéma et routage du circuit imprimé sous KiCad, suivi du brasage et de l’assemblage des composants (soudure et wrapping).',
      'Codage embarqué sous Arduino (C/C++) et génération du dossier de fabrication complet (fichiers Gerber, perçage, vues 3D).',
    ],
    proofsHighlights: [
      'Diagramme de définition de blocs SysML (entrées/sorties et architecture matérielle)',
      'Rendu 3D du PCB routé et assemblé sous KiCad',
      'Jeu complet de fichiers Gerber prêts pour fabrication industrielle',
    ],
    metrics: [
      { label: 'Volume horaire', value: '90 h' },
      { label: 'CAO Électronique', value: 'KiCad + SysML' },
      { label: 'Compétence', value: 'Concevoir · Niv. 1' },
    ],
    coverImage: './images/preuves/smartlight-pcb-kicad-3d.png',
    gallery: [
      {
        src: './images/preuves/smartlight-pcb-kicad-3d.png',
        alt: 'Vue 3D du circuit imprimé SmartLight conçu sous KiCad',
        caption: 'Rendu 3D du PCB SmartLight sous KiCad (Concevoir · Niv. 1)',
      },
      {
        src: './images/preuves/smartlight-sysml-bdd.png',
        alt: 'Diagramme SysML BDD du système SmartLight',
        caption: 'Analyse fonctionnelle & structurelle SysML BDD (Concevoir · Niv. 1)',
      },
      {
        src: './images/preuves/smartlight-gerber-files.png',
        alt: 'Dossier de fabrication fichiers Gerber SmartLight',
        caption: 'Dossier de fabrication et fichiers Gerber exportés (Concevoir · Niv. 1)',
      },
    ],
    acCodes: ['AC11.01', 'AC11.02', 'AC11.03', 'AC12.01'],
    tools: ['KiCad / PCB', 'SysML', 'ESP32 / Arduino', 'C / C++'],
  },
  {
    id: 'sae-domotique',
    indexLabel: '02',
    title: 'Maquette Domotique Automatisée',
    subtitle: 'SAÉ 1.02 · BUT 1 GEII',
    category: 'sae',
    tag: 'SAÉ 1.02 · Automatisme & Essais',
    year: '2024–2025',
    summary:
      "Vérification et essais méthodiques d'une maquette domotique pilotée par automate programmable industriel (UniLogic / UniStream), avec acquisition de sonde PT100 et signaux Tout-Ou-Rien.",
    context:
      "Projet d'équipe en BUT 1 (45 h) dédié à l'application rigoureuse d'une procédure d'essai sur un système automatisé complet : capteurs de température analogiques, entrées/sorties TOR et chaîne de commande automate.",
    realization: [
      'Mise en œuvre d’une procédure de test structurée sur la maquette domotique et le pupitre automate.',
      'Contrôle de la chaîne d’acquisition de température par sonde PT100 et vérification des états logiques TOR.',
      'Validation des scénarios de commande sous environnement UniLogic / UniStream.',
    ],
    proofsHighlights: [
      'Maquette pédagogique instrumentée et raccordée à l’automate programmable',
      'Relevés systématiques sur sonde PT100 et voies TOR',
    ],
    metrics: [
      { label: 'Volume horaire', value: '45 h' },
      { label: 'Automate', value: 'UniLogic / UniStream' },
      { label: 'Capteur clé', value: 'Sonde PT100 + TOR' },
    ],
    coverImage: './images/preuves/maquette-domotique-automate.png',
    gallery: [
      {
        src: './images/preuves/maquette-domotique-automate.png',
        alt: 'Maquette domotique câblée avec automate programmable',
        caption:
          'Maquette domotique et automate programmable lors des essais (Vérifier · Niv. 1)',
      },
    ],
    acCodes: ['AC12.01'],
    tools: ['Automates'],
  },
  {
    id: 'sae-robot-rauch',
    indexLabel: '03',
    title: "Robot Détecteur d'Obstacle & Filtre de Rauch",
    subtitle: 'SAÉ 2.01 · BUT 1 GEII',
    category: 'sae',
    tag: 'SAÉ 2.01 · Embarqué & Analogique',
    year: '2025',
    summary:
      "Conception en équipe d'un robot détecteur d'obstacles sous Arduino et étude fréquentielle d'un filtre passe-bande actif à structure de Rauch (identification et analyse d'écarts théorique/pratique).",
    context:
      "SAÉ de synthèse de fin de 1re année (69 h) combinant électronique analogique (filtrage actif) et informatique embarquée (pilotage de robot autonome et débogage matériel/logiciel).",
    realization: [
      'Développement du code embarqué Arduino et détection d’une anomalie de retour de signal sur le capteur infrarouge d’obstacle.',
      'Dimensionnement d’un filtre passe-bande structure de Rauch et tracé comparatif des diagrammes de Bode théoriques vs mesurés.',
      'Rédaction de l’analyse des écarts (tolérances composants, décalage en fréquence et atténuation réelle).',
    ],
    proofsHighlights: [
      'Code Arduino commenté et diagnostic de la chaîne capteur IR',
      'Courbes de réponse fréquentielle (Bode) du filtre passe-bande de Rauch',
    ],
    metrics: [
      { label: 'Volume horaire', value: '69 h' },
      { label: 'Plateforme', value: 'Arduino C/C++' },
      { label: 'Analogique', value: 'Filtre Rauch (Bode)' },
    ],
    coverImage: './images/preuves/filtre-rauch-bode.png',
    gallery: [
      {
        src: './images/preuves/robot-ir-code-arduino.png',
        alt: 'Code Arduino pour le diagnostic du capteur infrarouge du robot',
        caption: 'Programme Arduino et diagnostic du retour capteur IR (Vérifier · Niv. 1)',
      },
      {
        src: './images/preuves/filtre-rauch-bode.png',
        alt: 'Diagramme de Bode du filtre passe-bande structure de Rauch',
        caption:
          'Comparaison théorique vs mesures pratiques — Filtre de Rauch (Vérifier · Niv. 1)',
      },
    ],
    acCodes: ['AC12.02', 'AC12.03'],
    tools: ['ESP32 / Arduino', 'C / C++', 'LCR / Analyseur de puissance'],
  },
  {
    id: 'sae-ventilateur',
    indexLabel: '04',
    title: "Contrôle d'un Ventilateur Industriel",
    subtitle: 'SAÉ 3.01-02 · BUT 2 GEII',
    category: 'sae',
    tag: 'SAÉ 3.01-02 · Électronique de puissance',
    year: '2025',
    summary:
      "Dérisquage électrique et sécurisation de la carte de puissance d'un ventilateur industriel par insertion et dimensionnement d'une protection par fusible en entrée.",
    context:
      "SAÉ de BUT 2 axée sur la fiabilité et la maîtrise des risques sur une carte d'électronique de puissance destinée à piloter un actionneur industriel.",
    realization: [
      'Analyse des risques électriques liés aux surintensités et courts-circuits sur l’étage de puissance.',
      'Modification du schéma électronique sous KiCad avec insertion d’un fusible en entrée de carte.',
      'Réflexion sur la sélectivité (fusible rapide vs temporisé selon le courant d’appel moteur).',
    ],
    proofsHighlights: [
      'Schéma électronique modifié intégrant la protection par fusible en entrée de puissance',
    ],
    metrics: [
      { label: 'Objectif', value: 'Dérisquage 90 %' },
      { label: 'Organe ajouté', value: 'Fusible entrée puissance' },
      { label: 'Compétence', value: 'Concevoir · Niv. 2' },
    ],
    coverImage: './images/preuves/ventilateur-industriel-schema-fusible.png',
    gallery: [
      {
        src: './images/preuves/ventilateur-industriel-schema-fusible.png',
        alt: 'Schéma électrique avec fusible de protection en entrée de carte de puissance',
        caption:
          'Insertion d’un fusible en entrée sur le schéma de la carte de puissance (Concevoir · Niv. 2)',
      },
    ],
    acCodes: ['AC21.02'],
    tools: ['KiCad / PCB'],
  },
  {
    id: 'sae-shelly-em',
    indexLabel: '05',
    title: 'Supervision Énergétique Shelly EM & LabView',
    subtitle: 'SAÉ 4.01 · BUT 2 GEII',
    category: 'sae',
    tag: 'SAÉ 4.01 · Automatisme & Supervision',
    year: '2026',
    summary:
      "Mise en service d'un compteur d'énergie connecté Shelly EM (2 pinces ampèremétriques) pour superviser la puissance de deux appareils quelconques (Puissance 1 et Puissance 2), avec double visualisation sur l'interface web HTTP du Shelly EM et sous LabView pour un usage en automatisme.",
    context:
      "Projet universitaire en BUT 2 GEII : mesurer simultanément la puissance active de deux équipements quelconques grâce aux 2 pinces ampèremétriques du Shelly EM, visualiser ces grandeurs sur son serveur web HTTP embarqué et les exploiter dans un programme LabView dédié à l'automatisme.",
    realization: [
      'Raccordement sécurisé des deux pinces ampèremétriques sur deux appareils distincts et configuration réseau Wi-Fi du Shelly EM (http://192.168.7.225).',
      'Validation des relevés Puissance 1 (12.17 W, PF 0.63), Puissance 2 (12.11 W, PF 0.62) et tension (242.82 V) directement sur le site HTTP du Shelly EM.',
      'Analyse de cause racine (Maintenir · Niv. 1) sur le VI LabView d’acquisition HTTP/JSON ("power", "reactive", "voltage", "is_valid") afin de rétablir l’affichage temps réel pour la supervision en automatisme.',
    ],
    proofsHighlights: [
      'Visualisation sur le site web HTTP Shelly EM (Puissance 1 & Puissance 2, PF, tension)',
      'Diagramme VI LabView exploitant la trame HTTP/JSON pour un usage en automatisme',
      'Identification et résolution de la cause racine du blocage d’affichage numérique',
    ],
    metrics: [
      { label: 'Mesure', value: 'Puissance 1 & 2 (2 pinces)' },
      { label: 'Protocole', value: 'HTTP / JSON (242.82 V)' },
      { label: 'Visualisation', value: 'LabView + Site HTTP' },
    ],
    coverImage: './images/preuves/sae401-shelly-em-ui.png',
    gallery: [
      {
        src: './images/preuves/sae401-shelly-em-ui.png',
        alt: 'Interface utilisateur web HTTP du module Shelly EM affichant Puissance 1 et Puissance 2',
        caption:
          'Site HTTP du Shelly EM : visualisation en temps réel de Puissance 1 (12.17 W), Puissance 2 (12.11 W) et tension (Intégrer · Niv. 1)',
      },
      {
        src: './images/preuves/sae401-labview-vi-http.png',
        alt: 'Diagramme bloc LabView VI pour la réception HTTP du compteur Shelly EM',
        caption:
          'Programme LabView pour usage en automatisme (requête HTTP & indicateur « Puissance Emetteur 1 ») — Maintenir · Niv. 1',
      },
    ],
    acCodes: ['AC23.04', 'AC24.02'],
    tools: ['LabView', 'Shelly EM'],
    hasSchematic: 'sae401-shelly',
  },
  {
    id: 'naval-fdi-regulation',
    indexLabel: '06',
    title: 'Banc de Régulation de Température — Frégates FDI',
    subtitle: 'Naval Group · Site de Toulon · BUT 2',
    category: 'naval',
    tag: 'Naval Group · Prototypage & Essais FDI',
    year: '2025–2026',
    summary:
      "Conception mécanique 3D (équerres ABS), intégration électrique complète et validation par cycles de chauffe d'un prototype de banc d'essai de régulation de température destiné aux opérations de collage sur lignes d'arbres des Frégates de Défense et d'Intervention (FDI).",
    context:
      "Dans le cadre de la construction de bâtiments de surface de type FDI (collage de joints de lignes d'arbres), le service avait besoin d'un banc d'essai portable, sûr et reproductible pilotant une cartouche chauffante asservie par sonde de température PT.",
    realization: [
      "Étude d'encombrement mécanique du coffret usiné, choix du matériau et impression 3D d'équerres de fixation internes en plastique ABS.",
      'Implantation mécanique et câblage électrique complet des organes de commande, de sécurité, de puissance (cartouche chauffante) et de mesure (sonde PT) en face avant et connectique essais.',
      "Définition et exécution des essais complets de cycles de chauffe validant l'asservissement thermique à 100 %.",
    ],
    proofsHighlights: [
      'Modélisation et pièces imprimées en 3D ABS intégrées au coffret industriel',
      'Coffret usiné avec face avant câblée, connectique d’essais, sonde PT et cartouche chauffante',
      'Validation complète de la chaîne de régulation sur cycles thermiques',
    ],
    metrics: [
      { label: 'Bâtiment', value: 'Frégates FDI' },
      { label: 'Intégration', value: 'Coffret + ABS 3D' },
      { label: 'Validation essais', value: '100 % (Vérifier · Niv. 2)' },
    ],
    coverImage: './images/preuves/naval-fdi-fregate.jpg',
    gallery: [
      {
        src: './images/preuves/naval-fdi-fregate.jpg',
        alt: 'Frégate de Défense et d’Intervention (FDI)',
        caption: 'Bâtiment de surface de type FDI — contexte programme',
      },
      {
        src: './images/preuves/fdi-coffret-face-avant-cablee.jpg',
        alt: 'Face avant câblée du coffret de régulation de température FDI',
        caption:
          'Face avant câblée : organes de commande, affichage et sécurité (Intégrer · Niv. 1)',
      },
      {
        src: './images/preuves/fdi-banc-equerre-3d-abs.png',
        alt: 'Équerre de fixation interne modélisée et imprimée en 3D ABS',
        caption:
          'Modélisation CAO Fusion 360 et impression 3D d’équerres internes en ABS (Concevoir · Niv. 2)',
      },
      {
        src: './images/preuves/fdi-banc-coffret-usine.jpg',
        alt: 'Coffret métallique usiné du banc de régulation de température',
        caption: 'Coffret usiné prêt pour l’implantation des composants',
      },
      {
        src: './images/preuves/fdi-sonde-pt.png',
        alt: 'Sonde de température PT utilisée sur le banc FDI',
        caption: 'Capteur de température (sonde PT) de la boucle de régulation',
      },
      {
        src: './images/preuves/fdi-cartouche-chauffante.png',
        alt: 'Cartouche chauffante du banc de régulation FDI',
        caption: 'Actionneur thermique : cartouche chauffante pilotée par le banc',
      },
      {
        src: './images/preuves/fdi-coffret-connectique-essais.png',
        alt: 'Connectique et essais de cycles de chauffe du banc FDI',
        caption:
          'Connectique d’interface et campagne de tests de cycles de chauffe (Vérifier · Niv. 2)',
      },
    ],
    acCodes: ['AC21.01', 'AC22.01', 'AC22.02', 'AC24.01'],
    tools: ['Fusion 360', 'Bambu Studio (Slicer)'],
  },
  {
    id: 'naval-sna-rubis',
    indexLabel: '07',
    title: 'Essais Groupe Convertisseur Force — SNA type Rubis',
    subtitle: 'Naval Group · Améthyste (SNA Rubis) · BUT 2',
    category: 'naval',
    tag: 'Naval Group · Sous-marins & Puissance',
    year: '2025',
    summary:
      "Définition d'un protocole de contrôle et campagne de mesures électriques à l'analyseur de puissance sur un Groupe Convertisseur Force réversible 450 V AC ↔ 150 V DC (limite 64 kVA) à bord du SNA Améthyste.",
    context:
      "Mission en binôme avec les techniciens du service Électronique Système de Plateforme lors d'un arrêt technique sur Sous-marin Nucléaire d'Attaque de type Rubis (SNA Améthyste).",
    realization: [
      "Élaboration et suivi du protocole d'essais pour le Groupe Convertisseur Force réversible 450 V (AC) ↔ 150 V (DC).",
      "Planification et réalisation des relevés à l'analyseur de puissance à vide et en charge, jusqu'à la limite de 64 kVA afin de valider la régulation.",
      'Analyse des points d’amélioration sur la précision du suivi de variation de fréquence moteur.',
    ],
    proofsHighlights: [
      'Intervention réelle sur Groupe Convertisseur Force réversible 450 V AC / 150 V DC',
      'Campagne de mesures à l’analyseur de puissance à vide et en charge (64 kVA)',
    ],
    metrics: [
      { label: 'Conversion', value: '450V AC ↔ 150V DC' },
      { label: 'Puissance testée', value: '64 kVA max' },
      { label: 'Unité', value: 'SNA Améthyste' },
    ],
    coverImage: './images/preuves/naval-sna-rubis.jpg',
    gallery: [
      {
        src: './images/preuves/naval-sna-rubis.jpg',
        alt: 'Sous-marin Nucléaire d’Attaque type Rubis',
        caption: 'SNA type Rubis — intervention réalisée sur l’Améthyste',
      },
      {
        src: './images/preuves/sna-rubis-groupe-convertisseur-force.jpg',
        alt: 'Groupe Convertisseur Force réversible 450V AC / 150V DC',
        caption:
          'Groupe Convertisseur Force (GCF) testé à l’analyseur de puissance jusqu’à 64 kVA (Vérifier · Niv. 2)',
      },
    ],
    acCodes: ['AC22.01'],
    tools: ['LCR / Analyseur de puissance'],
  },
  {
    id: 'naval-cmt-andromede',
    indexLabel: '08',
    title: 'MCO Électronique & Stabilisation — CMT Andromède & FLF Aconit',
    subtitle: 'Naval Group · Base navale de Toulon · BUT 2',
    category: 'naval',
    tag: 'Naval Group · MCO Bord & Atelier',
    year: '2025–2026',
    summary:
      "Ensemble d'opérations de maintenance préventive, corrective et d'expertise de pannes en bord et en atelier : contrôle de racks de condensateurs au LCR-mètre BK880, remise en état d'une carte cran moteur, diagnostic sur l'appareil à stabiliser du CMT Andromède et soutien sur banc hydraulique FLF Aconit.",
    context:
      "Missions récurrentes de Maintien en Condition Opérationnelle (AT / IE / avaries hors AT) au sein du département 2EA sur bâtiments de surface : Chasseur de Mines Tripartite (CMT) Andromède et Frégate type La Fayette (FLF) Aconit.",
    realization: [
      'Maintenance préventive (Maintenir · Niv. 1) : contrôle et mesure de capacité des racks de condensateurs de propulsion électrique du CMT Andromède à l’aide d’un LCR-mètre BK880.',
      'Maintenance corrective (Maintenir · Niv. 1) : remise en état du bornier d’une carte électronique sur la chaîne de mesure de cran du Moteur Principal.',
      "Diagnostic d'avarie (Maintenir · Niv. 1) : recherche pas à pas sur schémas électroniques de l'origine d'un blocage (alarme visuelle) de la chaîne Gyromètre → Automate → Alarme visuelle → Relais → Stabilisation, complétée par l'expertise et le banc d'essai pompes hydrauliques des appareils à stabiliser FLF (Aconit).",
    ],
    proofsHighlights: [
      'Mesures de capacité au LCR-mètre BK880 sur condensateurs de puissance',
      'Carte électronique de mesure de cran moteur remise en état',
      'Chaîne fonctionnelle de diagnostic et banc hydraulique FLF Aconit',
    ],
    metrics: [
      { label: 'Bâtiments', value: 'CMT Andromède & FLF Aconit' },
      { label: 'Instrumentation', value: 'LCR-mètre BK880' },
      { label: 'Compétence', value: 'Maintenir · Niv. 1' },
    ],
    coverImage: './images/preuves/naval-cmt-andromede.jpg',
    gallery: [
      {
        src: './images/preuves/naval-cmt-andromede.jpg',
        alt: 'Chasseur de Mines Tripartite CMT Andromède',
        caption: 'Chasseur de Mines Tripartite (CMT) Andromède — MCO bord/atelier',
      },
      {
        src: './images/preuves/cmt-condensateur-puissance.png',
        alt: 'Rack de condensateurs de puissance de propulsion électrique',
        caption:
          'Condensateurs de puissance de la propulsion électrique — CMT Andromède (Maintenir · Niv. 1)',
      },
      {
        src: './images/preuves/cmt-lcrmetre-bk880.png',
        alt: 'LCR-mètre BK880 utilisé pour le contrôle des condensateurs',
        caption:
          'Mesure des valeurs de capacité au LCR-mètre BK880 (Maintenir · Niv. 1)',
      },
      {
        src: './images/preuves/cmt-carte-electronique-cran-moteur.png',
        alt: 'Carte électronique de la chaîne de mesure de cran moteur principal',
        caption:
          'Remise en état du bornier sur la carte de mesure de cran moteur (Maintenir · Niv. 1)',
      },
      {
        src: './images/preuves/flf-banc-hydraulique-1.jpg',
        alt: 'Banc d’essai des pompes hydrauliques des appareils à stabiliser FLF (vue 1)',
        caption:
          'Fabrication du banc d’essai pompes hydrauliques de stabilisation FLF (vue 1)',
      },
      {
        src: './images/preuves/flf-banc-hydraulique-2.jpg',
        alt: 'Banc d’essai des pompes hydrauliques des appareils à stabiliser FLF (vue 2)',
        caption:
          'Fabrication du banc d’essai pompes hydrauliques de stabilisation FLF (vue 2)',
      },
    ],
    acCodes: ['AC23.01', 'AC23.02', 'AC23.03', 'AC22.01'],
    tools: ['LCR / Analyseur de puissance', 'KiCad / PCB', 'Automates'],
    hasSchematic: 'ac2303',
  },
  {
    id: 'perso-afficheur-esp32',
    indexLabel: '09',
    title: 'Afficheur numérique solaire intelligent',
    subtitle: 'Projet Personnel · ESP32, IoT & Impression 3D',
    category: 'perso',
    tag: 'Projet Perso · ESP32 & Boîtier 3D',
    year: '2025–2026',
    summary:
      "Conception et fabrication d'un afficheur numérique solaire sous ESP32 (boîtier imprimé en 3D branché sur le secteur dans le salon) connecté en Wi-Fi au réseau local de la maison pour récupérer par requêtes HTTP les mesures envoyées par le Shelly EM (2 pinces ampèremétriques), avec écran I2C et 3 LEDs indicatrices.",
    context:
      "Projet personnel domestique visant à visualiser en temps réel la production solaire et la consommation électrique de la maison depuis le salon, sans ordinateur, via le réseau Wi-Fi local.",
    realization: [
      'Le module Shelly EM reçoit les données des 2 pinces ampèremétriques (Pince 1 sur la phase d’arrivée du boîtier de protection solaire, Pince 2 sur la phase d’arrivée du gros disjoncteur principal) puis met ces mesures à disposition par requêtes HTTP sur le réseau local de la maison.',
      'Le boîtier ESP32 + afficheur est branché sur le secteur dans le salon et se connecte au Wi-Fi domestique pour interroger le Shelly EM en HTTP et récupérer les données en temps réel.',
      'Restitution sur écran I2C des puissances instantanées (RÉSEAU et SOLAIRE en W) et du cumul journalier (CONSO J en kWh) avec 3 LEDs indicatrices en façade du boîtier modélisé et imprimé en 3D.',
    ],
    proofsHighlights: [
      'Boîtier imprimé en 3D branché sur le secteur dans le salon (écran I2C RÉSEAU / SOLAIRE / CONSO J + 3 LEDs)',
      'Récupération en Wi-Fi par requêtes HTTP locales des données transmises par le Shelly EM',
      'Mesure double pince (boîtier de protection solaire & gros disjoncteur principal)',
    ],
    metrics: [
      { label: 'MCU & Réseau', value: 'ESP32 · Wi-Fi HTTP local' },
      { label: 'Affichage', value: 'Écran I2C + 3 LEDs' },
      { label: 'Boîtier', value: 'Imp. 3D · Secteur salon' },
    ],
    coverImage: './images/perso/esp32-afficheur-solaire.jpg',
    gallery: [
      {
        src: './images/perso/esp32-afficheur-solaire.jpg',
        alt: 'Boîtier imprimé en 3D de l’afficheur numérique solaire ESP32 en fonctionnement dans le salon',
        caption:
          'Boîtier imprimé en 3D branché sur le secteur dans le salon : écran I2C (RÉSEAU, SOLAIRE, CONSO J) + 3 LEDs indicatrices',
      },
      {
        src: './images/perso/shelly-em-disjoncteur.jpg',
        alt: 'Module Shelly EM et pince ampèremétrique sur la phase d’arrivée du gros disjoncteur',
        caption:
          'Module Shelly EM (requêtes HTTP sur le réseau local) avec Pince 2 sur la phase d’arrivée du gros disjoncteur principal',
      },
    ],
    acCodes: ['AC21.01', 'AC22.01', 'AC24.02'],
    tools: ['ESP32 / Arduino', 'C / C++', 'Shelly EM', 'Fusion 360', 'Bambu Studio (Slicer)'],
    synergyProjectIds: ['perso-photovoltaique-3kw'],
    hasSchematic: 'solar-synergy',
  },
  {
    id: 'perso-photovoltaique-3kw',
    indexLabel: '10',
    title: 'Installation photovoltaïque 3 kW en autoconsommation',
    subtitle: 'Projet Personnel · Électricité & Énergie',
    category: 'perso',
    tag: 'Projet Perso · Énergie Solaire 3 kW',
    year: '2025–2026',
    summary:
      "Installation complète et mise en service autonome d'une centrale solaire de 3 kW en autoconsommation : 6 panneaux photovoltaïques reliés en courant continu (DC) à un micro-onduleur à 6 voies, sortie AC jusqu'au boîtier de protection solaire IP65 (différentiel, disjoncteur C20, parafoudre), puis mesure par Shelly EM (2 pinces) renvoyée en HTTP local vers l'afficheur ESP32 en Wi-Fi.",
    context:
      "Projet personnel de génie électrique visant à installer, sécuriser et mettre en service de façon autonome une centrale photovoltaïque de 3 kW en autoconsommation, instrumentée pour le suivi énergétique en temps réel dans le logement.",
    realization: [
      'Pose mécanique des 6 panneaux photovoltaïques au sol et raccordement en courant continu (DC) sur un micro-onduleur à 6 voies, dont la sortie en courant alternatif (AC) rejoint le boîtier de protection solaire.',
      'Intégration du boîtier de protection solaire IP65 (interrupteur différentiel, disjoncteur C20 et parafoudre) puis raccordement jusqu’au tableau principal pour la mise en sécurité complète.',
      'Pose des 2 pinces ampèremétriques (Pince 1 sur la phase d’arrivée du boîtier de protection solaire, Pince 2 sur la phase d’arrivée du gros disjoncteur) : le Shelly EM reçoit leurs mesures et renvoie les données par requêtes HTTP sur le réseau local de la maison, récupérées en Wi-Fi par le boîtier ESP32 branché sur le secteur dans le salon.',
    ],
    proofsHighlights: [
      '6 panneaux 3 kW → micro-onduleur 6 voies (entrée DC, sortie AC vers boîtier de protection)',
      'Boîtier de protection solaire IP65 (différentiel, C20, parafoudre) avec Pince 1 sur phase d’arrivée',
      'Shelly EM (2 pinces) renvoyant les données en HTTP local vers l’ESP32 en Wi-Fi dans le salon',
    ],
    metrics: [
      { label: 'Puissance', value: '3 kW (6 panneaux · Micro-onduleur 6 voies)' },
      { label: 'Protection', value: 'Coffret IP65 · C20 + Parafoudre' },
      { label: 'Télémesure', value: 'Shelly EM (HTTP local) → ESP32' },
    ],
    coverImage: './images/perso/pv-installation-3kw.jpg',
    gallery: [
      {
        src: './images/perso/pv-installation-3kw.jpg',
        alt: 'Installation photovoltaïque personnelle de 3 kW (6 panneaux au sol)',
        caption:
          'Champ photovoltaïque personnel de 3 kW en autoconsommation (6 panneaux posés sur châssis au sol)',
      },
      {
        src: './images/perso/coffret-protection-solaire.jpg',
        alt: 'Boîtier de protection solaire IP65 avec pince ampèremétrique sur la phase d’arrivée',
        caption:
          'Boîtier de protection solaire IP65 (différentiel, disjoncteur C20, parafoudre) et pince ampèremétrique sur sa phase d’arrivée',
      },
      {
        src: './images/perso/shelly-em-disjoncteur.jpg',
        alt: 'Module Shelly EM et pince ampèremétrique sur la phase d’arrivée du gros disjoncteur',
        caption:
          'Liaison Shelly EM avec pince ampèremétrique clipsée sur la phase d’arrivée du gros disjoncteur principal',
      },
    ],
    acCodes: ['AC21.02', 'AC22.02', 'AC24.01', 'AC24.02'],
    tools: ['Shelly EM'],
    synergyProjectIds: ['perso-afficheur-esp32'],
    hasSchematic: 'solar-synergy',
  },
  // ================================================================
  // PROJETS BUT 3 (UNIVERSITAIRES & NAVAL GROUP · 2026–2027)
  // ================================================================
  {
    id: 'sae-ais-opencpn',
    indexLabel: '11',
    title: 'R5.AII · Réseaux & Supervision avancés — Simulateur de pistes AIS',
    subtitle: 'IUT de Toulon · R5.AII · BUT 3',
    category: 'sae',
    tag: 'SAÉ BUT 3 · Réseaux & Python',
    year: '2026',
    summary:
      'Développement en Python d’un programme capable de décoder des trames AIS réelles captées par antenne, de construire des trames PGN synthétiques via une carte interactive et de diffuser des pistes simulées sur OpenCPN en broadcast local.',
    context:
      "Dans le cadre de la ressource R5.AII (Réseaux & Supervision avancés) de BUT 3 GEII, l'objectif était de concevoir un outil de simulation maritime permettant d'injecter des cibles virtuelles sur OpenCPN tout en respectant strictement la réglementation radio (aucune émission hertzienne).",
    realization: [
      'Décodage en Python de trames AIS réelles issues d’un récepteur AIS relié à une antenne afin de comprendre la structure exacte des messages maritimes.',
      'Développement d’un générateur de trames PGN décomposant chaque champ utile (MMSI, position, cap, vitesse, nom du navire) à partir d’une interface graphique.',
      'Création d’une visualisation et d’une carte interactive pour placer le point d’apparition du navire simulé, puis diffusion en broadcast sur le réseau local de la salle vers OpenCPN, accompagnée d’un dossier de conception et d’un guide d’installation sous Linux.',
    ],
    proofsHighlights: [
      'Décodeur & générateur Python de trames AIS / PGN couplés à OpenCPN',
      'Interface de saisie avec carte interactive et diffusion broadcast sur LAN pédagogique',
      'Dossier de conception complet et guide d’installation Linux (AC31.03)',
    ],
    metrics: [
      { label: 'Langage / SIG', value: 'Python + OpenCPN' },
      { label: 'Protocole', value: 'Trames AIS / PGN' },
      { label: 'Compétence', value: 'Concevoir · Niv. 3' },
    ],
    coverImage: '',
    gallery: [],
    acCodes: ['AC31.03'],
    tools: ['Python · Réseaux & AIS'],
  },
  {
    id: 'naval-x650-psu',
    indexLabel: '12',
    title: 'Diagnostic & Remise en État Alimentation X650 PSU (SNA Suffren)',
    subtitle: 'Naval Group · Atelier Électronique · BUT 3',
    category: 'naval',
    tag: 'Naval Group · Maintenance & Expertise',
    year: '2026',
    summary:
      "Expertise en atelier d'un module d'alimentation/commutateur X650 PSU destiné aux armoires de SNA type Suffren présentant un voyant rouge fixe (FAN_FAULT) : identification de la cause racine par mesures électriques et remise en conformité.",
    context:
      "Arrivé en atelier pour visite suite à un signalement de défaut voyant rouge fixe (Solid Red), ce module rackable sur connecteur fond de panier alimente des équipements embarqués à bord de Sous-marins Nucléaires d'Attaque de type Suffren.",
    realization: [
      'Analyse initiale des indices : voyant rouge fixe (correspondant à FAN_FAULT / OTP sur la documentation technique) accompagné d’un bruit anormal provenant des deux ventilateurs de refroidissement.',
      'Démontage du module et contrôles sous tension : vérification de la conformité de la tension de sortie alimentant les ventilateurs, suivie d’une mesure à l’ampèremètre révélant un courant absorbé anormalement élevé sur les deux unités.',
      'Confirmation mécanique hors tension (ventilateurs encrassés et grippés), puis remplacement des deux ventilateurs et essai sous tension validant la disparition du défaut et le passage au voyant vert fixe (Solid Green).',
    ],
    proofsHighlights: [
      'Mesure tension + ampèremètre confirmant la surintensité des 2 ventilateurs (AC32.01)',
      'Remplacement des 2 ventilateurs et retour à l’état nominal Solid Green (AC32.02)',
      'Table constructeur des codes LED X650 PSU exploitée pour la levée de doute',
    ],
    metrics: [
      { label: 'Programme', value: 'SNA type Suffren' },
      { label: 'Défaut résolu', value: 'FAN_FAULT → Solid Green' },
      { label: 'Compétences', value: 'Vérifier · Niv. 3' },
    ],
    coverImage: './images/preuves/x650-psu-module.png',
    gallery: [
      {
        src: './images/preuves/x650-psu-module.png',
        alt: 'Module alimentation/commutateur X650 PSU (SNA type Suffren)',
        caption:
          'Module alimentation/commutateur X650 PSU à intégration rapide sur fond de panier',
        fit: 'contain',
      },
      {
        src: './images/preuves/x650-psu-led-status.png',
        alt: 'Table constructeur Condition / LED Status du module X650 PSU',
        caption:
          'Tableau constructeur des états LED : diagnostic Solid Red (FAN_FAULT) → Solid Green',
        fit: 'contain',
      },
    ],
    acCodes: ['AC32.01', 'AC32.02'],
    tools: ['LCR / Analyseur de puissance'],
  },
  {
    id: 'naval-acs355-variateur',
    indexLabel: '13',
    title: 'Mise en Service & Qualification Variateur ABB ACS355 (SNA Suffren)',
    subtitle: 'Naval Group · Banc d’essai variateur · BUT 3',
    category: 'naval',
    tag: 'Naval Group · Essais & Conformité',
    year: '2026',
    summary:
      "Câblage sur banc d'essai, paramétrage moteur et qualification fonctionnelle complète d'un convertisseur de fréquence ABB ACS355 avant son installation à bord d'un SNA type Suffren.",
    context:
      "Dans le cadre de la préparation d'un convertisseur de fréquence neuf destiné à la commande d'un moteur électrique embarqué sur SNA type Suffren, chaque variateur doit subir une mise en service et une recette atelier conformes à la documentation constructeur avant montage à bord.",
    realization: [
      'Câblage d’essai suivant le schéma officiel : raccordement d’un moteur triphasé en couplage triangle, simulation des entrées logiques TOR (DI) par interrupteurs et de la consigne analogique 0–10 V (AI1) par potentiomètre de réglage de vitesse.',
      'Mise sous tension, paramétrage via la micro-console embarquée et saisie des grandeurs nominales relevées sur la plaque signalétique du moteur triphasé.',
      'Exécution des essais de validation : démarrage par premier interrupteur, inversion du sens de rotation et déclenchement des rampes d’accélération/décélération sur les autres entrées avant décâblage et certification pour emploi à bord.',
    ],
    proofsHighlights: [
      'Câblage d’essai moteur triangle + simulation entrées TOR & analogique 0–10 V',
      'Paramétrage plaque signalétique moteur, sens de rotation et rampes d’accélération/décélération',
      'Validation de conformité avant installation à bord (AC32.03)',
    ],
    metrics: [
      { label: 'Variateur', value: 'ABB ACS355 (Triphasé)' },
      { label: 'Programme', value: 'SNA type Suffren' },
      { label: 'Compétence', value: 'Vérifier · Niv. 3' },
    ],
    coverImage: './images/preuves/acs355-raccordement-3d.png',
    gallery: [
      {
        src: './images/preuves/acs355-raccordement-3d.png',
        alt: 'Schéma 3D de raccordement puissance et commande du variateur ABB ACS355',
        caption:
          'Raccordement puissance, étrier blindage CEM et bornier de commande du variateur ABB ACS355',
        fit: 'contain',
      },
      {
        src: './images/preuves/acs355-schema-cablage.png',
        alt: 'Schéma électrique des bornes d’entrées/sorties et puissance ABB ACS355',
        caption:
          'Schéma technique officiel des entrées logiques (DI1–DI5), analogiques (AI1) et sortie moteur triphasée',
        fit: 'contain',
      },
    ],
    acCodes: ['AC32.03'],
    tools: ['Automates', 'LCR / Analyseur de puissance'],
  },
  {
    id: 'sae-robot-cartesien',
    indexLabel: '14',
    title: 'SAÉ 5.01 · Robot Cartésien 2 Axes (M340, CANopen & IHM Modbus)',
    subtitle: 'IUT de Toulon · SAÉ 5.01 · BUT 3',
    category: 'sae',
    tag: 'SAÉ BUT 3 · Automatisme & Motion',
    year: '2026',
    summary:
      'Conception, programmation sous EcoStruxure Control Expert et mise en service complète d’un robot cartésien 2 axes (Schneider Modicon M340, servovariateurs Lexium 32 en CANopen et pupitre Harmony HMIGTO4310 en Modbus RTU RS485).',
    context:
      "Projet d'intégration d'automatisme industriel de BUT 3 GEII (SAÉ 5.01) visant à rendre opérationnelle une cellule robotisée 2 axes entraînée par courroies crantées en modes Manuel et Automatique tout en produisant une procédure reproductible d'installation et de recette.",
    realization: [
      'Déploiement matériel & bus de terrain (AC34.01) : contrôle du câblage puissance/sécurité (Arrêt d’Urgence, fins de course inductifs, verrouillages par groupes isolés), configuration du rack M340 (BMXXBP0800, BMXCPS2000, BMXP3420102, BMXDDI1602, BMXDRA1605, BMXNOC0401.2), paramétrage des nœuds CANopen LXM32 et liaison RS485 (COM2 IHM ↔ port Modbus CPU).',
      'Structuration & adressage des échanges : allocation de la table M340 (%M50–%M60 en EBOOL pour modes/états ; %MW200–%MW208 alignés en DINT/UDINT pour consignes et positions réelles) et configuration du pilote Modbus maître sous Vijeo Designer (syntaxe IEC61131, alignement 32 bits).',
      'Protocoles d’essais & procédure reproductible (AC34.02) : validation des sécurités, verrouillage Manuel/Auto, bornage logiciel (X ∈ [0 ; 520 000], Y ∈ [0 ; 325 000]), calibration HOMING, contrôle de répétabilité (± 0,05 à 0,1 mm) et recette IHM sans défaut de trame RS485.',
    ],
    proofsHighlights: [
      'Automate Modicon M340 (EcoStruxure Control Expert) + 2 axes Lexium 32 sur CANopen (MC_Power, MC_Home, MC_MoveAbsolute)',
      'Pupitre Harmony HMIGTO4310 (Vijeo Designer) dialoguant en Modbus RTU RS485 (19 200 bauds, parité paire)',
      'Répétabilité validée (± 0,05 à 0,1 mm) et procédure complète d’installation/recette rédigée',
    ],
    metrics: [
      { label: 'Automate / Motion', value: 'M340 + Lexium 32' },
      { label: 'Bus de terrain', value: 'CANopen + RS485' },
      { label: 'Répétabilité', value: '± 0,05 à 0,1 mm' },
    ],
    coverImage: '',
    gallery: [],
    acCodes: ['AC34.01', 'AC34.02'],
    tools: ['EcoStruxure Control Expert', 'Automates', 'Vijeo Designer · IHM'],
  },
];

export const PROJECTS: Project[] = RAW_PROJECTS.map((project) => ({
  ...project,
  coverImage: resolveAssetUrl(project.coverImage),
  gallery: project.gallery.map((img) => ({
    ...img,
    src: resolveAssetUrl(img.src),
  })),
}));
