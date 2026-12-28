/**
 * Sprint 44: 1992 REND386 Demo Room (ROOM5.WLD, Bernie Roehl, June 1992)
 * — "The Room Remembers Its Inhabitant"
 * (0 Meshy credits, zero AI meshes, Enhanced-only procedural layer inside enhancedExtrasGroup).
 * Completes ALL 13-of-13 individual exhibit showcases.
 * Preserves all 215 GLB meshes, Metalman hierarchy, c6/mh Vr386VM animations, camera, and Original mode untouched.
 */

import * as THREE from 'three';

const TOTAL_DURATION = 13.20;
const SEAM_CENTER_CANON = new THREE.Vector3(4.700, 1.051, -4.100);
const LAMP_POOL_CENTER = new THREE.Vector3(0.700, 0.004, -9.500);
const GAP_HEIGHT_CANON = 0.100;

// Verified 12.20 m Gallery -> Corner Passage -> Main Hall -> Desk polyline (1,203/1,203 floor probes passed)
const FOOTSTEP_ROUTE = [
  [1.72, -1.20], [3.48, -1.54], [4.65, -2.32],
  [5.94, -3.14], [6.07, -4.97], [6.03, -6.33],
  [5.15, -6.53], [3.87, -7.65], [3.10, -9.14],
];

const WORK_SPEC = [
  { key: 'lamp', ids: ['ROOM5.WLD#45'], start: 5.30, dur: 0.45, color: '#FFD078', fillOp: 0.24 },
  { key: 'desk', ids: ['ROOM5.WLD#44'], start: 5.65, dur: 0.50, color: '#FFE4AE', fillOp: 0.18 },
  { key: 'ball', ids: ['ROOM5.WLD#49'], start: 6.10, dur: 0.50, color: '#FFE4AE', fillOp: 0.28 },
  { key: 'logo', ids: ['ROOM5.WLD#32'], start: 6.55, dur: 0.45, color: '#FFD078', fillOp: 0.55, projectZ: -10.394 },
  { key: 'shelves', ids: ['ROOM5.WLD#33', 'ROOM5.WLD#34', 'ROOM5.WLD#35'], start: 6.85, dur: 0.55, color: '#FFE4AE', fillOp: 0.16 },
];

