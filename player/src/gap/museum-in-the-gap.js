/**
 * THE MUSEUM IN THE GAP — An impossible sanctuary hiding inside the 100 mm air gap
 * between BLOCK.PLG (sculpbase) and METHEAD.PLG (20 verts, 26 tris) in ROOM5.WLD (June 1992).
 *
 * Clearly separates:
 * - RECOVERED: untouched original archival relics loaded straight from /exhibits/<id>/original/scene.glb
 * - NEW: procedural sanctuary architecture + optional commissioned Meshy 7.5 reliquary housings
 *   mounted into named sockets under /commissions/museum-in-the-gap/runtime/*.glb
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { assetUrl } from '../asset-url.js';
import { createWhaleMigration } from './whale-migration.js';

function findPlgOnAncestors(obj) {
  let cur = obj;
  while (cur) {
    if (cur.userData?.plgFile) return String(cur.userData.plgFile).toUpperCase();
    cur = cur.parent;
  }
  return '';
}

function findVrmlDefOnAncestors(obj, target) {
  let cur = obj;
  while (cur) {
    if (cur.userData?.vrmlDef === target) return true;
    cur = cur.parent;
  }
  return false;
}

function centerAndScale(obj, maxDim) {
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const longest = Math.max(size.x, size.y, size.z, 0.001);
  const scale = maxDim / longest;
  const pivot = new THREE.Group();
  const inner = new THREE.Group();
  obj.position.sub(center);
  inner.scale.setScalar(scale);
  inner.add(obj);
  pivot.add(inner);
  return pivot;
}

function makePlaqueCanvas(title, subtitle, lines, accent = '#2cf0ff') {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(10, 8, 22, 0.90)';
  ctx.fillRect(6, 6, 756, 244);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 10, 748, 236);
  ctx.textAlign = 'center';
  const fitText = (text, maxW, startPx, minPx, y) => {
    let px = startPx;
    ctx.font = `bold ${px}px system-ui, sans-serif`;
    while (px > minPx && ctx.measureText(text).width > maxW) {
      px -= 2;
      ctx.font = `bold ${px}px system-ui, sans-serif`;
    }
    ctx.fillText(text, 384, y);
  };
  ctx.fillStyle = accent;
  fitText(subtitle, 704, 22, 15, 52);
  ctx.fillStyle = '#ffffff';
  fitText(title, 704, 42, 26, 108);
  ctx.fillStyle = '#d4e2f4';
  ctx.font = '16px system-ui, sans-serif';
  lines.forEach((ln, i) => {
    let px = 16;
    ctx.font = `${px}px system-ui, sans-serif`;
    while (px > 12 && ctx.measureText(ln).width > 704) {
      px -= 1;
      ctx.font = `${px}px system-ui, sans-serif`;
    }
    ctx.fillText(ln, 384, 158 + i * 30);
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeSlotCard(label, era, detail, accent) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 144;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(14, 10, 28, 0.88)';
  ctx.fillRect(4, 4, 504, 136);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 132);
  ctx.textAlign = 'center';
  ctx.fillStyle = accent;
  ctx.font = 'bold 20px system-ui, sans-serif';
  ctx.fillText(era, 256, 36);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillText(label, 256, 78);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '18px system-ui, sans-serif';
  ctx.fillText(detail, 256, 114);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makePlaceholderHousing(kind, radius) {
  const g = new THREE.Group();
  const porcelain = new THREE.MeshStandardMaterial({
    color: '#edeae4',
    roughness: 0.24,
    metalness: 0.04,
  });
  const cyanEnamel = new THREE.MeshStandardMaterial({
    color: '#0e7490',
    emissive: '#083344',
    emissiveIntensity: 0.35,
    roughness: 0.28,
    metalness: 0.22,
  });
  const champagne = new THREE.MeshStandardMaterial({
    color: '#d4c3a3',
    roughness: 0.32,
    metalness: 0.9,
  });
  const magenta = new THREE.MeshBasicMaterial({ color: '#ec4899', toneMapped: false });

  // Outer ceremonial porcelain cradle with completely open central aperture!
  const outerRing = new THREE.Mesh(new THREE.TorusGeometry(radius, radius * 0.11, 18, 64), porcelain);
  g.add(outerRing);
  const innerMetal = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.86, radius * 0.025, 12, 64), champagne);
  g.add(innerMetal);

  if (kind === 'crown') {
    // Twin upward swept points echoing METHEAD.PLG's iconic silhouette!
    for (const sx of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.22, radius * 0.95, 6), porcelain);
      horn.position.set(sx * radius * 0.72, radius * 0.92, 0);
      horn.rotation.z = -sx * 0.38;
      g.add(horn);
      const collar = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.17, 0.025, 8, 24), cyanEnamel);
      collar.position.set(sx * radius * 0.56, radius * 0.56, 0);
      collar.rotation.x = Math.PI / 2;
      g.add(collar);
    }
    const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), magenta);
    jewel.position.set(0, radius * 1.02, radius * 0.12);
    g.add(jewel);
  } else if (kind === 'hand') {
    // 5 radiating ceramic arches around the open glove cradle
    for (let i = 0; i < 5; i++) {
      const a = -1.0 + i * 0.5;
      const arch = new THREE.Mesh(new THREE.BoxGeometry(0.13, radius * 0.52, 0.14), porcelain);
      arch.position.set(Math.sin(a) * radius * 1.08, Math.cos(a) * radius * 1.04, 0);
      arch.rotation.z = -a;
      g.add(arch);
    }
    const wrist = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.42, radius * 0.5, 0.22, 24), magenta);
    wrist.position.set(0, -radius * 1.08, 0);
    g.add(wrist);
  } else {
    // Orbital optical stabilizer fins strictly outside the open ring perimeter (never crossing the orb!)
    for (const sx of [-1, 1]) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(radius * 0.36, 0.14, 0.28), cyanEnamel);
      fin.position.set(sx * radius * 1.24, 0, 0);
      g.add(fin);
    }
  }
  return g;
}

export async function buildGapChamber(opts = {}) {
  const onHighFiveCallback = typeof opts.onHighFive === 'function' ? opts.onHighFive : null;
  const onWaveBackCallback = typeof opts.onWaveBack === 'function' ? opts.onWaveBack : null;
  const onWing2DemoCallback = typeof opts.onWing2Demo === 'function' ? opts.onWing2Demo : null;
  const onMidnightCueCallback = typeof opts.onMidnightCue === 'function' ? opts.onMidnightCue : null;
  const onEncoreUnlockedCallback = typeof opts.onEncoreUnlocked === 'function' ? opts.onEncoreUnlocked : null;
  const onEncoreEventCallback = typeof opts.onEncoreEvent === 'function' ? opts.onEncoreEvent : null;
  const onMidnightMaestroCallback = typeof opts.onMidnightMaestro === 'function' ? opts.onMidnightMaestro : null;
  const knowsVisitor = Boolean(opts.knowsVisitor);
  const knowsMaestro = Boolean(opts.knowsMaestro);
  const group = new THREE.Group();
  group.name = 'MuseumInTheGapChamber';
  const gltfLoader = new GLTFLoader();
  const whaleMigration = createWhaleMigration({
    parentGroup: group,
    sound: opts.sound || null,
    onToast: opts.onToast || null,
    onChime: opts.onChime || null,
    onStateChange: opts.onMigrationStateChange || null,
    onScoreComplete: opts.onMigrationScore || null,
  });
  let migMetheadSrc = null;
  let migHandSrc = null;
  let migWhaleSrc = null;

  // Monumental rose-limestone Pink Foundation Floor (echoing ROOM5.WLD BLOCK.PLG pedestal!)
  const floorTexCanvas = document.createElement('canvas');
  floorTexCanvas.width = floorTexCanvas.height = 1024;
  const fctx = floorTexCanvas.getContext('2d');
  const fg = fctx.createRadialGradient(512, 512, 24, 512, 512, 512);
  fg.addColorStop(0.0, '#6e455c');
  fg.addColorStop(0.35, '#462c3f');
  fg.addColorStop(0.75, '#1d1428');
  fg.addColorStop(1.0, '#0a0814');
  fctx.fillStyle = fg;
  fctx.fillRect(0, 0, 1024, 1024);
  fctx.strokeStyle = 'rgba(44, 240, 255, 0.18)';
  fctx.lineWidth = 3;
  for (const r of [110, 220, 340, 460]) {
    fctx.beginPath();
    fctx.arc(512, 512, r, 0, Math.PI * 2);
    fctx.stroke();
  }
  fctx.strokeStyle = 'rgba(255, 190, 110, 0.14)';
  fctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    fctx.beginPath();
    fctx.moveTo(512 + Math.cos(a) * 110, 512 + Math.sin(a) * 110);
    fctx.lineTo(512 + Math.cos(a) * 500, 512 + Math.sin(a) * 500);
    fctx.stroke();
  }
  const fTex = new THREE.CanvasTexture(floorTexCanvas);
  fTex.colorSpace = THREE.SRGBColorSpace;
  fTex.anisotropy = 8;

  // Load FREE local RTX 5080 ComfyUI Tatami PBR stone textures (graceful fallback if absent)
  const texLoader = new THREE.TextureLoader();
  const loadOptTex = async (url, isColor = false, repeatX = 1, repeatY = 1) => {
    try {
      const tex = await texLoader.loadAsync(url);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
      tex.anisotropy = 8;
      if (isColor) tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    } catch {
      return null;
    }
  };
  const [tatamiBase, tatamiNorm, tatamiRough, tatamiAo] = await Promise.all([
    loadOptTex(assetUrl('commissions/museum-in-the-gap/runtime/textures/gap_marble_basecolor.png'), true, 6, 6),
    loadOptTex(assetUrl('commissions/museum-in-the-gap/runtime/textures/gap_marble_normal.png'), false, 6, 6),
    loadOptTex(assetUrl('commissions/museum-in-the-gap/runtime/textures/gap_marble_roughness.png'), false, 6, 6),
    loadOptTex(assetUrl('commissions/museum-in-the-gap/runtime/textures/gap_marble_ao.png'), false, 6, 6),
  ]);

  const floorMat = tatamiBase
    ? new THREE.MeshStandardMaterial({
        color: '#9b7b92',
        map: tatamiBase,
        normalMap: tatamiNorm,
        normalScale: new THREE.Vector2(0.55, 0.55),
        roughnessMap: tatamiRough,
        aoMap: tatamiAo,
        aoMapIntensity: 0.55,
        roughness: 0.98,
        metalness: 0.08,
        envMapIntensity: 0.56,
      })
    : new THREE.MeshStandardMaterial({ map: fTex, roughness: 0.42, metalness: 0.22 });

  const floorGeo = new THREE.CircleGeometry(24, 72);
  floorGeo.setAttribute('uv2', floorGeo.attributes.uv);
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  // Translucent cathedral radial inlay ring decal over the Tatami PBR stone floor
  if (tatamiBase) {
    const inlayCanvas = document.createElement('canvas');
    inlayCanvas.width = inlayCanvas.height = 1024;
    const ictx = inlayCanvas.getContext('2d');
    ictx.clearRect(0, 0, 1024, 1024);
    ictx.strokeStyle = 'rgba(44, 240, 255, 0.22)';
    ictx.lineWidth = 3;
    for (const r of [110, 220, 340, 460]) {
      ictx.beginPath();
      ictx.arc(512, 512, r, 0, Math.PI * 2);
      ictx.stroke();
    }
    ictx.strokeStyle = 'rgba(255, 190, 110, 0.16)';
    ictx.lineWidth = 2;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ictx.beginPath();
      ictx.moveTo(512 + Math.cos(a) * 110, 512 + Math.sin(a) * 110);
      ictx.lineTo(512 + Math.cos(a) * 500, 512 + Math.sin(a) * 500);
      ictx.stroke();
    }
    const inlayTex = new THREE.CanvasTexture(inlayCanvas);
    inlayTex.colorSpace = THREE.SRGBColorSpace;
    inlayTex.anisotropy = 8;
    const inlay = new THREE.Mesh(
      new THREE.CircleGeometry(24, 72),
      new THREE.MeshBasicMaterial({ map: inlayTex, transparent: true, depthWrite: false, toneMapped: false })
    );
    inlay.rotation.x = -Math.PI / 2;
    inlay.position.y = 0.005;
    group.add(inlay);
  }

  let pedTatamiMat = null;
  if (tatamiBase) {
    const pedBase = tatamiBase.clone(); pedBase.needsUpdate = true; pedBase.repeat.set(3, 1);
    const pedNorm = tatamiNorm ? tatamiNorm.clone() : null; if (pedNorm) { pedNorm.needsUpdate = true; pedNorm.repeat.set(3, 1); }
    const pedRough = tatamiRough ? tatamiRough.clone() : null; if (pedRough) { pedRough.needsUpdate = true; pedRough.repeat.set(3, 1); }
    const pedAo = tatamiAo ? tatamiAo.clone() : null; if (pedAo) { pedAo.needsUpdate = true; pedAo.repeat.set(3, 1); }
    pedTatamiMat = new THREE.MeshStandardMaterial({
      color: '#b689a8',
      emissive: '#261422',
      emissiveIntensity: 0.42,
      map: pedBase,
      normalMap: pedNorm,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: pedRough,
      aoMap: pedAo,
      aoMapIntensity: 0.45,
      roughness: 0.84,
      metalness: 0.16,
      envMapIntensity: 0.82,
    });
  }

  // Cathedral obsidian-indigo twilight dome
  const domeMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
      uRib: { value: 0 },
      uShimmer: { value: 0 },
    },
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime;
      uniform float uRib;
      uniform float uShimmer;
      varying vec3 vD;
      void main() {
        float h = clamp(vD.y, 0.0, 1.0);
        vec3 col = mix(vec3(0.09, 0.05, 0.14), vec3(0.015, 0.025, 0.075), pow(h, 0.65));
        float rib = pow(abs(sin(atan(vD.x, -vD.z) * 6.0)), 24.0) * (1.0 - smoothstep(0.65, 0.98, h));
        col += vec3(0.08, 0.22, 0.30) * rib * 0.45 * (1.0 + uRib * 0.8);
        float shimmer = exp(-pow((vD.y - 0.18) * 5.0, 2.0)) * (0.75 + 0.25 * sin(uTime * 0.6 + vD.x * 4.0));
        col += vec3(0.28, 0.08, 0.22) * shimmer * 0.45 * (1.0 + uShimmer * 1.2);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  group.add(new THREE.Mesh(new THREE.SphereGeometry(42, 36, 22), domeMat));

  // Architectural plinths beneath the 3 reliquary sockets
  const socketDefs = [
    { key: 'crown', pos: [0, 2.35, -4.5], radius: 1.38, label: 'THE FIRST CROWN', era: 'METHEAD.PLG · 1992 · 26 TRIS', detail: 'Contemporary Reliquary · 2026', accent: '#2cf0ff', kind: 'crown' },
    { key: 'hand', pos: [-5.1, 2.15, -2.0], radius: 1.08, label: 'THE HAND THAT REMEMBERS', era: 'HANDSM.FIG · JULY 1992', detail: 'Contemporary Reliquary · 2026', accent: '#ff47c2', kind: 'hand' },
    { key: 'eye', pos: [5.1, 2.15, -2.0], radius: 1.08, label: 'THE EYE OF THE FIRST INTERNET', era: 'TEMPLE.WRL · 1997 ORB', detail: 'Contemporary Reliquary · 2026', accent: '#ffcf56', kind: 'eye' },
  ];

  const slots = new Map();
  const housingGroups = [];
  const accentPoolLights = [];
  const relicPoolLights = new Map();
  const w1Uplights = [];
  const w2Uplights = [];
  let w1BrassTrimMat = null;
  let w2BrassTrimMat = null;
  const _gapReact = {
    gGap: 0,
    gongWaveAge: 99,
    fluteArcPhase: 0,
    colA: new THREE.Color('#a78bfa'),
    colB: new THREE.Color('#ffcf56'),
    mpColA: new THREE.Color('#2cf0ff'),
    mpColB: new THREE.Color('#ffcf56'),
  };
  const relicSpinners = [];
  const legacyPedestals = [];
  const sanctuaryArchGroup = new THREE.Group();
  sanctuaryArchGroup.name = 'GapSanctuaryArchitecture';
  group.add(sanctuaryArchGroup);
  housingGroups.push(sanctuaryArchGroup);

  // Sprint 20: 2-step circular marble ceremonial dais (FREE local Tatami PBR, hides in Archival Revelation!)
  if (tatamiBase) {
    const daisBase = tatamiBase.clone(); daisBase.needsUpdate = true; daisBase.repeat.set(4, 4);
    const daisNorm = tatamiNorm ? tatamiNorm.clone() : null; if (daisNorm) { daisNorm.needsUpdate = true; daisNorm.repeat.set(4, 4); }
    const daisRough = tatamiRough ? tatamiRough.clone() : null; if (daisRough) { daisRough.needsUpdate = true; daisRough.repeat.set(4, 4); }
    const daisAo = tatamiAo ? tatamiAo.clone() : null; if (daisAo) { daisAo.needsUpdate = true; daisAo.repeat.set(4, 4); }
    const daisMat = new THREE.MeshStandardMaterial({
      color: '#a8849e',
      map: daisBase,
      normalMap: daisNorm,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: daisRough,
      aoMap: daisAo,
      aoMapIntensity: 0.45,
      roughness: 0.88,
      metalness: 0.14,
      envMapIntensity: 0.72,
    });
    const step1Geo = new THREE.CylinderGeometry(8.6, 8.8, 0.09, 64);
    step1Geo.setAttribute('uv2', step1Geo.attributes.uv);
    const step1 = new THREE.Mesh(step1Geo, daisMat);
    step1.position.set(0, 0.045, -2.4);
    sanctuaryArchGroup.add(step1);

    const step2Geo = new THREE.CylinderGeometry(7.5, 7.65, 0.09, 64);
    step2Geo.setAttribute('uv2', step2Geo.attributes.uv);
    const step2 = new THREE.Mesh(step2Geo, daisMat);
    step2.position.set(0, 0.135, -2.4);
    sanctuaryArchGroup.add(step2);

    const brassTrimMat = new THREE.MeshStandardMaterial({ color: '#c8a862', emissive: '#c8a862', emissiveIntensity: 0, roughness: 0.32, metalness: 0.82, envMapIntensity: 1.2 });
    w1BrassTrimMat = brassTrimMat;
    const trim1 = new THREE.Mesh(new THREE.TorusGeometry(8.6, 0.024, 10, 96), brassTrimMat);
    trim1.rotation.x = Math.PI / 2;
    trim1.position.set(0, 0.092, -2.4);
    sanctuaryArchGroup.add(trim1);
    const trim2 = new THREE.Mesh(new THREE.TorusGeometry(7.5, 0.024, 10, 96), brassTrimMat);
    trim2.rotation.x = Math.PI / 2;
    trim2.position.set(0, 0.182, -2.4);
    sanctuaryArchGroup.add(trim2);
  }

  for (const def of socketDefs) {
    // Stepped rose-marble pedestal column (fallback until gap-altar-plinth.glb loads)
    const pedGeo = new THREE.CylinderGeometry(def.radius * 0.62, def.radius * 0.78, 0.72, 32);
    pedGeo.setAttribute('uv2', pedGeo.attributes.uv);
    const ped = new THREE.Mesh(
      pedGeo,
      pedTatamiMat || new THREE.MeshStandardMaterial({ color: '#3b2434', roughness: 0.35, metalness: 0.35 })
    );
    ped.position.set(def.pos[0], 0.36, def.pos[2]);
    group.add(ped);
    legacyPedestals.push(ped);

    const trim = new THREE.Mesh(
      new THREE.TorusGeometry(def.radius * 0.64, 0.032, 10, 48),
      new THREE.MeshBasicMaterial({ color: def.accent, toneMapped: false })
    );
    trim.rotation.x = Math.PI / 2;
    trim.position.set(def.pos[0], 0.725, def.pos[2]);
    group.add(trim);
    legacyPedestals.push(trim);

    // Subtle colored reflection pool beneath each reliquary housing (fades during Archival Revelation!)
    const pool = new THREE.PointLight(def.accent, 4.9, 6.2, 1.6);
    pool.position.set(def.pos[0], 0.55, def.pos[2] + 0.35);
    group.add(pool);
    accentPoolLights.push({ light: pool, baseIntensity: 4.9 });
    relicPoolLights.set(def.key, { light: pool, baseIntensity: 4.9 });

    // Reliquary Socket Group
    const sGroup = new THREE.Group();
    sGroup.name = `GapSocket_${def.key}`;
    sGroup.position.set(...def.pos);
    if (def.key === 'hand') sGroup.lookAt(0, 2.15, 7.5);
    if (def.key === 'eye') sGroup.lookAt(0, 2.15, 7.5);

    const housing = new THREE.Group();
    housing.add(makePlaceholderHousing(def.kind, def.radius));
    sGroup.add(housing);
    housingGroups.push(housing);

    // "The Breath Between" — faint procedural cyan traveling-wave RingGeometry overlay
    const breathMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uPhase: { value: 0 },
        uIntensity: { value: 0 },
        uColor: { value: new THREE.Color(def.accent) },
      },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform float uPhase;
        uniform float uIntensity;
        uniform vec3 uColor;
        varying vec2 vUv;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float ang = atan(p.y, p.x);
          float travel = 0.5 + 0.5 * cos(ang - uPhase);
          float arc = pow(travel, 3.0);
          float edge = smoothstep(0.0, 0.25, 1.0 - abs(length(p) - 0.88) / 0.14);
          float alpha = uIntensity * (0.28 + 0.72 * arc) * edge;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(uColor * (1.2 + 0.6 * arc), alpha);
        }
      `,
    });
    const breathRing = new THREE.Mesh(
      new THREE.RingGeometry(def.radius * 0.66, def.radius * 0.77, 64),
      breathMat
    );
    breathRing.position.z = 0.14;
    sGroup.add(breathRing);

    const relicAnchor = new THREE.Group();
    sGroup.add(relicAnchor);
    relicSpinners.push({ key: def.key, anchor: relicAnchor });

    // Crisp plaque cleanly below each socket (exposing Hand Oracle's magenta cuff!)
    const cardTex = makeSlotCard(def.label, def.era, def.detail, def.accent);
    const card = new THREE.Mesh(
      new THREE.PlaneGeometry(2.25, 0.62),
      new THREE.MeshBasicMaterial({ map: cardTex, side: THREE.DoubleSide, toneMapped: false })
    );
    const cardY = def.key === 'hand' ? 0.58 : (def.key === 'eye' ? 0.68 : 0.78);
    card.position.set(def.pos[0], cardY, def.pos[2] + def.radius * 0.92);
    card.lookAt(0, 1.5, 9.5);
    sanctuaryArchGroup.add(card);

    group.add(sGroup);
    slots.set(def.key, { def, sGroup, housing, relicAnchor, breathMat, loadedCommission: false });
  }

  // Provenance Banner above the center First Crown (lowered/compacted per Astra #20; fades in Revelation!)
  const bannerTex = makePlaqueCanvas(
    'THE MUSEUM IN THE GAP',
    'AN IMPOSSIBLE SANCTUARY INSIDE 100 MM OF 1992',
    [
      'Recovered 1992–1997 artifacts preserved untouched inside contemporary apertures',
      'RECOVERED: METHEAD.PLG, HANDSM.FIG, temple.wrl · NEW: T3 Preview & Meshy 7 PBR',
    ],
    '#ffcf56'
  );
  const banner = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 1.82),
    new THREE.MeshBasicMaterial({ map: bannerTex, transparent: true, side: THREE.DoubleSide, toneMapped: false })
  );
  banner.position.set(0, 6.08, -5.2);
  sanctuaryArchGroup.add(banner);

  // Clickable "Return to 1992 Room" sign relocated to West transept so Wing 1 & Wing 2 are unobstructed!
  const retTex = makeSlotCard('← RETURN TO 1992 ROOM', 'ROOM5.WLD · EXIT GAP', 'Click or press dock button', '#a78bfa');
  const retMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(2.8, 0.8),
    new THREE.MeshBasicMaterial({ map: retTex, side: THREE.DoubleSide, toneMapped: false })
  );
  retMesh.position.set(-12.8, 2.2, 5.5);
  retMesh.lookAt(0, 2.2, 5.5);
  retMesh.userData.gapAction = 'returnRoom';
  group.add(retMesh);

  // --- Sprint 21: WING 2 — THE CATHEDRAL OF MOTION (South Apse, facing North!) ---
  const wing2Defs = [
    { key: 'leviathan', pos: [-6.4, 2.25, 17.2], radius: 1.08, label: 'THE LEVIATHAN', era: 'WHALE.PLG · c.1995 SCUBA', detail: 'Wing 2 · Contemporary Reliquary', accent: '#2cf0ff', kind: 'eye' },
    { key: 'first_body', pos: [-2.2, 2.35, 19.2], radius: 1.12, label: 'THE FIRST BODY', era: 'METALMAN.FIG · JUNE 1992', detail: 'Wing 2 · Contemporary Reliquary', accent: '#c084fc', kind: 'crown' },
    { key: 'sunday_machine', pos: [2.2, 2.35, 19.2], radius: 1.12, label: 'THE SUNDAY MACHINE', era: 'CAR.WLD · c.1994 ROADSTER', detail: 'Wing 2 · Contemporary Reliquary', accent: '#ffcf56', kind: 'eye' },
    { key: 'heartbeat', pos: [6.4, 2.25, 17.2], radius: 1.08, label: 'THE HEARTBEAT', era: 'SQUISHER.WRL · 1997 SQUISHEE', detail: 'Wing 2 · Contemporary Reliquary', accent: '#ff47c2', kind: 'hand' },
  ];
  const wing2HeartHousings = [];
  if (tatamiBase) {
    const d2b = tatamiBase.clone(); d2b.needsUpdate = true; d2b.repeat.set(4, 4);
    const d2n = tatamiNorm ? tatamiNorm.clone() : null; if (d2n) { d2n.needsUpdate = true; d2n.repeat.set(4, 4); }
    const d2r = tatamiRough ? tatamiRough.clone() : null; if (d2r) { d2r.needsUpdate = true; d2r.repeat.set(4, 4); }
    const d2a = tatamiAo ? tatamiAo.clone() : null; if (d2a) { d2a.needsUpdate = true; d2a.repeat.set(4, 4); }
    const d2Mat = new THREE.MeshStandardMaterial({
      color: '#a8849e',
      map: d2b,
      normalMap: d2n,
      normalScale: new THREE.Vector2(0.55, 0.55),
      roughnessMap: d2r,
      aoMap: d2a,
      aoMapIntensity: 0.45,
      roughness: 0.88,
      metalness: 0.14,
      envMapIntensity: 0.72,
    });
    const s1 = new THREE.Mesh(new THREE.CylinderGeometry(9.2, 9.4, 0.09, 64), d2Mat);
    s1.geometry.setAttribute('uv2', s1.geometry.attributes.uv);
    s1.position.set(0, 0.045, 17.5);
    sanctuaryArchGroup.add(s1);
    const s2 = new THREE.Mesh(new THREE.CylinderGeometry(8.1, 8.25, 0.09, 64), d2Mat);
    s2.geometry.setAttribute('uv2', s2.geometry.attributes.uv);
    s2.position.set(0, 0.135, 17.5);
    sanctuaryArchGroup.add(s2);
    const bTrim = new THREE.MeshStandardMaterial({ color: '#c8a862', emissive: '#c8a862', emissiveIntensity: 0, roughness: 0.32, metalness: 0.82, envMapIntensity: 1.2 });
    w2BrassTrimMat = bTrim;
    const t1 = new THREE.Mesh(new THREE.TorusGeometry(9.2, 0.024, 10, 96), bTrim);
    t1.rotation.x = Math.PI / 2; t1.position.set(0, 0.092, 17.5); sanctuaryArchGroup.add(t1);
    const t2 = new THREE.Mesh(new THREE.TorusGeometry(8.1, 0.024, 10, 96), bTrim);
    t2.rotation.x = Math.PI / 2; t2.position.set(0, 0.182, 17.5); sanctuaryArchGroup.add(t2);
  }
  for (const def of wing2Defs) {
    const pool = new THREE.PointLight(def.accent, 4.6, 6.5, 1.6);
    pool.position.set(def.pos[0], 0.58, def.pos[2] - 0.35);
    group.add(pool);
    accentPoolLights.push({ light: pool, baseIntensity: 4.6 });
    relicPoolLights.set(def.key, { light: pool, baseIntensity: 4.6 });

    const sGroup = new THREE.Group();
    sGroup.name = `GapSocket_${def.key}`;
    sGroup.position.set(...def.pos);
    sGroup.lookAt(0, 2.3, 5.2);

    const housing = new THREE.Group();
    housing.add(makePlaceholderHousing(def.kind, def.radius));
    sGroup.add(housing);
    housingGroups.push(housing);
    if (def.key === 'heartbeat') wing2HeartHousings.push(housing);

    const breathMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uPhase: { value: 0 }, uIntensity: { value: 0 }, uColor: { value: new THREE.Color(def.accent) } },
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `uniform float uPhase; uniform float uIntensity; uniform vec3 uColor; varying vec2 vUv; void main(){ vec2 p = vUv*2.0-1.0; float a = atan(p.y,p.x); float arc = pow(0.5+0.5*cos(a-uPhase),3.0); float e = smoothstep(0.0,0.25,1.0-abs(length(p)-0.88)/0.14); float al = uIntensity*(0.28+0.72*arc)*e; if(al<0.004) discard; gl_FragColor=vec4(uColor*(1.2+0.6*arc),al); }`,
    });
    const bRing = new THREE.Mesh(new THREE.RingGeometry(def.radius * 0.66, def.radius * 0.77, 64), breathMat);
    bRing.position.z = 0.14;
    sGroup.add(bRing);

    const relicAnchor = new THREE.Group();
    sGroup.add(relicAnchor);
    relicSpinners.push({ key: def.key, anchor: relicAnchor });

    const cardTex = makeSlotCard(def.label, def.era, def.detail, def.accent);
    const card = new THREE.Mesh(
      new THREE.PlaneGeometry(2.15, 0.58),
      new THREE.MeshBasicMaterial({ map: cardTex, side: THREE.DoubleSide, toneMapped: false })
    );
    card.position.set(def.pos[0], 0.72, def.pos[2] - def.radius * 0.92);
    card.lookAt(0, 1.5, 5.2);
    sanctuaryArchGroup.add(card);

    group.add(sGroup);
    slots.set(def.key, { def, sGroup, housing, relicAnchor, breathMat, loadedCommission: false });
  }
  const w2BannerTex = makePlaqueCanvas(
    'WING 2 · THE CATHEDRAL OF MOTION',
    '1992 – 1997 · BODIES, LEVIATHANS & MACHINES',
    [
      'Untouched original geometry cradled inside independent contemporary apertures',
      'RECOVERED: WHALE.PLG, METALMAN.FIG, CAR.WLD, squisher.wrl · NEW: T3 + Meshy 7 PBR',
    ],
    '#2cf0ff'
  );
  const w2Banner = new THREE.Mesh(
    new THREE.PlaneGeometry(5.8, 1.85),
    new THREE.MeshBasicMaterial({ map: w2BannerTex, transparent: true, side: THREE.DoubleSide, toneMapped: false })
  );
  w2Banner.position.set(0, 6.65, 20.6);
  w2Banner.rotation.y = Math.PI;
  sanctuaryArchGroup.add(w2Banner);
  // Wing 2 gentle daylight/studio key so roadster, whale, metalman & squishee read richly
  const w2Key = new THREE.DirectionalLight('#fff6e8', 1.65);
  w2Key.position.set(-4, 10, 6);
  group.add(w2Key);

  // Leviathan silhouette rim & front fill (pushed into accentPoolLights so 20e stays pure!)
  const leviathanRim = new THREE.PointLight('#a6f8ff', 10.5, 7.2, 1.35);
  leviathanRim.position.set(-6.4, 3.05, 18.45);
  group.add(leviathanRim);
  accentPoolLights.push({ light: leviathanRim, baseIntensity: 10.5 });
  const leviathanKey = new THREE.PointLight('#ecfcff', 7.2, 6.2, 1.35);
  leviathanKey.position.set(-5.3, 2.55, 15.55);
  group.add(leviathanKey);
  accentPoolLights.push({ light: leviathanKey, baseIntensity: 7.2 });

  // Sanctuary Lighting
  group.add(new THREE.HemisphereLight('#d8e6ff', '#402238', 1.15));
  const key = new THREE.DirectionalLight('#fff6e8', 2.1);
  key.position.set(5, 11, 8);
  group.add(key);
  const rimC = new THREE.DirectionalLight('#2cf0ff', 1.05);
  rimC.position.set(-10, 6, -8);
  group.add(rimC);
  const rimM = new THREE.DirectionalLight('#ff47c2', 0.85);
  rimM.position.set(10, 5, -6);
  group.add(rimM);
  const crownGlow = new THREE.PointLight('#2cf0ff', 8.5, 11, 1.5);
  crownGlow.position.set(0, 2.55, -3.95);
  group.add(crownGlow);
  accentPoolLights.push({ light: crownGlow, baseIntensity: 8.5 });
  const moonBack = new THREE.PointLight('#a78bfa', 14, 16, 1.4);
  moonBack.position.set(0, 8.8, -8.5);
  group.add(moonBack);

  // Subtle floating sanctuary dust motes (zero-AI procedural atmosphere)
  const moteCount = 96;
  const motePos = new Float32Array(moteCount * 3);
  const moteSeed = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i++) {
    const a = (i / moteCount) * Math.PI * 2 * 3.7;
    const r = 1.8 + ((i * 19) % 100) / 100 * 10.5;
    motePos[i * 3] = Math.cos(a) * r;
    motePos[i * 3 + 1] = 0.8 + ((i * 37) % 100) / 100 * 8.2;
    motePos[i * 3 + 2] = -3.0 + Math.sin(a) * r * 0.65;
    moteSeed[i] = i * 0.618;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  const moteBaseY = motePos.slice();
  const moteCanvas = document.createElement('canvas');
  moteCanvas.width = moteCanvas.height = 32;
  const mctx = moteCanvas.getContext('2d');
  const mg = mctx.createRadialGradient(16, 16, 1, 16, 16, 15);
  mg.addColorStop(0.0, 'rgba(220,245,255,0.95)');
  mg.addColorStop(0.45, 'rgba(130,220,255,0.35)');
  mg.addColorStop(1.0, 'rgba(0,0,0,0)');
  mctx.fillStyle = mg;
  mctx.fillRect(0, 0, 32, 32);
  const moteTex = new THREE.CanvasTexture(moteCanvas);
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({ map: moteTex, size: 0.16, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  group.add(motes);

  let canopyMoon = null;
  let handRelicObj = null;
  let handEchoObj = null;
  let handEchoMats = { solid: [], wire: [] };

  // "High Five Across Time" — Cuff warmth light, Tatami floor shockwave & 3.5s luminous monument text
  const handCuffGlow = new THREE.PointLight('#ff47c2', 0, 5.2, 1.4);
  handCuffGlow.position.set(-5.1, 1.05, -1.55);
  group.add(handCuffGlow);

  const shockMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uRadius: { value: 0 },
      uAlpha: { value: 0 },
      uColorA: { value: new THREE.Color('#ff47c2') },
      uColorB: { value: new THREE.Color('#2cf0ff') },
    },
    vertexShader: `varying vec2 vPos; void main(){ vPos = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uRadius;
      uniform float uAlpha;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vPos;
      void main() {
        float d = length(vPos);
        float mainRing = exp(-pow((d - uRadius) / 0.42, 2.0));
        float trailRing = exp(-pow((d - max(0.0, uRadius - 1.35)) / 0.55, 2.0)) * 0.55;
        float glow = max(mainRing, trailRing) * uAlpha;
        if (glow < 0.004) discard;
        vec3 col = mix(uColorA, uColorB, clamp(d / 14.0, 0.0, 1.0));
        gl_FragColor = vec4(col * (1.35 + 0.55 * mainRing), clamp(glow, 0.0, 1.0));
      }
    `,
  });
  const shockPlane = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), shockMat);
  shockPlane.rotation.x = -Math.PI / 2;
  shockPlane.position.set(-5.1, 0.195, -2.0);
  shockPlane.visible = false;
  group.add(shockPlane);

  const hfCanvas = document.createElement('canvas');
  hfCanvas.width = 1024;
  hfCanvas.height = 240;
  const hfCtx = hfCanvas.getContext('2d');
  hfCtx.clearRect(0, 0, 1024, 240);
  hfCtx.fillStyle = 'rgba(12, 8, 24, 0.62)';
  hfCtx.fillRect(28, 24, 968, 192);
  hfCtx.strokeStyle = 'rgba(255, 71, 194, 0.85)';
  hfCtx.lineWidth = 4;
  hfCtx.strokeRect(30, 26, 964, 188);
  hfCtx.textAlign = 'center';
  hfCtx.textBaseline = 'middle';
  hfCtx.fillStyle = '#2cf0ff';
  hfCtx.font = 'bold 54px system-ui, sans-serif';
  hfCtx.fillText('1992  ↔  2026', 512, 88);
  hfCtx.fillStyle = '#f8fafc';
  hfCtx.font = 'bold 40px system-ui, sans-serif';
  hfCtx.fillText('34 YEARS APART. ONE TOUCH.', 512, 160);
  const hfTex = new THREE.CanvasTexture(hfCanvas);
  hfTex.colorSpace = THREE.SRGBColorSpace;
  hfTex.anisotropy = 8;
  const hfBannerMat = new THREE.MeshBasicMaterial({
    map: hfTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const hfBanner = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 1.08), hfBannerMat);
  hfBanner.position.set(-4.4, 4.45, -1.65);
  hfBanner.lookAt(0, 3.0, 9.5);
  hfBanner.visible = false;
  group.add(hfBanner);

  // "The Hand That Waves Back" — gentle recognition banner for returning ★ ONE TOUCH visitors!
  const wbCanvas = document.createElement('canvas');
  wbCanvas.width = 1024;
  wbCanvas.height = 220;
  const wbCtx = wbCanvas.getContext('2d');
  wbCtx.clearRect(0, 0, 1024, 220);
  wbCtx.fillStyle = 'rgba(14, 8, 26, 0.56)';
  wbCtx.fillRect(42, 24, 940, 172);
  wbCtx.strokeStyle = 'rgba(255, 110, 210, 0.72)';
  wbCtx.lineWidth = 3;
  wbCtx.strokeRect(44, 26, 936, 168);
  wbCtx.textAlign = 'center';
  wbCtx.textBaseline = 'middle';
  wbCtx.fillStyle = '#ff9ae6';
  wbCtx.font = 'bold 52px system-ui, sans-serif';
  wbCtx.fillText('1992 REMEMBERS YOU.', 512, 86);
  wbCtx.fillStyle = '#d4e8ff';
  wbCtx.font = 'bold 28px system-ui, sans-serif';
  wbCtx.fillText('WELCOME BACK TO THE GAP', 512, 148);
  const wbTex = new THREE.CanvasTexture(wbCanvas);
  wbTex.colorSpace = THREE.SRGBColorSpace;
  wbTex.anisotropy = 8;
  const wbBannerMat = new THREE.MeshBasicMaterial({
    map: wbTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const wbBanner = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.90), wbBannerMat);
  wbBanner.position.set(-4.5, 4.35, -1.65);
  wbBanner.lookAt(0, 3.0, 9.5);
  wbBanner.visible = false;
  group.add(wbBanner);

  // Wing 2 contemporary demo FX (all gated by housingFade.alpha so 20e Archival Revelation stays pure!)
  const w2DemoKeys = ['leviathan', 'first_body', 'sunday_machine', 'heartbeat'];
  const w2DemoMeta = {
    leviathan: {
      title: 'THE LEVIATHAN',
      era: 'WHALE.PLG · c.1995 VIRTUAL SCUBA',
      subtitle: 'Curved swim arc & sonar echo — untouched original geometry',
      accent: '#2cf0ff',
      duration: 6.0,
      chimeHz: 293.66,
      camera: { position: [-3.95, 2.38, 12.85], target: [-6.4, 2.28, 17.2] },
    },
    first_body: {
      title: 'THE FIRST BODY',
      era: 'METALMAN.FIG · JUNE 1992 (ROOM5.WLD#50)',
      subtitle: '11-segment hierarchical walk & wave — untouched .FIG skeleton',
      accent: '#c084fc',
      duration: 6.0,
      chimeHz: 392.0,
      camera: { position: [-0.88, 2.34, 14.15], target: [-2.2, 2.12, 19.2] },
    },
    sunday_machine: {
      title: 'THE SUNDAY MACHINE',
      era: 'CAR.WLD · c.1994 ROADSTER (CAR.WLD#2)',
      subtitle: 'Dual spinning axles & cruise bounce — untouched 4-wheel rig',
      accent: '#ffcf56',
      duration: 6.0,
      chimeHz: 440.0,
      camera: { position: [1.45, 2.40, 14.35], target: [2.2, 2.30, 19.2] },
    },
    heartbeat: {
      title: 'THE HEARTBEAT',
      era: 'SQUISHER.WRL · 1997 VRML 2.0',
      subtitle: 'Exact 2.0 s pendulum & ColorInterpolator cycle — zero emissive override',
      accent: '#ff47c2',
      duration: 6.0,
      chimeHz: 523.25,
      camera: { position: [3.95, 2.38, 12.85], target: [6.4, 2.28, 17.2] },
    },
  };

  let leviathanRelic = null;
  const leviathanBasePos = new THREE.Vector3();
  const leviathanBaseRot = new THREE.Euler();

  const sonarMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uRadius1: { value: 0 },
      uAlpha1: { value: 0 },
      uRadius2: { value: 0 },
      uAlpha2: { value: 0 },
      uColor: { value: new THREE.Color('#2cf0ff') },
    },
    vertexShader: `varying vec2 vP; void main(){ vP = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uRadius1; uniform float uAlpha1;
      uniform float uRadius2; uniform float uAlpha2;
      uniform vec3 uColor;
      varying vec2 vP;
      void main() {
        float d = length(vP);
        float r1 = exp(-pow((d - uRadius1) / 0.055, 2.0)) * uAlpha1;
        float r2 = exp(-pow((d - uRadius2) / 0.055, 2.0)) * uAlpha2;
        float a = clamp(r1 + r2, 0.0, 1.0);
        if (a < 0.005) discard;
        gl_FragColor = vec4(uColor * 1.45, a);
      }
    `,
  });
  const sonarPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), sonarMat);
  sonarPlane.position.z = 0.16;
  sonarPlane.visible = false;
  slots.get('leviathan')?.sGroup.add(sonarPlane);

  const metalJoints = {};
  const carAxles = { rear: null, front: null, rearBaseRot: null, frontBaseRot: null };
  let carRelic = null;
  const carBasePos = new THREE.Vector3();
  const carBaseRot = new THREE.Euler();
  const carHeadlight = new THREE.PointLight('#ffd27d', 0, 5.5, 1.5);
  carHeadlight.position.set(0.2, 0.08, 1.25);
  slots.get('sunday_machine')?.sGroup.add(carHeadlight);

  let sqNodes = { swing1: null, swing2: null, squishee: null };
  let sqDiffuseMats = [];
  const heartbeatPulseLight = new THREE.PointLight('#ff47c2', 0, 6.2, 1.5);
  heartbeatPulseLight.position.set(6.4, 0.85, 16.45);
  group.add(heartbeatPulseLight);

  const w2DemoCanvas = document.createElement('canvas');
  w2DemoCanvas.width = 1024;
  w2DemoCanvas.height = 240;
  const w2DemoCtx = w2DemoCanvas.getContext('2d');
  const w2DemoTex = new THREE.CanvasTexture(w2DemoCanvas);
  w2DemoTex.colorSpace = THREE.SRGBColorSpace;
  w2DemoTex.anisotropy = 8;
  const w2DemoBannerMat = new THREE.MeshBasicMaterial({
    map: w2DemoTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const w2DemoBanner = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.74), w2DemoBannerMat);
  w2DemoBanner.visible = false;
  group.add(w2DemoBanner);

  // Sprint 23: "The Midnight Performance" — synchronized 24 s Wing 2 conductor symphony (0 cr!)
  const mpCamera = { position: [0, 2.95, 5.2], target: [0, 2.75, 19.2] };
  const mpFloorWaveMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uOrigin: { value: new THREE.Vector2(0, 0) },
      uRadius: { value: 0 },
      uAlpha: { value: 0 },
      uColorA: { value: new THREE.Color('#2cf0ff') },
      uColorB: { value: new THREE.Color('#ffcf56') },
    },
    vertexShader: `varying vec2 vPos; void main(){ vPos = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform vec2 uOrigin;
      uniform float uRadius;
      uniform float uAlpha;
      uniform vec3 uColorA;
      uniform vec3 uColorB;
      varying vec2 vPos;
      void main() {
        float d = length(vPos - uOrigin);
        float mainR = exp(-pow((d - uRadius) / 0.55, 2.0));
        float echoR = exp(-pow((d - max(0.0, uRadius - 2.1)) / 0.65, 2.0)) * 0.45;
        float glow = max(mainR, echoR) * uAlpha;
        if (glow < 0.004) discard;
        vec3 col = mix(uColorA, uColorB, clamp(d / 14.0, 0.0, 1.0));
        gl_FragColor = vec4(col * (1.25 + 0.55 * mainR), clamp(glow, 0.0, 1.0));
      }
    `,
  });
  const mpFloorWave = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), mpFloorWaveMat);
  mpFloorWave.rotation.x = -Math.PI / 2;
  mpFloorWave.position.set(0, 0.196, 17.5);
  mpFloorWave.visible = false;
  group.add(mpFloorWave);

  const mpCanvas = document.createElement('canvas');
  mpCanvas.width = 1024;
  mpCanvas.height = 220;
  const mpCtx = mpCanvas.getContext('2d');
  const mpTex = new THREE.CanvasTexture(mpCanvas);
  mpTex.colorSpace = THREE.SRGBColorSpace;
  mpTex.anisotropy = 8;
  const mpBannerMat = new THREE.MeshBasicMaterial({
    map: mpTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const mpBanner = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 1.03), mpBannerMat);
  mpBanner.position.set(0, 4.92, 19.2);
  mpBanner.rotation.y = Math.PI;
  mpBanner.visible = false;
  group.add(mpBanner);

  function paintMidnightBanner(actTitle, actSub, accent, progress01) {
    const ctx = mpCtx;
    ctx.clearRect(0, 0, 1024, 220);
    ctx.fillStyle = 'rgba(10, 8, 22, 0.86)';
    ctx.fillRect(16, 12, 992, 196);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.strokeRect(20, 16, 984, 188);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = accent;
    ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.fillText('THE MIDNIGHT PERFORMANCE · 1992 – 1997', 512, 54);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 42px system-ui, sans-serif';
    ctx.fillText(actTitle, 512, 110);
    ctx.fillStyle = '#d4e2f4';
    ctx.font = '22px system-ui, sans-serif';
    ctx.fillText(actSub, 512, 158);
    // Subtle progress bar along the bottom edge
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(64, 184, 896, 8);
    ctx.fillStyle = accent;
    ctx.fillRect(64, 184, 896 * Math.max(0, Math.min(1, progress01)), 8);
    mpTex.needsUpdate = true;
  }

  // Sprint 24: "The Midnight Encore" — interactive 8 s record + 8 s replay orchestra (0 cr!)
  const ENCORE_INSTRUMENTS = [
    { key: 'leviathan', index: 1, label: '1 WHALE', accent: '#2cf0ff', hz: 293.66, origin: [-6.4, 0.3] },
    { key: 'first_body', index: 2, label: '2 BODY', accent: '#c084fc', hz: 392.00, origin: [-2.2, -1.7] },
    { key: 'sunday_machine', index: 3, label: '3 CAR', accent: '#ffcf56', hz: 440.00, origin: [2.2, -1.7] },
    { key: 'heartbeat', index: 4, label: '4 HEART', accent: '#ff47c2', hz: 523.25, origin: [6.4, 0.3] },
  ];
  const ENCORE_BY_KEY = Object.fromEntries(ENCORE_INSTRUMENTS.map((i) => [i.key, i]));

  function paintEncoreBanner(mode, notes, progress01) {
    const ctx = mpCtx;
    const isReplay = mode === 'replaying';
    const accent = isReplay ? '#ffcf56' : '#c084fc';
    ctx.clearRect(0, 0, 1024, 220);
    ctx.fillStyle = 'rgba(10, 8, 22, 0.88)';
    ctx.fillRect(16, 12, 992, 196);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.strokeRect(20, 16, 984, 188);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = accent;
    ctx.font = 'bold 23px system-ui, sans-serif';
    ctx.fillText(
      isReplay ? 'ENCORE REPLAY · HARMONIZED IN FIFTHS' : 'THE MIDNIGHT ENCORE · 1 WHALE · 2 BODY · 3 CAR · 4 HEART',
      512,
      48
    );
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 38px system-ui, sans-serif';
    ctx.fillText(
      isReplay ? 'YOUR CATHEDRAL SYMPHONY' : 'CONDUCT YOUR ORCHESTRA (1–4 OR CLICK)',
      512,
      98
    );
    // Live colored note pips timeline across [0..8s]
    const barX = 64;
    const barW = 896;
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(barX, 134, barW, 30);
    for (const n of notes) {
      const meta = ENCORE_BY_KEY[n.key];
      if (!meta) continue;
      const nx = barX + (Math.max(0, Math.min(8.0, n.t)) / 8.0) * barW;
      ctx.beginPath();
      ctx.arc(nx, 149, isReplay ? 10 : 8, 0, Math.PI * 2);
      ctx.fillStyle = meta.accent;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = isReplay ? '#ffffff' : 'rgba(10,8,22,0.85)';
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.18)';
    ctx.fillRect(barX, 180, barW, 10);
    ctx.fillStyle = accent;
    ctx.fillRect(barX, 180, barW * Math.max(0, Math.min(1, progress01)), 10);
    mpTex.needsUpdate = true;
  }

  function paintW2DemoBanner(meta) {
    const ctx = w2DemoCtx;
    ctx.clearRect(0, 0, 1024, 240);
    ctx.fillStyle = 'rgba(10, 8, 22, 0.84)';
    ctx.fillRect(14, 14, 996, 212);
    ctx.strokeStyle = meta.accent;
    ctx.lineWidth = 6;
    ctx.strokeRect(18, 18, 988, 204);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = meta.accent;
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.fillText(meta.era, 512, 62);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 50px system-ui, sans-serif';
    ctx.fillText(meta.title, 512, 124);
    ctx.fillStyle = '#d4e2f4';
    ctx.font = '24px system-ui, sans-serif';
    ctx.fillText(meta.subtitle, 512, 182);
    w2DemoTex.needsUpdate = true;
  }

  // Load the REAL untouched archival relics independently so one failed GLB never clears the sanctuary (Astra 6.3 P2-B)!
  const [roomRes, handRes, templeRes, scubaRes, carRes, squisherRes] = await Promise.allSettled([
    gltfLoader.loadAsync(assetUrl('exhibits/room/original/scene.glb')),
    gltfLoader.loadAsync(assetUrl('exhibits/hand/original/scene.glb')),
    gltfLoader.loadAsync(assetUrl('exhibits/temple/original/scene.glb')),
    gltfLoader.loadAsync(assetUrl('exhibits/scuba/original/scene.glb')),
    gltfLoader.loadAsync(assetUrl('exhibits/car/original/scene.glb')),
    gltfLoader.loadAsync(assetUrl('exhibits/squisher/original/scene.glb')),
  ]);
  const roomGltf = roomRes.status === 'fulfilled' ? roomRes.value : null;
  const handGltf = handRes.status === 'fulfilled' ? handRes.value : null;
  const templeGltf = templeRes.status === 'fulfilled' ? templeRes.value : null;
  const scubaGltf = scubaRes.status === 'fulfilled' ? scubaRes.value : null;
  const carGltf = carRes.status === 'fulfilled' ? carRes.value : null;
  const squisherGltf = squisherRes.status === 'fulfilled' ? squisherRes.value : null;
  for (const [label, res] of [['room', roomRes], ['hand', handRes], ['temple', templeRes], ['scuba', scubaRes], ['car', carRes], ['squisher', squisherRes]]) {
    if (res.status === 'rejected') console.warn(`Gap relic load skipped (${label}):`, res.reason);
  }

  try {
    // 1. METHEAD.PLG (20 verts, 26 tris) — Center Relic AND colossal overhead canopy moon!
    if (roomGltf) {
      roomGltf.scene.updateMatrixWorld(true);
      const metWrap = new THREE.Group();
      roomGltf.scene.traverse((o) => {
        if (o.isMesh && findPlgOnAncestors(o).includes('METHEAD')) {
          const mat = o.material.clone();
          mat.flatShading = true;
          mat.side = THREE.DoubleSide;
          const m = new THREE.Mesh(o.geometry, mat);
          m.applyMatrix4(o.matrixWorld);
          metWrap.add(m);
        }
      });
      if (metWrap.children.length > 0) {
        migMetheadSrc = metWrap.clone(true);
        const relicHead = centerAndScale(metWrap.clone(true), 1.05);
        slots.get('crown').relicAnchor.add(relicHead);
        canopyMoon = centerAndScale(metWrap.clone(true), 3.3);
        canopyMoon.position.set(0, 9.95, -6.5);
        group.add(canopyMoon);
      }
    }

    // 2. HANDSM.FIG (July 1992, Dave Stampe) — Left Relic (palm-facing opening pose!)
    if (handGltf) {
      const handClone = handGltf.scene.clone(true);
      handClone.traverse((o) => {
        if (o.isMesh) {
          const mat = o.material.clone();
          mat.flatShading = true;
          mat.side = THREE.DoubleSide;
          o.material = mat;
        }
      });
      handRelicObj = centerAndScale(handClone, 1.15);
      handRelicObj.rotation.y = 0.25;
      migHandSrc = handRelicObj.clone(true);
      slots.get('hand').relicAnchor.add(handRelicObj);

      // Translucent polygonal echo of untouched HANDSM.FIG for "High Five Across Time" (never mutates original!)
      const echoSolid = handGltf.scene.clone(true);
      const echoSolidMats = [];
      echoSolid.traverse((o) => {
        if (o.isMesh) {
          const em = new THREE.MeshBasicMaterial({
            color: '#ff5ce1',
            transparent: true,
            opacity: 0,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
            toneMapped: false,
          });
          echoSolidMats.push(em);
          o.material = em;
        }
      });
      const echoWire = handGltf.scene.clone(true);
      const echoWireMats = [];
      echoWire.traverse((o) => {
        if (o.isMesh) {
          const wm = new THREE.MeshBasicMaterial({
            color: '#2cf0ff',
            transparent: true,
            opacity: 0,
            wireframe: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            toneMapped: false,
          });
          echoWireMats.push(wm);
          o.material = wm;
        }
      });
      const echoWrap = new THREE.Group();
      echoWrap.add(echoSolid);
      echoWrap.add(echoWire);
      handEchoObj = centerAndScale(echoWrap, 1.15);
      handEchoObj.rotation.y = 0.25;
      handEchoObj.visible = false;
      handEchoMats = { solid: echoSolidMats, wire: echoWireMats };
      slots.get('hand').relicAnchor.add(handEchoObj);
    }

    // 3. temple.wrl OrbAll (1997, David R. Nadeau) — Right Relic (100% untouched original emissives!)
    if (templeGltf) {
      templeGltf.scene.updateMatrixWorld(true);
      const orbWrap = new THREE.Group();
      templeGltf.scene.traverse((o) => {
        if (o.isMesh && findVrmlDefOnAncestors(o, 'OrbAll')) {
          const mat = o.material.clone();
          mat.side = THREE.DoubleSide;
          const m = new THREE.Mesh(o.geometry, mat);
          m.applyMatrix4(o.matrixWorld);
          orbWrap.add(m);
        }
      });
      if (orbWrap.children.length > 0) {
        const orbFitted = centerAndScale(orbWrap, 1.25);
        orbFitted.rotation.x = 0.22;
        slots.get('eye').relicAnchor.add(orbFitted);
      }
    }

    // --- WING 2: UNTOUCHED 1992–1997 MOTION ARTIFACTS ---
    // 4. WHALE.PLG (c.1995, SCUBA) -> The Leviathan
    if (scubaGltf) {
      scubaGltf.scene.updateMatrixWorld(true);
      const whaleWrap = new THREE.Group();
      scubaGltf.scene.traverse((o) => {
        if (o.isMesh && findPlgOnAncestors(o).includes('WHALE')) {
          const mat = o.material.clone();
          mat.flatShading = true;
          mat.side = THREE.DoubleSide;
          const m = new THREE.Mesh(o.geometry, mat);
          m.applyMatrix4(o.matrixWorld);
          whaleWrap.add(m);
        }
      });
      if (whaleWrap.children.length > 0) {
        migWhaleSrc = whaleWrap.clone(true);
        const wf = centerAndScale(whaleWrap, 1.78);
        wf.rotation.y = Math.PI * 0.08;
        leviathanRelic = wf;
        leviathanBasePos.copy(wf.position);
        leviathanBaseRot.copy(wf.rotation);
        slots.get('leviathan').relicAnchor.add(wf);
      }
    }

    // 5. METALMAN.FIG (June 1992, ROOM5.WLD#50) -> The First Body
    if (roomGltf) {
      let metalRoot = null;
      roomGltf.scene.traverse((o) => {
        if (!metalRoot && o.userData?.placementId === 'ROOM5.WLD#50') metalRoot = o;
      });
      if (metalRoot) {
        const mc = metalRoot.clone(true);
        mc.traverse((o) => {
          if (o.isMesh && o.material) {
            const mat = o.material.clone();
            mat.flatShading = true;
            mat.side = THREE.DoubleSide;
            o.material = mat;
          }
          const pid = String(o.userData?.placementId || o.name || '');
          const segMap = {
            'ROOM5.WLD#50.pelvis': 'pelvis',
            'ROOM5.WLD#50.pelvis.chest': 'chest',
            'ROOM5.WLD#50.pelvis.chest.head': 'head',
            'ROOM5.WLD#50.pelvis.chest.left upper arm': 'lUpperArm',
            'ROOM5.WLD#50.pelvis.chest.left upper arm.left forearm': 'lForearm',
            'ROOM5.WLD#50.pelvis.chest.right upper arm': 'rUpperArm',
            'ROOM5.WLD#50.pelvis.chest.right upper arm.right forearm': 'rForearm',
            'ROOM5.WLD#50.pelvis.left thigh': 'lThigh',
            'ROOM5.WLD#50.pelvis.left thigh.left calf': 'lCalf',
            'ROOM5.WLD#50.pelvis.right thigh': 'rThigh',
            'ROOM5.WLD#50.pelvis.right thigh.right calf': 'rCalf',
          };
          const jKey = segMap[pid];
          if (jKey && !metalJoints[jKey]) {
            metalJoints[jKey] = { obj: o, baseRot: o.rotation.clone(), basePos: o.position.clone() };
          }
        });
        const mf = centerAndScale(mc, 1.46);
        slots.get('first_body').relicAnchor.add(mf);
      }
    }

    // 6. CAR.WLD roadster (c.1994, CAR.WLD#2) -> The Sunday Machine
    if (carGltf) {
      carGltf.scene.updateMatrixWorld(true);
      let carRoot = null;
      carGltf.scene.traverse((o) => {
        if (!carRoot && o.userData?.placementId === 'CAR.WLD#2') carRoot = o;
      });
      if (carRoot) {
        const cc = carRoot.clone(true);
        cc.traverse((o) => {
          if (o.isMesh && o.material) {
            const mat = o.material.clone();
            mat.flatShading = true;
            mat.side = THREE.DoubleSide;
            o.material = mat;
          }
          const pid = String(o.userData?.placementId || o.name || '');
          if (pid === 'CAR.WLD#4' && !carAxles.rear) {
            carAxles.rear = o;
            carAxles.rearBaseRot = o.rotation.clone();
          } else if (pid === 'CAR.WLD#7' && !carAxles.front) {
            carAxles.front = o;
            carAxles.frontBaseRot = o.rotation.clone();
          }
        });
        const cf = centerAndScale(cc, 1.72);
        cf.rotation.set(0.14, Math.PI * 0.30, 0);
        carRelic = cf;
        carBasePos.copy(cf.position);
        carBaseRot.copy(cf.rotation);
        slots.get('sunday_machine').relicAnchor.add(cf);
      }
    }

    // 7. squisher.wrl Squishee (1997) -> The Heartbeat (authentic VRML resting splay!)
    if (squisherGltf) {
      const sqClone = squisherGltf.scene.clone(true);
      sqClone.traverse((o) => {
        if (o.isMesh && o.material) {
          const mat = o.material.clone();
          mat.side = THREE.DoubleSide;
          o.material = mat;
        }
        if (o.userData?.vrmlDef === 'Swingee1') sqNodes.swing1 = o;
        else if (o.userData?.vrmlDef === 'Swingee2') sqNodes.swing2 = o;
        else if (o.userData?.vrmlDef === 'Squishee') sqNodes.squishee = o;
      });
      if (sqNodes.swing1) sqNodes.swing1.rotation.z = -0.5;
      if (sqNodes.swing2) sqNodes.swing2.rotation.z = 0.5;
      if (sqNodes.squishee) {
        sqNodes.squishee.traverse((o) => {
          if (o.isMesh && o.material?.color) {
            sqDiffuseMats.push({ mat: o.material, baseColor: o.material.color.clone() });
          }
        });
      }
      const sf = centerAndScale(sqClone, 1.54);
      slots.get('heartbeat').relicAnchor.add(sf);
    }
  } catch (err) {
    console.warn('Gap chamber relic mount warning:', err);
  }

  async function loadCommissionGlb(slotKey, url, mountCfg = null) {
    const slot = slots.get(slotKey);
    if (!slot) return false;
    try {
      const gltf = await gltfLoader.loadAsync(url);
      gltf.scene.traverse((o) => {
        if (o.isMesh && o.material) {
          const mats = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of mats) {
            if (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) {
              m.envMapIntensity = 1.15;
              m.needsUpdate = true;
            }
          }
        }
      });
      const scaleFactor = slot.def.radius * 2.5 * (mountCfg?.scale ?? 1.0);
      const fitted = centerAndScale(gltf.scene, scaleFactor);
      if (mountCfg?.offsetY) fitted.position.y += mountCfg.offsetY;
      if (mountCfg?.offsetX) fitted.position.x += mountCfg.offsetX;
      if (mountCfg?.offsetZ) fitted.position.z += mountCfg.offsetZ;
      if (mountCfg?.rotY) fitted.rotation.y = mountCfg.rotY;
      while (slot.housing.children.length > 0) {
        const old = slot.housing.children[0];
        slot.housing.remove(old);
        old.traverse((obj) => {
          if (obj.geometry) { try { obj.geometry.dispose(); } catch {} }
          if (obj.material) {
            const arr = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of arr) { try { m.dispose(); } catch {} }
          }
        });
      }
      slot.housing.add(fitted);
      slot.loadedCommission = true;
      return true;
    } catch {
      return false;
    }
  }

  // Optional aperture-centered mount config + commissioned Meshy 7.5 GLBs (awaited cleanly!)
  let mountConfig = {};
  try {
    const mRes = await fetch(assetUrl('commissions/museum-in-the-gap/runtime/mount.json'));
    if (mRes.ok) mountConfig = await mRes.json();
  } catch {}
  await Promise.all([
    loadCommissionGlb('crown', assetUrl('commissions/museum-in-the-gap/runtime/crown-methead.glb'), mountConfig.crown),
    loadCommissionGlb('hand', assetUrl('commissions/museum-in-the-gap/runtime/hand-oracle.glb'), mountConfig.hand),
    loadCommissionGlb('eye', assetUrl('commissions/museum-in-the-gap/runtime/orbital-eye.glb'), mountConfig.eye),
    loadCommissionGlb('leviathan', assetUrl('commissions/museum-in-the-gap/runtime/wing2-leviathan.glb'), mountConfig.wing2?.leviathan),
    loadCommissionGlb('first_body', assetUrl('commissions/museum-in-the-gap/runtime/wing2-first-body.glb'), mountConfig.wing2?.first_body),
    loadCommissionGlb('sunday_machine', assetUrl('commissions/museum-in-the-gap/runtime/wing2-sunday-machine.glb'), mountConfig.wing2?.sunday_machine),
    loadCommissionGlb('heartbeat', assetUrl('commissions/museum-in-the-gap/runtime/wing2-heartbeat.glb'), mountConfig.wing2?.heartbeat),
  ]);

  // Sprint 20: Load contemporary Gap Sanctuary Architecture GLBs (all fade with Archival Revelation!)
  const archStatus = { arch: false, oculus: false, plinth: false };
  let oculusSpinner = null;
  const applyStdEnv = (root, intensity = 1.1) => {
    root.traverse((o) => {
      if (o.isMesh && o.material) {
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) {
            m.envMapIntensity = intensity;
            m.needsUpdate = true;
          }
        }
      }
    });
  };
  await Promise.all([
    gltfLoader.loadAsync(assetUrl('commissions/museum-in-the-gap/runtime/gap-sanctuary-arch.glb')).then((gltf) => {
      const proto = gltf.scene;
      proto.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(proto);
      const sz = b.getSize(new THREE.Vector3());
      const sc = 9.2 / Math.max(sz.y, 0.01);
      proto.scale.setScalar(sc);
      proto.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(proto);
      const ct = b2.getCenter(new THREE.Vector3());
      proto.position.set(-ct.x, -b2.min.y, -ct.z);
      applyStdEnv(proto, 1.05);

      const angles = [-64, -32, 0, 32, 64];
      const radius = 11.4;
      for (const deg of angles) {
        const rad = THREE.MathUtils.degToRad(deg);
        const ax = Math.sin(rad) * radius;
        const az = -2.0 - Math.cos(rad) * radius;
        const inst = proto.clone(true);
        const wrap = new THREE.Group();
        wrap.position.set(ax, 0, az);
        wrap.lookAt(0, 0, -2.0);
        wrap.add(inst);
        sanctuaryArchGroup.add(wrap);
      }
      // Subtle uplights bathing the fluted porcelain arches (Wing 1 North Apse)
      for (const [lx, lz, col, inten] of [[-7.2, -9.2, '#6ce6ff', 3.4], [0, -11.6, '#ffd690', 4.0], [7.2, -9.2, '#ff86dc', 3.2]]) {
        const ul = new THREE.PointLight(col, inten, 16, 1.4);
        ul.position.set(lx, 2.2, lz);
        sanctuaryArchGroup.add(ul);
        accentPoolLights.push({ light: ul, baseIntensity: inten });
        w1Uplights.push({ light: ul, baseIntensity: inten });
      }
      // Wing 2 South Apse Cathedral of Motion (5 matching ribbed arches!)
      for (const deg of angles) {
        const rad = THREE.MathUtils.degToRad(deg);
        const ax = Math.sin(rad) * 11.8;
        const az = 17.5 + Math.cos(rad) * 11.8;
        const inst = proto.clone(true);
        const wrap = new THREE.Group();
        wrap.position.set(ax, 0, az);
        wrap.lookAt(0, 0, 17.5);
        wrap.add(inst);
        sanctuaryArchGroup.add(wrap);
      }
      for (const [lx, lz, col, inten] of [[-7.6, 23.8, '#2cf0ff', 3.4], [0, 26.2, '#ffd690', 4.0], [7.6, 23.8, '#ff47c2', 3.4]]) {
        const ul = new THREE.PointLight(col, inten, 16, 1.4);
        ul.position.set(lx, 2.2, lz);
        sanctuaryArchGroup.add(ul);
        accentPoolLights.push({ light: ul, baseIntensity: inten });
        w2Uplights.push({ light: ul, baseIntensity: inten });
      }
      archStatus.arch = true;
    }).catch((err) => console.warn('Gap sanctuary arch load skipped:', err)),

    gltfLoader.loadAsync(assetUrl('commissions/museum-in-the-gap/runtime/gap-celestial-oculus.glb')).then((gltf) => {
      const oc = gltf.scene;
      oc.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(oc);
      const sz = b.getSize(new THREE.Vector3());
      const sc = 6.4 / Math.max(sz.x, sz.y, 0.01);
      oc.scale.setScalar(sc);
      oc.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(oc);
      const ct = b2.getCenter(new THREE.Vector3());
      oc.position.set(-ct.x, -ct.y, -ct.z);
      applyStdEnv(oc, 1.2);
      const tiltGroup = new THREE.Group();
      tiltGroup.position.set(0, 9.95, -6.5);
      tiltGroup.rotation.x = 0.22;
      oculusSpinner = new THREE.Group();
      oculusSpinner.add(oc);
      tiltGroup.add(oculusSpinner);
      sanctuaryArchGroup.add(tiltGroup);
      archStatus.oculus = true;
    }).catch((err) => console.warn('Gap celestial oculus load skipped:', err)),

    gltfLoader.loadAsync(assetUrl('commissions/museum-in-the-gap/runtime/gap-altar-plinth.glb')).then((gltf) => {
      const proto = gltf.scene;
      proto.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(proto);
      const sz = b.getSize(new THREE.Vector3());
      const sc = 0.62 / Math.max(sz.y, 0.01);
      proto.scale.setScalar(sc);
      proto.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(proto);
      const ct = b2.getCenter(new THREE.Vector3());
      proto.position.set(-ct.x, -b2.min.y, -ct.z);
      applyStdEnv(proto, 1.1);
      for (const def of [...socketDefs, ...wing2Defs]) {
        const inst = proto.clone(true);
        const w = new THREE.Group();
        w.position.set(def.pos[0], 0.175, def.pos[2]);
        w.scale.setScalar(def.key === 'crown' ? 1.18 : 1.0);
        w.add(inst);
        sanctuaryArchGroup.add(w);
      }
      for (const lp of legacyPedestals) lp.visible = false;
      archStatus.plinth = true;
    }).catch((err) => console.warn('Gap altar plinth load skipped:', err)),
  ]);

  const viewpoints = [
    { id: 'vista', label: 'Vista', position: [0, 3.05, 13.0], target: [0, 3.95, -4.5] },
    { id: 'hand', label: 'Hand Oracle', position: [-4.15, 3.05, 2.65], target: [-5.1, 1.88, -2.0] },
    { id: 'crown', label: 'First Crown', position: [0, 3.15, 0.9], target: [0, 2.02, -4.5] },
    { id: 'eye', label: 'Orbital Eye', position: [5.0, 3.15, 2.85], target: [5.1, 1.88, -2.0] },
    { id: 'moon', label: 'Oculus', position: [0, 2.2, 5.4], target: [0, 8.9, -6.2] },
    { id: 'wing2', label: 'Wing 2', position: [0, 3.05, 4.8], target: [0, 2.55, 19.2] },
    { id: 'wing2_close', label: 'W2 Close', position: [0.0, 2.22, 14.0], target: [0.0, 2.04, 19.2] },
  ];

  // Curatorial Housing Fade Reveal state (0.9 s smooth fade between enclosures & bare 1992-1997 artifacts!)
  const housingFade = { target: 1, alpha: 1 };
  const housingMatCache = [];
  function rebuildHousingMatCache() {
    housingMatCache.length = 0;
    for (const h of housingGroups) {
      h.traverse((o) => {
        if (!o.isMesh || !o.material) return;
        const mats = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of mats) {
          if (housingMatCache.some((e) => e.mat === m)) continue;
          housingMatCache.push({
            mat: m,
            origTransparent: Boolean(m.transparent),
            origOpacity: m.opacity ?? 1,
            origDepthWrite: m.depthWrite ?? true,
          });
        }
      });
    }
  }
  rebuildHousingMatCache();

  function applyHousingAlpha(alpha) {
    const visible = alpha > 0.015;
    for (const h of housingGroups) h.visible = visible;
    for (const pl of accentPoolLights) pl.light.intensity = pl.baseIntensity * alpha;
    if (!visible) {
      whaleMigration.cancel();
      w2DemoBanner.visible = false;
      mpBanner.visible = false;
      mpFloorWave.visible = false;
      sonarPlane.visible = false;
      shockPlane.visible = false;
      hfBanner.visible = false;
      wbBanner.visible = false;
      if (handEchoObj) handEchoObj.visible = false;
      handCuffGlow.intensity = 0;
      carHeadlight.intensity = 0;
      heartbeatPulseLight.intensity = 0;
    } else if (w2DemoBannerMat.opacity > 0) {
      w2DemoBannerMat.opacity = Math.min(w2DemoBannerMat.opacity, alpha);
    }
    for (const entry of housingMatCache) {
      const m = entry.mat;
      const fading = alpha < 0.995;
      m.transparent = fading ? true : entry.origTransparent;
      m.opacity = entry.origOpacity * alpha;
      m.depthWrite = fading ? false : entry.origDepthWrite;
      m.needsUpdate = true;
    }
  }

  // "The Breath Between" wave state (6s traveling response, 8s cooldown)
  const breath = {
    active: false,
    elapsed: 0,
    cooldown: 0,
    originKey: 'crown',
    order: ['crown', 'hand', 'eye'],
    gazeKey: null,
    gazeHold: 0,
    gazeLatchedKey: null,
    lastTime: 0,
  };
  const rayDir = new THREE.Vector3();
  const toSlot = new THREE.Vector3();
  const slotWorld = new THREE.Vector3();

  function triggerBreath(originKey = 'crown') {
    if (breath.cooldown > 0 || !slots.has(originKey)) return false;
    breath.active = true;
    breath.elapsed = 0;
    breath.cooldown = 8.0;
    breath.originKey = originKey;
    const others = ['hand', 'crown', 'eye'].filter((k) => k !== originKey);
    breath.order = [originKey, ...others];
    return true;
  }

  const highFive = { active: false, elapsed: 0, cooldown: 0 };
  const waveBack = { active: false, elapsed: 0, fired: false };
  const hfHandWorld = new THREE.Vector3();

  const w2Demo = {
    active: false,
    key: null,
    elapsed: 0,
    duration: 6.0,
    bannerOpacity: 0,
    wheelAngle: 0,
    demoMetric: 0,
    triggerCount: 0,
  };

  function resetWing2DemoPose(key) {
    if (key === 'leviathan') {
      if (leviathanRelic) {
        leviathanRelic.position.copy(leviathanBasePos);
        leviathanRelic.rotation.copy(leviathanBaseRot);
      }
      sonarPlane.visible = false;
      sonarMat.uniforms.uAlpha1.value = 0;
      sonarMat.uniforms.uAlpha2.value = 0;
    } else if (key === 'first_body') {
      for (const j of Object.values(metalJoints)) {
        j.obj.rotation.copy(j.baseRot);
        j.obj.position.copy(j.basePos);
      }
    } else if (key === 'sunday_machine') {
      if (carRelic) {
        carRelic.position.copy(carBasePos);
        carRelic.rotation.copy(carBaseRot);
      }
      if (carAxles.rear && carAxles.rearBaseRot) carAxles.rear.rotation.copy(carAxles.rearBaseRot);
      if (carAxles.front && carAxles.frontBaseRot) carAxles.front.rotation.copy(carAxles.frontBaseRot);
      carHeadlight.intensity = 0;
      w2Demo.wheelAngle = 0;
    } else if (key === 'heartbeat') {
      if (sqNodes.swing1) sqNodes.swing1.rotation.z = -0.5;
      if (sqNodes.swing2) sqNodes.swing2.rotation.z = 0.5;
      if (sqNodes.squishee) sqNodes.squishee.scale.set(1, 1, 1);
      for (const entry of sqDiffuseMats) entry.mat.color.copy(entry.baseColor);
      heartbeatPulseLight.intensity = 0;
    }
  }

  const mp = {
    active: false,
    elapsed: 0,
    duration: 24.0,
    act: 0,
    lastPaintedKey: '',
    preHousingVisible: true,
    cuesFired: new Set(),
    relicsActive: { leviathan: false, sunday_machine: false, first_body: false, heartbeat: false },
    floorWaveAlpha: 0,
    bannerOpacity: 0,
    runCount: 0,
  };

  const encore = {
    unlocked: knowsMaestro,
    mode: 'idle', // 'idle' | 'recording' | 'replaying'
    elapsed: 0,
    recordDuration: 8.0,
    replayDuration: 8.0,
    notes: [],
    replayIdx: 0,
    replayedNotes: 0,
    pulses: { leviathan: 0, first_body: 0, sunday_machine: 0, heartbeat: 0 },
    floorWaveOrigin: [0, 0],
    floorWaveAge: 99,
    floorWaveColor: '#2cf0ff',
    replaysCompleted: 0,
    maestroAwarded: knowsMaestro,
    preHousingVisible: true,
    lastPaintedKey: '',
  };

  function resetAllWing2Poses() {
    for (const k of w2DemoKeys) resetWing2DemoPose(k);
    for (const k of w2DemoKeys) {
      const s = slots.get(k);
      if (s) s.breathMat.uniforms.uIntensity.value = 0;
    }
    mpFloorWave.visible = false;
    mpFloorWaveMat.uniforms.uAlpha.value = 0;
    mpBanner.visible = false;
    mpBannerMat.opacity = 0;
    mp.floorWaveAlpha = 0;
    mp.bannerOpacity = 0;
    mp.relicsActive = { leviathan: false, sunday_machine: false, first_body: false, heartbeat: false };
    encore.pulses = { leviathan: 0, first_body: 0, sunday_machine: 0, heartbeat: 0 };
    encore.floorWaveAge = 99;
  }

  function fireEncoreImpulse(key, isReplay) {
    const meta = ENCORE_BY_KEY[key];
    const slot = slots.get(key);
    if (!meta || !slot) return false;
    encore.pulses[key] = 1.15;
    encore.floorWaveOrigin = [...meta.origin];
    encore.floorWaveAge = 0;
    encore.floorWaveColor = meta.accent;
    onEncoreEventCallback?.({
      kind: isReplay ? 'replay_note' : 'record_note',
      key,
      hz: meta.hz,
      harmonicHz: isReplay ? meta.hz * 1.498 : null,
      position: [...slot.def.pos],
    });
    return true;
  }

  function stopMidnightEncore(restoreHousings = true) {
    if (encore.mode === 'idle') return false;
    encore.mode = 'idle';
    encore.elapsed = 0;
    encore.replayIdx = 0;
    resetAllWing2Poses();
    if (restoreHousings) {
      housingFade.target = encore.preHousingVisible ? 1 : 0;
      housingFade.alpha = housingFade.target;
      applyHousingAlpha(housingFade.alpha);
    }
    return true;
  }

  function triggerMidnightEncore(triggerOpts = {}) {
    if (whaleMigration.isActive()) whaleMigration.cancel();
    if (w2Demo.active && w2Demo.key) {
      resetWing2DemoPose(w2Demo.key);
      w2Demo.active = false;
      w2Demo.key = null;
      w2DemoBanner.visible = false;
      w2DemoBannerMat.opacity = 0;
    }
    if (mp.active) {
      mp.active = false;
      mp.act = 0;
      mp.elapsed = 0;
    }
    resetAllWing2Poses();
    encore.preHousingVisible = housingFade.target > 0.5;
    encore.unlocked = true;
    encore.mode = 'recording';
    encore.elapsed = 0;
    encore.notes = [];
    encore.replayIdx = 0;
    encore.replayedNotes = 0;
    encore.lastPaintedKey = '';
    housingFade.target = 1;
    if (housingFade.alpha < 0.99) {
      housingFade.alpha = 1;
      applyHousingAlpha(1);
    }
    paintEncoreBanner('recording', [], 0);
    mpBanner.visible = true;
    mpBannerMat.opacity = 1;
    onEncoreEventCallback?.({
      kind: 'start_recording',
      camera: mpCamera,
      focusCamera: triggerOpts.focusCamera !== false,
    });
    return { accepted: true, mode: 'recording', duration: encore.recordDuration, camera: mpCamera };
  }

  function playEncoreNote(keyOrIndex) {
    if (encore.mode !== 'recording') return { accepted: false, reason: 'not_recording' };
    let key = null;
    if (typeof keyOrIndex === 'number') {
      const found = ENCORE_INSTRUMENTS.find((i) => i.index === keyOrIndex);
      key = found ? found.key : null;
    } else if (ENCORE_BY_KEY[keyOrIndex]) {
      key = keyOrIndex;
    }
    if (!key) return { accepted: false, reason: 'unknown_instrument' };
    if (encore.notes.length >= 32) return { accepted: false, reason: 'cap_reached' };
    encore.notes.push({ key, t: Number(encore.elapsed.toFixed(3)) });
    encore.lastPaintedKey = '';
    fireEncoreImpulse(key, false);
    return { accepted: true, key, count: encore.notes.length, t: Number(encore.elapsed.toFixed(3)) };
  }

  function getMidnightEncoreState() {
    const squisheeEmissives = sqDiffuseMats.map(({ mat }) =>
      mat.emissive
        ? [Number(mat.emissive.r.toFixed(4)), Number(mat.emissive.g.toFixed(4)), Number(mat.emissive.b.toFixed(4))]
        : [0, 0, 0]
    );
    return {
      unlocked: encore.unlocked,
      mode: encore.mode,
      elapsed: Number(encore.elapsed.toFixed(3)),
      noteCount: encore.notes.length,
      replayedNotes: encore.replayedNotes,
      replaysCompleted: encore.replaysCompleted,
      maestroAwarded: encore.maestroAwarded,
      pulses: { ...encore.pulses },
      notes: encore.notes.map((n) => ({ ...n })),
      squisheeEmissives,
    };
  }

  function triggerMidnightPerformance(triggerOpts = {}) {
    if (whaleMigration.isActive()) whaleMigration.cancel();
    if (encore.mode !== 'idle') stopMidnightEncore(true);
    if (w2Demo.active && w2Demo.key) {
      resetWing2DemoPose(w2Demo.key);
      w2Demo.active = false;
      w2Demo.key = null;
      w2DemoBanner.visible = false;
      w2DemoBannerMat.opacity = 0;
    }
    resetAllWing2Poses();
    mp.active = true;
    mp.elapsed = 0;
    mp.act = 1;
    mp.lastPaintedKey = '';
    mp.preHousingVisible = housingFade.target > 0.5;
    mp.cuesFired.clear();
    mp.runCount += 1;
    housingFade.target = 1;
    if (housingFade.alpha < 0.99) {
      housingFade.alpha = 1;
      applyHousingAlpha(1);
    }
    onMidnightCueCallback?.({
      act: 1,
      title: 'The Midnight Performance',
      camera: mpCamera,
      focusCamera: triggerOpts.focusCamera !== false,
      notes: [293.66],
      position: [-6.4, 2.25, 17.2],
    });
    return { accepted: true, duration: mp.duration, camera: mpCamera };
  }

  function stopMidnightPerformance(restoreHousings = true) {
    if (!mp.active) return false;
    mp.active = false;
    mp.act = 0;
    mp.elapsed = 0;
    resetAllWing2Poses();
    if (restoreHousings) {
      housingFade.target = mp.preHousingVisible ? 1 : 0;
      housingFade.alpha = housingFade.target;
      applyHousingAlpha(housingFade.alpha);
    }
    return true;
  }

  function getMidnightPerformanceState() {
    const squisheeEmissives = sqDiffuseMats.map(({ mat }) =>
      mat.emissive
        ? [Number(mat.emissive.r.toFixed(4)), Number(mat.emissive.g.toFixed(4)), Number(mat.emissive.b.toFixed(4))]
        : [0, 0, 0]
    );
    return {
      active: mp.active,
      elapsed: Number(mp.elapsed.toFixed(3)),
      duration: mp.duration,
      act: mp.act,
      runCount: mp.runCount,
      relicsActive: { ...mp.relicsActive },
      floorWaveAlpha: Number(mp.floorWaveAlpha.toFixed(4)),
      bannerOpacity: Number(mp.bannerOpacity.toFixed(4)),
      housingAlpha: Number(housingFade.alpha.toFixed(4)),
      accentLightsMaxIntensity: Number(Math.max(0, ...accentPoolLights.map((p) => p.light.intensity)).toFixed(4)),
      squisheeEmissives,
    };
  }

  function triggerWing2Demo(key, triggerOpts = {}) {
    if (whaleMigration.isActive()) return { accepted: false, reason: 'migration' };
    const meta = w2DemoMeta[key];
    const slot = slots.get(key);
    if (!meta || !slot) return { accepted: false };
    if (mp.active) stopMidnightPerformance(true);
    if (encore.mode !== 'idle') stopMidnightEncore();
    if (w2Demo.active && w2Demo.key && w2Demo.key !== key) resetWing2DemoPose(w2Demo.key);
    resetWing2DemoPose(key);
    w2Demo.active = true;
    w2Demo.key = key;
    w2Demo.elapsed = 0;
    w2Demo.duration = meta.duration;
    w2Demo.bannerOpacity = 0;
    w2Demo.demoMetric = 0;
    w2Demo.triggerCount += 1;
    breath.gazeLatchedKey = key;
    breath.gazeHold = 0;
    paintW2DemoBanner(meta);
    w2DemoBanner.position.set(slot.def.pos[0], 4.22, slot.def.pos[2]);
    w2DemoBanner.lookAt(...meta.camera.position);
    w2DemoBanner.visible = housingFade.alpha > 0.015;
    onWing2DemoCallback?.({
      key,
      ...meta,
      position: [...slot.def.pos],
      focusCamera: triggerOpts.focusCamera !== false,
    });
    return { accepted: true, key, camera: meta.camera, title: meta.title };
  }

  function getWing2DemoState() {
    const squisheeEmissives = sqDiffuseMats.map(({ mat }) =>
      mat.emissive
        ? [Number(mat.emissive.r.toFixed(4)), Number(mat.emissive.g.toFixed(4)), Number(mat.emissive.b.toFixed(4))]
        : [0, 0, 0]
    );
    return {
      active: w2Demo.active,
      key: w2Demo.key,
      elapsed: Number(w2Demo.elapsed.toFixed(3)),
      duration: w2Demo.duration,
      bannerOpacity: Number(w2Demo.bannerOpacity.toFixed(4)),
      demoMetric: Number(w2Demo.demoMetric.toFixed(4)),
      triggerCount: w2Demo.triggerCount,
      gazeLatchedKey: breath.gazeLatchedKey,
      squisheeEmissives,
    };
  }

  function triggerWaveBack() {
    if (waveBack.fired || highFive.active) return false;
    waveBack.fired = true;
    waveBack.active = true;
    waveBack.elapsed = 0;
    if (handEchoObj) handEchoObj.visible = true;
    shockPlane.visible = true;
    wbBanner.visible = true;
    onWaveBackCallback?.();
    return true;
  }

  function triggerHighFive() {
    if (whaleMigration.isActive()) return false;
    if (highFive.cooldown > 0) return false;
    waveBack.active = false;
    wbBanner.visible = false;
    wbBannerMat.opacity = 0;
    highFive.active = true;
    highFive.elapsed = 0;
    highFive.cooldown = 8.0;
    if (handEchoObj) handEchoObj.visible = true;
    shockPlane.visible = true;
    hfBanner.visible = true;
    breath.cooldown = 0;
    triggerBreath('hand');
    onHighFiveCallback?.();
    return true;
  }

  return {
    group,
    slots,
    viewpoints,
    returnPortal: retMesh,
    triggerBreath,
    triggerHighFive,
    triggerWaveBack,
    triggerWing2Demo,
    getWing2DemoState,
    triggerMidnightPerformance,
    stopMidnightPerformance,
    getMidnightPerformanceState,
    triggerMidnightEncore,
    playEncoreNote,
    stopMidnightEncore,
    getMidnightEncoreState,
    wing2DemoKeys: w2DemoKeys,
    triggerWhaleMigration(cam = null) {
      if (housingFade.target <= 0.5) {
        opts.onToast?.('Turn Housings On to launch the 100 mm Whale.', 2400);
        return false;
      }
      if (mp.active) stopMidnightPerformance(true);
      if (encore.mode !== 'idle') stopMidnightEncore(true);
      if (w2Demo.active && w2Demo.key) {
        resetWing2DemoPose(w2Demo.key);
        w2Demo.active = false;
        w2Demo.key = null;
        w2DemoBanner.visible = false;
        w2DemoBannerMat.opacity = 0;
      }
      whaleMigration.setSourceAssets({ metheadObj: migMetheadSrc, whaleObj: migWhaleSrc, handObj: migHandSrc });
      return whaleMigration.start(cam);
    },
    cancelWhaleMigration: () => whaleMigration.cancel(),
    getWhaleMigrationState: () => whaleMigration.getDebugState(),
    selectMigration: (rc, sourceId = 'desktop') => whaleMigration.select(rc, sourceId),
    updateMigrationPointer: (rc, sourceId = 'desktop') => whaleMigration.updatePointer(rc, sourceId),
    testMigrationRay: (sourceId, u, v) => whaleMigration.testMigrationRay(sourceId, u, v),
    triggerMigrationCrossing: () => whaleMigration.triggerCrossingForQA(),
    isWhaleMigrationActive: () => whaleMigration.isActive(),
    getWaveBackState() {
      return {
        knowsVisitor,
        fired: waveBack.fired,
        active: waveBack.active,
        elapsed: Number(waveBack.elapsed.toFixed(3)),
        bannerOpacity: Number(wbBannerMat.opacity.toFixed(4)),
        waveAngle: Number((handEchoObj?.rotation.z ?? 0).toFixed(4)),
      };
    },
    getHighFiveState() {
      return {
        active: highFive.active,
        elapsed: Number(highFive.elapsed.toFixed(3)),
        cooldown: Number(highFive.cooldown.toFixed(3)),
        echoOpacity: Number((handEchoMats.solid[0]?.opacity ?? 0).toFixed(4)),
        shockwaveRadius: Number(shockMat.uniforms.uRadius.value.toFixed(3)),
        bannerOpacity: Number(hfBannerMat.opacity.toFixed(4)),
      };
    },
    getBreathState() {
      const intensities = {};
      for (const [k, s] of slots.entries()) {
        intensities[k] = Number(s.breathMat.uniforms.uIntensity.value.toFixed(4));
      }
      return {
        active: breath.active,
        elapsed: Number(breath.elapsed.toFixed(3)),
        cooldown: Number(breath.cooldown.toFixed(3)),
        originKey: breath.originKey,
        intensities,
      };
    },
    setHousingVisible(visible, instant = false) {
      const next = visible ? 1 : 0;
      const wasHidden = housingFade.target === 0;
      housingFade.target = next;
      if (instant) {
        housingFade.alpha = next;
        applyHousingAlpha(next);
      } else if (visible && wasHidden) {
        triggerBreath('crown');
      }
    },
    getHousingState() {
      return {
        targetVisible: housingFade.target > 0.5,
        alpha: Number(housingFade.alpha.toFixed(4)),
        accentLightsMaxIntensity: Number(Math.max(0, ...accentPoolLights.map((p) => p.light.intensity)).toFixed(4)),
      };
    },
    getReactiveYield() {
      const eff = _gapReact.gGap * housingFade.alpha;
      return {
        gGap: Number(eff.toFixed(4)),
        yieldGain: Number(eff.toFixed(4)),
      };
    },
    getArchitectureStatus() {
      return { ...archStatus };
    },
    loadCommissionGlb,
    update(dt, time, activeCamera = null, controllerPositions = [], reactive = null) {
      const safeDt = Math.max(0, Math.min(dt || 0, 0.25));
      // Smooth 0.9 s curatorial fade for contemporary enclosures
      if (Math.abs(housingFade.alpha - housingFade.target) > 0.001) {
        const step = safeDt / 0.9;
        housingFade.alpha =
          housingFade.alpha < housingFade.target
            ? Math.min(housingFade.target, housingFade.alpha + step)
            : Math.max(housingFade.target, housingFade.alpha - step);
        applyHousingAlpha(housingFade.alpha);
      }
      domeMat.uniforms.uTime.value = time;
      if (canopyMoon) canopyMoon.rotation.y = time * 0.14;
      if (oculusSpinner) oculusSpinner.rotation.z = -time * 0.06;
      const hbActive = (w2Demo.active && w2Demo.key === 'heartbeat') || (mp.active && mp.relicsActive.heartbeat) || (encore.mode !== 'idle' && encore.pulses.heartbeat > 0.01);
      const hbAmp = hbActive ? 0.24 : 0.12;
      const hbFreq = hbActive ? 3.14159 : 1.1;
      for (const hh of wing2HeartHousings) hh.rotation.z = Math.sin(time * hbFreq) * hbAmp;
      relicSpinners.forEach(({ key: sKey, anchor: r }, i) => {
        const isDemoOwner = (w2Demo.active && w2Demo.key === sKey) || (mp.active && mp.relicsActive[sKey]) || (encore.mode !== 'idle' && encore.pulses[sKey] > 0.01);
        if (sKey === 'hand' && handRelicObj) {
          r.rotation.y = Math.sin(time * 0.6) * 0.35;
        } else if (sKey === 'heartbeat') {
          r.rotation.y = isDemoOwner ? r.rotation.y * (1 - Math.min(1, safeDt * 6)) : Math.sin(time * 0.55) * 0.24;
        } else if (sKey === 'first_body') {
          if (isDemoOwner) {
            const targetY = -Math.PI * 0.32;
            let diff = targetY - r.rotation.y;
            diff = Math.atan2(Math.sin(diff), Math.cos(diff));
            r.rotation.y += diff * Math.min(1, safeDt * 5.0);
          } else {
            r.rotation.y = -Math.PI * 0.36 + Math.sin(time * 0.52) * 0.16;
          }
        } else if (sKey === 'leviathan') {
          if (isDemoOwner) {
            const targetY = 0;
            let diff = targetY - r.rotation.y;
            diff = Math.atan2(Math.sin(diff), Math.cos(diff));
            r.rotation.y += diff * Math.min(1, safeDt * 4.0);
          } else {
            r.rotation.y = Math.sin(time * 0.42) * 0.28;
          }
        } else if (isDemoOwner) {
          const targetY = 0;
          let diff = targetY - r.rotation.y;
          diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          r.rotation.y += diff * Math.min(1, safeDt * 4.0);
        } else {
          r.rotation.y = time * (i === 0 ? 0.52 : 0.38) + i * 0.8;
        }
        r.position.y = isDemoOwner ? 0 : Math.sin(time * 1.4 + i * 1.5) * 0.08;
      });

      // Gentle ambient dust drift (modulated softly by bass/fx when reactive!)
      const alphaNow = housingFade.alpha;
      const rfGap = reactive;
      let tGap = 1.0;
      if (mp.active || encore.mode !== 'idle' || alphaNow <= 0.001) tGap = 0;
      else if (highFive.active || waveBack.active) tGap = Math.min(tGap, 0.25);
      else if (w2Demo.active) tGap = Math.min(tGap, 0.50);
      else if (breath.active) tGap = Math.min(tGap, 0.70);
      if (!rfGap) {
        _gapReact.gGap = 0;
      } else {
        const aG = 1 - Math.exp(-safeDt / (tGap < _gapReact.gGap ? 0.35 : 1.0));
        _gapReact.gGap += (tGap - _gapReact.gGap) * aG;
      }
      const gGap = rfGap && rfGap.active ? _gapReact.gGap * alphaNow * (rfGap.gain ?? 1.0) : 0;
      const gBass = rfGap?.active ? (rfGap.bass ?? 0) : 0;
      const gSyn = rfGap?.active ? (rfGap.synths ?? 0) : 0;
      const gFx = rfGap?.active ? (rfGap.fx ?? 0) : 0;
      const gPulse = rfGap?.active ? (rfGap.drumsPulse ?? 0) : 0;
      const gGong = rfGap?.active ? (rfGap.gong ?? gFx * 0.8) : 0;
      const gDidge = rfGap?.active ? (rfGap.didge ?? gBass * 0.8) : 0;
      const gFlute = rfGap?.active ? (rfGap.flute ?? gFx * 0.8) : 0;
      const gTabla = rfGap?.active ? (rfGap.tabla ?? gPulse * 0.7) : 0;
      const moteAmp = 0.24 * (1 + Math.min(0.65, 0.5 * gGap * gBass));
      const posAttr = moteGeo.getAttribute('position');
      for (let i = 0; i < moteCount; i++) {
        posAttr.array[i * 3 + 1] = moteBaseY[i * 3 + 1] + Math.sin(time * 0.45 + moteSeed[i] * 6.0) * moteAmp;
      }
      posAttr.needsUpdate = true;
      motes.material.opacity = Math.min(0.80, 0.55 * (1 + 0.4 * gGap * gFx));

      // "The Breath Between" + Wing 2 gaze-hold trigger (1.5s dwell, active-demo guard & gaze-exit latch!)
      if (breath.cooldown > 0) breath.cooldown = Math.max(0, breath.cooldown - safeDt);
      if (activeCamera) {
        activeCamera.getWorldDirection(rayDir);
        const camWorldPos = _gapReact.camWorldPos || (_gapReact.camWorldPos = new THREE.Vector3());
        activeCamera.getWorldPosition(camWorldPos);
        let hitKey = null;
        let bestDot = 0.965;
        for (const [k, s] of slots.entries()) {
          s.sGroup.getWorldPosition(slotWorld);
          toSlot.subVectors(slotWorld, camWorldPos).normalize();
          const d = rayDir.dot(toSlot);
          if (d > bestDot) { bestDot = d; hitKey = k; }
        }
        // Clear gaze latch once visitor looks away or moves to a different reliquary
        if (!hitKey || hitKey !== breath.gazeLatchedKey) {
          breath.gazeLatchedKey = null;
        }
        const canTriggerWing2 = Boolean(hitKey && w2DemoMeta[hitKey] && !whaleMigration.isActive() && !w2Demo.active && !mp.active && encore.mode === 'idle' && hitKey !== breath.gazeLatchedKey);
        const canTriggerBreath = Boolean(hitKey && !w2DemoMeta[hitKey] && !whaleMigration.isActive() && !breath.active && !mp.active && encore.mode === 'idle' && breath.cooldown <= 0 && hitKey !== breath.gazeLatchedKey);
        if (canTriggerWing2 || canTriggerBreath) {
          if (hitKey === breath.gazeKey) {
            breath.gazeHold += safeDt;
            if (breath.gazeHold >= 1.5) {
              breath.gazeLatchedKey = hitKey;
              breath.gazeHold = 0;
              if (w2DemoMeta[hitKey]) triggerWing2Demo(hitKey, { focusCamera: false });
              else triggerBreath(hitKey);
            }
          } else {
            breath.gazeKey = hitKey;
            breath.gazeHold = 0;
          }
        } else {
          breath.gazeKey = hitKey;
          breath.gazeHold = 0;
        }
      }

      // Wing 2 interactive motion demos (6.0 s, zero material overrides on archival geometry!)
      if (w2Demo.active && w2Demo.key) {
        w2Demo.elapsed += safeDt;
        const t = w2Demo.elapsed;
        const dur = w2Demo.duration;
        const u = Math.min(1, t / dur);
        const sIn = Math.min(1, t / 0.45);
        const sOut = Math.min(1, (dur - t) / 0.45);
        const sm = (v) => v * v * (3 - 2 * v);
        const env = sm(Math.max(0, Math.min(1, Math.min(sIn, sOut))));
        const contAlpha = housingFade.alpha;

        w2Demo.bannerOpacity = env * contAlpha;
        w2DemoBannerMat.opacity = w2Demo.bannerOpacity;
        w2DemoBanner.visible = w2Demo.bannerOpacity > 0.01;

        if (w2Demo.key === 'leviathan' && leviathanRelic) {
          const theta = u * Math.PI * 2;
          const ox = Math.sin(theta) * 0.22 * env;
          const oy = Math.sin(theta * 2) * 0.12 * env;
          const oz = Math.cos(theta) * 0.14 * env;
          leviathanRelic.position.set(leviathanBasePos.x + ox, leviathanBasePos.y + oy, leviathanBasePos.z + oz);
          leviathanRelic.rotation.set(
            leviathanBaseRot.x + Math.cos(theta * 2) * 0.14 * env,
            leviathanBaseRot.y + Math.sin(theta) * 0.36 * env,
            leviathanBaseRot.z - Math.cos(theta) * 0.12 * env
          );
          const ping1 = Math.max(0, t - 0.25);
          const ping2 = Math.max(0, t - 2.6);
          const p1a = ping1 > 0 && ping1 < 2.2 ? (1 - ping1 / 2.2) * 0.85 * contAlpha : 0;
          const p2a = ping2 > 0 && ping2 < 2.2 ? (1 - ping2 / 2.2) * 0.72 * contAlpha : 0;
          sonarMat.uniforms.uRadius1.value = Math.min(0.95, ping1 * 0.44);
          sonarMat.uniforms.uAlpha1.value = p1a;
          sonarMat.uniforms.uRadius2.value = Math.min(0.95, ping2 * 0.44);
          sonarMat.uniforms.uAlpha2.value = p2a;
          sonarPlane.visible = p1a > 0.008 || p2a > 0.008;
          w2Demo.demoMetric = Math.abs(ox) + Math.abs(oy) + Math.abs(oz) + p1a + p2a;
        } else if (w2Demo.key === 'first_body') {
          const stride = u * Math.PI * 6;
          const swing = Math.sin(stride) * env;
          const wave = Math.sin(t * 7.8) * env;
          if (metalJoints.lThigh) metalJoints.lThigh.obj.rotation.x = metalJoints.lThigh.baseRot.x + swing * 0.42;
          if (metalJoints.rThigh) metalJoints.rThigh.obj.rotation.x = metalJoints.rThigh.baseRot.x - swing * 0.42;
          if (metalJoints.lCalf) metalJoints.lCalf.obj.rotation.x = metalJoints.lCalf.baseRot.x + Math.max(0, -swing) * 0.48;
          if (metalJoints.rCalf) metalJoints.rCalf.obj.rotation.x = metalJoints.rCalf.baseRot.x + Math.max(0, swing) * 0.48;
          if (metalJoints.lUpperArm) metalJoints.lUpperArm.obj.rotation.x = metalJoints.lUpperArm.baseRot.x - swing * 0.36;
          if (metalJoints.rUpperArm) {
            metalJoints.rUpperArm.obj.rotation.z = metalJoints.rUpperArm.baseRot.z + 2.02 * env;
            metalJoints.rUpperArm.obj.rotation.x = metalJoints.rUpperArm.baseRot.x + wave * 0.14;
          }
          if (metalJoints.rForearm) {
            metalJoints.rForearm.obj.rotation.z = metalJoints.rForearm.baseRot.z + 0.55 * env + wave * 0.32;
          }
          if (metalJoints.head) metalJoints.head.obj.rotation.x = metalJoints.head.baseRot.x + Math.sin(t * 2.4) * 0.14 * env;
          if (metalJoints.pelvis) metalJoints.pelvis.obj.position.y = metalJoints.pelvis.basePos.y + Math.abs(Math.sin(stride)) * 0.04 * env;
          w2Demo.demoMetric = Math.abs(swing) + Math.abs(2.02 * env) + Math.abs(wave);
        } else if (w2Demo.key === 'sunday_machine') {
          w2Demo.wheelAngle += safeDt * 7.5 * env;
          if (carAxles.rear && carAxles.rearBaseRot) carAxles.rear.rotation.z = carAxles.rearBaseRot.z + w2Demo.wheelAngle;
          if (carAxles.front && carAxles.frontBaseRot) carAxles.front.rotation.z = carAxles.frontBaseRot.z + w2Demo.wheelAngle;
          if (carRelic) {
            carRelic.position.y = carBasePos.y + Math.sin(t * 8.2) * 0.032 * env;
            carRelic.rotation.x = carBaseRot.x + Math.sin(t * 4.1) * 0.035 * env;
          }
          carHeadlight.intensity = 6.2 * env * contAlpha;
          w2Demo.demoMetric = w2Demo.wheelAngle + carHeadlight.intensity;
        } else if (w2Demo.key === 'heartbeat') {
          const phase = (t % 2.0) / 2.0;
          const peak = phase <= 0.5 ? phase * 2 : (1.0 - phase) * 2;
          if (sqNodes.swing1) sqNodes.swing1.rotation.z = -0.5 + peak * 0.32 * env;
          if (sqNodes.swing2) sqNodes.swing2.rotation.z = 0.5 - peak * 0.32 * env;
          if (sqNodes.squishee) {
            sqNodes.squishee.scale.set(
              1.0 - 0.5 * peak * env,
              1.0 + 0.4 * peak * env,
              1.0 + 0.4 * peak * env
            );
          }
          // Authentic VRML 2.0 diffuse ColorInterpolator (NEVER modifies emissive!)
          const r = peak * env + (1 - env) * 0;
          const g = 0.5 * (1 - peak * env);
          const b = 1.0 - peak * env;
          for (const entry of sqDiffuseMats) {
            entry.mat.color.setRGB(
              entry.baseColor.r * (1 - env) + r * env,
              entry.baseColor.g * (1 - env) + g * env,
              entry.baseColor.b * (1 - env) + b * env
            );
          }
          heartbeatPulseLight.intensity = (1.6 + 8.0 * peak) * env * contAlpha;
          w2Demo.demoMetric = peak + Math.abs(1.0 - (sqNodes.squishee?.scale.x ?? 1.0));
        }

        if (t >= dur) {
          const finishedKey = w2Demo.key;
          resetWing2DemoPose(finishedKey);
          w2Demo.active = false;
          w2Demo.key = null;
          w2Demo.bannerOpacity = 0;
          w2Demo.demoMetric = 0;
          w2DemoBanner.visible = false;
          w2DemoBannerMat.opacity = 0;
        }
      }

      // Sprint 23: "The Midnight Performance" — 24.0 s synchronized Wing 2 cathedral symphony!
      if (mp.active) {
        mp.elapsed += safeDt;
        const t = mp.elapsed;
        const dur = mp.duration;
        const sm = (v) => { const c = Math.max(0, Math.min(1, v)); return c * c * (3 - 2 * c); };
        const act = t < 5.0 ? 1 : t < 10.0 ? 2 : t < 15.5 ? 3 : t < 20.5 ? 4 : 5;
        mp.act = act;

        // Fire one-shot spatial chime cues at each act transition
        const fireCue = (id, notes, pos, title) => {
          if (mp.cuesFired.has(id)) return;
          mp.cuesFired.add(id);
          onMidnightCueCallback?.({ act, title, notes, position: pos, focusCamera: false });
        };
        if (act === 2) fireCue('act2', [369.99, 440.0], [2.2, 2.35, 19.2], 'Act II · Ignition & Answer');
        if (act === 3) fireCue('act3', [392.0, 493.88], [-2.2, 2.35, 19.2], 'Act III · The First Body');
        if (act === 4) fireCue('act4', [293.66, 369.99, 440.0, 587.33], [0, 2.6, 18.2], 'Act IV · Full Cathedral Crescendo');
        if (act === 5) fireCue('act5', [293.66], [0, 2.6, 18.2], 'Act V · Archival Silence');

        // Act V smoothly dissolves contemporary sanctuary to alpha=0, then restores at t=23.7s
        if (t >= 20.5 && t < 23.7) housingFade.target = 0;
        else if (t >= 23.7) housingFade.target = mp.preHousingVisible ? 1 : 0;
        const contAlpha = housingFade.alpha;

        // Act banner text & visibility (strictly gated by contAlpha so Act V stays pure!)
        const bannerInfo = {
          1: ['ACT I · CALL OF THE DEEP', 'WHALE.PLG awakens with dual cyan sonar pings', '#2cf0ff'],
          2: ['ACT II · IGNITION & ANSWER', 'CAR.WLD roadster answers with headlights & spinning wheels', '#ffcf56'],
          3: ['ACT III · THE FIRST BODY', 'METALMAN.FIG marches forward and salutes the conductor', '#c084fc'],
          4: ['ACT IV · FULL CATHEDRAL CRESCENDO', 'All 4 relics locked to the 2.0 s Heartbeat rhythm', '#ff47c2'],
          5: ['ACT V · ARCHIVAL SILENCE', '1992 – 1997 · untouched geometry endures', '#94a3b8'],
        }[act];
        const bucket = Math.floor(t * 10);
        const paintKey = `${act}:${bucket}`;
        if (paintKey !== mp.lastPaintedKey) {
          mp.lastPaintedKey = paintKey;
          paintMidnightBanner(bannerInfo[0], bannerInfo[1], bannerInfo[2], t / dur);
        }
        const bEnv = Math.min(sm(t / 0.5), sm((20.8 - t) / 0.6));
        mp.bannerOpacity = bEnv * contAlpha;
        mpBannerMat.opacity = mp.bannerOpacity;
        mpBanner.visible = mp.bannerOpacity > 0.01;

        // 1. THE LEVIATHAN (active 0.0 -> 23.8 s; locked to shared 2.0 s Heartbeat rhythm in Act IV!)
        const levEnv = Math.min(sm(t / 0.6), sm((dur - t) / 0.8));
        mp.relicsActive.leviathan = levEnv > 0.02;
        if (leviathanRelic) {
          const sharedBeat = act === 4 ? (((t - 15.5) % 2.0) / 2.0) * Math.PI * 2 : (t / 6.0) * Math.PI * 2;
          const ox = Math.sin(sharedBeat) * 0.22 * levEnv;
          const oy = Math.sin(sharedBeat * 2) * 0.12 * levEnv;
          const oz = Math.cos(sharedBeat) * 0.14 * levEnv;
          const act5Yaw = act === 5 ? 0.24 : 0;
          leviathanRelic.position.set(leviathanBasePos.x + ox, leviathanBasePos.y + oy, leviathanBasePos.z + oz);
          leviathanRelic.rotation.set(
            leviathanBaseRot.x + Math.cos(sharedBeat * 2) * 0.14 * levEnv,
            leviathanBaseRot.y + Math.sin(sharedBeat) * 0.36 * levEnv + act5Yaw,
            leviathanBaseRot.z - Math.cos(sharedBeat) * 0.12 * levEnv
          );
          const pingT1 = t >= 0.6 && t < 5.0 ? (t - 0.6) % 2.2 : (t >= 15.5 && t < 20.5 ? (t - 15.5) % 2.0 : -1);
          const pingT2 = t >= 2.8 && t < 5.6 ? t - 2.8 : -1;
          const p1a = pingT1 >= 0 && pingT1 < 1.9 ? (1 - pingT1 / 1.9) * 0.88 * contAlpha : 0;
          const p2a = pingT2 >= 0 && pingT2 < 1.9 ? (1 - pingT2 / 1.9) * 0.72 * contAlpha : 0;
          sonarMat.uniforms.uRadius1.value = Math.min(0.95, Math.max(0, pingT1) * 0.48);
          sonarMat.uniforms.uAlpha1.value = p1a;
          sonarMat.uniforms.uRadius2.value = Math.min(0.95, Math.max(0, pingT2) * 0.48);
          sonarMat.uniforms.uAlpha2.value = p2a;
          sonarPlane.visible = p1a > 0.008 || p2a > 0.008;
        }

        // 2. THE SUNDAY MACHINE (active 5.0 -> 23.8 s)
        const carEnv = t >= 5.0 ? Math.min(sm((t - 5.0) / 0.6), sm((dur - t) / 0.8)) : 0;
        mp.relicsActive.sunday_machine = carEnv > 0.02;
        if (carEnv > 0) {
          w2Demo.wheelAngle += safeDt * 7.8 * carEnv;
          if (carAxles.rear && carAxles.rearBaseRot) carAxles.rear.rotation.z = carAxles.rearBaseRot.z + w2Demo.wheelAngle;
          if (carAxles.front && carAxles.frontBaseRot) carAxles.front.rotation.z = carAxles.frontBaseRot.z + w2Demo.wheelAngle;
          if (carRelic) {
            const carBeat = act === 4 ? (((t - 15.5) % 2.0) / 2.0) * Math.PI * 4 : t * 8.2;
            carRelic.position.y = carBasePos.y + Math.sin(carBeat) * 0.036 * carEnv;
            carRelic.rotation.x = carBaseRot.x + Math.sin(carBeat * 0.5) * 0.035 * carEnv;
          }
          const hbPulse = act === 2 ? (0.55 + 0.45 * Math.pow(Math.sin((t - 5.0) * 2.4), 2)) : 0.85;
          carHeadlight.intensity = 7.2 * hbPulse * carEnv * contAlpha;
        } else {
          carHeadlight.intensity = 0;
        }

        // 3. THE FIRST BODY (active 10.0 -> 23.8 s)
        const fbEnv = t >= 10.0 ? Math.min(sm((t - 10.0) / 0.6), sm((dur - t) / 0.8)) : 0;
        mp.relicsActive.first_body = fbEnv > 0.02;
        if (fbEnv > 0) {
          const stride = (t - 10.0) * Math.PI * 1.0; // synced to 2.0 s Heartbeat period!
          const swing = Math.sin(stride) * fbEnv;
          const wave = Math.sin(t * 7.4) * fbEnv;
          if (metalJoints.lThigh) metalJoints.lThigh.obj.rotation.x = metalJoints.lThigh.baseRot.x + swing * 0.42;
          if (metalJoints.rThigh) metalJoints.rThigh.obj.rotation.x = metalJoints.rThigh.baseRot.x - swing * 0.42;
          if (metalJoints.lCalf) metalJoints.lCalf.obj.rotation.x = metalJoints.lCalf.baseRot.x + Math.max(0, -swing) * 0.48;
          if (metalJoints.rCalf) metalJoints.rCalf.obj.rotation.x = metalJoints.rCalf.baseRot.x + Math.max(0, swing) * 0.48;
          if (metalJoints.lUpperArm) metalJoints.lUpperArm.obj.rotation.x = metalJoints.lUpperArm.baseRot.x - swing * 0.36;
          if (metalJoints.rUpperArm) {
            metalJoints.rUpperArm.obj.rotation.z = metalJoints.rUpperArm.baseRot.z + 2.02 * fbEnv;
            metalJoints.rUpperArm.obj.rotation.x = metalJoints.rUpperArm.baseRot.x + wave * 0.14;
          }
          if (metalJoints.rForearm) metalJoints.rForearm.obj.rotation.z = metalJoints.rForearm.baseRot.z + 0.55 * fbEnv + wave * 0.32;
          if (metalJoints.head) metalJoints.head.obj.rotation.x = metalJoints.head.baseRot.x + Math.sin(t * 2.6) * 0.14 * fbEnv;
          if (metalJoints.pelvis) metalJoints.pelvis.obj.position.y = metalJoints.pelvis.basePos.y + Math.abs(Math.sin(stride)) * 0.04 * fbEnv;
        }

        // 4. THE HEARTBEAT (exact 2.0 s VRML cycle, zero emissive override; active 15.5 -> 23.8 s)
        const hbEnv = t >= 15.5 ? Math.min(sm((t - 15.5) / 0.5), sm((dur - t) / 0.8)) : 0;
        mp.relicsActive.heartbeat = hbEnv > 0.02;
        if (hbEnv > 0) {
          const phase = ((t - 15.5) % 2.0) / 2.0;
          const peak = phase <= 0.5 ? phase * 2 : (1.0 - phase) * 2;
          if (sqNodes.swing1) sqNodes.swing1.rotation.z = -0.5 + peak * 0.32 * hbEnv;
          if (sqNodes.swing2) sqNodes.swing2.rotation.z = 0.5 - peak * 0.32 * hbEnv;
          if (sqNodes.squishee) {
            sqNodes.squishee.scale.set(
              1.0 - 0.5 * peak * hbEnv,
              1.0 + 0.4 * peak * hbEnv,
              1.0 + 0.4 * peak * hbEnv
            );
          }
          const r = peak * hbEnv;
          const g = 0.5 * (1 - peak * hbEnv);
          const b = 1.0 - peak * hbEnv;
          for (const entry of sqDiffuseMats) {
            entry.mat.color.setRGB(
              entry.baseColor.r * (1 - hbEnv) + r * hbEnv,
              entry.baseColor.g * (1 - hbEnv) + g * hbEnv,
              entry.baseColor.b * (1 - hbEnv) + b * hbEnv
            );
          }
          heartbeatPulseLight.intensity = (2.0 + 9.0 * peak) * hbEnv * contAlpha;
        } else {
          heartbeatPulseLight.intensity = 0;
        }

        // Traveling Wing 2 Breath rings + Dais Floor Ripple Wave
        const fwMat = mpFloorWaveMat.uniforms;
        if (act === 1) {
          fwMat.uOrigin.value.set(-6.4, 0.3);
          const wt = (t - 0.6) % 2.4;
          fwMat.uRadius.value = Math.max(0, wt) * 5.8;
          fwMat.uAlpha.value = wt >= 0 && wt < 2.2 ? (1 - wt / 2.2) * 0.68 * contAlpha : 0;
          fwMat.uColorA.value.set('#2cf0ff');
          fwMat.uColorB.value.set('#a78bfa');
        } else if (act === 2) {
          fwMat.uOrigin.value.set(2.2, -1.7);
          const wt = (t - 5.2) % 2.4;
          fwMat.uRadius.value = Math.max(0, wt) * 5.5;
          fwMat.uAlpha.value = wt >= 0 && wt < 2.2 ? (1 - wt / 2.2) * 0.68 * contAlpha : 0;
          fwMat.uColorA.value.set('#ffcf56');
          fwMat.uColorB.value.set('#ff47c2');
        } else if (act === 3 || act === 4) {
          fwMat.uOrigin.value.set(0, 0);
          const cycle = act === 4 ? 2.0 : 2.5;
          const wt = (t - (act === 4 ? 15.5 : 10.0)) % cycle;
          fwMat.uRadius.value = (wt / cycle) * 10.5;
          fwMat.uAlpha.value = (1 - wt / cycle) * (act === 4 ? 0.85 : 0.62) * contAlpha;
          fwMat.uColorA.value.set(act === 4 ? '#ff47c2' : '#c084fc');
          fwMat.uColorB.value.set(act === 4 ? '#ffcf56' : '#2cf0ff');
        } else {
          fwMat.uAlpha.value = 0;
        }
        mp.floorWaveAlpha = fwMat.uAlpha.value;
        mpFloorWave.visible = fwMat.uAlpha.value > 0.008;

        // Synchronized Wing 2 Breath rings during Crescendo (Act IV)
        w2DemoKeys.forEach((k, idx) => {
          const s = slots.get(k);
          if (!s) return;
          const activeNow = mp.relicsActive[k] && contAlpha > 0.02;
          if (activeNow && act === 4) {
            const p = ((t - 15.5) % 2.0) / 2.0;
            const pulse = Math.sin(p * Math.PI);
            s.breathMat.uniforms.uIntensity.value = (0.35 + 0.55 * pulse) * contAlpha;
            s.breathMat.uniforms.uPhase.value = t * 4.5 + idx * 1.1;
          } else if (activeNow) {
            s.breathMat.uniforms.uIntensity.value = 0.25 * contAlpha;
            s.breathMat.uniforms.uPhase.value = t * 2.8 + idx;
          } else {
            s.breathMat.uniforms.uIntensity.value = 0;
          }
        });

        if (t >= dur) {
          mp.active = false;
          mp.act = 0;
          mp.elapsed = 0;
          resetAllWing2Poses();
          housingFade.target = mp.preHousingVisible ? 1 : 0;
          housingFade.alpha = housingFade.target;
          applyHousingAlpha(housingFade.alpha);
          if (!encore.unlocked) {
            encore.unlocked = true;
            onEncoreUnlockedCallback?.();
          }
        }
      }

      // Sprint 24: "The Midnight Encore" — interactive 8 s record + 8 s harmonized replay!
      if (encore.mode !== 'idle') {
        encore.elapsed += safeDt;
        const contAlpha = housingFade.alpha;
        const isReplay = encore.mode === 'replaying';
        const dur = isReplay ? encore.replayDuration : encore.recordDuration;

        if (isReplay) {
          while (encore.replayIdx < encore.notes.length && encore.notes[encore.replayIdx].t <= encore.elapsed) {
            const n = encore.notes[encore.replayIdx];
            encore.replayIdx += 1;
            encore.replayedNotes += 1;
            fireEncoreImpulse(n.key, true);
          }
        }

        const bucket = Math.floor(encore.elapsed * 10);
        const pKey = `${encore.mode}:${encore.notes.length}:${bucket}`;
        if (pKey !== encore.lastPaintedKey) {
          encore.lastPaintedKey = pKey;
          paintEncoreBanner(encore.mode, encore.notes, encore.elapsed / dur);
        }
        mpBannerMat.opacity = contAlpha;
        mpBanner.visible = contAlpha > 0.01;

        // Advance per-relic impulse decays (1.15 s burst each)
        for (const k of w2DemoKeys) {
          if (encore.pulses[k] > 0) encore.pulses[k] = Math.max(0, encore.pulses[k] - safeDt);
        }
        const envFor = (k) => {
          const rem = encore.pulses[k];
          if (rem <= 0) return 0;
          return Math.sin(Math.PI * (1 - rem / 1.15));
        };

        const levE = envFor('leviathan');
        if (leviathanRelic) {
          const theta = (1 - encore.pulses.leviathan / 1.15) * Math.PI * 2;
          leviathanRelic.position.set(
            leviathanBasePos.x + Math.sin(theta) * 0.22 * levE,
            leviathanBasePos.y + Math.sin(theta * 2) * 0.10 * levE,
            leviathanBasePos.z + Math.cos(theta) * 0.12 * levE
          );
          leviathanRelic.rotation.set(
            leviathanBaseRot.x + Math.cos(theta) * 0.12 * levE,
            leviathanBaseRot.y + Math.sin(theta) * 0.30 * levE,
            leviathanBaseRot.z
          );
          sonarMat.uniforms.uRadius1.value = Math.min(0.95, (1 - encore.pulses.leviathan / 1.15) * 0.95);
          sonarMat.uniforms.uAlpha1.value = levE * 0.9 * contAlpha;
          sonarMat.uniforms.uAlpha2.value = 0;
          sonarPlane.visible = levE > 0.02 && contAlpha > 0.015;
        }

        const fbE = envFor('first_body');
        if (metalJoints.rUpperArm) metalJoints.rUpperArm.obj.rotation.z = metalJoints.rUpperArm.baseRot.z + 2.02 * fbE;
        if (metalJoints.rForearm) metalJoints.rForearm.obj.rotation.z = metalJoints.rForearm.baseRot.z + 0.55 * fbE + Math.sin(encore.elapsed * 14) * 0.28 * fbE;
        if (metalJoints.lThigh) metalJoints.lThigh.obj.rotation.x = metalJoints.lThigh.baseRot.x + 0.36 * fbE;
        if (metalJoints.rThigh) metalJoints.rThigh.obj.rotation.x = metalJoints.rThigh.baseRot.x - 0.36 * fbE;
        if (metalJoints.head) metalJoints.head.obj.rotation.x = metalJoints.head.baseRot.x + 0.18 * fbE;
        if (metalJoints.pelvis) metalJoints.pelvis.obj.position.y = metalJoints.pelvis.basePos.y + 0.045 * fbE;

        const carE = envFor('sunday_machine');
        if (carE > 0) {
          w2Demo.wheelAngle += safeDt * 12.0 * carE;
          if (carAxles.rear && carAxles.rearBaseRot) carAxles.rear.rotation.z = carAxles.rearBaseRot.z + w2Demo.wheelAngle;
          if (carAxles.front && carAxles.frontBaseRot) carAxles.front.rotation.z = carAxles.frontBaseRot.z + w2Demo.wheelAngle;
        }
        if (carRelic) {
          carRelic.position.y = carBasePos.y + 0.048 * carE;
          carRelic.rotation.x = carBaseRot.x - 0.04 * carE;
        }
        carHeadlight.intensity = 9.0 * carE * contAlpha;

        const hbE = envFor('heartbeat');
        if (sqNodes.swing1) sqNodes.swing1.rotation.z = -0.5 + hbE * 0.34;
        if (sqNodes.swing2) sqNodes.swing2.rotation.z = 0.5 - hbE * 0.34;
        if (sqNodes.squishee) {
          sqNodes.squishee.scale.set(1.0 - 0.5 * hbE, 1.0 + 0.4 * hbE, 1.0 + 0.4 * hbE);
        }
        // Authentic diffuse ColorInterpolator ONLY (never mutates emissive!)
        for (const entry of sqDiffuseMats) {
          entry.mat.color.setRGB(
            entry.baseColor.r * (1 - hbE) + hbE,
            entry.baseColor.g * (1 - hbE) + 0.5 * (1 - hbE) * hbE,
            entry.baseColor.b * (1 - hbE) + (1 - hbE) * hbE
          );
        }
        heartbeatPulseLight.intensity = 10.5 * hbE * contAlpha;

        // Breath rings flash in sync with each played instrument
        w2DemoKeys.forEach((k, idx) => {
          const s = slots.get(k);
          if (!s) return;
          const ev = envFor(k);
          s.breathMat.uniforms.uIntensity.value = ev * 0.9 * contAlpha;
          s.breathMat.uniforms.uPhase.value = encore.elapsed * 5.0 + idx;
        });

        // Dais floor ripple from last struck relic
        encore.floorWaveAge += safeDt;
        const fw = mpFloorWaveMat.uniforms;
        if (encore.floorWaveAge < 1.65) {
          fw.uOrigin.value.set(encore.floorWaveOrigin[0], encore.floorWaveOrigin[1]);
          fw.uRadius.value = encore.floorWaveAge * 6.5;
          fw.uAlpha.value = (1 - encore.floorWaveAge / 1.65) * (isReplay ? 0.9 : 0.75) * contAlpha;
          fw.uColorA.value.set(encore.floorWaveColor);
          fw.uColorB.value.set(isReplay ? '#ffcf56' : '#ffffff');
          mpFloorWave.visible = fw.uAlpha.value > 0.008;
        } else {
          fw.uAlpha.value = 0;
          mpFloorWave.visible = false;
        }

        // Phase transitions
        if (encore.mode === 'recording' && encore.elapsed >= encore.recordDuration) {
          if (encore.notes.length === 0) {
            stopMidnightEncore();
            onEncoreEventCallback?.({ kind: 'empty_recording' });
          } else {
            resetAllWing2Poses();
            encore.mode = 'replaying';
            encore.elapsed = 0;
            encore.replayIdx = 0;
            encore.replayedNotes = 0;
            encore.lastPaintedKey = '';
            onEncoreEventCallback?.({ kind: 'start_replay', count: encore.notes.length });
          }
        } else if (encore.mode === 'replaying' && encore.elapsed >= encore.replayDuration) {
          encore.mode = 'idle';
          encore.elapsed = 0;
          encore.replaysCompleted += 1;
          encore.maestroAwarded = true;
          resetAllWing2Poses();
          housingFade.target = encore.preHousingVisible ? 1 : 0;
          housingFade.alpha = housingFade.target;
          applyHousingAlpha(housingFade.alpha);
          onMidnightMaestroCallback?.({
            noteCount: encore.notes.length,
            notes: encore.notes.map((n) => ({ ...n })),
          });
        }
      }
      // "High Five Across Time" proximity warmth + 3.6s echo/shockwave/monument text
      if (highFive.cooldown > 0) highFive.cooldown = Math.max(0, highFive.cooldown - safeDt);
      if (controllerPositions && controllerPositions.length > 0 && slots.has('hand')) {
        slots.get('hand').sGroup.getWorldPosition(hfHandWorld);
        let minD = 999;
        for (const cp of controllerPositions) {
          const d = cp.distanceTo(hfHandWorld);
          if (d < minD) minD = d;
        }
        if (!highFive.active) {
          handCuffGlow.intensity = minD < 1.35 ? ((1.35 - minD) / 0.8) * 5.5 : 0;
          if (minD < 0.55 && highFive.cooldown <= 0) triggerHighFive();
        }
      }
      // "The Hand That Waves Back" — auto-triggers ONCE per return visit for ★ ONE TOUCH holders!
      if (knowsVisitor && !waveBack.fired && !highFive.active && !whaleMigration.isActive() && time >= 0.45) {
        triggerWaveBack();
      }
      if (waveBack.active && !highFive.active) {
        waveBack.elapsed += safeDt;
        const t = waveBack.elapsed;
        const wEnv = Math.sin(Math.PI * Math.min(1, t / 3.2)) * alphaNow;
        if (handEchoObj) {
          handEchoObj.visible = wEnv > 0.01;
          handEchoObj.scale.setScalar(1.0 + Math.min(1, t / 3.2) * 0.22);
          handEchoObj.position.z = Math.sin(Math.PI * Math.min(1, t / 3.2)) * 0.32;
          handEchoObj.rotation.z = Math.sin(t * 5.8) * 0.24;
          for (const m of handEchoMats.solid) m.opacity = wEnv * 0.34;
          for (const m of handEchoMats.wire) m.opacity = wEnv * 0.62;
        }
        shockMat.uniforms.uRadius.value = t * 4.4;
        shockMat.uniforms.uAlpha.value = 0.48 * Math.min(1, t / 0.3) * (1 - Math.min(1, t / 2.6)) * alphaNow;
        shockPlane.visible = t < 2.65 && alphaNow > 0.015;
        let wbAlpha = 0;
        if (t < 0.4) wbAlpha = t / 0.4;
        else if (t < 2.6) wbAlpha = 1;
        else if (t < 3.2) wbAlpha = 1 - (t - 2.6) / 0.6;
        wbBannerMat.opacity = Math.max(0, Math.min(1, wbAlpha)) * alphaNow;
        wbBanner.position.y = 4.35 + Math.min(1, t / 3.2) * 0.14;
        wbBanner.visible = wbBannerMat.opacity > 0.01;
        handCuffGlow.intensity = 4.8 * wEnv;
        if (t >= 3.25) {
          waveBack.active = false;
          if (handEchoObj) {
            handEchoObj.visible = false;
            handEchoObj.scale.setScalar(1);
            handEchoObj.position.z = 0;
            handEchoObj.rotation.z = 0;
          }
          shockPlane.visible = false;
          shockMat.uniforms.uAlpha.value = 0;
          wbBanner.visible = false;
          wbBannerMat.opacity = 0;
          handCuffGlow.intensity = 0;
        }
      }

      if (highFive.active) {
        highFive.elapsed += safeDt;
        const t = highFive.elapsed;
        const echoT = Math.min(1, t / 2.2);
        const echoAlpha = 0.78 * Math.sin(Math.PI * echoT) * alphaNow;
        if (handEchoObj) {
          handEchoObj.visible = echoAlpha > 0.01;
          handEchoObj.scale.setScalar(1.0 + echoT * 0.48);
          handEchoObj.position.z = echoT * 0.65;
          for (const m of handEchoMats.solid) m.opacity = echoAlpha * 0.52;
          for (const m of handEchoMats.wire) m.opacity = echoAlpha * 0.92;
        }
        const waveFadeIn = Math.min(1, t / 0.25);
        const waveFadeOut = 1 - Math.min(1, t / 2.8);
        shockMat.uniforms.uRadius.value = t * 6.8;
        shockMat.uniforms.uAlpha.value = 0.85 * waveFadeIn * waveFadeOut * alphaNow;
        shockPlane.visible = t < 2.85 && alphaNow > 0.015;

        let bAlpha = 0;
        if (t < 0.35) bAlpha = t / 0.35;
        else if (t < 2.85) bAlpha = 1;
        else if (t < 3.55) bAlpha = 1 - (t - 2.85) / 0.7;
        hfBannerMat.opacity = Math.max(0, Math.min(1, bAlpha)) * alphaNow;
        hfBanner.position.y = 4.45 + Math.min(1, t / 3.5) * 0.16;
        hfBanner.visible = hfBannerMat.opacity > 0.01;

        handCuffGlow.intensity = 9.0 * Math.sin(Math.PI * Math.min(1, t / 2.6)) * alphaNow;

        if (t >= 3.6) {
          highFive.active = false;
          if (handEchoObj) { handEchoObj.visible = false; handEchoObj.scale.setScalar(1); handEchoObj.position.z = 0; }
          shockPlane.visible = false;
          shockMat.uniforms.uAlpha.value = 0;
          hfBanner.visible = false;
          hfBannerMat.opacity = 0;
          handCuffGlow.intensity = 0;
        }
      }

      if (breath.active) {
        breath.elapsed += safeDt;
        const gains = [0.78, 0.48, 0.30];
        breath.order.forEach((k, idx) => {
          const s = slots.get(k);
          if (!s) return;
          const localT = breath.elapsed - idx * 1.35;
          if (localT <= 0 || localT >= 3.2) {
            s.breathMat.uniforms.uIntensity.value = 0;
          } else {
            const env = Math.sin((localT / 3.2) * Math.PI);
            s.breathMat.uniforms.uIntensity.value = gains[idx] * env * env;
            s.breathMat.uniforms.uPhase.value = localT * Math.PI * 1.55;
          }
        });
        if (breath.elapsed >= 6.0) {
          breath.active = false;
          for (const s of slots.values()) s.breathMat.uniforms.uIntensity.value = 0;
        }
      }

      // Track D Ambient Cauldron audio reactivity (yields cleanly to Act V, Encore & Archival Revelation!)
      moonBack.intensity = 14 * (1 + Math.min(0.55, gGap * (0.35 * gGong + 0.12 * gDidge)));
      domeMat.uniforms.uRib.value = Math.min(1.0, gGap * gDidge);
      domeMat.uniforms.uShimmer.value = Math.min(1.0, gGap * gGong);
      if (!mp.active && encore.mode === 'idle') {
        const upScale = 1 + Math.min(0.50, gGap * (0.20 * gSyn + 0.25 * gFlute));
        for (const ul of w1Uplights) ul.light.intensity = ul.baseIntensity * alphaNow * upScale;
        for (const ul of w2Uplights) ul.light.intensity = ul.baseIntensity * alphaNow * upScale;
        const trimEm = alphaNow * gGap * Math.min(0.95, 0.6 * gTabla + 0.4 * gPulse);
        if (w1BrassTrimMat) w1BrassTrimMat.emissiveIntensity = trimEm;
        if (w2BrassTrimMat) w2BrassTrimMat.emissiveIntensity = trimEm;
        const relicEnv = {
          crown: gGong,
          hand: (highFive.active || waveBack.active) ? 0 : gTabla,
          eye: gFlute,
          leviathan: gDidge,
          first_body: gPulse,
          sunday_machine: gTabla,
          heartbeat: gPulse,
        };
        for (const [k, rec] of relicPoolLights.entries()) {
          const isDemoPool = w2Demo.active && w2Demo.key === k;
          const e = isDemoPool ? 0 : (relicEnv[k] ?? 0);
          rec.light.intensity = rec.baseIntensity * alphaNow * (1 + Math.min(0.45, 0.25 * gGap * e));
        }
        if (!breath.active) {
          const eyeSlot = slots.get('eye');
          if (eyeSlot) {
            if (gGap > 0.001 && gFlute > 0.01) {
              _gapReact.fluteArcPhase += safeDt * 2.2;
              eyeSlot.breathMat.uniforms.uIntensity.value = Math.min(0.22, 0.12 * gGap * gFlute);
              eyeSlot.breathMat.uniforms.uPhase.value = _gapReact.fluteArcPhase;
            } else {
              eyeSlot.breathMat.uniforms.uIntensity.value = 0;
            }
          }
        }
        // Subtle Wing 2 gong floor ripple only when Midnight Performance, Encore & W2 Demo are all idle!
        if (!w2Demo.active) {
          if (rfGap?.active && gGap > 0.001 && gGong > 0.72 && _gapReact.gongWaveAge > 2.4) {
            _gapReact.gongWaveAge = 0;
          }
          if (_gapReact.gongWaveAge < 2.4 && gGap > 0.001) {
            _gapReact.gongWaveAge += safeDt;
            mpFloorWaveMat.uniforms.uOrigin.value.set(0, 0);
            mpFloorWaveMat.uniforms.uColorA.value.copy(_gapReact.colA);
            mpFloorWaveMat.uniforms.uColorB.value.copy(_gapReact.colB);
            mpFloorWaveMat.uniforms.uRadius.value = _gapReact.gongWaveAge * 4.5;
            mpFloorWaveMat.uniforms.uAlpha.value = Math.max(0, 0.22 * (1 - _gapReact.gongWaveAge / 2.4) * gGap);
            mpFloorWave.visible = true;
          } else {
            mpFloorWaveMat.uniforms.uAlpha.value = 0;
            mpFloorWave.visible = false;
          }
        }
      }
      // Sprint 51: THE 100 MM WHALE update (mutually exclusive with ceremonies; hides cleanly at alpha <= 0.02!)
      if (whaleMigration.isActive()) {
        whaleMigration.update(safeDt, time, activeCamera, rfGap, alphaNow);
      }
    },
    dispose() {
      whaleMigration.dispose();
      const geos = new Set();
      const mats = new Set();
      const texs = new Set();
      if (fTex) texs.add(fTex);
      for (const t of [tatamiBase, tatamiNorm, tatamiRough, tatamiAo]) {
        if (t) texs.add(t);
      }
      group.traverse((o) => {
        if (o.geometry && !o.isSprite) geos.add(o.geometry);
        if (o.material) {
          const arr = Array.isArray(o.material) ? o.material : [o.material];
          for (const m of arr) {
            if (!m || mats.has(m)) continue;
            mats.add(m);
            for (const [k, v] of Object.entries(m)) {
              if (k === 'envMap') continue;
              if (v?.isTexture) texs.add(v);
            }
            if (m.uniforms) {
              for (const u of Object.values(m.uniforms)) {
                if (u?.value?.isTexture) texs.add(u.value);
              }
            }
          }
        }
      });
      for (const g of geos) g.dispose();
      for (const m of mats) m.dispose();
      for (const t of texs) t.dispose();
    },
  };
}
