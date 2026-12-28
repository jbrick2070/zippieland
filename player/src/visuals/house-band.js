/**
 * Sprint 50 — THE HOUSE BAND (strictly tagged NEW — zero AI assets, zero archival mutation).
 *
 * Makes the 4 real Studio 3D HRTF stem panners visible as flat-shaded REND386-style
 * polyhedral stones floating at their exact live panner coordinates:
 *   - drums  : cube        (#ff47c2)
 *   - bass   : octahedron  (#2cf0ff)
 *   - synths : icosahedra  (#ffcf56, L/R pair)
 *   - fx     : tetrahedra  (#3ce5a4, L/R pair)
 *
 * Drag/pinch any stone onto an archival artifact to bind that stem's HRTF panner
 * to the moving 1990s object. Echo shells reuse host geometry BY REFERENCE ONLY
 * (never cloned, never mutated, never disposed). Dormant until explicitly revealed.
 */

import * as THREE from 'three';

const STORAGE_KEY = 'zippieland_house_band_v1';
const MAX_SHELLS_PER_ROOM = 24;
const MAX_SHELLS_PER_HOST = 6;
export const ROLE_ORDER = ['drums', 'bass', 'synths', 'fx'];

export const ROLE_COLORS = {
  drums: '#ff47c2',
  bass: '#2cf0ff',
  synths: '#ffcf56',
  fx: '#3ce5a4',
};

