import React, { useState } from 'react';
import {
  ArrowUpRight,
  Cpu,
  Gauge,
  Globe,
  Monitor,
  PlugZap,
} from 'lucide-react';

export interface Sae401ShellySchematicProps {
  onNavigateAc?: (acCode: string) => void;
  className?: string;
}

type Sae401NodeId =
  | 'device-1'
  | 'device-2'
  | 'shelly-em'
  | 'web-http'
  | 'labview';

interface Sae401NodeSpec {
  id: Sae401NodeId;
  code: string;
  title: string;
  subtitle: string;
  flowType: 'sensor' | 'gateway' | 'automation';
  acCodes: string[];
  telemetry: { label: string; value: string }[];
  description: string;
  technicalDetails: string[];
  x: number;
  y: number;
  w: number;
  h: number;
}

const SAE401_NODES: Record<Sae401NodeId, Sae401NodeSpec> = {
  'device-1': {
    id: 'device-1',
    code: 'CH-01',
    title: 'Appareil 1 · Voie 1',
    subtitle: 'Pince ampèremétrique 1 (Puissance 1)',
    flowType: 'sensor',
    acCodes: ['AC24.02'],
    telemetry: [
      { label: 'Mesure relevée', value: '12.17 W (PF 0.63)' },
      { label: 'Voie API', value: '/emeter/0' },
      { label: 'Usage', value: 'Charge quelconque n°1' },
    ],
    description:
      "Première pince ampèremétrique raccordée sur un appareil électrique quelconque pour mesurer sa puissance active (Puissance 1) et son facteur de puissance.",
    technicalDetails: [
      'Installation non-intrusive de la pince de courant sur le conducteur de phase de l’appareil 1.',
      'Relevé validé sur l’interface web Shelly EM : Puissance 1 = 12.17 W, PF = 0.63.',
      'Identification physique de la voie pour éviter toute inversion lors de la mise en service (AC24.02).',
    ],
    x: 68,
    y: 66,
    w: 330,
    h: 88,
  },
  'device-2': {
    id: 'device-2',
    code: 'CH-02',
    title: 'Appareil 2 · Voie 2',
    subtitle: 'Pince ampèremétrique 2 (Puissance 2)',
    flowType: 'sensor',
    acCodes: ['AC24.02'],
    telemetry: [
      { label: 'Mesure relevée', value: '12.11 W (PF 0.62)' },
      { label: 'Voie API', value: '/emeter/1' },
      { label: 'Usage', value: 'Charge quelconque n°2' },
    ],
    description:
      "Seconde pince ampèremétrique raccordée sur un deuxième appareil électrique quelconque pour superviser sa consommation (Puissance 2) en parallèle de la voie 1.",
    technicalDetails: [
      'Pose de la seconde pince ampèremétrique sur l’alimentation de l’appareil 2.',
      'Relevé validé sur l’interface web Shelly EM : Puissance 2 = 12.11 W, PF = 0.62.',
      'Voie interrogée directement par requête HTTP sur l’endpoint /emeter/1.',
    ],
    x: 522,
    y: 66,
    w: 330,
    h: 88,
  },
  'shelly-em': {
    id: 'shelly-em',
    code: 'IOT-03',
    title: 'Module Shelly EM',
    subtitle: 'Compteur 2 voies · API HTTP/JSON',
    flowType: 'gateway',
    acCodes: ['AC23.04', 'AC24.02'],
    telemetry: [
      { label: 'Endpoint HTTP', value: '192.168.7.225/emeter/1' },
      { label: 'Tension mesurée', value: '242.82 V' },
      { label: 'Champs JSON', value: 'power · reactive · voltage · is_valid' },
    ],
    description:
      "Compteur d'énergie connecté à double pince ampèremétrique : numérise les puissances des 2 appareils, calcule le facteur de puissance et sert les mesures en HTTP/JSON sur le réseau local.",
    technicalDetails: [
      'Paramétrage réseau IP local (http://192.168.7.225) et vérification des deux voies de mesure.',
      'Exposition de la trame JSON temps réel contenant power, reactive, voltage et is_valid.',
      'Alimente simultanément l’interface web embarquée et la supervision automatisme sous LabView.',
    ],
    x: 280,
    y: 204,
    w: 360,
    h: 92,
  },
  'web-http': {
    id: 'web-http',
    code: 'WEB-04',
    title: 'Interface Web HTTP Shelly EM',
    subtitle: 'Visualisation directe Puissance 1 & 2',
    flowType: 'gateway',
    acCodes: ['AC24.02'],
    telemetry: [
      { label: 'Accès', value: 'http://192.168.7.225' },
      { label: 'Grandeurs', value: 'Puissance 1 & 2 · PF · V' },
      { label: 'Validation', value: 'Mise en service AC24.02' },
    ],
    description:
      "Serveur web HTTP intégré au module Shelly EM permettant de visualiser instantanément depuis un navigateur les mesures de Puissance 1 (12.17 W), Puissance 2 (12.11 W), PF et tension réseau (242.82 V).",
    technicalDetails: [
      'Contrôle visuel immédiat du bon raccordement des deux pinces ampèremétriques.',
      'Vérification de la cohérence des valeurs affichées avant exploitation automatisme.',
      'Sert de référence de vérité lors du débogage du VI LabView.',
    ],
    x: 68,
    y: 356,
    w: 344,
    h: 92,
  },
  labview: {
    id: 'labview',
    code: 'AUTO-05',
    title: 'Supervision LabView (Automatisme)',
    subtitle: 'VI HTTP GET · Parsing JSON · Indicateurs',
    flowType: 'automation',
    acCodes: ['AC23.04', 'AC24.02'],
    telemetry: [
      { label: 'Usage', value: 'Supervision automatisme' },
      { label: 'Clés JSON', value: '"power" · "reactive" · "voltage"' },
      { label: 'Diagnostic', value: 'Cause racine AC23.04' },
    ],
    description:
      "Instrument virtuel (VI) sous NI LabView conçu pour un usage en automatisme : interroge périodiquement le compteur Shelly EM par requête HTTP, extrait les grandeurs JSON et pilote des indicateurs temps réel.",
    technicalDetails: [
      'Requête HTTP vers http://192.168.7.225/emeter/1 et découpage des clés JSON "power", "reactive", "voltage" et "is_valid".',
      'Analyse de cause racine (AC23.04) sur un dysfonctionnement de réception et d’affichage de l’indicateur « Puissance Emetteur 1 ».',
      'Calcul et restitution exploitables dans une chaîne d’automatisme et de supervision industrielle.',
    ],
    x: 508,
    y: 356,
    w: 344,
    h: 92,
  },
};