function smoothstep(e0, e1, x) {
  if (e1 <= e0) return x >= e1 ? 1 : 0;
  const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function makeSoftEllipseTex(r, g, b, aCenter = 0.9) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0.0, `rgba(${r},${g},${b},${aCenter})`);
  grad.addColorStop(0.45, `rgba(${r},${g},${b},${(aCenter * 0.42).toFixed(3)})`);
  grad.addColorStop(1.0, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSeamHaloTex() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 64);
  const img = ctx.createImageData(256, 64);
  const data = img.data;
  for (let y = 0; y < 64; y++) {
    const ny = (y / 63) * 2 - 1;
    const vy = Math.exp(-(ny * ny) * 4.5);
    for (let x = 0; x < 256; x++) {
      const nx = (x / 255) * 2 - 1;
      const vx = 1 - smoothstep(0.55, 1.0, Math.abs(nx));
      const a = Math.max(0, Math.min(1, vx * vy));
      const idx = (y * 256 + x) * 4;
      data[idx] = 104;
      data[idx + 1] = 246;
      data[idx + 2] = 255;
      data[idx + 3] = Math.round(a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function sampleRoute(count = 16) {
  const pts = FOOTSTEP_ROUTE.map(([x, z]) => ({ x, z }));
  const cum = [0];
  for (let i = 1; i < pts.length; i++) {
    cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  }
  const total = cum[cum.length - 1];
  const samples = [];
  for (let i = 0; i < count; i++) {
    const s = (i / Math.max(1, count - 1)) * total;
    let k = 1;
    while (k < cum.length - 1 && cum[k] < s) k++;
    const segLen = Math.max(1e-6, cum[k] - cum[k - 1]);
    const u = (s - cum[k - 1]) / segLen;
    const ax = pts[k - 1].x;
    const az = pts[k - 1].z;
    const bx = pts[k].x;
    const bz = pts[k].z;
    const dx = bx - ax;
    const dz = bz - az;
    const len = Math.max(1e-6, Math.hypot(dx, dz));
    const tx = dx / len;
    const tz = dz / len;
    const nx = -tz;
    const nz = tx;
    const side = i % 2 === 0 ? -1 : 1;
    samples.push({
      x: ax + dx * u + nx * side * 0.085,
      z: az + dz * u + nz * side * 0.085,
      tx, tz, nx, nz,
      idx: i,
    });
  }
  return samples;
}

function readRecoveredColor(mat, out) {
  if (Array.isArray(mat?.userData?.srgb) && mat.userData.srgb.length >= 3) {
    out.setRGB(mat.userData.srgb[0] / 255, mat.userData.srgb[1] / 255, mat.userData.srgb[2] / 255, THREE.SRGBColorSpace);
    return out;
  }
  if (mat?.color?.isColor) {
    out.copy(mat.color);
    return out;
  }
  out.set('#FFE4AE');
  return out;
}

function pushQuadFlat(posArr, uvArr, kindArr, idxArr, cx, cz, tx, tz, nx, nz, len, wid, y, kind, stepIdx) {
  const hl = len * 0.5;
  const hw = wid * 0.5;
  const c0x = cx - tx * hl - nx * hw; const c0z = cz - tz * hl - nz * hw;
  const c1x = cx + tx * hl - nx * hw; const c1z = cz + tz * hl - nz * hw;
  const c2x = cx + tx * hl + nx * hw; const c2z = cz + tz * hl + nz * hw;
  const c3x = cx - tx * hl + nx * hw; const c3z = cz - tz * hl + nz * hw;
  // Upward-facing CCW winding (+Y normal) for default FrontSide culling from above
  posArr.push(
    c0x, y, c0z, c2x, y, c2z, c1x, y, c1z,
    c0x, y, c0z, c3x, y, c3z, c2x, y, c2z
  );
  uvArr.push(0, 0, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1);
  for (let i = 0; i < 6; i++) {
    kindArr.push(kind);
    idxArr.push(stepIdx);
  }
}

export class RoomRemembersController {
  constructor({ hud, onStateChange, onShowcaseComplete } = {}) {
    this.hud = hud;
    this.onStateChange = onStateChange;
    this.onShowcaseComplete = onShowcaseComplete;

    this.bound = null;
    this.topo = null;
    this.root = null;
    this.phase = 'idle'; // idle | threshold | footsteps | work | presence | departure
    this.elapsed = 0;
    this.completedCount = 0;
    this.polishUnlocked = false;
    this.disposals = 0;
    this.duplicateDisposals = 0;
    this.disposedResources = new WeakSet();
    this.drawCallsPeak = 0;

    // Separate transient vs persistent polish ownership sets
    this.ownedGeos = new Set();
    this.ownedMats = new Set();
    this.ownedTexs = new Set();
    this.ownedInstances = new Set();

    this.polishGroup = null;
    this.polishGeos = new Set();
    this.polishMats = new Set();
    this.polishTexs = new Set();
    this.polishSeamMats = [];

    // Animated transient refs
    this.galleryLines = null;
    this.galleryLineMat = null;
    this.galleryVertCount = 0;
    this.windowLines = null;
    this.windowLineMat = null;
    this.windowVertCount = 0;
    this.passageLines = null;
    this.passageLineMat = null;
    this.passageVertCount = 0;

    this.footstepMesh = null;
    this.footstepMat = null;
    this.footstepSamples = [];

    this.workGroups = [];
    this.lampPool = null;
    this.lampPoolMat = null;

    this.presenceWallMesh = null;
    this.presenceWallMat = null;
    this.presenceEdgeLines = null;
    this.presenceEdgeMat = null;
    this.presenceFloorMesh = null;
    this.presenceFloorMat = null;
    this.presenceSpillMesh = null;
    this.presenceSpillMat = null;

    this.filamentLines = null;
    this.filamentMat = null;
    this.filamentVertCount = 0;
    this.seamGroup = null;
    this.seamCoreMats = [];
    this.seamHaloMat = null;
    this.seamEndMat = null;
    this.seamEndLines = null;
    this.gapBtnPulsing = false;
  }

  _regG(g) { this.ownedGeos.add(g); return g; }
  _regM(m) { this.ownedMats.add(m); return m; }
  _regT(t) { this.ownedTexs.add(t); return t; }

  _disposeOnce(resource) {
    if (!resource?.dispose) return;
    if (this.disposedResources.has(resource)) {
      this.duplicateDisposals += 1;
      return;
    }
    this.disposedResources.add(resource);
    resource.dispose();
    this.disposals += 1;
  }

  isActive() {
    return this.phase !== 'idle';
  }

  _setGapBtnPulse(on) {
    if (this.gapBtnPulsing === on) return;
    this.gapBtnPulsing = on;
    const btn = document.getElementById('btn-enter-gap');
    if (btn) btn.classList.toggle('gap-seam-pulse', Boolean(on));
  }

  bind(bound) {
    this.dispose();
    this.bound = bound;
    this.polishUnlocked = false;
    if (!bound?.enhancedRoot) return;
    bound.enhancedRoot.updateMatrixWorld(true);

    let meshCount = 0;
    let totalVerts = 0;
    let totalTris = 0;
    bound.enhancedRoot.traverse((obj) => {
      if (obj.isMesh && obj.geometry) {
        meshCount += 1;
        const pos = obj.geometry.getAttribute('position');
        const idx = obj.geometry.getIndex();
        totalVerts += pos ? pos.count : 0;
        totalTris += idx ? Math.floor(idx.count / 3) : Math.floor((pos?.count ?? 0) / 3);
      }
    });

    const nodeById = (id) => bound.enhNodes?.get(id) ?? null;

    // 4 transparent window pane apertures from #11, #15, #20, #23
    const winDefs = [
      { id: 'ROOM5.WLD#20', axis: 'z', inward: 0.008 },
      { id: 'ROOM5.WLD#11', axis: 'x', inward: -0.008 },
      { id: 'ROOM5.WLD#23', axis: 'x', inward: -0.008 },
      { id: 'ROOM5.WLD#15', axis: 'x', inward: 0.008 },
    ];
    const apertures = [];
    const box = new THREE.Box3();
    for (const wd of winDefs) {
      const wn = nodeById(wd.id);
      if (!wn) continue;
      wn.traverse((m) => {
        if (m.isMesh && m.material?.transparent && (m.material.opacity ?? 1) < 0.99) {
          box.setFromObject(m);
          apertures.push({
            id: wd.id,
            axis: wd.axis,
            inward: wd.inward,
            min: box.min.clone(),
            max: box.max.clone(),
          });
        }
      });
    }

    // Exact 100 mm gap from #42's 6 own meshes (excluding descendant #43's 3 meshes)
    const n42 = nodeById('ROOM5.WLD#42');
    const n43 = nodeById('ROOM5.WLD#43');
    let own42Count = 0;
    let own43Count = 0;
    const box42 = new THREE.Box3();
    const box43 = new THREE.Box3();
    if (n42 && n43) {
      n42.traverse((m) => {
        if (!m.isMesh) return;
        let cur = m;
        let in43 = false;
        while (cur && cur !== n42) {
          if (cur === n43) { in43 = true; break; }
          cur = cur.parent;
        }
        if (in43) {
          own43Count += 1;
          box43.expandByObject(m);
        } else {
          own42Count += 1;
          box42.expandByObject(m);
        }
      });
    }
    const gapBotY = box42.max.y;
    const gapTopY = box43.min.y;
    const gapHeight = gapTopY - gapBotY;
    const seamCenter = new THREE.Vector3(
      (box42.min.x + box42.max.x) * 0.5,
      (gapBotY + gapTopY) * 0.5,
      (box42.min.z + box42.max.z) * 0.5
    );
    const seamCenterErr = seamCenter.distanceTo(SEAM_CENTER_CANON);

    // Count Work meshes (59 across 7 placements)
    const workNodes = [];
    let workMeshCount = 0;
    for (const spec of WORK_SPEC) {
      const nodes = spec.ids.map(nodeById).filter(Boolean);
      let cnt = 0;
      for (const n of nodes) n.traverse((m) => { if (m.isMesh && m.geometry) cnt += 1; });
      workMeshCount += cnt;
      workNodes.push({ spec, nodes, meshCount: cnt });
    }

    // Count Metalman descendant meshes (66 under #50)
    const n50 = nodeById('ROOM5.WLD#50');
    let metalmanMeshCount = 0;
    const mmBox = new THREE.Box3();
    if (n50) {
      n50.traverse((m) => {
        if (m.isMesh && m.geometry) {
          metalmanMeshCount += 1;
          mmBox.expandByObject(m);
        }
      });
    }

    const n40 = nodeById('ROOM5.WLD#40');
    const valid = meshCount === 215
      && totalVerts === 2220
      && totalTris === 740
      && apertures.length === 4
      && own42Count === 6
      && own43Count === 3
      && Math.abs(gapHeight - GAP_HEIGHT_CANON) <= 0.0001
      && seamCenterErr <= 0.0001
      && workMeshCount === 59
      && metalmanMeshCount === 66
      && Boolean(n40 && n43 && n50);

    this.topo = {
      valid,
      meshCount,
      totalVerts,
      totalTris,
      apertures,
      own42Count,
      own43Count,
      box42,
      gapBotY,
      gapTopY,
      gapHeight,
      seamCenter,
      seamCenterErr,
      workNodes,
      workMeshCount,
      metalmanNode: n50,
      metalmanBox: mmBox,
      metalmanMeshCount,
      node40: n40,
      node43: n43,
    };

    if (valid) this._buildPersistentPolish(bound);
  }

  _buildPersistentPolish(bound) {
    this._disposePersistentPolish();
    const grp = new THREE.Group();
    grp.name = 'RoomPersistentPolish';
    grp.visible = false;
    bound.enhancedExtrasGroup.add(grp);
    this.polishGroup = grp;

    // 1. Subtle 100 mm cyan seam whisper (crossed horizontal planes + feathered halo)
    const sc = this.topo.seamCenter;
    const coreGeo = new THREE.PlaneGeometry(0.420, 0.006);
    const coreMat = new THREE.MeshBasicMaterial({
      color: '#1CEBFF',
      transparent: true,
      opacity: 0.22,
      blending: THREE.NormalBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const c1 = new THREE.Mesh(coreGeo, coreMat);
    c1.position.copy(sc);
    c1.rotation.y = Math.PI * 0.25;
    const c2 = new THREE.Mesh(coreGeo, coreMat);
    c2.position.copy(sc);
    c2.rotation.y = -Math.PI * 0.25;

    const haloTex = makeSeamHaloTex();
    const haloGeo = new THREE.PlaneGeometry(0.440, 0.038);
    const haloMat = new THREE.MeshBasicMaterial({
      map: haloTex,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const h1 = new THREE.Mesh(haloGeo, haloMat);
    h1.position.copy(sc);
    h1.rotation.y = Math.PI * 0.25;
    grp.add(h1, c1, c2);

    // 2. Warm elliptical lamp floor wash at [0.7, 0.004, -9.5] radii 0.62 x 0.48 m @ 9% opacity
    const poolTex = makeSoftEllipseTex(255, 212, 132, 1.0);
    const poolGeo = new THREE.PlaneGeometry(1.24, 0.96);
    poolGeo.rotateX(-Math.PI * 0.5);
    const poolMat = new THREE.MeshBasicMaterial({
      map: poolTex,
      transparent: true,
      opacity: 0.09,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.position.copy(LAMP_POOL_CENTER);
    grp.add(pool);

    this.polishGeos.add(coreGeo).add(haloGeo).add(poolGeo);
    this.polishMats.add(coreMat).add(haloMat).add(poolMat);
    this.polishTexs.add(haloTex).add(poolTex);
    this.polishSeamMats = [
      { mat: coreMat, base: 0.22 },
      { mat: haloMat, base: 0.14 },
    ];
  }

  _disposePersistentPolish() {
    if (this.polishGroup) {
      this.polishGroup.parent?.remove(this.polishGroup);
      this.polishGroup = null;
    }
    for (const g of this.polishGeos) this._disposeOnce(g);
    for (const m of this.polishMats) this._disposeOnce(m);
    for (const t of this.polishTexs) this._disposeOnce(t);
    this.polishGeos.clear();
    this.polishMats.clear();
    this.polishTexs.clear();
    this.polishSeamMats = [];
  }

  syncPersistentPolish(allowed) {
    if (!this.polishGroup) return;
    this.polishGroup.visible = Boolean(allowed && this.polishUnlocked && !this.isActive());
  }

  trigger() {
    if (!this.bound || !this.topo?.valid) return false;
    if (this.isActive()) {
      this.cancel(true);
      return true;
    }

    this._disposeTransient();
    const root = new THREE.Group();
    root.name = 'RoomRemembersRoot';
    this.bound.enhancedExtrasGroup.add(root);
    this.root = root;

    this.bound.enhancedRoot.updateMatrixWorld(true);
    this.root.updateWorldMatrix(true, false);

    this._buildThreshold(root);
    this._buildFootsteps(root);
    this._buildWork(root);
    this._buildPresence(root);
    this._buildDeparture(root);

    this.phase = 'threshold';
    this.elapsed = 0;
    if (this.polishGroup) this.polishGroup.visible = false;
    this._setGapBtnPulse(false);
    this.hud?.hideToast?.();
    this._applyVisuals(0);
    this.onStateChange?.('threshold');
    return true;
  }

  _buildThreshold(root) {
    const g = new THREE.Group();
    g.name = 'Threshold';
    root.add(g);

    // Gallery floor & wall junctions (x: 0.8..8.8, z: -4.8..0, y: 0.006..2.392)
    const gPts = [
      // Floor perimeter
      0.808, 0.008, -0.008, 8.792, 0.008, -0.008,
      8.792, 0.008, -0.008, 8.792, 0.008, -4.792,
      8.792, 0.008, -4.792, 0.808, 0.008, -4.792,
      0.808, 0.008, -4.792, 0.808, 0.008, -0.008,
      // Corner verticals
      0.808, 0.008, -0.008, 0.808, 2.392, -0.008,
      8.792, 0.008, -0.008, 8.792, 2.392, -0.008,
      8.792, 0.008, -4.792, 8.792, 2.392, -4.792,
      0.808, 0.008, -4.792, 0.808, 2.392, -4.792,
      // Ceiling perimeter
      0.808, 2.392, -0.008, 8.792, 2.392, -0.008,
      8.792, 2.392, -0.008, 8.792, 2.392, -4.792,
      8.792, 2.392, -4.792, 0.808, 2.392, -4.792,
      0.808, 2.392, -4.792, 0.808, 2.392, -0.008,
    ];
    const gGeo = this._regG(new THREE.BufferGeometry());
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gPts, 3));
    this.galleryLineMat = this._regM(new THREE.LineBasicMaterial({
      color: '#FFE4AE', transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
    }));
    this.galleryLines = new THREE.LineSegments(gGeo, this.galleryLineMat);
    this.galleryVertCount = gPts.length / 3;
    g.add(this.galleryLines);

    // 4 recovered transparent window aperture perimeters (no triangulation diagonals!)
    const wPts = [];
    for (const ap of this.topo.apertures) {
      if (ap.axis === 'z') {
        const z = ap.min.z + ap.inward;
        wPts.push(
          ap.min.x, ap.min.y, z, ap.max.x, ap.min.y, z,
          ap.max.x, ap.min.y, z, ap.max.x, ap.max.y, z,
          ap.max.x, ap.max.y, z, ap.min.x, ap.max.y, z,
          ap.min.x, ap.max.y, z, ap.min.x, ap.min.y, z
        );
      } else {
        const x = ap.min.x + ap.inward;
        wPts.push(
          x, ap.min.y, ap.min.z, x, ap.min.y, ap.max.z,
          x, ap.min.y, ap.max.z, x, ap.max.y, ap.max.z,
          x, ap.max.y, ap.max.z, x, ap.max.y, ap.min.z,
          x, ap.max.y, ap.min.z, x, ap.min.y, ap.min.z
        );
      }
    }
    const wGeo = this._regG(new THREE.BufferGeometry());
    wGeo.setAttribute('position', new THREE.Float32BufferAttribute(wPts, 3));
    this.windowLineMat = this._regM(new THREE.LineBasicMaterial({
      color: '#FFD078', transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
    }));
    this.windowLines = new THREE.LineSegments(wGeo, this.windowLineMat);
    this.windowVertCount = wPts.length / 3;
    g.add(this.windowLines);

    // Corner passage opening frame (#19 -> #18 -> #21 -> #22) leading to Main Hall
    const pPts = [
      5.60, 0.008, -4.80, 6.72, 0.008, -4.80,
      5.60, 0.008, -4.80, 5.60, 2.38, -4.80,
      5.60, 2.38, -4.80, 6.72, 2.38, -4.80,
      5.60, 0.008, -4.80, 5.60, 0.008, -7.20,
      5.60, 2.38, -4.80, 5.60, 2.38, -7.20,
      0.008, 0.008, -10.39, 5.59, 0.008, -10.39,
      0.008, 0.008, -4.81, 0.008, 0.008, -10.39,
    ];
    const pGeo = this._regG(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.Float32BufferAttribute(pPts, 3));
    this.passageLineMat = this._regM(new THREE.LineBasicMaterial({
      color: '#FFE4AE', transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
    }));
    this.passageLines = new THREE.LineSegments(pGeo, this.passageLineMat);
    this.passageVertCount = pPts.length / 3;
    g.add(this.passageLines);
  }

  _buildFootsteps(root) {
    // Single batched ShaderMaterial draw call for all 16 alternating heel + forefoot impressions!
    this.footstepSamples = sampleRoute(16);
    const pos = [];
    const uv = [];
    const kind = []; // 0 = heel, 1 = forefoot
    const stepIdx = [];

    for (const s of this.footstepSamples) {
      // Heel (behind center along walking direction) — y=0.010 clears grazing floor stippling
      pushQuadFlat(
        pos, uv, kind, stepIdx,
        s.x - s.tx * 0.068, s.z - s.tz * 0.068,
        s.tx, s.tz, s.nx, s.nz,
        0.090, 0.074, 0.010, 0, s.idx
      );
      // Forefoot (ahead of center)
      pushQuadFlat(
        pos, uv, kind, stepIdx,
        s.x + s.tx * 0.055, s.z + s.tz * 0.055,
        s.tx, s.tz, s.nx, s.nz,
        0.135, 0.095, 0.010, 1, s.idx
      );
    }
    const geo = this._regG(new THREE.BufferGeometry());
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('aKind', new THREE.Float32BufferAttribute(kind, 1));
    geo.setAttribute('aStepIdx', new THREE.Float32BufferAttribute(stepIdx, 1));

    this.footstepMat = this._regM(new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      depthTest: true,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uColor: { value: new THREE.Color('#FFD078') },
      },
      vertexShader: /* glsl */ `
        attribute float aKind;
        attribute float aStepIdx;
        varying vec2 vUv;
        varying float vKind;
        varying float vStepIdx;
        void main() {
          vUv = uv;
          vKind = aKind;
          vStepIdx = aStepIdx;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uColor;
        varying vec2 vUv;
        varying float vKind;
        varying float vStepIdx;
        void main() {
          float arrive = 2.10 + vStepIdx * 0.20 + vKind * 0.07;
          float age = uTime - arrive;
          if (age < 0.0) discard;
          float fadeIn = smoothstep(0.0, 0.08, age);
          // Hold final pair slightly longer facing desk, fade in Departure
          float life = (vStepIdx >= 14.0) ? 5.95 : 0.85;
          float fadeOut = 1.0 - smoothstep(0.18, life, age);
          float depOut = 1.0 - smoothstep(10.70, 11.35, uTime);
          float alpha = fadeIn * fadeOut * depOut;
          if (alpha <= 0.005) discard;
          vec2 p = vUv * 2.0 - 1.0;
          float d = length(p);
          float shape = 1.0 - smoothstep(0.45, 0.98, d);
          gl_FragColor = vec4(uColor, alpha * shape * 0.62);
        }
      `,
    }));
    this.footstepMesh = new THREE.Mesh(geo, this.footstepMat);
    this.footstepMesh.name = 'Footsteps';
    this.footstepMesh.renderOrder = 3;
    root.add(this.footstepMesh);
  }

  _buildWork(root) {
    const g = new THREE.Group();
    g.name = 'Work';
    root.add(g);
    this.workGroups = [];

    const invRoot = new THREE.Matrix4().copy(this.root.matrixWorld).invert();
    const mat = new THREE.Matrix4();
    const vA = new THREE.Vector3();
    const vB = new THREE.Vector3();
    const vC = new THREE.Vector3();
    const colTmp = new THREE.Color();

    for (const wn of this.topo.workNodes) {
      const { spec, nodes, meshCount } = wn;
      const triPos = [];
      const triCol = [];
      const edgePos = [];

      for (const node of nodes) {
        node.traverse((obj) => {
          if (!obj.isMesh || !obj.geometry) return;
          mat.multiplyMatrices(invRoot, obj.matrixWorld);
          const pos = obj.geometry.getAttribute('position');
          const idx = obj.geometry.getIndex();
          const triCount = idx ? Math.floor(idx.count / 3) : Math.floor(pos.count / 3);
          const col = readRecoveredColor(Array.isArray(obj.material) ? obj.material[0] : obj.material, colTmp);
          for (let t = 0; t < triCount; t++) {
            const a = idx ? idx.getX(t * 3) : t * 3;
            const b = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
            const c = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
            vA.fromBufferAttribute(pos, a).applyMatrix4(mat);
            vB.fromBufferAttribute(pos, b).applyMatrix4(mat);
            vC.fromBufferAttribute(pos, c).applyMatrix4(mat);
            if (spec.projectZ !== undefined) {
              vA.z = spec.projectZ;
              vB.z = spec.projectZ;
              vC.z = spec.projectZ;
            }
            triPos.push(vA.x, vA.y, vA.z, vB.x, vB.y, vB.z, vC.x, vC.y, vC.z);
            triCol.push(col.r, col.g, col.b, col.r, col.g, col.b, col.r, col.g, col.b);
          }

          const eg = new THREE.EdgesGeometry(obj.geometry, 12);
          const ep = eg.getAttribute('position');
          for (let i = 0; i < ep.count; i += 2) {
            vA.fromBufferAttribute(ep, i).applyMatrix4(mat);
            vB.fromBufferAttribute(ep, i + 1).applyMatrix4(mat);
            if (spec.projectZ !== undefined) {
              vA.z = spec.projectZ + 0.002;
              vB.z = spec.projectZ + 0.002;
            }
            edgePos.push(vA.x, vA.y, vA.z, vB.x, vB.y, vB.z);
          }
          eg.dispose();
        });
      }

      const fGeo = this._regG(new THREE.BufferGeometry());
      fGeo.setAttribute('position', new THREE.Float32BufferAttribute(triPos, 3));
      fGeo.setAttribute('color', new THREE.Float32BufferAttribute(triCol, 3));
      const fMat = this._regM(new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        blending: spec.projectZ !== undefined ? THREE.NormalBlending : THREE.AdditiveBlending,
        depthTest: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
        toneMapped: false,
      }));
      const fMesh = new THREE.Mesh(fGeo, fMat);

      const eGeo = this._regG(new THREE.BufferGeometry());
      eGeo.setAttribute('position', new THREE.Float32BufferAttribute(edgePos, 3));
      const eMat = this._regM(new THREE.LineBasicMaterial({
        color: spec.color,
        transparent: true,
        opacity: 0,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
      }));
      const eLines = new THREE.LineSegments(eGeo, eMat);

      g.add(fMesh, eLines);
      this.workGroups.push({
        spec, meshCount, fMesh, fMat, eLines, eMat,
      });
    }

    // Warm lamp floor pool during Work phase
    const poolTex = this._regT(makeSoftEllipseTex(255, 212, 132, 0.95));
    const poolGeo = this._regG(new THREE.PlaneGeometry(1.42, 1.12));
    poolGeo.rotateX(-Math.PI * 0.5);
    this.lampPoolMat = this._regM(new THREE.MeshBasicMaterial({
      map: poolTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }));
    this.lampPool = new THREE.Mesh(poolGeo, this.lampPoolMat);
    this.lampPool.position.copy(LAMP_POOL_CENTER);
    g.add(this.lampPool);
  }

  _buildPresence(root) {
    const g = new THREE.Group();
    g.name = 'Presence';
    root.add(g);

    const mmNode = this.topo.metalmanNode;
    const mmBox = this.topo.metalmanBox;
    const srcMinY = mmBox.min.y;
    const srcCenterZ = (mmBox.min.z + mmBox.max.z) * 0.5;
    const scale = 1.13;
    const wallX = 0.808;
    const dstCenterZ = -2.10; // beside authentic Metalman at z=-1.20!

    const wallTriPos = [];
    const wallEdgePos = [];
    const floorTriPos = [];
    const spillTriPos = [];
    const vA = new THREE.Vector3();
    const vB = new THREE.Vector3();
    const vC = new THREE.Vector3();

    const projWall = (v, out) => {
      const y = (v.y - srcMinY) * scale;
      const z = dstCenterZ + (v.z - srcCenterZ) * scale;
      out.set(wallX, y, z);
    };
    const projFloor = (v, out) => {
      const h = (v.y - srcMinY) * scale;
      const z = dstCenterZ + (v.z - srcCenterZ) * scale;
      out.set(wallX + h * 0.92, 0.006, z);
    };
    const projSpill = (v, out) => {
      const h = (v.y - srcMinY) * scale;
      const x = wallX + 0.04 + Math.abs(v.z - srcCenterZ) * scale * 0.45;
      out.set(x, h * 0.92, -2.792);
    };

    const pA = new THREE.Vector3();
    const pB = new THREE.Vector3();
    const pC = new THREE.Vector3();

    mmNode.traverse((obj) => {
      if (!obj.isMesh || !obj.geometry) return;
      const pos = obj.geometry.getAttribute('position');
      const idx = obj.geometry.getIndex();
      const triCount = idx ? Math.floor(idx.count / 3) : Math.floor(pos.count / 3);
      for (let t = 0; t < triCount; t++) {
        const a = idx ? idx.getX(t * 3) : t * 3;
        const b = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
        const c = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
        vA.fromBufferAttribute(pos, a).applyMatrix4(obj.matrixWorld);
        vB.fromBufferAttribute(pos, b).applyMatrix4(obj.matrixWorld);
        vC.fromBufferAttribute(pos, c).applyMatrix4(obj.matrixWorld);

        projWall(vA, pA); projWall(vB, pB); projWall(vC, pC);
        wallTriPos.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z, pC.x, pC.y, pC.z);

        projFloor(vA, pA); projFloor(vB, pB); projFloor(vC, pC);
        floorTriPos.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z, pC.x, pC.y, pC.z);

        projSpill(vA, pA); projSpill(vB, pB); projSpill(vC, pC);
        spillTriPos.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z, pC.x, pC.y, pC.z);
      }

      const eg = new THREE.EdgesGeometry(obj.geometry, 18);
      const ep = eg.getAttribute('position');
      for (let i = 0; i < ep.count; i += 2) {
        vA.fromBufferAttribute(ep, i).applyMatrix4(obj.matrixWorld);
        vB.fromBufferAttribute(ep, i + 1).applyMatrix4(obj.matrixWorld);
        projWall(vA, pA); projWall(vB, pB);
        pA.x += 0.002; pB.x += 0.002;
        wallEdgePos.push(pA.x, pA.y, pA.z, pB.x, pB.y, pB.z);
      }
      eg.dispose();
    });

    const wGeo = this._regG(new THREE.BufferGeometry());
    wGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallTriPos, 3));
    this.presenceWallMat = this._regM(new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: {
        uRevealY: { value: 0 },
        uOpacity: { value: 0 },
        uColor: { value: new THREE.Color('#FFD078') },
      },
      vertexShader: /* glsl */ `
        varying float vY;
        void main() {
          vY = position.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uRevealY;
        uniform float uOpacity;
        uniform vec3 uColor;
        varying float vY;
        void main() {
          float m = 1.0 - smoothstep(uRevealY - 0.08, uRevealY + 0.04, vY);
          if (m * uOpacity <= 0.004) discard;
          gl_FragColor = vec4(uColor, m * uOpacity);
        }
      `,
    }));
    this.presenceWallMesh = new THREE.Mesh(wGeo, this.presenceWallMat);
    g.add(this.presenceWallMesh);

    const eGeo = this._regG(new THREE.BufferGeometry());
    eGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallEdgePos, 3));
    this.presenceEdgeMat = this._regM(new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uRevealY: { value: 0 },
        uOpacity: { value: 0 },
        uColor: { value: new THREE.Color('#FFE4AE') },
      },
      vertexShader: /* glsl */ `
        varying float vY;
        void main() {
          vY = position.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uRevealY;
        uniform float uOpacity;
        uniform vec3 uColor;
        varying float vY;
        void main() {
          float m = 1.0 - smoothstep(uRevealY - 0.06, uRevealY + 0.03, vY);
          if (m * uOpacity <= 0.004) discard;
          gl_FragColor = vec4(uColor, m * uOpacity);
        }
      `,
    }));
    this.presenceEdgeLines = new THREE.LineSegments(eGeo, this.presenceEdgeMat);
    g.add(this.presenceEdgeLines);

    const fGeo = this._regG(new THREE.BufferGeometry());
    fGeo.setAttribute('position', new THREE.Float32BufferAttribute(floorTriPos, 3));
    this.presenceFloorMat = this._regM(new THREE.MeshBasicMaterial({
      color: '#FFD078',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    }));
    this.presenceFloorMesh = new THREE.Mesh(fGeo, this.presenceFloorMat);
    g.add(this.presenceFloorMesh);

    const sGeo = this._regG(new THREE.BufferGeometry());
    sGeo.setAttribute('position', new THREE.Float32BufferAttribute(spillTriPos, 3));
    this.presenceSpillMat = this._regM(new THREE.MeshBasicMaterial({
      color: '#FFE4AE',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    }));
    this.presenceSpillMesh = new THREE.Mesh(sGeo, this.presenceSpillMat);
    g.add(this.presenceSpillMesh);
  }

  _buildDeparture(root) {
    const g = new THREE.Group();
    g.name = 'Departure';
    root.add(g);

    const b42 = this.topo.box42;
    const sc = this.topo.seamCenter;
    // Warm floor filament leading from Gallery wall reflection -> magenta pedestal #42 -> rising its 4 corners
    const fPts = [
      1.72, 0.008, -2.10, 4.40, 0.008, -4.10,
      // Pedestal #42 base outline
      b42.min.x - 0.006, 0.008, b42.min.z - 0.006, b42.max.x + 0.006, 0.008, b42.min.z - 0.006,
      b42.max.x + 0.006, 0.008, b42.min.z - 0.006, b42.max.x + 0.006, 0.008, b42.max.z + 0.006,
      b42.max.x + 0.006, 0.008, b42.max.z + 0.006, b42.min.x - 0.006, 0.008, b42.max.z + 0.006,
      b42.min.x - 0.006, 0.008, b42.max.z + 0.006, b42.min.x - 0.006, 0.008, b42.min.z - 0.006,
      // 4 rising corners to gap floor Y = 1.001
      b42.min.x - 0.006, 0.008, b42.min.z - 0.006, b42.min.x - 0.006, b42.max.y, b42.min.z - 0.006,
      b42.max.x + 0.006, 0.008, b42.min.z - 0.006, b42.max.x + 0.006, b42.max.y, b42.min.z - 0.006,
      b42.max.x + 0.006, 0.008, b42.max.z + 0.006, b42.max.x + 0.006, b42.max.y, b42.max.z + 0.006,
      b42.min.x - 0.006, 0.008, b42.max.z + 0.006, b42.min.x - 0.006, b42.max.y, b42.max.z + 0.006,
      // Pedestal top perimeter at gap floor
      b42.min.x - 0.006, b42.max.y + 0.002, b42.min.z - 0.006, b42.max.x + 0.006, b42.max.y + 0.002, b42.min.z - 0.006,
      b42.max.x + 0.006, b42.max.y + 0.002, b42.min.z - 0.006, b42.max.x + 0.006, b42.max.y + 0.002, b42.max.z + 0.006,
      b42.max.x + 0.006, b42.max.y + 0.002, b42.max.z + 0.006, b42.min.x - 0.006, b42.max.y + 0.002, b42.max.z + 0.006,
      b42.min.x - 0.006, b42.max.y + 0.002, b42.max.z + 0.006, b42.min.x - 0.006, b42.max.y + 0.002, b42.min.z - 0.006,
    ];
    const fGeo = this._regG(new THREE.BufferGeometry());
    fGeo.setAttribute('position', new THREE.Float32BufferAttribute(fPts, 3));
    this.filamentMat = this._regM(new THREE.LineBasicMaterial({
      color: '#FFD078', transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
    }));
    this.filamentLines = new THREE.LineSegments(fGeo, this.filamentMat);
    this.filamentVertCount = fPts.length / 3;
    g.add(this.filamentLines);

    // Exact 100 mm cyan seam revelation strictly inside Y = 1.003..1.099 (2 mm clearance!)
    const sg = new THREE.Group();
    sg.name = 'Seam100mm';
    sg.position.copy(sc);
    g.add(sg);
    this.seamGroup = sg;

    const coreGeo = this._regG(new THREE.PlaneGeometry(0.420, 0.008));
    const coreMat = this._regM(new THREE.MeshBasicMaterial({
      color: '#00EAFF',
      transparent: true,
      opacity: 0,
      blending: THREE.NormalBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    }));
    const c1 = new THREE.Mesh(coreGeo, coreMat);
    c1.rotation.y = Math.PI * 0.25;
    const c2 = new THREE.Mesh(coreGeo, coreMat);
    c2.rotation.y = -Math.PI * 0.25;
    sg.add(c1, c2);
    this.seamCoreMats = [coreMat];

    const haloTex = this._regT(makeSeamHaloTex());
    const haloGeo = this._regG(new THREE.PlaneGeometry(0.440, 0.044));
    this.seamHaloMat = this._regM(new THREE.MeshBasicMaterial({
      map: haloTex,
      color: '#00D8FF',
      transparent: true,
      opacity: 0,
      blending: THREE.NormalBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    }));
    const h1 = new THREE.Mesh(haloGeo, this.seamHaloMat);
    h1.rotation.y = Math.PI * 0.25;
    const h2 = new THREE.Mesh(haloGeo, this.seamHaloMat);
    h2.rotation.y = -Math.PI * 0.25;
    sg.add(h1, h2);

    // 96 mm vertical drafting end marks (local Y = -0.048..+0.048 -> world 1.003..1.099!)
    const endPts = [];
    for (const rotY of [Math.PI * 0.25, -Math.PI * 0.25]) {
      const dx = Math.cos(rotY) * 0.210;
      const dz = -Math.sin(rotY) * 0.210;
      endPts.push(dx, -0.048, dz, dx, 0.048, dz);
      endPts.push(-dx, -0.048, -dz, -dx, 0.048, -dz);
    }
    const endGeo = this._regG(new THREE.BufferGeometry());
    endGeo.setAttribute('position', new THREE.Float32BufferAttribute(endPts, 3));
    this.seamEndMat = this._regM(new THREE.LineBasicMaterial({
      color: '#00B8FF', transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
    }));
    this.seamEndLines = new THREE.LineSegments(endGeo, this.seamEndMat);
    sg.add(this.seamEndLines);
  }

  step(dt, eligible = true) {
    if (!eligible) {
      if (this.isActive()) this.cancel(false);
      this.syncPersistentPolish(false);
      return;
    }

    if (!this.isActive()) {
      this.syncPersistentPolish(true);
      if (this.polishGroup?.visible) {
        // Gentle 5.6 s breathing whisper on persistent cyan seam
        const tNow = (performance?.now?.() ?? 0) * 0.001;
        const breathe = 0.85 + 0.15 * Math.sin((tNow * Math.PI * 2) / 5.6);
        for (const s of this.polishSeamMats) s.mat.opacity = s.base * breathe;
      }
      return;
    }

    this.elapsed += Math.max(0, dt);
    const t = this.elapsed;
    const prevPhase = this.phase;
    if (t < 2.10) this.phase = 'threshold';
    else if (t < 5.30) this.phase = 'footsteps';
    else if (t < 7.90) this.phase = 'work';
    else if (t < 10.70) this.phase = 'presence';
    else if (t < TOTAL_DURATION) this.phase = 'departure';
    else {
      this.completedCount += 1;
      this.onShowcaseComplete?.('room');
      this.polishUnlocked = true;
      this._disposeTransient();
      this.syncPersistentPolish(true);
      this.onStateChange?.('idle');
      return;
    }
    if (this.phase !== prevPhase) this.onStateChange?.(this.phase);
    this._applyVisuals(t);
  }

  _applyVisuals(t) {
    // I. Threshold (0.00-2.10 s, settles to 12%, fades in Departure 10.70-11.35 s)
    const depRetreat = 1 - smoothstep(10.70, 11.35, t);
    const gIn = smoothstep(0.00, 0.65, t);
    const gSettle = 1 - 0.82 * smoothstep(2.10, 3.00, t);
    if (this.galleryLines && this.galleryLineMat) {
      this.galleryLines.geometry.setDrawRange(0, Math.floor(this.galleryVertCount * gIn));
      this.galleryLineMat.opacity = 0.85 * gSettle * depRetreat * (gIn > 0 ? 1 : 0);
      this.galleryLines.visible = this.galleryLineMat.opacity > 0.004;
    }
    const wIn = smoothstep(0.65, 1.45, t);
    if (this.windowLines && this.windowLineMat) {
      this.windowLines.geometry.setDrawRange(0, Math.floor(this.windowVertCount * wIn));
      this.windowLineMat.opacity = 0.88 * gSettle * depRetreat * (wIn > 0 ? 1 : 0);
      this.windowLines.visible = this.windowLineMat.opacity > 0.004;
    }
    const pIn = smoothstep(1.45, 2.10, t);
    if (this.passageLines && this.passageLineMat) {
      this.passageLines.geometry.setDrawRange(0, Math.floor(this.passageVertCount * pIn));
      this.passageLineMat.opacity = 0.85 * gSettle * depRetreat * (pIn > 0 ? 1 : 0);
      this.passageLines.visible = this.passageLineMat.opacity > 0.004;
    }

    // II. Footsteps (2.10-5.30 s, final pair lingers until 11.35 s)
    if (this.footstepMesh && this.footstepMat) {
      this.footstepMat.uniforms.uTime.value = t;
      this.footstepMesh.visible = t >= 2.10 && t <= 11.40;
    }

    // III. Work (5.30-7.90 s, softens gently into Presence 7.90-9.10 s)
    const workFadeOut = 1 - smoothstep(7.90, 9.10, t);
    for (const wg of this.workGroups) {
      const a = smoothstep(wg.spec.start, wg.spec.start + wg.spec.dur, t) * workFadeOut;
      wg.fMat.opacity = wg.spec.fillOp * a;
      wg.fMesh.visible = wg.fMat.opacity > 0.004;
      wg.eMat.opacity = 0.88 * a;
      wg.eLines.visible = wg.eMat.opacity > 0.004;
    }
    if (this.lampPool && this.lampPoolMat) {
      const lp = smoothstep(5.30, 5.95, t) * (1 - 0.80 * smoothstep(7.90, 9.10, t)) * depRetreat;
      this.lampPoolMat.opacity = 0.44 * lp;
      this.lampPool.visible = this.lampPoolMat.opacity > 0.004;
    }

    // IV. Presence (7.90-10.70 s: feet/floor -> pelvis/arms -> head hold -> downward withdraw)
    const presUp = smoothstep(7.90, 9.45, t);
    const presDown = smoothstep(10.05, 10.68, t);
    const revealY = 2.25 * presUp * (1 - presDown);
    const presAlpha = smoothstep(7.90, 8.35, t) * (1 - smoothstep(10.35, 10.72, t));
    if (this.presenceWallMesh && this.presenceWallMat) {
      this.presenceWallMat.uniforms.uRevealY.value = revealY;
      this.presenceWallMat.uniforms.uOpacity.value = 0.34 * presAlpha;
      this.presenceWallMesh.visible = presAlpha > 0.005 && revealY > 0.02;
    }
    if (this.presenceEdgeLines && this.presenceEdgeMat) {
      this.presenceEdgeMat.uniforms.uRevealY.value = revealY;
      this.presenceEdgeMat.uniforms.uOpacity.value = 0.86 * presAlpha;
      this.presenceEdgeLines.visible = presAlpha > 0.005 && revealY > 0.02;
    }
    if (this.presenceFloorMesh && this.presenceFloorMat) {
      this.presenceFloorMat.opacity = 0.22 * presAlpha;
      this.presenceFloorMesh.visible = presAlpha > 0.005;
    }
    if (this.presenceSpillMesh && this.presenceSpillMat) {
      this.presenceSpillMat.opacity = 0.09 * presAlpha;
      this.presenceSpillMesh.visible = presAlpha > 0.005;
    }

    // V. Departure (10.70-13.20 s)
    const filIn = smoothstep(11.15, 11.85, t);
    const filOut = 1 - smoothstep(12.00, 12.60, t);
    if (this.filamentLines && this.filamentMat) {
      this.filamentLines.geometry.setDrawRange(0, Math.floor(this.filamentVertCount * filIn));
      this.filamentMat.opacity = 0.88 * filOut * (filIn > 0 ? 1 : 0);
      this.filamentLines.visible = this.filamentMat.opacity > 0.004;
    }

    const seamIn = smoothstep(11.85, 12.18, t);
    const seamSettle = 1 - 0.84 * smoothstep(12.85, TOTAL_DURATION, t);
    const seamAlpha = seamIn * seamSettle;
    if (this.seamGroup) {
      this.seamGroup.visible = seamAlpha > 0.005;
      const sx = THREE.MathUtils.lerp(1.42, 1.0, seamIn);
      this.seamGroup.scale.set(sx, 1, sx);
      for (const m of this.seamCoreMats) m.opacity = 0.98 * seamAlpha;
      if (this.seamHaloMat) this.seamHaloMat.opacity = 0.72 * seamAlpha;
      if (this.seamEndMat) this.seamEndMat.opacity = 0.92 * seamAlpha;
    }

    this._setGapBtnPulse(t >= 12.15 && t <= 12.85);
  }

  cancel(allowPolish = false) {
    if (!this.isActive() && !this.root) return false;
    this._disposeTransient();
    this.syncPersistentPolish(allowPolish);
    this.onStateChange?.('idle');
    return true;
  }

  _disposeTransient() {
    this._setGapBtnPulse(false);
    if (this.root) {
      this.root.parent?.remove(this.root);
      this.root = null;
    }
    for (const inst of this.ownedInstances) this._disposeOnce(inst);
    for (const g of this.ownedGeos) this._disposeOnce(g);
    for (const m of this.ownedMats) this._disposeOnce(m);
    for (const t of this.ownedTexs) this._disposeOnce(t);
    this.ownedInstances.clear();
    this.ownedGeos.clear();
    this.ownedMats.clear();
    this.ownedTexs.clear();

    this.galleryLines = null;
    this.galleryLineMat = null;
    this.windowLines = null;
    this.windowLineMat = null;
    this.passageLines = null;
    this.passageLineMat = null;
    this.footstepMesh = null;
    this.footstepMat = null;
    this.workGroups = [];
    this.lampPool = null;
    this.lampPoolMat = null;
    this.presenceWallMesh = null;
    this.presenceWallMat = null;
    this.presenceEdgeLines = null;
    this.presenceEdgeMat = null;
    this.presenceFloorMesh = null;
    this.presenceFloorMat = null;
    this.presenceSpillMesh = null;
    this.presenceSpillMat = null;
    this.filamentLines = null;
    this.filamentMat = null;
    this.seamGroup = null;
    this.seamCoreMats = [];
    this.seamHaloMat = null;
    this.seamEndMat = null;
    this.seamEndLines = null;
    this.phase = 'idle';
    this.elapsed = 0;

    const btn = document.getElementById('btn-room-visit');
    if (btn) btn.classList.remove('active');
  }

  dispose() {
    this._disposeTransient();
    this._disposePersistentPolish();
    this.footstepSamples = [];
    this.polishUnlocked = false;
    this.bound = null;
    this.topo = null;
  }

  getDebugState() {
    const activeFootsteps = this.footstepMesh?.visible
      ? this.footstepSamples.filter((s) => {
          const age = this.elapsed - (2.10 + s.idx * 0.20);
          const life = s.idx >= 14 ? 5.95 : 0.85;
          return age >= 0 && age <= life && this.elapsed < 11.35;
        }).length
      : 0;
    let footstepTotalTris = 0;
    let footstepUpwardTris = 0;
    const fPos = this.footstepMesh?.geometry?.getAttribute('position');
    if (fPos) {
      footstepTotalTris = Math.floor(fPos.count / 3);
      const a = new THREE.Vector3();
      const b = new THREE.Vector3();
      const c = new THREE.Vector3();
      const ab = new THREE.Vector3();
      const ac = new THREE.Vector3();
      const nrm = new THREE.Vector3();
      for (let i = 0; i < footstepTotalTris; i++) {
        a.fromBufferAttribute(fPos, i * 3);
        b.fromBufferAttribute(fPos, i * 3 + 1);
        c.fromBufferAttribute(fPos, i * 3 + 2);
        ab.subVectors(b, a);
        ac.subVectors(c, a);
        nrm.crossVectors(ab, ac);
        if (nrm.y > 0) footstepUpwardTris += 1;
      }
    }
    const workVisibleMeshes = this.workGroups.reduce(
      (sum, wg) => sum + ((wg.fMesh.visible || wg.eLines.visible) ? wg.meshCount : 0),
      0
    );
    return {
      phase: this.phase,
      elapsed: Number(this.elapsed.toFixed(3)),
      completedCount: this.completedCount,
      polishUnlocked: this.polishUnlocked,
      polishVisible: Boolean(this.polishGroup?.visible),
      rootPresent: Boolean(this.root && this.root.parent),
      meshCount: this.topo?.meshCount ?? 0,
      totalVerts: this.topo?.totalVerts ?? 0,
      totalTris: this.topo?.totalTris ?? 0,
      apertureCount: this.topo?.apertures?.length ?? 0,
      own42Count: this.topo?.own42Count ?? 0,
      own43Count: this.topo?.own43Count ?? 0,
      workMeshCount: this.topo?.workMeshCount ?? 0,
      metalmanMeshCount: this.topo?.metalmanMeshCount ?? 0,
      footstepCount: this.footstepSamples.length,
      footstepTotalTris,
      footstepUpwardTris,
      activeFootsteps,
      workVisibleMeshes,
      presenceVisible: Boolean(this.presenceWallMesh?.visible),
      seamVisible: Boolean(this.seamGroup?.visible),
      seamBracketSegs: this.seamEndLines
        ? Math.floor((this.seamEndLines.geometry?.getAttribute('position')?.count ?? 0) / 2)
        : 0,
      seamBracketVisible: Boolean(
        this.seamGroup?.visible && this.seamEndLines?.visible && (this.seamEndMat?.opacity ?? 0) > 0.05
      ),
      seamBracketOpacity: Number((this.seamEndMat?.opacity ?? 0).toFixed(4)),
      gapHeight: Number((this.topo?.gapHeight ?? 0).toFixed(5)),
      seamCenter: this.topo?.seamCenter
        ? [
            Number(this.topo.seamCenter.x.toFixed(4)),
            Number(this.topo.seamCenter.y.toFixed(4)),
            Number(this.topo.seamCenter.z.toFixed(4)),
          ]
        : null,
      seamCenterErr: Number((this.topo?.seamCenterErr ?? 99).toFixed(6)),
      gapBtnPulsing: this.gapBtnPulsing,
      ownedGeos: this.ownedGeos.size,
      ownedMats: this.ownedMats.size,
      ownedTexs: this.ownedTexs.size,
      ownedInstances: this.ownedInstances.size,
      polishResourceCount: this.polishGeos.size + this.polishMats.size + this.polishTexs.size,
      disposals: this.disposals,
      duplicateDisposals: this.duplicateDisposals,
      sculptureQuats: {
        c6: this.topo?.node40 ? this.topo.node40.quaternion.toArray() : null,
        mh: this.topo?.node43 ? this.topo.node43.quaternion.toArray() : null,
      },
      metalmanMatrix: this.topo?.metalmanNode ? this.topo.metalmanNode.matrix.toArray() : null,
    };
  }
}
