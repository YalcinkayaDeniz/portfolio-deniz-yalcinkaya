import React, { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export type HeroMaterialId = 'copper' | 'steel' | 'carbon' | 'amber-glass';

export interface HeroMaterialInfo {
  id: HeroMaterialId;
  indexLabel: string;
  name: string;
  spec: string;
  swatch: string;
  accent: string;
}

export const HERO_MATERIALS: HeroMaterialInfo[] = [
  {
    id: 'copper',
    indexLabel: '01',
    name: 'PCB Cuivre & Or',
    spec: 'FR4 Obsidienne · Pistes Cuivre & Or ENIG',
    swatch: '#c66320',
    accent: '#d57a2a',
  },
  {
    id: 'steel',
    indexLabel: '02',
    name: 'Acier Naval Brossé',
    spec: 'Châssis Métal · Metalness 0.92 · Roughness 0.24',
    swatch: '#9ea6b2',
    accent: '#e2c08a',
  },
  {
    id: 'carbon',
    indexLabel: '03',
    name: 'Carbone Industriel',
    spec: 'Composite Carbone · Wireframe Ambre',
    swatch: '#1e1a18',
    accent: '#d57a2a',
  },
  {
    id: 'amber-glass',
    indexLabel: '04',
    name: 'Verre Ambré',
    spec: 'Substrat Optique · Transmission 0.55 · IOR 1.50',
    swatch: '#e2c08a',
    accent: '#d57a2a',
  },
];

export interface Hero3DSceneProps {
  materialIndex?: number;
  onMaterialChange?: (material: HeroMaterialInfo, index: number) => void;
  className?: string;
}

interface InteractionState {
  isDragging: boolean;
  pointerId: number | null;
  lastX: number;
  lastY: number;
  totalTravel: number;
  rotX: number;
  rotY: number;
  velX: number;
  velY: number;
  activeMaterialIndex: number;
}

interface TracePathSpec {
  points: Array<[number, number]>;
  color: 'amber' | 'emerald';
  speed: number;
  phase: number;
}

const TRACE_PATHS: TracePathSpec[] = [
  // Top QFP -> Capacitors (Power/Filter)
  {
    points: [
      [0.2, -0.52],
      [0.2, -0.78],
      [0.82, -0.78],
      [1.02, -0.62],
    ],
    color: 'amber',
    speed: 0.45,
    phase: 0.1,
  },
  // Left QFP -> Heatsink / Power Stage
  {
    points: [
      [-0.52, -0.14],
      [-0.86, -0.14],
      [-1.08, -0.14],
    ],
    color: 'amber',
    speed: 0.52,
    phase: 0.45,
  },
  // Top-Left QFP -> Status LEDs
  {
    points: [
      [-0.24, -0.52],
      [-0.24, -0.82],
      [-1.08, -0.82],
    ],
    color: 'emerald',
    speed: 0.62,
    phase: 0.2,
  },
  // Right QFP -> Crystal Oscillator Y1
  {
    points: [
      [0.52, 0.16],
      [0.82, 0.16],
      [0.98, 0.24],
    ],
    color: 'emerald',
    speed: 0.72,
    phase: 0.65,
  },
  // Bottom QFP -> GPIO Header J1 (Bus 1)
  {
    points: [
      [-0.18, 0.52],
      [-0.18, 0.74],
      [-0.36, 0.74],
      [-0.36, 0.88],
    ],
    color: 'amber',
    speed: 0.48,
    phase: 0.3,
  },
  // Bottom QFP -> GPIO Header J1 (Bus 2)
  {
    points: [
      [0.18, 0.52],
      [0.18, 0.74],
      [0.34, 0.74],
      [0.34, 0.88],
    ],
    color: 'emerald',
    speed: 0.56,
    phase: 0.8,
  },
  // Secondary decorative traces
  {
    points: [
      [-0.52, 0.2],
      [-0.82, 0.2],
      [-1.05, 0.52],
      [-1.05, 0.78],
    ],
    color: 'amber',
    speed: 0.4,
    phase: 0.5,
  },
  {
    points: [
      [0.52, -0.18],
      [0.86, -0.18],
      [1.18, -0.18],
      [1.18, -0.44],
    ],
    color: 'emerald',
    speed: 0.5,
    phase: 0.0,
  },
];

function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const testCanvas = document.createElement('canvas');
    const gl =
      testCanvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
      testCanvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
      testCanvas.getContext('experimental-webgl');
    return Boolean(gl);
  } catch {
    return false;
  }
}

