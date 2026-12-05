import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  FileSearch,
  ShieldAlert,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { UI_TEXT } from '../../data/i18n';

export interface DiagnosticCMTSchematicProps {
  showAcCode?: boolean;
  className?: string;
}

type CmtNodeId =
  | 'gyrometre'
  | 'automate'
  | 'stabilisation'
  | 'relais'
  | 'alarme';

interface CmtNodeSpec {
  id: CmtNodeId;
  code: string;
  label: string;
  sublabel: string;
  branch: 'Branche principale' | 'Branche alarme';
  nominalState: string;
  faultState: string;
  inFaultChain: boolean;
  role: string;
  folioChecks: string[];
  diagnosticSteps: string[];
  x: number;
  y: number;
}

const CMT_NODES: Record<CmtNodeId, CmtNodeSpec> = {
  gyrometre: {
    id: 'gyrometre',
    code: 'CAP-01',
    label: 'Gyromètre',
    sublabel: 'Mesure vitesse angulaire',
    branch: 'Branche principale',
    nominalState: 'Signal roulis nominal',
    faultState: 'Anomalie / Dérive signal',
    inFaultChain: true,
    role: "Capte les mouvements de roulis du CMT Andromède et transmet l'information de vitesse angulaire vers l'étage d'acquisition de l'automate.",
    folioChecks: [
      'Folio capteur : vérification de l’alimentation symétrique et du blindage de ligne.',
      'Relevé de la sortie de mesure angulaire au point test avant entrée automate.',
      'Contrôle des renvois de folios entre bornier capteur et carte d’acquisition.',
    ],
    diagnosticSteps: [
      '1. Mesurer la tension de référence et le signal de repos à l’oscilloscope / multimètre.',
      '2. Vérifier l’absence de perte de continuité ou de dérive de zéro sur la chaîne d’entrée.',
      '3. Isoler le défaut capteur vs défaut de câblage vers l’automate.',
    ],
    x: 60,
    y: 72,
  },
  automate: {
    id: 'automate',
    code: 'PLC-02',
    label: 'Automate',
    sublabel: 'Traitement & Sécurité',
    branch: 'Branche principale',
    nominalState: 'Logique asservissement OK',
    faultState: 'Défaut détecté · Blocage',
    inFaultChain: true,
    role: "Compare la consigne de stabilisation au retour gyromètre, pilote l'appareil à stabiliser en mode nominal et déclenche la mise en sécurité en cas de défaut.",
    folioChecks: [
      'Folio entrées/sorties automate : état des voyants d’entrée et bit de défaut interne.',
      'Suivi des renvois de folios entre la logique de sécurité et le départ bobine relais.',
      'Vérification de la cohérence entre inhibition stabilisation et sortie alarme.',
    ],
    diagnosticSteps: [
      '1. Identifier la condition logique ayant basculé l’automate en mode repli/blocage.',
      '2. Contrôler l’état de la sortie TOR alimentant le relais d’alarme et l’autorisation de marche.',
      '3. Valider la continuité fonctionnelle entre la détection amont et le verrouillage aval.',
    ],
    x: 345,
    y: 72,
  },
  stabilisation: {
    id: 'stabilisation',
    code: 'ACT-03',
    label: 'Stabilisation',
    sublabel: 'Appareil à stabiliser',
    branch: 'Branche principale',
    nominalState: 'Asservissement actif',
    faultState: 'Blocage sécurisé',
    inFaultChain: false,
    role: "Exécute les commandes d'orientation des ailerons/vérins hydrauliques pour compenser le roulis du bâtiment à la mer.",
    folioChecks: [
      'Folio puissance & commande : contrôle de l’autorisation de marche et fins de course.',
      'Vérification de l’absence de défaut mécanique ou hydraulique bloquant la boucle.',
    ],
    diagnosticSteps: [
      '1. Confirmer que le blocage observé provient bien d’une inhibition amont automate.',
      '2. Vérifier l’état des organes de puissance et capteurs de position une fois l’alarme levée.',
      '3. Réaliser un essai de manœuvre contrôlée après acquittement du défaut.',
    ],
    x: 645,
    y: 72,
  },
  relais: {
    id: 'relais',
    code: 'REL-04',
    label: 'Relais',
    sublabel: 'Interface isolement / Alarme',
    branch: 'Branche alarme',
    nominalState: 'Contact au repos',
    faultState: 'Bobine excitée · Fermé',
    inFaultChain: true,
    role: "Assure le découplage galvanique entre la sortie de signalisation de l'automate et le circuit du voyant d'alarme visuelle.",
    folioChecks: [
      'Folio relayage : repérage du numéro de bobine et des contacts NO/NF associés.',
      'Mesure de la tension aux bornes de la bobine et contrôle de la commutation des contacts.',
      'Vérification du renvoi de folio vers le pupitre de signalisation.',
    ],
    diagnosticSteps: [
      '1. Mesurer la tension de commande sur la bobine du relais (A1/A2).',
      '2. Contrôler l’état du contact sec alimentant le circuit de signalisation.',
      '3. Écarter un collage de contact ou une coupure entre relais et voyant.',
    ],
    x: 345,
    y: 238,
  },
  alarme: {
    id: 'alarme',
    code: 'IND-05',
    label: 'Alarme visuelle',
    sublabel: 'Voyant blocage pupitre',
    branch: 'Branche alarme',
    nominalState: 'Voyant éteint',
    faultState: 'Alarme visuelle allumée',
    inFaultChain: true,
    role: "Signale immédiatement à l'équipage et aux mainteneurs l'état de blocage sécurisé de l'appareil à stabiliser.",
    folioChecks: [
      'Folio pupitre : vérification de l’alimentation voyant, du fusible dédié et du retour masse.',
      'Corrélation entre allumage voyant et état réel du relais de signalisation.',
    ],
    diagnosticSteps: [
      '1. Observer le symptôme initial (alarme visuelle fixe ou clignotante au pupitre).',
      '2. Remonter la chaîne à rebours : Alarme visuelle → Relais → Automate → Gyromètre.',
      '3. Documenter la cause exacte et le cheminement de folios pour le rapport de diagnostic.',
    ],
    x: 645,
    y: 238,
  },
};