export const HOUSE_BAND_HOSTS = {
  scuba: [
    { id: 'whale', label: 'WHALE', era: 'c. 1995 · REND386', match: { nodeId: 'SCUBA.WLD>fish.wld@1#36' } },
    { id: 'shark', label: 'SHARK', era: 'c. 1995 · REND386', match: { nodeId: 'SCUBA.WLD>fish.wld@1#30' } },
    { id: 'manta', label: 'MANTA', era: 'c. 1995 · REND386', match: { nodeId: 'SCUBA.WLD>fish.wld@1#32' } },
    { id: 'wheel', label: 'HELM WHEEL', era: 'c. 1995 · REND386', match: { nodeId: 'SCUBA.WLD#89' } },
    { id: 'reef_shark', label: 'REEF SHARK', era: 'c. 1995 · REND386', match: { nodeId: 'SCUBA.WLD>fish.wld@1#11' } },
  ],
  squisher: [
    { id: 'ball1', label: 'SWINGEE 1', era: '1997 · VRML 2.0', match: { defName: 'Swingee1' } },
    { id: 'ball2', label: 'SWINGEE 2', era: '1997 · VRML 2.0', match: { defName: 'Swingee2' } },
    { id: 'squishee', label: 'SQUISHEE', era: '1997 · VRML 2.0', match: { defName: 'Squishee' } },
  ],
  monolith: [
    { id: 'mono1', label: 'MONOLITH 1', era: '1998 · VRML 2.0', match: { defName: 'Monolith1' } },
    { id: 'mono2', label: 'MONOLITH 2', era: '1998 · VRML 2.0', match: { defName: 'Monolith2' } },
    { id: 'mono3', label: 'MONOLITH 3', era: '1998 · VRML 2.0', match: { defName: 'Monolith3' } },
    { id: 'mono4', label: 'MONOLITH 4', era: '1998 · VRML 2.0', match: { defName: 'Monolith4' } },
    { id: 'mono5', label: 'MONOLITH 5', era: '1998 · VRML 2.0', match: { defName: 'Monolith5' } },
    { id: 'mono6', label: 'MONOLITH 6', era: '1998 · VRML 2.0', match: { defName: 'Monolith6' } },
  ],
  temple: [
    { id: 'orb', label: 'TEMPLE ORB', era: '1997 · VRML 2.0', match: { defName: 'OrbAll' } },
    { id: 'ring1', label: 'RING SET 1', era: '1997 · VRML 2.0', match: { defName: 'RingSet1' } },
    { id: 'ring2', label: 'RING SET 2', era: '1997 · VRML 2.0', match: { defName: 'RingSet2' } },
    { id: 'vault', label: 'VAULT', era: '1997 · VRML 2.0', match: { defName: 'VaultedCeiling' } },
  ],
  figures: [
    { id: 'robot', label: 'ROBOT', era: 'c. 1993 · REND386', match: { nodeId: 'FIGURES.WLD#1.waist' } },
    { id: 'man3d', label: '3DMAN', era: 'c. 1993 · REND386', match: { nodeId: 'FIGURES.WLD#6.waist' } },
    { id: 'dragon', label: 'DRAGON', era: 'c. 1993 · REND386', match: { nodeId: 'FIGURES.WLD#7.bode' } },
    { id: 'prop', label: 'SCULPTURE', era: 'c. 1993 · REND386', match: { nodeId: 'FIGURES.WLD#8' } },
  ],
  car: [
    { id: 'front', label: 'ROADSTER NOSE', era: 'c. 1994 · REND386', match: { nodeId: 'CAR.WLD#28' } },
    { id: 'rear', label: 'ROADSTER TAIL', era: 'c. 1994 · REND386', match: { nodeId: 'CAR.WLD#30' } },
    { id: 'steering', label: 'STEERING', era: 'c. 1994 · REND386', match: { nodeId: 'CAR.WLD#26' } },
    { id: 'door_l', label: 'LEFT DOOR', era: 'c. 1994 · REND386', match: { nodeId: 'CAR.WLD#31' } },
    { id: 'door_r', label: 'RIGHT DOOR', era: 'c. 1994 · REND386', match: { nodeId: 'CAR.WLD#32' } },
  ],
  slabs: [
    { id: 'white', label: 'WHITE SLAB', era: '1996 · VRML 2.0', match: { defName: 'slab_white' } },
    { id: 'red', label: 'RED SLAB', era: '1996 · VRML 2.0', match: { defName: 'slab_red' } },
    { id: 'green', label: 'GREEN SLAB', era: '1996 · VRML 2.0', match: { defName: 'slab_green' } },
    { id: 'blue', label: 'BLUE SLAB', era: '1996 · VRML 2.0', match: { defName: 'slab_blue' } },
    { id: 'yellow', label: 'YELLOW SLAB', era: '1996 · VRML 2.0', match: { defName: 'slab_yellow' } },
    { id: 'cyan', label: 'CYAN SLAB', era: '1996 · VRML 2.0', match: { defName: 'slab_cyan' } },
    { id: 'magenta', label: 'MAGENTA SLAB', era: '1996 · VRML 2.0', match: { defName: 'slab_magenta' } },
  ],
  stairway: [
    { id: 'temple_door', label: 'TEMPLE DOOR', era: '1997 · VRML 2.0', match: { defName: 'anchor_temple' } },
    { id: 'ogre_door', label: 'OGRE DOOR', era: '1997 · VRML 2.0', match: { defName: 'anchor_ogre_gallery' } },
    { id: 'castle_door', label: 'CASTLE DOOR', era: '1997 · VRML 2.0', match: { defName: 'anchor_castle' } },
    { id: 'monolith_door', label: 'MONOLITH DOOR', era: '1997 · VRML 2.0', match: { defName: 'anchor_monolith' } },
    { id: 'slabs_door', label: 'SLABS DOOR', era: '1997 · VRML 2.0', match: { defName: 'anchor_slabs' } },
    { id: 'figures_door', label: 'FIGURES DOOR', era: '1997 · VRML 2.0', match: { defName: 'anchor_figures' } },
  ],
  room: [
    { id: 'methead', label: 'METHEAD', era: '1992 · REND386', match: { nodeId: 'ROOM5.WLD#43' } },
    { id: 'desk', label: 'LAB DESK', era: '1992 · REND386', match: { nodeId: 'ROOM5.WLD#44' } },
    { id: 'metalman', label: 'METALMAN', era: '1992 · REND386', match: { nodeId: 'ROOM5.WLD#50.pelvis' } },
    { id: 'cube', label: 'METAL CUBE', era: '1992 · REND386', match: { nodeId: 'ROOM5.WLD#47' } },
    { id: 'cone', label: 'CONE', era: '1992 · REND386', match: { nodeId: 'ROOM5.WLD#40' } },
  ],
  hand: [
    { id: 'palm', label: 'PALM', era: 'JULY 1992 · REND386', match: { nodeId: 'handsm.palm' } },
    { id: 'thumb', label: 'THUMB', era: 'JULY 1992 · REND386', match: { nodeId: 'handsm.palm.thumb' } },
    { id: 'index', label: 'INDEX', era: 'JULY 1992 · REND386', match: { nodeId: 'handsm.palm.index_finger' } },
    { id: 'middle', label: 'MIDDLE', era: 'JULY 1992 · REND386', match: { nodeId: 'handsm.palm.middle_finger' } },
    { id: 'pinky', label: 'PINKY', era: 'JULY 1992 · REND386', match: { nodeId: 'handsm.palm.pinky' } },
  ],
  ogre_gallery: [
    { id: 'shark', label: 'SHARK2', era: 'c. 1993 · OGRE', match: { nodeId: 'ogre_shark2' } },
    { id: 'ship', label: 'SPACESHIP', era: 'c. 1993 · OGRE', match: { nodeId: 'ogre_spaceshp' } },
    { id: 'spider', label: 'SPIDER', era: 'c. 1993 · OGRE', match: { nodeId: 'ogre_spider' } },
    { id: 'eye', label: 'THE EYE', era: 'c. 1993 · OGRE', match: { nodeId: 'ogre_the_eye' } },
    { id: 'tiki', label: 'TIKI', era: 'c. 1993 · OGRE', match: { nodeId: 'ogre_tiki_1' } },
    { id: 'column', label: 'FLUTED COL', era: 'PRISM · PD', match: { nodeId: 'prism_col_1' } },
  ],
  castle: [
    { id: 'entry', label: 'ENTRY TOWER', era: '1997 · VRML 2.0', match: { defName: 'EntryTower' } },
    { id: 'keep', label: 'MAIN ROOF', era: '1997 · VRML 2.0', match: { defName: 'MainRoofCone' } },
    { id: 'small_tower', label: 'SMALL TOWER', era: '1997 · VRML 2.0', match: { defName: 'SmallSubTower' } },
    { id: 'large_tower', label: 'LARGE TOWER', era: '1997 · VRML 2.0', match: { defName: 'LargeSubTower' } },
  ],
  keyboard: [
    { id: 'c4', label: 'KEY C4', era: '1998 · VRML 2.0', match: { defName: 'C4' } },
    { id: 'e4', label: 'KEY E4', era: '1998 · VRML 2.0', match: { defName: 'E4' } },
    { id: 'g4', label: 'KEY G4', era: '1998 · VRML 2.0', match: { defName: 'G4' } },
    { id: 'c5', label: 'KEY C5', era: '1998 · VRML 2.0', match: { defName: 'C5' } },
  ],
};

function makeHaloTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
  g.addColorStop(0.0, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.4, 'rgba(255,255,255,0.35)');
  g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

function makeLabelTexture(text, subtext, accentHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 112;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(8, 12, 24, 0.88)';
  ctx.fillRect(4, 4, 504, 104);
  ctx.strokeStyle = accentHex || '#2cf0ff';
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 6, 500, 100);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 40);
  ctx.fillStyle = accentHex || '#7de8ff';
  ctx.font = '600 22px system-ui, sans-serif';
  ctx.fillText(subtext, 256, 78);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeBannerTexture(title, sub) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(10, 14, 30, 0.90)';
  ctx.fillRect(8, 12, 1008, 168);
  ctx.strokeStyle = '#ffcf56';
  ctx.lineWidth = 6;
  ctx.strokeRect(10, 14, 1004, 164);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffe27a';
  ctx.font = 'bold 50px system-ui, sans-serif';
  ctx.fillText(title, 512, 74);
  ctx.fillStyle = '#67f5ff';
  ctx.font = '600 32px system-ui, sans-serif';
  ctx.fillText(sub, 512, 134);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function findHostObject(bound, spec) {
  if (!bound || !spec?.match) return null;
  if (spec.match.nodeId) {
    const exact = bound.enhNodes?.get(spec.match.nodeId);
    if (exact) return exact;
  }
  if (spec.match.defName) {
    const byDef = bound.enhDefs?.get(spec.match.defName);
    if (byDef) return byDef;
    let found = null;
    bound.enhancedRoot?.traverse((o) => {
      if (!found && (o.name === spec.match.defName || o.userData?.vrmlDef === spec.match.defName || o.userData?.monolithId === spec.match.defName || o.userData?.keyId === spec.match.defName)) {
        found = o;
      }
    });
    if (found) return found;
  }
  return null;
}

function collectHostMeshes(root, limit = MAX_SHELLS_PER_HOST) {
  const out = [];
  if (!root) return out;
  root.traverse((o) => {
    if (out.length < limit && o.isMesh && o.geometry) out.push(o);
  });
  return out;
}

const _bakeV0 = new THREE.Vector3();
const _bakeV1 = new THREE.Vector3();
const _bakeV2 = new THREE.Vector3();
const _bakeMin = new THREE.Vector3();
const _bakeMax = new THREE.Vector3();
const _bakeCenter = new THREE.Vector3();

function bakeHostPose(hostObj, maxTris = 1024) {
  if (!hostObj) return null;
  hostObj.updateWorldMatrix(true, true);
  const rawMeshes = [];
  let totalTris = 0;
  hostObj.traverseVisible((o) => {
    if (!o.isMesh || !o.visible || !o.geometry) return;
    const pos = o.geometry.attributes?.position;
    if (!pos) return;
    const idx = o.geometry.index;
    const tc = Math.floor((idx ? idx.count : pos.count) / 3);
    if (tc <= 0) return;
    rawMeshes.push({ mesh: o, pos, idx, tc });
    totalTris += tc;
  });
  if (totalTris === 0) return null;

  const stride = totalTris > maxTris ? Math.ceil(totalTris / maxTris) : 1;
  const kept = [];
  _bakeMin.set(Infinity, Infinity, Infinity);
  _bakeMax.set(-Infinity, -Infinity, -Infinity);
  let triCursor = 0;

  for (const rm of rawMeshes) {
    const mw = rm.mesh.matrixWorld;
    for (let t = 0; t < rm.tc; t++) {
      if (triCursor++ % stride !== 0) continue;
      if (kept.length >= maxTris * 9) break;
      const i0 = rm.idx ? rm.idx.getX(t * 3) : t * 3;
      const i1 = rm.idx ? rm.idx.getX(t * 3 + 1) : t * 3 + 1;
      const i2 = rm.idx ? rm.idx.getX(t * 3 + 2) : t * 3 + 2;
      _bakeV0.fromBufferAttribute(rm.pos, i0).applyMatrix4(mw);
      _bakeV1.fromBufferAttribute(rm.pos, i1).applyMatrix4(mw);
      _bakeV2.fromBufferAttribute(rm.pos, i2).applyMatrix4(mw);
      _bakeMin.min(_bakeV0).min(_bakeV1).min(_bakeV2);
      _bakeMax.max(_bakeV0).max(_bakeV1).max(_bakeV2);
      kept.push(_bakeV0.x, _bakeV0.y, _bakeV0.z, _bakeV1.x, _bakeV1.y, _bakeV1.z, _bakeV2.x, _bakeV2.y, _bakeV2.z);
    }
  }
  const triCount = Math.floor(kept.length / 9);
  if (triCount === 0) return null;

  _bakeCenter.addVectors(_bakeMin, _bakeMax).multiplyScalar(0.5);
  const sx = _bakeMax.x - _bakeMin.x;
  const sy = _bakeMax.y - _bakeMin.y;
  const sz = _bakeMax.z - _bakeMin.z;
  const maxDim = Math.max(sx, sy, sz, 0.001);
  const inv = 1.0 / maxDim;

  const positions = new Float32Array(triCount * 9);
  for (let i = 0; i < triCount * 9; i += 3) {
    positions[i] = (kept[i] - _bakeCenter.x) * inv;
    positions[i + 1] = (kept[i + 1] - _bakeCenter.y) * inv;
    positions[i + 2] = (kept[i + 2] - _bakeCenter.z) * inv;
  }
  const tmpGeo = new THREE.BufferGeometry();
  tmpGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  tmpGeo.computeVertexNormals();
  const normals = new Float32Array(tmpGeo.attributes.normal.array);
  tmpGeo.dispose();

  return {
    positions,
    normals,
    triCount,
    normalizedSpan: [Number((sx * inv).toFixed(3)), Number((sy * inv).toFixed(3)), Number((sz * inv).toFixed(3))],
  };
}

