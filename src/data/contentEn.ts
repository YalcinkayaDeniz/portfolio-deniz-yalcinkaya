import type {
  AcFiche,
  But3CompetenceBlock,
  CompetenceBlock,
  ProfileData,
  Project,
  ProjectImage,
  QuickAccessCard,
  TimelineItem,
  ToolTag,
} from '../types/portfolio';
import { PROFILE_DATA } from './profile';
import { resolveAssetUrl } from '../utils/assetUrl';

export const PROFILE_DATA_EN: ProfileData = {
  ...PROFILE_DATA,
  headline:
    'Electronics & Automation Apprentice Technician · Naval Group Toulon',
  formation:
    'BUT 3 Electrical Engineering & Industrial Computing (GEII)',
  parcours: 'Automation & Industrial Computing Track (AII)',
  school: 'IUT of Toulon (La Garde Campus, 2024–2027)',
  alternance: {
    company: 'Naval Group — Toulon Site (Toulon Naval Base)',
    site: 'Toulon Site · Toulon Naval Base',
    department:
      'Department 2EA (Electrical, Electronics & Automation Production)',
    service:
      'Platform Systems Electronics Service (ISS Surface Ships & Submarines)',
    scope:
      'In-Service Support (Intermediate & Major Overhauls, Unscheduled Faults, Inspections) — Onboard and workshop interventions',
  },
  objective:
    'Design, integrate, troubleshoot and maintain high-criticality electronic, automated and industrial supervision systems (naval defense, energy, embedded systems), with full operational autonomy from prototyping through onboard or workshop commissioning.',
  highlights: [
    'Naval Group Toulon apprenticeship: onboard & workshop interventions on surface ships (FDI, FLF Aconit, CMT Andromède) and submarines (SSN Rubis class)',
    'Dual expertise in embedded electronics / industrial automation & IoT supervision (KiCad, LabView, ESP32, Shelly EM)',
    'Strong testing discipline, electrical safety culture and full traceability from design through maintenance',
  ],
  certifications: [
    'BR Electrical Clearance (General interventions, 2025)',
    'WorldSkills Regional Electronics Competition',
    'GEII Student Union La Garde (Events team)',
  ],
  languages: ['Bilingual Turkish-French', 'Technical English'],
  mobility: 'Driving License (B) & Coastal Boat License',
};

export const TIMELINE_ITEMS_EN: TimelineItem[] = [
  {
    id: 'bac-sti2d',
    period: '2021–2024',
    title: 'High School · STI2D Baccalaureate — Digital Systems (SIN)',
    organization: 'Lycée Paul Langevin',
    location: 'La Seyne-sur-Mer',
    description:
      'Foundations in Information & Digital Systems, electronic prototyping and embedded programming.',
    badge: 'High School',
  },
  {
    id: 'but1-geii',
    period: '2024–2025',
    title: 'BUT 1 GEII — Electronics & Automation Foundations',
    organization: 'IUT of Toulon · La Garde Campus',
    location: 'La Garde',
    description:
      'First complete SAÉ projects (SmartLight PCB in KiCad, PLC home-automation bench, IR obstacle robot & Rauch filter), BR electrical clearance and WorldSkills Electronics.',
    badge: 'BUT 1 validated',
  },
  {
    id: 'but2-alternance',
    period: '2025–2026',
    title: 'BUT 2 GEII (AII) & Naval Group Apprenticeship',
    organization: 'IUT of Toulon & Naval Group · Department 2EA',
    location: 'La Garde & Toulon Naval Base',
    description:
      'ISS on surface ships & submarines (FDI, FLF Aconit, CMT Andromède, SSN Rubis): temperature regulation test bench, 64 kVA GCF trials, preventive/corrective maintenance and Shelly EM / LabView supervision.',
    badge: 'Naval Group Apprenticeship',
  },
  {
    id: 'but3-objectif',
    period: '2026–2027',
    title: 'Present · BUT 3 GEII (AII) & Naval Group Apprenticeship',
    organization: 'IUT of Toulon & Naval Group Toulon',
    location: 'La Garde & Toulon',
    description:
      'Advancing field autonomy (Design & Verify Lvl. 3, Maintain & Integrate Lvl. 2) — Company mentor: M. Christophe MEISSONIER · University tutor: Mme Sylvia LE BEUX.',
    badge: 'Present',
  },
];

export const QUICK_ACCESS_CARDS_EN: QuickAccessCard[] = [
  {
    id: 'qa-sae',
    title: 'Academic · IUT SAÉ',
    subtitle: 'BUT 1, 2 & 3 · KiCad to M340 & AIS',
    description:
      '7 documented university projects: SmartLight, PLC Home Automation, IR Robot & Rauch Filter, Industrial Fan, Shelly EM, AIS OpenCPN Simulator and M340 Cartesian Robot.',
    route: 'projets',
    categoryFilter: 'sae',
    metric: '7 Academic SAÉ',
  },
  {
    id: 'qa-naval',
    title: 'Industry Pro · Naval Group',
    subtitle: 'Apprenticeship · Naval ISS & Benches',
    description:
      'FDI regulation bench, SSN Rubis GCF trials, CMT Andromède / FLF Aconit ISS, X650 PSU troubleshooting and ABB ACS355 drive qualification (SSN Suffren).',
    route: 'projets',
    categoryFilter: 'naval',
    metric: '5 Pro missions',
  },
  {
    id: 'qa-perso',
    title: 'Personal · Solar & ESP32',
    subtitle: 'ESP32 · 3D Printing · 3 kW',
    description:
      '3 kW self-consumption photovoltaic array, IP65 solar protection enclosure, dual-clamp Shelly EM and 3D-printed ESP32 digital display.',
    route: 'projets',
    categoryFilter: 'perso',
    metric: '2 Personal builds',
  },
  {
    id: 'qa-competences',
    title: 'Skills & Pro Tools',
    subtitle: '10 blocks · 22 ACs · 13 engineering tools',
    description:
      'All 10 competency level blocks linked to projects and AC sheets (BUT 1 to BUT 3), paired with the Pro Tools catalog (KiCad, Fusion 360, Bambu Studio, EcoStruxure…).',
    route: 'competences',
    metric: '10 blocks · 13 tools',
  },
];

export const TOOL_TAGS_EN: Record<
  string,
  Pick<ToolTag, 'label' | 'category' | 'description' | 'usageNote'>
> = {
  'kicad-pcb': {
    label: 'KiCad / PCB',
    category: 'Electronic Design',
    description:
      'Schematic capture, multi-layer routing, Gerber manufacturing export, fuse protection design and PCB board repair.',
  },
  'cao-3d': {
    label: 'Fusion 360',
    category: '3D CAD & Mechanical Integration',
    description:
      'Proficient 3D CAD modeling in Fusion 360: mechanical clearance studies and design of mounting brackets for the FDI temperature regulation bench (Naval Group) as well as the ESP32 solar display enclosure.',
  },
  'bambu-studio': {
    label: 'Bambu Studio (Slicer)',
    category: 'Additive Manufacturing & 3D Printing',
    description:
      'CAD slicing and FDM 3D printing preparation (supports, infill, ABS/PLA profiles): additive fabrication of the FDI test bench brackets and ESP32 display enclosure.',
  },
  labview: {
    label: 'LabView',
    category: 'Supervision & Acquisition',
    description:
      'Development of HTTP acquisition VIs, JSON/frame parsing and real-time digital indicators for automation.',
  },
  'esp32-arduino': {
    label: 'ESP32 / Arduino',
    category: 'Embedded Systems',
    description:
      'Wi-Fi/IoT microcontrollers, IR/energy sensor interfacing, embedded I2C displays and real-time control logic.',
  },
  'c-cpp': {
    label: 'C / C++',
    category: 'Embedded Programming',
    description:
      'Structured firmware on microcontrollers, sensor signal processing, HTTP network requests and embedded automation.',
  },
  automates: {
    label: 'PLCs',
    category: 'Industrial Automation',
    description:
      'Digital I/O and analog (PT100) testing, UniLogic/UniStream commissioning, ACS355 drives, Modicon M340 / Lexium 32 and naval automation.',
  },
  'ecostruxure-control-expert': {
    label: 'EcoStruxure Control Expert',
    category: 'Industrial Automation · Schneider Electric',
    description:
      'PLC programming, hardware configuration and commissioning for Schneider Electric Modicon M340 controllers (Ladder, FBD, CANopen Motion blocks for Lexium 32), applied on SAÉ 5.01 (2-Axis Cartesian Robot).',
  },
  'vijeo-designer': {
    label: 'Vijeo Designer · HMI',
    category: 'Local Supervision & Fieldbus',
    description:
      'Harmony operator panel (HMIGTO4310) engineering, Modbus RTU master configuration over RS485 serial link (19,200 baud, even parity) and 32-bit M340 word alignment.',
  },
  'python-ais': {
    label: 'Python · Networks & AIS',
    category: 'Industrial IT & Networking',
    description:
      'Python development of real-time AIS frame decoders, PGN frame encoders, interactive map UI and LAN broadcast streaming into OpenCPN on Linux (R5.AII).',
  },
  'shelly-em': {
    label: 'Shelly EM',
    category: 'Energy Metering & IoT',
    description:
      'Dual current-clamp installation, Wi-Fi LAN configuration and live power data exploitation via HTTP.',
  },
  sysml: {
    label: 'SysML',
    category: 'Systems Engineering',
    description:
      'Functional and structural modeling (Block Definition Diagrams — BDD) during early system design.',
  },
  'lcr-analyseur': {
    label: 'LCR / Power Analyzer',
    category: 'Instrumentation & Testing',
    description:
      'Power capacitor bank measurements (BK880 LCR meter), high-power converter analysis (up to 64 kVA), ACS355 drive trials, X650 PSU diagnostics and frequency characterization.',
  },
};

