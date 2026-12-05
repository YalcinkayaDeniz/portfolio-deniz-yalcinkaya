import React, { useMemo, useState } from 'react';
import {
  ArrowRightLeft,
  ArrowUpRight,
  Cpu,
  Gauge,
  Monitor,
  ShieldCheck,
  Sun,
  Wifi,
  Zap,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { UI_TEXT, getCompetenceDisplayName } from '../../data/i18n';
import { getLocalizedCompetenceBlocksForAcCodes } from '../../data/localized';
import type { CompetenceBlock } from '../../types/portfolio';

export interface SolarSynergySchematicProps {
  mode?: 'perso' | 'sae401';
  onNavigateProject?: (projectId: string) => void;
  onNavigateCompetence?: (block: CompetenceBlock) => void;
  className?: string;
}

type SolarNodeId =
  | 'pv-panels'
  | 'micro-inverter'
  | 'protections'
  | 'tableau'
  | 'pinces'
  | 'shelly-em'
  | 'esp32'
  | 'labview';

interface SolarNodeSpec {
  id: SolarNodeId;
  code: string;
  title: string;
  subtitle: string;
  flowType: 'power' | 'metrology' | 'data';
  projectId: 'perso-photovoltaique-3kw' | 'sae-shelly-em' | 'perso-afficheur-esp32';
  projectLabel: string;
  acCodes: string[];
  telemetry: { label: string; value: string }[];
  description: string;
  technicalDetails: string[];
  x: number;
  y: number;
  w: number;
  h: number;
}

const SOLAR_NODES: Record<SolarNodeId, SolarNodeSpec> = {
  'pv-panels': {
    id: 'pv-panels',
    code: 'PWR-01',
    title: 'Panneaux PV 3 kW',
    subtitle: 'Production solaire autoconsommation',
    flowType: 'power',
    projectId: 'perso-photovoltaique-3kw',
    projectLabel: 'Installation PV 3 kW',
    acCodes: ['AC22.02', 'AC24.01'],
    telemetry: [
      { label: 'Puissance crête', value: '3.0 kWc' },
      { label: 'Régime', value: 'Autoconsommation' },
      { label: 'Injection', value: 'Monophasé 230 V' },
    ],
    description:
      "Champ photovoltaïque domestique de 3 kWc alimentant le foyer en autoconsommation et raccordé en temps réel à la boucle de comptage Shelly EM.",
    technicalDetails: [
      'Étude de dimensionnement énergétique et intégration sur site.',
      'Vérification de la production instantanée et comparaison aux relevés de puissance.',
      'Pont direct entre projet personnel de génie électrique et instrumentation IoT.',
    ],
    x: 42,
    y: 66,
    w: 225,
    h: 88,
  },
  'micro-inverter': {
    id: 'micro-inverter',
    code: 'INV-02',
    title: 'Micro-onduleur 6 voies',
    subtitle: '6 entrées DC → Sortie AC',
    flowType: 'power',
    projectId: 'perso-photovoltaique-3kw',
    projectLabel: 'Installation PV 3 kW',
    acCodes: ['AC21.02', 'AC22.02', 'AC24.01'],
    telemetry: [
      { label: 'Entrées DC', value: '6 voies (6 panneaux)' },
      { label: 'Conversion', value: 'Continu (DC) → AC' },
      { label: 'Sortie', value: 'Vers boîtier protection' },
    ],
    description:
      "Micro-onduleur à 6 voies indépendantes qui récupère la puissance en courant continu (DC) produite par les 6 panneaux solaires et délivre une sortie en courant alternatif (AC) raccordée au boîtier de protection solaire.",
    technicalDetails: [
      'Raccordement des 6 panneaux photovoltaïques en courant continu (DC) sur les 6 voies d’entrée.',
      'Conversion DC → AC synchronisée sur le réseau domestique.',
      'Départ de la sortie AC jusqu’au boîtier de protection solaire IP65.',
    ],
    x: 254,
    y: 66,
    w: 194,
    h: 88,
  },
  protections: {
    id: 'protections',
    code: 'SEC-02',
    title: 'Protections & Coupure',
    subtitle: 'Disjoncteur · Parafoudre · Sectionnement',
    flowType: 'power',
    projectId: 'perso-photovoltaique-3kw',
    projectLabel: 'Installation PV 3 kW',
    acCodes: ['AC21.02', 'AC24.01'],
    telemetry: [
      { label: 'Sécurité', value: 'Habilitation BR' },
      { label: 'Protection', value: 'AC/DC + Parafoudre' },
      { label: 'Conformité', value: 'NF C 15-100' },
    ],
    description:
      "Étage de sécurisation électrique dimensionné pour protéger les biens, les personnes et les départs de puissance contre les surintensités et surtensions.",
    technicalDetails: [
      'Dimensionnement des calibres de disjoncteurs, sectionnement et parafoudre.',
      'Application des procédures de consignation et de mise en sécurité (habilitation BR).',
      'Repérage rigoureux des conducteurs avant raccordement au tableau principal.',
    ],
    x: 345,
    y: 66,
    w: 230,
    h: 88,
  },
  tableau: {
    id: 'tableau',
    code: 'DIST-03',
    title: 'Tableau Électrique Maison',
    subtitle: 'Répartition charges & Réseau Enedis',
    flowType: 'power',
    projectId: 'perso-photovoltaique-3kw',
    projectLabel: 'Installation PV 3 kW',
    acCodes: ['AC22.02', 'AC24.01', 'AC24.02'],
    telemetry: [
      { label: 'Tension réseau', value: '242.82 V' },
      { label: 'Facteur puissance', value: 'PF ≈ 0.99' },
      { label: 'Voies mesurées', value: 'PV vs Réseau' },
    ],
    description:
      "Point de convergence entre la production solaire injectée, les charges domestiques du logement et le soutirage ou surplus sur le réseau public.",
    technicalDetails: [
      'Câblage sécurisé du départ photovoltaïque sur le tableau de répartition.',
      'Zone d’implantation des deux transformateurs de courant (pinces ampèremétriques).',
      'Validation des grandeurs électriques sous charge réelle.',
    ],
    x: 653,
    y: 66,
    w: 225,
    h: 88,
  },
  pinces: {
    id: 'pinces',
    code: 'MET-04',
    title: '2 Pinces Ampèremétriques',
    subtitle: 'Voie 0 : Production PV · Voie 1 : Réseau',
    flowType: 'metrology',
    projectId: 'perso-photovoltaique-3kw',
    projectLabel: 'Installation PV 3 kW',
    acCodes: ['AC22.01', 'AC24.02'],
    telemetry: [
      { label: 'Voie 0 (/emeter/0)', value: 'Production PV' },
      { label: 'Voie 1 (/emeter/1)', value: 'Réseau (Soutir./Inj.)' },
      { label: 'Repérage', value: 'Sens flux CT' },
    ],
    description:
      "Double capteur de courant non-intrusif mesurant simultanément la puissance produite par les panneaux solaires et le bilan net échangé avec le réseau.",
    technicalDetails: [
      'Installation et repérage physique des deux pinces (sens de flèche K → L).',
      'Mesure différentielle permettant de calculer l’autoconsommation exacte.',
      'Couplage direct sur les borniers d’entrée du module Shelly EM.',
    ],
    x: 108,
    y: 224,
    w: 256,
    h: 92,
  },
  'shelly-em': {
    id: 'shelly-em',
    code: 'IOT-05',
    title: 'Shelly EM · SAÉ 4.01',
    subtitle: 'API HTTP/JSON · http://192.168.7.225/emeter/1',
    flowType: 'metrology',
    projectId: 'sae-shelly-em',
    projectLabel: 'SAÉ 4.01 · Shelly EM & LabView',
    acCodes: ['AC23.04', 'AC24.02'],
    telemetry: [
      { label: 'Endpoint local', value: '192.168.7.225/emeter/1' },
      { label: 'Tension mesurée', value: '242.82 V' },
      { label: 'Données JSON', value: 'power · PF · voltage' },
    ],
    description:
      "Compteur d'énergie Wi-Fi central de la SAÉ 4.01 : numérise les deux voies de mesure (W, VAR, PF, V) et expose un serveur HTTP renvoyant les trames JSON en temps réel.",
    technicalDetails: [
      'Paramétrage réseau Wi-Fi et validation des mesures sur l’interface web embarquée.',
      'Exposition de l’endpoint HTTP GET http://192.168.7.225/emeter/1 (tension 242.82 V, PF, puissance active).',
      'Passerelle commune alimentant à la fois le VI LabView (SAÉ 4.01) et l’afficheur ESP32.',
    ],
    x: 424,
    y: 224,
    w: 292,
    h: 92,
  },
  esp32: {
    id: 'esp32',
    code: 'EMB-06',
    title: 'Afficheur ESP32',
    subtitle: 'Wi-Fi · Écran I2C · LEDs · Boîtier 3D',
    flowType: 'data',
    projectId: 'perso-afficheur-esp32',
    projectLabel: 'Afficheur solaire ESP32',
    acCodes: ['AC21.01', 'AC22.01', 'AC24.02'],
    telemetry: [
      { label: 'Microcontrôleur', value: 'ESP32 (C/C++)' },
      { label: 'Bus & IHM', value: 'Écran I2C + LEDs' },
      { label: 'Intégration', value: 'Boîtier Imp. 3D' },
    ],
    description:
      "Terminal embarqué autonome conçu en projet personnel : interroge périodiquement le Shelly EM en Wi-Fi, parse le JSON et restitue le bilan solaire sur écran I2C et LEDs d'état dans un boîtier imprimé en 3D.",
    technicalDetails: [
      'Firmware C/C++ : client HTTP Wi-Fi et décodage JSON des voies emeter/0 et emeter/1.',
      'Pilotage d’un afficheur I2C temps réel et d’indicateurs LED (surplus vs soutirage).',
      'Conception CAO et fabrication additive (impression 3D) du boîtier sur mesure.',
    ],
    x: 132,
    y: 374,
    w: 298,
    h: 92,
  },
  labview: {
    id: 'labview',
    code: 'SUP-07',
    title: 'Supervision LabView',
    subtitle: 'VI Acquisition HTTP · Découpage JSON',
    flowType: 'data',
    projectId: 'sae-shelly-em',
    projectLabel: 'SAÉ 4.01 · Shelly EM & LabView',
    acCodes: ['AC23.04', 'AC24.02'],
    telemetry: [
      { label: 'Logiciel', value: 'NI LabView (VI)' },
      { label: 'Protocole', value: 'HTTP GET + Parsing JSON' },
      { label: 'Diagnostic', value: 'Cause racine AC23.04' },
    ],
    description:
      "Instrument virtuel (VI) LabView développé en SAÉ 4.01 pour interroger l'API du Shelly EM par requête HTTP, découper la réponse JSON et afficher les grandeurs sur indicateurs numériques.",
    technicalDetails: [
      'Requête HTTP vers /emeter/1 et extraction des champs power, voltage (242.82 V) et PF.',
      'Diagnostic d’un blocage d’indicateur numérique jusqu’à la cause racine dans le parsing de trame (AC23.04).',
      'Validation croisée entre valeurs brutes de l’interface web Shelly EM et supervision LabView.',
    ],
    x: 492,
    y: 374,
    w: 298,
    h: 92,
  },
};

const NODE_ORDER: SolarNodeId[] = [
  'pv-panels',
  'micro-inverter',
  'protections',
  'tableau',
  'pinces',
  'shelly-em',
  'esp32',
  'labview',
];

function getFlowAccent(flowType: SolarNodeSpec['flowType']): {
  stroke: string;
  fill: string;
  text: string;
  badge: string;
} {
  if (flowType === 'power') {
    return {
      stroke: '#d57a2a',
      fill: 'rgba(213, 122, 42, 0.11)',
      text: '#f6ad55',
      badge: 'Flux Puissance · Ambre',
    };
  }
  if (flowType === 'metrology') {
    return {
      stroke: '#34d399',
      fill: 'rgba(52, 211, 153, 0.09)',
      text: '#6ee7b7',
      badge: 'Flux Métrologie · Émeraude',
    };
  }
  return {
    stroke: '#e2c08a',
    fill: 'rgba(226, 192, 138, 0.10)',
    text: '#e2c08a',
    badge: 'Flux Données IoT · Or',
  };
}

function getNodeIcon(id: SolarNodeId): React.ReactNode {
  switch (id) {
    case 'pv-panels':
      return <Sun className="h-4 w-4" />;
    case 'micro-inverter':
      return <ArrowRightLeft className="h-4 w-4" />;
    case 'protections':
      return <ShieldCheck className="h-4 w-4" />;
    case 'tableau':
      return <Zap className="h-4 w-4" />;
    case 'pinces':
      return <Gauge className="h-4 w-4" />;
    case 'shelly-em':
      return <Wifi className="h-4 w-4" />;
    case 'esp32':
      return <Cpu className="h-4 w-4" />;
    case 'labview':
      return <Monitor className="h-4 w-4" />;
  }
}

const SOLAR_NODES_EN: Record<
  SolarNodeId,
  Pick<
    SolarNodeSpec,
    | 'title'
    | 'subtitle'
    | 'projectLabel'
    | 'telemetry'
    | 'description'
    | 'technicalDetails'
  >
> = {
  'pv-panels': {
    title: '3 kW PV Panels',
    subtitle: '6 panels · Direct Current (DC)',
    projectLabel: '3 kW PV Installation',
    telemetry: [
      { label: 'PV Array', value: '3 kW (6 panels)' },
      { label: 'Output', value: 'Direct Current (DC)' },
      { label: 'Link', value: '6-ch micro-inverter' },
    ],
    description:
      '6 ground-mounted photovoltaic panels (3 kW) feeding DC power to the 6-channel micro-inverter in self-consumption.',
    technicalDetails: [
      'Energy sizing and ground-mounted mechanical installation.',
      'Verification of live solar yield vs household consumption.',
      'Direct bridge between electrical power engineering and IoT telemetry.',
    ],
  },
  'micro-inverter': {
    title: '6-Ch Micro-inverter',
    subtitle: '6 DC inputs → AC output',
    projectLabel: '3 kW PV Installation',
    telemetry: [
      { label: 'DC inputs', value: '6 channels (6 panels)' },
      { label: 'Conversion', value: 'DC → 230 V AC' },
      { label: 'Output', value: 'To protection box' },
    ],
    description:
      'Independent 6-channel micro-inverter collecting DC power from the 6 solar panels and outputting 230 V AC to the solar protection enclosure.',
    technicalDetails: [
      'DC wiring of all 6 photovoltaic panels across the 6 input channels.',
      'Grid-synchronized DC → AC conversion.',
      'AC output cable routed to the IP65 solar protection enclosure.',
    ],
  },
  protections: {
    title: 'Protection Box',
    subtitle: 'IP65 · C20 · Surge Arrester',
    projectLabel: '3 kW PV Installation',
    telemetry: [
      { label: 'Enclosure', value: 'IP65 · C20 + Surge' },
      { label: 'AC input', value: 'From micro-inverter' },
      { label: 'Clamp 1', value: 'Box incoming phase' },
    ],
    description:
      'IP65 solar protection enclosure (RCD, C20 breaker and surge arrester) protecting people and power lines against overcurrent and surges.',
    technicalDetails: [
      'Breaker rating, RCD and surge-arrester sizing.',
      'Lockout / electrical safety procedures applied (BR clearance).',
      'Clamp 1 clipped onto the solar protection enclosure incoming phase.',
    ],
  },
  tableau: {
    title: 'Main Breaker',
    subtitle: 'Main incoming phase',
    projectLabel: '3 kW PV Installation',
    telemetry: [
      { label: 'Home grid', value: '230 V single-phase' },
      { label: 'Clamp 2', value: 'Breaker incoming phase' },
      { label: 'Channels', value: 'Solar vs Grid' },
    ],
    description:
      'Convergence point between injected solar production, home loads and grid import/export at the main circuit breaker.',
    technicalDetails: [
      'Safe wiring of the PV feeder onto the main distribution board.',
      'Clamp 2 clipped onto the main breaker incoming phase.',
      'Validation of electrical quantities under real household load.',
    ],
  },
  pinces: {
    title: '2 Current Clamps',
    subtitle: 'Solar incoming · Main breaker',
    projectLabel: '3 kW PV Installation',
    telemetry: [
      { label: 'Clamp 1 (Solar)', value: 'Solar box incoming' },
      { label: 'Clamp 2 (Grid)', value: 'Main breaker incoming' },
      { label: 'Link', value: 'To Shelly EM' },
    ],
    description:
      'Dual non-intrusive current clamps wired directly to the Shelly EM: Clamp 1 measures the solar protection incoming phase and Clamp 2 the main breaker incoming phase.',
    technicalDetails: [
      'Clamp 1 clipped on the IP65 solar protection incoming phase (micro-inverter AC output).',
      'Clamp 2 clipped on the main circuit breaker incoming phase (home grid balance).',
      'Real-time current telemetry fed into the Shelly EM module.',
    ],
  },
  'shelly-em': {
    title: 'Shelly EM',
    subtitle: 'Reads 2 clamps · Local HTTP',
    projectLabel: 'ESP32 Solar Display',
    telemetry: [
      { label: 'Inputs', value: 'Data from 2 clamps' },
      { label: 'Broadcast', value: 'Home LAN HTTP requests' },
      { label: 'Wi-Fi client', value: 'ESP32 (living room)' },
    ],
    description:
      'The Shelly EM receives measurements from both current clamps (solar protection enclosure and main breaker) and serves them via HTTP requests on the home LAN.',
    technicalDetails: [
      'Acquisition of electrical quantities from the 2 current clamps.',
      'Exposes live power telemetry over home Wi-Fi via HTTP.',
      'Polled over Wi-Fi by the ESP32 display plugged into mains power in the living room.',
    ],
  },
  esp32: {
    title: 'ESP32 Display',
    subtitle: 'Mains salon · Wi-Fi HTTP · I2C',
    projectLabel: 'ESP32 Solar Display',
    telemetry: [
      { label: 'Power', value: 'Mains (living room)' },
      { label: 'Network', value: 'Wi-Fi → HTTP polling' },
      { label: 'Front panel', value: 'I2C + 3 LEDs (3D box)' },
    ],
    description:
      '3D-printed enclosure plugged into mains power in the living room: the ESP32 connects to home Wi-Fi, fetches Shelly EM readings via HTTP, and displays GRID (W), SOLAR (W) and CONSO J (kWh) with 3 indicator LEDs.',
    technicalDetails: [
      'Standalone unit plugged into living-room mains power.',
      'ESP32 connects to home Wi-Fi to poll Shelly EM HTTP telemetry.',
      'Live readout on I2C screen (GRID / SOLAR / CONSO J) and 3 front-panel LEDs.',
    ],
  },
  labview: {
    title: 'LabView Supervision',
    subtitle: 'HTTP Acquisition VI · JSON',
    projectLabel: 'SAÉ 4.01 · Shelly EM & LabView',
    telemetry: [
      { label: 'Software', value: 'NI LabView (VI)' },
      { label: 'Protocol', value: 'HTTP GET + JSON Parse' },
      { label: 'Diagnostics', value: 'Root cause · Maintain' },
    ],
    description:
      'NI LabView Virtual Instrument polling the Shelly EM HTTP API, parsing JSON fields and driving digital supervision gauges.',
    technicalDetails: [
      'HTTP GET to /emeter/1 extracting power, voltage (242.82 V) and PF.',
      'Root-cause diagnosis of a digital indicator freeze.',
      'Cross-validation between Shelly EM web UI and LabView supervision.',
    ],
  },
};

export const SolarSynergySchematic: React.FC<SolarSynergySchematicProps> = ({
  mode = 'perso',
  onNavigateProject,
  onNavigateCompetence,
  className = '',
}) => {
  const { lang } = useLanguage();
  const ts = UI_TEXT[lang].schematics;
  const tsol = ts.solar;
  const tl = UI_TEXT[lang].projectCard;

  const isSaeMode = mode === 'sae401';
  const [selectedId, setSelectedId] = useState<SolarNodeId>(
    isSaeMode ? 'shelly-em' : 'esp32'
  );

  const visibleOrder: SolarNodeId[] = isSaeMode
    ? NODE_ORDER.filter((id) => id !== 'micro-inverter')
    : NODE_ORDER.filter((id) => id !== 'labview');

  const getNodeSpec = (id: SolarNodeId): SolarNodeSpec => {
    const base = SOLAR_NODES[id];
    let spec: SolarNodeSpec = base;
    if (!isSaeMode) {
      if (id === 'pv-panels') {
        spec = {
          ...base,
          x: 34,
          w: 190,
          subtitle: '6 panneaux · Courant continu (DC)',
          telemetry: [
            { label: 'Champ PV', value: '3 kW (6 panneaux)' },
            { label: 'Sortie', value: 'Courant continu (DC)' },
            { label: 'Liaison', value: 'Micro-onduleur 6 voies' },
          ],
        };
      } else if (id === 'micro-inverter') {
        spec = { ...base, x: 254, w: 194 };
      } else if (id === 'protections') {
        spec = {
          ...base,
          code: 'SEC-03',
          x: 478,
          w: 190,
          title: 'Boîtier Protection',
          subtitle: 'IP65 · C20 · Parafoudre',
          telemetry: [
            { label: 'Coffret', value: 'IP65 · C20 + Parafoudre' },
            { label: 'Entrée AC', value: 'Depuis micro-onduleur' },
            { label: 'Pince 1', value: 'Phase d’arrivée coffret' },
          ],
        };
      } else if (id === 'tableau') {
        spec = {
          ...base,
          code: 'DIST-04',
          x: 698,
          w: 188,
          title: 'Gros Disjoncteur',
          subtitle: 'Phase arrivée principale',
          telemetry: [
            { label: 'Réseau maison', value: '230 V monophasé' },
            { label: 'Pince 2', value: 'Phase arrivée disjoncteur' },
            { label: 'Voies mesurées', value: 'Solaire vs Réseau' },
          ],
        };
      } else if (id === 'pinces') {
        spec = {
          ...base,
          code: 'MET-05',
          subtitle: 'Phase arrivée solaire · Phase disjoncteur',
          telemetry: [
            { label: 'Pince 1 (Solaire)', value: 'Arrivée boîtier solaire' },
            { label: 'Pince 2 (Réseau)', value: 'Arrivée gros disjoncteur' },
            { label: 'Liaison', value: 'Vers Shelly EM' },
          ],
          description:
            "Double pince ampèremétrique raccordée directement sur le module Shelly EM : la première pince mesure la phase d'arrivée du boîtier de protection solaire et la seconde pince la phase d'arrivée du gros disjoncteur principal.",
          technicalDetails: [
            'Pince 1 branchée sur la phase d’arrivée du boîtier de protection solaire IP65 (sortie AC du micro-onduleur).',
            'Pince 2 branchée sur la phase d’arrivée du gros disjoncteur principal (bilan réseau de la maison).',
            'Envoi des mesures de courant au module Shelly EM.',
          ],
        };
      } else if (id === 'shelly-em') {
        spec = {
          ...base,
          code: 'IOT-06',
          title: 'Shelly EM',
          subtitle: 'Reçoit 2 pinces · Envoi HTTP local',
          projectId: 'perso-afficheur-esp32',
          projectLabel: 'Afficheur solaire ESP32',
          acCodes: ['AC22.01', 'AC24.02'],
          telemetry: [
            { label: 'Entrées', value: 'Données des 2 pinces' },
            { label: 'Diffusion', value: 'Requêtes HTTP réseau local' },
            { label: 'Client Wi-Fi', value: 'ESP32 (dans le salon)' },
          ],
          description:
            "Le module Shelly EM reçoit les données des 2 pinces ampèremétriques (boîtier de protection solaire et gros disjoncteur) puis renvoie les mesures par requêtes HTTP sur le réseau local de la maison.",
          technicalDetails: [
            'Acquisition des grandeurs électriques issues des 2 pinces ampèremétriques.',
            'Mise à disposition des données par requêtes HTTP sur le réseau local Wi-Fi de la maison.',
            'Interrogé en Wi-Fi par le boîtier ESP32 installé et branché sur le secteur dans le salon.',
          ],
        };
      } else if (id === 'esp32') {
        spec = {
          ...base,
          code: 'EMB-07',
          x: 311,
          subtitle: 'Secteur salon · Wi-Fi HTTP · Écran I2C',
          telemetry: [
            { label: 'Alimentation', value: 'Branché secteur (salon)' },
            { label: 'Réseau', value: 'Wi-Fi → Requêtes HTTP' },
            { label: 'Façade', value: 'Écran I2C + 3 LEDs (Imp. 3D)' },
          ],
          description:
            "Boîtier imprimé en 3D branché sur le secteur dans le salon : l'ESP32 se connecte au Wi-Fi domestique pour récupérer par requêtes HTTP les données du Shelly EM et afficher RÉSEAU (W), SOLAIRE (W) et CONSO J (kWh) avec 3 LEDs indicatrices.",
          technicalDetails: [
            'Boîtier autonome branché sur le secteur dans le salon.',
            'Connexion de l’ESP32 au Wi-Fi local pour récupérer les mesures HTTP du Shelly EM.',
            'Affichage temps réel sur écran I2C (RÉSEAU / SOLAIRE / CONSO J) et 3 LEDs en façade du boîtier 3D.',
          ],
        };
      }
    }

    if (lang === 'en') {
      return { ...spec, ...SOLAR_NODES_EN[id] };
    }
    return spec;
  };

  const effectiveSelectedId: SolarNodeId =
    !isSaeMode && selectedId === 'labview' ? 'esp32' : selectedId;
  const selectedNode = getNodeSpec(effectiveSelectedId);
  const selectedColors = getFlowAccent(selectedNode.flowType);
  const linkedCompetences = useMemo(
    () => getLocalizedCompetenceBlocksForAcCodes(selectedNode.acCodes, lang),
    [selectedNode.acCodes, lang]
  );

  const handleNodeKeyDown = (
    e: React.KeyboardEvent<SVGGElement>,
    id: SolarNodeId
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedId(id);
    }
  };

  return (
    <div
      className={`glass relative overflow-hidden rounded-3xl p-4 sm:p-6 ${className}`}
    >
      {/* Header + Flow Legend */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-2.5 py-0.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#e2c08a]">
              {isSaeMode ? tsol.badgeSae : tsol.badgePerso}
            </span>
            <span className="micro-label text-[0.65rem]">
              {isSaeMode ? tsol.subSae : tsol.subPerso}
            </span>
          </div>
          <h4 className="font-display text-lg font-medium text-white sm:text-xl">
            {isSaeMode ? tsol.titleSae : tsol.titlePerso}
          </h4>
        </div>

        {/* Legend pills */}
        <div className="flex flex-wrap items-center gap-2 text-[0.7rem] font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d57a2a]/40 bg-[#d57a2a]/10 px-2.5 py-1 text-[#f6ad55]">
            <span className="h-1.5 w-4 rounded-full bg-[#d57a2a]" />
            {tsol.legendPower}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
            <span className="h-1.5 w-4 rounded-full bg-emerald-400" />
            {tsol.legendMetro}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c08a]/40 bg-[#e2c08a]/10 px-2.5 py-1 text-[#e2c08a]">
            <span className="h-1.5 w-4 rounded-full bg-[#e2c08a]" />
            {tsol.legendData}
          </span>
        </div>
      </div>

      {/* Quick accessible block selector */}
      <div
        role="tablist"
        aria-label={tsol.titlePerso}
        className="mb-4 flex flex-wrap gap-2"
      >
        {visibleOrder.map((id) => {
          const node = getNodeSpec(id);
          const isSelected = id === effectiveSelectedId;
          const colors = getFlowAccent(node.flowType);
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                isSelected
                  ? 'border-[#e2c08a] bg-white/15 text-white shadow-[0_0_18px_-6px_rgba(226,192,138,0.45)]'
                  : 'border-white/12 bg-white/[0.03] text-[#bcb6ad] hover:border-white/30 hover:text-white'
              }`}
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: colors.stroke }}
              />
              <span>{node.title}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive SVG Blueprint */}
      <p className="mb-2 text-[0.68rem] uppercase tracking-[0.14em] text-[#928b81] sm:hidden">
        {ts.swipeMobile}
      </p>
      <div className="keep-dark relative overflow-x-auto rounded-2xl border border-white/12 bg-[#070504]">
        <svg
          viewBox="0 0 920 492"
          className="block h-auto w-full min-w-[640px] select-none"
          role="img"
          aria-label="Schéma interactif de synergie entre panneaux PV 3 kW, pinces ampèremétriques, Shelly EM, afficheur ESP32 et supervision LabView"
        >
          <defs>
            <style>{`
              @keyframes solarDash {
                to {
                  stroke-dashoffset: -36;
                }
              }
              .flow-power {
                stroke-dasharray: 10 8;
                animation: solarDash 1.15s linear infinite;
              }
              .flow-metro {
                stroke-dasharray: 9 7;
                animation: solarDash 1.05s linear infinite;
              }
              .flow-data {
                stroke-dasharray: 7 7;
                animation: solarDash 0.95s linear infinite;
              }
              @media (prefers-reduced-motion: reduce) {
                .flow-power,
                .flow-metro,
                .flow-data {
                  animation: none;
                }
              }
            `}</style>

            <pattern
              id="solar-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="rgba(255,255,255,0.038)"
                strokeWidth="1"
              />
            </pattern>

            <marker
              id="arrow-power"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#d57a2a" />
            </marker>
            <marker
              id="arrow-metro"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#34d399" />
            </marker>
            <marker
              id="arrow-data"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e2c08a" />
            </marker>
          </defs>

          <rect width="920" height="492" fill="url(#solar-grid)" />

          {/* Layer bands */}
          <rect
            x="22"
            y="24"
            width="876"
            height="148"
            rx="18"
            fill="rgba(213, 122, 42, 0.03)"
            stroke="rgba(213, 122, 42, 0.14)"
            strokeDasharray="4 4"
          />
          <text
            x="40"
            y="47"
            fill="#f6ad55"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.8"
          >
            {tsol.bandPower}
          </text>

          <rect
            x="22"
            y="186"
            width="876"
            height="288"
            rx="18"
            fill="rgba(52, 211, 153, 0.02)"
            stroke="rgba(226, 192, 138, 0.14)"
            strokeDasharray="4 4"
          />
          <text
            x="40"
            y="208"
            fill="#6ee7b7"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.8"
          >
            {isSaeMode ? tsol.bandMetroSae : tsol.bandMetroPerso}
          </text>

          {/* Power Flow Lines (Amber #d57a2a) */}
          {isSaeMode ? (
            <>
              <line
                x1="267"
                y1="110"
                x2="338"
                y2="110"
                stroke="#d57a2a"
                strokeWidth="2.6"
                className="flow-power"
                markerEnd="url(#arrow-power)"
              />
              <text
                x="302"
                y="98"
                textAnchor="middle"
                fill="#f6ad55"
                fontSize="9"
                fontWeight="600"
              >
                3 kWc
              </text>

              <line
                x1="575"
                y1="110"
                x2="646"
                y2="110"
                stroke="#d57a2a"
                strokeWidth="2.6"
                className="flow-power"
                markerEnd="url(#arrow-power)"
              />
              <text
                x="610"
                y="98"
                textAnchor="middle"
                fill="#f6ad55"
                fontSize="9"
                fontWeight="600"
              >
                230 V AC
              </text>
            </>
          ) : (
            <>
              <line
                x1="224"
                y1="110"
                x2="248"
                y2="110"
                stroke="#d57a2a"
                strokeWidth="2.4"
                className="flow-power"
                markerEnd="url(#arrow-power)"
              />
              <text
                x="239"
                y="98"
                textAnchor="middle"
                fill="#f6ad55"
                fontSize="8.8"
                fontWeight="600"
              >
                DC
              </text>

              <line
                x1="448"
                y1="110"
                x2="472"
                y2="110"
                stroke="#d57a2a"
                strokeWidth="2.4"
                className="flow-power"
                markerEnd="url(#arrow-power)"
              />
              <text
                x="463"
                y="98"
                textAnchor="middle"
                fill="#f6ad55"
                fontSize="8.8"
                fontWeight="600"
              >
                AC
              </text>

              <line
                x1="668"
                y1="110"
                x2="692"
                y2="110"
                stroke="#d57a2a"
                strokeWidth="2.4"
                className="flow-power"
                markerEnd="url(#arrow-power)"
              />
              <text
                x="683"
                y="98"
                textAnchor="middle"
                fill="#f6ad55"
                fontSize="8.5"
                fontWeight="600"
              >
                230 V
              </text>
            </>
          )}

          {/* Coupling Power -> Pinces Ampèremétriques (Emerald metrology sense) */}
          <path
            d={
              isSaeMode
                ? 'M 460 154 L 460 196 L 195 196 L 195 218'
                : 'M 573 154 L 573 196 L 195 196 L 195 218'
            }
            fill="none"
            stroke="#34d399"
            strokeWidth="2"
            className="flow-metro"
            markerEnd="url(#arrow-metro)"
          />
          <text
            x={isSaeMode ? 328 : 378}
            y="192"
            textAnchor="middle"
            fill="#6ee7b7"
            fontSize="8.8"
            fontWeight="600"
          >
            {isSaeMode ? tsol.clamp1Sae : tsol.clamp1Perso}
          </text>

          <path
            d={
              isSaeMode
                ? 'M 765 154 L 765 196 L 285 196 L 285 218'
                : 'M 792 154 L 792 196 L 285 196 L 285 218'
            }
            fill="none"
            stroke="#34d399"
            strokeWidth="2"
            className="flow-metro"
            markerEnd="url(#arrow-metro)"
          />
          <text
            x={isSaeMode ? 615 : 684}
            y="192"
            textAnchor="middle"
            fill="#6ee7b7"
            fontSize="8.8"
            fontWeight="600"
          >
            {isSaeMode ? tsol.clamp2Sae : tsol.clamp2Perso}
          </text>

          {/* Metrology Flow: Pinces -> Shelly EM */}
          <line
            x1="364"
            y1="270"
            x2="417"
            y2="270"
            stroke="#34d399"
            strokeWidth="2.4"
            className="flow-metro"
            markerEnd="url(#arrow-metro)"
          />
          <text
            x="390"
            y="258"
            textAnchor="middle"
            fill="#6ee7b7"
            fontSize="8.8"
            fontWeight="600"
          >
            2× CT
          </text>

          {/* Data Flow: Shelly EM -> ESP32 (and LabView in SAÉ 4.01 mode) */}
          {isSaeMode ? (
            <>
              <path
                d="M 525 316 L 525 344 L 281 344 L 281 368"
                fill="none"
                stroke="#e2c08a"
                strokeWidth="2.4"
                className="flow-data"
                markerEnd="url(#arrow-data)"
              />
              <text
                x="388"
                y="338"
                textAnchor="middle"
                fill="#e2c08a"
                fontSize="8.8"
                fontWeight="600"
              >
                Wi-Fi · GET /emeter/0 &amp; /emeter/1
              </text>

              <path
                d="M 615 316 L 615 344 L 641 344 L 641 368"
                fill="none"
                stroke="#e2c08a"
                strokeWidth="2.4"
                className="flow-data"
                markerEnd="url(#arrow-data)"
              />
              <text
                x="725"
                y="338"
                textAnchor="middle"
                fill="#e2c08a"
                fontSize="8.8"
                fontWeight="600"
              >
                HTTP · 192.168.7.225
              </text>
            </>
          ) : (
            <>
              <path
                d="M 570 316 L 570 344 L 460 344 L 460 368"
                fill="none"
                stroke="#e2c08a"
                strokeWidth="2.4"
                className="flow-data"
                markerEnd="url(#arrow-data)"
              />
              <text
                x="515"
                y="337"
                textAnchor="middle"
                fill="#e2c08a"
                fontSize="8.8"
                fontWeight="600"
              >
                {tsol.espFlowPerso}
              </text>
            </>
          )}

          {/* Render Interactive Nodes */}
          {visibleOrder.map((id) => {
            const node = getNodeSpec(id);
            const isSelected = id === effectiveSelectedId;
            const colors = getFlowAccent(node.flowType);

            return (
              <g
                key={id}
                role="button"
                tabIndex={0}
                aria-label={`${node.title} — ${node.subtitle}. Appuyer sur Entrée pour inspecter.`}
                aria-pressed={isSelected}
                onClick={() => setSelectedId(id)}
                onKeyDown={(e) => handleNodeKeyDown(e, id)}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="15"
                  fill={isSelected ? colors.fill : 'rgba(18, 12, 9, 0.92)'}
                  stroke={isSelected ? '#ffffff' : colors.stroke}
                  strokeOpacity={isSelected ? 0.95 : 0.65}
                  strokeWidth={isSelected ? 2.2 : 1.4}
                />

                {/* Top pill code */}
                <rect
                  x={node.x + 12}
                  y={node.y + 11}
                  width="58"
                  height="17"
                  rx="8.5"
                  fill="rgba(255,255,255,0.06)"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="0.8"
                />
                <text
                  x={node.x + 41}
                  y={node.y + 22.5}
                  textAnchor="middle"
                  fill={colors.text}
                  fontSize="9"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  {node.code}
                </text>

                {/* Status dot */}
                <circle
                  cx={node.x + node.w - 18}
                  cy={node.y + 19.5}
                  r="4"
                  fill={colors.stroke}
                />

                {/* Title */}
                <text
                  x={node.x + 12}
                  y={node.y + 47}
                  fill="#ffffff"
                  fontSize="14.2"
                  fontWeight="600"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {node.title}
                </text>

                {/* Subtitle */}
                <text
                  x={node.x + 12}
                  y={node.y + 65}
                  fill="#bcb6ad"
                  fontSize="10.2"
                >
                  {node.subtitle}
                </text>

                {/* Primary metric */}
                <text
                  x={node.x + 12}
                  y={node.y + 81}
                  fill={colors.text}
                  fontSize="9.4"
                  fontWeight="600"
                >
                  {node.telemetry[0]?.label} : {node.telemetry[0]?.value}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Dynamic Inspection Panel */}
      <div className="mt-4 rounded-2xl border border-white/12 bg-black/45 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-3">
          <div className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl border bg-white/[0.04]"
              style={{
                borderColor: `${selectedColors.stroke}66`,
                color: selectedColors.text,
              }}
            >
              {getNodeIcon(selectedNode.id)}
            </span>
            <div className="min-w-0 flex-1">
              <p
                className="micro-label text-[0.64rem]"
                style={{ color: selectedColors.text }}
              >
                {selectedNode.code} · {selectedColors.badge}
              </p>
              <h5 className="break-words font-display text-base font-medium text-white sm:text-lg">
                {selectedNode.title} — {selectedNode.subtitle}
              </h5>
            </div>
          </div>

          {onNavigateProject && (
            <button
              type="button"
              onClick={() => onNavigateProject(selectedNode.projectId)}
              className="btn-pill btn-pill-solid px-4 py-1.5 text-xs"
            >
              <span>
                {ts.openProjectPrefix} {selectedNode.projectLabel}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Telemetry metric strip */}
        <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {selectedNode.telemetry.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/10 bg-white/[0.025] px-3.5 py-2.5"
            >
              <div className="micro-label text-[0.62rem]">{metric.label}</div>
              <div className="mt-0.5 font-display text-sm font-medium text-white">
                {metric.value}
              </div>
            </div>
          ))}
        </div>

        <p className="mb-4 text-sm leading-relaxed text-[#bcb6ad]">
          {selectedNode.description}
        </p>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <ul className="space-y-1.5 text-xs leading-relaxed text-[#bcb6ad] sm:text-[0.82rem] lg:col-span-8">
            {selectedNode.technicalDetails.map((detail) => (
              <li key={detail} className="flex gap-2">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: selectedColors.stroke }}
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          {/* Clickable Competence Badges */}
          <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 lg:col-span-4">
            <span className="micro-label text-[0.64rem] text-[#e2c08a]">
              {ts.linkedSkills}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {linkedCompetences.map((block) => (
                <button
                  key={block.id}
                  type="button"
                  onClick={() => onNavigateCompetence?.(block)}
                  disabled={!onNavigateCompetence}
                  className={`inline-flex items-center gap-1 rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/12 px-2.5 py-1 text-xs font-medium text-[#e2c08a] transition-colors ${
                    onNavigateCompetence
                      ? 'cursor-pointer hover:border-[#e2c08a] hover:bg-[#e2c08a] hover:text-[#070504]'
                      : 'cursor-default'
                  }`}
                >
                  <span>
                    {getCompetenceDisplayName(block.competence, lang)} ·{' '}
                    {tl.levelShort} {block.levelNumber}
                  </span>
                  {onNavigateCompetence && <ArrowUpRight className="h-3 w-3" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