function createChipTopTexture(maxAnisotropy: number): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Dark epoxy chip surface
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, '#181412');
  bg.addColorStop(1, '#0c0908');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle brushed texture lines
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 512; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Outer etched border
  ctx.strokeStyle = 'rgba(226, 192, 138, 0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(22, 22, 468, 468);

  // Pin 1 golden fiducial dot
  ctx.beginPath();
  ctx.arc(62, 62, 14, 0, Math.PI * 2);
  ctx.fillStyle = '#e2c08a';
  ctx.fill();

  // Geometric DY Monogram in center
  ctx.save();
  ctx.translate(256, 224);
  ctx.scale(2.1, 2.1);

  // D letter
  ctx.beginPath();
  ctx.moveTo(-42, -32);
  ctx.lineTo(-14, -32);
  ctx.bezierCurveTo(6, -32, 14, -18, 14, 0);
  ctx.bezierCurveTo(14, 18, 6, 32, -14, 32);
  ctx.lineTo(-42, 32);
  ctx.closePath();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 8.5;
  ctx.lineJoin = 'round';
  ctx.stroke();

  // Y letter in warm amber/gold
  ctx.beginPath();
  ctx.moveTo(16, -32);
  ctx.lineTo(34, 0);
  ctx.lineTo(52, -32);
  ctx.moveTo(34, 0);
  ctx.lineTo(34, 34);
  ctx.strokeStyle = '#e2c08a';
  ctx.lineWidth = 8.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();
  ctx.restore();

  // Laser-etched technical markings
  ctx.fillStyle = '#bcb6ad';
  ctx.font = '600 28px "Space Grotesk", Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GEII · PARCOURS AII', 256, 358);

  ctx.fillStyle = '#d57a2a';
  ctx.font = '600 21px "Space Grotesk", Inter, monospace';
  ctx.fillText('MCU-DY26 · NAVAL / IOT', 256, 404);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

function createPcbSilkTexture(maxAnisotropy: number): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, 1024, 768);

  // Subtle engineering grid
  ctx.strokeStyle = 'rgba(226, 192, 138, 0.08)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 768);
    ctx.stroke();
  }
  for (let y = 0; y <= 768; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Board perimeter silkscreen
  ctx.strokeStyle = 'rgba(226, 192, 138, 0.42)';
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 20, 984, 728);

  // Component designators
  ctx.fillStyle = 'rgba(226, 192, 138, 0.78)';
  ctx.font = '600 18px "Space Grotesk", Inter, monospace';
  ctx.fillText('U1 · MCU-DY', 442, 224);
  ctx.fillText('HS1 · PWR', 88, 226);
  ctx.fillText('C1   C2', 775, 138);
  ctx.fillText('Y1 · 16MHz', 762, 424);
  ctx.fillText('J1 · BUS / GPIO', 426, 706);
  ctx.fillText('PWR    RUN', 112, 118);

  ctx.fillStyle = 'rgba(188, 182, 173, 0.65)';
  ctx.font = '500 15px Inter, monospace';
  ctx.fillText('REV 3.0 · YALCINKAYA DENIZ · IUT TOULON', 72, 718);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, maxAnisotropy);
  texture.needsUpdate = true;
  return texture;
}

function createWarmStudioEnvironment(
  renderer: THREE.WebGLRenderer
): THREE.WebGLRenderTarget | null {
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x090604);

    const panels: Array<{
      pos: [number, number, number];
      scale: [number, number, number];
      color: number;
      intensity: number;
    }> = [
      { pos: [6, 5, 5], scale: [5, 5, 0.2], color: 0xd57a2a, intensity: 4.4 },
      { pos: [-6, 3, -4], scale: [6, 4, 0.2], color: 0xe2c08a, intensity: 3.4 },
      { pos: [0, -6, 2], scale: [8, 0.2, 8], color: 0xc66320, intensity: 2.1 },
      { pos: [0, 7, 0], scale: [8, 0.2, 8], color: 0xf4dec0, intensity: 2.8 },
    ];

    const tempGeos: THREE.BufferGeometry[] = [];
    const tempMats: THREE.Material[] = [];

    for (const p of panels) {
      const geo = new THREE.BoxGeometry(p.scale[0], p.scale[1], p.scale[2]);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(p.color).multiplyScalar(p.intensity),
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
      mesh.lookAt(0, 0, 0);
      envScene.add(mesh);
      tempGeos.push(geo);
      tempMats.push(mat);
    }

    const renderTarget = pmrem.fromScene(envScene, 0.04);

    for (const g of tempGeos) g.dispose();
    for (const m of tempMats) m.dispose();
    pmrem.dispose();

    return renderTarget;
  } catch {
    return null;
  }
}

