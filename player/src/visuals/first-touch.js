/**
 * Milestone Sprint 40: 1992 Virtual Hand — "The First Touch" (Enhanced-only, 0 Meshy credits, zero AI meshes).
 * Layers a temporary VirtualHandSim choreography strictly inside enhancedExtrasGroup without ever touching
 * state.handSim, origNodes, xrayNodes, or source GLB geometry/materials.
 */

import * as THREE from 'three';
import { VirtualHandSim, FIRST_TOUCH_PINCH } from '../sim/hand-rig.js';

const TRAIL_SAMPLES = 40;
const DISTAL_SPECS = [
  { segnum: 2,  role: 'thumb_distal',  name: 'thumb',  color: '#FFBE55', hz: 261.63 },
  { segnum: 4,  role: 'index_distal',  name: 'index',  color: '#42F5FF', hz: 293.66 },
  { segnum: 6,  role: 'middle_distal', name: 'middle', color: '#F5FAFF', hz: 329.63 },
  { segnum: 8,  role: 'ring_distal',   name: 'ring',   color: '#B994FF', hz: 392.00 },
  { segnum: 10, role: 'pinky_distal',  name: 'pinky',  color: '#FF72BE', hz: 440.00 },
];

const LANDMARK_SPECS = [
  { id: 'whale',    color: '#38F2FF' },
  { id: 'monolith', color: '#B98BFF' },
  { id: 'prism',    color: '#FFF4D2' },
  { id: 'stairway', color: '#FFB84D' },
  { id: 'keyboard', color: '#FF6EB4' },
  { id: 'castle',   color: '#5FFFD0' },
];

const PHASE_DURATION = 11.2;

function smoothstep(edge0, edge1, x) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function makeRadialTex(hex = '#ffffff') {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 31);
  g.addColorStop(0.0, '#ffffff');
  g.addColorStop(0.32, hex);
  g.addColorStop(0.68, hex + '66');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function pushSeg(arr, x0, y0, z0, x1, y1, z1) {
  arr.push(x0, y0, z0, x1, y1, z1);
}

function pushBox(arr, cx, cy, cz, w, h, d) {
  const hx = w * 0.5;
  const hy = h * 0.5;
  const hz = d * 0.5;
  const x0 = cx - hx, x1 = cx + hx;
  const y0 = cy - hy, y1 = cy + hy;
  const z0 = cz - hz, z1 = cz + hz;
  pushSeg(arr, x0, y0, z0, x1, y0, z0);
  pushSeg(arr, x1, y0, z0, x1, y0, z1);
  pushSeg(arr, x1, y0, z1, x0, y0, z1);
  pushSeg(arr, x0, y0, z1, x0, y0, z0);
  pushSeg(arr, x0, y1, z0, x1, y1, z0);
  pushSeg(arr, x1, y1, z0, x1, y1, z1);
  pushSeg(arr, x1, y1, z1, x0, y1, z1);
  pushSeg(arr, x0, y1, z1, x0, y1, z0);
  pushSeg(arr, x0, y0, z0, x0, y1, z0);
  pushSeg(arr, x1, y0, z0, x1, y1, z0);
  pushSeg(arr, x1, y0, z1, x1, y1, z1);
  pushSeg(arr, x0, y0, z1, x0, y1, z1);
}

function pushRingXY(arr, cx, cy, cz, r, segs = 12) {
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    pushSeg(
      arr,
      cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, cz,
      cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, cz
    );
  }
}

function pushCylinderY(arr, cx, y0, y1, cz, r, segs = 8) {
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    const x0 = cx + Math.cos(a0) * r, z0 = cz + Math.sin(a0) * r;
    const x1 = cx + Math.cos(a1) * r, z1 = cz + Math.sin(a1) * r;
    pushSeg(arr, x0, y0, z0, x1, y0, z1);
    pushSeg(arr, x0, y1, z0, x1, y1, z1);
    if (i % 2 === 0) pushSeg(arr, x0, y0, z0, x0, y1, z0);
  }
}

function pushConeY(arr, cx, y0, y1, cz, r, segs = 8) {
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    const x0 = cx + Math.cos(a0) * r, z0 = cz + Math.sin(a0) * r;
    const x1 = cx + Math.cos(a1) * r, z1 = cz + Math.sin(a1) * r;
    pushSeg(arr, x0, y0, z0, x1, y0, z1);
    pushSeg(arr, x0, y0, z0, cx, y1, cz);
  }
}

