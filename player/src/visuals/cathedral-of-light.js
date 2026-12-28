/**
 * Sprint 42: 1997 Temple of the Orb — "The Cathedral of Light"
 * (0 Meshy credits, zero AI meshes, Enhanced-only procedural layer inside enhancedExtrasGroup).
 * Preserves source GLB geometry, materials, Orb Keeper ritual, willow1.wav, templeWelcome, and camera untouched.
 */

import * as THREE from 'three';

const TOTAL_DURATION = 12.00;
const ORB_CENTER = new THREE.Vector3(0, 1.625, 0);
const PEDESTAL_TIP = new THREE.Vector3(0, 0.990, 0);
const RING_FULL_SCALE = 3.25;
const MOTES_COUNT = 192;

// Recovered vault.wrl profiles (local Z, height above Y = 3.64)
const INNER_RIB = [
  [-0.90, 0.00], [-0.81, 0.39], [-0.56, 0.70], [-0.20, 0.88],
  [ 0.20, 0.88], [ 0.56, 0.70], [ 0.81, 0.39], [ 0.90, 0.00],
];
const DIAG_PROFILE = [
  [1.00, 0.00], [0.97, 0.26], [0.87, 0.50], [0.71, 0.71],
  [0.50, 0.87], [0.26, 0.96], [0.00, 1.00],
];
const VAULT_BAYS = [
  { x: 0, z: 0, startT: 7.25 },
  { x: -2, z: 0, startT: 7.50 },
  { x: 2, z: 0, startT: 7.50 },
  { x: 0, z: -2, startT: 7.75 },
  { x: 0, z: 2, startT: 7.00 },
];
const ROW_START_BY_Z = new Map([[3, 4.00], [1, 4.45], [-1, 4.90], [-3, 5.35]]);
const WAVE_SPECS = [
  { launch: 1.20, arrive: 1.80, setIdx: 0, color: '#60EEFF' },
  { launch: 1.60, arrive: 2.20, setIdx: 1, color: '#FFE4AE' },
  { launch: 2.00, arrive: 2.60, setIdx: 0, color: '#60EEFF' },
  { launch: 2.40, arrive: 3.00, setIdx: 1, color: '#FFE4AE' },
];