function disposeObjectTree(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      geometries.add(mesh.geometry);
    }
    const rawMat = (mesh as { material?: THREE.Material | THREE.Material[] })
      .material;
    if (Array.isArray(rawMat)) {
      for (const m of rawMat) {
        if (m) materials.add(m);
      }
    } else if (rawMat) {
      materials.add(rawMat);
    }
  });

  for (const g of geometries) g.dispose();
  for (const m of materials) m.dispose();
}

function samplePolyline(
  points: Array<[number, number]>,
  tNorm: number
): [number, number] {
  if (points.length === 0) return [0, 0];
  if (points.length === 1) return points[0];

  const segLens: number[] = [];
  let totalLen = 0;
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1][0] - points[i][0];
    const dz = points[i + 1][1] - points[i][1];
    const len = Math.hypot(dx, dz);
    segLens.push(len);
    totalLen += len;
  }

  let target = (tNorm % 1) * totalLen;
  for (let i = 0; i < segLens.length; i++) {
    const l = segLens[i];
    if (target <= l || i === segLens.length - 1) {
      const ratio = l > 0 ? target / l : 0;
      return [
        points[i][0] + (points[i + 1][0] - points[i][0]) * ratio,
        points[i][1] + (points[i + 1][1] - points[i][1]) * ratio,
      ];
    }
    target -= l;
  }
  return points[points.length - 1];
}