export const PROJECTS_EN: Record<
  string,
  Pick<
    Project,
    | 'title'
    | 'subtitle'
    | 'tag'
    | 'summary'
    | 'context'
    | 'realization'
    | 'proofsHighlights'
    | 'metrics'
    | 'tools'
  > & { galleryCaptions: { alt: string; caption: string }[] }
> = {
  'sae-smartlight': {
    title: 'SmartLight — Smart Lighting System',
    subtitle: 'SAÉ 1.01 · BUT 1 GEII',
    tag: 'SAÉ 1.01 · Design & PCB',
    summary:
      'End-to-end design of an Arduino-controlled smart lighting PCB, from SysML modeling through KiCad routing, soldering/assembly and Gerber manufacturing file export.',
    context:
      'Foundational BUT 1 GEII project (90 h) focused on designing, prototyping and documenting a microcontroller-driven lighting board following a full electronics engineering workflow.',
    realization: [
      'Functional analysis and structural modeling in SysML (BDD diagram) mapping all board inputs and outputs.',
      'Schematic capture and PCB layout in KiCad, followed by component soldering and assembly.',
      'Embedded Arduino firmware (C/C++) and full manufacturing package export (Gerber, drill files, 3D views).',
    ],
    proofsHighlights: [
      'SysML Block Definition Diagram (inputs/outputs and hardware architecture)',
      '3D render of the routed and assembled PCB in KiCad',
      'Complete Gerber manufacturing file set ready for PCB production',
    ],
    metrics: [
      { label: 'Workload', value: '90 h' },
      { label: 'ECAD / SE', value: 'KiCad + SysML' },
      { label: 'Skill', value: 'Design · Lvl. 1' },
    ],
    tools: ['KiCad / PCB', 'SysML', 'ESP32 / Arduino', 'C / C++'],
    galleryCaptions: [
      {
        alt: '3D view of the SmartLight PCB designed in KiCad',
        caption: '3D render of the SmartLight PCB in KiCad (Design · Lvl. 1)',
      },
      {
        alt: 'SysML BDD diagram of the SmartLight system',
        caption: 'SysML BDD functional & structural analysis (Design · Lvl. 1)',
      },
      {
        alt: 'Gerber manufacturing files for SmartLight',
        caption: 'Manufacturing package & exported Gerber files (Design · Lvl. 1)',
      },
    ],
  },
  'sae-domotique': {
    title: 'Automated Home Control Bench',
    subtitle: 'SAÉ 1.02 · BUT 1 GEII',
    tag: 'SAÉ 1.02 · Automation & Testing',
    summary:
      'Methodical verification and testing of a PLC-controlled home automation bench (UniLogic / UniStream), including PT100 temperature acquisition and digital I/O checks.',
    context:
      'BUT 1 team project (45 h) dedicated to rigorously executing a test procedure on an automated system: analog temperature sensors, digital I/O channels and PLC control logic.',
    realization: [
      'Execution of a structured test procedure on the home automation bench and PLC HMI.',
      'Verification of the PT100 temperature acquisition chain and digital I/O states.',
      'Validation of control scenarios in UniLogic / UniStream.',
    ],
    proofsHighlights: [
      'Instrumented educational bench wired to the industrial PLC',
      'Systematic PT100 temperature and digital I/O test readings',
    ],
    metrics: [
      { label: 'Workload', value: '45 h' },
      { label: 'PLC', value: 'UniLogic / UniStream' },
      { label: 'Key sensor', value: 'PT100 + Digital I/O' },
    ],
    tools: ['PLCs'],
    galleryCaptions: [
      {
        alt: 'Home automation bench wired to industrial PLC during testing',
        caption: 'Automated bench and PLC during test campaign (Verify · Lvl. 1)',
      },
    ],
  },
  'sae-robot-rauch': {
    title: 'Obstacle-Detecting Robot & Rauch Filter',
    subtitle: 'SAÉ 2.01 · BUT 1 GEII',
    tag: 'SAÉ 2.01 · Embedded & Analog',
    summary:
      'Team development of an Arduino obstacle-detecting robot and frequency characterization of an active Rauch band-pass filter (theoretical vs measured deviation analysis).',
    context:
      'Year-1 capstone SAÉ (69 h) combining analog electronics (active filtering) and embedded computing (autonomous robot control and hardware/software debugging).',
    realization: [
      'Embedded Arduino firmware development and identification of a return-signal fault on the IR obstacle sensor.',
      'Design of an active Rauch band-pass filter and comparative Bode plots (theoretical vs measured).',
      'Detailed deviation report covering component tolerances, center-frequency shift and actual attenuation.',
    ],
    proofsHighlights: [
      'Commented Arduino code and IR sensor feedback diagnostics',
      'Frequency response curves (Bode) of the Rauch band-pass filter',
    ],
    metrics: [
      { label: 'Workload', value: '69 h' },
      { label: 'Platform', value: 'Arduino C/C++' },
      { label: 'Analog', value: 'Rauch Filter (Bode)' },
    ],
    tools: ['ESP32 / Arduino', 'C / C++', 'LCR / Power Analyzer'],
    galleryCaptions: [
      {
        alt: 'Arduino code for robot infrared sensor fault diagnosis',
        caption: 'Arduino program & IR sensor return-signal diagnostic (Verify · Lvl. 1)',
      },
      {
        alt: 'Bode plot of the Rauch band-pass filter',
        caption: 'Theoretical vs measured response — Rauch Filter (Verify · Lvl. 1)',
      },
    ],
  },
  'sae-ventilateur': {
    title: 'Industrial Fan Control & De-risking',
    subtitle: 'SAÉ 3.01-02 · BUT 2 GEII',
    tag: 'SAÉ 3.01-02 · Power Electronics',
    summary:
      'Electrical de-risking and protection of an industrial fan power board by sizing and integrating an input protection fuse.',
    context:
      'BUT 2 project focused on reliability and technical risk mitigation on a power electronics board driving an industrial actuator.',
    realization: [
      'Risk analysis covering overcurrents and short circuits on the power stage.',
      'KiCad schematic modification adding an input protection fuse on the power rail.',
      'Selectivity analysis between fast-acting and time-delay fuses for motor inrush current.',
    ],
    proofsHighlights: [
      'Updated electronic schematic integrating input fuse protection',
    ],
    metrics: [
      { label: 'Objective', value: 'De-risking 90%' },
      { label: 'Added device', value: 'Power input fuse' },
      { label: 'Skill', value: 'Design · Lvl. 2' },
    ],
    tools: ['KiCad / PCB'],
    galleryCaptions: [
      {
        alt: 'Electronic schematic showing input protection fuse on power board',
        caption:
          'Input fuse integration on power board schematic (Design · Lvl. 2)',
      },
    ],
  },
  'sae-shelly-em': {
    title: 'Shelly EM & LabView Energy Supervision',
    subtitle: 'SAÉ 4.01 · BUT 2 GEII',
    tag: 'SAÉ 4.01 · Automation & Supervision',
    summary:
      'Commissioning of a Shelly EM connected energy meter (2 current clamps) to monitor active power on any two electrical devices (Power 1 & Power 2), with dual visualization via the Shelly EM HTTP web UI and NI LabView for automation.',
    context:
      'BUT 2 GEII academic project: simultaneously measure active power on any two electrical devices using the 2 current clamps of the Shelly EM, display them on its built-in HTTP server, and acquire them in a LabView VI for industrial automation.',
    realization: [
      'Safe wiring of the two current clamps on two separate loads and local Wi-Fi setup of the Shelly EM (http://192.168.7.225).',
      'Validation of Power 1 (12.17 W, PF 0.63), Power 2 (12.11 W, PF 0.62) and voltage (242.82 V) directly on the Shelly EM HTTP web interface.',
      'Root-cause analysis (Maintain · Lvl. 1) on the LabView HTTP/JSON VI ("power", "reactive", "voltage", "is_valid") to restore real-time numeric supervision for automation.',
    ],
    proofsHighlights: [
      'Live readout on Shelly EM HTTP web interface (Power 1 & Power 2, PF, voltage)',
      'LabView VI diagram parsing HTTP/JSON frames for automation use',
      'Root-cause isolation and resolution of the numeric indicator freeze',
    ],
    metrics: [
      { label: 'Measurement', value: 'Power 1 & 2 (2 clamps)' },
      { label: 'Protocol', value: 'HTTP / JSON (242.82 V)' },
      { label: 'Display', value: 'LabView + HTTP Web' },
    ],
    tools: ['LabView', 'Shelly EM'],
    galleryCaptions: [
      {
        alt: 'Shelly EM HTTP web UI showing Power 1 and Power 2',
        caption:
          'Shelly EM HTTP site: real-time Power 1 (12.17 W), Power 2 (12.11 W) and voltage (Integrate · Lvl. 1)',
      },
      {
        alt: 'LabView block diagram VI for HTTP acquisition from Shelly EM',
        caption:
          'LabView automation VI (HTTP request & "Puissance Emetteur 1" gauge) — Maintain · Lvl. 1',
      },
    ],
  },
  'naval-fdi-regulation': {
    title: 'Temperature Regulation Bench — FDI Frigates',
    subtitle: 'Naval Group · Toulon Site · BUT 2',
    tag: 'Naval Group · FDI Prototyping & Testing',
    summary:
      '3D mechanical design (ABS brackets), full electrical integration and thermal-cycle validation of a temperature regulation test bench prototype for shaft-line bonding operations on Defense and Intervention Frigates (FDI).',
    context:
      'During FDI surface ship outfitting (shaft-line seal bonding), the team needed a portable, safe and repeatable test bench controlling a heating cartridge regulated via a PT temperature probe.',
    realization: [
      'Mechanical clearance study of the machined enclosure, material selection and 3D printing of internal mounting brackets in ABS plastic.',
      'Full mechanical mounting and electrical wiring of control, safety, heating cartridge and PT probe interfaces on the front panel and test connectors.',
      'Definition and execution of full heating-cycle qualification trials validating closed-loop thermal control at 100%.',
    ],
    proofsHighlights: [
      'CAD-modeled and 3D-printed ABS brackets integrated in the industrial enclosure',
      'Machined enclosure with wired front panel, test connectors, PT probe & heating cartridge',
      'Full thermal regulation loop validation across heating cycles',
    ],
    metrics: [
      { label: 'Vessel class', value: 'FDI Frigates' },
      { label: 'Integration', value: 'Enclosure + 3D ABS' },
      { label: 'Trial validation', value: '100% (Verify · Lvl. 2)' },
    ],
    tools: ['Fusion 360', 'Bambu Studio (Slicer)'],
    galleryCaptions: [
      {
        alt: 'Defense and Intervention Frigate (FDI)',
        caption: 'FDI surface vessel — program context',
      },
      {
        alt: 'Wired front panel of the FDI temperature regulation enclosure',
        caption:
          'Wired front panel: control, display & safety devices (Integrate · Lvl. 1)',
      },
      {
        alt: '3D-printed ABS internal mounting bracket',
        caption:
          'Fusion 360 CAD & 3D-printed internal ABS brackets (Design · Lvl. 2)',
      },
      {
        alt: 'Machined metal enclosure of the FDI test bench',
        caption: 'Machined enclosure ready for component mounting',
      },
      {
        alt: 'PT temperature probe used on the FDI bench',
        caption: 'PT temperature sensor of the closed-loop controller',
      },
      {
        alt: 'Heating cartridge actuator of the FDI test bench',
        caption: 'Thermal actuator: heating cartridge driven by the bench',
      },
      {
        alt: 'Test interface connectors and heating cycle trials on FDI bench',
        caption:
          'Interface connectors and heating-cycle qualification campaign (Verify · Lvl. 2)',
      },
    ],
  },
  'naval-sna-rubis': {
    title: 'Force Converter Group Trials — SSN Rubis Class',
    subtitle: 'Naval Group · Améthyste (SSN Rubis) · BUT 2',
    tag: 'Naval Group · Submarines & Power',
    summary:
      'Test protocol definition and power-analyzer measurement campaign on a reversible 450 V AC ↔ 150 V DC Force Converter Group (64 kVA limit) onboard the nuclear attack submarine Améthyste.',
    context:
      'Field mission alongside technicians from the Platform Systems Electronics service during a technical overhaul on a Rubis-class nuclear attack submarine (SSN Améthyste).',
    realization: [
      'Setup and execution of the test protocol on the reversible 450 V AC ↔ 150 V DC Force Converter Group.',
      'Planning and acquisition of power-analyzer measurements at no-load and under load up to 64 kVA to validate regulation.',
      'Analysis of improvement axes for motor frequency-variation tracking precision.',
    ],
    proofsHighlights: [
      'Onboard intervention on reversible 450 V AC / 150 V DC Force Converter Group',
      'Power-analyzer measurement campaign at no-load and under load (64 kVA)',
    ],
    metrics: [
      { label: 'Conversion', value: '450V AC ↔ 150V DC' },
      { label: 'Tested power', value: '64 kVA max' },
      { label: 'Unit', value: 'SSN Améthyste' },
    ],
    tools: ['LCR / Power Analyzer'],
    galleryCaptions: [
      {
        alt: 'Rubis-class Nuclear Attack Submarine',
        caption: 'Rubis-class SSN — intervention carried out on Améthyste',
      },
      {
        alt: 'Reversible 450V AC / 150V DC Force Converter Group',
        caption:
          'Force Converter Group tested with power analyzer up to 64 kVA (Verify · Lvl. 2)',
      },
    ],
  },
  'naval-cmt-andromede': {
    title: 'Electronics ISS & Stabilization — CMT Andromède & FLF Aconit',
    subtitle: 'Naval Group · Toulon Naval Base · BUT 2',
    tag: 'Naval Group · Onboard & Workshop ISS',
    summary:
      'Preventive, corrective maintenance and fault-finding operations onboard and in the workshop: capacitor-bank checks with a BK880 LCR meter, motor-notch board repair, stabilization fault diagnosis on CMT Andromède and hydraulic bench support for FLF Aconit.',
    context:
      'Recurring In-Service Support (overhauls, inspections and unscheduled faults) within Department 2EA on surface ships: Tripartite Minehunter (CMT) Andromède and La Fayette-class Frigate (FLF) Aconit.',
    realization: [
      'Preventive maintenance (Maintain · Lvl. 1): capacitance inspection of electric propulsion power capacitor banks on CMT Andromède using a BK880 LCR meter.',
      'Corrective maintenance (Maintain · Lvl. 1): terminal block refurbishment on an electronic board of the main-engine notch measurement chain.',
      'Fault diagnosis (Maintain · Lvl. 1): step-by-step schematic analysis of a visual-alarm lockout across Gyrometer → PLC → Visual Alarm → Relay → Stabilization, alongside hydraulic pump test-bench support for FLF (Aconit) stabilizers.',
    ],
    proofsHighlights: [
      'Capacitance measurements using BK880 LCR meter on power capacitor banks',
      'Refurbished electronic board for engine-notch measurement',
      'Functional fault-diagnosis chain and FLF Aconit hydraulic test bench',
    ],
    metrics: [
      { label: 'Vessels', value: 'CMT Andromède & FLF Aconit' },
      { label: 'Instrumentation', value: 'BK880 LCR meter' },
      { label: 'Skill', value: 'Maintain · Lvl. 1' },
    ],
    tools: ['LCR / Power Analyzer', 'KiCad / PCB', 'PLCs'],
    galleryCaptions: [
      {
        alt: 'Tripartite Minehunter CMT Andromède',
        caption: 'CMT Andromède — onboard/workshop maintenance',
      },
      {
        alt: 'Electric propulsion power capacitor bank',
        caption:
          'Electric propulsion power capacitors — CMT Andromède (Maintain · Lvl. 1)',
      },
      {
        alt: 'BK880 LCR meter used for capacitor checks',
        caption: 'Capacitance check with BK880 LCR meter (Maintain · Lvl. 1)',
      },
      {
        alt: 'Engine-notch measurement electronic board',
        caption:
          'Terminal block repair on engine-notch measurement PCB (Maintain · Lvl. 1)',
      },
      {
        alt: 'Hydraulic pump test bench for FLF stabilizers (view 1)',
        caption: 'Hydraulic stabilization pump test bench assembly (view 1)',
      },
      {
        alt: 'Hydraulic pump test bench for FLF stabilizers (view 2)',
        caption: 'Hydraulic stabilization pump test bench assembly (view 2)',
      },
    ],
  },
  'perso-afficheur-esp32': {
    title: 'Smart Solar Digital Display (ESP32)',
    subtitle: 'Personal Project · ESP32, IoT & 3D Printing',
    tag: 'Personal · ESP32 & 3D Enclosure',
    summary:
      'Design and build of a 3D-printed ESP32 solar monitor plugged into mains power in the living room, connecting via home Wi-Fi to fetch HTTP readings from the Shelly EM (2 clamps) and display live metrics on an I2C screen with 3 status LEDs.',
    context:
      'Personal home project built to visualize live solar production and household power draw from the living room without a PC, over the local Wi-Fi network.',
    realization: [
      'The Shelly EM collects readings from the 2 current clamps (Clamp 1 on the solar protection enclosure incoming phase, Clamp 2 on the main breaker incoming phase) and serves them via HTTP on the home LAN.',
      'The ESP32 display enclosure is plugged into mains power in the living room and connects over home Wi-Fi to poll the Shelly EM via HTTP requests.',
      'Real-time readout on I2C display of instant power (GRID and SOLAR in W) and daily energy (CONSO J in kWh) alongside 3 front-panel LEDs inside a custom 3D-printed enclosure.',
    ],
    proofsHighlights: [
      '3D-printed enclosure plugged into living-room mains (I2C GRID / SOLAR / CONSO J + 3 LEDs)',
      'Wi-Fi HTTP polling of live telemetry served by the Shelly EM',
      'Dual-clamp monitoring (solar protection enclosure & main breaker)',
    ],
    metrics: [
      { label: 'MCU & Network', value: 'ESP32 · Local Wi-Fi HTTP' },
      { label: 'Display', value: 'I2C Screen + 3 LEDs' },
      { label: 'Enclosure', value: '3D Printed · Mains' },
    ],
    tools: [
      'ESP32 / Arduino',
      'C / C++',
      'Shelly EM',
      'Fusion 360',
      'Bambu Studio (Slicer)',
    ],
    galleryCaptions: [
      {
        alt: '3D-printed ESP32 solar display operating in the living room',
        caption:
          '3D-printed unit plugged in the living room: I2C screen (GRID, SOLAR, CONSO J) + 3 status LEDs',
      },
      {
        alt: 'Shelly EM module and clamp on main breaker incoming phase',
        caption:
          'Shelly EM module (local LAN HTTP) with Clamp 2 on main breaker incoming phase',
      },
    ],
  },
  'perso-photovoltaique-3kw': {
    title: '3 kW Self-Consumption Photovoltaic Array',
    subtitle: 'Personal Project · Electrical Power & Energy',
    tag: 'Personal · 3 kW Solar Energy',
    summary:
      'Autonomous installation and commissioning of a 3 kW self-consumption solar array: 6 ground-mounted PV panels wired in DC to a 6-channel micro-inverter, AC output into an IP65 solar protection enclosure (RCD, C20 breaker, surge arrester), monitored via Shelly EM (2 clamps) over local HTTP to the ESP32 display.',
    context:
      'Personal electrical engineering build to install, protect and commission a 3 kW solar self-consumption plant with real-time home energy telemetry.',
    realization: [
      'Ground mounting of 6 photovoltaic panels and DC wiring to a 6-channel micro-inverter whose AC output feeds the solar protection enclosure.',
      'Integration of the IP65 solar protection enclosure (RCD, C20 circuit breaker and surge arrester) and safe connection to the main distribution panel.',
      'Installation of 2 current clamps (Clamp 1 on solar protection incoming phase, Clamp 2 on main breaker incoming phase): Shelly EM reads both clamps and serves HTTP data on the home LAN to the living-room ESP32 over Wi-Fi.',
    ],
    proofsHighlights: [
      '6 panels (3 kW) → 6-channel micro-inverter (DC input, AC output to protection box)',
      'IP65 solar protection enclosure (RCD, C20, surge arrester) with Clamp 1 on incoming phase',
      'Shelly EM (2 clamps) serving local HTTP telemetry to the Wi-Fi ESP32 in the living room',
    ],
    metrics: [
      { label: 'Power', value: '3 kW (6 panels · 6-ch micro-inv.)' },
      { label: 'Protection', value: 'IP65 Box · C20 + Surge' },
      { label: 'Telemetry', value: 'Shelly EM (HTTP LAN) → ESP32' },
    ],
    tools: ['Shelly EM'],
    galleryCaptions: [
      {
        alt: '3 kW personal photovoltaic installation (6 ground-mounted panels)',
        caption:
          'Personal 3 kW self-consumption solar array (6 ground-mounted panels)',
      },
      {
        alt: 'IP65 solar protection enclosure with current clamp on incoming phase',
        caption:
          'IP65 solar protection box (RCD, C20, surge arrester) and current clamp on incoming phase',
      },
      {
        alt: 'Shelly EM module and current clamp on main breaker incoming phase',
        caption:
          'Shelly EM wiring with current clamp clipped on main breaker incoming phase',
      },
    ],
  },
  'sae-ais-opencpn': {
    title: 'R5.AII · Advanced Networks & Supervision — AIS Track Simulator',
    subtitle: 'IUT of Toulon · R5.AII · BUT 3',
    tag: 'SAÉ BUT 3 · Networking & Python',
    summary:
      'Python software decoding live AIS frames from an antenna-connected receiver, encoding synthetic PGN frames via an interactive map UI and broadcasting simulated vessel tracks to OpenCPN on the local lab LAN.',
    context:
      'Completed within the BUT 3 GEII R5.AII module (Advanced Networks & Supervision) to inject simulated maritime tracks onto OpenCPN charts while strictly complying with RF regulations (LAN broadcast only, no RF transmission).',
    realization: [
      'Developed a Python decoder parsing real AIS frames captured from an antenna-fed AIS receiver to master every maritime message field.',
      'Built a dedicated PGN frame encoder breaking down each field (MMSI, coordinates, heading, speed, vessel name) driven by an interactive UI.',
      'Created an interactive map & visualization interface to place synthetic ships and broadcast them over the classroom LAN into OpenCPN, documented with a full design dossier and Linux installation guide.',
    ],
    proofsHighlights: [
      'Python AIS decoder & field-by-field PGN frame generator connected to OpenCPN',
      'Interactive coordinate-placement map and safe classroom LAN broadcast',
      'Complete system design dossier and Linux installation guide (AC31.03)',
    ],
    metrics: [
      { label: 'Language / Chart', value: 'Python + OpenCPN' },
      { label: 'Protocol', value: 'AIS / PGN Frames' },
      { label: 'Skill', value: 'Design · Lvl. 3' },
    ],
    tools: ['Python · Networks & AIS'],
    galleryCaptions: [],
  },
  'naval-x650-psu': {
    title: 'X650 PSU Power/Switch Module Fault Diagnosis & Repair (SSN Suffren)',
    subtitle: 'Naval Group · Electronics Workshop · BUT 3',
    tag: 'Naval Group · Maintenance & Diagnostics',
    summary:
      'Workshop investigation of a backplane-mounted X650 PSU power/switch module for Suffren-class SSNs exhibiting a Solid Red fault LED (FAN_FAULT): root-cause identification via electrical measurements and full restoration.',
    context:
      'Sent to the workshop for inspection with a solid red fault indicator, this hot-swappable backplane PSU module powers onboard naval equipment in electrical cabinets aboard Suffren-class nuclear attack submarines.',
    realization: [
      'Initial symptom correlation: Solid Red indicator (mapped to FAN_FAULT / OTP in the manufacturer manual) paired with abnormal acoustic noise from both cooling fans.',
      'Module disassembly and live electrical checks: fan supply rail voltage verified nominal, while ammeter testing revealed abnormally high current draw across both fans.',
      'Mechanical inspection off-power confirmed fouled, seized fan bearings; replaced both cooling fans and verified normal Solid Green LED status upon power-up.',
    ],
    proofsHighlights: [
      'Live rail voltage + ammeter measurements pinpointing seized cooling fans (AC32.01)',
      'Replacement of both fans restoring nominal Solid Green operation (AC32.02)',
      'Manufacturer LED status table used for fault-tree verification',
    ],
    metrics: [
      { label: 'Program', value: 'Suffren-class SSN' },
      { label: 'Fault cleared', value: 'FAN_FAULT → Solid Green' },
      { label: 'Skills', value: 'Verify · Lvl. 3' },
    ],
    tools: ['LCR / Power Analyzer'],
    galleryCaptions: [
      {
        alt: 'X650 PSU backplane power/switch module',
        caption: 'Hot-swappable backplane X650 PSU power/switch module',
      },
      {
        alt: 'X650 PSU LED status condition table',
        caption: 'Manufacturer LED condition matrix: Solid Red (FAN_FAULT) → Solid Green',
      },
    ],
  },
  'naval-acs355-variateur': {
    title: 'ABB ACS355 Frequency Drive Commissioning & Trials (SSN Suffren)',
    subtitle: 'Naval Group · Drive Test Bench · BUT 3',
    tag: 'Naval Group · Testing & Compliance',
    summary:
      'Workshop bench wiring, motor nameplate parameterization and full qualification testing of a new ABB ACS355 AC drive prior to onboard installation on a Suffren-class submarine.',
    context:
      'Before installing a new variable frequency drive aboard a Suffren-class SSN to drive an auxiliary electric motor, a full workshop commissioning and acceptance procedure is executed per manufacturer documentation.',
    realization: [
      'Bench wiring per manual: three-phase motor connected in delta configuration, switches wired on digital inputs (DI) and a potentiometer on analog input AI1 (0–10 V) for speed reference.',
      'Powered up the drive and programmed motor nameplate parameters through the integrated micro-panel.',
      'Validated motor start with the primary switch, direction reversal and acceleration/deceleration ramps before unwiring and certifying onboard compliance.',
    ],
    proofsHighlights: [
      'Delta-wired 3-phase motor bench + DI switches and 0–10 V analog speed pot',
      'Motor nameplate configuration, direction reversal and ramp profile trials',
      'Workshop compliance certification prior to onboard installation (AC32.03)',
    ],
    metrics: [
      { label: 'Drive', value: 'ABB ACS355 (3-Phase)' },
      { label: 'Program', value: 'Suffren-class SSN' },
      { label: 'Skill', value: 'Verify · Lvl. 3' },
    ],
    tools: ['PLCs', 'LCR / Power Analyzer'],
    galleryCaptions: [
      {
        alt: '3D power and control wiring diagram of ABB ACS355 drive',
        caption: 'Power wiring, EMC shield clamp and control terminals of ABB ACS355',
      },
      {
        alt: 'Official ABB ACS355 terminal block & power wiring schematic',
        caption: 'Official wiring diagram: digital inputs (DI1–DI5), analog AI1 and 3-phase motor output',
      },
    ],
  },
  'sae-robot-cartesien': {
    title: 'SAÉ 5.01 · 2-Axis Cartesian Robot (M340, CANopen & Modbus HMI)',
    subtitle: 'IUT of Toulon · SAÉ 5.01 · BUT 3',
    tag: 'SAÉ BUT 3 · Automation & Motion',
    summary:
      'Full design, EcoStruxure Control Expert programming and commissioning of a 2-axis belt-driven Cartesian robot (Schneider Modicon M340, Lexium 32 servo drives over CANopen and Harmony HMIGTO4310 HMI over Modbus RTU RS485).',
    context:
      'BUT 3 GEII systems integration project (SAÉ 5.01) aimed at delivering a safe, fully operational 2-axis robotic cell in Manual and Automatic modes alongside a reproducible installation and acceptance procedure.',
    realization: [
      'Hardware & fieldbus deployment (AC34.01): safety/power wiring inspection (E-Stop, inductive limits, isolated output groups), Modicon M340 rack setup (BMXP3420102, BMXDDI1602, BMXDRA1605, BMXNOC0401.2), Lexium 32 CANopen node addressing and RS485 link (HMI COM2 ↔ CPU Modbus port).',
      'Data exchange mapping: M340 exchange table allocation (%M50–%M60 EBOOL modes/status; %MW200–%MW208 32-bit DINT/UDINT position setpoints and feedback) paired with Vijeo Designer Modbus master configuration.',
      'Functional validation & acceptance (AC34.02): safety interlock tests, software stroke limits (X ∈ [0 ; 520,000], Y ∈ [0 ; 325,000]), HOMING calibration, belt repeatability verification (± 0.05 to 0.1 mm) and zero-fault RS485 HMI acceptance.',
    ],
    proofsHighlights: [
      'Modicon M340 PLC (EcoStruxure Control Expert) + Lexium 32 CANopen motion blocks (MC_Power, MC_Home, MC_MoveAbsolute)',
      'Harmony HMIGTO4310 HMI (Vijeo Designer) over Modbus RTU RS485 (19,200 baud, even parity)',
      'Verified ± 0.05–0.1 mm mechanical repeatability and full reproducible commissioning procedure',
    ],
    metrics: [
      { label: 'PLC / Motion', value: 'M340 + Lexium 32' },
      { label: 'Fieldbuses', value: 'CANopen + RS485' },
      { label: 'Repeatability', value: '± 0.05 to 0.1 mm' },
    ],
    tools: ['EcoStruxure Control Expert', 'PLCs', 'Vijeo Designer · HMI'],
    galleryCaptions: [],
  },
};

