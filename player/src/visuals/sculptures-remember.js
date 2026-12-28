/**
 * Sprint 43: 1992-94 OGRE & PRISM Sculpture Garden — "The Sculptures Remember Their Making"
 * (0 Meshy credits, zero AI meshes, Enhanced-only procedural layer inside enhancedExtrasGroup).
 * Preserves all 63 GLB meshes, 16 Vr386VM turntable animations, cameras, and Original mode untouched.
 */

import * as THREE from 'three';

const TOTAL_DURATION = 12.80;
const SURVEY_CENTER = new THREE.Vector3(0, 0.012, -0.8);
const SURVEY_RX = 12.2;
const SURVEY_RZ = 5.8;

// Symmetric center-outward arrival times for Vertices (II) & Edges (III) & Faces (IV)
const STAGGER_BY_ID = new Map([
  ['ogre_buoy', 0.00],
  ['ogre_shark2', 0.00],
  ['ogre_cog', 0.00],
  ['ogre_spider', 0.00],
  ['ogre_tiki_2', 0.24],
  ['ogre_kingfish', 0.24],
  ['ogre_sstation', 0.36],
  ['ogre_the_eye', 0.36],
  ['ogre_tiki_1', 0.56],
  ['ogre_genie', 0.56],
  ['ogre_spaceshp', 0.72],
  ['ogre_sword', 0.72],
  ['ogre_chair', 0.92],
  ['ogre_table', 1.00],
  ['ogre_lamp1', 0.92],
  ['ogre_vase', 1.00],
]);

// Symmetric PRISM column pairs (center -> middle -> outer, staggered 160 ms)
const COL_PAIR_DELAY = new Map([
  ['prism_col_3', 0.00], ['prism_col_4', 0.00],
  ['prism_col_2', 0.16], ['prism_col_5', 0.16],
  ['prism_col_1', 0.32], ['prism_col_6', 0.32],
]);