const CMT_NODES_EN: Record<
  CmtNodeId,
  Pick<
    CmtNodeSpec,
    | 'label'
    | 'sublabel'
    | 'branch'
    | 'nominalState'
    | 'faultState'
    | 'role'
    | 'folioChecks'
    | 'diagnosticSteps'
  >
> = {
  gyrometre: {
    label: 'Gyrometer',
    sublabel: 'Angular rate sensor',
    branch: 'Main branch' as CmtNodeSpec['branch'],
    nominalState: 'Nominal roll signal',
    faultState: 'Signal anomaly / drift',
    role: 'Measures roll motion of CMT Andromède and transmits angular velocity feedback to the PLC acquisition stage.',
    folioChecks: [
      'Sensor folio: verify symmetric power supply and cable shielding.',
      'Measure angular output voltage at test point before PLC input.',
      'Trace folio cross-references from sensor terminal block to acquisition card.',
    ],
    diagnosticSteps: [
      '1. Measure reference voltage and resting signal on oscilloscope / multimeter.',
      '2. Check line continuity and zero-offset drift on the input loop.',
      '3. Isolate sensor fault vs wiring fault toward the PLC.',
    ],
  },
  automate: {
    label: 'PLC',
    sublabel: 'Control & Safety',
    branch: 'Main branch' as CmtNodeSpec['branch'],
    nominalState: 'Control loop OK',
    faultState: 'Fault detected · Lockout',
    role: 'Compares stabilization setpoint against gyrometer feedback, drives the stabilizer in nominal mode, and triggers safety lockout on fault.',
    folioChecks: [
      'PLC I/O folio: check input LED states and internal fault bit.',
      'Follow folio cross-references from safety logic to relay coil output.',
      'Verify consistency between stabilization inhibit and alarm output.',
    ],
    diagnosticSteps: [
      '1. Identify the logic condition that switched the PLC into safe lockout.',
      '2. Check the digital output feeding the alarm relay and run enable.',
      '3. Confirm functional continuity between upstream detection and downstream lock.',
    ],
  },
  stabilisation: {
    label: 'Stabilizer',
    sublabel: 'Stabilizing actuator',
    branch: 'Main branch' as CmtNodeSpec['branch'],
    nominalState: 'Control active',
    faultState: 'Safe lockout',
    role: 'Drives fin/hydraulic cylinder positioning to counteract ship roll at sea.',
    folioChecks: [
      'Power & control folio: verify run enable and limit switches.',
      'Confirm no mechanical or hydraulic blockage on the actuator loop.',
    ],
    diagnosticSteps: [
      '1. Confirm the lockout stems from an upstream PLC inhibit.',
      '2. Check power stage and position sensors once alarm clears.',
      '3. Perform a controlled test stroke after fault acknowledgment.',
    ],
  },
  relais: {
    label: 'Relay',
    sublabel: 'Isolation / Alarm interface',
    branch: 'Alarm branch' as CmtNodeSpec['branch'],
    nominalState: 'Contact open',
    faultState: 'Coil energized · Closed',
    role: 'Provides galvanic isolation between the PLC signaling output and the visual alarm indicator circuit.',
    folioChecks: [
      'Relay folio: locate coil ID and associated NO/NC contacts.',
      'Measure coil voltage and verify contact switching.',
      'Check folio link to the bridge signaling panel.',
    ],
    diagnosticSteps: [
      '1. Measure control voltage across relay coil (A1/A2).',
      '2. Verify dry contact state feeding the indicator lamp.',
      '3. Rule out contact welding or open wire between relay and lamp.',
    ],
  },
  alarme: {
    label: 'Visual Alarm',
    sublabel: 'Console lockout lamp',
    branch: 'Alarm branch' as CmtNodeSpec['branch'],
    nominalState: 'Lamp off',
    faultState: 'Visual alarm lit',
    role: 'Alerts crew and maintainers immediately when the stabilizer enters a safety lockout state.',
    folioChecks: [
      'Console folio: inspect lamp power supply, dedicated fuse and return ground.',
      'Correlate lamp illumination with actual signaling relay state.',
    ],
    diagnosticSteps: [
      '1. Observe initial symptom (steady or flashing alarm lamp on console).',
      '2. Trace backwards: Visual Alarm → Relay → PLC → Gyrometer.',
      '3. Document exact root cause and folio path in the maintenance report.',
    ],
  },
};

