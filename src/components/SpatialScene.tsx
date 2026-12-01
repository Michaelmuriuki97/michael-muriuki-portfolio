import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Language } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export interface OpportunityHub {
  id: string;
  country: string;
  city: string;
  region: string;
  opportunities: Record<Language, string>;
  lat: number;
  lng: number;
  isOrigin?: boolean;
}

export const GLOBAL_OPPORTUNITY_HUBS: OpportunityHub[] = [
  {
    id: 'kenya',
    country: 'Kenya',
    city: 'Nairobi',
    region: 'East Africa',
    opportunities: {
      en: 'Origin Hub · HealthTech, Engineering & Global Bridge',
      sw: 'Kituo Kikuu · HealthTech, Uhandisi na Daraja la Fursa',
      fr: "Pôle d'Origine · HealthTech, Ingénierie et Passerelle Mondiale",
      es: 'Centro de Origen · HealthTech, Ingeniería y Puente Global',
    },
    lat: -1.2921,
    lng: 36.8219,
    isOrigin: true,
  },
  {
    id: 'uk',
    country: 'United Kingdom',
    city: 'London',
    region: 'Europe',
    opportunities: {
      en: 'Scholarships, Fellowships & Clinical Research',
      sw: 'Udhamini wa Masomo na Utafiti wa Kliniki',
      fr: 'Bourses, Programmes de Recherche et Études Cliniques',
      es: 'Becas, Programas de Investigación y Estudios Clínicos',
    },
    lat: 51.5074,
    lng: -0.1278,
  },
  {
    id: 'germany',
    country: 'Germany',
    city: 'Berlin',
    region: 'Europe',
    opportunities: {
      en: 'DAAD Grants, Biotech & Software Engineering',
      sw: 'Ruzuku za DAAD, Teknolojia na Uhandisi',
      fr: 'Bourses DAAD, Biotechnologie et Génie Logiciel',
      es: 'Subvenciones DAAD, Biotecnología e Ingeniería de Software',
    },
    lat: 52.52,
    lng: 13.405,
  },
  {
    id: 'switzerland',
    country: 'Switzerland',
    city: 'Geneva',
    region: 'Europe',
    opportunities: {
      en: 'Global Health Policy & Pharmaceutical Systems',
      sw: 'Sera za Afya Duniani na Mifumo ya Dawa',
      fr: 'Politique de Santé Mondiale et Systèmes Pharmaceutiques',
      es: 'Política de Salud Global y Sistemas Farmacéuticos',
    },
    lat: 46.2044,
    lng: 6.1432,
  },
  {
    id: 'france',
    country: 'France',
    city: 'Paris',
    region: 'Europe',
    opportunities: {
      en: 'International Research & AI Fellowships',
      sw: 'Utafiti wa Kimataifa na Ushirika wa AI',
      fr: 'Recherche Internationale et Bourses en IA',
      es: 'Investigación Internacional y Becas en IA',
    },
    lat: 48.8566,
    lng: 2.3522,
  },
  {
    id: 'netherlands',
    country: 'Netherlands',
    city: 'Amsterdam',
    region: 'Europe',
    opportunities: {
      en: 'Digital Platforms & European Tech Careers',
      sw: 'Majukwaa ya Kidijitali na Ajira za Teknolojia',
      fr: 'Plateformes Numériques et Carrières Tech Européennes',
      es: 'Plataformas Digitales y Carreras Tech en Europa',
    },
    lat: 52.3676,
    lng: 4.9041,
  },
  {
    id: 'sweden',
    country: 'Sweden',
    city: 'Stockholm',
    region: 'Europe',
    opportunities: {
      en: 'Nordic Innovation Grants & CleanTech',
      sw: 'Ruzuku za Ubunifu na Teknolojia Endelevu',
      fr: "Subventions d'Innovation Nordique et CleanTech",
      es: 'Subvenciones de Innovación Nórdica y CleanTech',
    },
    lat: 59.3293,
    lng: 18.0686,
  },
  {
    id: 'usa',
    country: 'United States',
    city: 'Boston',
    region: 'North America',
    opportunities: {
      en: 'Venture Grants, AI Labs & Graduate Pathways',
      sw: 'Ruzuku za Ubunifu, Maabara za AI na Masomo',
      fr: 'Financements, Laboratoires IA et Parcours Universitaires',
      es: 'Subvenciones, Laboratorios de IA y Posgrados',
    },
    lat: 42.3601,
    lng: -71.0589,
  },
  {
    id: 'canada',
    country: 'Canada',
    city: 'Toronto',
    region: 'North America',
    opportunities: {
      en: 'AI Fellowships, Health Informatics & Careers',
      sw: 'Ushirika wa AI, Sayansi ya Afya na Ajira',
      fr: 'Bourses en IA, Informatique de Santé et Carrières',
      es: 'Becas de IA, Informática de Salud y Carreras',
    },
    lat: 43.6532,
    lng: -79.3832,
  },
  {
    id: 'brazil',
    country: 'Brazil',
    city: 'São Paulo',
    region: 'South America',
    opportunities: {
      en: 'Emerging Tech, Exchange & Impact Funding',
      sw: 'Teknolojia Mpya, Mabadilishano na Ruzuku',
      fr: "Technologies Émergentes, Échanges et Fonds d'Impact",
      es: 'Tecnología Emergente, Intercambios y Fondos de Impacto',
    },
    lat: -23.5505,
    lng: -46.6333,
  },
  {
    id: 'ghana',
    country: 'Ghana',
    city: 'Accra',
    region: 'West Africa',
    opportunities: {
      en: 'Pan-African Youth Innovation & Scholarships',
      sw: 'Ubunifu wa Vijana Afrika na Udhamini',
      fr: 'Innovation Jeunesse Panafricaine et Bourses',
      es: 'Innovación Juvenil Panafricana y Becas',
    },
    lat: 5.6037,
    lng: -0.187,
  },
  {
    id: 'rwanda',
    country: 'Rwanda',
    city: 'Kigali',
    region: 'East Africa',
    opportunities: {
      en: 'Regional HealthTech & Digital Transformation',
      sw: 'HealthTech ya Kikanda na Mageuzi ya Kidijitali',
      fr: 'HealthTech Régionale et Transformation Numérique',
      es: 'HealthTech Regional y Transformación Digital',
    },
    lat: -1.9403,
    lng: 29.8739,
  },
  {
    id: 'south-africa',
    country: 'South Africa',
    city: 'Cape Town',
    region: 'Southern Africa',
    opportunities: {
      en: 'Clinical Pharmacology & Software Ecosystems',
      sw: 'Famasia ya Kliniki na Mifumo ya Programu',
      fr: 'Pharmacologie Clinique et Écosystèmes Logiciels',
      es: 'Farmacología Clínica y Ecosistemas de Software',
    },
    lat: -33.9249,
    lng: 18.4241,
  },
  {
    id: 'egypt',
    country: 'Egypt',
    city: 'Cairo',
    region: 'North Africa',
    opportunities: {
      en: 'MENA Research Grants & Engineering Exchanges',
      sw: 'Ruzuku za Utafiti MENA na Mabadilishano',
      fr: 'Subventions de Recherche MENA et Échanges Techniques',
      es: 'Subvenciones de Investigación MENA e Intercambios',
    },
    lat: 30.0444,
    lng: 31.2357,
  },
  {
    id: 'uae',
    country: 'UAE',
    city: 'Dubai',
    region: 'Middle East',
    opportunities: {
      en: 'Global Entrepreneurship & Venture Programs',
      sw: 'Ujasiriamali wa Kimataifa na Mipango ya Mitaji',
      fr: 'Entrepreneuriat Mondial et Programmes de Capital-Risque',
      es: 'Emprendimiento Global y Programas de Capital',
    },
    lat: 25.2048,
    lng: 55.2708,
  },
  {
    id: 'india',
    country: 'India',
    city: 'Bengaluru',
    region: 'South Asia',
    opportunities: {
      en: 'Software Engineering, Pharma & AI Collaborations',
      sw: 'Uhandisi wa Programu, Dawa na Ushirikiano wa AI',
      fr: 'Génie Logiciel, Pharmacie et Collaborations IA',
      es: 'Ingeniería de Software, Farmacia y Colaboraciones IA',
    },
    lat: 12.9716,
    lng: 77.5946,
  },
  {
    id: 'singapore',
    country: 'Singapore',
    city: 'Singapore',
    region: 'Southeast Asia',
    opportunities: {
      en: 'APAC Research Grants & Tech Internships',
      sw: 'Ruzuku za Utafiti APAC na Mafunzo ya Teknolojia',
      fr: 'Bourses de Recherche APAC et Stages Tech',
      es: 'Subvenciones de Investigación APAC y Pasantías Tech',
    },
    lat: 1.3521,
    lng: 103.8198,
  },
  {
    id: 'china',
    country: 'China',
    city: 'Shanghai',
    region: 'East Asia',
    opportunities: {
      en: 'International Scholarships & Life Sciences',
      sw: 'Udhamini wa Kimataifa na Sayansi ya Maisha',
      fr: 'Bourses Internationales et Sciences de la Vie',
      es: 'Becas Internacionales y Ciencias de la Vida',
    },
    lat: 31.2304,
    lng: 121.4737,
  },
  {
    id: 'japan',
    country: 'Japan',
    city: 'Tokyo',
    region: 'East Asia',
    opportunities: {
      en: 'MEXT Fellowships, MedTech & Automation',
      sw: 'Ushirika wa MEXT, MedTech na Uotomatishaji',
      fr: 'Bourses MEXT, MedTech et Automatisation',
      es: 'Becas MEXT, MedTech y Automatización',
    },
    lat: 35.6762,
    lng: 139.6503,
  },
  {
    id: 'australia',
    country: 'Australia',
    city: 'Sydney',
    region: 'Oceania',
    opportunities: {
      en: 'University Scholarships & Healthcare Careers',
      sw: 'Udhamini wa Vyuo Vikuu na Ajira za Afya',
      fr: 'Bourses Universitaires et Carrières en Santé',
      es: 'Becas Universitarias y Carreras en Salud',
    },
    lat: -33.8688,
    lng: 151.2093,
  },
];