export const COMPETENCE_BLOCKS_EN: Record<
  string,
  Pick<CompetenceBlock, 'title' | 'subtitle'>
> = {
  'concevoir-1': {
    title: 'Design · Level 1',
    subtitle:
      'Carry out partial engineering design using project methodology through to manufacturing documentation',
  },
  'verifier-1': {
    title: 'Verify · Level 1',
    subtitle:
      'Perform basic measurements and tests to verify system performance',
  },
  'concevoir-2': {
    title: 'Design · Level 2',
    subtitle:
      'Design the GEII subsystem of a complex product while managing technical risks',
  },
  'verifier-2': {
    title: 'Verify · Level 2',
    subtitle:
      'Implement a structured test and measurement protocol to validate an industrial system',
  },
  'maintenir-1': {
    title: 'Maintain · Level 1',
    subtitle:
      'Execute preventive/corrective maintenance and step-by-step fault diagnosis',
  },
  'integrer-1': {
    title: 'Integrate · Level 1',
    subtitle:
      'Install, wire and commission a system in accordance with standard procedures',
  },
};

export const BUT3_BLOCKS_EN: Record<
  string,
  Pick<But3CompetenceBlock, 'title' | 'subtitle' | 'acTargets'>
> = {
  'but3-concevoir-3': {
    title: 'Design · Level 3',
    subtitle:
      'Design a system by adopting a selective approach in technology choices',
    acTargets: [
      {
        code: 'AC31.01',
        title: 'Contribute to drafting technical specifications',
      },
      {
        code: 'AC31.02',
        title: 'Justify the relevance of technological choices',
      },
      {
        code: 'AC31.03',
        title: 'Write a complete design engineering dossier',
      },
    ],
  },
  'but3-verifier-3': {
    title: 'Verify · Level 3',
    subtitle:
      'Develop a quality-driven procedure to validate system operation',
    acTargets: [
      {
        code: 'AC32.01',
        title: 'Evaluate the root cause of a malfunction',
      },
      {
        code: 'AC32.02',
        title: 'Propose a corrective solution to a malfunction',
      },
      {
        code: 'AC32.03',
        title: 'Produce a test procedure to validate system compliance',
      },
    ],
  },
  'but3-maintenir-2': {
    title: 'Maintain · Level 2',
    subtitle:
      'Implement a maintenance strategy to guarantee optimal system operation',
    acTargets: [
      {
        code: 'AC33.01',
        title: 'Propose a maintenance solution',
      },
      {
        code: 'AC33.02',
        title: 'Assess system downtime and maintenance costs',
      },
      {
        code: 'AC33.03',
        title: 'Produce a maintenance procedure',
      },
      {
        code: 'AC33.04',
        title:
          'Provide technical support to stakeholders nationally and internationally',
      },
    ],
  },
  'but3-integrer-2': {
    title: 'Integrate · Level 2',
    subtitle:
      'Interact with stakeholders from protocol design through installation in a quality framework',
    acTargets: [
      {
        code: 'AC34.01',
        title: 'Plan installation and commissioning of new equipment',
      },
      {
        code: 'AC34.02',
        title: 'Produce a system installation and commissioning procedure',
      },
      {
        code: 'AC34.03',
        title: 'Deliver system compliance dossier with version control',
      },
    ],
  },
};