export function createHouseBand({ scene, sound, getBound, getContext, storage = null, onStamp = null, onChime = null, onChange = null }) {
  const overlayGroup = new THREE.Group();
  overlayGroup.name = 'HouseBandOverlay';
  overlayGroup.visible = false;
  scene.add(overlayGroup);

  const _scale1015 = new THREE.Matrix4().makeScale(1.015, 1.015, 1.015);
  const _tmpPos = new THREE.Vector3();
  const _tmpCenter = new THREE.Vector3();
  const _tmpCamPos = new THREE.Vector3();
  const _tmpCamDir = new THREE.Vector3();
  const _dragPlane = new THREE.Plane();
  const _dragHit = new THREE.Vector3();
  const _pannerBuf = {
    drums: [0, 0, 0], bass: [0, 0, 0],
    synthsL: [0, 0, 0], synthsR: [0, 0, 0],
    fxL: [0, 0, 0], fxR: [0, 0, 0],
  };

  // Owned primitive geometries (ONLY these are disposed on dispose(); shared host geometries are NEVER disposed!)
  const ownedGeos = [];
  const ownedMats = [];
  const ownedTexs = [];
  const mkGeo = (g) => { ownedGeos.push(g); return g; };
  const mkMat = (m) => { ownedMats.push(m); return m; };
  const haloTex = makeHaloTexture();
  ownedTexs.push(haloTex);

  const stoneSpecs = [
    { key: 'drums', role: 'drums', geo: mkGeo(new THREE.BoxGeometry(0.32, 0.32, 0.32)), color: ROLE_COLORS.drums },
    { key: 'bass', role: 'bass', geo: mkGeo(new THREE.OctahedronGeometry(0.24, 0)), color: ROLE_COLORS.bass },
    { key: 'synthsL', role: 'synths', geo: mkGeo(new THREE.IcosahedronGeometry(0.18, 0)), color: ROLE_COLORS.synths },
    { key: 'synthsR', role: 'synths', geo: mkGeo(new THREE.IcosahedronGeometry(0.18, 0)), color: ROLE_COLORS.synths },
    { key: 'fxL', role: 'fx', geo: mkGeo(new THREE.TetrahedronGeometry(0.20, 0)), color: ROLE_COLORS.fx },
    { key: 'fxR', role: 'fx', geo: mkGeo(new THREE.TetrahedronGeometry(0.20, 0)), color: ROLE_COLORS.fx },
  ];
  const proxyGeo = mkGeo(new THREE.SphereGeometry(0.38, 10, 8));
  const proxyMat = mkMat(new THREE.MeshBasicMaterial({ visible: false }));

  const stones = [];
  const pickTargets = [];
  const stonesGroup = new THREE.Group();
  overlayGroup.add(stonesGroup);
  const edgeMat = mkMat(new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.45, toneMapped: false }));
  for (const s of stoneSpecs) {
    const mat = mkMat(new THREE.MeshBasicMaterial({ color: s.color, transparent: true, opacity: 0.90, toneMapped: false }));
    const mesh = new THREE.Mesh(s.geo, mat);
    mesh.userData.hbRole = s.role;
    mesh.userData.hbStoneKey = s.key;
    const wire = new THREE.LineSegments(mkGeo(new THREE.EdgesGeometry(s.geo)), edgeMat);
    mesh.add(wire);
    const proxy = new THREE.Mesh(proxyGeo, proxyMat);
    proxy.userData.hbRole = s.role;
    proxy.userData.hbStoneKey = s.key;
    mesh.add(proxy);
    stonesGroup.add(mesh);
    pickTargets.push(mesh, proxy);
    stones.push({ ...s, mesh, mat, proxy, smoothVal: 0 });
  }

  // Hover label sprite (world-locked, updated only when hovered target changes)
  const hoverLabelMat = mkMat(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, depthTest: false, toneMapped: false }));
  const hoverLabel = new THREE.Sprite(hoverLabelMat);
  hoverLabel.scale.set(2.8, 0.62, 1);
  hoverLabel.visible = false;
  overlayGroup.add(hoverLabel);
  let lastHoverKey = '';
  let hoverTex = null;

  // Dynamic shells & Full House thread/banner containers
  const shellsGroup = new THREE.Group();
  overlayGroup.add(shellsGroup);
  const fullHouseGroup = new THREE.Group();
  fullHouseGroup.visible = false;
  overlayGroup.add(fullHouseGroup);

  const threadGeo = new THREE.BufferGeometry();
  const threadPos = new Float32Array(4 * 2 * 3);
  threadGeo.setAttribute('position', new THREE.BufferAttribute(threadPos, 3));
  const threadMat = mkMat(new THREE.LineBasicMaterial({ color: '#ffe27a', transparent: true, opacity: 0.72, toneMapped: false }));
  const threadLines = new THREE.LineSegments(threadGeo, threadMat);
  threadLines.frustumCulled = false;
  fullHouseGroup.add(threadLines);

  const bannerTex = makeBannerTexture('THE ROOM PLAYS ITSELF', '1995 ↔ 2026 · ★ HOUSE BAND');
  ownedTexs.push(bannerTex);
  const bannerMat = mkMat(new THREE.MeshBasicMaterial({ map: bannerTex, transparent: true, opacity: 0.95, depthWrite: false, depthTest: false, side: THREE.DoubleSide, toneMapped: false }));
  const bannerMesh = new THREE.Mesh(mkGeo(new THREE.PlaneGeometry(3.8, 0.70)), bannerMat);
  bannerMesh.renderOrder = 24;
  fullHouseGroup.add(bannerMesh);

  let revealed = false;
  let activeExhibitId = null;
  let placements = {}; // role -> hostId
  let shellEntries = []; // { role, hostObj, hostMesh, shellMesh, mat, isSprite }
  let previewHostId = null;
  let draggingRole = null;
  let draggingKey = null;
  let fullHouse = false;
  let stampAwarded = false;
  let revealFade = 0;
  let smoothVals = { drums: 0, bass: 0, synths: 0, fx: 0 };
  let threadBase = new THREE.Vector3();
  const capturedPoses = {}; // session-only baked sculptures: role -> { role, exhibitId, hostId, label, era, pose, capturedAt }

  function loadStorage() {
    if (!storage) return {};
    try {
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function savePlacementStore(exhibitId, map) {
    if (!storage || !exhibitId) return;
    try {
      const all = loadStorage();
      if (Object.keys(map).length === 0) delete all[exhibitId];
      else all[exhibitId] = { ...map };
      storage.setItem(STORAGE_KEY, JSON.stringify(all));
    } catch {}
  }

  function checkEligibility() {
    const ctx = getContext?.() || {};
    if (ctx.mode !== 'exhibit') return { ok: false, reason: 'hub' };
    if (ctx.edition !== 'enhanced') return { ok: false, reason: 'original' };
    if (ctx.splitActive) return { ok: false, reason: 'split' };
    if (ctx.timeLensActive) return { ok: false, reason: 'timeLens' };
    if (!ctx.audioEnabled) return { ok: false, reason: 'audioOff' };
    if (sound?.spatialMode !== '3d') return { ok: false, reason: 'stereo' };
    if (sound?.engineSource !== 'studio') return { ok: false, reason: 'notStudio' };
    if (!sound?._studioPlaying && !sound?._studioLoading) return { ok: false, reason: 'notStudio' };
    return { ok: true };
  }

  let _cachedHostsExhibitId = null;
  let _cachedHostsList = null;

  function getResolvedHosts() {
    const ctx = getContext?.() || {};
    const bound = getBound?.();
    if (!bound) return [];
    if (_cachedHostsList && _cachedHostsExhibitId === ctx.exhibitId) return _cachedHostsList;
    const specs = HOUSE_BAND_HOSTS[ctx.exhibitId] || [];
    const out = [];
    for (const sp of specs) {
      const obj = findHostObject(bound, sp);
      if (obj) out.push({ ...sp, obj });
    }
    _cachedHostsExhibitId = ctx.exhibitId;
    _cachedHostsList = out;
    return out;
  }

  function clearShells() {
    for (const e of shellEntries) {
      shellsGroup.remove(e.shellMesh);
      e.mat.dispose();
    }
    shellEntries = [];
  }

  function rebuildShells() {
    clearShells();
    if (!revealed) return;
    const hosts = getResolvedHosts();
    const byId = new Map(hosts.map((h) => [h.id, h]));
    for (const role of ROLE_ORDER) {
      const hid = placements[role];
      if (!hid) continue;
      const host = byId.get(hid);
      if (!host) continue;
      const color = ROLE_COLORS[role] || '#2cf0ff';
      const meshes = collectHostMeshes(host.obj, MAX_SHELLS_PER_HOST);
      const remaining = MAX_SHELLS_PER_ROOM - shellEntries.length;
      if (meshes.length > 0 && remaining >= 1) {
        const take = Math.min(meshes.length, remaining);
        for (let i = 0; i < take; i++) {
          const hm = meshes[i];
          const mat = new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: 0.14,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            toneMapped: false,
            side: THREE.DoubleSide,
          });
          // Shared geometry BY REFERENCE ONLY — NEVER cloned or disposed!
          const sm = new THREE.Mesh(hm.geometry, mat);
          sm.matrixAutoUpdate = false;
          sm.renderOrder = 12;
          shellsGroup.add(sm);
          shellEntries.push({ role, hostObj: host.obj, hostMesh: hm, shellMesh: sm, mat, isSprite: false });
        }
      } else {
        const mat = new THREE.SpriteMaterial({
          map: haloTex,
          color,
          transparent: true,
          opacity: 0.24,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          toneMapped: false,
        });
        const sp = new THREE.Sprite(mat);
        sp.scale.set(1.6, 1.6, 1);
        shellsGroup.add(sp);
        shellEntries.push({ role, hostObj: host.obj, hostMesh: null, shellMesh: sp, mat, isSprite: true });
      }
    }
  }

  function updateFullHouseFlag() {
    const avail = sound?.getStemRolesAvailable?.() || ROLE_ORDER;
    const placedHosts = new Set();
    let count = 0;
    for (const r of avail) {
      if (placements[r]) {
        count++;
        placedHosts.add(placements[r]);
      }
    }
    const nowFull = avail.length > 0 && count === avail.length && placedHosts.size === avail.length;
    if (nowFull && !fullHouse) {
      fullHouse = true;
      onChime?.(587.33);
      if (!stampAwarded) {
        stampAwarded = true;
        onStamp?.('house_band');
      }
    } else if (!nowFull) {
      fullHouse = false;
    }
  }

  function setHoverLabel(key, text, subtext, accentHex, worldPos) {
    if (!key) {
      hoverLabel.visible = false;
      return;
    }
    if (key !== lastHoverKey) {
      lastHoverKey = key;
      if (hoverTex) hoverTex.dispose();
      hoverTex = makeLabelTexture(text, subtext, accentHex);
      hoverLabelMat.map = hoverTex;
      hoverLabelMat.needsUpdate = true;
    }
    hoverLabel.position.copy(worldPos);
    hoverLabel.position.y += 0.65;
    hoverLabel.visible = true;
  }

  function reveal(on = true) {
    if (!on) {
      revealed = false;
      draggingRole = null;
      draggingKey = null;
      overlayGroup.visible = false;
      clearShells();
      sound?.clearAllStemWorldOverrides?.(true);
      onChange?.(getState());
      return { ok: true };
    }
    const el = checkEligibility();
    if (!el.ok) {
      return el;
    }
    const ctx = getContext?.() || {};
    activeExhibitId = ctx.exhibitId;
    _cachedHostsExhibitId = null;
    _cachedHostsList = null;
    revealed = true;
    revealFade = 0;
    overlayGroup.visible = true;
    // Restore saved placements ONLY when explicitly revealed!
    const all = loadStorage();
    const saved = all[activeExhibitId];
    placements = {};
    if (saved && typeof saved === 'object') {
      const resolvedHosts = getResolvedHosts();
      const hostById = new Map(resolvedHosts.map((h) => [h.id, h]));
      for (const r of ROLE_ORDER) {
        if (typeof saved[r] === 'string' && hostById.has(saved[r])) {
          placements[r] = saved[r];
          if (!capturedPoses[r]) {
            const h = hostById.get(saved[r]);
            const baked = bakeHostPose(h.obj, 1024);
            if (baked) {
              capturedPoses[r] = {
                role: r,
                exhibitId: activeExhibitId,
                hostId: h.id,
                label: h.label,
                era: h.era,
                pose: baked,
                capturedAt: Math.round(performance.now()),
              };
            }
          }
        }
      }
    }
    rebuildShells();
    updateFullHouseFlag();
    onChange?.(getState());
    return { ok: true };
  }

  function inhabit(role, hostId, { persist = true } = {}) {
    if (!ROLE_ORDER.includes(role)) return { ok: false, reason: 'badRole' };
    const el = checkEligibility();
    if (!el.ok) return el;
    if (!revealed) {
      const r = reveal(true);
      if (!r.ok) return r;
    }
    const avail = sound?.getStemRolesAvailable?.() || ROLE_ORDER;
    if (!avail.includes(role)) return { ok: false, reason: 'roleUnavailable' };
    const host = getResolvedHosts().find((h) => h.id === hostId);
    if (!host) return { ok: false, reason: 'badHost' };
    placements[role] = hostId;
    host.obj.updateWorldMatrix(true, false);
    host.obj.getWorldPosition(_tmpPos);
    // Sprint 52: capture independent pose snapshot for THE IMPOSSIBLE QUARTET (zero retained refs!)
    const baked = bakeHostPose(host.obj, 1024);
    capturedPoses[role] = {
      role,
      exhibitId: activeExhibitId,
      hostId: host.id,
      label: host.label,
      era: host.era,
      pose: baked,
      capturedAt: Math.round(performance.now()),
    };
    sound?.setStemWorldOverride?.(role, { x: _tmpPos.x, y: _tmpPos.y, z: _tmpPos.z });
    rebuildShells();
    updateFullHouseFlag();
    if (persist) savePlacementStore(activeExhibitId, placements);
    onChime?.(role === 'drums' ? 220 : role === 'bass' ? 146.83 : role === 'synths' ? 440 : 659.25);
    onChange?.(getState());
    return { ok: true, role, hostId };
  }

  function release(role, { persist = true } = {}) {
    if (!ROLE_ORDER.includes(role)) return false;
    if (!placements[role]) return false;
    delete placements[role];
    delete capturedPoses[role];
    sound?.setStemWorldOverride?.(role, null, { immediate: false });
    rebuildShells();
    updateFullHouseFlag();
    if (persist) savePlacementStore(activeExhibitId, placements);
    onChange?.(getState());
    return true;
  }

  function hitTestStone(raycaster) {
    if (!revealed || !overlayGroup.visible) return null;
    const hits = raycaster.intersectObjects(pickTargets, false);
    for (let i = 0; i < hits.length; i++) {
      const o = hits[i].object;
      const stoneMesh = o.userData.hbStoneKey && o.parent !== stonesGroup ? o.parent : o;
      if (!stoneMesh.visible) continue;
      return { role: o.userData.hbRole, key: o.userData.hbStoneKey, point: hits[i].point };
    }
    return null;
  }

  function findClosestHostToRay(raycaster) {
    const hosts = getResolvedHosts();
    let best = null;
    let bestDist = 2.6;
    for (const h of hosts) {
      h.obj.getWorldPosition(_tmpPos);
      const d = raycaster.ray.distanceToPoint(_tmpPos);
      if (d < bestDist) {
        bestDist = d;
        best = h;
      }
    }
    return best;
  }

  function beginDrag(role, key, raycaster, camera) {
    if (!revealed) return false;
    const st = stones.find((s) => s.role === role && (!key || s.key === key));
    if (!st) return false;
    draggingRole = role;
    draggingKey = st.key;
    camera.getWorldDirection(_tmpCamDir);
    st.mesh.getWorldPosition(_tmpPos);
    _dragPlane.setFromNormalAndCoplanarPoint(_tmpCamDir.negate(), _tmpPos);
    return true;
  }

  function updateDrag(raycaster) {
    if (!draggingRole) return null;
    const st = stones.find((s) => s.key === draggingKey) || stones.find((s) => s.role === draggingRole);
    if (st && raycaster.ray.intersectPlane(_dragPlane, _dragHit)) {
      st.mesh.position.copy(_dragHit);
    }
    const host = findClosestHostToRay(raycaster);
    previewHostId = host ? host.id : null;
    if (host) {
      host.obj.getWorldPosition(_tmpPos);
      setHoverLabel(`host:${host.id}`, `◆ ${host.label}`, `${host.era} · DROP ${draggingRole.toUpperCase()}`, ROLE_COLORS[draggingRole], _tmpPos);
    } else {
      setHoverLabel(null);
    }
    return previewHostId;
  }

  function endDrag(raycaster) {
    if (!draggingRole) return null;
    const role = draggingRole;
    draggingRole = null;
    draggingKey = null;
    previewHostId = null;
    setHoverLabel(null);
    const host = raycaster ? findClosestHostToRay(raycaster) : null;
    if (host) {
      return inhabit(role, host.id);
    }
    release(role);
    return { ok: true, released: role };
  }

  function step(dt, rf, camera) {
    const safeDt = Math.max(0, Math.min(0.25, dt || 0));
    const el = checkEligibility();
    if (!el.ok) {
      if (revealed) {
        revealed = false;
        draggingRole = null;
        draggingKey = null;
        overlayGroup.visible = false;
        clearShells();
        sound?.clearAllStemWorldOverrides?.(true);
        onChange?.(getState());
      }
      return;
    }
    if (!revealed) return;

    const ctx = getContext?.() || {};
    if (activeExhibitId !== ctx.exhibitId) {
      reveal(false);
      return;
    }

    revealFade = Math.min(1, revealFade + safeDt / 0.8);
    const avail = new Set(sound?.getStemRolesAvailable?.() || ROLE_ORDER);
    const rawVals = {
      drums: rf?.active ? (rf.drumsPulse ?? 0) : 0,
      bass: rf?.active ? (rf.bass ?? 0) : 0,
      synths: rf?.active ? (rf.synths ?? 0) : 0,
      fx: rf?.active ? (rf.fx ?? 0) : 0,
    };
    const alphaS = 1 - Math.exp(-safeDt / 0.12);
    for (const r of ROLE_ORDER) {
      smoothVals[r] += (rawVals[r] - smoothVals[r]) * alphaS;
    }

    const hosts = getResolvedHosts();
    const hostMap = new Map(hosts.map((h) => [h.id, h]));

    // Sync world overrides for every placed role BEFORE updateListener runs!
    for (const r of ROLE_ORDER) {
      const hid = placements[r];
      if (!hid) continue;
      const h = hostMap.get(hid);
      if (!h) continue;
      h.obj.updateWorldMatrix(true, false);
      h.obj.getWorldPosition(_tmpPos);
      sound?.setStemWorldOverride?.(r, { x: _tmpPos.x, y: _tmpPos.y, z: _tmpPos.z });
    }

    sound?.getStemPannerPositions?.(_pannerBuf);
    for (const s of stones) {
      const showStone = avail.has(s.role);
      s.mesh.visible = showStone;
      if (!showStone) continue;
      if (draggingRole === s.role && draggingKey === s.key) {
        s.mesh.scale.setScalar(1.25);
        s.mat.opacity = 0.98;
        continue;
      }
      const hid = placements[s.role];
      const host = hid ? hostMap.get(hid) : null;
      if (host) {
        host.obj.getWorldPosition(_tmpPos);
        const off = s.key.endsWith('L') ? -0.35 : (s.key.endsWith('R') ? 0.35 : 0);
        s.mesh.position.set(_tmpPos.x + off, _tmpPos.y + 0.45, _tmpPos.z);
        s.mesh.scale.setScalar(0.55 + 0.12 * smoothVals[s.role]);
      } else {
        const pp = _pannerBuf[s.key] || [0, 1.5, -4];
        s.mesh.position.set(pp[0], pp[1], pp[2]);
        s.mesh.scale.setScalar(1.0 + 0.12 * smoothVals[s.role]);
      }
      s.mesh.rotation.y += safeDt * 0.7;
      s.mesh.rotation.x += safeDt * 0.35;
      s.mat.opacity = revealFade * (0.72 + 0.25 * smoothVals[s.role]);
    }

    // Update non-mutating echo shells (comfort-capped opacity <= 0.35!)
    for (const e of shellEntries) {
      const v = smoothVals[e.role] || 0;
      const hostVis = e.hostObj.visible !== false;
      e.shellMesh.visible = hostVis;
      if (!hostVis) continue;
      if (e.isSprite) {
        e.hostObj.getWorldPosition(_tmpPos);
        e.shellMesh.position.copy(_tmpPos);
        e.mat.opacity = Math.min(0.35, revealFade * (0.10 + 0.25 * v));
      } else if (e.hostMesh) {
        e.hostMesh.updateWorldMatrix(true, false);
        e.shellMesh.matrix.copy(e.hostMesh.matrixWorld).multiply(_scale1015);
        e.mat.opacity = Math.min(0.35, revealFade * (0.10 + 0.25 * v));
      }
    }

    // Full House glowing threads + world-locked inscription banner (>=2 m from camera)
    fullHouseGroup.visible = fullHouse && revealed;
    if (fullHouse && revealed) {
      const centers = [];
      for (const r of ROLE_ORDER) {
        const h = placements[r] ? hostMap.get(placements[r]) : null;
        if (h) {
          const p = new THREE.Vector3();
          h.obj.getWorldPosition(p);
          centers.push(p);
        }
      }
      let idx = 0;
      threadBase.set(0, 0, 0);
      for (let i = 0; i < centers.length; i++) {
        threadBase.add(centers[i]);
        const a = centers[i];
        const b = centers[(i + 1) % centers.length];
        threadPos[idx++] = a.x; threadPos[idx++] = a.y; threadPos[idx++] = a.z;
        threadPos[idx++] = b.x; threadPos[idx++] = b.y; threadPos[idx++] = b.z;
      }
      threadGeo.setDrawRange(0, centers.length * 2);
      threadGeo.attributes.position.needsUpdate = true;
      if (centers.length > 0) {
        threadBase.divideScalar(centers.length);
        const yOff = activeExhibitId === 'squisher' ? 3.25 : 2.15;
        bannerMesh.position.set(threadBase.x, threadBase.y + yOff, threadBase.z);
        if (camera) {
          camera.getWorldPosition(_tmpCamPos);
          if (bannerMesh.position.distanceTo(_tmpCamPos) < 2.2) {
            camera.getWorldDirection(_tmpCamDir);
            bannerMesh.position.copy(_tmpCamPos).addScaledVector(_tmpCamDir, 3.0);
          }
          bannerMesh.lookAt(_tmpCamPos);
        }
      }
      bannerMat.opacity = Math.min(0.94, revealFade * 0.94);
    }
  }

  function setVisible(v) {
    overlayGroup.visible = Boolean(v) && revealed;
  }

  function getState() {
    const hosts = getResolvedHosts();
    const pan = sound?.getStemPannerPositions?.();
    let allShared = true;
    for (const e of shellEntries) {
      if (!e.isSprite && e.hostMesh && e.shellMesh.geometry !== e.hostMesh.geometry) {
        allShared = false;
      }
    }
    const ov = sound?._stemWorldOverride || {};
    return {
      revealed,
      eligible: checkEligibility().ok,
      exhibitId: activeExhibitId,
      placements: { ...placements },
      hosts: hosts.map((h) => ({ id: h.id, label: h.label, era: h.era })),
      stoneCount: revealed ? stones.filter((s) => s.mesh.visible).length : 0,
      shellCount: shellEntries.length,
      shellGeometryShared: allShared,
      pannerPositions: pan,
      overrideActive: Boolean(ov.drums || ov.bass || ov.synths || ov.fx),
      blendByRole: {
        drums: Number((ov.drums?.blend ?? 0).toFixed(3)),
        bass: Number((ov.bass?.blend ?? 0).toFixed(3)),
        synths: Number((ov.synths?.blend ?? 0).toFixed(3)),
        fx: Number((ov.fx?.blend ?? 0).toFixed(3)),
      },
      fullHouse,
      stampAwarded,
    };
  }

  function cancelDrag() {
    draggingRole = null;
    draggingKey = null;
    previewHostId = null;
    setHoverLabel(null);
  }

  function resetForNavigation() {
    revealed = false;
    draggingRole = null;
    draggingKey = null;
    previewHostId = null;
    fullHouse = false;
    _cachedHostsExhibitId = null;
    _cachedHostsList = null;
    overlayGroup.visible = false;
    clearShells();
    sound?.clearAllStemWorldOverrides?.(true);
    setHoverLabel(null);
  }

  function dispose() {
    resetForNavigation();
    scene.remove(overlayGroup);
    if (hoverTex) { hoverTex.dispose(); hoverTex = null; }
    for (const g of ownedGeos) g.dispose();
    for (const m of ownedMats) m.dispose();
    for (const t of ownedTexs) t.dispose();
    threadGeo.dispose();
  }

  return {
    reveal,
    inhabit,
    release,
    hitTestStone,
    beginDrag,
    updateDrag,
    endDrag,
    cancelDrag,
    step,
    setVisible,
    resetForNavigation,
    getState,
    getCapturedPoses: () => {
      const out = {};
      for (const r of ROLE_ORDER) {
        if (capturedPoses[r]) out[r] = { ...capturedPoses[r] };
      }
      return out;
    },
    dispose,
    isRevealed: () => revealed,
    isDragging: () => Boolean(draggingRole),
  };
}