// Simplified world continent + major landmass coordinates [lng, lat] for crisp procedural globe rendering
const LANDMASS_POLYGONS: [number, number][][] = [
  // North America
  [
    [-168, 65], [-160, 71], [-140, 70], [-125, 71], [-110, 73], [-95, 74],
    [-82, 70], [-65, 62], [-55, 52], [-66, 44], [-75, 35], [-81, 25],
    [-88, 21], [-97, 26], [-96, 18], [-84, 10], [-78, 8], [-85, 11],
    [-94, 15], [-105, 20], [-112, 28], [-117, 32], [-124, 40], [-125, 49],
    [-136, 58], [-152, 60], [-165, 61],
  ],
  // Greenland
  [
    [-56, 60], [-44, 60], [-32, 68], [-20, 76], [-28, 82], [-50, 82],
    [-68, 77], [-60, 68],
  ],
  // South America
  [
    [-78, 9], [-71, 12], [-62, 10], [-50, 1], [-35, -6], [-38, -14],
    [-40, -22], [-48, -28], [-54, -34], [-62, -41], [-67, -50], [-70, -55],
    [-75, -50], [-73, -38], [-70, -18], [-78, -12], [-81, -4],
  ],
  // Europe (mainland + Iberia + Italy + Balkans + Scandinavia)
  [
    [-9, 37], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [8, 57],
    [11, 58], [5, 61], [14, 68], [26, 71], [32, 69], [30, 60], [21, 60],
    [18, 55], [24, 56], [28, 59], [36, 55], [40, 46], [30, 46], [28, 41],
    [23, 38], [19, 40], [16, 38], [13, 44], [9, 44], [3, 42], [-2, 36],
  ],
  // UK & Ireland
  [
    [-6, 50], [1, 51], [1, 54], [-2, 58], [-6, 58], [-5, 53],
  ],
  [
    [-10, 51], [-6, 52], [-6, 55], [-10, 54],
  ],
  // Africa
  [
    [-17, 15], [-16, 22], [-10, 31], [-5, 36], [10, 37], [12, 33], [24, 32],
    [32, 31], [35, 26], [42, 12], [51, 12], [49, 5], [41, -2], [40, -11],
    [35, -24], [28, -33], [19, -35], [15, -26], [12, -14], [12, -4],
    [9, 4], [2, 6], [-8, 5], [-15, 11],
  ],
  // Madagascar
  [
    [44, -25], [47, -25], [50, -15], [49, -12], [44, -18],
  ],
  // Asia + Middle East + India + Southeast Asia + Siberia
  [
    [27, 41], [35, 37], [35, 31], [43, 13], [54, 17], [59, 22], [52, 25],
    [49, 30], [58, 25], [67, 24], [73, 18], [77, 8], [82, 16], [89, 22],
    [94, 18], [98, 12], [103, 2], [105, 10], [109, 15], [107, 21], [116, 22],
    [121, 25], [122, 32], [118, 39], [125, 40], [129, 35], [131, 42],
    [140, 52], [142, 61], [158, 53], [163, 60], [178, 66], [168, 70],
    [140, 73], [105, 77], [78, 73], [60, 70], [42, 68], [32, 68], [32, 56],
    [38, 46], [42, 42],
  ],
  // Japan
  [
    [130, 32], [136, 34], [140, 36], [142, 41], [145, 44], [141, 45],
    [139, 39], [134, 35],
  ],
  // Indonesia / Borneo / Sumatra / Java
  [
    [95, 5], [104, 0], [106, -6], [100, -3],
  ],
  [
    [106, -6], [114, -8], [114, -7], [106, -5],
  ],
  [
    [109, -3], [118, -3], [118, 5], [114, 6], [109, 1],
  ],
  // Philippines
  [
    [120, 12], [123, 14], [122, 18], [120, 17],
  ],
  // Papua New Guinea
  [
    [132, -2], [142, -3], [150, -9], [144, -8], [135, -5],
  ],
  // Australia
  [
    [114, -22], [122, -16], [131, -12], [137, -15], [142, -11], [146, -18],
    [153, -27], [150, -37], [142, -38], [134, -33], [125, -34], [115, -34],
  ],
  // New Zealand
  [
    [167, -46], [173, -41], [178, -38], [175, -35], [171, -43],
  ],
];