/** Lightweight 2D Canvas 3D-projected fallback renderer for environments without WebGL. */
function render2DFallbackFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  state: InteractionState,
  elapsedSec: number
): void {
  ctx.clearRect(0, 0, width, height);

  const cx = width * 0.5;
  const cy = height * 0.5;
  const scale = Math.min(width, height) * 0.25;
  const matInfo =
    HERO_MATERIALS[state.activeMaterialIndex] ?? HERO_MATERIALS[0];

  const glow = ctx.createRadialGradient(cx, cy, scale * 0.1, cx, cy, scale * 2.1);
  glow.addColorStop(0, `${matInfo.accent}2e`);
  glow.addColorStop(0.5, 'rgba(198, 99, 32, 0.09)');
  glow.addColorStop(1, 'rgba(7, 5, 4, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const cosX = Math.cos(state.rotX);
  const sinX = Math.sin(state.rotX);
  const cosY = Math.cos(state.rotY);
  const sinY = Math.sin(state.rotY);

  const project = (x: number, y: number, z: number): [number, number, number] => {
    const x1 = x * cosY + z * sinY;
    const z1 = -x * sinY + z * cosY;
    const y2 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;
    const fov = 4.6;
    const factor = fov / (fov + z2 + 0.5);
    return [cx + x1 * scale * factor, cy - y2 * scale * factor, z2];
  };

  const boardFill =
    matInfo.id === 'steel'
      ? 'rgba(34, 42, 52, 0.92)'
      : matInfo.id === 'amber-glass'
        ? 'rgba(213, 122, 42, 0.22)'
        : 'rgba(18, 12, 9, 0.94)';

  const traceStroke =
    matInfo.id === 'steel' ? '#cbd5e1' : '#e2c08a';

  // PCB Substrate polygon
  const corners: Array<[number, number, number]> = [
    [-1.62, 0.04, -1.17],
    [1.62, 0.04, -1.17],
    [1.62, 0.04, 1.17],
    [-1.62, 0.04, 1.17],
  ];
  const projCorners = corners.map(([x, y, z]) => project(x, y, z));

  ctx.beginPath();
  projCorners.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.fillStyle = boardFill;
  ctx.fill();
  ctx.strokeStyle = traceStroke;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Traces
  TRACE_PATHS.forEach((trace, idx) => {
    ctx.beginPath();
    trace.points.forEach(([tx, tz], i) => {
      const [px, py] = project(tx, 0.06, tz);
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle =
      trace.color === 'emerald'
        ? 'rgba(52, 211, 153, 0.65)'
        : 'rgba(226, 192, 138, 0.72)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    if (idx < 6) {
      const [sx, sz] = samplePolyline(
        trace.points,
        elapsedSec * trace.speed + trace.phase
      );
      const [px, py] = project(sx, 0.075, sz);
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fillStyle = trace.color === 'emerald' ? '#34d399' : '#f6ad55';
      ctx.fill();
    }
  });

  // Central QFP chip
  const chipCorners: Array<[number, number, number]> = [
    [-0.48, 0.16, -0.48],
    [0.48, 0.16, -0.48],
    [0.48, 0.16, 0.48],
    [-0.48, 0.16, 0.48],
  ];
  const projChip = chipCorners.map(([x, y, z]) => project(x, y, z));
  ctx.beginPath();
  projChip.forEach(([px, py], i) => {
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.fillStyle = '#15100d';
  ctx.fill();
  ctx.strokeStyle = '#e2c08a';
  ctx.lineWidth = 1.8;
  ctx.stroke();

  const [labelX, labelY] = project(0, 0.17, 0);
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 16px "Space Grotesk", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DY · GEII', labelX, labelY);
}

export const Hero3DScene: React.FC<Hero3DSceneProps> = ({
  materialIndex,
  onMaterialChange,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const onMaterialChangeRef = useRef(onMaterialChange);
  onMaterialChangeRef.current = onMaterialChange;

  const [internalIdx, setInternalIdx] = useState<number>(materialIndex ?? 0);
  const [useFallback, setUseFallback] = useState<boolean>(() => !isWebGLAvailable());

  const interactionRef = useRef<InteractionState>({
    isDragging: false,
    pointerId: null,
    lastX: 0,
    lastY: 0,
    totalTravel: 0,
    rotX: 0.56,
    rotY: -0.38,
    velX: 0,
    velY: 0,
    activeMaterialIndex: materialIndex ?? 0,
  });

  const applyMaterialCallbackRef = useRef<((idx: number) => void) | null>(null);

  useEffect(() => {
    if (typeof materialIndex === 'number') {
      const normalized =
        ((materialIndex % HERO_MATERIALS.length) + HERO_MATERIALS.length) %
        HERO_MATERIALS.length;
      interactionRef.current.activeMaterialIndex = normalized;
      setInternalIdx(normalized);
      applyMaterialCallbackRef.current?.(normalized);
    }
  }, [materialIndex]);

  const activeIdx =
    typeof materialIndex === 'number'
      ? ((materialIndex % HERO_MATERIALS.length) + HERO_MATERIALS.length) %
        HERO_MATERIALS.length
      : internalIdx;

  const cycleMaterial = useCallback(() => {
    const nextIdx =
      (interactionRef.current.activeMaterialIndex + 1) % HERO_MATERIALS.length;
    interactionRef.current.activeMaterialIndex = nextIdx;
    setInternalIdx(nextIdx);
    applyMaterialCallbackRef.current?.(nextIdx);
    onMaterialChangeRef.current?.(HERO_MATERIALS[nextIdx], nextIdx);
  }, []);

  // Three.js WebGL initialization & render loop
  useEffect(() => {
    if (useFallback) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setUseFallback(true);
      return;
    }

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(37, 1, 0.1, 100);
    camera.position.set(0, 0.32, 5.15);
    camera.lookAt(0, 0, 0);

    const envTarget = createWarmStudioEnvironment(renderer);
    if (envTarget) {
      scene.environment = envTarget.texture;
    }

    // Warm industrial multi-point lighting
    const ambientLight = new THREE.AmbientLight(0xffe7cf, 0.55);
    const keyLight = new THREE.DirectionalLight(0xffb56b, 2.8);
    keyLight.position.set(4.5, 6.2, 5.0);
    const fillLight = new THREE.PointLight(0xc66320, 4.2, 16);
    fillLight.position.set(-4.2, 2.2, 3.6);
    const rimLight = new THREE.PointLight(0xe2c08a, 4.0, 16);
    rimLight.position.set(3.2, -2.5, -4.2);
    scene.add(ambientLight, keyLight, fillLight, rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const chipTexture = createChipTopTexture(maxAniso);
    const pcbSilkTexture = createPcbSilkTexture(maxAniso);

    // 4 Theme Materials for the PCB substrate & metal parts
    const pcbMaterials: THREE.Material[] = [
      // 01: PCB Cuivre & Or (Obsidian dark board)
      new THREE.MeshStandardMaterial({
        color: 0x120c09,
        metalness: 0.28,
        roughness: 0.52,
        envMapIntensity: 0.9,
      }),
      // 02: Acier Naval Brossé
      new THREE.MeshStandardMaterial({
        color: 0x262d38,
        metalness: 0.85,
        roughness: 0.28,
        envMapIntensity: 1.35,
      }),
      // 03: Carbone Industriel
      new THREE.MeshStandardMaterial({
        color: 0x141210,
        metalness: 0.35,
        roughness: 0.58,
        envMapIntensity: 0.95,
      }),
      // 04: Verre Ambré
      new THREE.MeshPhysicalMaterial({
        color: 0xe2c08a,
        metalness: 0.08,
        roughness: 0.14,
        transmission: 0.58,
        thickness: 0.4,
        ior: 1.5,
        transparent: true,
        opacity: 0.88,
        emissive: new THREE.Color(0xd57a2a),
        emissiveIntensity: 0.14,
        envMapIntensity: 1.5,
      }),
    ];

    const traceMetalMat = new THREE.MeshStandardMaterial({
      color: 0xd57a2a,
      metalness: 0.94,
      roughness: 0.2,
      emissive: new THREE.Color(0xc66320),
      emissiveIntensity: 0.18,
    });

    const goldPinMat = new THREE.MeshStandardMaterial({
      color: 0xe2c08a,
      metalness: 0.96,
      roughness: 0.16,
      emissive: new THREE.Color(0xd57a2a),
      emissiveIntensity: 0.12,
    });

    const heatsinkMat = new THREE.MeshStandardMaterial({
      color: 0x8c95a2,
      metalness: 0.9,
      roughness: 0.26,
    });

    const darkPackageMat = new THREE.MeshStandardMaterial({
      color: 0x161210,
      metalness: 0.22,
      roughness: 0.44,
    });

    const silkOverlayMat = new THREE.MeshBasicMaterial({
      map: pcbSilkTexture ?? undefined,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });

    const chipTopMat = new THREE.MeshStandardMaterial({
      map: chipTexture ?? undefined,
      metalness: 0.25,
      roughness: 0.35,
    });

    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0xd57a2a,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });

    const assembly = new THREE.Group();
    scene.add(assembly);

    const pcbGroup = new THREE.Group();
    assembly.add(pcbGroup);

    // 1. PCB Substrate (3.25 x 0.12 x 2.35)
    const boardGeo = new THREE.BoxGeometry(3.25, 0.12, 2.35);
    const boardMesh = new THREE.Mesh(boardGeo, pcbMaterials[0]);
    pcbGroup.add(boardMesh);

    const boardWireMesh = new THREE.Mesh(boardGeo, wireframeMat);
    boardWireMesh.scale.setScalar(1.003);
    boardWireMesh.visible = false;
    pcbGroup.add(boardWireMesh);

    // Silkscreen plane slightly above PCB top face
    const silkPlaneGeo = new THREE.PlaneGeometry(3.22, 2.32);
    const silkPlane = new THREE.Mesh(silkPlaneGeo, silkOverlayMat);
    silkPlane.rotation.x = -Math.PI / 2;
    silkPlane.position.y = 0.062;
    pcbGroup.add(silkPlane);

    // 4 Corner Gold Mounting Holes / Standoffs
    const cornerOffsets: Array<[number, number]> = [
      [-1.46, -1.01],
      [1.46, -1.01],
      [1.46, 1.01],
      [-1.46, 1.01],
    ];
    const padRingGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.132, 24);
    const holeGeo = new THREE.CylinderGeometry(0.042, 0.042, 0.138, 16);
    for (const [cx, cz] of cornerOffsets) {
      const pad = new THREE.Mesh(padRingGeo, goldPinMat);
      pad.position.set(cx, 0, cz);
      const hole = new THREE.Mesh(holeGeo, darkPackageMat);
      hole.position.set(cx, 0, cz);
      pcbGroup.add(pad, hole);
    }

    // 2. Central QFP Microcontroller (U1) + DY Silkscreen + 32 Pins
    const qfpBodyGeo = new THREE.BoxGeometry(0.92, 0.14, 0.92);
    const qfpBody = new THREE.Mesh(qfpBodyGeo, darkPackageMat);
    qfpBody.position.set(0, 0.13, 0);
    pcbGroup.add(qfpBody);

    const qfpTopGeo = new THREE.PlaneGeometry(0.84, 0.84);
    const qfpTop = new THREE.Mesh(qfpTopGeo, chipTopMat);
    qfpTop.rotation.x = -Math.PI / 2;
    qfpTop.position.set(0, 0.202, 0);
    pcbGroup.add(qfpTop);

    const pinGeo = new THREE.BoxGeometry(0.042, 0.036, 0.11);
    const qfpPadGeo = new THREE.BoxGeometry(0.052, 0.012, 0.14);
    for (let i = 0; i < 8; i++) {
      const offset = -0.35 + i * 0.1;

      // North & South pins
      for (const side of [-1, 1]) {
        const pin = new THREE.Mesh(pinGeo, goldPinMat);
        pin.position.set(offset, 0.082, side * 0.5);
        const pad = new THREE.Mesh(qfpPadGeo, traceMetalMat);
        pad.position.set(offset, 0.064, side * 0.51);
        pcbGroup.add(pin, pad);
      }

      // East & West pins
      for (const side of [-1, 1]) {
        const pin = new THREE.Mesh(pinGeo, goldPinMat);
        pin.rotation.y = Math.PI / 2;
        pin.position.set(side * 0.5, 0.082, offset);
        const pad = new THREE.Mesh(qfpPadGeo, traceMetalMat);
        pad.rotation.y = Math.PI / 2;
        pad.position.set(side * 0.51, 0.064, offset);
        pcbGroup.add(pin, pad);
      }
    }

    // 3. Raised Copper/Gold Traces + Vias + Animated Signal Pulses
    const viaGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.018, 16);
    const pulseMeshes: Array<{
      mesh: THREE.Mesh;
      trace: TracePathSpec;
    }> = [];
    const pulseGeo = new THREE.SphereGeometry(0.028, 12, 12);
    const amberPulseMat = new THREE.MeshBasicMaterial({ color: 0xf6ad55 });
    const emeraldPulseMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });

    TRACE_PATHS.forEach((trace, idx) => {
      for (let i = 0; i < trace.points.length - 1; i++) {
        const [x1, z1] = trace.points[i];
        const [x2, z2] = trace.points[i + 1];
        const dx = x2 - x1;
        const dz = z2 - z1;
        const len = Math.hypot(dx, dz);
        if (len < 0.001) continue;

        const segGeo = new THREE.BoxGeometry(len + 0.02, 0.012, 0.026);
        const segMesh = new THREE.Mesh(segGeo, traceMetalMat);
        segMesh.position.set((x1 + x2) / 2, 0.066, (z1 + z2) / 2);
        segMesh.rotation.y = -Math.atan2(dz, dx);
        pcbGroup.add(segMesh);
      }

      // Via at end of trace
      const lastPt = trace.points[trace.points.length - 1];
      const viaMesh = new THREE.Mesh(viaGeo, goldPinMat);
      viaMesh.position.set(lastPt[0], 0.068, lastPt[1]);
      pcbGroup.add(viaMesh);

      if (idx < 6) {
        const pulse = new THREE.Mesh(
          pulseGeo,
          trace.color === 'emerald' ? emeraldPulseMat : amberPulseMat
        );
        pulse.position.set(trace.points[0][0], 0.082, trace.points[0][1]);
        pcbGroup.add(pulse);
        pulseMeshes.push({ mesh: pulse, trace });
      }
    });

    // 4. Left Side: Machined 6-Fin Heatsink (HS1)
    const hsBaseGeo = new THREE.BoxGeometry(0.42, 0.06, 0.72);
    const hsBase = new THREE.Mesh(hsBaseGeo, heatsinkMat);
    hsBase.position.set(-1.14, 0.09, -0.04);
    pcbGroup.add(hsBase);

    const hsFinGeo = new THREE.BoxGeometry(0.4, 0.24, 0.036);
    for (let f = 0; f < 6; f++) {
      const fin = new THREE.Mesh(hsFinGeo, heatsinkMat);
      fin.position.set(-1.14, 0.22, -0.32 + f * 0.112);
      pcbGroup.add(fin);
    }

    // 5. Top-Right: 2 Cylindrical Power Capacitors (C1, C2)
    const capBodyGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.34, 24);
    const capTopGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.02, 24);
    for (const [cx, cz] of [
      [0.95, -0.68],
      [1.26, -0.68],
    ]) {
      const capBody = new THREE.Mesh(capBodyGeo, darkPackageMat);
      capBody.position.set(cx, 0.23, cz);
      const capTop = new THREE.Mesh(capTopGeo, heatsinkMat);
      capTop.position.set(cx, 0.405, cz);
      pcbGroup.add(capBody, capTop);
    }

    // 6. Bottom Edge: 2x6 Pin GPIO / Bus Header (J1)
    const headerBaseGeo = new THREE.BoxGeometry(1.1, 0.08, 0.24);
    const headerBase = new THREE.Mesh(headerBaseGeo, darkPackageMat);
    headerBase.position.set(0, 0.1, 0.9);
    pcbGroup.add(headerBase);

    const headerPinGeo = new THREE.BoxGeometry(0.032, 0.2, 0.032);
    for (let col = 0; col < 6; col++) {
      for (let row = 0; row < 2; row++) {
        const hp = new THREE.Mesh(headerPinGeo, goldPinMat);
        hp.position.set(-0.42 + col * 0.168, 0.18, 0.85 + row * 0.1);
        pcbGroup.add(hp);
      }
    }

    // 7. Crystal Oscillator (Y1) + SMD Components
    const crystalGeo = new THREE.BoxGeometry(0.28, 0.075, 0.14);
    const crystalMesh = new THREE.Mesh(crystalGeo, heatsinkMat);
    crystalMesh.position.set(1.04, 0.098, 0.24);
    pcbGroup.add(crystalMesh);

    const smdBodyGeo = new THREE.BoxGeometry(0.11, 0.04, 0.06);
    const smdCapGeo = new THREE.BoxGeometry(0.03, 0.042, 0.062);
    const smdPositions: Array<[number, number, number]> = [
      [0.92, 0.62, 0],
      [1.12, 0.62, 0],
      [-0.86, 0.68, Math.PI / 2],
      [-1.08, 0.68, Math.PI / 2],
      [0.74, -0.32, 0],
    ];
    for (const [sx, sz, rotY] of smdPositions) {
      const smdGroup = new THREE.Group();
      smdGroup.position.set(sx, 0.08, sz);
      smdGroup.rotation.y = rotY;
      const body = new THREE.Mesh(smdBodyGeo, darkPackageMat);
      const capL = new THREE.Mesh(smdCapGeo, heatsinkMat);
      capL.position.x = -0.055;
      const capR = new THREE.Mesh(smdCapGeo, heatsinkMat);
      capR.position.x = 0.055;
      smdGroup.add(body, capL, capR);
      pcbGroup.add(smdGroup);
    }

    // 8. Status SMD LEDs (PWR amber + RUN/TX emerald)
    const ledBaseGeo = new THREE.BoxGeometry(0.09, 0.04, 0.06);
    const pwrLedMat = new THREE.MeshBasicMaterial({ color: 0xf6ad55 });
    const runLedMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });

    const pwrLed = new THREE.Mesh(ledBaseGeo, pwrLedMat);
    pwrLed.position.set(-1.14, 0.085, -0.82);
    const runLed = new THREE.Mesh(ledBaseGeo, runLedMat);
    runLed.position.set(-0.92, 0.085, -0.82);
    pcbGroup.add(pwrLed, runLed);

    // 9. Discreet Torque Studio Orbital Ring around the module
    const orbitRingGeo = new THREE.TorusGeometry(2.26, 0.009, 12, 120);
    const orbitRingMat = new THREE.MeshStandardMaterial({
      color: 0xe2c08a,
      metalness: 0.9,
      roughness: 0.22,
      transparent: true,
      opacity: 0.55,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI / 2;
    assembly.add(orbitRing);

    const applyMaterial = (idx: number) => {
      const safeIdx =
        ((idx % HERO_MATERIALS.length) + HERO_MATERIALS.length) %
        HERO_MATERIALS.length;
      const matId = HERO_MATERIALS[safeIdx].id;
      boardMesh.material = pcbMaterials[safeIdx];
      boardWireMesh.visible = matId === 'carbon';

      if (matId === 'steel') {
        traceMetalMat.color.setHex(0xcbd5e1);
        traceMetalMat.emissive.setHex(0x334155);
        goldPinMat.color.setHex(0xe2e8f0);
        heatsinkMat.color.setHex(0xcbd5e1);
      } else {
        traceMetalMat.color.setHex(0xd57a2a);
        traceMetalMat.emissive.setHex(0xc66320);
        goldPinMat.color.setHex(0xe2c08a);
        heatsinkMat.color.setHex(0x8c95a2);
      }
    };

    applyMaterialCallbackRef.current = applyMaterial;
    applyMaterial(interactionRef.current.activeMaterialIndex);

    const updateSize = () => {
      if (!renderer || !container) return;
      const rect = container.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setUseFallback(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    let rafId = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    const animate = (now: number) => {
      if (!renderer) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      const st = interactionRef.current;
      if (!st.isDragging) {
        st.rotY += st.velY;
        st.rotX += st.velX;
        st.velX *= 0.93;
        st.velY *= 0.93;

        if (!prefersReducedMotion) {
          st.rotY += dt * 0.22;
          st.rotX += (0.54 - st.rotX) * 0.008;
        }
      }

      st.rotX = Math.max(-1.25, Math.min(1.25, st.rotX));

      assembly.rotation.x = st.rotX;
      assembly.rotation.y = st.rotY;

      if (!prefersReducedMotion) {
        orbitRing.rotation.z = elapsed * 0.14;
        // Blink TX/RUN LED smoothly
        const blink = 0.45 + 0.55 * Math.abs(Math.sin(elapsed * 3.4));
        runLedMat.color.setRGB(0.2 * blink, 0.85 * blink, 0.6 * blink);

        // Animate signal pulses along copper traces
        for (const p of pulseMeshes) {
          const [sx, sz] = samplePolyline(
            p.trace.points,
            elapsed * p.trace.speed + p.trace.phase
          );
          p.mesh.position.set(sx, 0.082, sz);
        }
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      applyMaterialCallbackRef.current = null;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      disposeObjectTree(scene);
      for (const m of pcbMaterials) m.dispose();
      traceMetalMat.dispose();
      goldPinMat.dispose();
      heatsinkMat.dispose();
      darkPackageMat.dispose();
      silkOverlayMat.dispose();
      chipTopMat.dispose();
      wireframeMat.dispose();
      amberPulseMat.dispose();
      emeraldPulseMat.dispose();
      pwrLedMat.dispose();
      runLedMat.dispose();
      orbitRingMat.dispose();
      chipTexture?.dispose();
      pcbSilkTexture?.dispose();
      envTarget?.dispose();
      renderer?.dispose();
    };
  }, [useFallback]);

  // Canvas 2D Fallback loop when WebGL is unavailable or lost
  useEffect(() => {
    if (!useFallback) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 320;
    let height = 320;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(container);

    let rafId = 0;
    let lastTime = performance.now();
    const startTime = lastTime;

    const renderLoop = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = (now - startTime) / 1000;

      const st = interactionRef.current;
      if (!st.isDragging) {
        st.rotY += st.velY;
        st.rotX += st.velX;
        st.velX *= 0.93;
        st.velY *= 0.93;
        if (!prefersReducedMotion) {
          st.rotY += dt * 0.22;
        }
      }
      st.rotX = Math.max(-1.25, Math.min(1.25, st.rotX));

      render2DFallbackFrame(
        ctx,
        width,
        height,
        st,
        prefersReducedMotion ? 0 : elapsed
      );
      rafId = window.requestAnimationFrame(renderLoop);
    };

    rafId = window.requestAnimationFrame(renderLoop);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, [useFallback]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const st = interactionRef.current;
    st.isDragging = true;
    st.pointerId = e.pointerId;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.totalTravel = 0;
    st.velX = 0;
    st.velY = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = interactionRef.current;
    if (!st.isDragging || st.pointerId !== e.pointerId) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.totalTravel += Math.hypot(dx, dy);

    const sensitivity = 0.0075;
    st.rotY += dx * sensitivity;
    st.rotX += dy * sensitivity;
    st.velY = dx * sensitivity * 0.45;
    st.velX = dy * sensitivity * 0.45;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = interactionRef.current;
    if (!st.isDragging || st.pointerId !== e.pointerId) return;
    st.isDragging = false;
    st.pointerId = null;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (st.totalTravel < 6) {
      cycleMaterial();
    }
  };

  const handlePointerCancel = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = interactionRef.current;
    if (st.pointerId === e.pointerId) {
      st.isDragging = false;
      st.pointerId = null;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      cycleMaterial();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      interactionRef.current.velY += 0.04;
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      interactionRef.current.velY -= 0.04;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      interactionRef.current.velX -= 0.03;
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      interactionRef.current.velX += 0.03;
    }
  };

  const activeMaterial = HERO_MATERIALS[activeIdx] ?? HERO_MATERIALS[0];

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label={`Carte électronique embarquée 3D "DY · GEII" — Finition active : ${activeMaterial.name}. Glisser ou utiliser les flèches pour tourner, cliquer ou appuyer sur Entrée pour changer de matériau.`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerCancel}
      onKeyDown={handleKeyDown}
      className={`group relative select-none touch-none cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e2c08a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#070504] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full opacity-80 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 50%, ${activeMaterial.accent}24 0%, rgba(198, 99, 32, 0.08) 45%, rgba(7, 5, 4, 0) 74%)`,
        }}
      />

      <canvas
        ref={canvasRef}
        className="relative z-10 block h-full w-full"
        aria-hidden="true"
      />

      {useFallback && (
        <span className="pointer-events-none absolute right-3 top-3 z-20 rounded-full border border-white/15 bg-black/50 px-2.5 py-0.5 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-[#bcb6ad]">
          Mode 2D Vectoriel
        </span>
      )}
    </div>
  );
};