function buildLandmarkGeometry(id) {
  const v = [];
  if (id === 'whale') {
    // Tapered body outline + dorsal fin + pectoral fin + forked flukes + eye
    const top = [[-0.095, 0.008], [-0.062, 0.036], [-0.012, 0.044], [0.042, 0.028], [0.088, 0.008]];
    const bot = [[-0.095, 0.008], [-0.065, -0.026], [-0.010, -0.028], [0.044, -0.014], [0.088, 0.008]];
    for (let i = 0; i < top.length - 1; i++) {
      pushSeg(v, top[i][0], top[i][1], 0.012, top[i + 1][0], top[i + 1][1], 0.012);
      pushSeg(v, bot[i][0], bot[i][1], 0.012, bot[i + 1][0], bot[i + 1][1], 0.012);
      pushSeg(v, top[i][0], top[i][1], -0.012, top[i + 1][0], top[i + 1][1], -0.012);
      pushSeg(v, bot[i][0], bot[i][1], -0.012, bot[i + 1][0], bot[i + 1][1], -0.012);
    }
    pushSeg(v, -0.095, 0.008, -0.012, -0.095, 0.008, 0.012);
    pushSeg(v, 0.088, 0.008, -0.012, 0.088, 0.008, 0.012);
    // Dorsal & pec fins
    pushSeg(v, -0.004, 0.041, 0, 0.012, 0.068, 0);
    pushSeg(v, 0.012, 0.068, 0, 0.022, 0.036, 0);
    pushSeg(v, -0.035, -0.020, 0.012, -0.012, -0.052, 0.030);
    pushSeg(v, -0.012, -0.052, 0.030, 0.005, -0.024, 0.012);
    // Forked tail fluke
    pushSeg(v, 0.088, 0.008, 0, 0.118, 0.038, 0.018);
    pushSeg(v, 0.088, 0.008, 0, 0.118, -0.022, 0.018);
    pushSeg(v, 0.118, 0.038, 0.018, 0.104, 0.008, 0);
    pushSeg(v, 0.118, -0.022, 0.018, 0.104, 0.008, 0);
    pushSeg(v, 0.088, 0.008, 0, 0.118, 0.038, -0.018);
    pushSeg(v, 0.088, 0.008, 0, 0.118, -0.022, -0.018);
    // Eye
    pushRingXY(v, -0.058, 0.010, 0.016, 0.006, 8);
  } else if (id === 'monolith') {
    // Tall rectangular monolith + inset glowing doorway/fire rectangle
    pushBox(v, 0, 0, 0, 0.084, 0.165, 0.044);
    pushBox(v, 0, -0.005, 0.024, 0.042, 0.102, 0.002);
    pushSeg(v, -0.018, -0.048, 0.024, 0.0, 0.036, 0.024);
    pushSeg(v, 0.0, 0.036, 0.024, 0.018, -0.048, 0.024);
    pushSeg(v, -0.068, -0.084, 0, 0.068, -0.084, 0);
  } else if (id === 'prism') {
    // Triangular prism + 3 spectral rays fanning out
    const r = 0.062, d = 0.032;
    const tri = [
      [0, r],
      [-r * 0.866, -r * 0.5],
      [r * 0.866, -r * 0.5],
    ];
    for (let i = 0; i < 3; i++) {
      const a = tri[i], b = tri[(i + 1) % 3];
      pushSeg(v, a[0], a[1], d, b[0], b[1], d);
      pushSeg(v, a[0], a[1], -d, b[0], b[1], -d);
      pushSeg(v, a[0], a[1], -d, a[0], a[1], d);
    }
    // Incoming white ray + 3 outgoing spectral rays
    pushSeg(v, -0.108, 0.006, 0, -0.026, 0.006, 0);
    pushSeg(v, 0.028, 0.012, 0, 0.112, 0.042, 0);
    pushSeg(v, 0.032, 0.0, 0, 0.116, 0.0, 0);
    pushSeg(v, 0.028, -0.012, 0, 0.112, -0.042, 0);
  } else if (id === 'stairway') {
    // 7 stepped treads ascending diagonally + top doorway arch
    for (let i = 0; i < 7; i++) {
      const x = -0.078 + i * 0.022;
      const y = -0.068 + i * 0.019;
      pushBox(v, x, y, 0, 0.030, 0.010, 0.048);
    }
    // Door arch at landing
    pushBox(v, 0.074, 0.078, 0, 0.042, 0.062, 0.010);
    pushSeg(v, 0.056, 0.047, 0.006, 0.056, 0.095, 0.006);
    pushSeg(v, 0.092, 0.047, 0.006, 0.092, 0.095, 0.006);
    pushSeg(v, 0.056, 0.095, 0.006, 0.074, 0.108, 0.006);
    pushSeg(v, 0.074, 0.108, 0.006, 0.092, 0.095, 0.006);
  } else if (id === 'keyboard') {
    // Slanted chassis + 7 white keys + 5 raised black keys
    pushBox(v, 0, -0.022, 0, 0.195, 0.028, 0.095);
    for (let i = 0; i < 7; i++) {
      const kx = -0.078 + i * 0.026;
      pushBox(v, kx, -0.002, 0.008, 0.023, 0.012, 0.072);
    }
    const blacks = [-0.065, -0.039, 0.013, 0.039, 0.065];
    for (const bx of blacks) {
      pushBox(v, bx, 0.012, -0.014, 0.013, 0.016, 0.040);
    }
  } else {
    // Fairy-tale Castle: gatehouse + twin cylindrical towers + conical roofs
    pushBox(v, 0, -0.028, 0, 0.098, 0.074, 0.056);
    // Gate arch
    pushSeg(v, -0.016, -0.065, 0.029, -0.016, -0.030, 0.029);
    pushSeg(v, 0.016, -0.065, 0.029, 0.016, -0.030, 0.029);
    pushSeg(v, -0.016, -0.030, 0.029, 0.0, -0.018, 0.029);
    pushSeg(v, 0.0, -0.018, 0.029, 0.016, -0.030, 0.029);
    // Twin towers & spires
    pushCylinderY(v, -0.064, -0.065, 0.048, 0, 0.024, 8);
    pushConeY(v, -0.064, 0.048, 0.104, 0, 0.029, 8);
    pushCylinderY(v, 0.064, -0.065, 0.048, 0, 0.024, 8);
    pushConeY(v, 0.064, 0.048, 0.104, 0, 0.029, 8);
    // Keep turret behind gatehouse
    pushCylinderY(v, 0, 0.008, 0.068, -0.014, 0.019, 8);
    pushConeY(v, 0, 0.068, 0.118, -0.014, 0.023, 8);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  return geo;
}

function makeOrbitRingGeo(rx, ry, segs = 64) {
  const pts = [];
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    pts.push(Math.cos(a) * rx, Math.sin(a) * ry, 0);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return geo;
}

function makeRibbonGeometry(sampleCount) {
  const vertCount = sampleCount * 2;
  const positions = new Float32Array(vertCount * 3);
  const colors = new Float32Array(vertCount * 3);
  const indices = [];
  for (let i = 0; i < sampleCount - 1; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c, b, d, c);
  }
  const geo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  const colAttr = new THREE.BufferAttribute(colors, 3);
  colAttr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', posAttr);
  geo.setAttribute('color', colAttr);
  geo.setIndex(indices);
  return geo;
}

export class FirstTouchController {
  constructor({ spatialAudio, hud, onStateChange, onShowcaseComplete }) {
    this.spatialAudio = spatialAudio;
    this.hud = hud;
    this.onStateChange = onStateChange;
    this.onShowcaseComplete = onShowcaseComplete;

    this.phase = 'idle'; // idle | awakening | trails | pinch_universe | palm_constellation | recollection | silhouette | fade
    this.elapsed = 0;
    this.completedCount = 0;
    this.sim = null;
    this.bound = null;
    this.root = null;

    this.ownedGeos = new Set();
    this.ownedMats = new Set();
    this.ownedTexs = new Set();

    // Scene sub-groups
    this.trailsGroup = null;
    this.universeGroup = null;
    this.constellationGroup = null;
    this.echoGroup = null;

    // Distal anchors & trails
    this.anchors = []; // [{ segnum, role, name, color, threeColor, obj, localTip, history[], coreGeo, coreMat, haloGeo, haloMat, bead, beadMat, headErr, awakened }]
    this.palmObj = null;
    this.palmCenterLocal = new THREE.Vector3();
    this.trailsVisible = false;

    // Universe parts
    this.uSeed = null;
    this.uIco = null;
    this.uDodeca = null;
    this.uRings = [];
    this.uStars = null;
    this.uSatellite = null;
    this.pinchMidLocal = new THREE.Vector3();
    this.pinchGapMeters = 0;
    this.pinchMidErr = 0;

    // Constellation parts
    this.landmarks = []; // [{ id, line, mat, spark, sparkMat, basePos, startPos }]
    this.arcLines = [];
    this.arcMats = [];

    // Silhouette echo
    this.echoUniqueSegs = 0;
    this.echoCoreMat = null;
    this.echoHaloMat = null;
    this.echoMinY = 0;
    this.echoMaxY = 1;

    // Audio one-shot tracking
    this.firedUniverseCue = false;
    this.firedConstellationCue = false;
    this.firedSilhouetteCue = false;
    this.toastHidden = false;

    // Quest 3 XR hand gesture state machine
    this.xrPinchHold = 0;
    this.xrOpenHold = 0;
    this.xrRearmHold = 0;
    this.xrRearmed = true;
    this.xrTrackingActive = false;
    this.xrPendingOpen = false;
    this.xrHasSeenPinch = false;

    // Reusable scratch vectors/matrices (zero per-frame allocations!)
    this._v0 = new THREE.Vector3();
    this._v1 = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._tan = new THREE.Vector3();
    this._perp = new THREE.Vector3();
    this._m0 = new THREE.Matrix4();
    this._m1 = new THREE.Matrix4();
  }