function smoothstep(e0, e1, x) {
  if (e1 <= e0) return x >= e1 ? 1 : 0;
  const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function makeDotTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  g.addColorStop(0.00, 'rgba(255, 248, 224, 1.0)');
  g.addColorStop(0.28, 'rgba(255, 208, 120, 0.92)');
  g.addColorStop(0.65, 'rgba(255, 190, 92, 0.25)');
  g.addColorStop(1.00, 'rgba(255, 180, 72, 0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeContactShadowTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  const img = ctx.createImageData(128, 128);
  const data = img.data;
  for (let y = 0; y < 128; y++) {
    const ny = (y / 127) * 2 - 1;
    for (let x = 0; x < 128; x++) {
      const nx = (x / 127) * 2 - 1;
      // Soft rounded-square plinth footprint falloff
      const qx = Math.max(Math.abs(nx) - 0.56, 0);
      const qy = Math.max(Math.abs(ny) - 0.56, 0);
      const d = Math.hypot(qx, qy) / 0.44;
      const a = Math.max(0, 1 - smoothstep(0.0, 1.0, d));
      const idx = (y * 128 + x) * 4;
      data[idx] = 28;
      data[idx + 1] = 22;
      data[idx + 2] = 30;
      data[idx + 3] = Math.round(a * a * 255);
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeGoldPoolTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
  g.addColorStop(0.00, 'rgba(245, 185, 104, 0.55)');
  g.addColorStop(0.50, 'rgba(245, 185, 104, 0.22)');
  g.addColorStop(1.00, 'rgba(245, 185, 104, 0.00)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeEllipsePts(rx, rz, segs = 96, y = 0) {
  const arr = new Float32Array((segs + 1) * 3);
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    arr[i * 3] = Math.cos(a) * rx;
    arr[i * 3 + 1] = y;
    arr[i * 3 + 2] = Math.sin(a) * rz;
  }
  return arr;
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
  out.set('#F5B968');
  return out;
}

function extractSculptureData(sourceNode) {
  sourceNode.updateWorldMatrix(true, true);
  const invPlacement = new THREE.Matrix4().copy(sourceNode.matrixWorld).invert();
  const childMat = new THREE.Matrix4();
  const vTmp = new THREE.Vector3();
  const cTmp = new THREE.Color();

  const posMap = new Map();
  const uniquePositions = [];
  const edgeSet = new Set();
  const edges = [];
  const tris = [];
  let primitiveMeshes = 0;
  let vertRecords = 0;
  let minY = Infinity;
  let maxY = -Infinity;

  const keyOf = (vec) => `${Math.round(vec.x * 1e5)},${Math.round(vec.y * 1e5)},${Math.round(vec.z * 1e5)}`;

  sourceNode.traverse((obj) => {
    if (!obj.isMesh || !obj.geometry) return;
    primitiveMeshes += 1;
    childMat.multiplyMatrices(invPlacement, obj.matrixWorld);
    const pos = obj.geometry.getAttribute('position');
    if (!pos) return;
    const idx = obj.geometry.getIndex();
    vertRecords += pos.count;
    const triCount = idx ? Math.floor(idx.count / 3) : Math.floor(pos.count / 3);
    const col = readRecoveredColor(Array.isArray(obj.material) ? obj.material[0] : obj.material, cTmp);
    const cr = col.r;
    const cg = col.g;
    const cb = col.b;

    const localIndices = new Array(pos.count);
    for (let vi = 0; vi < pos.count; vi++) {
      vTmp.fromBufferAttribute(pos, vi).applyMatrix4(childMat);
      if (vTmp.y < minY) minY = vTmp.y;
      if (vTmp.y > maxY) maxY = vTmp.y;
      const k = keyOf(vTmp);
      let uIdx = posMap.get(k);
      if (uIdx === undefined) {
        uIdx = uniquePositions.length;
        posMap.set(k, uIdx);
        uniquePositions.push([vTmp.x, vTmp.y, vTmp.z]);
      }
      localIndices[vi] = uIdx;
    }

    for (let t = 0; t < triCount; t++) {
      const aRaw = idx ? idx.getX(t * 3) : t * 3;
      const bRaw = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
      const cRaw = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
      const ia = localIndices[aRaw];
      const ib = localIndices[bRaw];
      const ic = localIndices[cRaw];

      const pa = uniquePositions[ia];
      const pb = uniquePositions[ib];
      const pc = uniquePositions[ic];
      tris.push({
        pa, pb, pc,
        r: cr, g: cg, b: cb,
        cy: (pa[1] + pb[1] + pc[1]) / 3,
      });

      for (const [u, w] of [[ia, ib], [ib, ic], [ic, ia]]) {
        if (u === w) continue;
        const ek = u < w ? `${u}_${w}` : `${w}_${u}`;
        if (!edgeSet.has(ek)) {
          edgeSet.add(ek);
          const pu = uniquePositions[u];
          const pw = uniquePositions[w];
          edges.push({ pu, pw, my: (pu[1] + pw[1]) * 0.5 });
        }
      }
    }
  });

  // Sort for deterministic upward local-height reveal via setDrawRange()
  uniquePositions.sort((a, b) => a[1] - b[1] || a[0] - b[0] || a[2] - b[2]);
  edges.sort((a, b) => a.my - b.my);
  tris.sort((a, b) => a.cy - b.cy);

  const ptArr = new Float32Array(uniquePositions.length * 3);
  for (let i = 0; i < uniquePositions.length; i++) {
    ptArr[i * 3] = uniquePositions[i][0];
    ptArr[i * 3 + 1] = uniquePositions[i][1];
    ptArr[i * 3 + 2] = uniquePositions[i][2];
  }

  const edgeArr = new Float32Array(edges.length * 6);
  for (let i = 0; i < edges.length; i++) {
    const e = edges[i];
    edgeArr[i * 6] = e.pu[0];
    edgeArr[i * 6 + 1] = e.pu[1];
    edgeArr[i * 6 + 2] = e.pu[2];
    edgeArr[i * 6 + 3] = e.pw[0];
    edgeArr[i * 6 + 4] = e.pw[1];
    edgeArr[i * 6 + 5] = e.pw[2];
  }

  const facePosArr = new Float32Array(tris.length * 9);
  const faceColArr = new Float32Array(tris.length * 9);
  for (let i = 0; i < tris.length; i++) {
    const tr = tris[i];
    const o = i * 9;
    facePosArr[o] = tr.pa[0]; facePosArr[o + 1] = tr.pa[1]; facePosArr[o + 2] = tr.pa[2];
    facePosArr[o + 3] = tr.pb[0]; facePosArr[o + 4] = tr.pb[1]; facePosArr[o + 5] = tr.pb[2];
    facePosArr[o + 6] = tr.pc[0]; facePosArr[o + 7] = tr.pc[1]; facePosArr[o + 8] = tr.pc[2];
    faceColArr[o] = tr.r; faceColArr[o + 1] = tr.g; faceColArr[o + 2] = tr.b;
    faceColArr[o + 3] = tr.r; faceColArr[o + 4] = tr.g; faceColArr[o + 5] = tr.b;
    faceColArr[o + 6] = tr.r; faceColArr[o + 7] = tr.g; faceColArr[o + 8] = tr.b;
  }

  return {
    primitiveMeshes,
    vertRecords,
    pointCount: uniquePositions.length,
    edgeCount: edges.length,
    faceCount: tris.length,
    minY: Number.isFinite(minY) ? minY : 0,
    maxY: Number.isFinite(maxY) ? maxY : 1,
    ptArr,
    edgeArr,
    facePosArr,
    faceColArr,
  };
}

export class SculpturesRememberController {
  constructor({ hud, onStateChange, onShowcaseComplete } = {}) {
    this.hud = hud;
    this.onStateChange = onStateChange;
    this.onShowcaseComplete = onShowcaseComplete;

    this.bound = null;
    this.topo = null;
    this.root = null;
    this.phase = 'idle'; // idle | survey | vertices | edges | faces | exhibition
    this.elapsed = 0;
    this.completedCount = 0;
    this.polishUnlocked = false;
    this.disposals = 0;
    this.duplicateDisposals = 0;
    this.disposedResources = new WeakSet();

    // Deduplicated transient GPU ownership
    this.ownedGeos = new Set();
    this.ownedMats = new Set();
    this.ownedTexs = new Set();
    this.ownedInstances = new Set();

    // Persistent Enhanced-only courtyard polish (unlocked after first natural completion)
    this.polishGroup = null;
    this.polishResources = [];
    this.polishShadowInst = null;
    this.polishRimLines = null;

    // Animated transient refs
    this.surveyEllipse = null;
    this.surveyEllipseMat = null;
    this.returnEllipse = null;
    this.returnEllipseMat = null;
    this.colEffects = [];
    this.lintelParts = [];
    this.porticoGrid = null;
    this.porticoGridMat = null;
    this.followers = [];
    this.plinthEffects = [];

    this._invRoot = new THREE.Matrix4();
    this._p0 = new THREE.Vector3();
    this._q0 = new THREE.Quaternion();
    this._s0 = new THREE.Vector3();
    this._m0 = new THREE.Matrix4();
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
    this.polishUnlocked = false;
    if (!bound?.enhancedRoot) return;

    bound.enhancedRoot.updateMatrixWorld(true);
    let meshCount = 0;
    let totalVerts = 0;
    let totalTris = 0;
    const columns = [];
    let lintel = null;
    const plinths = [];

    const box = new THREE.Box3();
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();

    bound.enhancedRoot.traverse((obj) => {
      if (obj.isMesh && obj.geometry) {
        meshCount += 1;
        const pos = obj.geometry.getAttribute('position');
        const idx = obj.geometry.getIndex();
        totalVerts += pos ? pos.count : 0;
        totalTris += idx ? Math.floor(idx.count / 3) : Math.floor((pos?.count ?? 0) / 3);
      }
      if (/^prism_col_\d+$/.test(obj.name)) {
        box.setFromObject(obj);
        box.getCenter(center);
        box.getSize(size);
        columns.push({
          name: obj.name,
          node: obj,
          x: center.x,
          z: center.z,
          minY: box.min.y,
          maxY: box.max.y,
          w: size.x,
          d: size.z,
          delay: COL_PAIR_DELAY.get(obj.name) ?? 0.32,
        });
      } else if (obj.name === 'prism_lintel') {
        box.setFromObject(obj);
        box.getCenter(center);
        box.getSize(size);
        lintel = {
          node: obj,
          cx: center.x, cy: center.y, cz: center.z,
          w: size.x, h: size.y, d: size.z,
        };
      } else if (/^(plinth|domestic_plinth)_\d+$/.test(obj.name)) {
        box.setFromObject(obj);
        box.getCenter(center);
        box.getSize(size);
        const isDomestic = obj.name.startsWith('domestic_');
        plinths.push({
          name: obj.name,
          node: obj,
          x: center.x,
          z: center.z,
          minY: box.min.y,
          topY: box.max.y,
          w: size.x,
          d: size.z,
          isDomestic,
          dist: Math.hypot(center.x, center.z + 1.5),
        });
      }
    });

    columns.sort((a, b) => a.x - b.x);
    plinths.sort((a, b) => a.dist - b.dist || a.name.localeCompare(b.name));

    // Resolve the exact 16 #turntable placements from sceneData.animations
    const animIds = [];
    const anims = bound.sceneData?.animations ?? [];
    for (const a of anims) {
      if (typeof a?.id === 'string' && a.id.endsWith('#turntable')) {
        animIds.push(a.id.slice(0, -'#turntable'.length));
      }
    }

    const sculptures = [];
    let scMeshes = 0;
    let scVertRecords = 0;
    let totalPoints = 0;
    let totalEdges = 0;
    let totalFaces = 0;

    for (const id of animIds) {
      const node = bound.enhNodes?.get(id) ?? bound.enhancedRoot.getObjectByName(id);
      if (!node) continue;
      const data = extractSculptureData(node);
      scMeshes += data.primitiveMeshes;
      scVertRecords += data.vertRecords;
      totalPoints += data.pointCount;
      totalEdges += data.edgeCount;
      totalFaces += data.faceCount;
      sculptures.push({
        id,
        node,
        stagger: STAGGER_BY_ID.get(id) ?? 0.45,
        data,
      });
    }

    const valid = meshCount === 63
      && totalVerts === 11076
      && totalTris === 3764
      && sculptures.length === 16
      && scMeshes === 39
      && totalPoints === 1821
      && totalEdges === 4671
      && totalFaces === 3092
      && columns.length === 6
      && Boolean(lintel)
      && plinths.length === 16;

    this.topo = {
      valid,
      meshCount,
      totalVerts,
      totalTris,
      sculptureCount: sculptures.length,
      scMeshes,
      scVertRecords,
      pointCount: totalPoints,
      edgeCount: totalEdges,
      faceCount: totalFaces,
      columns,
      lintel,
      plinths,
      sculptures,
    };

    if (valid) this._buildPersistentPolish(bound);
  }

  /** Persistent contact shadows + fine champagne plinth rims (shown only after first natural completion). */
  _buildPersistentPolish(bound) {
    this._disposePersistentPolish();
    const grp = new THREE.Group();
    grp.name = 'OgreCourtyardPolish';
    grp.visible = false;
    bound.enhancedExtrasGroup.add(grp);
    this.polishGroup = grp;

    const shadowTex = makeContactShadowTex();
    const shadowGeo = new THREE.PlaneGeometry(1.85, 1.85);
    shadowGeo.rotateX(-Math.PI * 0.5);
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      depthTest: true,
    });
    const inst = new THREE.InstancedMesh(shadowGeo, shadowMat, this.topo.plinths.length);
    inst.frustumCulled = false;
    inst.renderOrder = 1;
    this.topo.plinths.forEach((p, idx) => {
      this._m0.makeTranslation(p.x, 0.008, p.z);
      inst.setMatrixAt(idx, this._m0);
    });
    inst.instanceMatrix.needsUpdate = true;
    grp.add(inst);
    this.polishShadowInst = inst;

    const rimPts = [];
    for (const p of this.topo.plinths) {
      const hw = p.w * 0.5 + 0.005;
      const hd = p.d * 0.5 + 0.005;
      const y = p.topY + 0.004;
      rimPts.push(
        p.x - hw, y, p.z - hd, p.x + hw, y, p.z - hd,
        p.x + hw, y, p.z - hd, p.x + hw, y, p.z + hd,
        p.x + hw, y, p.z + hd, p.x - hw, y, p.z + hd,
        p.x - hw, y, p.z + hd, p.x - hw, y, p.z - hd
      );
    }
    const rimGeo = new THREE.BufferGeometry();
    rimGeo.setAttribute('position', new THREE.Float32BufferAttribute(rimPts, 3));
    const rimMat = new THREE.LineBasicMaterial({
      color: '#FFF0CA',
      transparent: true,
      opacity: 0.09,
      depthTest: true,
      depthWrite: false,
    });
    const rimLines = new THREE.LineSegments(rimGeo, rimMat);
    grp.add(rimLines);
    this.polishRimLines = rimLines;

    this.polishResources = [inst, shadowGeo, shadowMat, shadowTex, rimGeo, rimMat];
  }

  _disposePersistentPolish() {
    if (this.polishGroup) {
      this.polishGroup.parent?.remove(this.polishGroup);
      this.polishGroup = null;
    }
    for (const r of this.polishResources) this._disposeOnce(r);
    this.polishResources = [];
    this.polishShadowInst = null;
    this.polishRimLines = null;
  }

  syncPersistentPolish(allowed) {
    if (!this.polishGroup) return;
    this.polishGroup.visible = Boolean(allowed && this.polishUnlocked && !this.isActive());
  }

  trigger() {
    if (!this.bound || !this.topo?.valid) return false;
    if (this.isActive()) {
      this.cancel();
      return true;
    }

    this._disposeTransient();
    const root = new THREE.Group();
    root.name = 'SculpturesRememberRoot';
    this.bound.enhancedExtrasGroup.add(root);
    this.root = root;

    const dotTex = this._regT(makeDotTex());
    const goldPoolTex = this._regT(makeGoldPoolTex());

    this._buildSurvey(root);
    this._buildSculptureOverlays(root, dotTex);
    this._buildExhibition(root, goldPoolTex);

    this.phase = 'survey';
    this.elapsed = 0;
    if (this.polishGroup) this.polishGroup.visible = false;
    this.syncTransforms();

    const btn = document.getElementById('btn-ogre-make');
    if (btn) btn.classList.add('active');
    this.hud?.hideToast?.();
    this.onStateChange?.('survey');
    return true;
  }

  _buildSurvey(root) {
    const g = new THREE.Group();
    g.name = 'Survey';
    root.add(g);

    // Expanding elliptical courtyard survey line
    const eGeo = this._regG(new THREE.BufferGeometry());
    eGeo.setAttribute('position', new THREE.BufferAttribute(makeEllipsePts(SURVEY_RX, SURVEY_RZ, 96, 0), 3));
    this.surveyEllipseMat = this._regM(new THREE.LineBasicMaterial({
      color: '#83E5F5',
      transparent: true,
      opacity: 0,
      depthTest: true,
      depthWrite: false,
    }));
    this.surveyEllipse = new THREE.Line(eGeo, this.surveyEllipseMat);
    this.surveyEllipse.position.copy(SURVEY_CENTER);
    g.add(this.surveyEllipse);

    // Returning sunset-gold survey line for Phase V (Exhibition)
    this.returnEllipseMat = this._regM(new THREE.LineBasicMaterial({
      color: '#F5B968',
      transparent: true,
      opacity: 0,
      depthTest: true,
      depthWrite: false,
    }));
    this.returnEllipse = new THREE.Line(eGeo, this.returnEllipseMat);
    this.returnEllipse.position.set(SURVEY_CENTER.x, SURVEY_CENTER.y + 0.004, SURVEY_CENTER.z);
    g.add(this.returnEllipse);

    // 6 fluted PRISM column drafting outlines + 0.25m cyan / 1.0m ivory measurement ticks
    this.colEffects = [];
    for (const col of this.topo.columns) {
      const colPts = [];
      const colNode = col.node;
      colNode.updateWorldMatrix(true, true);
      const colMesh = [];
      colNode.traverse((o) => { if (o.isMesh && o.geometry) colMesh.push(o); });
      const matEdge = this._regM(new THREE.LineBasicMaterial({
        color: '#83E5F5',
        transparent: true,
        opacity: 0,
        depthTest: true,
        depthWrite: false,
      }));
      const colSegs = [];
      this.root.updateWorldMatrix(true, false);
      const invRootSurvey = this._invRoot.copy(this.root.matrixWorld).invert();
      const vA = new THREE.Vector3();
      const vB = new THREE.Vector3();
      for (const m of colMesh) {
        const eg = new THREE.EdgesGeometry(m.geometry, 18);
        const pos = eg.getAttribute('position');
        const arr = [];
        for (let i = 0; i < pos.count; i += 2) {
          vA.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld).applyMatrix4(invRootSurvey);
          vB.fromBufferAttribute(pos, i + 1).applyMatrix4(m.matrixWorld).applyMatrix4(invRootSurvey);
          arr.push({ a: vA.clone(), b: vB.clone(), my: (vA.y + vB.y) * 0.5 });
        }
        eg.dispose();
        arr.sort((u, w) => u.my - w.my);
        for (let i = 0; i < arr.length; i++) {
          colPts.push(arr[i].a.x, arr[i].a.y, arr[i].a.z, arr[i].b.x, arr[i].b.y, arr[i].b.z);
        }
      }
      const lineGeo = this._regG(new THREE.BufferGeometry());
      lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(colPts, 3));
      const line = new THREE.LineSegments(lineGeo, matEdge);
      g.add(line);
      colSegs.push(line);

      // Horizontal measurement ticks every 0.25m (ivory at whole meters)
      const qPts = [];
      const mPts = [];
      const hw = col.w * 0.5 + 0.04;
      const zFront = col.z + col.d * 0.5 + 0.03;
      const steps = Math.floor((col.maxY - col.minY) / 0.25 + 0.01);
      for (let s = 0; s <= steps; s++) {
        const y = col.minY + s * 0.25;
        const isWhole = s % 4 === 0;
        const tickHalf = isWhole ? 0.14 : 0.065;
        const target = isWhole ? mPts : qPts;
        target.push(col.x - hw - tickHalf, y, zFront, col.x - hw + tickHalf * 0.4, y, zFront);
        target.push(col.x + hw - tickHalf * 0.4, y, zFront, col.x + hw + tickHalf, y, zFront);
      }
      const qGeo = this._regG(new THREE.BufferGeometry());
      qGeo.setAttribute('position', new THREE.Float32BufferAttribute(qPts, 3));
      const qMat = this._regM(new THREE.LineBasicMaterial({ color: '#83E5F5', transparent: true, opacity: 0, depthWrite: false }));
      const mGeo = this._regG(new THREE.BufferGeometry());
      mGeo.setAttribute('position', new THREE.Float32BufferAttribute(mPts, 3));
      const mMat = this._regM(new THREE.LineBasicMaterial({ color: '#FFF0CA', transparent: true, opacity: 0, depthWrite: false }));
      g.add(new THREE.LineSegments(qGeo, qMat), new THREE.LineSegments(mGeo, mMat));

      this.colEffects.push({
        col,
        line,
        lineGeo,
        lineMat: matEdge,
        vertCount: colPts.length / 3,
        qMat,
        mMat,
      });
    }

    // 17m PRISM lintel drawing outward from midpoint + faint 0.5m architectural grid behind portico
    const L = this.topo.lintel;
    this.lintelParts = [];
    const lintelMat = this._regM(new THREE.LineBasicMaterial({
      color: '#FFF0CA',
      transparent: true,
      opacity: 0,
      depthWrite: false,
    }));
    const lBox = new THREE.BoxGeometry(L.w + 0.04, L.h + 0.04, L.d + 0.04);
    const lEdges = this._regG(new THREE.EdgesGeometry(lBox));
    lBox.dispose();
    const lLine = new THREE.LineSegments(lEdges, lintelMat);
    lLine.position.set(L.cx, L.cy, L.cz);
    g.add(lLine);
    this.lintelParts.push({ mesh: lLine, mat: lintelMat });

    const gridPts = [];
    const gZ = L.cz - 0.72;
    for (let x = -9.0; x <= 9.01; x += 0.5) {
      gridPts.push(x, 0.02, gZ, x, 5.9, gZ);
    }
    for (let y = 0.02; y <= 5.91; y += 0.5) {
      gridPts.push(-9.0, y, gZ, 9.0, y, gZ);
    }
    const gridGeo = this._regG(new THREE.BufferGeometry());
    gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
    this.porticoGridMat = this._regM(new THREE.LineBasicMaterial({
      color: '#83E5F5',
      transparent: true,
      opacity: 0,
      depthWrite: false,
    }));
    this.porticoGrid = new THREE.LineSegments(gridGeo, this.porticoGridMat);
    g.add(this.porticoGrid);
  }

  _buildSculptureOverlays(root, dotTex) {
    const g = new THREE.Group();
    g.name = 'Sculptures';
    root.add(g);
    this.followers = [];

    for (const sc of this.topo.sculptures) {
      const carrier = new THREE.Group();
      carrier.name = `Carrier_${sc.id}`;
      carrier.matrixAutoUpdate = false;
      g.add(carrier);

      const d = sc.data;
      const ptGeo = this._regG(new THREE.BufferGeometry());
      ptGeo.setAttribute('position', new THREE.BufferAttribute(d.ptArr, 3));
      const ptMat = this._regM(new THREE.PointsMaterial({
        map: dotTex,
        size: 0.118,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
      }));
      const points = new THREE.Points(ptGeo, ptMat);
      points.renderOrder = 4;

      const edgeGeo = this._regG(new THREE.BufferGeometry());
      edgeGeo.setAttribute('position', new THREE.BufferAttribute(d.edgeArr, 3));
      const edgeMat = this._regM(new THREE.LineBasicMaterial({
        color: '#83E5F5',
        transparent: true,
        opacity: 0,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
      }));
      const edges = new THREE.LineSegments(edgeGeo, edgeMat);
      edges.renderOrder = 3;

      const seamMat = this._regM(new THREE.LineBasicMaterial({
        color: '#FFF0CA',
        transparent: true,
        opacity: 0,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
      }));
      const seams = new THREE.LineSegments(edgeGeo, seamMat);
      seams.renderOrder = 5;

      const faceGeo = this._regG(new THREE.BufferGeometry());
      faceGeo.setAttribute('position', new THREE.BufferAttribute(d.facePosArr, 3));
      faceGeo.setAttribute('color', new THREE.BufferAttribute(d.faceColArr, 3));
      const faceMat = this._regM(new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0,
        depthTest: true,
        depthWrite: false,
        side: THREE.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      }));
      const faces = new THREE.Mesh(faceGeo, faceMat);
      faces.renderOrder = 2;

      carrier.add(faces, edges, seams, points);

      this.followers.push({
        id: sc.id,
        source: sc.node,
        carrier,
        stagger: sc.stagger,
        pointCount: d.pointCount,
        edgeCount: d.edgeCount,
        faceCount: d.faceCount,
        ptGeo, ptMat, points,
        edgeGeo, edgeMat, edges,
        seamMat, seams,
        faceGeo, faceMat, faces,
      });
    }
  }

  _buildExhibition(root, goldPoolTex) {
    const g = new THREE.Group();
    g.name = 'Exhibition';
    root.add(g);
    this.plinthEffects = [];

    const poolGeo = this._regG(new THREE.PlaneGeometry(2.75, 2.75));
    poolGeo.rotateX(-Math.PI * 0.5);

    const n = this.topo.plinths.length;
    for (let i = 0; i < n; i++) {
      const p = this.topo.plinths[i];
      const hw = p.w * 0.5 + 0.015;
      const hd = p.d * 0.5 + 0.015;
      const hw2 = p.w * 0.5 + 0.055;
      const hd2 = p.d * 0.5 + 0.055;
      const y = p.topY + 0.009;
      const y2 = p.topY + 0.011;
      const perimPts = new Float32Array([
        p.x - hw, y, p.z - hd,
        p.x + hw, y, p.z - hd,
        p.x + hw, y, p.z - hd,
        p.x + hw, y, p.z + hd,
        p.x + hw, y, p.z + hd,
        p.x - hw, y, p.z + hd,
        p.x - hw, y, p.z + hd,
        p.x - hw, y, p.z - hd,
        // Outer luminous golden breath ring
        p.x - hw2, y2, p.z - hd2,
        p.x + hw2, y2, p.z - hd2,
        p.x + hw2, y2, p.z - hd2,
        p.x + hw2, y2, p.z + hd2,
        p.x + hw2, y2, p.z + hd2,
        p.x - hw2, y2, p.z + hd2,
        p.x - hw2, y2, p.z + hd2,
        p.x - hw2, y2, p.z - hd2,
      ]);
      const pGeo = this._regG(new THREE.BufferGeometry());
      pGeo.setAttribute('position', new THREE.BufferAttribute(perimPts, 3));
      const pMat = this._regM(new THREE.LineBasicMaterial({
        color: '#F5B968',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        toneMapped: false,
      }));
      const perim = new THREE.LineSegments(pGeo, pMat);
      g.add(perim);

      const poolMat = this._regM(new THREE.MeshBasicMaterial({
        map: goldPoolTex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }));
      const pool = new THREE.Mesh(poolGeo, poolMat);
      pool.position.set(p.x, 0.010, p.z);
      g.add(pool);

      this.plinthEffects.push({
        p,
        delay: (i / Math.max(1, n - 1)) * 0.62,
        perim,
        pMat,
        pool,
        poolMat,
      });
    }
  }

  /** Cheap zero-allocation Matrix4 carrier sync after applyVmToVisuals(). */
  syncTransforms() {
    if (!this.root || !this.bound?.enhancedRoot || this.followers.length === 0) return;
    this.bound.enhancedRoot.updateWorldMatrix(true, true);
    this.root.updateWorldMatrix(true, false);
    this._invRoot.copy(this.root.matrixWorld).invert();
    for (let i = 0; i < this.followers.length; i++) {
      const f = this.followers[i];
      f.carrier.matrix.multiplyMatrices(this._invRoot, f.source.matrixWorld);
      f.carrier.matrixWorldNeedsUpdate = true;
    }
  }

  step(dt, eligible = true) {
    if (!eligible) {
      if (this.isActive()) this.cancel();
      this.syncPersistentPolish(false);
      return;
    }
    if (!this.isActive()) {
      this.syncPersistentPolish(true);
      return;
    }

    this.elapsed += Math.max(0, dt);
    const t = this.elapsed;

    const prevPhase = this.phase;
    if (t < 2.40) this.phase = 'survey';
    else if (t < 4.80) this.phase = 'vertices';
    else if (t < 7.40) this.phase = 'edges';
    else if (t < 9.60) this.phase = 'faces';
    else if (t < TOTAL_DURATION) this.phase = 'exhibition';
    else {
      this.completedCount += 1;
      this.onShowcaseComplete?.('ogre_gallery');
      this.polishUnlocked = true;
      this._disposeTransient();
      this.syncPersistentPolish(true);
      this.onStateChange?.('idle');
      return;
    }
    if (this.phase !== prevPhase) this.onStateChange?.(this.phase);

    this._applyVisuals(t);
    this.syncTransforms();
  }

  _applyVisuals(t) {
    // I — Survey (0.00-2.40, fades through 3.20)
    const surveyExpand = smoothstep(0.00, 0.65, t);
    const surveyFade = 1 - smoothstep(2.40, 3.20, t);
    if (this.surveyEllipse && this.surveyEllipseMat) {
      const sc = Math.max(0.001, surveyExpand);
      this.surveyEllipse.scale.set(sc, 1, sc);
      this.surveyEllipseMat.opacity = 0.85 * surveyExpand * surveyFade;
      this.surveyEllipse.visible = this.surveyEllipseMat.opacity > 0.005;
    }

    for (const ce of this.colEffects) {
      const delay = ce.col.delay ?? 0;
      const p = smoothstep(0.35 + delay, 1.33 + delay, t);
      const tickP = smoothstep(0.80 + delay * 0.6, 1.95, t);
      ce.lineGeo.setDrawRange(0, Math.floor(ce.vertCount * p));
      ce.lineMat.opacity = 0.96 * surveyFade * (p > 0 ? 1 : 0);
      ce.line.visible = ce.lineMat.opacity > 0.005;
      ce.qMat.opacity = 0.72 * tickP * surveyFade;
      ce.mMat.opacity = 0.95 * tickP * surveyFade;
    }

    const lintelP = smoothstep(1.35, 2.20, t);
    for (const lp of this.lintelParts) {
      lp.mesh.scale.set(Math.max(0.001, lintelP), 1, 1);
      lp.mat.opacity = 0.95 * (lintelP > 0 ? 1 : 0) * surveyFade;
      lp.mesh.visible = lp.mat.opacity > 0.005;
    }
    if (this.porticoGrid && this.porticoGridMat) {
      const gP = smoothstep(1.35, 2.20, t);
      this.porticoGridMat.opacity = 0.34 * gP * surveyFade;
      this.porticoGrid.visible = this.porticoGridMat.opacity > 0.005;
    }

    // II — Vertices (2.40-4.80), III — Edges (4.80-7.40), IV — Faces (7.40-9.60, settles 11.00)
    const ptDimTo35 = 1 - 0.65 * smoothstep(4.80, 6.25, t);
    const ptFinalFade = 1 - smoothstep(8.20, 9.75, t);
    const edgeFade = 1 - smoothstep(8.30, 9.85, t);
    const faceFade = 1 - smoothstep(9.40, 11.00, t);

    for (const f of this.followers) {
      const vp = smoothstep(2.40 + f.stagger * 0.72, 3.15 + f.stagger * 0.72, t);
      const ptCount = Math.floor(f.pointCount * vp);
      f.ptGeo.setDrawRange(0, ptCount);
      f.ptMat.opacity = 0.95 * vp * ptDimTo35 * ptFinalFade;
      f.points.visible = f.ptMat.opacity > 0.005 && ptCount > 0;

      const ep = smoothstep(4.80 + f.stagger * 0.36, 5.89 + f.stagger * 0.36, t);
      const edgeVerts = Math.floor(f.edgeCount * ep) * 2;
      f.edgeGeo.setDrawRange(0, edgeVerts);
      f.edgeMat.opacity = 0.88 * (ep > 0 ? 1 : 0) * edgeFade;
      f.edges.visible = f.edgeMat.opacity > 0.005 && edgeVerts > 0;

      const fp = smoothstep(7.40 + f.stagger * 0.35, 8.30 + f.stagger * 0.35, t);
      const faceVerts = Math.floor(f.faceCount * fp) * 3;
      f.faceGeo.setDrawRange(0, faceVerts);
      f.faceMat.opacity = 0.42 * fp * faceFade;
      f.faces.visible = f.faceMat.opacity > 0.005 && faceVerts > 0;

      f.seamMat.opacity = 0.48 * fp * faceFade;
      f.seams.visible = f.seamMat.opacity > 0.005 && edgeVerts > 0;
    }

    // V — Exhibition (9.60-12.80)
    const exhFade = 1 - smoothstep(12.05, TOTAL_DURATION, t);
    const sharedBreath = smoothstep(10.05, 10.60, t) * (1 - smoothstep(10.95, 11.55, t));
    for (const pe of this.plinthEffects) {
      const wake = smoothstep(9.60 + pe.delay, 9.93 + pe.delay, t);
      pe.pMat.opacity = (0.72 * wake + 0.28 * sharedBreath) * exhFade;
      pe.perim.visible = pe.pMat.opacity > 0.005;
      pe.poolMat.opacity = (0.42 * wake + 0.56 * sharedBreath) * exhFade;
      pe.pool.visible = pe.poolMat.opacity > 0.005;
    }

    if (this.returnEllipse && this.returnEllipseMat) {
      const retIn = smoothstep(11.15, 11.55, t);
      const retShrink = 1 - 0.82 * smoothstep(11.35, 12.35, t);
      const retOut = 1 - smoothstep(12.25, TOTAL_DURATION, t);
      this.returnEllipse.scale.set(retShrink, 1, retShrink);
      this.returnEllipseMat.opacity = 0.72 * retIn * retOut;
      this.returnEllipse.visible = this.returnEllipseMat.opacity > 0.005;
    }
  }

  cancel(allowPolish = false) {
    if (!this.isActive() && !this.root) return false;
    this._disposeTransient();
    this.syncPersistentPolish(allowPolish);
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

    this.surveyEllipse = null;
    this.surveyEllipseMat = null;
    this.returnEllipse = null;
    this.returnEllipseMat = null;
    this.colEffects = [];
    this.lintelParts = [];
    this.porticoGrid = null;
    this.porticoGridMat = null;
    this.followers = [];
    this.plinthEffects = [];
    this.phase = 'idle';
    this.elapsed = 0;

    const btn = document.getElementById('btn-ogre-make');
    if (btn) btn.classList.remove('active');
  }

  dispose() {
    this._disposeTransient();
    this._disposePersistentPolish();
    this.bound = null;
    this.topo = null;
  }

  /** Sample maximum world-space position & quat error between each carrier and its live VM source. */
  _measureSyncError() {
    if (this.followers.length === 0) return 0;
    this.bound?.enhancedRoot?.updateMatrixWorld(true);
    this.root?.updateMatrixWorld(true);
    const pSrc = new THREE.Vector3();
    const pDst = new THREE.Vector3();
    const qSrc = new THREE.Quaternion();
    const qDst = new THREE.Quaternion();
    let maxErr = 0;
    for (const f of this.followers) {
      f.source.getWorldPosition(pSrc);
      f.carrier.getWorldPosition(pDst);
      f.source.getWorldQuaternion(qSrc);
      f.carrier.getWorldQuaternion(qDst);
      maxErr = Math.max(maxErr, pSrc.distanceTo(pDst), 1 - Math.abs(qSrc.dot(qDst)));
    }
    return maxErr;
  }

  getDebugState() {
    const visiblePts = this.followers.reduce((s, f) => s + (f.points.visible ? f.ptGeo.drawRange.count : 0), 0);
    const visibleEdges = this.followers.reduce((s, f) => s + (f.edges.visible ? Math.floor(f.edgeGeo.drawRange.count / 2) : 0), 0);
    const visibleFaces = this.followers.reduce((s, f) => s + (f.faces.visible ? Math.floor(f.faceGeo.drawRange.count / 3) : 0), 0);
    const activePlinths = this.plinthEffects.filter((pe) => pe.perim.visible).length;
    const activeCols = this.colEffects.filter((ce) => ce.line.visible).length;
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
      sculptureCount: this.topo?.sculptureCount ?? 0,
      scMeshes: this.topo?.scMeshes ?? 0,
      pointCount: this.topo?.pointCount ?? 0,
      edgeCount: this.topo?.edgeCount ?? 0,
      faceCount: this.topo?.faceCount ?? 0,
      columnCount: this.topo?.columns?.length ?? 0,
      hasLintel: Boolean(this.topo?.lintel),
      plinthCount: this.topo?.plinths?.length ?? 0,
      activeColumns: activeCols,
      visiblePoints: visiblePts,
      visibleEdges,
      visibleFaces,
      activePlinths,
      maxSyncErr: Number(this._measureSyncError().toFixed(7)),
      ownedGeos: this.ownedGeos.size,
      ownedMats: this.ownedMats.size,
      ownedTexs: this.ownedTexs.size,
      ownedInstances: this.ownedInstances.size,
      disposals: this.disposals,
      duplicateDisposals: this.duplicateDisposals,
      turntableQuats: (this.topo?.sculptures ?? []).map((sc) => sc.node.quaternion.toArray()),
    };
  }
}