const RAW_AC_FICHES_EN: Record<
  string,
  Pick<
    AcFiche,
    'title' | 'levelLabel' | 'justification' | 'improvementAxes' | 'traces'
  >
> = {
  'AC11.01': {
    title: 'Produce a functional analysis of a simple system',
    levelLabel: 'Design · Level 1',
    justification:
      'Mapped inputs/outputs and modeled functions of the SmartLight board via a SysML BDD diagram at the start of SAÉ 1.01.',
    improvementAxes: [
      'Incorporate tighter real-world industrial constraints right from the initial requirements.',
    ],
    traces: [
      {
        id: 'trace-ac1101-1',
        label: 'SAÉ 1.01 — SmartLight (SysML BDD)',
        context: 'SAÉ 1.01 SmartLight · IUT of Toulon',
        score: 60,
        description:
          'I/O identification and functional design of the smart lighting board using a SysML Block Definition Diagram.',
        improvementAxis:
          'Incorporate more complex industrial constraints early on.',
        images: [
          {
            src: './images/preuves/smartlight-sysml-bdd.png',
            alt: 'SysML BDD diagram of the SmartLight project',
            caption: 'SysML Block Definition Diagram — SmartLight',
          },
        ],
      },
    ],
  },
  'AC11.02': {
    title:
      'Build a prototype for hardware and/or software technical solutions',
    levelLabel: 'Design · Level 1',
    justification:
      'Full PCB layout of the SmartLight board in KiCad, component soldering and embedded Arduino firmware.',
    improvementAxes: [
      'Improve solder-joint cleanliness during SMD reflow oven soldering.',
    ],
    traces: [
      {
        id: 'trace-ac1102-1',
        label: 'SAÉ 1.01 — KiCad PCB Layout & Assembly',
        context: 'SAÉ 1.01 SmartLight · IUT of Toulon',
        score: 80,
        description:
          'PCB layout of the SmartLight board in KiCad, soldering of board components and software validation.',
        improvementAxis: 'Improve reflow oven soldering cleanliness.',
        images: [
          {
            src: './images/preuves/smartlight-pcb-kicad-3d.png',
            alt: '3D view of the SmartLight PCB in KiCad',
            caption: '3D render of the SmartLight PCB prototype in KiCad',
          },
        ],
      },
    ],
  },
  'AC11.03': {
    title: 'Draft a manufacturing file from a design file',
    levelLabel: 'Design · Level 1',
    justification:
      'Generated complete manufacturing outputs (copper layers, solder mask, silkscreen, Gerber drill files) from KiCad.',
    improvementAxes: [
      'Enforce strict file naming conventions paired with a standardized Bill of Materials (BOM).',
    ],
    traces: [
      {
        id: 'trace-ac1103-1',
        label: 'SAÉ 1.01 — Gerber File Export',
        context: 'SAÉ 1.01 SmartLight · IUT of Toulon',
        score: 50,
        description:
          'Generation of all fabrication files required to manufacture the SmartLight electronic board.',
        improvementAxis: 'Standardize file naming to attach a structured BOM.',
        images: [
          {
            src: './images/preuves/smartlight-gerber-files.png',
            alt: 'Generated Gerber files for the SmartLight PCB',
            caption: 'Gerber file package ready for PCB manufacturing',
          },
        ],
      },
    ],
  },
  'AC12.01': {
    title: 'Apply a test procedure',
    levelLabel: 'Verify · Level 1',
    justification:
      'Executed methodical tests on a PLC-controlled home automation bench (PT100 & digital I/O) as well as functional validation of the SmartLight PCB prototype after soldering.',
    improvementAxes: [
      'Increase rigor in logging and traceability of measurements taken across benches and prototypes.',
    ],
    traces: [
      {
        id: 'trace-ac1201-1',
        label: 'SAÉ 1.02 — PT100 & Digital I/O Tests',
        context: 'SAÉ 1.02 Home Automation Bench · IUT of Toulon',
        score: 50,
        description:
          'Methodical test execution (PT100 temperature measurement, digital I/O checks) driven by UniLogic / UniStream PLC.',
        improvementAxis:
          'Ensure stricter documentation of test measurements.',
        images: [
          {
            src: './images/preuves/maquette-domotique-automate.png',
            alt: 'Home automation bench and PLC during tests',
            caption: 'Home automation test bench and PLC',
          },
        ],
      },
      {
        id: 'trace-ac1201-smartlight',
        label: 'SAÉ 1.01 — SmartLight Functional Bench Tests',
        context: 'SAÉ 1.01 SmartLight · IUT of Toulon',
        score: 70,
        description:
          'Applied electrical and software test procedures to the SmartLight prototype (I/O checks, supply rails and LED control verification post-soldering).',
        improvementAxis:
          'Standardize pre-power-on inspection checklists.',
        images: [
          {
            src: './images/preuves/smartlight-pcb-kicad-3d.png',
            alt: 'Lab-tested SmartLight PCB prototype',
            caption: 'SmartLight PCB verified under hardware/software test procedure',
          },
        ],
      },
    ],
  },
  'AC12.02': {
    title: 'Identify a malfunction',
    levelLabel: 'Verify · Level 1',
    justification:
      'Detected an anomaly on the infrared sensor return signal during embedded tests of the Arduino obstacle-avoidance robot.',
    improvementAxes: [
      'Systematically pair bench checks with oscilloscope waveform verification.',
    ],
    traces: [
      {
        id: 'trace-ac1202-1',
        label: 'SAÉ 2.01 — IR Sensor Return Diagnostics (Robot)',
        context: 'SAÉ 2.01 Obstacle-Detecting Robot · IUT of Toulon',
        score: 40,
        description:
          'Identified a return-signal error from the infrared sensor inside the Arduino control loop.',
        improvementAxis:
          'Apply stricter measurement discipline on the prototype.',
        images: [
          {
            src: './images/preuves/robot-ir-code-arduino.png',
            alt: 'Arduino code and IR sensor test',
            caption: 'Arduino code and IR sensor fault isolation',
          },
        ],
      },
    ],
  },
  'AC12.03': {
    title: 'Describe a malfunction',
    levelLabel: 'Verify · Level 1',
    justification:
      'Interpreted and documented gain and frequency deviations between theoretical model and lab measurements on an active Rauch band-pass filter.',
    improvementAxes: [
      'Improve visual clarity of comparative plots (theoretical vs measured) in engineering reports.',
    ],
    traces: [
      {
        id: 'trace-ac1203-1',
        label: 'SAÉ 2.01 — Theoretical vs Measured Deviations (Rauch Filter)',
        context: 'SAÉ 2.01 Rauch Band-Pass Filter · IUT of Toulon',
        score: 30,
        description:
          'Interpretation and write-up of deviations between calculated values and practical measurements on the band-pass filter.',
        improvementAxis:
          'Make comparative Bode charts clearer in technical reports.',
        images: [
          {
            src: './images/preuves/filtre-rauch-bode.png',
            alt: 'Comparative Bode diagram of the Rauch band-pass filter',
            caption: 'Comparative frequency response of the Rauch filter',
          },
        ],
      },
    ],
  },
  'AC21.01': {
    title: 'Propose technical solutions aligned with functional analysis',
    levelLabel: 'Design · Level 2',
    justification:
      'Mechanical clearance study, ABS material selection, Fusion 360 CAD modeling and 3D printing of internal mounting brackets for the FDI temperature bench, plus a 3D-printed enclosure for the ESP32 solar display.',
    improvementAxes: [
      'Improve surface finish of 3D-printed mechanical parts and tighten assembly tolerances.',
    ],
    traces: [
      {
        id: 'trace-ac2101-1',
        label: 'Naval Group — 3D ABS Brackets (FDI Bench)',
        context: 'Naval Group · FDI Temperature Regulation Bench',
        score: 70,
        description:
          'Clearance study, material choice, CAD modeling and 3D printing of internal mounting brackets in ABS plastic.',
        improvementAxis: 'Improve surface finish of 3D-printed parts.',
        images: [
          {
            src: './images/preuves/fdi-banc-equerre-3d-abs.png',
            alt: '3D-printed ABS bracket for the FDI bench',
            caption: 'Internal 3D-printed ABS mounting brackets (FDI Bench)',
          },
        ],
      },
    ],
  },
  'AC21.02': {
    title: 'De-risk selected technical solutions',
    levelLabel: 'Design · Level 2',
    justification:
      'Added and sized an input protection fuse on the industrial fan power board (SAÉ 3.01-02), alongside AC/DC protection sizing on the 3 kW solar installation.',
    improvementAxes: [
      'Systematically select fast-acting or time-delay fuses based on motor inrush current curves.',
    ],
    traces: [
      {
        id: 'trace-ac2102-1',
        label: 'SAÉ 3.01-02 — Power Board Fuse Protection',
        context: 'SAÉ 3.01-02 · Industrial Fan Control',
        score: 90,
        description:
          'Integrated a fuse at the power board input to protect against overcurrent faults.',
        improvementAxis:
          'Match fast vs time-delay fuse characteristics to load profiles.',
        images: [
          {
            src: './images/preuves/ventilateur-industriel-schema-fusible.png',
            alt: 'Electrical schematic with input protection fuse',
            caption: 'Input fuse protection schematic',
          },
        ],
      },
    ],
  },
  'AC22.01': {
    title:
      'Identify the tests and measurements required to validate system operation',
    levelLabel: 'Verify · Level 2',
    justification:
      'Clear progression across Naval Group field missions: defining a power-analyzer protocol on the SSN Rubis GCF (50%, 64 kVA limit), post-repair verification tests on the CMT Andromède engine-notch board (80%), and 100% mastery validating heating cycles on the FDI regulation bench.',
    improvementAxes: [
      'Refine analysis of motor frequency variation on Force Converter Groups (GCF).',
      'Secure the heating element on a dedicated heat-resistant mount (FDI Bench).',
    ],
    traces: [
      {
        id: 'trace-ac2201-rubis',
        label: 'Trace 1 · Naval Group — SSN Rubis Force Converter Group (50%)',
        context: 'Naval Group · Testing on Rubis-class SSN (Améthyste)',
        score: 50,
        description:
          'Defined a test protocol for a reversible 450V AC ↔ 150V DC Force Converter Group, planning no-load and loaded power-analyzer measurements up to 64 kVA.',
        improvementAxis:
          'Analyze motor frequency variation more precisely.',
        images: [
          {
            src: './images/preuves/sna-rubis-groupe-convertisseur-force.jpg',
            alt: 'SSN Rubis Force Converter Group',
            caption: 'Force Converter Group 450V AC ↔ 150V DC (64 kVA)',
          },
        ],
      },
      {
        id: 'trace-ac2201-cmt',
        label: 'Trace 2 · Naval Group — CMT Andromède Engine-Notch Board Tests (80%)',
        context: 'Naval Group · Post-repair verification on CMT Andromède',
        score: 80,
        description:
          'Identified and executed continuity, insulation and mechanical retention checks on the engine-notch measurement PCB and terminal block following corrective repair.',
        improvementAxis:
          'Log all pre- and post-installation measurements systematically.',
        images: [
          {
            src: './images/preuves/cmt-carte-electronique-cran-moteur.png',
            alt: 'Tested CMT Andromède engine-notch PCB',
            caption: 'Verification testing after terminal block refurbishment (CMT Andromède)',
          },
        ],
      },
      {
        id: 'trace-ac2201-fdi',
        label: 'Trace 3 · Naval Group — FDI Regulation Bench (100%)',
        context: 'Naval Group · FDI Temperature Regulation Bench Prototype',
        score: 100,
        description:
          'Final validation of the temperature control loop with full heating-cycle test campaigns using the PT probe and heating cartridge.',
        improvementAxis:
          'Mount the heating resistor on a heat-resistant support.',
        images: [
          {
            src: './images/preuves/fdi-coffret-connectique-essais.png',
            alt: 'FDI bench connectors and heating-cycle trials',
            caption: 'Full validation campaign on FDI bench',
          },
          {
            src: './images/preuves/fdi-sonde-pt.png',
            alt: 'FDI bench PT temperature probe',
            caption: 'Thermal loop PT temperature probe',
          },
          {
            src: './images/preuves/fdi-cartouche-chauffante.png',
            alt: 'FDI bench heating cartridge',
            caption: 'Heating cartridge tested across thermal cycles',
          },
        ],
      },
    ],
  },
  'AC22.02': {
    title: 'Certify the operation of new industrial equipment',
    levelLabel: 'Verify · Level 2',
    justification:
      'Created and executed qualification protocols over heating cycles on the FDI bench (drift check, thermal safety, test connectors) and verified electrical quantities under load on the 3 kW PV array.',
    improvementAxes: [
      'Formalize test sheets with quantified pass/fail thresholds prior to every campaign.',
    ],
    traces: [
      {
        id: 'trace-ac2202-1',
        label: 'Naval Group — FDI Thermal Qualification Protocol',
        context: 'Naval Group · FDI Temperature Regulation Bench',
        score: 85,
        description:
          'Defined and ran the qualification procedure across the complete chain (PT probe, controller, safety, heating cartridge) until full compliance.',
        improvementAxis:
          'Further formalize test reports and quantitative acceptance criteria.',
        images: [
          {
            src: './images/preuves/fdi-coffret-connectique-essais.png',
            alt: 'FDI regulation bench test interface',
            caption: 'Validation protocol and test connectors on FDI bench',
          },
        ],
      },
    ],
  },
  'AC23.01': {
    title: 'Perform system maintenance and inspection following a procedure',
    levelLabel: 'Maintain · Level 1',
    justification:
      'Preventive inspection and capacitance testing of electric propulsion capacitor banks on CMT Andromède using a BK880 LCR meter according to the maintenance schedule.',
    improvementAxes: [
      'Systematically apply a Voltage Absence Tester (VAT) after discharging power capacitors.',
    ],
    traces: [
      {
        id: 'trace-ac2301-1',
        label: 'Naval Group — Capacitor Bank Check (CMT Andromède)',
        context:
          'Naval Group · Electric Propulsion Preventive Maintenance (CMT Andromède)',
        score: 70,
        description:
          'Methodical measurement of power capacitor bank values using a BK880 LCR meter.',
        improvementAxis:
          'Always verify absence of voltage (VAT) after capacitor discharge.',
        images: [
          {
            src: './images/preuves/cmt-condensateur-puissance.png',
            alt: 'CMT Andromède power capacitor bank',
            caption: 'Inspected power capacitor banks',
          },
          {
            src: './images/preuves/cmt-lcrmetre-bk880.png',
            alt: 'BK880 LCR meter used for capacitance tests',
            caption: 'Capacitance measurement with BK880 LCR meter',
          },
        ],
      },
    ],
  },
  'AC23.02': {
    title:
      'Perform a maintenance operation (corrective, preventive, or upgrade)',
    levelLabel: 'Maintain · Level 1',
    justification:
      'Corrective repair on the main-engine notch measurement chain of CMT Andromède by refurbishing the terminal block on the electronic PCB.',
    improvementAxes: [
      'Apply thread-locking compound to prevent terminal screws loosening under engine vibration.',
    ],
    traces: [
      {
        id: 'trace-ac2302-1',
        label: 'Naval Group — Engine Notch PCB Refurbishment',
        context:
          'Naval Group · Main Engine Notch Measurement Repair (CMT Andromède)',
        score: 80,
        description:
          'Terminal block refurbishment and electrical/mechanical verification of the engine-notch electronic board.',
        improvementAxis:
          'Use thread-locker to prevent screw loosening from engine vibrations.',
        images: [
          {
            src: './images/preuves/cmt-carte-electronique-cran-moteur.png',
            alt: 'Engine-notch measurement PCB',
            caption: 'Refurbished engine-notch measurement PCB',
          },
        ],
      },
    ],
  },
  'AC23.03': {
    title: 'Diagnose a malfunction within a system',
    levelLabel: 'Maintain · Level 1',
    justification:
      'Fault investigation (lockout with visual alarm) on the stabilizer unit of CMT Andromède by tracing electronic schematics step-by-step across Gyrometer → PLC → Visual Alarm → Relay → Stabilization.',
    improvementAxes: [
      'Adopt a more systematic method for cross-referencing components and folio links across schematics.',
    ],
    traces: [
      {
        id: 'trace-ac2303-1',
        label: 'Naval Group — Stabilizer Fault Investigation',
        context:
          'Naval Group · Stabilizer Fault Diagnosis (CMT Andromède)',
        score: 50,
        description:
          'Root-cause search for a lockout (visual alarm) by tracing electronic schematics step-by-step: Gyrometer, PLC, Visual Alarm, Relay and Stabilization.',
        improvementAxis:
          'Improve speed and structure when locating elements across schematic folios.',
        images: [
          {
            src: './images/preuves/naval-cmt-andromede.jpg',
            alt: 'CMT Andromède',
            caption: 'Tripartite Minehunter (CMT) Andromède',
          },
          {
            src: './images/preuves/flf-banc-hydraulique-1.jpg',
            alt: 'Stabilizer hydraulic pump test bench',
            caption: 'Stabilization system test bench (FLF Aconit)',
          },
        ],
      },
    ],
  },
  'AC23.04': {
    title: 'Identify the root cause of a malfunction',
    levelLabel: 'Maintain · Level 1',
    justification:
      'Investigated a failure in receiving Shelly EM energy-meter telemetry into a LabView numeric indicator until pinpointing the exact root cause in the HTTP VI.',
    improvementAxes: [
      'Simplify the block diagram by leveraging LabView’s native HTTP/JSON libraries.',
    ],
    traces: [
      {
        id: 'trace-ac2304-1',
        label: 'SAÉ 4.01 — LabView HTTP Reception Diagnostics',
        context: 'SAÉ 4.01 · System Improvement (LabView & Shelly EM)',
        score: 80,
        description:
          'Root-cause diagnosis of a measurement reception malfunction on a LabView digital indicator.',
        improvementAxis: 'Simplify code using native LabView libraries.',
        images: [
          {
            src: './images/preuves/sae401-labview-vi-http.png',
            alt: 'LabView block diagram for Shelly EM HTTP request',
            caption: 'LabView VI — HTTP request chain root-cause analysis',
          },
        ],
      },
    ],
  },
  'AC24.01': {
    title: 'Follow a system installation procedure',
    levelLabel: 'Integrate · Level 1',
    justification:
      'Complete mechanical mounting and electrical wiring of control, measurement and safety devices on the machined FDI enclosure panels, plus installation of the 3 kW solar array.',
    improvementAxes: [
      'Upgrade mechanical fasteners to guarantee long-term retention of mounted components.',
    ],
    traces: [
      {
        id: 'trace-ac2401-1',
        label: 'Naval Group — FDI Enclosure Mounting & Wiring',
        context: 'Naval Group · FDI Temperature Regulation Bench Prototype',
        score: 60,
        description:
          'Mechanical mounting and full electrical wiring of control and safety devices on the machined enclosure faces.',
        improvementAxis:
          'Improve fastener quality for durable component retention.',
        images: [
          {
            src: './images/preuves/fdi-coffret-face-avant-cablee.jpg',
            alt: 'Wired front panel of FDI enclosure',
            caption: 'Complete front-panel mounting and wiring on FDI enclosure',
          },
          {
            src: './images/preuves/fdi-banc-coffret-usine.jpg',
            alt: 'Machined metal enclosure of FDI bench',
            caption: 'Machined enclosure prior to assembly',
          },
        ],
      },
    ],
  },
  'AC24.02': {
    title: 'Commission a system in compliance with standard procedures',
    levelLabel: 'Integrate · Level 1',
    justification:
      'Connected the two Shelly EM current clamps, configured Wi-Fi LAN communication and validated live readouts in service (SAÉ 4.01, ESP32 display and 3 kW solar plant).',
    improvementAxes: [
      'Physically label and tag both current clamps right at wiring time.',
    ],
    traces: [
      {
        id: 'trace-ac2402-1',
        label: 'SAÉ 4.01 — Shelly EM Commissioning',
        context: 'SAÉ 4.01 · System Improvement',
        score: 80,
        description:
          'Wired current clamps to measure power, configured network communication and validated live readings on the Shelly EM interface.',
        improvementAxis: 'Physically label both current clamps.',
        images: [
          {
            src: './images/preuves/sae401-shelly-em-ui.png',
            alt: 'Shelly EM web UI after commissioning',
            caption: 'Operational Shelly EM web UI post-commissioning',
          },
        ],
      },
    ],
  },
  'AC31.03': {
    title: 'Write a complete design engineering dossier',
    levelLabel: 'Design · Level 3',
    justification:
      'Designed and built a Python AIS track simulator/generator for OpenCPN (receiving and decoding real AIS frames from an antenna-connected receiver, encoding PGN frames field-by-field, interactive map placement UI and classroom LAN broadcast without illegal RF transmission), backed by a design dossier and Linux installation guide.',
    improvementAxes: [
      'Attach screenshots of the interactive OpenCPN chart, Python generator UI and Linux installation guide.',
      'Extend the design dossier with multi-target load testing documentation.',
    ],
    traces: [
      {
        id: 'trace-ac3103-1',
        label: 'R5.AII · OpenCPN AIS Track Simulator & PGN Generator',
        context: 'R5.AII Advanced Networks & Supervision · IUT of Toulon',
        score: 90,
        description:
          'Built a full Python pipeline decoding live AIS frames and encoding synthetic PGN tracks into OpenCPN via an interactive coordinate map and LAN broadcast module, documented with a design dossier and Linux setup guide.',
        improvementAxis:
          'Add screenshots of the interactive Python tool and OpenCPN simulation.',
        images: [],
      },
    ],
  },
  'AC32.01': {
    title: 'Evaluate the root cause of a malfunction',
    levelLabel: 'Verify · Level 3',
    justification:
      'During workshop inspection of an X650 PSU backplane power/switch module (Suffren-class SSN) showing a Solid Red fault LED (FAN_FAULT / OTP), acoustic symptoms (abnormal noise on both cooling fans), live electrical tests (nominal fan supply rail voltage paired with abnormally high ammeter current draw) and off-power mechanical inspection (fouled, seized fans) conclusively isolated the root cause.',
    improvementAxes: [
      'Include a reference nominal fan current baseline in the workshop inspection sheet.',
    ],
    traces: [
      {
        id: 'trace-ac3201-1',
        label: 'Naval Group — Root-Cause Analysis on X650 PSU (SSN Suffren)',
        context: 'Naval Group · Platform Systems Electronics Workshop',
        score: 100,
        description:
          'Correlated the Solid Red LED condition (FAN_FAULT) with nominal fan rail voltage, elevated ammeter current draw on both cooling fans and mechanical seizure upon inspection.',
        improvementAxis:
          'Record exact measured vs nominal fan current in the fault report.',
        images: [
          {
            src: './images/preuves/x650-psu-module.png',
            alt: 'X650 PSU backplane power/switch module',
            caption: 'Backplane-mounted X650 PSU power/switch module',
            fit: 'contain',
          },
          {
            src: './images/preuves/x650-psu-led-status.png',
            alt: 'Manufacturer X650 PSU LED condition table',
            caption: 'LED condition chart: Solid Red (FAN_FAULT) → nominal (Solid Green)',
            fit: 'contain',
          },
        ],
      },
    ],
  },
  'AC32.02': {
    title: 'Propose a corrective solution to a malfunction',
    levelLabel: 'Verify · Level 3',
    justification:
      'Following root-cause confirmation of seized, over-current cooling fans inside the X650 PSU module, replaced both fan assemblies, cleaned internal ducts and ran live bench testing confirming fault clearance and Solid Green status (+3V3SB-ON, +12VOUT-ON).',
    improvementAxes: [
      'Schedule periodic airflow/dust checks during preventive cabinet inspections.',
    ],
    traces: [
      {
        id: 'trace-ac3202-1',
        label: 'Naval Group — Fan Replacement & Validation on X650 PSU',
        context: 'Naval Group · Platform Systems Electronics Workshop',
        score: 100,
        description:
          'Replaced both defective cooling fans inside the X650 PSU and validated live power-up: cleared the FAN_FAULT Solid Red condition and restored nominal Solid Green indication.',
        improvementAxis:
          'Log replacement fan manufacturer part numbers on the repair ticket.',
        images: [
          {
            src: './images/preuves/x650-psu-module.png',
            alt: 'Restored X650 PSU module',
            caption: 'Restored X650 PSU module after dual cooling fan replacement',
            fit: 'contain',
          },
          {
            src: './images/preuves/x650-psu-led-status.png',
            alt: 'X650 PSU LED status table verifying Solid Green',
            caption: 'Confirmed nominal +3V3SB-ON, +12VOUT-ON state (Solid Green)',
            fit: 'contain',
          },
        ],
      },
    ],
  },
  'AC32.03': {
    title: 'Produce a test procedure to validate system compliance',
    levelLabel: 'Verify · Level 3',
    justification:
      'Drafted and executed the complete workshop commissioning and acceptance test procedure for a new ABB ACS355 AC drive intended for motor control aboard a Suffren-class SSN: delta 3-phase motor bench wiring, DI switches and AI1 0–10 V speed potentiometer, motor nameplate entry via keypad, and full verification of start, direction reversal and acceleration/deceleration ramps before unwiring and onboard certification.',
    improvementAxes: [
      'Formalize a structured acceptance sheet logging motor current and ramp times for every drive unit.',
    ],
    traces: [
      {
        id: 'trace-ac3203-1',
        label: 'Naval Group — ABB ACS355 Commissioning & Test Procedure',
        context: 'Naval Group · Pre-installation Drive Test Bench (SSN Suffren)',
        score: 75,
        description:
          'Wired the drive per manual (delta 3-phase motor, DI1–DI4 logic switches, AI1 0–10 V analog setpoint), entered nameplate ratings and validated start, reversal and ramp profiles before certifying onboard compliance.',
        improvementAxis:
          'Attach a tabulated log of programmed drive parameters and loaded current readings.',
        images: [
          {
            src: './images/preuves/acs355-raccordement-3d.png',
            alt: '3D power and control wiring view of ABB ACS355',
            caption: 'Power wiring, EMC clamp and control terminal connections on ABB ACS355',
            fit: 'contain',
          },
          {
            src: './images/preuves/acs355-schema-cablage.png',
            alt: 'Official ABB ACS355 I/O and power schematic',
            caption: 'Official wiring schematic: 3-phase input, motor output, DI switches and AI1 analog input',
            fit: 'contain',
          },
        ],
      },
    ],
  },
  'AC34.01': {
    title: 'Plan installation and commissioning of new equipment',
    levelLabel: 'Integrate · Level 2',
    justification:
      'Planned hardware deployment and commissioning of a 2-axis Cartesian robot on a Schneider Electric industrial cell (Modicon M340 PLC, dual Lexium 32 servo drives over CANopen, Harmony HMIGTO4310 over Modbus RTU RS485): safety/power wiring verification (E-Stop, inductive limits, isolated output groups), CANopen node addressing and M340 data-exchange table allocation (%M50–%M60, %MW200–%MW208) prior to energizing axes.',
    improvementAxes: [
      'Finalize self-assessment percentage and attach photographs of the wired Cartesian robot cell.',
    ],
    traces: [
      {
        id: 'trace-ac3401-1',
        label: 'SAÉ 5.01 — Cartesian Robot Deployment Planning (M340 / LXM32)',
        context: 'SAÉ 5.01 · IUT of Toulon (Modicon M340 + CANopen + RS485)',
        score: null,
        description:
          'Pre-power inspection of safety/power wiring, M340 rack hardware configuration (BMXP3420102, BMXDDI1602, BMXDRA1605, BMXNOC0401.2), LXM32 CANopen node setup and Modbus RTU exchange table mapping.',
        improvementAxis:
          'Add field photo of the wired Cartesian robot cell.',
        images: [],
      },
    ],
  },
  'AC34.02': {
    title: 'Produce a system installation and commissioning procedure',
    levelLabel: 'Integrate · Level 2',
    justification:
      'Authored a reproducible installation, multi-protocol networking (CANopen + Modbus RTU RS485 at 19,200 baud even parity) and acceptance procedure for the 2-axis Cartesian robot (EcoStruxure Control Expert & Vijeo Designer): safety interlocks, Manual/Auto mutual locking, software limits (X ∈ [0 ; 520,000], Y ∈ [0 ; 325,000]), HOMING calibration, mechanical repeatability verification (± 0.05–0.1 mm) and zero-fault HMI acceptance.',
    improvementAxes: [
      'Set final self-assessment percentage and add photos of the Harmony HMI and active 2-axis bench.',
    ],
    traces: [
      {
        id: 'trace-ac3402-1',
        label: 'SAÉ 5.01 — Multi-Protocol Commissioning & Acceptance Procedure',
        context: 'SAÉ 5.01 · EcoStruxure Control Expert & Vijeo Designer',
        score: null,
        description:
          'Structured 3-step procedure (CANopen/RS485 bus deployment, IEC61131 M340 ↔ HMIGTO4310 table alignment, safety/HOMING/closed-loop repeatability trials within ± 0.05–0.1 mm) enabling error-free redeployment by any operator.',
        improvementAxis:
          'Add photos of the Harmony HMI panel and 2-axis cell.',
        images: [],
      },
    ],
  },
};

