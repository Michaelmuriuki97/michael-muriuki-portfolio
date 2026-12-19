import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export const PORTRAIT_3D_IMAGE_SRC = '/assets/aistudio/Polish_20231116_132057461_7d094509.jpg';

// Source portrait natural aspect ratio (461x580)
const PORTRAIT_ASPECT = 461 / 580;

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function createRoundedRectPath(width: number, height: number, radius: number): THREE.Path {
  const p = new THREE.Path();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);
  p.moveTo(-hw + r, -hh);
  p.lineTo(hw - r, -hh);
  p.quadraticCurveTo(hw, -hh, hw, -hh + r);
  p.lineTo(hw, hh - r);
  p.quadraticCurveTo(hw, hh, hw - r, hh);
  p.lineTo(-hw + r, hh);
  p.quadraticCurveTo(-hw, hh, -hw, hh - r);
  p.lineTo(-hw, -hh + r);
  p.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return p;
}

function createContactShadowTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 4, half, half, half);
  grad.addColorStop(0, 'rgba(3, 2, 7, 0.78)');
  grad.addColorStop(0.36, 'rgba(14, 8, 22, 0.42)');
  grad.addColorStop(0.7, 'rgba(20, 10, 32, 0.12)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBokehSpriteTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, 'rgba(255, 240, 246, 0.95)');
  grad.addColorStop(0.35, 'rgba(183, 156, 237, 0.5)');
  grad.addColorStop(1, 'rgba(128, 99, 181, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBackplateTexture(maxAnisotropy: number) {
  const width = 512;
  const height = 644;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#12101A');
  grad.addColorStop(0.5, '#1A0A14');
  grad.addColorStop(1, '#0C0B12');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle horizontal brushed-metal lines
  ctx.strokeStyle = 'rgba(217, 217, 224, 0.035)';
  ctx.lineWidth = 1;
  for (let y = 0; y < height; y += 4) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // Border inlay
  ctx.strokeStyle = 'rgba(183, 156, 237, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  ctx.strokeStyle = 'rgba(158, 25, 70, 0.45)';
  ctx.lineWidth = 1;
  ctx.strokeRect(48, 48, width - 96, height - 96);

  // Monogram emblem
  ctx.fillStyle = '#E6E4EC';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 108px "Syne", system-ui, sans-serif';
  ctx.fillText('MM', width / 2, height / 2 - 22);

  ctx.fillStyle = 'rgba(183, 156, 237, 0.78)';
  ctx.font = '500 18px ui-monospace, monospace';
  ctx.fillText('MICHAEL MURIUKI', width / 2, height / 2 + 64);

  ctx.fillStyle = 'rgba(217, 217, 224, 0.52)';
  ctx.font = '400 14px ui-monospace, monospace';
  ctx.fillText('NAIROBI · KENYA', width / 2, height / 2 + 94);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

/**
 * Generates smooth procedural 3D relief depth, bump, and linear roughness maps
 * directly from the portrait photo so the face and burgundy sweater pop forward
 * in sculpted relief while the leafy bokeh backdrop recedes softly into the frame.
 */
function buildPortraitReliefMaps(img: HTMLImageElement, maxAnisotropy: number, compact = false) {
  const w = compact ? 160 : 240;
  const h = compact ? 200 : 300;

  const sampleCanvas = document.createElement('canvas');
  sampleCanvas.width = w;
  sampleCanvas.height = h;
  const sCtx = sampleCanvas.getContext('2d')!;
  sCtx.drawImage(img, 0, 0, w, h);
  const { data } = sCtx.getImageData(0, 0, w, h);

  const rawDepth = new Float32Array(w * h);
  const roughData = new Uint8ClampedArray(w * h * 4);
  const bumpData = new Uint8ClampedArray(w * h * 4);

  for (let y = 0; y < h; y += 1) {
    const ny = y / (h - 1); // 0 top .. 1 bottom
    for (let x = 0; x < w; x += 1) {
      const nx = x / (w - 1); // 0 left .. 1 right
      const idx = y * w + x;
      const p = idx * 4;
      const r = data[p] / 255;
      const g = data[p + 1] / 255;
      const b = data[p + 2] / 255;

      const luma = 0.299 * r + 0.587 * g + 0.114 * b;

      // Head oval mask (centered around x=0.49, y=0.25)
      const hdx = (nx - 0.49) / 0.21;
      const hdy = (ny - 0.255) / 0.2;
      const headMask = Math.exp(-(hdx * hdx + hdy * hdy) * 1.45);

      // Shoulders / torso dome (y=0.48..1.0)
      const tdx = (nx - 0.5) / 0.48;
      const tdy = (ny - 0.78) / 0.36;
      const torsoMask = Math.exp(-(tdx * tdx * 1.15 + tdy * tdy * 1.05));

      // Background detection: bright green/cyan/white leafy bokeh stays recessed
      const isFoliage = Math.max(0, Math.min(1, (g - r) * 3.2 + (g > 0.55 && b > 0.5 ? 0.55 : 0)));
      const isBrightSky = Math.max(0, Math.min(1, (luma - 0.74) * 3.4));
      const bgSuppress = 1 - Math.min(1, isFoliage * 0.85 + isBrightSky * 0.9);

      // Warm burgundy sweater + warm skin tone lift forward cleanly
      const warmth = Math.max(0, Math.min(1, (r - g * 0.55) * 1.8));
      const subjectHeight = Math.max(headMask * 1.0, torsoMask * 0.82);

      let depthVal = subjectHeight * (0.58 + 0.28 * bgSuppress + 0.14 * warmth) + luma * headMask * 0.16;

      // Subtle facial prominence boost (nose bridge & forehead center)
      const fdx = (nx - 0.49) / 0.08;
      const fdy = (ny - 0.27) / 0.11;
      depthVal += Math.exp(-(fdx * fdx + fdy * fdy) * 1.6) * 0.18;

      // Smooth outer border taper to 0 so edges seat flush inside the beveled frame
      const edgeX = Math.min(nx, 1 - nx);
      const edgeY = Math.min(ny, 1 - ny);
      const edgeDist = Math.min(edgeX, edgeY);
      const edgeFade = THREE.MathUtils.smoothstep(edgeDist, 0.015, 0.085);

      rawDepth[idx] = Math.max(0, Math.min(1, depthVal)) * edgeFade;

      // Linear roughness map: skin/eyes slightly satin (~0.48), sweater matte fabric (~0.84), bg recessed (~0.72)
      const roughness = Math.max(0.38, Math.min(0.92, 0.82 - headMask * 0.28 - (luma > 0.65 ? 0.12 : 0)));
      const rv = Math.round(roughness * 255);
      roughData[p] = rv;
      roughData[p + 1] = rv;
      roughData[p + 2] = rv;
      roughData[p + 3] = 255;

      // Micro bump from luminance detail modulated by subject mask
      const bv = Math.round(Math.max(0, Math.min(255, luma * 190 + subjectHeight * 65)));
      bumpData[p] = bv;
      bumpData[p + 1] = bv;
      bumpData[p + 2] = bv;
      bumpData[p + 3] = 255;
    }
  }

  // Fast 2-pass separable box blur for smooth, organic sculptural relief
  const blurRadius = compact ? 3 : 5;
  const temp = new Float32Array(w * h);
  const smoothed = new Float32Array(w * h);
  let src = rawDepth;
  let dst = temp;

  for (let pass = 0; pass < 2; pass += 1) {
    // Horizontal pass
    for (let y = 0; y < h; y += 1) {
      let sum = 0;
      let count = 0;
      const row = y * w;
      for (let x = 0; x <= blurRadius && x < w; x += 1) {
        sum += src[row + x];
        count += 1;
      }
      for (let x = 0; x < w; x += 1) {
        dst[row + x] = sum / count;
        const addIdx = x + blurRadius + 1;
        const remIdx = x - blurRadius;
        if (addIdx < w) {
          sum += src[row + addIdx];
          count += 1;
        }
        if (remIdx >= 0) {
          sum -= src[row + remIdx];
          count -= 1;
        }
      }
    }
    // Vertical pass
    const out = pass === 1 ? smoothed : rawDepth;
    for (let x = 0; x < w; x += 1) {
      let sum = 0;
      let count = 0;
      for (let y = 0; y <= blurRadius && y < h; y += 1) {
        sum += dst[y * w + x];
        count += 1;
      }
      for (let y = 0; y < h; y += 1) {
        out[y * w + x] = sum / count;
        const addIdx = y + blurRadius + 1;
        const remIdx = y - blurRadius;
        if (addIdx < h) {
          sum += dst[addIdx * w + x];
          count += 1;
        }
        if (remIdx >= 0) {
          sum -= dst[remIdx * w + x];
          count -= 1;
        }
      }
    }
    src = out;
    dst = temp;
  }

  const depthCanvas = document.createElement('canvas');
  depthCanvas.width = w;
  depthCanvas.height = h;
  const dCtx = depthCanvas.getContext('2d')!;
  const dImg = dCtx.createImageData(w, h);
  for (let i = 0; i < w * h; i += 1) {
    const v = Math.round(Math.max(0, Math.min(255, smoothed[i] * 255)));
    const p = i * 4;
    dImg.data[p] = v;
    dImg.data[p + 1] = v;
    dImg.data[p + 2] = v;
    dImg.data[p + 3] = 255;
  }
  dCtx.putImageData(dImg, 0, 0);

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = w;
  bumpCanvas.height = h;
  bumpCanvas.getContext('2d')!.putImageData(new ImageData(bumpData, w, h), 0, 0);

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = w;
  roughCanvas.height = h;
  roughCanvas.getContext('2d')!.putImageData(new ImageData(roughData, w, h), 0, 0);

  const displacementTexture = new THREE.CanvasTexture(depthCanvas);
  displacementTexture.colorSpace = THREE.NoColorSpace;
  displacementTexture.anisotropy = maxAnisotropy;

  const bumpTexture = new THREE.CanvasTexture(bumpCanvas);
  bumpTexture.colorSpace = THREE.NoColorSpace;
  bumpTexture.anisotropy = maxAnisotropy;

  const roughnessTexture = new THREE.CanvasTexture(roughCanvas);
  roughnessTexture.colorSpace = THREE.NoColorSpace;
  roughnessTexture.anisotropy = maxAnisotropy;

  return { displacementTexture, bumpTexture, roughnessTexture };
}

interface SpatialSceneProps {
  imageSrc?: string;
  autoRotate?: boolean;
  resetViewSignal?: number;
  containerClassName?: string;
}

// Pre-allocated math helpers outside render loop (zero GC)
const _vecA = new THREE.Vector3();
const _dummyMatrix = new THREE.Matrix4();
const _dummyQuat = new THREE.Quaternion();
const _dummyScale = new THREE.Vector3();
const _axisZ = new THREE.Vector3(0, 0, 1);

export function SpatialScene({
  imageSrc = PORTRAIT_3D_IMAGE_SRC,
  autoRotate = true,
  resetViewSignal = 0,
  containerClassName = 'relative h-full w-full min-h-[300px] sm:min-h-[385px] lg:min-h-[420px]',
}: SpatialSceneProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const autoRotateRef = useRef(autoRotate);
  autoRotateRef.current = autoRotate;

  const viewStateRef = useRef({
    rotY: -0.14,
    rotX: 0.04,
    targetRotY: -0.14,
    targetRotX: 0.04,
    hoverRotY: 0,
    hoverRotX: 0,
    isDragging: false,
    autoActive: autoRotate,
    lastPointerX: 0,
    lastPointerY: 0,
    dragDistance: 0,
  });

  const renderOnceRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    viewStateRef.current.autoActive = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    if (resetViewSignal > 0) {
      viewStateRef.current.targetRotY = -0.14;
      viewStateRef.current.targetRotX = 0.04;
      viewStateRef.current.hoverRotY = 0;
      viewStateRef.current.hoverRotX = 0;
      renderOnceRef.current?.();
    }
  }, [resetViewSignal]);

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
    renderer.toneMappingExposure = 1.12;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setPixelRatio(
      isSoftwareGl
        ? 1
        : Math.min(window.devicePixelRatio, isCompactViewport ? 1.35 : 2),
    );
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 460;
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
    scene.fog = new THREE.FogExp2(0x0d0d13, 0.028);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.06, 6.2);

    const disposables: { dispose: () => void }[] = [];
    const useCompactDetail = isCompactViewport || isSoftwareGl;

    // Unconditional studio environment reflections on every device
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();
    disposables.push(envTarget);

    // Uniform studio lighting across all devices (warm key vs cool fill + rim + burgundy bounce)
    const hemiLight = new THREE.HemisphereLight(0xc8d2eb, 0x290813, 1.0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e4, 2.25);
    keyLight.position.set(4.5, 4.2, 5.6);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      keyLight.shadow.camera.left = -3.2;
      keyLight.shadow.camera.right = 3.2;
      keyLight.shadow.camera.top = 3.2;
      keyLight.shadow.camera.bottom = -3.2;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x8a6ec4, 2.1);
    rimLight.position.set(-4.8, -1.6, -4.0);
    scene.add(rimLight);

    const burgundyLight = new THREE.PointLight(0xa31c49, 4.2, 14, 2);
    burgundyLight.position.set(2.2, -1.4, 3.2);
    scene.add(burgundyLight);

    const maxAnisotropy = Math.min(
      renderer.capabilities.getMaxAnisotropy(),
      useCompactDetail ? 4 : 8,
    );

    // Grounding soft radial contact shadow underneath the 3D portrait monolith
    const contactShadowTex = createContactShadowTexture();
    const shadowGeo = new THREE.PlaneGeometry(4.2, 2.8);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: contactShadowTex,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    const contactShadow = new THREE.Mesh(shadowGeo, shadowMat);
    contactShadow.rotation.x = -Math.PI / 2;
    contactShadow.position.y = -2.02;
    scene.add(contactShadow);
    disposables.push(contactShadowTex, shadowGeo, shadowMat);

    // Composite 3D Portrait Sculpture Group
    const monolithGroup = new THREE.Group();
    monolithGroup.position.y = 0.04;
    scene.add(monolithGroup);

    const PHOTO_H = 2.94;
    const PHOTO_W = PHOTO_H * PORTRAIT_ASPECT; // ~2.34
    const FRAME_PAD = 0.14;
    const FRAME_W = PHOTO_W + FRAME_PAD * 2;
    const FRAME_H = PHOTO_H + FRAME_PAD * 2;
    const FRAME_DEPTH = 0.18;

    // Shared brushed metallic & burgundy anodized materials
    const brushedSilverMat = new THREE.MeshStandardMaterial({
      color: 0xd9d9e0,
      roughness: 0.28,
      metalness: 0.9,
    });
    const obsidianFrameMat = new THREE.MeshStandardMaterial({
      color: 0x16141d,
      roughness: 0.34,
      metalness: 0.72,
    });
    const burgundyEnamelMat = new THREE.MeshStandardMaterial({
      color: 0x85163b,
      roughness: 0.32,
      metalness: 0.56,
      emissive: 0x3b0718,
      emissiveIntensity: 0.35,
    });
    const violetMetalMat = new THREE.MeshStandardMaterial({
      color: 0x9f83d5,
      roughness: 0.34,
      metalness: 0.8,
      emissive: 0x332057,
      emissiveIntensity: 0.3,
    });
    disposables.push(brushedSilverMat, obsidianFrameMat, burgundyEnamelMat, violetMetalMat);

    // 1. Beveled Brushed-Silver Outer Display Frame (ExtrudeGeometry with cutout window)
    const outerFrameShape = createRoundedRectShape(FRAME_W, FRAME_H, 0.22);
    outerFrameShape.holes.push(createRoundedRectPath(PHOTO_W - 0.03, PHOTO_H - 0.03, 0.12));
    const outerFrameGeo = new THREE.ExtrudeGeometry(outerFrameShape, {
      depth: FRAME_DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.032,
      bevelSize: 0.028,
      bevelSegments: 4,
      curveSegments: 16,
    });
    outerFrameGeo.center();
    const outerFrame = new THREE.Mesh(outerFrameGeo, brushedSilverMat);
    outerFrame.castShadow = !isSoftwareGl;
    outerFrame.receiveShadow = !isSoftwareGl;
    monolithGroup.add(outerFrame);
    disposables.push(outerFrameGeo);

    // 2. Solid Obsidian Inner Chassis Plate sealing the back cleanly
    const chassisShape = createRoundedRectShape(FRAME_W - 0.06, FRAME_H - 0.06, 0.18);
    const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
      curveSegments: 12,
    });
    chassisGeo.center();
    const chassis = new THREE.Mesh(chassisGeo, obsidianFrameMat);
    chassis.position.z = -0.075;
    monolithGroup.add(chassis);
    disposables.push(chassisGeo);

    // 3. Engraved MM Backplate (visible when user spins the 3D sculpture 180°)
    const backplateTex = createBackplateTexture(maxAnisotropy);
    const backplateGeo = new THREE.PlaneGeometry(PHOTO_W, PHOTO_H);
    const backplateMat = new THREE.MeshStandardMaterial({
      map: backplateTex,
      roughness: 0.42,
      metalness: 0.35,
    });
    const backplate = new THREE.Mesh(backplateGeo, backplateMat);
    backplate.position.z = -0.132;
    backplate.rotation.y = Math.PI;
    monolithGroup.add(backplate);
    disposables.push(backplateTex, backplateGeo, backplateMat);

    // 4. Recessed Burgundy Anodized Perimeter Bezel Ring framing the portrait photo
    const linerShape = createRoundedRectShape(PHOTO_W + 0.04, PHOTO_H + 0.04, 0.14);
    linerShape.holes.push(createRoundedRectPath(PHOTO_W - 0.04, PHOTO_H - 0.04, 0.11));
    const linerGeo = new THREE.ExtrudeGeometry(linerShape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.01,
      bevelSegments: 2,
      curveSegments: 12,
    });
    linerGeo.center();
    const liner = new THREE.Mesh(linerGeo, burgundyEnamelMat);
    liner.position.z = 0.088;
    monolithGroup.add(liner);
    disposables.push(linerGeo);

    // 5. Four Machined Corner Hex Cap Fasteners on the outer bezel
    const boltGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.032, 6);
    const boltOffsetX = FRAME_W / 2 - 0.085;
    const boltOffsetY = FRAME_H / 2 - 0.085;
    [
      [-boltOffsetX, boltOffsetY],
      [boltOffsetX, boltOffsetY],
      [-boltOffsetX, -boltOffsetY],
      [boltOffsetX, -boltOffsetY],
    ].forEach(([bx, by]) => {
      const bolt = new THREE.Mesh(boltGeo, burgundyEnamelMat);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(bx, by, 0.118);
      monolithGroup.add(bolt);
    });
    disposables.push(boltGeo);

    // 6. Sculpted 3D Relief Portrait Mesh (displacement + bump + roughness from real photo)
    const portraitGeo = new THREE.PlaneGeometry(
      PHOTO_W,
      PHOTO_H,
      useCompactDetail ? 52 : 96,
      useCompactDetail ? 66 : 120,
    );
    const portraitMat = new THREE.MeshStandardMaterial({
      color: 0x241928,
      roughness: 0.72,
      metalness: 0.06,
      displacementScale: useCompactDetail ? 0.14 : 0.22,
      displacementBias: -0.02,
      bumpScale: 0.028,
    });
    const portraitMesh = new THREE.Mesh(portraitGeo, portraitMat);
    portraitMesh.position.z = 0.035;
    portraitMesh.castShadow = !isSoftwareGl;
    portraitMesh.receiveShadow = !isSoftwareGl;
    monolithGroup.add(portraitMesh);
    disposables.push(portraitGeo, portraitMat);

    // 7. Floating Offset Depth Rail behind monolith (for crisp parallax separation)
    const railShape = createRoundedRectShape(FRAME_W + 0.34, FRAME_H + 0.34, 0.32);
    railShape.holes.push(createRoundedRectPath(FRAME_W + 0.26, FRAME_H + 0.26, 0.28));
    const railGeo = new THREE.ExtrudeGeometry(railShape, {
      depth: 0.018,
      bevelEnabled: false,
      curveSegments: 18,
    });
    railGeo.center();
    const backRail = new THREE.Mesh(railGeo, violetMetalMat);
    backRail.position.z = -0.32;
    monolithGroup.add(backRail);
    disposables.push(railGeo);

    // 8. Orbital Optical Ring + 36 Instanced Precision Degree Ticks
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.x = THREE.MathUtils.degToRad(66);
    orbitGroup.rotation.y = THREE.MathUtils.degToRad(-18);
    scene.add(orbitGroup);

    const orbitRingGeo = new THREE.TorusGeometry(2.18, 0.012, 12, useCompactDetail ? 64 : 112);
    const orbitRing = new THREE.Mesh(orbitRingGeo, brushedSilverMat);
    orbitGroup.add(orbitRing);
    disposables.push(orbitRingGeo);

    const tickCount = 36;
    const tickGeo = new THREE.BoxGeometry(0.012, 0.056, 0.016);
    const tickMesh = new THREE.InstancedMesh(tickGeo, violetMetalMat, tickCount);
    for (let i = 0; i < tickCount; i += 1) {
      const angle = (i / tickCount) * Math.PI * 2;
      const isMajor = i % 3 === 0;
      const rDist = 2.18 - (isMajor ? 0.032 : 0.024);
      _vecA.set(Math.cos(angle) * rDist, Math.sin(angle) * rDist, 0);
      _dummyQuat.setFromAxisAngle(_axisZ, angle + Math.PI / 2);
      _dummyScale.set(isMajor ? 1.4 : 0.85, isMajor ? 1.35 : 0.72, 1);
      _dummyMatrix.compose(_vecA, _dummyQuat, _dummyScale);
      tickMesh.setMatrixAt(i, _dummyMatrix);
    }
    tickMesh.instanceMatrix.needsUpdate = true;
    tickMesh.computeBoundingSphere();
    orbitGroup.add(tickMesh);
    disposables.push(tickGeo);

    // 9. Soft Ambient Depth Motes (procedural radial alpha texture, zero square points)
    const moteTex = createBokehSpriteTexture();
    const moteCount = useCompactDetail ? 36 : 78;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i += 1) {
      const goldenAngle = i * 2.3999632;
      const radius = 1.9 + ((i * 73) % 100) / 100 * 1.9;
      motePositions[i * 3] = Math.cos(goldenAngle) * radius;
      motePositions[i * 3 + 1] = (((i * 41) % 100) / 100 - 0.5) * 3.8;
      motePositions[i * 3 + 2] = Math.sin(goldenAngle) * radius * 0.65 - 0.6;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      map: moteTex,
      size: 0.09,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);
    disposables.push(moteTex, moteGeo, moteMat);

    // Async load real portrait photograph & generate sculpted 3D relief maps
    let isDisposed = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (isDisposed) return;

      const colorTex = new THREE.Texture(img);
      colorTex.colorSpace = THREE.SRGBColorSpace;
      colorTex.anisotropy = maxAnisotropy;
      colorTex.needsUpdate = true;

      const { displacementTexture, bumpTexture, roughnessTexture } = buildPortraitReliefMaps(
        img,
        maxAnisotropy,
        useCompactDetail,
      );

      portraitMat.color.setHex(0xffffff);
      portraitMat.map = colorTex;
      portraitMat.displacementMap = displacementTexture;
      portraitMat.bumpMap = bumpTexture;
      portraitMat.roughnessMap = roughnessTexture;
      portraitMat.roughness = 1.0;
      portraitMat.needsUpdate = true;

      disposables.push(colorTex, displacementTexture, bumpTexture, roughnessTexture);
      renderOnceRef.current?.();
      renderer.render(scene, camera);
    };
    img.src = imageSrc;

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let resumeTimer = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (resumeTimer) {
        window.clearTimeout(resumeTimer);
        resumeTimer = 0;
      }
      viewStateRef.current.isDragging = true;
      viewStateRef.current.autoActive = false;
      viewStateRef.current.lastPointerX = e.clientX;
      viewStateRef.current.lastPointerY = e.clientY;
      viewStateRef.current.dragDistance = 0;
      canvas.style.cursor = 'grabbing';
    };

    const onPointerMove = (e: PointerEvent) => {
      const state = viewStateRef.current;
      if (state.isDragging) {
        const dx = e.clientX - state.lastPointerX;
        const dy = e.clientY - state.lastPointerY;
        state.lastPointerX = e.clientX;
        state.lastPointerY = e.clientY;
        state.dragDistance += Math.abs(dx) + Math.abs(dy);
        state.targetRotY += dx * 0.009;
        state.targetRotX = THREE.MathUtils.clamp(state.targetRotX + dy * 0.006, -0.48, 0.48);
        renderOnceRef.current?.();
        return;
      }

      // Gentle cursor parallax tilt when hovering over the portrait container
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom &&
        rect.width > 0 &&
        rect.height > 0
      ) {
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        state.hoverRotY = nx * 0.34;
        state.hoverRotX = ny * 0.18;
      } else {
        state.hoverRotY = 0;
        state.hoverRotX = 0;
      }
    };

    const onPointerUp = () => {
      const state = viewStateRef.current;
      if (!state.isDragging) return;
      state.isDragging = false;
      canvas.style.cursor = 'grab';
      if (!isSoftwareGl && !prefersReducedMotion && autoRotateRef.current) {
        if (resumeTimer) window.clearTimeout(resumeTimer);
        resumeTimer = window.setTimeout(() => {
          resumeTimer = 0;
          if (!state.isDragging && autoRotateRef.current) {
            state.autoActive = true;
          }
        }, 2400);
      }
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 460;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderOnceRef.current?.();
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
      const state = viewStateRef.current;
      const swayY =
        state.autoActive && autoRotateRef.current && !state.isDragging
          ? Math.sin(elapsed * 0.65) * 0.24
          : 0;
      const swayX =
        state.autoActive && autoRotateRef.current && !state.isDragging
          ? Math.sin(elapsed * 0.42) * 0.05
          : 0;

      const goalY = state.targetRotY + state.hoverRotY + swayY;
      const goalX = state.targetRotX + state.hoverRotX + swayX;

      state.rotY = THREE.MathUtils.damp(state.rotY, goalY, 6, delta);
      state.rotX = THREE.MathUtils.damp(state.rotX, goalX, 6, delta);

      monolithGroup.rotation.y = state.rotY;
      monolithGroup.rotation.x = state.rotX;
      monolithGroup.position.y = 0.05 + Math.sin(elapsed * 1.1) * 0.045;

      // Subtle breathing parallax on floating rail + orbital optical ring
      backRail.position.x = -state.hoverRotY * 0.22;
      backRail.position.y = state.hoverRotX * 0.18;
      orbitGroup.rotation.z = elapsed * 0.1;
      motes.rotation.y = elapsed * 0.04;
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

    const isStaticMode = prefersReducedMotion || isSoftwareGl;

    const renderStaticFrame = () => {
      if (isDisposed) return;
      viewStateRef.current.rotY = viewStateRef.current.targetRotY;
      viewStateRef.current.rotX = viewStateRef.current.targetRotX;
      updateScene(0.016, 0.35);
      renderer.render(scene, camera);
    };

    renderOnceRef.current = isStaticMode ? renderStaticFrame : null;

    const startLoopIfActive = () => {
      if (isDisposed || isStaticMode || isLoopRunning) return;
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
          if (isStaticMode) return;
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
      if (isStaticMode) return;
      if (isPageVisible) {
        startLoopIfActive();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    if (isStaticMode) {
      renderStaticFrame();
    } else {
      startLoopIfActive();
    }

    return () => {
      isDisposed = true;
      renderOnceRef.current = null;
      if (resumeTimer) {
        window.clearTimeout(resumeTimer);
        resumeTimer = 0;
      }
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
  }, [imageSrc, prefersReducedMotion]);

  if (webglUnavailable) {
    return (
      <div className="relative flex h-full w-full min-h-[320px] items-center justify-center bg-[#0D0D13] px-6 py-6">
        <div className="relative aspect-[461/580] h-[280px] overflow-hidden rounded-2xl border border-white/20 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)] sm:h-[320px]">
          <img
            src={imageSrc}
            alt="Portrait of Michael Muriuki"
            width={461}
            height={580}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="img"
      className={containerClassName}
      aria-label="Interactive 3D sculpted portrait of Michael Muriuki"
    />
  );
}