  _regGeo(g) { this.ownedGeos.add(g); return g; }
  _regMat(m) { this.ownedMats.add(m); return m; }
  _regTex(t) { this.ownedTexs.add(t); return t; }

  isActive() {
    return this.phase !== 'idle';
  }

  /** Collect ONLY direct/own meshes of a segment node, skipping descendant placement subtrees. */
  _collectOwnMeshes(segObj, placementObjSet) {
    const meshes = [];
    const walk = (node) => {
      if (node !== segObj && placementObjSet.has(node)) return;
      if (node.isMesh && node.geometry) meshes.push(node);
      for (const ch of node.children || []) walk(ch);
    };
    walk(segObj);
    return meshes;
  }

  /** Compute segment-local Box3 across own primitive meshes only. */
  _computeOwnLocalBox(segObj, placementObjSet) {
    segObj.updateWorldMatrix(true, true);
    const inv = this._m0.copy(segObj.matrixWorld).invert();
    const box = new THREE.Box3();
    const corner = new THREE.Vector3();
    const meshes = this._collectOwnMeshes(segObj, placementObjSet);
    for (const mesh of meshes) {
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      const bb = mesh.geometry.boundingBox;
      if (!bb) continue;
      const toSeg = this._m1.multiplyMatrices(inv, mesh.matrixWorld);
      for (let ix = 0; ix <= 1; ix++) {
        for (let iy = 0; iy <= 1; iy++) {
          for (let iz = 0; iz <= 1; iz++) {
            corner.set(
              ix ? bb.max.x : bb.min.x,
              iy ? bb.max.y : bb.min.y,
              iz ? bb.max.z : bb.min.z
            ).applyMatrix4(toSeg);
            box.expandByPoint(corner);
          }
        }
      }
    }
    return { box, meshes };
  }