// Dedicated Kenya highlight outline [lng, lat]
const KENYA_POLYGON: [number, number][] = [
  [34.0, 4.2],
  [35.8, 4.6],
  [39.0, 3.9],
  [41.8, 3.9],
  [41.0, 1.0],
  [41.5, -1.7],
  [39.2, -4.6],
  [37.6, -3.5],
  [34.1, -1.0],
  [34.6, 1.0],
];

function latLngToVector3(lat: number, lng: number, radius: number, out = new THREE.Vector3()): THREE.Vector3 {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lng + 180);
  out.set(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
  return out;
}

function createGlobeTextures(maxAnisotropy: number, compact = false) {
  const width = compact ? 1024 : 2048;
  const height = compact ? 512 : 1024;

  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = width;
  colorCanvas.height = height;
  const ctx = colorCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Deep obsidian + burgundy-tinted ocean base
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  oceanGrad.addColorStop(0, '#090910');
  oceanGrad.addColorStop(0.5, '#0D0C16');
  oceanGrad.addColorStop(1, '#08080E');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  bCtx.fillStyle = '#181818';
  bCtx.fillRect(0, 0, width, height);

  // Subtle longitude/latitude graticule lines
  ctx.strokeStyle = 'rgba(217, 217, 224, 0.055)';
  ctx.lineWidth = 1;
  for (let lng = -165; lng <= 180; lng += 15) {
    const x = ((lng + 180) / 360) * width;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, height);
    ctx.stroke();
  }
  for (let lat = -75; lat <= 75; lat += 15) {
    const y = ((90 - lat) / 180) * height;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }
  // Equator subtle violet accent
  ctx.strokeStyle = 'rgba(128, 99, 181, 0.16)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, height / 2);
  ctx.lineTo(width, height / 2);
  ctx.stroke();

  const drawPolygon = (
    targetCtx: CanvasRenderingContext2D,
    poly: [number, number][],
  ) => {
    targetCtx.beginPath();
    poly.forEach(([lng, lat], i) => {
      const x = ((lng + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      if (i === 0) targetCtx.moveTo(x, y);
      else targetCtx.lineTo(x, y);
    });
    targetCtx.closePath();
  };

  // Draw continents in slate-silver / subtle violet relief
  LANDMASS_POLYGONS.forEach((poly) => {
    drawPolygon(ctx, poly);
    ctx.fillStyle = '#232030';
    ctx.fill();
    ctx.strokeStyle = 'rgba(196, 186, 224, 0.34)';
    ctx.lineWidth = 2;
    ctx.stroke();

    drawPolygon(bCtx, poly);
    bCtx.fillStyle = '#8A8A8A';
    bCtx.fill();
  });

  // Subtle dotted grid texture across landmasses for spatial tech precision
  ctx.save();
  ctx.beginPath();
  LANDMASS_POLYGONS.forEach((poly) => {
    poly.forEach(([lng, lat], i) => {
      const x = ((lng + 180) / 360) * width;
      const y = ((90 - lat) / 180) * height;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
  });
  ctx.clip();
  ctx.fillStyle = 'rgba(217, 217, 224, 0.14)';
  const gridStep = compact ? 10 : 12;
  const dotSize = compact ? 1.5 : 2;
  for (let gx = 0; gx < width; gx += gridStep) {
    for (let gy = 0; gy < height; gy += gridStep) {
      ctx.fillRect(gx, gy, dotSize, dotSize);
    }
  }
  ctx.restore();

  // Highlight Kenya distinctly on East Africa in glowing deep burgundy + silver outline
  drawPolygon(ctx, KENYA_POLYGON);
  ctx.fillStyle = '#7A1236';
  ctx.fill();
  ctx.strokeStyle = '#F5E8EE';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Soft Kenya radial glow on surface
  const kx = ((36.8219 + 180) / 360) * width;
  const ky = ((90 - -1.2921) / 180) * height;
  const kenyaGlow = ctx.createRadialGradient(kx, ky, 4, kx, ky, 68);
  kenyaGlow.addColorStop(0, 'rgba(244, 162, 184, 0.45)');
  kenyaGlow.addColorStop(0.45, 'rgba(128, 99, 181, 0.22)');
  kenyaGlow.addColorStop(1, 'rgba(128, 99, 181, 0)');
  ctx.fillStyle = kenyaGlow;
  ctx.beginPath();
  ctx.arc(kx, ky, 68, 0, Math.PI * 2);
  ctx.fill();

  const colorTexture = new THREE.CanvasTexture(colorCanvas);
  colorTexture.colorSpace = THREE.SRGBColorSpace;
  colorTexture.anisotropy = maxAnisotropy;

  const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
  bumpTexture.anisotropy = maxAnisotropy;

  return { colorTexture, bumpTexture };
}

interface SpatialSceneProps {
  selectedHubId?: string | null;
  focusKenyaSignal?: number;
  onSelectHub?: (hub: OpportunityHub) => void;
  containerClassName?: string;
}

// Pre-allocated math helpers outside render loop (zero GC)
const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _up = new THREE.Vector3(0, 1, 0);
const _rayMouse = new THREE.Vector2();

export function SpatialScene({
  selectedHubId = null,
  focusKenyaSignal = 0,
  onSelectHub,
  containerClassName = 'relative h-full w-full min-h-[268px] sm:min-h-[345px] lg:min-h-[380px]',
}: SpatialSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const onSelectHubRef = useRef(onSelectHub);
  onSelectHubRef.current = onSelectHub;

  const selectedHubRef = useRef(selectedHubId);
  selectedHubRef.current = selectedHubId;

  // Compute rotation angles needed to center Nairobi, Kenya (lat -1.29, lng 36.82) toward camera (+Z)
  const kenyaTarget = useRef({
    rotY: -THREE.MathUtils.degToRad(36.8219 + 90),
    rotX: THREE.MathUtils.degToRad(6),
  });

  const userSpinRef = useRef({
    rotY: kenyaTarget.current.rotY,
    rotX: kenyaTarget.current.rotX,
    targetRotY: kenyaTarget.current.rotY,
    targetRotX: kenyaTarget.current.rotX,
    isDragging: false,
    autoSpinActive: true,
    lastPointerX: 0,
    lastPointerY: 0,
    dragDistance: 0,
  });

  useEffect(() => {
    if (focusKenyaSignal > 0) {
      userSpinRef.current.autoSpinActive = false;
      // Compute nearest equivalent rotY modulo 2*PI so globe smoothly takes shortest path to Kenya
      const current = userSpinRef.current.rotY;
      const base = kenyaTarget.current.rotY;
      const tau = Math.PI * 2;
      const delta = ((((base - current) % tau) + tau * 1.5) % tau) - Math.PI;
      userSpinRef.current.targetRotY = current + delta;
      userSpinRef.current.targetRotX = kenyaTarget.current.rotX;
    }
  }, [focusKenyaSignal]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probeCanvas = document.createElement('canvas');
        const gl = probeCanvas.getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const isCompactViewport =
      window.innerWidth < 768 ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl && !isCompactViewport,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio, isCompactViewport ? 1.35 : 2),
    );
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);

    const canvas = renderer.domElement;
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    canvas.style.touchAction = 'pan-y';
    canvas.style.cursor = 'grab';
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x09090d, 0.035);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    const disposables: { dispose: () => void }[] = [];

    if (!isCompactViewport) {
      const pmremGenerator = new THREE.PMREMGenerator(renderer);
      const roomEnv = new RoomEnvironment();
      const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
      scene.environment = envTarget.texture;
      roomEnv.dispose();
      pmremGenerator.dispose();
      disposables.push(envTarget);
    }

    const hemiLight = new THREE.HemisphereLight(
      0xd9d9e0,
      0x290813,
      isCompactViewport ? 1.35 : 1.0,
    );
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4f0, 2.3);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8063b5, 2.1);
    rimLight.position.set(-6, -2, -4);
    scene.add(rimLight);

    const burgundyPoint = new THREE.PointLight(0x9e1946, 4.2, 16);
    burgundyPoint.position.set(2.4, -1.6, 3.6);
    scene.add(burgundyPoint);

    const maxAnisotropy = Math.min(
      renderer.capabilities.getMaxAnisotropy(),
      isCompactViewport ? 4 : 8,
    );
    const { colorTexture, bumpTexture } = createGlobeTextures(
      maxAnisotropy,
      isCompactViewport,
    );
    disposables.push(colorTexture, bumpTexture);

    const globeRig = new THREE.Group();
    // Slight axial tilt like Earth (23.4 deg subtle lean)
    globeRig.rotation.z = THREE.MathUtils.degToRad(-10);
    scene.add(globeRig);

    const globeGroup = new THREE.Group();
    globeRig.add(globeGroup);

    const GLOBE_RADIUS = 1.98;

    // 1. Core Earth Sphere with procedural continent & Kenya map
    const sphereGeo = new THREE.SphereGeometry(
      GLOBE_RADIUS,
      isCompactViewport ? 44 : 64,
      isCompactViewport ? 32 : 48,
    );
    const sphereMat = new THREE.MeshStandardMaterial({
      map: colorTexture,
      bumpMap: bumpTexture,
      bumpScale: isCompactViewport ? 0.025 : 0.035,
      roughness: 0.42,
      metalness: 0.28,
    });
    const earthMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(earthMesh);
    disposables.push(sphereGeo, sphereMat);

    // 2. Translucent Atmosphere Rim Shell
    const atmoGeo = new THREE.SphereGeometry(
      GLOBE_RADIUS * 1.035,
      isCompactViewport ? 32 : 48,
      isCompactViewport ? 24 : 36,
    );
    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x8063b5,
      transparent: true,
      opacity: 0.11,
      side: THREE.BackSide,
      depthWrite: false,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    globeGroup.add(atmoMesh);
    disposables.push(atmoGeo, atmoMat);

    // 3. Outer Brushed Silver Orbital Gimbal Ring
    const gimbalGeo = new THREE.TorusGeometry(
      GLOBE_RADIUS * 1.24,
      0.014,
      isCompactViewport ? 10 : 16,
      isCompactViewport ? 72 : 120,
    );
    const gimbalMat = isCompactViewport
      ? new THREE.MeshStandardMaterial({
          color: 0xd9d9e0,
          roughness: 0.28,
          metalness: 0.82,
          transparent: true,
          opacity: 0.52,
        })
      : new THREE.MeshPhysicalMaterial({
          color: 0xd9d9e0,
          roughness: 0.25,
          metalness: 0.9,
          clearcoat: 0.5,
          transparent: true,
          opacity: 0.55,
        });
    const gimbalRing = new THREE.Mesh(gimbalGeo, gimbalMat);
    gimbalRing.rotation.x = Math.PI * 0.44;
    gimbalRing.rotation.y = Math.PI * 0.12;
    globeRig.add(gimbalRing);
    disposables.push(gimbalGeo, gimbalMat);

    // 3b. Fine Secondary Violet Orbital Meridian Ring
    const secondaryRingGeo = new THREE.TorusGeometry(
      GLOBE_RADIUS * 1.15,
      0.008,
      isCompactViewport ? 8 : 12,
      isCompactViewport ? 64 : 108,
    );
    const secondaryRingMat = new THREE.MeshBasicMaterial({
      color: 0x8063b5,
      transparent: true,
      opacity: 0.28,
    });
    const secondaryRing = new THREE.Mesh(secondaryRingGeo, secondaryRingMat);
    secondaryRing.rotation.x = -Math.PI * 0.36;
    secondaryRing.rotation.y = -Math.PI * 0.24;
    globeRig.add(secondaryRing);
    disposables.push(secondaryRingGeo, secondaryRingMat);

    // 4. Country Opportunity Markers + Kenya Origin Beacon
    const markerGeo = new THREE.SphereGeometry(0.045, 16, 16);
    const kenyaMarkerGeo = new THREE.SphereGeometry(0.072, 20, 20);
    const hitGeo = new THREE.SphereGeometry(0.13, 10, 10);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });
    const ringGeo = new THREE.RingGeometry(0.065, 0.095, 24);
    const kenyaRingGeo = new THREE.RingGeometry(0.11, 0.155, 28);

    const standardMarkerMat = new THREE.MeshStandardMaterial({
      color: 0xd9d9e0,
      emissive: 0x8063b5,
      emissiveIntensity: 0.9,
      roughness: 0.2,
      metalness: 0.4,
    });
    const activeMarkerMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xc97cff,
      emissiveIntensity: 1.5,
      roughness: 0.15,
      metalness: 0.3,
    });
    const kenyaMarkerMat = new THREE.MeshStandardMaterial({
      color: 0xffe4ec,
      emissive: 0xc81d4e,
      emissiveIntensity: 1.7,
      roughness: 0.15,
      metalness: 0.25,
    });
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x8063b5,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.65,
    });
    const kenyaRingMat = new THREE.MeshBasicMaterial({
      color: 0xf4a2b8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });

    disposables.push(
      markerGeo,
      kenyaMarkerGeo,
      hitGeo,
      hitMat,
      ringGeo,
      kenyaRingGeo,
      standardMarkerMat,
      activeMarkerMat,
      kenyaMarkerMat,
      ringMat,
      kenyaRingMat,
    );

    const clickableTargets: THREE.Mesh[] = [];
    const markerById = new Map<string, { mesh: THREE.Mesh; isOrigin: boolean }>();
    const kenyaRingMeshes: THREE.Mesh[] = [];

    GLOBAL_OPPORTUNITY_HUBS.forEach((hub) => {
      const pos = latLngToVector3(hub.lat, hub.lng, GLOBE_RADIUS + 0.018);
      const normal = pos.clone().normalize();

      const marker = new THREE.Mesh(
        hub.isOrigin ? kenyaMarkerGeo : markerGeo,
        hub.isOrigin ? kenyaMarkerMat : standardMarkerMat,
      );
      marker.position.copy(pos);
      globeGroup.add(marker);
      markerById.set(hub.id, { mesh: marker, isOrigin: Boolean(hub.isOrigin) });

      const halo = new THREE.Mesh(
        hub.isOrigin ? kenyaRingGeo : ringGeo,
        hub.isOrigin ? kenyaRingMat : ringMat,
      );
      halo.position.copy(normal).multiplyScalar(GLOBE_RADIUS + 0.008);
      halo.quaternion.setFromUnitVectors(_up, normal);
      // Orient ring tangent to globe surface (RingGeometry lies on XY plane -> normal +Z)
      halo.lookAt(normal.clone().multiplyScalar(GLOBE_RADIUS + 2));
      globeGroup.add(halo);
      if (hub.isOrigin) {
        kenyaRingMeshes.push(halo);
      }

      const hitProxy = new THREE.Mesh(hitGeo, hitMat);
      hitProxy.position.copy(pos);
      hitProxy.userData.hub = hub;
      globeGroup.add(hitProxy);
      clickableTargets.push(hitProxy);
    });

    // 5. Great-Circle Opportunity Arcs radiating from Nairobi, Kenya to global regions
    const kenyaPos = latLngToVector3(-1.2921, 36.8219, GLOBE_RADIUS + 0.02);
    const arcTargetIds = [
      'uk',
      'germany',
      'usa',
      'canada',
      'brazil',
      'ghana',
      'south-africa',
      'uae',
      'india',
      'singapore',
      'japan',
      'australia',
    ];

    const arcMat = new THREE.MeshBasicMaterial({
      color: 0x9b7bd4,
      transparent: true,
      opacity: 0.44,
    });
    const pulseGeo = new THREE.SphereGeometry(0.026, 10, 10);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xf7dbe4,
    });
    disposables.push(arcMat, pulseGeo, pulseMat);

    const arcCurves: { curve: THREE.QuadraticBezierCurve3; phase: number; speed: number }[] = [];
    const pulseMeshes: THREE.Mesh[] = [];

    arcTargetIds.forEach((targetId, idx) => {
      const targetHub = GLOBAL_OPPORTUNITY_HUBS.find((h) => h.id === targetId);
      if (!targetHub) return;

      latLngToVector3(targetHub.lat, targetHub.lng, GLOBE_RADIUS + 0.02, _vecB);
      const dist = kenyaPos.distanceTo(_vecB);
      _mid
        .copy(kenyaPos)
        .add(_vecB)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(GLOBE_RADIUS + 0.22 + dist * 0.24);

      const curve = new THREE.QuadraticBezierCurve3(
        kenyaPos.clone(),
        _mid.clone(),
        _vecB.clone(),
      );
      const tubeGeo = new THREE.TubeGeometry(curve, 36, 0.0085, 6, false);
      const tubeMesh = new THREE.Mesh(tubeGeo, arcMat);
      globeGroup.add(tubeMesh);
      disposables.push(tubeGeo);

      const pulse = new THREE.Mesh(pulseGeo, pulseMat);
      globeGroup.add(pulse);
      pulseMeshes.push(pulse);
      arcCurves.push({
        curve,
        phase: idx / arcTargetIds.length,
        speed: 0.22 + (idx % 3) * 0.04,
      });
    });

    // 6. Subtle ambient starfield backdrop points around the globe
    const starCount = isCompactViewport ? 48 : 110;
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i += 1) {
      const r = 4.2 + Math.random() * 2.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi) - 1.5;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0xd9d9e0,
      size: 0.032,
      transparent: true,
      opacity: 0.45,
      sizeAttenuation: true,
    });
    const stars = new THREE.Points(starGeo, starMat);
    scene.add(stars);
    disposables.push(starGeo, starMat);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const raycaster = new THREE.Raycaster();

    const pickHubAtEvent = (clientX: number, clientY: number): OpportunityHub | null => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      _rayMouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _rayMouse.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
      raycaster.setFromCamera(_rayMouse, camera);
      const hits = raycaster.intersectObjects(clickableTargets, false);
      if (hits.length > 0) {
        return (hits[0].object.userData.hub as OpportunityHub) ?? null;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      userSpinRef.current.isDragging = true;
      userSpinRef.current.autoSpinActive = false;
      userSpinRef.current.lastPointerX = e.clientX;
      userSpinRef.current.lastPointerY = e.clientY;
      userSpinRef.current.dragDistance = 0;
      canvas.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      if (userSpinRef.current.isDragging) {
        const dx = e.clientX - userSpinRef.current.lastPointerX;
        const dy = e.clientY - userSpinRef.current.lastPointerY;
        userSpinRef.current.lastPointerX = e.clientX;
        userSpinRef.current.lastPointerY = e.clientY;
        userSpinRef.current.dragDistance += Math.abs(dx) + Math.abs(dy);
        userSpinRef.current.targetRotY += dx * 0.008;
        userSpinRef.current.targetRotX = THREE.MathUtils.clamp(
          userSpinRef.current.targetRotX + dy * 0.006,
          -0.65,
          0.65,
        );
        return;
      }
      const hovered = pickHubAtEvent(e.clientX, e.clientY);
      canvas.style.cursor = hovered ? 'pointer' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!userSpinRef.current.isDragging) return;
      userSpinRef.current.isDragging = false;
      canvas.style.cursor = 'grab';
      if (userSpinRef.current.dragDistance < 8) {
        const picked = pickHubAtEvent(e.clientX, e.clientY);
        if (picked && onSelectHubRef.current) {
          onSelectHubRef.current(picked);
        }
      } else {
        // Resume gentle auto-rotation 2.5s after manual drag ends
        window.setTimeout(() => {
          if (!userSpinRef.current.isDragging) {
            userSpinRef.current.autoSpinActive = true;
          }
        }, 2500);
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('resize', onResize);
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    let frameId = 0;
    let isDisposed = false;
    let isLoopRunning = false;
    let isInViewport = true;
    let isPageVisible = typeof document !== 'undefined' ? !document.hidden : true;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed || !isInViewport || !isPageVisible) {
          if (sync) gl.deleteSync(sync);
          isLoopRunning = false;
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    const updateScene = (delta: number, elapsed: number) => {
      const spin = userSpinRef.current;
      if (spin.autoSpinActive && !spin.isDragging) {
        spin.targetRotY += delta * 0.18;
      }
      spin.rotY = THREE.MathUtils.damp(spin.rotY, spin.targetRotY, 5.5, delta);
      spin.rotX = THREE.MathUtils.damp(spin.rotX, spin.targetRotX, 5.5, delta);

      globeGroup.rotation.y = spin.rotY;
      globeGroup.rotation.x = spin.rotX;
      gimbalRing.rotation.z = elapsed * 0.12;
      secondaryRing.rotation.z = -elapsed * 0.08;

      // Update active marker highlight
      const activeId = selectedHubRef.current;
      markerById.forEach(({ mesh, isOrigin }, id) => {
        if (isOrigin) {
          mesh.material = kenyaMarkerMat;
          const pulseScale = 1 + Math.sin(elapsed * 2.6) * 0.14;
          mesh.scale.setScalar(pulseScale);
        } else if (id === activeId) {
          mesh.material = activeMarkerMat;
          mesh.scale.setScalar(1.45);
        } else {
          mesh.material = standardMarkerMat;
          mesh.scale.setScalar(1);
        }
      });

      kenyaRingMeshes.forEach((ring) => {
        const s = 1 + ((elapsed * 0.7) % 1) * 0.45;
        ring.scale.setScalar(s);
      });

      // Travel opportunity pulses outward from Kenya along great circles
      arcCurves.forEach((item, idx) => {
        const t = (elapsed * item.speed + item.phase) % 1;
        item.curve.getPoint(t, _vecA);
        pulseMeshes[idx].position.copy(_vecA);
      });
    };

    const tick = () => {
      if (isDisposed || !isInViewport || !isPageVisible) {
        isLoopRunning = false;
        return;
      }
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();
      updateScene(delta, elapsed);
      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      isLoopRunning = false;
    };

    const startLoopIfActive = () => {
      if (isDisposed || prefersReducedMotion || isLoopRunning) return;
      if (!isInViewport || !isPageVisible) return;
      clock.getDelta();
      isLoopRunning = true;
      tick();
    };

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          isInViewport = visible;
          if (prefersReducedMotion) return;
          if (visible) {
            startLoopIfActive();
          } else {
            stopLoop();
          }
        },
        { rootMargin: '120px 0px', threshold: 0.01 },
      );
      observer.observe(container);
    }

    const handleVisibilityChange = () => {
      isPageVisible = !document.hidden;
      if (prefersReducedMotion) return;
      if (isPageVisible) {
        startLoopIfActive();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (prefersReducedMotion) {
      updateScene(0.016, 0.5);
      renderer.render(scene, camera);
    } else {
      startLoopIfActive();
    }

    return () => {
      isDisposed = true;
      stopLoop();
      observer?.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, [prefersReducedMotion]);

  if (webglUnavailable) {
    return (
      <div
        className="relative flex h-full w-full min-h-[300px] items-center justify-center rounded-t-3xl bg-[#0D0D13]"
        aria-hidden="true"
      >
        <div className="h-48 w-48 rounded-full border border-[#8063B5]/35 bg-radial from-[#4A071F]/45 via-[#15151B]/70 to-transparent" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={containerClassName}
      aria-label="Interactive 3D rotating globe showing countries with global opportunities connected to Kenya"
    />
  );
}