export const AC_FICHES_EN: Record<
  string,
  Pick<
    AcFiche,
    'title' | 'levelLabel' | 'justification' | 'improvementAxes' | 'traces'
  >
> = Object.fromEntries(
  Object.entries(RAW_AC_FICHES_EN).map(([code, item]) => [
    code,
    {
      ...item,
      traces: item.traces.map((trace) => ({
        ...trace,
        images: trace.images.map((img) => ({
          ...img,
          src: resolveAssetUrl(img.src),
        })),
      })),
    },
  ])
);

const RAW_PERSO_TERRAIN_GALLERY_FR: ProjectImage[] = [
  {
    src: './images/perso/pv-installation-3kw.jpg',
    alt: 'Installation photovoltaïque personnelle de 3 kW (6 panneaux au sol)',
    caption:
      'Installation solaire 3 kW — 6 panneaux photovoltaïques en autoconsommation',
  },
  {
    src: './images/perso/coffret-protection-solaire.jpg',
    alt: 'Boîtier de protection solaire IP65 et pince ampèremétrique sur la phase d’arrivée',
    caption:
      'Boîtier de protection solaire (différentiel, C20, parafoudre) & Pince 1 sur sa phase d’arrivée',
  },
  {
    src: './images/perso/shelly-em-disjoncteur.jpg',
    alt: 'Module Shelly EM et pince ampèremétrique sur la phase d’arrivée du gros disjoncteur',
    caption:
      'Shelly EM & Pince 2 clipsée sur la phase d’arrivée du gros disjoncteur principal',
  },
  {
    src: './images/perso/esp32-afficheur-solaire.jpg',
    alt: 'Boîtier imprimé en 3D d’affichage numérique solaire ESP32',
    caption:
      'Afficheur ESP32 (boîtier 3D) : puissance RÉSEAU / SOLAIRE / CONSO J sur écran I2C + LEDs',
  },
];

