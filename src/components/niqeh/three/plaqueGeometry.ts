import * as THREE from 'three';
import { FinishOption } from '../../../types/store';

export type PlaqueShapeKind = 'bar' | 'disc' | 'oval' | 'square' | 'monolith' | 'hexagon';

export interface PlaqueRig {
  root: THREE.Group;
  assembly: THREE.Group;
  plateCore: THREE.Mesh;
  bevelTrim: THREE.Mesh;
  backHallmarkLayer: THREE.Mesh;
  bailAssembly: THREE.Group;
  jumpRing: THREE.Mesh;
  chainGroup: THREE.Group;
  plinthGroup: THREE.Group;
  plinthStoneMesh: THREE.Mesh;
  plinthInlayMesh: THREE.Mesh;
  contactShadowMesh: THREE.Mesh;
  applyFinish: (finish: FinishOption) => void;
  applyTheme: (isDark: boolean) => void;
  setExplodeProgress: (amount: number) => void;
  dispose: () => void;
}

export function getShapeKindForProductId(productId: string): PlaqueShapeKind {
  switch (productId) {
    case 'plaque-alborz-bar':
      return 'bar';
    case 'plaque-sol-disc':
      return 'disc';
    case 'plaque-sahel-oval':
      return 'oval';
    case 'plaque-khesht-square':
      return 'square';
    case 'plaque-monolith-bevel':
      return 'monolith';
    case 'plaque-trio-atelier':
      return 'hexagon';
    default:
      return 'bar';
  }
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw * 0.45, hh * 0.45);

  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

function createEllipseShape(rx: number, ry: number): THREE.Shape {
  const shape = new THREE.Shape();
  shape.absellipse(0, 0, rx, ry, 0, Math.PI * 2, false, 0);
  return shape;
}

function createHexagonShape(radius: number, cornerSmooth = 0.06): THREE.Shape {
  const shape = new THREE.Shape();
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i < 6; i++) {
    const angle = (i * Math.PI) / 3 - Math.PI / 6;
    pts.push(new THREE.Vector2(Math.cos(angle) * radius, Math.sin(angle) * radius));
  }
  for (let i = 0; i < 6; i++) {
    const prev = pts[(i + 5) % 6];
    const curr = pts[i];
    const next = pts[(i + 1) % 6];
    const p1 = curr.clone().lerp(prev, cornerSmooth);
    const p2 = curr.clone().lerp(next, cornerSmooth);
    if (i === 0) shape.moveTo(p1.x, p1.y);
    else shape.lineTo(p1.x, p1.y);
    shape.quadraticCurveTo(curr.x, curr.y, p2.x, p2.y);
  }
  shape.closePath();
  return shape;
}

function createPlaqueShape(kind: PlaqueShapeKind): {
  shape: THREE.Shape;
  innerHoleShape: THREE.Shape;
  topY: number;
  width: number;
  height: number;
} {
  switch (kind) {
    case 'disc': {
      const r = 0.72;
      const shape = createEllipseShape(r, r);
      const innerHoleShape = createEllipseShape(r * 0.84, r * 0.84);
      return { shape, innerHoleShape, topY: r, width: r * 2, height: r * 2 };
    }
    case 'oval': {
      const rx = 0.56;
      const ry = 0.84;
      const shape = createEllipseShape(rx, ry);
      const innerHoleShape = createEllipseShape(rx * 0.83, ry * 0.86);
      return { shape, innerHoleShape, topY: ry, width: rx * 2, height: ry * 2 };
    }
    case 'square': {
      const s = 1.24;
      const shape = createRoundedRectShape(s, s, 0.09);
      const innerHoleShape = createRoundedRectShape(s * 0.8, s * 0.8, 0.06);
      return { shape, innerHoleShape, topY: s / 2, width: s, height: s };
    }
    case 'monolith': {
      const w = 0.82;
      const h = 1.66;
      const shape = createRoundedRectShape(w, h, 0.06);
      const innerHoleShape = createRoundedRectShape(w * 0.8, h * 0.86, 0.04);
      return { shape, innerHoleShape, topY: h / 2, width: w, height: h };
    }
    case 'hexagon': {
      const r = 0.78;
      const shape = createHexagonShape(r, 0.1);
      const innerHoleShape = createHexagonShape(r * 0.82, 0.08);
      return { shape, innerHoleShape, topY: r, width: r * 1.85, height: r * 2 };
    }
    case 'bar':
    default: {
      const w = 0.64;
      const h = 1.68;
      const shape = createRoundedRectShape(w, h, 0.055);
      const innerHoleShape = createRoundedRectShape(w * 0.76, h * 0.87, 0.035);
      return { shape, innerHoleShape, topY: h / 2, width: w, height: h };
    }
  }
}