const NODE_ORDER: Sae401NodeId[] = [
  'device-1',
  'device-2',
  'shelly-em',
  'web-http',
  'labview',
];

function getFlowAccent(flowType: Sae401NodeSpec['flowType']): {
  stroke: string;
  fill: string;
  text: string;
  badge: string;
} {
  if (flowType === 'sensor') {
    return {
      stroke: '#34d399',
      fill: 'rgba(52, 211, 153, 0.10)',
      text: '#6ee7b7',
      badge: 'Mesure 2 Pinces · Émeraude',
    };
  }
  if (flowType === 'gateway') {
    return {
      stroke: '#d57a2a',
      fill: 'rgba(213, 122, 42, 0.12)',
      text: '#f6ad55',
      badge: 'Compteur & HTTP · Ambre',
    };
  }
  return {
    stroke: '#e2c08a',
    fill: 'rgba(226, 192, 138, 0.11)',
    text: '#e2c08a',
    badge: 'Supervision Automatisme · Or',
  };
}

function getNodeIcon(id: Sae401NodeId): React.ReactNode {
  switch (id) {
    case 'device-1':
    case 'device-2':
      return <PlugZap className="h-4 w-4" />;
    case 'shelly-em':
      return <Gauge className="h-4 w-4" />;
    case 'web-http':
      return <Globe className="h-4 w-4" />;
    case 'labview':
      return <Monitor className="h-4 w-4" />;
  }
}