const RAW_PERSO_TERRAIN_GALLERY_EN: ProjectImage[] = [
  {
    src: './images/perso/pv-installation-3kw.jpg',
    alt: 'Personal 3 kW photovoltaic array (6 ground-mounted panels)',
    caption:
      '3 kW Solar Installation — 6 photovoltaic panels in self-consumption',
  },
  {
    src: './images/perso/coffret-protection-solaire.jpg',
    alt: 'IP65 solar protection enclosure and current clamp on incoming phase',
    caption:
      'Solar protection box (RCD, C20, surge arrester) & Clamp 1 on incoming phase',
  },
  {
    src: './images/perso/shelly-em-disjoncteur.jpg',
    alt: 'Shelly EM module and current clamp on main breaker incoming phase',
    caption:
      'Shelly EM & Clamp 2 clipped onto the main breaker incoming phase',
  },
  {
    src: './images/perso/esp32-afficheur-solaire.jpg',
    alt: '3D-printed ESP32 digital solar display enclosure',
    caption:
      'ESP32 Display (3D enclosure): GRID / SOLAR / CONSO J power on I2C screen + LEDs',
  },
];

export const PERSO_TERRAIN_GALLERY_FR: ProjectImage[] =
  RAW_PERSO_TERRAIN_GALLERY_FR.map((img) => ({
    ...img,
    src: resolveAssetUrl(img.src),
  }));

export const PERSO_TERRAIN_GALLERY_EN: ProjectImage[] =
  RAW_PERSO_TERRAIN_GALLERY_EN.map((img) => ({
    ...img,
    src: resolveAssetUrl(img.src),
  }));