  trigger(bound, baseHandSim) {
    if (!bound || !baseHandSim) return false;
    if (this.isActive()) {
      this.cancel(bound, baseHandSim);
      return true;
    }

    this.dispose(bound, baseHandSim);
    this.bound = bound;
    this.sim = new VirtualHandSim(bound.sceneData);
    this.sim.copyStateFrom(baseHandSim);
    // Start smoothly from wave for the luminous fingertip sweep
    this.sim.setPose('wave');

    const root = new THREE.Group();
    root.name = 'FirstTouchRoot';
    bound.enhancedExtrasGroup.add(root);
    this.root = root;
    this.root.updateWorldMatrix(true, false);

    // Build placement lookup set from ENHANCED node map
    const placementObjSet = new Set(bound.enhNodes.values());
    const segs = bound.sceneData?.handSegments || [];
    const segByNum = new Map(segs.map((s) => [s.segnum, s]));

    // Palm anchor
    const palmSeg = segByNum.get(0);
    if (palmSeg) {
      this.palmObj = bound.enhNodes.get(palmSeg.placementId) || null;
      if (this.palmObj) {
        const { box } = this._computeOwnLocalBox(this.palmObj, placementObjSet);
        if (!box.isEmpty()) box.getCenter(this.palmCenterLocal);
      }
    }

    // Sub-groups
    this.trailsGroup = new THREE.Group();
    this.trailsGroup.name = 'FingertipTrails';
    this.universeGroup = new THREE.Group();
    this.universeGroup.name = 'PinchUniverse';
    this.universeGroup.visible = false;
    this.constellationGroup = new THREE.Group();
    this.constellationGroup.name = 'PalmConstellation';
    this.constellationGroup.visible = false;
    this.echoGroup = new THREE.Group();
    this.echoGroup.name = 'HandEcho';
    this.echoGroup.visible = false;
    root.add(this.trailsGroup, this.universeGroup, this.constellationGroup, this.echoGroup);

    // Shared radial texture (owned once!)
    const beadTex = this._regTex(makeRadialTex('#ffffff'));

    // Apply initial pose to enhNodes before sampling initial trail positions
    this.sim.applyToNodeMap(bound.enhNodes);
    bound.enhancedRoot.updateWorldMatrix(true, true);

    // A. Five luminous fingertip trails
    this.anchors = [];
    for (const sp of DISTAL_SPECS) {
      const seg = segByNum.get(sp.segnum);
      const obj = seg ? bound.enhNodes.get(seg.placementId) : null;
      if (!obj) continue;
      const { box } = this._computeOwnLocalBox(obj, placementObjSet);
      const localTip = new THREE.Vector3();
      if (!box.isEmpty()) {
        localTip.set(
          (box.min.x + box.max.x) * 0.5,
          box.max.y,
          (box.min.z + box.max.z) * 0.5
        );
      }

      const initTip = localTip.clone().applyMatrix4(obj.matrixWorld);
      this.root.worldToLocal(initTip);
      const history = Array.from({ length: TRAIL_SAMPLES }, () => initTip.clone());

      const coreGeo = this._regGeo(makeRibbonGeometry(TRAIL_SAMPLES));
      const haloGeo = this._regGeo(makeRibbonGeometry(TRAIL_SAMPLES));
      const coreMat = this._regMat(new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
      }));
      const haloMat = this._regMat(new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
      }));
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      coreMesh.frustumCulled = false;
      haloMesh.frustumCulled = false;

      const beadMat = this._regMat(new THREE.SpriteMaterial({
        map: beadTex,
        color: sp.color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
      }));
      const bead = new THREE.Sprite(beadMat);
      bead.scale.setScalar(0.055);
      bead.position.copy(initTip);

      this.trailsGroup.add(haloMesh, coreMesh, bead);
      this.anchors.push({
        segnum: sp.segnum,
        role: sp.role,
        name: sp.name,
        placementId: seg.placementId,
        color: sp.color,
        threeColor: new THREE.Color(sp.color),
        hz: sp.hz,
        obj,
        localTip,
        history,
        sampleCount: 1,
        coreGeo,
        coreMat,
        haloGeo,
        haloMat,
        bead,
        beadMat,
        headErr: 0,
        awakened: false,
      });
    }

    // B. Pinch universe
    this._buildPinchUniverse(beadTex);

    // C. Palm constellation (6 miniature museum landmarks)
    this._buildPalmConstellation(beadTex);

    // State init
    this.phase = 'awakening';
    this.elapsed = 0;
    this.firedUniverseCue = false;
    this.firedConstellationCue = false;
    this.firedSilhouetteCue = false;
    this.toastHidden = false;
    this.xrPendingOpen = false;
    this.xrHasSeenPinch = false;

    const btn = document.getElementById('btn-first-touch');
    if (btn) btn.classList.add('active');
    this.hud?.showToast('The First Touch — 1992 reaches across time. (G to cancel)', 1600);
    this.onStateChange?.('awakening');
    return true;
  }

  _buildPinchUniverse(beadTex) {
    const seedGeo = this._regGeo(new THREE.OctahedronGeometry(0.016, 0));
    const seedMat = this._regMat(new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    }));
    this.uSeed = new THREE.Mesh(seedGeo, seedMat);

    const tmpIco = new THREE.IcosahedronGeometry(0.045, 0);
    const icoEdges = this._regGeo(new THREE.EdgesGeometry(tmpIco));
    tmpIco.dispose();
    const icoMat = this._regMat(new THREE.LineBasicMaterial({
      color: '#42F5FF',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    }));
    this.uIco = new THREE.LineSegments(icoEdges, icoMat);

    const tmpDod = new THREE.DodecahedronGeometry(0.070, 0);
    const dodEdges = this._regGeo(new THREE.EdgesGeometry(tmpDod));
    tmpDod.dispose();
    const dodMat = this._regMat(new THREE.LineBasicMaterial({
      color: '#B994FF',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    }));
    this.uDodeca = new THREE.LineSegments(dodEdges, dodMat);

    const ringConfigs = [
      { rx: 0.068, ry: 0.056, rot: [0.35, 0.0, 0.0],   color: '#42F5FF' },
      { rx: 0.092, ry: 0.074, rot: [1.05, 0.72, 0.30], color: '#B994FF' },
      { rx: 0.114, ry: 0.092, rot: [-0.65, 1.18, -0.50], color: '#FFE49B' },
    ];
    this.uRings = [];
    for (const rc of ringConfigs) {
      const rg = this._regGeo(makeOrbitRingGeo(rc.rx, rc.ry, 64));
      const rm = this._regMat(new THREE.LineBasicMaterial({
        color: rc.color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      }));
      const rl = new THREE.LineLoop(rg, rm);
      rl.rotation.set(rc.rot[0], rc.rot[1], rc.rot[2]);
      this.universeGroup.add(rl);
      this.uRings.push({ mesh: rl, mat: rm, baseRot: rc.rot });
    }

    // 24 deterministic stars on outer 0.114m shell
    const starPos = new Float32Array(24 * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < 24; i++) {
      const y = 1 - (i / 23) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const th = golden * i;
      starPos[i * 3] = Math.cos(th) * rad * 0.114;
      starPos[i * 3 + 1] = y * 0.114;
      starPos[i * 3 + 2] = Math.sin(th) * rad * 0.114;
    }
    const starGeo = this._regGeo(new THREE.BufferGeometry());
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = this._regMat(new THREE.PointsMaterial({
      map: beadTex,
      color: '#F5FAFF',
      size: 0.022,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }));
    this.uStars = new THREE.Points(starGeo, starMat);

    // One warm gold satellite orbiting cyan equator
    const satGeo = this._regGeo(new THREE.SphereGeometry(0.008, 8, 6));
    const satMat = this._regMat(new THREE.MeshBasicMaterial({
      color: '#FFD166',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      toneMapped: false,
    }));
    this.uSatellite = new THREE.Mesh(satGeo, satMat);

    this.universeGroup.add(this.uSeed, this.uIco, this.uDodeca, this.uStars, this.uSatellite);
  }

  _buildPalmConstellation(beadTex) {
    this.landmarks = [];
    this.arcLines = [];
    this.arcMats = [];

    for (const sp of LANDMARK_SPECS) {
      const lg = this._regGeo(buildLandmarkGeometry(sp.id));
      const lm = this._regMat(new THREE.LineBasicMaterial({
        color: sp.color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      }));
      const line = new THREE.LineSegments(lg, lm);

      const spMat = this._regMat(new THREE.SpriteMaterial({
        map: beadTex,
        color: sp.color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }));
      const spark = new THREE.Sprite(spMat);
      spark.scale.setScalar(0.055);
      line.add(spark);

      this.constellationGroup.add(line);
      this.landmarks.push({
        id: sp.id,
        color: sp.color,
        line,
        mat: lm,
        spark,
        sparkMat: spMat,
        startPos: new THREE.Vector3(),
      });
    }

    // 6 thin dim dashed cyan connecting arcs between adjacent landmarks
    for (let i = 0; i < LANDMARK_SPECS.length; i++) {
      const ag = this._regGeo(new THREE.BufferGeometry());
      ag.setAttribute('position', new THREE.BufferAttribute(new Float32Array(13 * 3), 3));
      const ldAttr = new THREE.BufferAttribute(new Float32Array(13), 1);
      ldAttr.setUsage(THREE.DynamicDrawUsage);
      ag.setAttribute('lineDistance', ldAttr);
      const am = this._regMat(new THREE.LineDashedMaterial({
        color: '#42F5FF',
        transparent: true,
        opacity: 0,
        dashSize: 0.032,
        gapSize: 0.026,
        depthWrite: false,
        toneMapped: false,
      }));
      const al = new THREE.Line(ag, am);
      al.frustumCulled = false;
      this.constellationGroup.add(al);
      this.arcLines.push(al);
      this.arcMats.push(am);
    }
  }

  /** Build welded 11-segment Hand Silhouette Echo ONCE upon entering silhouette phase. */
  _buildHandEcho() {
    if (this.echoGroup.children.length > 0 || !this.bound || !this.root) return;
    this.bound.enhancedRoot.updateWorldMatrix(true, true);
    this.root.updateWorldMatrix(true, false);
    const invRoot = this._m0.copy(this.root.matrixWorld).invert();
    const placementObjSet = new Set(this.bound.enhNodes.values());
    const segs = this.bound.sceneData?.handSegments || [];

    const quantMap = new Map();
    const weldedVerts = [];
    const weldedIndices = [];
    const vTmp = new THREE.Vector3();
    let minY = Infinity;
    let maxY = -Infinity;
    let uniqueCount = 0;

    for (const seg of segs) {
      const obj = this.bound.enhNodes.get(seg.placementId);
      if (!obj) continue;
      const ownMeshes = this._collectOwnMeshes(obj, placementObjSet);
      if (ownMeshes.length === 0) continue;
      uniqueCount += 1;
      for (const mesh of ownMeshes) {
        const posAttr = mesh.geometry.getAttribute('position');
        if (!posAttr) continue;
        const toRoot = this._m1.multiplyMatrices(invRoot, mesh.matrixWorld);
        const idx = mesh.geometry.index;
        const count = idx ? idx.count : posAttr.count;
        for (let k = 0; k < count; k++) {
          const vi = idx ? idx.getX(k) : k;
          vTmp.set(posAttr.getX(vi), posAttr.getY(vi), posAttr.getZ(vi)).applyMatrix4(toRoot);
          const qx = Math.round(vTmp.x * 10000);
          const qy = Math.round(vTmp.y * 10000);
          const qz = Math.round(vTmp.z * 10000);
          const key = `${qx},${qy},${qz}`;
          let wi = quantMap.get(key);
          if (wi === undefined) {
            wi = weldedVerts.length / 3;
            quantMap.set(key, wi);
            weldedVerts.push(vTmp.x, vTmp.y, vTmp.z);
            if (vTmp.y < minY) minY = vTmp.y;
            if (vTmp.y > maxY) maxY = vTmp.y;
          }
          weldedIndices.push(wi);
        }
      }
    }

    const tmpMerged = new THREE.BufferGeometry();
    tmpMerged.setAttribute('position', new THREE.Float32BufferAttribute(weldedVerts, 3));
    tmpMerged.setIndex(weldedIndices);
    const edgesGeo = this._regGeo(new THREE.EdgesGeometry(tmpMerged, 18));
    tmpMerged.dispose();

    // Scale 1.025x about current palm center in root space
    const palmLocal = this._getPalmRootPos(new THREE.Vector3());
    const pos = edgesGeo.getAttribute('position');
    for (let i = 0; i < pos.count; i++) {
      pos.setXYZ(
        i,
        palmLocal.x + (pos.getX(i) - palmLocal.x) * 1.025,
        palmLocal.y + (pos.getY(i) - palmLocal.y) * 1.025,
        palmLocal.z + (pos.getZ(i) - palmLocal.z) * 1.025
      );
    }
    pos.needsUpdate = true;
    this.echoMinY = minY;
    this.echoMaxY = maxY;
    this.echoUniqueSegs = uniqueCount;

    const makeEchoMat = (colorHex, additive) => this._regMat(new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
      uniforms: {
        uColor: { value: new THREE.Color(colorHex) },
        uOpacity: { value: 0 },
        uWipeY: { value: maxY + 0.1 },
        uFeather: { value: 0.14 },
      },
      vertexShader: `
        varying float vY;
        void main() {
          vY = position.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        uniform float uWipeY;
        uniform float uFeather;
        varying float vY;
        void main() {
          float mask = 1.0 - smoothstep(uWipeY - uFeather, uWipeY, vY);
          float a = uOpacity * mask;
          if (a < 0.004) discard;
          gl_FragColor = vec4(uColor, a);
        }
      `,
    }));

    this.echoCoreMat = makeEchoMat('#DCF9FF', false);
    this.echoHaloMat = makeEchoMat('#42F5FF', true);
    const coreLines = new THREE.LineSegments(edgesGeo, this.echoCoreMat);
    const haloLines = new THREE.LineSegments(edgesGeo, this.echoHaloMat);
    // Offset halo slightly larger about palm center for soft glow
    haloLines.scale.setScalar(1.008);
    haloLines.position.copy(palmLocal).multiplyScalar(-0.008);
    this.echoGroup.add(haloLines, coreLines);
  }

  _getPalmRootPos(out) {
    if (!this.palmObj || !this.root) return out.set(0, 0.614, 0);
    out.copy(this.palmCenterLocal).applyMatrix4(this.palmObj.matrixWorld);
    this.root.worldToLocal(out);
    return out;
  }

  /** Detect real Quest 3 XRHand gestures independently of museum scale. */
  pollXrGestures(xrFrame, referenceSpace, inputSources, dt, onTrigger) {
    const resetTracking = () => {
      this.xrTrackingActive = false;
      this.xrPinchHold = 0;
      this.xrOpenHold = 0;
      this.xrRearmHold = 0;
      this.xrHasSeenPinch = false;
      if (this.sim) this.sim.xrActive = false;
    };
    if (!xrFrame || !referenceSpace || !inputSources) {
      resetTracking();
      return null;
    }
    const src = [...inputSources].find((s) => s.hand && s.handedness === 'right')
      || [...inputSources].find((s) => s.hand);
    if (!src) {
      resetTracking();
      return null;
    }
    const hand = src.hand;
    const getPos = (name) => {
      const j = hand.get(name);
      if (!j) return null;
      const p = xrFrame.getJointPose(j, referenceSpace);
      if (!p) return null;
      const v = p.transform.position;
      return new THREE.Vector3(v.x, v.y, v.z);
    };
    const thumbTip = getPos('thumb-tip');
    const indexTip = getPos('index-finger-tip');
    const wrist = getPos('wrist');
    if (!thumbTip || !indexTip || !wrist) {
      resetTracking();
      return null;
    }
    this.xrTrackingActive = true;

    const gap = thumbTip.distanceTo(indexTip);
    const fingers = ['index', 'middle', 'ring', 'pinky'];
    let extended = 0;
    for (const f of fingers) {
      const mcp = getPos(`${f}-finger-metacarpal`);
      const tip = getPos(`${f}-finger-tip`);
      if (mcp && tip && tip.distanceTo(wrist) > mcp.distanceTo(wrist) * 1.48) extended += 1;
    }
    const isPinch = gap <= 0.025;
    const isReleased = gap >= 0.055;
    const isOpen = isReleased && extended >= 3;

    if (isPinch) this.xrPinchHold += dt; else this.xrPinchHold = 0;
    if (isOpen) {
      this.xrOpenHold += dt;
      this.xrRearmHold += dt;
      if (this.xrRearmHold >= 0.35) this.xrRearmed = true;
    } else {
      this.xrOpenHold = 0;
      this.xrRearmHold = 0;
    }

    if (!this.isActive() && this.xrRearmed && this.xrPinchHold >= 0.18) {
      const ok = onTrigger ? onTrigger() : false;
      if (ok) {
        this.xrRearmed = false;
        this.xrHasSeenPinch = true;
      }
    } else if (this.isActive() && isOpen && this.xrOpenHold >= 0.20) {
      this.xrPendingOpen = true;
    }
    return { src, pinch: isPinch, openPalm: isOpen };
  }

  /** Advance one substep (<= 1/60s), updating temporary sim, enhNodes, and all visuals. */
  stepSubstep(dt, baseHandSim, xrFrame = null, referenceSpace = null, inputSources = null) {
    if (!this.isActive() || !this.bound || !this.root || !this.sim) return;

    // While XR pinch is actively held without a buffered open gesture, hold elapsed inside pinch_universe (<= 4.95s)
    const holdForXrOpen = this.xrTrackingActive && this.xrHasSeenPinch && !this.xrPendingOpen;
    if (holdForXrOpen && this.elapsed >= 4.90) {
      this.elapsed = 4.90;
    } else {
      this.elapsed += dt;
    }
    // Consume buffered opening gesture as soon as we enter palm_constellation
    if (this.xrPendingOpen && this.elapsed >= 5.00) {
      this.xrPendingOpen = false;
      this.xrHasSeenPinch = false;
    }
    const t = this.elapsed;

    // Auto-hide startup toast by 1.6s (strictly hidden on 12b, 12c, 12d!)
    if (!this.toastHidden && t >= 1.6) {
      this.toastHidden = true;
      this.hud?.hideToast?.();
    }

    // Complete cleanly at 11.20s
    if (t >= PHASE_DURATION) {
      this.completedCount += 1;
      this.onShowcaseComplete?.('hand');
      this.dispose(this.bound, baseHandSim);
      this.onStateChange?.('idle');
      return;
    }

    // Determine phase
    if (t >= 10.40) this.phase = 'fade';
    else if (t >= 9.00) this.phase = 'silhouette';
    else if (t >= 8.20) this.phase = 'recollection';
    else if (t >= 5.00) this.phase = 'palm_constellation';
    else if (t >= 2.80) this.phase = 'pinch_universe';
    else if (t >= 0.80) this.phase = 'trails';
    else this.phase = 'awakening';

    // Drive temporary sim (live XRHand if tracked, otherwise smooth desktop choreography!)
    const xrApplied = xrFrame && referenceSpace && inputSources && this.xrTrackingActive
      ? this.sim.applyXrHand(xrFrame, referenceSpace, inputSources)
      : false;
    if (!xrApplied) {
      this.sim.xrActive = false;
      if (t >= 5.00) {
        if (this.sim.poseName !== 'open') this.sim.setPose('open');
      } else if (t >= 1.85) {
        if (this.sim.poseName !== 'custom') this.sim.setCustomTargets(FIRST_TOUCH_PINCH, 'pinch');
      } else if (this.sim.poseName !== 'wave') {
        this.sim.setPose('wave');
      }
    }
    this.sim.step(dt);
    if (this.phase === 'fade') {
      const b = smoothstep(10.40, 11.20, t);
      this.sim.blendToward(baseHandSim, b);
    }

    // Apply ONLY to Enhanced nodes & refresh world matrices before sampling fingertips!
    this.sim.applyToNodeMap(this.bound.enhNodes);
    this.bound.enhancedRoot.updateWorldMatrix(true, true);
    this.root.updateWorldMatrix(true, false);

    // Update trails & fingertip beads
    const trailFadeOut = this.phase === 'silhouette' || this.phase === 'fade'
      ? 0
      : (t < 2.80
        ? smoothstep(0.0, 0.35, t)
        : (t < 5.00
          ? 0.22 * (1 - smoothstep(2.80, 3.60, t))
          : (t < 5.80
            ? smoothstep(5.00, 5.20, t) * (1 - smoothstep(5.45, 5.85, t)) * 0.85
            : 0)));
    const beadVisible = t < 8.20;
    this.trailsVisible = trailFadeOut > 0.01;
    this.trailsGroup.visible = beadVisible;

    for (let i = 0; i < this.anchors.length; i++) {
      const a = this.anchors[i];
      const awakenAt = i * 0.14;
      if (t >= awakenAt && !a.awakened) {
        a.awakened = true;
        this.spatialAudio?.playChime(a.hz, [0, 0.9, 0], 0.22);
      }

      this._v0.copy(a.localTip).applyMatrix4(a.obj.matrixWorld);
      this.root.worldToLocal(this._v0);
      // Shift history buffer in-place (zero allocations)
      for (let s = TRAIL_SAMPLES - 1; s > 0; s--) {
        a.history[s].copy(a.history[s - 1]);
      }
      a.history[0].copy(this._v0);
      a.sampleCount = Math.min(TRAIL_SAMPLES, a.sampleCount + 1);
      a.headErr = 0;

      a.bead.position.copy(this._v0);
      const beadAlpha = a.awakened && beadVisible
        ? (smoothstep(awakenAt, awakenAt + 0.18, t) * (t < 8.0 ? 1 : 1 - smoothstep(8.0, 8.2, t)))
        : 0;
      a.beadMat.opacity = beadAlpha * (this.phase === 'palm_constellation' ? 0.55 : 0.95);
      a.bead.scale.setScalar(0.048 + Math.sin(t * 7 + i) * 0.008);

      this._writeRibbon(a.coreGeo, a.history, a.color, a.threeColor, 0.009, 1.0);
      this._writeRibbon(a.haloGeo, a.history, a.color, a.threeColor, 0.024, 0.55);
      a.coreMat.opacity = a.awakened ? trailFadeOut * 0.96 : 0;
      a.haloMat.opacity = a.awakened ? trailFadeOut * 0.42 : 0;
    }

    // Update Pinch Universe (2.80–5.00 s)
    const uShow = t >= 2.80 && t < 5.00;
    this.universeGroup.visible = uShow;
    if (uShow) {
      if (!this.firedUniverseCue) {
        this.firedUniverseCue = true;
        this.spatialAudio?.playChime(523.25, [0, 0.92, 0.25], 0.36);
        this.spatialAudio?.playChime(783.99, [0, 0.92, 0.25], 0.44);
      }
      const thumb = this.anchors[0];
      const index = this.anchors[1];
      if (thumb && index) {
        this._v0.copy(thumb.localTip).applyMatrix4(thumb.obj.matrixWorld);
        this._v1.copy(index.localTip).applyMatrix4(index.obj.matrixWorld);
        this.pinchGapMeters = this._v0.distanceTo(this._v1);
        this._v2.copy(this._v0).lerp(this._v1, 0.5);
        this.root.worldToLocal(this._v2);
        this.pinchMidLocal.copy(this._v2);
        this.universeGroup.position.copy(this._v2);
        this.pinchMidErr = this.universeGroup.position.distanceTo(this._v2);
        const radScale = Math.min(0.114, this.pinchGapMeters * 0.40) / 0.114;
        this.universeGroup.scale.setScalar(radScale);
      }

      const ut = t - 2.80;
      const seedGrow = smoothstep(0.0, 0.22, ut);
      const polyUnfold = smoothstep(0.18, 0.63, ut);
      const starsOn = smoothstep(0.55, 0.95, ut);
      const endFade = 1.0;

      this.uSeed.scale.setScalar(Math.max(0.01, seedGrow));
      this.uSeed.material.opacity = seedGrow * endFade;
      this.uIco.scale.setScalar(Math.max(0.01, polyUnfold));
      this.uIco.rotation.set(ut * 0.85, ut * 1.25, 0);
      this.uIco.material.opacity = polyUnfold * 0.96 * endFade;
      this.uDodeca.scale.setScalar(Math.max(0.01, polyUnfold));
      this.uDodeca.rotation.set(-ut * 0.62, -ut * 0.92, ut * 0.35);
      this.uDodeca.material.opacity = polyUnfold * 0.90 * endFade;

      for (let i = 0; i < this.uRings.length; i++) {
        const r = this.uRings[i];
        r.mesh.scale.setScalar(Math.max(0.01, polyUnfold));
        r.mesh.rotation.z = r.baseRot[2] + ut * (0.55 + i * 0.22) * (i % 2 === 0 ? 1 : -1);
        r.mat.opacity = polyUnfold * 0.88 * endFade;
      }
      this.uStars.material.opacity = starsOn * 0.95 * endFade;
      this.uStars.rotation.y = ut * 0.32;
      this.uSatellite.position.set(Math.cos(ut * 2.4) * 0.048, Math.sin(ut * 2.4) * 0.012, Math.sin(ut * 2.4) * 0.048);
      this.uSatellite.material.opacity = polyUnfold * 0.98 * endFade;
    }

    // Update Palm Constellation & Recollection (5.00–9.00 s)
    const cShow = t >= 5.00 && t < 9.00;
    this.constellationGroup.visible = cShow;
    if (cShow) {
      if (!this.firedConstellationCue) {
        this.firedConstellationCue = true;
        [523.25, 587.33, 659.25, 783.99, 880.0].forEach((f, idx) => {
          this.spatialAudio?.playChime(f, [(idx - 2) * 0.2, 1.0, 0.2], 0.28 + idx * 0.04);
        });
        for (const lm of this.landmarks) lm.startPos.copy(this.pinchMidLocal);
      }

      const palmPos = this._getPalmRootPos(this._v0);
      const expandU = smoothstep(5.00, 6.15, t);
      const recolU = t >= 8.20 ? smoothstep(8.20, 8.95, t) : 0;
      const lineAlpha = t < 8.20 ? smoothstep(5.00, 5.45, t) : (1 - smoothstep(8.20, 8.70, t));
      const arcAlpha = t < 8.20 ? smoothstep(5.75, 6.35, t) * 0.38 : (1 - smoothstep(8.20, 8.42, t)) * 0.38;

      for (let i = 0; i < this.landmarks.length; i++) {
        const lm = this.landmarks[i];
        const a = (i * Math.PI) / 3 + (t - 6.6) * 0.16;
        const tx = palmPos.x + 0.90 * Math.cos(a) + (i === 4 ? -0.11 : (i === 5 ? 0.08 : 0));
        const ty = palmPos.y + 0.51 + 0.40 * Math.sin(a) + Math.sin(t * 1.9 + i) * 0.012;
        const tz = palmPos.z + 0.25 + 0.05 * Math.sin(a);

        this._v1.set(tx, ty, tz);
        if (recolU > 0) {
          lm.line.position.lerpVectors(this._v1, palmPos, recolU);
          lm.line.scale.setScalar(Math.max(0.05, 1.0 - recolU * 0.92));
        } else {
          lm.line.position.lerpVectors(lm.startPos, this._v1, expandU);
          lm.line.scale.setScalar(0.18 + expandU * 0.82);
        }
        lm.line.rotation.y = Math.sin(t * 0.85 + i * 1.1) * 0.32;
        lm.line.rotation.x = Math.sin(t * 0.55 + i) * 0.08;
        lm.mat.opacity = lineAlpha * 0.96;
        lm.sparkMat.opacity = recolU > 0
          ? (1 - smoothstep(8.75, 8.98, t)) * 0.95
          : (0.28 + 0.14 * Math.sin(t * 4.0 + i)) * expandU;
      }

      for (let i = 0; i < this.arcLines.length; i++) {
        const al = this.arcLines[i];
        const pA = this.landmarks[i].line.position;
        const pB = this.landmarks[(i + 1) % this.landmarks.length].line.position;
        const attr = al.geometry.getAttribute('position');
        for (let k = 0; k <= 12; k++) {
          const u = k / 12;
          const x = THREE.MathUtils.lerp(pA.x, pB.x, u);
          const y = THREE.MathUtils.lerp(pA.y, pB.y, u) + Math.sin(u * Math.PI) * 0.045;
          const z = THREE.MathUtils.lerp(pA.z, pB.z, u) + Math.sin(u * Math.PI) * 0.02;
          attr.setXYZ(k, x, y, z);
        }
        attr.needsUpdate = true;
        const ld = al.geometry.attributes.lineDistance;
        ld.setX(0, 0);
        for (let k = 1; k <= 12; k++) {
          ld.setX(
            k,
            ld.getX(k - 1) +
              this._v1.fromBufferAttribute(attr, k).distanceTo(this._v2.fromBufferAttribute(attr, k - 1))
          );
        }
        ld.needsUpdate = true;
        this.arcMats[i].opacity = arcAlpha;
      }
    }

    // Update 1992 Silhouette Echo (9.00–11.20 s)
    const eShow = t >= 9.00;
    this.echoGroup.visible = eShow;
    if (eShow) {
      if (!this.firedSilhouetteCue) {
        this.firedSilhouetteCue = true;
        this._buildHandEcho();
        this.spatialAudio?.playChime(261.63, [0, 0.85, 0], 0.95);
        this.spatialAudio?.playChime(392.00, [0, 0.85, 0], 0.95);
        this.spatialAudio?.playChime(523.25, [0, 0.85, 0], 1.10);
      }
      const appear = smoothstep(9.00, 9.42, t);
      const wipeU = this.phase === 'fade' ? smoothstep(10.40, 11.20, t) : 0;
      const wipeY = THREE.MathUtils.lerp(this.echoMaxY + 0.14, this.echoMinY - 0.08, wipeU);
      const fadeOp = this.phase === 'fade' ? (1 - wipeU * 0.65) : 1.0;
      if (this.echoCoreMat && this.echoHaloMat) {
        this.echoCoreMat.uniforms.uOpacity.value = appear * 0.96 * fadeOp;
        this.echoCoreMat.uniforms.uWipeY.value = wipeY;
        this.echoHaloMat.uniforms.uOpacity.value = appear * 0.46 * fadeOp;
        this.echoHaloMat.uniforms.uWipeY.value = wipeY;
      }
    }
  }

  _writeRibbon(geo, history, _hex, threeColor, halfWidth, brightness) {
    const posAttr = geo.getAttribute('position');
    const colAttr = geo.getAttribute('color');
    for (let i = 0; i < TRAIL_SAMPLES; i++) {
      const p = history[i];
      const pPrev = history[Math.max(0, i - 1)];
      const pNext = history[Math.min(TRAIL_SAMPLES - 1, i + 1)];
      this._tan.subVectors(pNext, pPrev);
      if (this._tan.lengthSq() < 1e-10) {
        this._perp.set(1, 0, 0);
      } else {
        this._tan.normalize();
        this._perp.set(-this._tan.y, this._tan.x, 0);
        if (this._perp.lengthSq() < 1e-6) this._perp.set(1, 0, 0);
        else this._perp.normalize();
      }
      const s = i / (TRAIL_SAMPLES - 1);
      const w = halfWidth * Math.pow(1 - s, 1.15);
      const c = Math.pow(1 - s, 2.0) * brightness;
      const v0 = i * 2;
      const v1 = v0 + 1;
      posAttr.setXYZ(v0, p.x + this._perp.x * w, p.y + this._perp.y * w, p.z + this._perp.z * w);
      posAttr.setXYZ(v1, p.x - this._perp.x * w, p.y - this._perp.y * w, p.z - this._perp.z * w);
      colAttr.setXYZ(v0, threeColor.r * c, threeColor.g * c, threeColor.b * c);
      colAttr.setXYZ(v1, threeColor.r * c, threeColor.g * c, threeColor.b * c);
    }
    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;
  }

  cancel(bound, baseHandSim) {
    if (!this.isActive() && !this.root) return false;
    this.dispose(bound, baseHandSim);
    this.onStateChange?.('idle');
    return true;
  }

  dispose(bound = this.bound, baseHandSim = null) {
    if (this.root) {
      this.root.parent?.remove(this.root);
      this.root = null;
    }
    for (const g of this.ownedGeos) g.dispose?.();
    for (const m of this.ownedMats) m.dispose?.();
    for (const t of this.ownedTexs) t.dispose?.();
    this.ownedGeos.clear();
    this.ownedMats.clear();
    this.ownedTexs.clear();

    this.trailsGroup = null;
    this.universeGroup = null;
    this.constellationGroup = null;
    this.echoGroup = null;
    this.anchors = [];
    this.uSeed = null;
    this.uIco = null;
    this.uDodeca = null;
    this.uRings = [];
    this.uStars = null;
    this.uSatellite = null;
    this.landmarks = [];
    this.arcLines = [];
    this.arcMats = [];
    this.echoCoreMat = null;
    this.echoHaloMat = null;
    this.echoUniqueSegs = 0;
    this.palmObj = null;
    this.sim = null;
    this.phase = 'idle';
    this.elapsed = 0;
    this.trailsVisible = false;
    this.pinchGapMeters = 0;
    this.pinchMidErr = 0;
    this.toastHidden = false;
    this.xrPendingOpen = false;
    this.xrHasSeenPinch = false;
    this.xrPinchHold = 0;
    this.xrOpenHold = 0;
    this.xrRearmHold = 0;

    if (bound && baseHandSim) {
      baseHandSim.applyToNodeMap(bound.enhNodes);
      bound.enhancedRoot?.updateWorldMatrix(true, true);
    }
    this.bound = null;

    const btn = document.getElementById('btn-first-touch');
    if (btn) btn.classList.remove('active');
    this.hud?.hideToast?.();
  }

  getDebugState(camera = null, viewportW = 1440, viewportH = 900) {
    const landmarkBounds = [];
    let minCenterSepPx = Infinity;
    let allLandmarksInViewport = false;

    if (this.constellationGroup?.visible && camera && this.landmarks.length > 0) {
      camera.updateMatrixWorld(true);
      this.root?.updateWorldMatrix(true, true);
      const box = new THREE.Box3();
      const corner = new THREE.Vector3();
      const centers = [];
      allLandmarksInViewport = true;

      for (const lm of this.landmarks) {
        lm.line.updateWorldMatrix(true, true);
        box.setFromObject(lm.line);
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (let ix = 0; ix <= 1; ix++) {
          for (let iy = 0; iy <= 1; iy++) {
            for (let iz = 0; iz <= 1; iz++) {
              corner.set(
                ix ? box.max.x : box.min.x,
                iy ? box.max.y : box.min.y,
                iz ? box.max.z : box.min.z
              ).project(camera);
              const sx = (corner.x * 0.5 + 0.5) * viewportW;
              const sy = (-corner.y * 0.5 + 0.5) * viewportH;
              if (sx < minX) minX = sx;
              if (sx > maxX) maxX = sx;
              if (sy < minY) minY = sy;
              if (sy > maxY) maxY = sy;
            }
          }
        }
        const cx = (minX + maxX) * 0.5;
        const cy = (minY + maxY) * 0.5;
        centers.push([cx, cy]);
        const inView = minX >= 0 && maxX <= viewportW && minY >= 0 && maxY <= viewportH;
        if (!inView) allLandmarksInViewport = false;
        landmarkBounds.push({
          id: lm.id,
          minX: Number(minX.toFixed(1)),
          maxX: Number(maxX.toFixed(1)),
          minY: Number(minY.toFixed(1)),
          maxY: Number(maxY.toFixed(1)),
          inView,
        });
      }
      for (let i = 0; i < centers.length; i++) {
        for (let j = i + 1; j < centers.length; j++) {
          const d = Math.hypot(centers[i][0] - centers[j][0], centers[i][1] - centers[j][1]);
          if (d < minCenterSepPx) minCenterSepPx = d;
        }
      }
    }

    let maxTrailHeadError = 0;
    const minTrailSamples = this.anchors.length > 0
      ? Math.min(...this.anchors.map((a) => a.sampleCount))
      : 0;
    if (this.root && this.anchors.length > 0) {
      for (const a of this.anchors) {
        this._v0.copy(a.localTip).applyMatrix4(a.obj.matrixWorld);
        this.root.worldToLocal(this._v0);
        const err = this._v0.distanceTo(a.history[0]);
        if (err > maxTrailHeadError) maxTrailHeadError = err;
      }
    }

    const starCount = this.uStars?.geometry?.getAttribute('position')?.count ?? 0;

    return {
      phase: this.phase,
      elapsed: Number(this.elapsed.toFixed(4)),
      completedCount: this.completedCount,
      rootPresent: Boolean(this.root && this.root.parent),
      anchorCount: this.anchors.length,
      anchorLocalTips: this.anchors.map((a) => ({
        name: a.name,
        tip: [
          Number(a.localTip.x.toFixed(3)),
          Number(a.localTip.y.toFixed(3)),
          Number(a.localTip.z.toFixed(3)),
        ],
      })),
      trailsVisible: Boolean(this.trailsVisible),
      minTrailSamples,
      maxTrailHeadError: Number(maxTrailHeadError.toFixed(6)),
      universeVisible: Boolean(this.universeGroup?.visible),
      ringCount: this.uRings.length,
      polyhedraCount: (this.uIco ? 1 : 0) + (this.uDodeca ? 1 : 0),
      starCount,
      pinchGapMeters: Number(this.pinchGapMeters.toFixed(4)),
      pinchMidErr: Number(this.pinchMidErr.toFixed(6)),
      constellationVisible: Boolean(this.constellationGroup?.visible),
      landmarkIds: this.landmarks.map((l) => l.id),
      landmarkBounds,
      allLandmarksInViewport,
      minCenterSepPx: Number.isFinite(minCenterSepPx) ? Number(minCenterSepPx.toFixed(1)) : 0,
      echoVisible: Boolean(this.echoGroup?.visible),
      echoUniqueSegs: this.echoUniqueSegs,
      ownedGeoCount: this.ownedGeos.size,
      ownedMatCount: this.ownedMats.size,
      ownedTexCount: this.ownedTexs.size,
    };
  }
}