function smoothstep(e0, e1, x) {
  const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function seededRand(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeGlowTex(hexCore = '#ffffff', hexMid = '#60EEFF') {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 31);
  g.addColorStop(0.0, hexCore);
  g.addColorStop(0.35, hexMid);
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFloorWaveGeo(innerR, outerR, segs = 72) {
  const geo = new THREE.RingGeometry(innerR, outerR, segs);
  geo.rotateX(-Math.PI * 0.5);
  return geo;
}

function buildArchHalfPts(bayX, bayZ, rotY, sideSign) {
  // sideSign = -1 (first half to apex) or +1 (second half to apex)
  const pts = [];
  const half = sideSign < 0
    ? INNER_RIB.slice(0, 4).concat([[0, 0.88]])
    : INNER_RIB.slice(4).reverse().concat([[0, 0.88]]);
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  for (const [lz, ly] of half) {
    const lx = -1.03; // pulled slightly inward toward interior to prevent z-fighting
    const wx = bayX + lx * c + lz * s;
    const wz = bayZ - lx * s + lz * c;
    pts.push(new THREE.Vector3(wx, 3.64 + ly - 0.015, wz));
  }
  return pts;
}

function buildDiagSeamPts(bayX, bayZ, rotY) {
  const pts = [];
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  for (const [d, h] of DIAG_PROFILE) {
    const lx = -d;
    const lz = -d;
    const wx = bayX + lx * c + lz * s;
    const wz = bayZ - lx * s + lz * c;
    pts.push(new THREE.Vector3(wx, 3.64 + h - 0.018, wz));
  }
  return pts;
}

export class CathedralOfLightController {
  constructor({ hud, onStateChange, onShowcaseComplete }) {
    this.hud = hud;
    this.onStateChange = onStateChange;
    this.onShowcaseComplete = onShowcaseComplete;

    this.bound = null;
    this.topo = null;
    this.root = null;
    this.phase = 'idle'; // idle | invocation | resonance | procession | vault | benediction
    this.elapsed = 0;
    this.completedCount = 0;
    this.disposals = 0;
    this.duplicateDisposals = 0;
    this.disposedResources = new WeakSet();
    this.toastHidden = false;

    // Deduplicated transient GPU ownership
    this.ownedGeos = new Set();
    this.ownedMats = new Set();
    this.ownedTexs = new Set();
    this.ownedInstances = new Set();

    // Persistent Enhanced-only ring reinforcement (TempleRingRims)
    this.rimGroup = null;
    this.rimMeshes = [];
    this.rimGeo = null;
    this.rimMat = null;
    this.ringSources = []; // 4 source ring Mesh/Object3D references

    // Animated transient refs
    this.spark = null;
    this.sparkMat = null;
    this.filamentMat = null;
    this.floorHaloMat = null;
    this.floorHalo = null;
    this.echoRings = [];
    this.waves = [];
    this.colEffects = [];
    this.archLines = [];
    this.diagLines = [];
    this.apexJewels = [];
    this.motes = null;
    this.moteMat = null;
    this.moteBase = null;
    this.moteVel = null;

    this._m0 = new THREE.Matrix4();
    this._m1 = new THREE.Matrix4();
    this._p0 = new THREE.Vector3();
    this._q0 = new THREE.Quaternion();
    this._s0 = new THREE.Vector3();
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

  bind(bound) {
    this.dispose();
    this.bound = bound;
    if (!bound?.enhancedRoot) return;
    bound.enhancedRoot.updateMatrixWorld(true);

    let meshCount = 0;
    const colCentersMap = new Map();
    const vaultRots = [];
    let vaultBayCount = 0;
    const ringMeshes = [];
    let orbWorldPos = new THREE.Vector3();
    let pedestalTip = new THREE.Vector3();
    let maxAnchorErr = 0;

    const box = new THREE.Box3();
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();

    bound.enhancedRoot.traverse((obj) => {
      if (obj.isMesh && obj.geometry) {
        meshCount += 1;
        box.setFromObject(obj);
        box.getCenter(center);
        box.getSize(size);

        // Identify cylindrical column shafts (height ~2.94m, radius ~0.20m)
        if (Math.abs(size.y - 2.94) < 0.25 && size.x < 0.7 && size.z < 0.7) {
          const kx = Math.round(center.x);
          const kz = Math.round(center.z);
          const key = `${kx},${kz}`;
          if (!colCentersMap.has(key)) {
            colCentersMap.set(key, {
              x: center.x,
              z: center.z,
              rowZ: kz,
              shaftMinY: box.min.y,
              shaftMaxY: box.max.y,
              topY: 3.64,
              radius: Math.max(size.x, size.z) * 0.5,
              startT: ROW_START_BY_Z.get(kz) ?? 4.90,
            });
          }
        }
        // Identify granite pyramid pedestal tip
        if (Math.abs(box.max.y - 0.99) < 0.12 && Math.abs(center.x) < 0.15 && Math.abs(center.z) < 0.15) {
          pedestalTip.set(center.x, box.max.y, center.z);
        }
        // Identify Orb sphere center
        if (Math.abs(center.y - 1.625) < 0.08 && Math.abs(center.x) < 0.08 && Math.abs(center.z) < 0.08 && size.y < 0.8) {
          orbWorldPos.copy(center);
        }
        // Identify astrolabe ring band meshes (4 children inside RingSet1 & RingSet2)
        if (obj.userData?.vrmlDef?.startsWith?.('Ring') || (
          obj.parent?.userData?.vrmlDef?.startsWith?.('RingSet')
          || obj.parent?.parent?.userData?.vrmlDef?.startsWith?.('RingSet')
        )) {
          // handled cleanly via enhDefs below
        }
      }
      if (obj.userData?.vrmlDef === 'Vault') {
        vaultRots.push(obj.rotation.y);
      }
      if (obj.userData?.vrmlDef === 'VaultedCeiling') {
        vaultBayCount += 1;
      }
    });

    // Collect the exact 4 ring band meshes from enhDefs RingSet1 / RingSet2
    const rs1 = bound.enhDefs?.get('RingSet1');
    const rs2 = bound.enhDefs?.get('RingSet2');
    const addRings = (grp, setIdx) => {
      if (!grp) return;
      grp.traverse((o) => {
        if (o.isMesh) ringMeshes.push({ mesh: o, setIdx });
      });
    };
    addRings(rs1, 0);
    addRings(rs2, 1);
    this.ringSources = ringMeshes;

    const columns = [...colCentersMap.values()].sort((a, b) => b.rowZ - a.rowZ || a.x - b.x);
    const rowCounts = [3, 1, -1, -3].map((rz) => columns.filter((c) => c.rowZ === rz).length);
    // Compute anchor errors against canonical spec coordinates
    const tipErr = pedestalTip.distanceTo(PEDESTAL_TIP);
    const orbErr = orbWorldPos.distanceTo(ORB_CENTER);
    let colAnchorErr = 0;
    const canonicalColKeys = new Set([
      '-1,3', '1,3',
      '-3,1', '-1,1', '1,1', '3,1',
      '-3,-1', '-1,-1', '1,-1', '3,-1',
      '-1,-3', '1,-3',
    ]);
    let canonicalColsMatch = columns.length === canonicalColKeys.size;
    for (const col of columns) {
      const rx = Math.round(col.x);
      const rz = Math.round(col.z);
      if (!canonicalColKeys.has(`${rx},${rz}`)) canonicalColsMatch = false;
      colAnchorErr = Math.max(colAnchorErr, Math.hypot(col.x - rx, col.z - rz));
    }
    maxAnchorErr = Math.max(tipErr, orbErr, colAnchorErr);

    // Build 20 rib specs & 20 diagonal seam specs directly from the 5 verified bay centers & quarter-turns
    const ribs = [];
    const diags = [];
    const quarterRots = [0, Math.PI * 0.5, Math.PI, -Math.PI * 0.5];
    for (const bay of VAULT_BAYS) {
      for (const rY of quarterRots) {
        ribs.push({ bayX: bay.x, bayZ: bay.z, rotY: rY, startT: bay.startT });
        diags.push({ bayX: bay.x, bayZ: bay.z, rotY: rY, startT: 8.65 });
      }
    }

    const rowsOk = rowCounts.length === 4
      && rowCounts[0] === 2
      && rowCounts[1] === 4
      && rowCounts[2] === 4
      && rowCounts[3] === 2;
    const valid = meshCount === 108
      && columns.length === 12
      && rowsOk
      && canonicalColsMatch
      && vaultRots.length === 20
      && vaultBayCount === 5
      && ringMeshes.length === 4
      && maxAnchorErr <= 0.001;
    this.topo = {
      valid,
      meshCount,
      columns,
      rowCounts,
      vaultNodes: vaultRots.length,
      vaultBays: vaultBayCount,
      ribs,
      diags,
      bays: VAULT_BAYS,
      ringCount: ringMeshes.length,
      orbCenter: orbWorldPos.clone(),
      pedestalTip: pedestalTip.clone(),
      maxAnchorErr,
    };

    if (valid) this._buildRingRims(bound);
  }

  /** Persistent Enhanced-only ring reinforcement following exact RingSet1/RingSet2 world transforms. */
  _buildRingRims(bound) {
    this._disposeRingRims();
    const grp = new THREE.Group();
    grp.name = 'TempleRingRims';
    grp.visible = false;
    bound.enhancedExtrasGroup.add(grp);
    this.rimGroup = grp;

    const geo = new THREE.TorusGeometry(0.15, 0.0052, 6, 64);
    geo.rotateX(Math.PI * 0.5);
    const mat = new THREE.MeshBasicMaterial({
      color: '#92FAFF',
      transparent: true,
      opacity: 0.82,
      depthTest: true,
      depthWrite: false,
      toneMapped: false,
    });
    this.rimGeo = geo;
    this.rimMat = mat;
    this.rimMeshes = this.ringSources.map(() => {
      const m = new THREE.Mesh(geo, mat);
      grp.add(m);
      return m;
    });
  }

  _disposeRingRims() {
    if (this.rimGroup) {
      this.rimGroup.parent?.remove(this.rimGroup);
      this.rimGroup = null;
    }
    this._disposeOnce(this.rimGeo);
    this._disposeOnce(this.rimMat);
    this.rimGeo = null;
    this.rimMat = null;
    this.rimMeshes = [];
  }

  /** Sync ring rims strictly during ordinary Enhanced Orb activation (suppressed in Cathedral/Welcome/Split/Orig/TL/XRay). */
  syncRingRims(activeAllowed) {
    if (!this.rimGroup || !this.bound) return;
    if (!activeAllowed || this.isActive()) {
      this.rimGroup.visible = false;
      return;
    }
    this.rimGroup.visible = true;
    this.bound.enhancedExtrasGroup.updateWorldMatrix(true, false);
    const invParent = this._m0.copy(this.bound.enhancedExtrasGroup.matrixWorld).invert();
    for (let i = 0; i < this.rimMeshes.length; i++) {
      const src = this.ringSources[i]?.mesh;
      const dst = this.rimMeshes[i];
      if (!src || !dst) continue;
      src.updateWorldMatrix(true, false);
      this._m1.multiplyMatrices(invParent, src.matrixWorld);
      this._m1.decompose(this._p0, this._q0, this._s0);
      dst.position.copy(this._p0);
      dst.quaternion.copy(this._q0);
      dst.scale.copy(this._s0);
    }
  }

  trigger() {
    if (!this.bound || !this.topo?.valid) return false;
    if (this.isActive()) {
      this.cancel();
      return true;
    }

    this._disposeTransient();
    const root = new THREE.Group();
    root.name = 'CathedralOfLightRoot';
    this.bound.enhancedExtrasGroup.add(root);
    this.root = root;

    const glowTex = this._regT(makeGlowTex('#ffffff', '#60EEFF'));
    const goldTex = this._regT(makeGlowTex('#FFF5D9', '#FFD88A'));

    this._buildInvocation(root, goldTex);
    this._buildResonance(root);
    this._buildProcession(root);
    this._buildVaultTracery(root, goldTex);
    this._buildBenediction(root, glowTex);

    this.phase = 'invocation';
    this.elapsed = 0;
    this.toastHidden = false;
    if (this.rimGroup) this.rimGroup.visible = false;

    const btn = document.getElementById('btn-temple-light');
    if (btn) btn.classList.add('active');
    this.hud?.showToast('The Cathedral of Light — 1997 awakens in silence. (G to cancel)', 1500);
    this.onStateChange?.('invocation');
    return true;
  }

  _buildInvocation(root, goldTex) {
    const g = new THREE.Group();
    g.name = 'Invocation';
    root.add(g);

    const sparkGeo = this._regG(new THREE.OctahedronGeometry(0.016, 1));
    this.sparkMat = this._regM(new THREE.MeshBasicMaterial({
      color: '#FFD88A',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    }));
    this.spark = new THREE.Mesh(sparkGeo, this.sparkMat);
    this.spark.position.copy(ORB_CENTER);
    g.add(this.spark);

    // Hairline filament rising from pedestal tip (0,0.990,0) -> orb center (0,1.625,0)
    const fGeo = this._regG(new THREE.BufferGeometry());
    fGeo.setAttribute('position', new THREE.Float32BufferAttribute([
      PEDESTAL_TIP.x, PEDESTAL_TIP.y, PEDESTAL_TIP.z,
      ORB_CENTER.x, ORB_CENTER.y, ORB_CENTER.z,
    ], 3));
    this.filamentMat = this._regM(new THREE.LineBasicMaterial({
      color: '#FFE4AE',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }));
    g.add(new THREE.Line(fGeo, this.filamentMat));

    // Gentle champagne floor halo at Y = 0.012
    const hGeo = this._regG(new THREE.PlaneGeometry(1.36, 1.36));
    hGeo.rotateX(-Math.PI * 0.5);
    this.floorHaloMat = this._regM(new THREE.MeshBasicMaterial({
      map: goldTex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }));
    this.floorHalo = new THREE.Mesh(hGeo, this.floorHaloMat);
    this.floorHalo.position.set(0, 0.012, 0);
    g.add(this.floorHalo);

    // 4 slender astrolabe echoes unfolding to authentic RingSet1/RingSet2 full scale (3.25)
    const eGeo = this._regG(new THREE.TorusGeometry(0.15 * RING_FULL_SCALE, 0.009, 6, 64));
    eGeo.rotateX(Math.PI * 0.5);
    this.echoRings = [];
    const tilts = [
      { rz: 0.785 + 0.35, dy: 0.0525 * RING_FULL_SCALE, color: '#60EEFF', speed: 0.85 },
      { rz: 0.785 - 0.35, dy: -0.0525 * RING_FULL_SCALE, color: '#60EEFF', speed: 0.85 },
      { rz: -0.785 + 0.35, dy: 0.0525 * RING_FULL_SCALE * 0.9, color: '#FFE4AE', speed: -0.75, scale: 0.9 },
      { rz: -0.785 - 0.35, dy: -0.0525 * RING_FULL_SCALE * 0.9, color: '#FFE4AE', speed: -0.75, scale: 0.9 },
    ];
    for (const tc of tilts) {
      const m = this._regM(new THREE.MeshBasicMaterial({
        color: tc.color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }));
      const mesh = new THREE.Mesh(eGeo, m);
      mesh.position.set(0, ORB_CENTER.y, 0);
      mesh.rotation.z = tc.rz;
      g.add(mesh);
      this.echoRings.push({ mesh, mat: m, ...tc });
    }
  }

  _buildResonance(root) {
    const g = new THREE.Group();
    g.name = 'Resonance';
    root.add(g);
    this.waves = [];

    const leadGeo = this._regG(makeFloorWaveGeo(0.975, 1.000, 72));
    const glowGeo = this._regG(makeFloorWaveGeo(0.895, 1.000, 72));
    for (const ws of WAVE_SPECS) {
      const leadMat = this._regM(new THREE.MeshBasicMaterial({
        color: ws.color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }));
      const glowMat = this._regM(new THREE.MeshBasicMaterial({
        color: ws.color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }));
      const grp = new THREE.Group();
      grp.add(new THREE.Mesh(glowGeo, glowMat), new THREE.Mesh(leadGeo, leadMat));
      grp.position.copy(ORB_CENTER);
      g.add(grp);
      this.waves.push({ grp, leadMat, glowMat, ...ws, curRadius: 0 });
    }
  }

  _buildProcession(root) {
    const g = new THREE.Group();
    g.name = 'Procession';
    root.add(g);
    this.colEffects = [];

    // Shared capital outline geometry (3 stepped squares up to Y = 3.64)
    const capPts = [];
    for (const [y, hs] of [[3.29, 0.21], [3.395, 0.265], [3.635, 0.29]]) {
      capPts.push(
        -hs, y, -hs, hs, y, -hs,
         hs, y, -hs, hs, y,  hs,
         hs, y,  hs, -hs, y,  hs,
        -hs, y,  hs, -hs, y, -hs
      );
    }
    const capGeo = this._regG(new THREE.BufferGeometry());
    capGeo.setAttribute('position', new THREE.Float32BufferAttribute(capPts, 3));

    const collarGeo = this._regG(new THREE.TorusGeometry(0.218, 0.012, 6, 28));
    collarGeo.rotateX(Math.PI * 0.5);

    const shaftGeo = this._regG(new THREE.CylinderGeometry(0.214, 0.214, 2.94, 20, 1, true));

    for (const col of this.topo.columns) {
      // Spiral winding 1.5 revs mirrored across nave X=0 centerline
      const dir = col.x >= 0 ? 1 : -1;
      const pts = [];
      for (let i = 0; i <= 36; i++) {
        const u = i / 36;
        const a = dir * u * Math.PI * 3.0;
        pts.push(new THREE.Vector3(
          col.x + Math.cos(a) * 0.215,
          0.28 + u * 2.94,
          col.z + Math.sin(a) * 0.215
        ));
      }
      const spCurve = new THREE.CatmullRomCurve3(pts);
      const spGeo = this._regG(new THREE.TubeGeometry(spCurve, 40, 0.0085, 5, false));
      const spMat = this._regM(new THREE.MeshBasicMaterial({
        color: '#60EEFF',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }));
      const spMesh = new THREE.Mesh(spGeo, spMat);
      spGeo.setDrawRange(0, 0);
      g.add(spMesh);

      const collarMat = this._regM(new THREE.MeshBasicMaterial({
        color: '#FFE4AE',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }));
      const collar = new THREE.Mesh(collarGeo, collarMat);
      collar.position.set(col.x, 0.28, col.z);
      g.add(collar);

      const capMat = this._regM(new THREE.LineBasicMaterial({
        color: '#FFD88A',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }));
      const cap = new THREE.LineSegments(capGeo, capMat);
      cap.position.set(col.x, 0, col.z);
      g.add(cap);

      const glowMat = this._regM(new THREE.MeshBasicMaterial({
        color: '#60EEFF',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.FrontSide,
        toneMapped: false,
      }));
      const glow = new THREE.Mesh(shaftGeo, glowMat);
      glow.position.set(col.x, 1.75, col.z);
      g.add(glow);

      this.colEffects.push({
        col, spGeo, spMat, totalIdx: spGeo.index.count,
        collar, collarMat, capMat, glowMat, completed: false,
      });
    }
  }

  _buildVaultTracery(root, goldTex) {
    const g = new THREE.Group();
    g.name = 'VaultTracery';
    root.add(g);
    this.archLines = [];
    this.diagLines = [];
    this.apexJewels = [];

    for (const rib of this.topo.ribs) {
      // Two opposing halves drawing upward from both springing ends!
      const halves = [];
      for (const sgn of [-1, 1]) {
        const pts = buildArchHalfPts(rib.bayX, rib.bayZ, rib.rotY, sgn);
        const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.05);
        const tGeo = this._regG(new THREE.TubeGeometry(curve, 16, 0.013, 5, false));
        const mat = this._regM(new THREE.MeshBasicMaterial({
          color: '#FFD88A',
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          toneMapped: false,
        }));
        const m = new THREE.Mesh(tGeo, mat);
        tGeo.setDrawRange(0, 0);
        g.add(m);
        halves.push({ geo: tGeo, mat, totalIdx: tGeo.index.count });
      }
      this.archLines.push({ rib, halves, complete: false });
    }

    for (const dg of this.topo.diags) {
      const pts = buildDiagSeamPts(dg.bayX, dg.bayZ, dg.rotY);
      const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.05);
      const dGeo = this._regG(new THREE.TubeGeometry(curve, 12, 0.0085, 5, false));
      const mat = this._regM(new THREE.MeshBasicMaterial({
        color: '#60EEFF',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }));
      const m = new THREE.Mesh(dGeo, mat);
      dGeo.setDrawRange(0, 0);
      g.add(m);
      this.diagLines.push({ dg, geo: dGeo, mat, totalIdx: dGeo.index.count, complete: false });
    }

    // 5 ivory keystone apex jewels beneath Y = 4.64
    const jGeo = this._regG(new THREE.OctahedronGeometry(0.065, 0));
    for (const bay of VAULT_BAYS) {
      const jm = this._regM(new THREE.MeshBasicMaterial({
        color: '#FFF5D9',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }));
      const jewel = new THREE.Mesh(jGeo, jm);
      jewel.position.set(bay.x, 4.56, bay.z);
      g.add(jewel);
      const spMat = this._regM(new THREE.SpriteMaterial({
        map: goldTex,
        color: '#FFF5D9',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }));
      const halo = new THREE.Sprite(spMat);
      halo.position.set(bay.x, 4.56, bay.z);
      halo.scale.setScalar(0.55);
      g.add(halo);
      this.apexJewels.push({ jewel, jm, spMat, lit: false });
    }
  }

  _buildBenediction(root, glowTex) {
    const g = new THREE.Group();
    g.name = 'Benediction';
    root.add(g);

    const rand = seededRand(1997042);
    const pos = new Float32Array(MOTES_COUNT * 3);
    const col = new Float32Array(MOTES_COUNT * 3);
    this.moteBase = new Float32Array(MOTES_COUNT * 3);
    this.moteVel = new Float32Array(MOTES_COUNT * 3);
    const cCyan = new THREE.Color('#B7DEFF');
    const cChamp = new THREE.Color('#FFE4AE');
    const cIvory = new THREE.Color('#FFF5D9');

    let placed = 0;
    while (placed < MOTES_COUNT) {
      const x = (rand() - 0.5) * 6.4;
      const z = (rand() - 0.5) * 6.4;
      // Keep inside cruciform nave footprint & outside immediate Orb/columns
      const inCross = Math.abs(x) < 1.35 || Math.abs(z) < 1.35 || (Math.abs(x) < 2.8 && Math.abs(z) < 2.8);
      if (!inCross) continue;
      if (Math.hypot(x, z) < 0.72) continue;
      const y = 0.45 + rand() * 3.90;
      const i3 = placed * 3;
      this.moteBase[i3] = pos[i3] = x;
      this.moteBase[i3 + 1] = pos[i3 + 1] = y;
      this.moteBase[i3 + 2] = pos[i3 + 2] = z;
      this.moteVel[i3] = (rand() - 0.5) * 0.04;
      this.moteVel[i3 + 1] = 0.025 + rand() * 0.04;
      this.moteVel[i3 + 2] = (rand() - 0.5) * 0.04;

      const r = rand();
      const chosen = r < 0.70 ? cCyan : (r < 0.95 ? cChamp : cIvory);
      col[i3] = chosen.r; col[i3 + 1] = chosen.g; col[i3 + 2] = chosen.b;
      placed++;
    }

    const pGeo = this._regG(new THREE.BufferGeometry());
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
    pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.moteMat = this._regM(new THREE.PointsMaterial({
      map: glowTex,
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }));
    this.motes = new THREE.Points(pGeo, this.moteMat);
    g.add(this.motes);
  }

  step(dt, eligible = true) {
    if (!eligible && this.isActive()) {
      this.cancel();
      return;
    }
    if (!this.isActive() || !this.root) return;

    this.elapsed += dt;
    const t = this.elapsed;

    if (!this.toastHidden && t >= 1.5) {
      this.toastHidden = true;
      this.hud?.hideToast?.();
    }

    if (t >= TOTAL_DURATION) {
      this.completedCount += 1;
      this.onShowcaseComplete?.('temple');
      this._disposeTransient();
      this.onStateChange?.('idle');
      return;
    }

    if (t >= 9.60) this.phase = 'benediction';
    else if (t >= 7.00) this.phase = 'vault';
    else if (t >= 4.00) this.phase = 'procession';
    else if (t >= 1.20) this.phase = 'resonance';
    else this.phase = 'invocation';

    const endFade = 1.0 - smoothstep(10.80, 11.95, t);
    const sparkEndFade = 1.0 - smoothstep(11.30, 11.98, t);

    // 1. Invocation (0.00–1.20s)
    const inv = smoothstep(0.0, 0.90, t);
    if (this.sparkMat && this.spark) {
      this.spark.scale.setScalar(0.6 + inv * 1.4 + Math.sin(t * 6.0) * 0.12);
      this.spark.rotation.y = t * 1.4;
      this.sparkMat.opacity = inv * sparkEndFade * 0.98;
    }
    if (this.filamentMat) this.filamentMat.opacity = smoothstep(0.15, 0.85, t) * (1.0 - smoothstep(9.6, 11.2, t)) * 0.82;
    if (this.floorHaloMat && this.floorHalo) {
      const hs = 0.69 + smoothstep(0.0, 1.2, t) * 0.31;
      this.floorHalo.scale.setScalar(hs);
      this.floorHaloMat.opacity = smoothstep(0.1, 0.9, t) * (1.0 - smoothstep(4.0, 5.2, t)) * 0.55;
    }
    for (const er of this.echoRings) {
      const s = (er.scale || 1.0) * smoothstep(0.25, 1.18, t);
      er.mesh.scale.setScalar(Math.max(0.01, s));
      er.mesh.position.y = ORB_CENTER.y + er.dy * smoothstep(0.25, 1.18, t);
      er.mesh.rotation.y = t * er.speed;
      er.mat.opacity = smoothstep(0.25, 0.95, t) * (1.0 - smoothstep(10.2, 11.6, t)) * 0.72;
    }

    // 2. Resonance (1.20–4.40s)
    for (const w of this.waves) {
      if (t < w.launch || t > 4.40) {
        w.leadMat.opacity = 0;
        w.glowMat.opacity = 0;
        w.curRadius = 0;
        continue;
      }
      if (t < w.arrive) {
        const u = (t - w.launch) / (w.arrive - w.launch);
        w.curRadius = THREE.MathUtils.lerp(0.46, 0.50, u);
        w.grp.position.set(0, THREE.MathUtils.lerp(ORB_CENTER.y, 0.014, u), 0);
        w.grp.rotation.z = (w.setIdx === 0 ? 0.785 : -0.785) * (1 - u);
        w.grp.scale.setScalar(w.curRadius);
        w.leadMat.opacity = 0.85 * u;
        w.glowMat.opacity = 0.35 * u;
      } else {
        w.curRadius = 0.50 + 1.80 * (t - w.arrive);
        w.grp.position.set(0, 0.014, 0);
        w.grp.rotation.z = 0;
        w.grp.scale.setScalar(w.curRadius);
        const f = 1.0 - smoothstep(3.45, 4.40, t);
        w.leadMat.opacity = 0.92 * f;
        w.glowMat.opacity = 0.42 * f;
      }
    }

    // 3. Procession (4.00–7.00s, faint afterglow through 10.80s)
    const archFade = 1.0 - smoothstep(9.55, 10.85, t);
    for (const ce of this.colEffects) {
      const u = THREE.MathUtils.clamp((t - ce.col.startT) / 1.45, 0, 1);
      ce.completed = u >= 1.0;
      const cnt = Math.floor((ce.totalIdx * u) / 3) * 3;
      ce.spGeo.setDrawRange(0, cnt);
      ce.spMat.opacity = (u > 0 ? 0.85 : 0) * archFade;
      ce.collar.position.y = 0.28 + u * 2.94;
      ce.collarMat.opacity = (u > 0 && u < 1.0 ? 0.92 : 0) * archFade;
      ce.capMat.opacity = smoothstep(0.85, 1.0, u) * 0.88 * archFade;
      ce.glowMat.opacity = smoothstep(0.2, 1.0, u) * 0.18 * archFade;
    }

    // 4. Vault Tracery (7.00–9.60s, apex peak 9.20s)
    for (const ar of this.archLines) {
      const u = THREE.MathUtils.clamp((t - ar.rib.startT) / 0.90, 0, 1);
      ar.complete = u >= 1.0;
      for (const h of ar.halves) {
        h.geo.setDrawRange(0, Math.floor((h.totalIdx * u) / 3) * 3);
        h.mat.opacity = (u > 0 ? 0.92 : 0) * archFade;
      }
    }
    for (const dl of this.diagLines) {
      const u = THREE.MathUtils.clamp((t - dl.dg.startT) / 0.40, 0, 1);
      dl.complete = u >= 1.0;
      dl.geo.setDrawRange(0, Math.floor((dl.totalIdx * u) / 3) * 3);
      dl.mat.opacity = (u > 0 ? 0.82 : 0) * archFade;
    }
    const jewelOn = smoothstep(8.75, 9.20, t);
    for (const aj of this.apexJewels) {
      aj.lit = t >= 9.05;
      aj.jewel.rotation.y = t * 1.3;
      aj.jm.opacity = jewelOn * 0.96 * archFade;
      aj.spMat.opacity = jewelOn * 0.72 * archFade;
    }

    // 5. Benediction (9.60–12.00s)
    if (this.motes && this.moteMat) {
      const mOn = smoothstep(9.55, 10.25, t) * endFade;
      this.moteMat.opacity = mOn * 0.88;
      if (t >= 9.50) {
        const mt = t - 9.50;
        const pos = this.motes.geometry.getAttribute('position');
        for (let i = 0; i < MOTES_COUNT; i++) {
          const i3 = i * 3;
          pos.setXYZ(
            i,
            this.moteBase[i3] + this.moteVel[i3] * mt,
            this.moteBase[i3 + 1] + this.moteVel[i3 + 1] * mt,
            this.moteBase[i3 + 2] + this.moteVel[i3 + 2] * mt
          );
        }
        pos.needsUpdate = true;
      }
    }
  }

  cancel() {
    if (!this.isActive() && !this.root) return false;
    this._disposeTransient();
    this.onStateChange?.('idle');
    return true;
  }

  _disposeTransient() {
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

    this.spark = null;
    this.sparkMat = null;
    this.filamentMat = null;
    this.floorHaloMat = null;
    this.floorHalo = null;
    this.echoRings = [];
    this.waves = [];
    this.colEffects = [];
    this.archLines = [];
    this.diagLines = [];
    this.apexJewels = [];
    this.motes = null;
    this.moteMat = null;
    this.moteBase = null;
    this.moteVel = null;
    this.phase = 'idle';
    this.elapsed = 0;
    this.toastHidden = false;

    const btn = document.getElementById('btn-temple-light');
    if (btn) btn.classList.remove('active');
    this.hud?.hideToast?.();
  }

  dispose() {
    this._disposeTransient();
    this._disposeRingRims();
    this.bound = null;
    this.topo = null;
    this.ringSources = [];
  }

  getDebugState() {
    return {
      phase: this.phase,
      elapsed: Number(this.elapsed.toFixed(3)),
      completedCount: this.completedCount,
      rootPresent: Boolean(this.root && this.root.parent),
      meshCount: this.topo?.meshCount ?? 0,
      columnCount: this.topo?.columns?.length ?? 0,
      rowCounts: this.topo?.rowCounts ?? [],
      ribCount: this.topo?.ribs?.length ?? 0,
      diagCount: this.topo?.diags?.length ?? 0,
      bayCount: this.topo?.bays?.length ?? 0,
      ringCount: this.topo?.ringCount ?? 0,
      maxAnchorErr: Number((this.topo?.maxAnchorErr ?? 0).toFixed(5)),
      pedestalTip: this.topo?.pedestalTip ? [
        Number(this.topo.pedestalTip.x.toFixed(3)),
        Number(this.topo.pedestalTip.y.toFixed(3)),
        Number(this.topo.pedestalTip.z.toFixed(3)),
      ] : null,
      orbCenter: this.topo?.orbCenter ? [
        Number(this.topo.orbCenter.x.toFixed(3)),
        Number(this.topo.orbCenter.y.toFixed(3)),
        Number(this.topo.orbCenter.z.toFixed(3)),
      ] : null,
      sparkVisible: Boolean(this.sparkMat && this.sparkMat.opacity > 0.05),
      floorHaloVisible: Boolean(this.floorHaloMat && this.floorHaloMat.opacity > 0.05),
      waveRadii: this.waves.map((w) => Number(w.curRadius.toFixed(3))),
      completedColumns: this.colEffects.filter((c) => c.completed).length,
      completedRibs: this.archLines.filter((a) => a.complete).length,
      completedDiags: this.diagLines.filter((d) => d.complete).length,
      litApexes: this.apexJewels.filter((a) => a.lit).length,
      moteCount: this.motes?.geometry?.getAttribute('position')?.count ?? 0,
      motesVisible: Boolean(this.moteMat && this.moteMat.opacity > 0.05),
      rimVisibleCount: this.rimGroup?.visible ? this.rimMeshes.length : 0,
      ownedGeos: this.ownedGeos.size,
      ownedMats: this.ownedMats.size,
      ownedTexs: this.ownedTexs.size,
      ownedInstances: this.ownedInstances.size,
      disposals: this.disposals,
      duplicateDisposals: this.duplicateDisposals,
    };
  }
}
