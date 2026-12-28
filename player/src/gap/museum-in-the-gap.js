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
  ctx.fillStyle = accent;
  ctx.font = 'bold 22px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(subtitle, 384, 52);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px system-ui, sans-serif';
  ctx.fillText(title, 384, 108);
  ctx.fillStyle = '#d4e2f4';
  ctx.font = '16px system-ui, sans-serif';
  lines.forEach((ln, i) => ctx.fillText(ln, 384, 158 + i * 30));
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
  const knowsVisitor = Boolean(opts.knowsVisitor);
  const group = new THREE.Group();
  group.name = 'MuseumInTheGapChamber';
  const gltfLoader = new GLTFLoader();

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
    loadOptTex('/commissions/museum-in-the-gap/runtime/textures/gap_marble_basecolor.png', true, 6, 6),
    loadOptTex('/commissions/museum-in-the-gap/runtime/textures/gap_marble_normal.png', false, 6, 6),
    loadOptTex('/commissions/museum-in-the-gap/runtime/textures/gap_marble_roughness.png', false, 6, 6),
    loadOptTex('/commissions/museum-in-the-gap/runtime/textures/gap_marble_ao.png', false, 6, 6),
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
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vD;
      void main() {
        float h = clamp(vD.y, 0.0, 1.0);
        vec3 col = mix(vec3(0.09, 0.05, 0.14), vec3(0.015, 0.025, 0.075), pow(h, 0.65));
        float rib = pow(abs(sin(atan(vD.x, -vD.z) * 6.0)), 24.0) * (1.0 - smoothstep(0.65, 0.98, h));
        col += vec3(0.08, 0.22, 0.30) * rib * 0.45;
        float shimmer = exp(-pow((vD.y - 0.18) * 5.0, 2.0)) * (0.75 + 0.25 * sin(uTime * 0.6 + vD.x * 4.0));
        col += vec3(0.28, 0.08, 0.22) * shimmer * 0.45;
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

    const brassTrimMat = new THREE.MeshStandardMaterial({ color: '#c8a862', roughness: 0.32, metalness: 0.82, envMapIntensity: 1.2 });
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
    relicSpinners.push(relicAnchor);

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
    const bTrim = new THREE.MeshStandardMaterial({ color: '#c8a862', roughness: 0.32, metalness: 0.82, envMapIntensity: 1.2 });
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
    relicSpinners.push(relicAnchor);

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
  w2Banner.position.set(0, 6.15, 20.6);
  w2Banner.rotation.y = Math.PI;
  sanctuaryArchGroup.add(w2Banner);
  // Wing 2 gentle daylight/studio key so roadster, whale, metalman & squishee read richly
  const w2Key = new THREE.DirectionalLight('#fff6e8', 1.65);
  w2Key.position.set(-4, 10, 6);
  group.add(w2Key);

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

  // Load the REAL untouched archival relics straight from the deterministic Exhibit GLBs!
  try {
    const [roomGltf, handGltf, templeGltf, scubaGltf, carGltf, squisherGltf] = await Promise.all([
      gltfLoader.loadAsync('/exhibits/room/original/scene.glb'),
      gltfLoader.loadAsync('/exhibits/hand/original/scene.glb'),
      gltfLoader.loadAsync('/exhibits/temple/original/scene.glb'),
      gltfLoader.loadAsync('/exhibits/scuba/original/scene.glb'),
      gltfLoader.loadAsync('/exhibits/car/original/scene.glb'),
      gltfLoader.loadAsync('/exhibits/squisher/original/scene.glb'),
    ]);

    // 1. METHEAD.PLG (20 verts, 26 tris) — Center Relic AND colossal overhead canopy moon!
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
      const relicHead = centerAndScale(metWrap.clone(true), 1.05);
      slots.get('crown').relicAnchor.add(relicHead);
      canopyMoon = centerAndScale(metWrap.clone(true), 3.3);
      canopyMoon.position.set(0, 9.95, -6.5);
      group.add(canopyMoon);
    }

    // 2. HANDSM.FIG (July 1992, Dave Stampe) — Left Relic (palm-facing opening pose!)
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

    // 3. temple.wrl OrbAll (1997, David R. Nadeau) — Right Relic (100% untouched original emissives!)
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

    // --- WING 2: UNTOUCHED 1992–1997 MOTION ARTIFACTS ---
    // 4. WHALE.PLG (c.1995, SCUBA) -> The Leviathan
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
      const wf = centerAndScale(whaleWrap, 1.32);
      wf.rotation.y = Math.PI * 0.25;
      slots.get('leviathan').relicAnchor.add(wf);
    }

    // 5. METALMAN.FIG (June 1992, ROOM5.WLD#50) -> The First Body
    roomGltf.scene.updateMatrixWorld(true);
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
      });
      const mf = centerAndScale(mc, 1.28);
      slots.get('first_body').relicAnchor.add(mf);
    }

    // 6. CAR.WLD roadster (c.1994, CAR.WLD#2) -> The Sunday Machine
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
      });
      const cf = centerAndScale(cc, 1.36);
      cf.rotation.set(0.12, Math.PI * 0.28, 0);
      slots.get('sunday_machine').relicAnchor.add(cf);
    }

    // 7. squisher.wrl Squishee (1997) -> The Heartbeat
    const sqClone = squisherGltf.scene.clone(true);
    sqClone.traverse((o) => {
      if (o.isMesh && o.material) {
        const mat = o.material.clone();
        mat.side = THREE.DoubleSide;
        o.material = mat;
      }
    });
    const sf = centerAndScale(sqClone, 1.18);
    slots.get('heartbeat').relicAnchor.add(sf);
  } catch (err) {
    console.warn('Gap chamber relic load warning:', err);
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
      while (slot.housing.children.length > 0) slot.housing.remove(slot.housing.children[0]);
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
    const mRes = await fetch('/commissions/museum-in-the-gap/runtime/mount.json');
    if (mRes.ok) mountConfig = await mRes.json();
  } catch {}
  await Promise.all([
    loadCommissionGlb('crown', '/commissions/museum-in-the-gap/runtime/crown-methead.glb', mountConfig.crown),
    loadCommissionGlb('hand', '/commissions/museum-in-the-gap/runtime/hand-oracle.glb', mountConfig.hand),
    loadCommissionGlb('eye', '/commissions/museum-in-the-gap/runtime/orbital-eye.glb', mountConfig.eye),
    loadCommissionGlb('leviathan', '/commissions/museum-in-the-gap/runtime/wing2-leviathan.glb', mountConfig.wing2?.leviathan),
    loadCommissionGlb('first_body', '/commissions/museum-in-the-gap/runtime/wing2-first-body.glb', mountConfig.wing2?.first_body),
    loadCommissionGlb('sunday_machine', '/commissions/museum-in-the-gap/runtime/wing2-sunday-machine.glb', mountConfig.wing2?.sunday_machine),
    loadCommissionGlb('heartbeat', '/commissions/museum-in-the-gap/runtime/wing2-heartbeat.glb', mountConfig.wing2?.heartbeat),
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
    gltfLoader.loadAsync('/commissions/museum-in-the-gap/runtime/gap-sanctuary-arch.glb').then((gltf) => {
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
      }
      archStatus.arch = true;
    }).catch((err) => console.warn('Gap sanctuary arch load skipped:', err)),

    gltfLoader.loadAsync('/commissions/museum-in-the-gap/runtime/gap-celestial-oculus.glb').then((gltf) => {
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

    gltfLoader.loadAsync('/commissions/museum-in-the-gap/runtime/gap-altar-plinth.glb').then((gltf) => {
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
    { id: 'vista', label: 'Sanctuary Vista', position: [0, 3.05, 13.0], target: [0, 3.95, -4.5] },
    { id: 'hand', label: 'Hand Oracle', position: [-4.15, 3.05, 2.65], target: [-5.1, 1.88, -2.0] },
    { id: 'crown', label: 'First Crown', position: [0, 3.15, 0.9], target: [0, 2.02, -4.5] },
    { id: 'eye', label: 'Orbital Eye', position: [5.0, 3.15, 2.85], target: [5.1, 1.88, -2.0] },
    { id: 'moon', label: 'Look Up (26-Tri Moon)', position: [0, 2.2, 5.4], target: [0, 8.9, -6.2] },
    { id: 'wing2', label: 'Wing 2: Motion', position: [0, 3.05, 4.8], target: [0, 2.55, 19.2] },
    { id: 'wing2_close', label: 'Wing 2 Close-Up', position: [-3.4, 2.55, 12.2], target: [-2.2, 2.25, 19.2] },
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
      };
    },
    getArchitectureStatus() {
      return { ...archStatus };
    },
    loadCommissionGlb,
    update(dt, time, activeCamera = null, controllerPositions = []) {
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
      for (const hh of wing2HeartHousings) hh.rotation.z = Math.sin(time * 1.1) * 0.14;
      relicSpinners.forEach((r, i) => {
        if (i === 1 && handRelicObj) {
          r.rotation.y = Math.sin(time * 0.6) * 0.35;
        } else {
          r.rotation.y = time * (i === 0 ? 0.52 : 0.38) + i * 0.8;
        }
        r.position.y = Math.sin(time * 1.4 + i * 1.5) * 0.08;
      });

      // Gentle ambient dust drift
      const posAttr = moteGeo.getAttribute('position');
      for (let i = 0; i < moteCount; i++) {
        posAttr.array[i * 3 + 1] = moteBaseY[i * 3 + 1] + Math.sin(time * 0.45 + moteSeed[i] * 6.0) * 0.24;
      }
      posAttr.needsUpdate = true;

      // "The Breath Between" gaze-hold trigger (1.5s dwell) & 6s sequential wave
      if (breath.cooldown > 0) breath.cooldown = Math.max(0, breath.cooldown - safeDt);
      if (activeCamera && !breath.active && breath.cooldown <= 0) {
        activeCamera.getWorldDirection(rayDir);
        let hitKey = null;
        let bestDot = 0.965;
        for (const [k, s] of slots.entries()) {
          s.sGroup.getWorldPosition(slotWorld);
          toSlot.subVectors(slotWorld, activeCamera.position).normalize();
          const d = rayDir.dot(toSlot);
          if (d > bestDot) { bestDot = d; hitKey = k; }
        }
        if (hitKey && hitKey === breath.gazeKey) {
          breath.gazeHold += safeDt;
          if (breath.gazeHold >= 1.5) {
            triggerBreath(hitKey);
            breath.gazeHold = 0;
          }
        } else {
          breath.gazeKey = hitKey;
          breath.gazeHold = 0;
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
      if (knowsVisitor && !waveBack.fired && !highFive.active && time >= 0.45) {
        triggerWaveBack();
      }
      if (waveBack.active && !highFive.active) {
        waveBack.elapsed += safeDt;
        const t = waveBack.elapsed;
        const wEnv = Math.sin(Math.PI * Math.min(1, t / 3.2));
        if (handEchoObj) {
          handEchoObj.visible = wEnv > 0.01;
          handEchoObj.scale.setScalar(1.0 + Math.min(1, t / 3.2) * 0.22);
          handEchoObj.position.z = Math.sin(Math.PI * Math.min(1, t / 3.2)) * 0.32;
          handEchoObj.rotation.z = Math.sin(t * 5.8) * 0.24;
          for (const m of handEchoMats.solid) m.opacity = wEnv * 0.34;
          for (const m of handEchoMats.wire) m.opacity = wEnv * 0.62;
        }
        shockMat.uniforms.uRadius.value = t * 4.4;
        shockMat.uniforms.uAlpha.value = 0.48 * Math.min(1, t / 0.3) * (1 - Math.min(1, t / 2.6));
        shockPlane.visible = t < 2.65;
        let wbAlpha = 0;
        if (t < 0.4) wbAlpha = t / 0.4;
        else if (t < 2.6) wbAlpha = 1;
        else if (t < 3.2) wbAlpha = 1 - (t - 2.6) / 0.6;
        wbBannerMat.opacity = Math.max(0, Math.min(1, wbAlpha));
        wbBanner.position.y = 4.35 + Math.min(1, t / 3.2) * 0.14;
        wbBanner.visible = wbAlpha > 0.01;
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
        const echoAlpha = 0.78 * Math.sin(Math.PI * echoT);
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
        shockMat.uniforms.uAlpha.value = 0.85 * waveFadeIn * waveFadeOut;
        shockPlane.visible = t < 2.85;

        let bAlpha = 0;
        if (t < 0.35) bAlpha = t / 0.35;
        else if (t < 2.85) bAlpha = 1;
        else if (t < 3.55) bAlpha = 1 - (t - 2.85) / 0.7;
        hfBannerMat.opacity = Math.max(0, Math.min(1, bAlpha));
        hfBanner.position.y = 4.45 + Math.min(1, t / 3.5) * 0.16;
        hfBanner.visible = bAlpha > 0.01;

        handCuffGlow.intensity = 9.0 * Math.sin(Math.PI * Math.min(1, t / 2.6));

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
    },
  };
}