function createBrushedGoldMaps(maxAnisotropy: number): {
  albedoMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const aCtx = albedoCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Rich 18K (750) warm yellow-gold base
  const grad = aCtx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#f3d478');
  grad.addColorStop(0.48, '#e4ba52');
  grad.addColorStop(1, '#f5da88');
  aCtx.fillStyle = grad;
  aCtx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#808080';
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  // Fine horizontal satin-brushed micro-grooves
  let seed = 4271;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 1600; i++) {
    const y = rand() * size;
    const x = rand() * size;
    const len = 40 + rand() * 240;
    const alpha = 0.03 + rand() * 0.06;
    const bright = rand() > 0.5;

    aCtx.strokeStyle = bright
      ? `rgba(255, 248, 212, ${alpha})`
      : `rgba(176, 128, 32, ${alpha * 0.85})`;
    aCtx.lineWidth = 0.6 + rand() * 1.1;
    aCtx.beginPath();
    aCtx.moveTo(x, y);
    aCtx.lineTo(x + len, y + (rand() - 0.5) * 1.2);
    aCtx.stroke();

    const rVal = bright ? 105 : 155;
    rCtx.strokeStyle = `rgba(${rVal}, ${rVal}, ${rVal}, ${0.14 + rand() * 0.16})`;
    rCtx.lineWidth = 0.8;
    rCtx.beginPath();
    rCtx.moveTo(x, y);
    rCtx.lineTo(x + len, y);
    rCtx.stroke();

    const bVal = bright ? 162 : 98;
    bCtx.strokeStyle = `rgba(${bVal}, ${bVal}, ${bVal}, ${0.2 + rand() * 0.2})`;
    bCtx.lineWidth = 0.8;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + len, y);
    bCtx.stroke();
  }

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.wrapS = THREE.RepeatWrapping;
  albedoMap.wrapT = THREE.RepeatWrapping;
  albedoMap.anisotropy = maxAnisotropy;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.anisotropy = maxAnisotropy;

  return { albedoMap, roughnessMap, bumpMap };
}

function createBackHallmarkTexture(
  code: string,
  maxAnisotropy: number
): { albedoMap: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const size = 512;
  const albedoCanvas = document.createElement('canvas');
  albedoCanvas.width = size;
  albedoCanvas.height = size;
  const ctx = albedoCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, size, size);
  grad.addColorStop(0, '#f2d072');
  grad.addColorStop(0.5, '#dfae42');
  grad.addColorStop(1, '#f4d682');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#8a8a8a';
  bCtx.fillRect(0, 0, size, size);

  // Subtle precision frame border
  ctx.strokeStyle = 'rgba(130, 88, 16, 0.36)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, size - 84, size - 84);
  bCtx.strokeStyle = '#383838';
  bCtx.lineWidth = 3;
  bCtx.strokeRect(42, 42, size - 84, size - 84);

  // NIQEH wordmark & 750 hallmark engraving
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  bCtx.textAlign = 'center';
  bCtx.textBaseline = 'middle';

  ctx.fillStyle = 'rgba(110, 72, 12, 0.62)';
  ctx.font = '700 44px Outfit, system-ui, sans-serif';
  ctx.fillText('NIQEH', size / 2, size / 2 - 48);

  bCtx.fillStyle = '#242424';
  bCtx.font = '700 44px Outfit, system-ui, sans-serif';
  bCtx.fillText('NIQEH', size / 2, size / 2 - 48);

  // Assay cartouche box around 750
  ctx.strokeStyle = 'rgba(110, 72, 12, 0.68)';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(size / 2 - 74, size / 2 - 12, 148, 56);
  bCtx.strokeStyle = '#202020';
  bCtx.lineWidth = 2.5;
  bCtx.strokeRect(size / 2 - 74, size / 2 - 12, 148, 56);

  ctx.fillStyle = 'rgba(102, 66, 10, 0.72)';
  ctx.font = '700 34px Outfit, system-ui, sans-serif';
  ctx.fillText('750', size / 2, size / 2 + 17);
  bCtx.fillStyle = '#181818';
  bCtx.font = '700 34px Outfit, system-ui, sans-serif';
  bCtx.fillText('750', size / 2, size / 2 + 17);

  ctx.fillStyle = 'rgba(118, 78, 14, 0.55)';
  ctx.font = '600 22px Outfit, system-ui, sans-serif';
  ctx.fillText(`18K · ${code}`, size / 2, size / 2 + 86);
  bCtx.fillStyle = '#3a3a3a';
  bCtx.font = '600 22px Outfit, system-ui, sans-serif';
  bCtx.fillText(`18K · ${code}`, size / 2, size / 2 + 86);

  const albedoMap = new THREE.CanvasTexture(albedoCanvas);
  albedoMap.colorSpace = THREE.SRGBColorSpace;
  albedoMap.anisotropy = maxAnisotropy;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = maxAnisotropy;

  return { albedoMap, bumpMap };
}

function createStoneTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e5ded4';
  ctx.fillRect(0, 0, size, size);

  let seed = 9183;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 1 + rand() * 5;
    const light = rand() > 0.45;
    ctx.fillStyle = light ? 'rgba(255,255,255,0.16)' : 'rgba(130,118,104,0.12)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft mineral veining
  for (let i = 0; i < 14; i++) {
    ctx.strokeStyle = 'rgba(164, 152, 138, 0.14)';
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath();
    const y0 = rand() * size;
    ctx.moveTo(0, y0);
    ctx.bezierCurveTo(
      size * 0.35,
      y0 + (rand() - 0.5) * 40,
      size * 0.65,
      y0 + (rand() - 0.5) * 40,
      size,
      y0 + (rand() - 0.5) * 28
    );
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    8,
    size / 2,
    size / 2,
    size * 0.48
  );
  grad.addColorStop(0, 'rgba(12, 14, 22, 0.48)');
  grad.addColorStop(0.45, 'rgba(12, 14, 22, 0.22)');
  grad.addColorStop(1, 'rgba(12, 14, 22, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildPlaqueRig(
  productId: string,
  productCode: string,
  maxAnisotropy: number,
  initialFinish: FinishOption,
  initialDark: boolean
): PlaqueRig {
  const disposables: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    disposables.push(item);
    return item;
  };

  const kind = getShapeKindForProductId(productId);
  const { shape, innerHoleShape, topY, width, height } = createPlaqueShape(kind);

  const brushedMaps = createBrushedGoldMaps(maxAnisotropy);
  track(brushedMaps.albedoMap);
  track(brushedMaps.roughnessMap);
  track(brushedMaps.bumpMap);

  const hallmarkMaps = createBackHallmarkTexture(productCode, maxAnisotropy);
  track(hallmarkMaps.albedoMap);
  track(hallmarkMaps.bumpMap);

  const stoneMap = createStoneTexture(maxAnisotropy);
  track(stoneMap);

  const shadowMap = createContactShadowTexture();
  track(shadowMap);

  const root = new THREE.Group();
  const assembly = new THREE.Group();
  assembly.position.y = 0.24;
  root.add(assembly);

  // 1. Core 18K Gold Plate (precision 1.2mm silhouette)
  const plateMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#efd075'),
      map: brushedMaps.albedoMap,
      roughnessMap: brushedMaps.roughnessMap,
      bumpMap: brushedMaps.bumpMap,
      bumpScale: 0.004,
      metalness: 0.96,
      roughness: 0.34,
      clearcoat: 0.14,
      clearcoatRoughness: 0.24,
      envMapIntensity: 1.45,
    })
  );

  const plateGeom = track(
    new THREE.ExtrudeGeometry(shape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.022,
      bevelThickness: 0.022,
      curveSegments: 48,
    })
  );
  plateGeom.center();

  const plateCore = new THREE.Mesh(plateGeom, plateMat);
  plateCore.castShadow = true;
  plateCore.receiveShadow = true;
  assembly.add(plateCore);

  // 2. Mirror-Beveled Outer Frame / Chamfer Trim (contrasting roughness >= 0.25)
  const trimShape = createPlaqueShape(kind).shape;
  trimShape.holes.push(innerHoleShape);

  const trimMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#fae298'),
      metalness: 1.0,
      roughness: 0.07,
      clearcoat: 0.55,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.75,
    })
  );

  const trimGeom = track(
    new THREE.ExtrudeGeometry(trimShape, {
      depth: 0.045,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.014,
      bevelThickness: 0.014,
      curveSegments: 48,
    })
  );
  trimGeom.center();

  const bevelTrim = new THREE.Mesh(trimGeom, trimMat);
  bevelTrim.position.z = 0.078;
  bevelTrim.castShadow = true;
  assembly.add(bevelTrim);

  // 3. Reverse Engraved Hallmark Plate (NIQEH · 750)
  const backMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#edd077'),
      map: hallmarkMaps.albedoMap,
      bumpMap: hallmarkMaps.bumpMap,
      bumpScale: 0.008,
      metalness: 0.96,
      roughness: 0.22,
      envMapIntensity: 1.45,
    })
  );

  const backPlaneW = Math.max(0.48, width * 0.72);
  const backPlaneH = Math.max(0.56, Math.min(height * 0.62, backPlaneW * 1.15));
  const backGeom = track(new THREE.BoxGeometry(backPlaneW, backPlaneH, 0.016));
  const backHallmarkLayer = new THREE.Mesh(backGeom, backMat);
  backHallmarkLayer.position.z = -0.078;
  backHallmarkLayer.rotation.y = Math.PI;
  assembly.add(backHallmarkLayer);

  // 4. Precision Sculpted Bail Assembly (Top Suspension Loop)
  const bailAssembly = new THREE.Group();
  bailAssembly.position.y = topY + 0.075;

  const bailCollarGeom = track(new THREE.CylinderGeometry(0.052, 0.068, 0.07, 24));
  const bailCollar = new THREE.Mesh(bailCollarGeom, trimMat);
  bailCollar.position.y = -0.035;
  bailAssembly.add(bailCollar);

  const bailCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0, -0.02, -0.048),
      new THREE.Vector3(0, 0.12, -0.062),
      new THREE.Vector3(0, 0.2, 0),
      new THREE.Vector3(0, 0.12, 0.062),
      new THREE.Vector3(0, -0.02, 0.048),
    ],
    false
  );
  const bailLoopGeom = track(new THREE.TubeGeometry(bailCurve, 32, 0.032, 16, false));
  const bailLoop = new THREE.Mesh(bailLoopGeom, trimMat);
  bailLoop.castShadow = true;
  bailAssembly.add(bailLoop);
  assembly.add(bailAssembly);

  // 5. Jump Ring connecting Bail to Box Chain
  const jumpRingGeom = track(new THREE.TorusGeometry(0.092, 0.019, 14, 36));
  const jumpRing = new THREE.Mesh(jumpRingGeom, trimMat);
  jumpRing.position.set(0, topY + 0.26, 0);
  jumpRing.rotation.y = Math.PI / 2;
  jumpRing.castShadow = true;
  assembly.add(jumpRing);

  // 6. Delicate 18K Box-Link Chain Arc + Micro Clasp Bead
  const chainGroup = new THREE.Group();
  const chainBaseY = topY + 0.34;
  chainGroup.position.set(0, chainBaseY, 0);

  const chainCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.78, 1.38, -0.14),
    new THREE.Vector3(-0.32, 0.56, -0.05),
    new THREE.Vector3(-0.07, 0.06, 0),
    new THREE.Vector3(0, -0.02, 0),
    new THREE.Vector3(0.07, 0.06, 0),
    new THREE.Vector3(0.32, 0.56, -0.05),
    new THREE.Vector3(0.78, 1.38, -0.14),
  ]);
  const chainMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f4d87e'),
      metalness: 0.98,
      roughness: 0.22,
      envMapIntensity: 1.55,
    })
  );
  const chainGeom = track(new THREE.TubeGeometry(chainCurve, 64, 0.017, 10, false));
  const chainMesh = new THREE.Mesh(chainGeom, chainMat);
  chainMesh.castShadow = true;
  chainGroup.add(chainMesh);

  // Decorative signature crimson-enamel & gold clasp tag near upper right chain
  const tagGeom = track(new THREE.BoxGeometry(0.065, 0.11, 0.022));
  const crimsonAccentMat = track(
    new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#B23838'),
      metalness: 0.2,
      roughness: 0.22,
      clearcoat: 0.75,
      clearcoatRoughness: 0.1,
    })
  );
  const tagMesh = new THREE.Mesh(tagGeom, crimsonAccentMat);
  tagMesh.position.set(0.37, 0.64, -0.05);
  tagMesh.rotation.z = -0.35;
  chainGroup.add(tagMesh);

  assembly.add(chainGroup);

  // 7. Grounded Travertine / Obsidian Pedestal + Gold Inlay Ring + Soft Contact Shadow
  const plinthGroup = new THREE.Group();
  plinthGroup.position.y = -1.24;

  const plinthProfile = [
    new THREE.Vector2(0.0, -0.34),
    new THREE.Vector2(1.42, -0.34),
    new THREE.Vector2(1.45, -0.30),
    new THREE.Vector2(1.45, 0.06),
    new THREE.Vector2(1.38, 0.12),
    new THREE.Vector2(0.0, 0.12),
  ];
  const plinthGeom = track(new THREE.LatheGeometry(plinthProfile, 64));
  const plinthMat = track(
    new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e6dfd5'),
      map: stoneMap,
      roughness: 0.78,
      metalness: 0.04,
      envMapIntensity: 0.65,
    })
  );
  const plinthStoneMesh = new THREE.Mesh(plinthGeom, plinthMat);
  plinthStoneMesh.receiveShadow = true;
  plinthGroup.add(plinthStoneMesh);

  const inlayGeom = track(new THREE.TorusGeometry(1.18, 0.009, 10, 72));
  const plinthInlayMesh = new THREE.Mesh(inlayGeom, trimMat);
  plinthInlayMesh.rotation.x = Math.PI / 2;
  plinthInlayMesh.position.y = 0.122;
  plinthGroup.add(plinthInlayMesh);

  const shadowGeom = track(new THREE.PlaneGeometry(2.1, 1.55));
  const shadowMat = track(
    new THREE.MeshBasicMaterial({
      map: shadowMap,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    })
  );
  const contactShadowMesh = new THREE.Mesh(shadowGeom, shadowMat);
  contactShadowMesh.rotation.x = -Math.PI / 2;
  contactShadowMesh.position.y = 0.126;
  plinthGroup.add(contactShadowMesh);

  root.add(plinthGroup);

  const applyFinish = (finish: FinishOption) => {
    if (finish === 'آینه‌ای براق') {
      plateMat.roughness = 0.065;
      plateMat.metalness = 1.0;
      plateMat.clearcoat = 0.36;
      plateMat.bumpScale = 0.0005;
      plateMat.color.set('#f7de8c');
      // Contrasting satin bevel frame (>= 0.25 roughness delta)
      trimMat.roughness = 0.34;
      trimMat.clearcoat = 0.12;
      trimMat.color.set('#e5be58');
    } else if (finish === 'لبه الماس‌تراش') {
      plateMat.roughness = 0.28;
      plateMat.metalness = 0.96;
      plateMat.clearcoat = 0.18;
      plateMat.bumpScale = 0.003;
      plateMat.color.set('#ebd072');
      // Crisp bright diamond-cut rim (>= 0.25 roughness delta)
      trimMat.roughness = 0.025;
      trimMat.clearcoat = 0.85;
      trimMat.color.set('#fff0b5');
    } else {
      // مات ابریشمی
      plateMat.roughness = 0.38;
      plateMat.metalness = 0.94;
      plateMat.clearcoat = 0.08;
      plateMat.bumpScale = 0.0045;
      plateMat.color.set('#edd073');
      // Mirror-polished bevel contrast
      trimMat.roughness = 0.07;
      trimMat.clearcoat = 0.55;
      trimMat.color.set('#fae298');
    }
    plateMat.needsUpdate = true;
    trimMat.needsUpdate = true;
  };

  const applyTheme = (isDark: boolean) => {
    if (isDark) {
      plinthMat.color.set('#272d3d');
      plinthMat.roughness = 0.62;
      shadowMat.opacity = 0.85;
    } else {
      plinthMat.color.set('#e6dfd5');
      plinthMat.roughness = 0.78;
      shadowMat.opacity = 0.52;
    }
    plinthMat.needsUpdate = true;
    shadowMat.needsUpdate = true;
  };

  const setExplodeProgress = (amount: number) => {
    const t = THREE.MathUtils.clamp(amount, 0, 1);
    bevelTrim.position.z = THREE.MathUtils.lerp(0.078, 0.36, t);
    backHallmarkLayer.position.z = THREE.MathUtils.lerp(-0.078, -0.34, t);
    bailAssembly.position.y = THREE.MathUtils.lerp(topY + 0.075, topY + 0.32, t);
    jumpRing.position.y = THREE.MathUtils.lerp(topY + 0.26, topY + 0.62, t);
    chainGroup.position.y = THREE.MathUtils.lerp(chainBaseY, chainBaseY + 0.56, t);
  };

  applyFinish(initialFinish);
  applyTheme(initialDark);

  return {
    root,
    assembly,
    plateCore,
    bevelTrim,
    backHallmarkLayer,
    bailAssembly,
    jumpRing,
    chainGroup,
    plinthGroup,
    plinthStoneMesh,
    plinthInlayMesh,
    contactShadowMesh,
    applyFinish,
    applyTheme,
    setExplodeProgress,
    dispose: () => {
      for (const d of disposables) {
        d.dispose();
      }
    },
  };
}