export const Sae401ShellySchematic: React.FC<Sae401ShellySchematicProps> = ({
  onNavigateAc,
  className = '',
}) => {
  const [selectedId, setSelectedId] = useState<Sae401NodeId>('labview');
  const selectedNode = SAE401_NODES[selectedId];
  const selectedColors = getFlowAccent(selectedNode.flowType);

  const handleNodeKeyDown = (
    e: React.KeyboardEvent<SVGGElement>,
    id: Sae401NodeId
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
      {/* Header + Legend */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex flex-col gap-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/15 px-2.5 py-0.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#e2c08a]">
              <Cpu className="h-3 w-3" aria-hidden="true" />
              SAÉ 4.01 · Supervision Énergétique
            </span>
            <span className="micro-label text-[0.65rem]">
              Double Pince &amp; Automatisme LabView
            </span>
          </div>
          <h4 className="font-display text-lg font-medium text-white sm:text-xl">
            Architecture Mesure Puissance 1 &amp; 2 → Shelly EM → Web HTTP &amp;
            LabView
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[0.7rem] font-medium">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
            <span className="h-1.5 w-4 rounded-full bg-emerald-400" />
            Pinces (Voie 1 &amp; 2)
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d57a2a]/40 bg-[#d57a2a]/10 px-2.5 py-1 text-[#f6ad55]">
            <span className="h-1.5 w-4 rounded-full bg-[#d57a2a]" />
            Shelly EM · Web HTTP
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2c08a]/40 bg-[#e2c08a]/10 px-2.5 py-1 text-[#e2c08a]">
            <span className="h-1.5 w-4 rounded-full bg-[#e2c08a]" />
            LabView (Automatisme)
          </span>
        </div>
      </div>

      {/* Block selector */}
      <div
        role="tablist"
        aria-label="Blocs de la chaîne de supervision SAÉ 4.01"
        className="mb-4 flex flex-wrap gap-2"
      >
        {NODE_ORDER.map((id) => {
          const node = SAE401_NODES[id];
          const isSelected = id === selectedId;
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
        Glisser horizontalement pour explorer le schéma ↔
      </p>
      <div className="relative overflow-x-auto rounded-2xl border border-white/12 bg-[#070504]">
        <svg
          viewBox="0 0 920 476"
          className="block h-auto w-full min-w-[640px] select-none"
          role="img"
          aria-label="Schéma interactif SAÉ 4.01 : 2 appareils mesurés par pinces ampèremétriques vers Shelly EM, site HTTP et supervision LabView"
        >
          <defs>
            <style>{`
              @keyframes saeDash {
                to {
                  stroke-dashoffset: -36;
                }
              }
              .sae-flow-sensor {
                stroke-dasharray: 9 7;
                animation: saeDash 1.1s linear infinite;
              }
              .sae-flow-http {
                stroke-dasharray: 8 8;
                animation: saeDash 0.95s linear infinite;
              }
              @media (prefers-reduced-motion: reduce) {
                .sae-flow-sensor,
                .sae-flow-http {
                  animation: none;
                }
              }
            `}</style>

            <pattern
              id="sae401-grid"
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
              id="sae-arrow-sensor"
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
              id="sae-arrow-web"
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
              id="sae-arrow-auto"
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

          <rect width="920" height="476" fill="url(#sae401-grid)" />

          {/* Layer bands */}
          <rect
            x="22"
            y="24"
            width="876"
            height="146"
            rx="18"
            fill="rgba(52, 211, 153, 0.025)"
            stroke="rgba(52, 211, 153, 0.14)"
            strokeDasharray="4 4"
          />
          <text
            x="40"
            y="47"
            fill="#6ee7b7"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.8"
          >
            ACQUISITION TERRAIN · MESURE DE PUISSANCE SUR 2 APPAREILS QUELCONQUES
          </text>

          <rect
            x="22"
            y="184"
            width="876"
            height="274"
            rx="18"
            fill="rgba(213, 122, 42, 0.025)"
            stroke="rgba(226, 192, 138, 0.14)"
            strokeDasharray="4 4"
          />
          <text
            x="40"
            y="206"
            fill="#e2c08a"
            fontSize="10"
            fontWeight="600"
            letterSpacing="1.8"
          >
            PASSERELLE SHELLY EM &amp; DOUBLE VISUALISATION (SITE HTTP + LABVIEW AUTOMATISME)
          </text>

          {/* Sensor flows: Device 1 & 2 -> Shelly EM */}
          <path
            d="M 233 154 L 233 178 L 390 178 L 390 198"
            fill="none"
            stroke="#34d399"
            strokeWidth="2.4"
            className="sae-flow-sensor"
            markerEnd="url(#sae-arrow-sensor)"
          />
          <text
            x="164"
            y="174"
            fill="#6ee7b7"
            fontSize="8.8"
            fontWeight="600"
          >
            Pince 1 · Puissance 1
          </text>

          <path
            d="M 687 154 L 687 178 L 530 178 L 530 198"
            fill="none"
            stroke="#34d399"
            strokeWidth="2.4"
            className="sae-flow-sensor"
            markerEnd="url(#sae-arrow-sensor)"
          />
          <text
            x="646"
            y="174"
            fill="#6ee7b7"
            fontSize="8.8"
            fontWeight="600"
          >
            Pince 2 · Puissance 2
          </text>

          {/* Dual visualization flows: Shelly EM -> Web HTTP & LabView */}
          <path
            d="M 410 296 L 410 326 L 240 326 L 240 350"
            fill="none"
            stroke="#d57a2a"
            strokeWidth="2.4"
            className="sae-flow-http"
            markerEnd="url(#sae-arrow-web)"
          />
          <text
            x="298"
            y="320"
            textAnchor="middle"
            fill="#f6ad55"
            fontSize="8.8"
            fontWeight="600"
          >
            Interface Web HTTP locale
          </text>

          <path
            d="M 510 296 L 510 326 L 680 326 L 680 350"
            fill="none"
            stroke="#e2c08a"
            strokeWidth="2.4"
            className="sae-flow-http"
            markerEnd="url(#sae-arrow-auto)"
          />
          <text
            x="616"
            y="320"
            textAnchor="middle"
            fill="#e2c08a"
            fontSize="8.8"
            fontWeight="600"
          >
            HTTP GET /emeter/1 · JSON
          </text>

          {/* Render Interactive Nodes */}
          {NODE_ORDER.map((id) => {
            const node = SAE401_NODES[id];
            const isSelected = id === selectedId;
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

                <rect
                  x={node.x + 12}
                  y={node.y + 11}
                  width="64"
                  height="17"
                  rx="8.5"
                  fill="rgba(255,255,255,0.06)"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="0.8"
                />
                <text
                  x={node.x + 44}
                  y={node.y + 22.5}
                  textAnchor="middle"
                  fill={colors.text}
                  fontSize="9"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  {node.code}
                </text>

                <circle
                  cx={node.x + node.w - 18}
                  cy={node.y + 19.5}
                  r="4"
                  fill={colors.stroke}
                />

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

                <text
                  x={node.x + 12}
                  y={node.y + 65}
                  fill="#bcb6ad"
                  fontSize="10.2"
                >
                  {node.subtitle}
                </text>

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
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-white/[0.04]"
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
        </div>

        <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {selectedNode.telemetry.map((metric) => (
            <div
              key={metric.label}
              className="rounded-xl border border-white/10 bg-white/[0.025] px-3.5 py-2.5"
            >
              <div className="micro-label text-[0.62rem]">{metric.label}</div>
              <div className="mt-0.5 break-words font-display text-sm font-medium text-white">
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

          <div className="flex flex-col justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.02] p-3.5 lg:col-span-4">
            <span className="micro-label text-[0.64rem] text-[#e2c08a]">
              Compétences AC liées
            </span>
            <div className="flex flex-wrap gap-1.5">
              {selectedNode.acCodes.map((acCode) => (
                <button
                  key={acCode}
                  type="button"
                  onClick={() => onNavigateAc?.(acCode)}
                  disabled={!onNavigateAc}
                  className={`inline-flex items-center gap-1 rounded-full border border-[#e2c08a]/40 bg-[#d57a2a]/12 px-2.5 py-1 text-xs font-medium text-[#e2c08a] transition-colors ${
                    onNavigateAc
                      ? 'cursor-pointer hover:border-[#e2c08a] hover:bg-[#e2c08a] hover:text-[#070504]'
                      : 'cursor-default'
                  }`}
                >
                  <span>{acCode}</span>
                  {onNavigateAc && <ArrowUpRight className="h-3 w-3" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