const NODE_ORDER: CmtNodeId[] = [
  'gyrometre',
  'automate',
  'stabilisation',
  'relais',
  'alarme',
];

export const DiagnosticCMTSchematic: React.FC<DiagnosticCMTSchematicProps> = ({
  showAcCode = true,
  className = '',
}) => {
  const { lang } = useLanguage();
  const ts = UI_TEXT[lang].schematics;
  const tc = ts.cmt;

  const [selectedNodeId, setSelectedNodeId] = useState<CmtNodeId>('automate');
  const [isFaultMode, setIsFaultMode] = useState<boolean>(true);

  const getNode = (id: CmtNodeId): CmtNodeSpec => {
    const base = CMT_NODES[id];
    if (lang === 'fr') return base;
    return { ...base, ...CMT_NODES_EN[id] };
  };

  const selectedNode = getNode(selectedNodeId);

  const handleNodeKeyDown = (
    e: React.KeyboardEvent<SVGGElement>,
    id: CmtNodeId
  ) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedNodeId(id);
    }
  };

  return (
    <div
      className={`glass relative overflow-hidden rounded-3xl p-4 sm:p-6 ${className}`}
    >
      {/* Top header & Fault Simulation Toggle */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-full border border-[#d57a2a]/40 bg-[#d57a2a]/15 px-2.5 py-0.5 text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#e2c08a]">
              {showAcCode ? tc.badgeAc : tc.badgeSkill}
            </span>
            <span className="micro-label text-[0.65rem]">{tc.subtitle}</span>
          </div>
          <h4 className="font-display text-lg font-medium text-white sm:text-xl">
            {tc.title}
          </h4>
        </div>

        <button
          type="button"
          onClick={() => setIsFaultMode((prev) => !prev)}
          aria-pressed={isFaultMode}
          className={`btn-pill text-xs sm:text-sm ${
            isFaultMode
              ? '!border-[#e11d48]/70 !bg-[#e11d48]/20 !text-white hover:!bg-[#e11d48]/35'
              : '!border-emerald-400/50 !bg-emerald-500/15 !text-emerald-200 hover:!bg-emerald-500/25'
          }`}
        >
          {isFaultMode ? (
            <>
              <AlertTriangle className="h-4 w-4 text-[#fb7185]" />
              <span>{tc.faultBtnActive}</span>
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              <span>{tc.faultBtnNominal}</span>
            </>
          )}
        </button>
      </div>

      {/* Quick accessible node selector pills */}
      <div
        role="tablist"
        aria-label={tc.title}
        className="mb-4 flex flex-wrap gap-2"
      >
        {NODE_ORDER.map((id) => {
          const node = getNode(id);
          const isSelected = id === selectedNodeId;
          const isFaultHighlighted = isFaultMode && node.inFaultChain;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedNodeId(id)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                isSelected
                  ? 'border-[#e2c08a] bg-white/15 text-white shadow-[0_0_20px_-6px_rgba(226,192,138,0.5)]'
                  : 'border-white/12 bg-white/[0.03] text-[#bcb6ad] hover:border-white/30 hover:text-white'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isFaultMode
                    ? isFaultHighlighted
                      ? 'bg-[#e11d48]'
                      : 'bg-amber-400/50'
                    : 'bg-emerald-400'
                }`}
              />
              <span>{node.label}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Technical SVG Schematic */}
      <p className="mb-2 text-[0.68rem] uppercase tracking-[0.14em] text-[#928b81] sm:hidden">
        {ts.swipeMobile}
      </p>
      <div className="keep-dark relative overflow-x-auto rounded-2xl border border-white/12 bg-[#070504]">
        <svg
          viewBox="0 0 920 356"
          className="block h-auto w-full min-w-[620px] select-none"
          role="img"
          aria-label="Schéma fonctionnel interactif du diagnostic AC23.03 sur le CMT Andromède"
        >
          <defs>
            <style>{`
              @keyframes cmtPulse {
                to {
                  stroke-dashoffset: -36;
                }
              }
              .cmt-flow-active {
                stroke-dasharray: 10 8;
                animation: cmtPulse 0.9s linear infinite;
              }
              .cmt-flow-nominal {
                stroke-dasharray: 8 10;
                animation: cmtPulse 1.6s linear infinite;
              }
              @media (prefers-reduced-motion: reduce) {
                .cmt-flow-active,
                .cmt-flow-nominal {
                  animation: none;
                }
              }
            `}</style>

            <pattern
              id="cmt-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="1"
              />
            </pattern>

            <marker
              id="cmt-arrow-amber"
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
              id="cmt-arrow-fault"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#e11d48" />
            </marker>

            <marker
              id="cmt-arrow-muted"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path
                d="M 0 1.5 L 9 5 L 0 8.5 z"
                fill="rgba(188, 182, 173, 0.45)"
              />
            </marker>
          </defs>

          {/* Background technical grid */}
          <rect width="920" height="356" fill="url(#cmt-grid)" />

          {/* Branch zone labels */}
          <text
            x="28"
            y="32"
            fill="#928b81"
            fontSize="10.5"
            fontWeight="600"
            letterSpacing="2"
          >
            {tc.branchMain}
          </text>
          <text
            x="28"
            y="214"
            fill="#928b81"
            fontSize="10.5"
            fontWeight="600"
            letterSpacing="2"
          >
            {tc.branchAlarm}
          </text>

          {/* Connection 1: Gyromètre -> Automate */}
          <line
            x1="280"
            y1="118"
            x2="338"
            y2="118"
            stroke={isFaultMode ? '#e11d48' : '#d57a2a'}
            strokeWidth={isFaultMode ? 2.8 : 2.2}
            className={isFaultMode ? 'cmt-flow-active' : 'cmt-flow-nominal'}
            markerEnd={
              isFaultMode ? 'url(#cmt-arrow-fault)' : 'url(#cmt-arrow-amber)'
            }
          />
          <text
            x="309"
            y="105"
            textAnchor="middle"
            fill={isFaultMode ? '#fb7185' : '#e2c08a'}
            fontSize="9.5"
            fontWeight="600"
          >
            {isFaultMode ? tc.drift : 'ω(t)'}
          </text>

          {/* Connection 2: Automate -> Stabilisation */}
          <line
            x1="565"
            y1="118"
            x2="638"
            y2="118"
            stroke={isFaultMode ? 'rgba(188,182,173,0.35)' : '#d57a2a'}
            strokeWidth="2.2"
            strokeDasharray={isFaultMode ? '5 6' : undefined}
            className={isFaultMode ? undefined : 'cmt-flow-nominal'}
            markerEnd={
              isFaultMode ? 'url(#cmt-arrow-muted)' : 'url(#cmt-arrow-amber)'
            }
          />
          <rect
            x="573"
            y="95"
            width="58"
            height="17"
            rx="8.5"
            fill={isFaultMode ? 'rgba(168, 51, 26, 0.3)' : 'rgba(213,122,42,0.18)'}
            stroke={isFaultMode ? '#a8331a' : '#d57a2a'}
            strokeWidth="0.9"
          />
          <text
            x="602"
            y="106.5"
            textAnchor="middle"
            fill={isFaultMode ? '#fda4af' : '#e2c08a'}
            fontSize="8.5"
            fontWeight="600"
          >
            {isFaultMode ? tc.inhibited : tc.command}
          </text>

          {/* Connection 3: Automate -> Relais (vertical tap) */}
          <line
            x1="455"
            y1="164"
            x2="455"
            y2="231"
            stroke={isFaultMode ? '#e11d48' : 'rgba(188, 182, 173, 0.35)'}
            strokeWidth={isFaultMode ? 2.8 : 1.6}
            className={isFaultMode ? 'cmt-flow-active' : undefined}
            markerEnd={
              isFaultMode ? 'url(#cmt-arrow-fault)' : 'url(#cmt-arrow-muted)'
            }
          />
          <text
            x="466"
            y="200"
            fill={isFaultMode ? '#fb7185' : '#928b81'}
            fontSize="9.5"
            fontWeight="600"
          >
            {isFaultMode ? tc.faultOutOn : tc.standby}
          </text>

          {/* Connection 4: Relais -> Alarme visuelle */}
          <line
            x1="565"
            y1="284"
            x2="638"
            y2="284"
            stroke={isFaultMode ? '#e11d48' : 'rgba(188, 182, 173, 0.35)'}
            strokeWidth={isFaultMode ? 2.8 : 1.6}
            className={isFaultMode ? 'cmt-flow-active' : undefined}
            markerEnd={
              isFaultMode ? 'url(#cmt-arrow-fault)' : 'url(#cmt-arrow-muted)'
            }
          />
          <text
            x="602"
            y="272"
            textAnchor="middle"
            fill={isFaultMode ? '#fb7185' : '#928b81'}
            fontSize="9.5"
            fontWeight="600"
          >
            {isFaultMode ? tc.alarm24v : tc.openContact}
          </text>

          {/* Render Interactive Nodes */}
          {NODE_ORDER.map((id) => {
            const node = getNode(id);
            const isSelected = selectedNodeId === id;
            const isFaultNode = isFaultMode && node.inFaultChain;
            const isInhibitedNode = isFaultMode && id === 'stabilisation';

            const borderColor = isSelected
              ? '#e2c08a'
              : isFaultNode
                ? '#e11d48'
                : isInhibitedNode
                  ? '#a8331a'
                  : 'rgba(255,255,255,0.2)';

            const fillColor = isSelected
              ? 'rgba(226, 192, 138, 0.10)'
              : isFaultNode
                ? 'rgba(225, 29, 72, 0.10)'
                : 'rgba(20, 14, 10, 0.88)';

            const statusColor = isFaultNode
              ? '#fb7185'
              : isInhibitedNode
                ? '#fdba74'
                : '#34d399';

            return (
              <g
                key={id}
                role="button"
                tabIndex={0}
                aria-label={`${node.label} — ${
                  isFaultMode ? node.faultState : node.nominalState
                }. Appuyer sur Entrée pour inspecter.`}
                aria-pressed={isSelected}
                onClick={() => setSelectedNodeId(id)}
                onKeyDown={(e) => handleNodeKeyDown(e, id)}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width="220"
                  height="92"
                  rx="16"
                  fill={fillColor}
                  stroke={borderColor}
                  strokeWidth={isSelected ? 2.2 : 1.4}
                />

                {/* Code badge */}
                <rect
                  x={node.x + 14}
                  y={node.y + 12}
                  width="58"
                  height="18"
                  rx="9"
                  fill="rgba(255,255,255,0.06)"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="0.8"
                />
                <text
                  x={node.x + 43}
                  y={node.y + 24}
                  textAnchor="middle"
                  fill="#e2c08a"
                  fontSize="9.5"
                  fontWeight="600"
                  letterSpacing="0.8"
                >
                  {node.code}
                </text>

                {/* Status LED indicator */}
                <circle
                  cx={node.x + 200}
                  cy={node.y + 21}
                  r="4.5"
                  fill={statusColor}
                />

                {/* Node Title & Sublabel */}
                <text
                  x={node.x + 14}
                  y={node.y + 50}
                  fill="#ffffff"
                  fontSize="15.5"
                  fontWeight="600"
                  fontFamily="Space Grotesk, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 14}
                  y={node.y + 67}
                  fill="#bcb6ad"
                  fontSize="11"
                >
                  {node.sublabel}
                </text>

                {/* Dynamic state footer */}
                <text
                  x={node.x + 14}
                  y={node.y + 83}
                  fill={statusColor}
                  fontSize="9.8"
                  fontWeight="600"
                >
                  {isFaultMode ? node.faultState : node.nominalState}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Dynamic Technical Inspection Panel below Schematic */}
      <div className="mt-4 rounded-2xl border border-white/12 bg-black/40 p-4 sm:p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#e2c08a]/35 bg-[#d57a2a]/15 text-[#e2c08a]">
              {selectedNode.id === 'automate' ? (
                <Cpu className="h-4 w-4" />
              ) : selectedNode.inFaultChain && isFaultMode ? (
                <ShieldAlert className="h-4 w-4 text-[#fb7185]" />
              ) : (
                <Activity className="h-4 w-4" />
              )}
            </span>
            <div>
              <p className="micro-label text-[0.65rem] text-[#e2c08a]">
                {selectedNode.code} · {selectedNode.branch}
              </p>
              <h5 className="font-display text-base font-medium text-white sm:text-lg">
                {selectedNode.label} — {selectedNode.sublabel}
              </h5>
            </div>
          </div>

          <span
            className={`rounded-full border px-3 py-1 text-xs font-medium ${
              isFaultMode && selectedNode.inFaultChain
                ? 'border-[#e11d48]/50 bg-[#e11d48]/15 text-[#fda4af]'
                : isFaultMode && selectedNode.id === 'stabilisation'
                  ? 'border-[#a8331a]/60 bg-[#a8331a]/20 text-amber-200'
                  : 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
            }`}
          >
            {isFaultMode ? selectedNode.faultState : selectedNode.nominalState}
          </span>
        </div>

        <p className="mb-4 text-sm leading-relaxed text-[#bcb6ad]">
          <strong className="font-medium text-white">{tc.systemRole}</strong>{' '}
          {selectedNode.role}
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e2c08a]">
              <FileSearch className="h-3.5 w-3.5" />
              <span>{tc.folioChecksTitle}</span>
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-[#bcb6ad] sm:text-[0.82rem]">
              {selectedNode.folioChecks.map((check) => (
                <li key={check} className="flex gap-2">
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#d57a2a]" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.025] p-3.5">
            <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#e2c08a]">
              <Activity className="h-3.5 w-3.5" />
              <span>
                {showAcCode ? tc.stepsTitleAc : tc.stepsTitleSkill}
              </span>
            </div>
            <ul className="space-y-1.5 text-xs leading-relaxed text-[#bcb6ad] sm:text-[0.82rem]">
              {selectedNode.diagnosticSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
