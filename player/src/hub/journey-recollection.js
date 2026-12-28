/**
 * Sprint 45: "The Museum Remembers Your Journey" — Festival Hub Recollect (R)
 * (0 Meshy credits, zero AI meshes, zero extra GLB fetches, zero portal mutations).
 * Assembles up to 13 selectable source-derived miniature architectural memories in a tilted
 * perspective-compensated 3D crown around the Archival Astrolabe (0, 0, -2.2) in personal completion order.
 */

import * as THREE from 'three';

const ASTROLABE_PIVOT = new THREE.Vector3(0, 0, -2.2);
const ASTROLABE_ROT_RADIUS = 1.183;
const INITIAL_DELAY = 0.45;
const STEP_INTERVAL = 0.32;
const FULL_ASSEMBLE_TIME = INITIAL_DELAY + STEP_INTERVAL * 12 + 0.65; // ~4.94 s, settled well before 5.6 s

const EXHIBIT_META = {
  scuba:        { title: 'Virtual SCUBA',                era: '1995', accent: '#2cf0ff' },
  monolith:     { title: 'Monolith World',               era: '1997', accent: '#ff7b29' },
  keyboard:     { title: 'Synthesizer Keyboard',         era: '1997', accent: '#976bff' },
  figures:      { title: 'Figures: Dragon & Puppets',    era: '1995', accent: '#3ee38c' },
  car:          { title: 'Car Ride',                     era: '1994', accent: '#4ea8ff' },
  room:         { title: '1992 REND386 Demo Room',       era: '1992', accent: '#00eaff' },
  ogre_gallery: { title: 'OGRE & PRISM Garden',          era: '1993', accent: '#fb7185' },
  hand:         { title: '1992 Virtual Hand',            era: '1992', accent: '#ffd078' },
  slabs:        { title: '1996 Slab World',              era: '1996', accent: '#ffe45e' },
  castle:       { title: 'Fairy-tale Castle',            era: '1997', accent: '#f97316' },
  temple:       { title: 'Temple of the Orb',            era: '1997', accent: '#5ef6ff' },
  stairway:     { title: 'The Stairway',                 era: '1997', accent: '#c084fc' },
  squisher:     { title: 'The Squish Machine',           era: '1997', accent: '#ff70bc' },
};

function smoothstep(e0, e1, x) {
  if (e1 <= e0) return x >= e1 ? 1 : 0;
  const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Precompute the 13 tilted 3D oval crown slots once from the canonical entry camera (1440x900). */
function computeCanonicalSlots() {
  const cam = new THREE.PerspectiveCamera(56, 1440 / 900, 0.08, 1200);
  cam.position.set(0, 5.8, 28.6);
  cam.lookAt(0, 2.2, -5.5);
  cam.updateMatrixWorld(true);
  cam.updateProjectionMatrix();

  const slots = [];
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const p = new THREE.Vector3();
  const invView = cam.matrixWorldInverse;
  const camPt = new THREE.Vector3();

  for (let i = 0; i < 13; i++) {
    const theta = (i * Math.PI * 2) / 13;
    const px = 720 + 132 * Math.sin(theta);
    const py = 494 - 100 * Math.cos(theta);
    const zPlane = 4 - 9 * Math.cos(theta);

    ndc.set((px / 1440) * 2 - 1, 1 - (py / 900) * 2);
    ray.setFromCamera(ndc, cam);
    const tHit = (zPlane - ray.ray.origin.z) / ray.ray.direction.z;
    p.copy(ray.ray.origin).addScaledVector(ray.ray.direction, tHit);

    camPt.copy(p).applyMatrix4(invView);
    const depth = -camPt.z;
    const hitRadius = (21 * depth) / 846.327;
    slots.push({
      index: i,
      position: p.clone(),
      hitRadius,
      px,
      py,
      depth,
    });
  }
  return { slots, canonicalCam: cam };
}

function createCaptionBundle() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 148;
  const ctx = c.getContext('2d');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { canvas: c, ctx, tex };
}

function paintCaption(bundle, ordinal, meta, isFullCrown) {
  const { ctx, tex } = bundle;
  ctx.clearRect(0, 0, 1024, 148);
  ctx.fillStyle = 'rgba(7, 11, 28, 0.94)';
  ctx.fillRect(6, 6, 1012, 136);
  ctx.strokeStyle = meta.accent || '#2cf0ff';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, 1008, 132);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = meta.accent || '#2cf0ff';
  ctx.font = 'bold 26px ui-monospace, SFMono-Regular, Menlo, monospace';
  const kicker = isFullCrown
    ? `LIVING MINIATURE MUSEUM · MEMORY ${ordinal} OF 13 · ${meta.era}`
    : `PERSONAL MEMORY #${ordinal} · ${meta.era}`;
  ctx.fillText(kicker, 512, 42);

  ctx.fillStyle = '#fff5e0';
  ctx.font = 'bold 40px system-ui, -apple-system, sans-serif';
  ctx.fillText(meta.title, 512, 86);

  ctx.fillStyle = '#ffd88a';
  ctx.font = '600 22px system-ui, -apple-system, sans-serif';
  ctx.fillText('Click or trigger-select to return in Enhanced mode →', 512, 122);
  tex.needsUpdate = true;
}

export class JourneyRecollectionController {
  constructor({ parentGroup, catalog = [], onCompleteCrown, onStateChange } = {}) {
    this.parentGroup = parentGroup;
    this.catalogMap = new Map(catalog.map((c) => [c.exhibitId, c]));
    this.onCompleteCrown = onCompleteCrown;
    this.onStateChange = onStateChange;

    const { slots, canonicalCam } = computeCanonicalSlots();
    this.slots = slots;
    this.canonicalCam = canonicalCam;

    this.completedIds = [];
    this.root = null;
    this.active = false;
    this.phase = 'idle'; // idle | assembling | complete
    this.elapsed = 0;
    this.crownBowed = false;

    this.hoveredId = null;
    this.hoveredSource = null;
    this.lastCaptionKey = '';
    this.captionSprite = null;
    this.captionBundle = null;

    this.entries = []; // { id, ordinal, slot, group, motifGroup, haloMat, plinthRimMat, targetScale, curScale, hitSphere, fadeFactor }
    this.arcLine = null;
    this.arcMat = null;
    this.arcVertCount = 0;
    this.outerRimLine = null;
    this.outerRimMat = null;

    // Resource ownership & lifetime WeakSet disposal guard
    this.ownedGeos = new Set();
    this.ownedMats = new Set();
    this.ownedTexs = new Set();
    this.disposedResources = new WeakSet();
    this.disposals = 0;
    this.duplicateDisposals = 0;
    this.drawCallCount = 0;
    this.triangleCount = 0;

    // Preallocated math scratch for zero-allocation hit testing & camera projection
    this._v0 = new THREE.Vector3();
    this._v1 = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._hitPt = new THREE.Vector3();
    this._passportCorners = [
      new THREE.Vector3(-6.1, 8.81, -8.6),
      new THREE.Vector3(6.1, 8.81, -8.6),
      new THREE.Vector3(-6.1, 6.89, -8.6),
      new THREE.Vector3(6.1, 6.89, -8.6),
    ];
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

  _metaFor(id) {
    const base = EXHIBIT_META[id];
    const cat = this.catalogMap.get(id);
    return {
      title: base?.title || cat?.title || id,
      era: base?.era || cat?.era || '1992–1998',
      accent: base?.accent || '#2cf0ff',
    };
  }

  sync(completedIds = []) {
    const seen = new Set();
    const cleaned = [];
    for (const id of completedIds) {
      if (typeof id === 'string' && EXHIBIT_META[id] && !seen.has(id)) {
        seen.add(id);
        cleaned.push(id);
      }
    }
    this.completedIds = cleaned;
    if (this.active) {
      // Rebuild cleanly to reflect updated completion order
      this._buildScene();
    }
  }

  trigger() {
    if (this.completedIds.length === 0) {
      return { active: false, empty: true };
    }
    this.cancel();
    this.active = true;
    this.phase = 'assembling';
    this.elapsed = 0;
    this.crownBowed = false;
    this.hoveredId = null;
    this.hoveredSource = null;
    this.lastCaptionKey = '';
    this._buildScene();
    this.onStateChange?.('assembling');
    return { active: true, empty: false, count: this.completedIds.length };
  }

  cancel() {
    if (!this.active && !this.root) return false;
    this._disposeResources();
    this.active = false;
    this.phase = 'idle';
    this.elapsed = 0;
    this.crownBowed = false;
    this.hoveredId = null;
    this.hoveredSource = null;
    this.lastCaptionKey = '';
    this.onStateChange?.('idle');
    return true;
  }

  _buildScene() {
    this._disposeResources();
    const root = new THREE.Group();
    root.name = 'JourneyRecollectionRoot';
    this.parentGroup.add(root);
    this.root = root;

    // Shared plinth, rim, halo, and basic primitive geometries (zero per-slot duplication!)
    const gPlinth = this._regG(new THREE.CylinderGeometry(0.50, 0.56, 0.16, 18));
    const gRim = this._regG(new THREE.TorusGeometry(0.52, 0.040, 8, 28));
    gRim.rotateX(Math.PI * 0.5);
    const gHalo = this._regG(new THREE.TorusGeometry(0.68, 0.026, 6, 28));
    gHalo.rotateX(Math.PI * 0.5);
    const gBox = this._regG(new THREE.BoxGeometry(1, 1, 1));
    const gSphere = this._regG(new THREE.SphereGeometry(0.32, 12, 10));
    const gOct = this._regG(new THREE.OctahedronGeometry(0.28, 0));
    const gCone = this._regG(new THREE.ConeGeometry(0.22, 0.48, 8));
    const gCyl = this._regG(new THREE.CylinderGeometry(0.14, 0.16, 0.55, 10));
    const gTorus = this._regG(new THREE.TorusGeometry(0.34, 0.032, 8, 24));

    const mPlinth = this._regM(new THREE.MeshBasicMaterial({
      color: '#1b2e64', transparent: true, opacity: 0.96,
    }));
    const mGold = this._regM(new THREE.MeshBasicMaterial({
      color: '#ffd88a', transparent: true, opacity: 0.95, toneMapped: false,
    }));
    const mWhite = this._regM(new THREE.MeshBasicMaterial({
      color: '#fff6e0', transparent: true, opacity: 0.96, toneMapped: false,
    }));
    const mCyan = this._regM(new THREE.MeshBasicMaterial({
      color: '#00eaff', transparent: true, opacity: 0.96, toneMapped: false,
    }));
    const mMagenta = this._regM(new THREE.MeshBasicMaterial({
      color: '#ec4899', transparent: true, opacity: 0.95,
    }));
    const mObsidian = this._regM(new THREE.MeshBasicMaterial({
      color: '#1b2440', transparent: true, opacity: 0.92,
    }));
    const mFire = this._regM(new THREE.MeshBasicMaterial({
      color: '#ff7b29', transparent: true, opacity: 0.98, toneMapped: false,
    }));
    const mEmerald = this._regM(new THREE.MeshBasicMaterial({
      color: '#3ee38c', transparent: true, opacity: 0.94,
    }));
    const mScarlet = this._regM(new THREE.MeshBasicMaterial({
      color: '#e11d48', transparent: true, opacity: 0.95,
    }));
    const mGoldWire = this._regM(new THREE.LineBasicMaterial({
      color: '#ffd88a', transparent: true, opacity: 0.92, toneMapped: false,
    }));
    const mCyanWire = this._regM(new THREE.LineBasicMaterial({
      color: '#60eeff', transparent: true, opacity: 0.94, toneMapped: false,
    }));

    const mats = { mPlinth, mGold, mWhite, mCyan, mMagenta, mObsidian, mFire, mEmerald, mScarlet, mGoldWire, mCyanWire };
    const geos = { gBox, gSphere, gOct, gCone, gCyl, gTorus };

    this.entries = [];
    let triSum = 0;
    let drawSum = 0;
    const n = this.completedIds.length;
    const isFull = n === 13;

    // Build golden arc filament connecting completed slots clockwise in completion order
    const arcPts = [];
    for (let i = 0; i < n; i++) {
      const p = this.slots[i].position;
      arcPts.push(p.x, p.y, p.z);
    }
    if (isFull) {
      const p0 = this.slots[0].position;
      arcPts.push(p0.x, p0.y, p0.z);
    }
    if (arcPts.length >= 6) {
      const arcGeo = this._regG(new THREE.BufferGeometry());
      arcGeo.setAttribute('position', new THREE.Float32BufferAttribute(arcPts, 3));
      this.arcMat = this._regM(new THREE.LineBasicMaterial({
        color: '#ffd88a', transparent: true, opacity: 0.86, depthWrite: false, toneMapped: false,
      }));
      this.arcLine = new THREE.Line(arcGeo, this.arcMat);
      this.arcVertCount = arcPts.length / 3;
      root.add(this.arcLine);
      drawSum += 1;
    }

    // Second fine gold outer rim unlocked at 13/13 (Living Miniature Museum crown!)
    if (isFull) {
      const rimPts = [];
      for (let i = 0; i <= 13; i++) {
        const s = this.slots[i % 13];
        const dx = s.position.x - ASTROLABE_PIVOT.x;
        const dz = s.position.z - ASTROLABE_PIVOT.z;
        const len = Math.max(1e-4, Math.hypot(dx, dz));
        rimPts.push(
          s.position.x + (dx / len) * 0.42,
          s.position.y + 0.14,
          s.position.z + (dz / len) * 0.42
        );
      }
      const rimGeo = this._regG(new THREE.BufferGeometry());
      rimGeo.setAttribute('position', new THREE.Float32BufferAttribute(rimPts, 3));
      this.outerRimMat = this._regM(new THREE.LineBasicMaterial({
        color: '#60eeff', transparent: true, opacity: 0, depthWrite: false, toneMapped: false,
      }));
      this.outerRimLine = new THREE.Line(rimGeo, this.outerRimMat);
      root.add(this.outerRimLine);
      drawSum += 1;
    }

    for (let i = 0; i < n; i++) {
      const id = this.completedIds[i];
      const slot = this.slots[i];
      const meta = this._metaFor(id);

      const grp = new THREE.Group();
      grp.name = `JourneyMemory_${id}`;
      grp.position.copy(slot.position);
      const baseScale = slot.hitRadius * 1.24;
      grp.scale.setScalar(0.001);
      root.add(grp);

      const plinth = new THREE.Mesh(gPlinth, mPlinth);
      plinth.position.y = -0.22;
      grp.add(plinth);
      triSum += 72;

      const rimMat = this._regM(new THREE.MeshBasicMaterial({
        color: '#ffd88a', transparent: true, opacity: 0.92, toneMapped: false,
      }));
      const rim = new THREE.Mesh(gRim, rimMat);
      rim.position.y = -0.14;
      grp.add(rim);
      triSum += 448;

      const haloMat = this._regM(new THREE.MeshBasicMaterial({
        color: meta.accent, transparent: true, opacity: 0.55, depthWrite: false, toneMapped: false,
      }));
      const halo = new THREE.Mesh(gHalo, haloMat);
      halo.position.y = -0.14;
      grp.add(halo);
      triSum += 336;

      const motifGroup = new THREE.Group();
      motifGroup.position.y = 0.24;
      const motifStats = this._buildMiniatureMotif(id, motifGroup, meta.accent, geos, mats);
      grp.add(motifGroup);
      triSum += motifStats.tris;
      drawSum += 3 + motifStats.draws;

      this.entries.push({
        id,
        ordinal: i + 1,
        meta,
        slot,
        group: grp,
        motifGroup,
        rimMat,
        haloMat,
        accentColor: new THREE.Color(meta.accent),
        baseScale,
        curScale: 0.001,
        appearAt: INITIAL_DELAY + i * STEP_INTERVAL,
        hitSphere: new THREE.Sphere(slot.position.clone(), slot.hitRadius * 1.15),
        fadeFactor: 1.0,
      });
    }

    // Provenance caption sprite beneath crown (shown on hover/select only)
    const bundle = createCaptionBundle();
    this._regT(bundle.tex);
    const capMat = this._regM(new THREE.SpriteMaterial({
      map: bundle.tex, transparent: true, opacity: 0, depthWrite: false, depthTest: false, toneMapped: false,
    }));
    const sprite = new THREE.Sprite(capMat);
    sprite.position.set(0, -1.15, 9.2);
    sprite.scale.set(7.6, 1.10, 1);
    sprite.visible = false;
    root.add(sprite);
    this.captionBundle = bundle;
    this.captionSprite = sprite;

    this.triangleCount = triSum;
    this.drawCallCount = drawSum;
  }

  _buildMiniatureMotif(id, g, accentHex, geos, mats) {
    let tris = 0;
    let draws = 0;
    const addMesh = (geo, mat, sx, sy, sz, px = 0, py = 0, pz = 0, rx = 0, ry = 0, rz = 0) => {
      const m = new THREE.Mesh(geo, mat);
      m.scale.set(sx, sy, sz);
      m.position.set(px, py, pz);
      m.rotation.set(rx, ry, rz);
      g.add(m);
      draws += 1;
      tris += geo.index ? Math.floor(geo.index.count / 3) : Math.floor((geo.attributes.position?.count ?? 0) / 3);
      return m;
    };

    if (id === 'scuba') {
      // Whale silhouette rising inside iridescent cyan bubble ring
      const mWhale = this._regM(new THREE.MeshBasicMaterial({ color: '#38bdf8' }));
      addMesh(geos.gSphere, mWhale, 1.15, 0.55, 0.55, 0, -0.02, 0);
      addMesh(geos.gCone, mWhale, 0.55, 0.85, 0.25, -0.34, 0.04, 0, 0, 0, Math.PI * 0.42);
      addMesh(geos.gTorus, mats.mCyan, 1.15, 1.15, 1.15, 0, 0.02, 0);
    } else if (id === 'monolith') {
      // Orange inner fire framed by dark obsidian mirrors
      addMesh(geos.gOct, mats.mFire, 0.95, 1.25, 0.95, 0, 0.04, 0);
      for (const [px, pz, ry] of [[-0.28, 0, 0.4], [0.28, 0, -0.4], [0, -0.28, 0], [0, 0.28, 0]]) {
        addMesh(geos.gBox, mats.mObsidian, 0.14, 0.62, 0.18, px, 0.02, pz, 0, ry, 0);
      }
    } else if (id === 'keyboard') {
      // 6 ascending cyan -> violet key prisms
      const cA = new THREE.Color('#2cf0ff');
      const cB = new THREE.Color('#976bff');
      for (let k = 0; k < 6; k++) {
        const m = this._regM(new THREE.MeshBasicMaterial({
          color: cA.clone().lerp(cB, k / 5), toneMapped: false,
        }));
        addMesh(geos.gBox, m, 0.11, 0.24 + k * 0.09, 0.28, -0.30 + k * 0.12, -0.08 + k * 0.05, 0);
      }
    } else if (id === 'figures') {
      // Unfolding emerald/gold dragon wings
      addMesh(geos.gBox, mats.mEmerald, 0.22, 0.34, 0.22, 0, 0, 0);
      addMesh(geos.gCone, mats.mEmerald, 0.85, 0.95, 0.15, -0.28, 0.16, 0, 0, 0, 0.95);
      addMesh(geos.gCone, mats.mGold, 0.85, 0.95, 0.15, 0.28, 0.16, 0, 0, 0, -0.95);
    } else if (id === 'car') {
      // Origami cyan paper airplane sweeping wind ribbon
      addMesh(geos.gCone, mats.mCyan, 0.95, 1.35, 0.35, 0.04, 0.08, 0, Math.PI * 0.08, 0, -Math.PI * 0.42);
      addMesh(geos.gTorus, mats.mWhite, 1.05, 0.45, 0.45, -0.05, -0.08, 0, Math.PI * 0.38, 0, 0.3);
    } else if (id === 'room') {
      // Cyan Metalman + magenta pedestal + electric cyan 100 mm seam!
      addMesh(geos.gBox, mats.mCyan, 0.20, 0.28, 0.08, -0.18, 0.04, 0); // torso
      addMesh(geos.gBox, mats.mCyan, 0.09, 0.09, 0.08, -0.18, 0.26, 0); // head
      addMesh(geos.gBox, mats.mCyan, 0.07, 0.24, 0.08, -0.24, -0.20, 0); // left leg
      addMesh(geos.gBox, mats.mCyan, 0.07, 0.24, 0.08, -0.12, -0.20, 0); // right leg
      addMesh(geos.gBox, mats.mMagenta, 0.28, 0.34, 0.28, 0.20, -0.12, 0); // BLOCK.PLG
      addMesh(geos.gBox, mats.mCyan, 0.38, 0.045, 0.38, 0.20, 0.095, 0); // ELECTRIC 100 mm seam!
      addMesh(geos.gOct, mats.mGold, 0.56, 0.62, 0.56, 0.20, 0.28, 0); // METHEAD.PLG
    } else if (id === 'ogre_gallery') {
      // Twin turning wireframe polyhedra
      const w1 = this._regG(new THREE.EdgesGeometry(geos.gOct));
      const l1 = new THREE.LineSegments(w1, mats.mCyanWire);
      l1.position.set(-0.20, 0.02, 0);
      l1.scale.setScalar(0.95);
      const l2 = new THREE.LineSegments(w1, mats.mGoldWire);
      l2.position.set(0.20, 0.06, 0);
      l2.scale.setScalar(0.88);
      g.add(l1, l2);
      draws += 2;
    } else if (id === 'hand') {
      // Articulated palm + 5 fingers reaching toward a golden spark
      addMesh(geos.gBox, mats.mGold, 0.32, 0.26, 0.12, 0, -0.14, 0);
      for (let f = 0; f < 5; f++) {
        addMesh(geos.gBox, mats.mCyan, 0.055, 0.24 + (f === 2 ? 0.08 : 0), 0.07, -0.16 + f * 0.08, 0.12, 0, 0, 0, (2 - f) * 0.14);
      }
      addMesh(geos.gOct, mats.mWhite, 0.36, 0.36, 0.36, 0, 0.36, 0);
    } else if (id === 'slabs') {
      // 7 colored vertical slabs converging toward prism
      const cols = ['#ffffff', '#ef4444', '#22c55e', '#3b82f6', '#eab308', '#06b6d4', '#ec4899'];
      for (let s = 0; s < 7; s++) {
        const m = this._regM(new THREE.MeshBasicMaterial({ color: cols[s], toneMapped: false }));
        addMesh(geos.gBox, m, 0.07, 0.42, 0.24, -0.30 + s * 0.10, -0.06, 0);
      }
      addMesh(geos.gCone, mats.mWhite, 0.72, 0.52, 0.72, 0, 0.30, 0);
    } else if (id === 'castle') {
      // Golden citadel towers + scarlet roofs
      for (const [px, h] of [[-0.22, 0.40], [0, 0.62], [0.22, 0.44]]) {
        addMesh(geos.gCyl, mats.mGold, 0.8, h * 1.4, 0.8, px, -0.22 + h * 0.35, 0);
        addMesh(geos.gCone, mats.mScarlet, 0.68, 0.62, 0.68, px, -0.12 + h * 0.78, 0);
      }
    } else if (id === 'temple') {
      // Cyan orb beneath crossed golden gothic vault ribs
      addMesh(geos.gSphere, mats.mCyan, 0.85, 0.85, 0.85, 0, -0.02, 0);
      addMesh(geos.gTorus, mats.mGold, 1.25, 1.25, 1.25, 0, 0.08, 0, 0, 0, 0);
      addMesh(geos.gTorus, mats.mGold, 1.25, 1.25, 1.25, 0, 0.08, 0, 0, Math.PI * 0.5, 0);
    } else if (id === 'stairway') {
      // 6 ascending spiral doorway arches
      const mArc = this._regM(new THREE.MeshBasicMaterial({ color: accentHex, toneMapped: false }));
      for (let d = 0; d < 6; d++) {
        const a = (d / 6) * Math.PI * 1.5;
        addMesh(geos.gBox, d % 2 === 0 ? mArc : mats.mGold, 0.14, 0.24, 0.06, Math.cos(a) * 0.26, -0.22 + d * 0.10, Math.sin(a) * 0.26, 0, -a, 0);
      }
    } else if (id === 'squisher') {
      // Chrome-cyan ball flanked by rose/violet compressed echoes
      addMesh(geos.gSphere, mats.mCyan, 0.78, 0.62, 0.78, 0, 0.04, 0);
      addMesh(geos.gSphere, mats.mMagenta, 0.62, 0.82, 0.62, -0.26, 0.08, 0);
      addMesh(geos.gSphere, mats.mWhite, 0.62, 0.82, 0.62, 0.26, 0.08, 0);
    }
    return { tris, draws };
  }

  _updateCaption() {
    if (!this.captionSprite || !this.captionBundle) return;
    if (!this.hoveredId) {
      this.captionSprite.visible = false;
      this.captionSprite.material.opacity = 0;
      this.lastCaptionKey = '';
      return;
    }
    const entry = this.entries.find((e) => e.id === this.hoveredId);
    if (!entry) return;
    const isFull = this.entries.length === 13;
    const key = `${entry.id}:${entry.ordinal}:${isFull}`;
    if (key !== this.lastCaptionKey) {
      paintCaption(this.captionBundle, entry.ordinal, entry.meta, isFull);
      this.lastCaptionKey = key;
    }
    this.captionSprite.visible = true;
    this.captionSprite.material.opacity = 0.98;
  }

  hoverRay(ray, sourceId = 'desktop') {
    if (!this.active || !ray || this.entries.length === 0) return null;
    let best = null;
    let bestDist = Infinity;
    for (const e of this.entries) {
      if (e.curScale < 0.05) continue;
      if (ray.intersectSphere(e.hitSphere, this._hitPt)) {
        const d = ray.origin.distanceTo(this._hitPt);
        if (d < bestDist) {
          bestDist = d;
          best = e;
        }
      }
    }
    if (best) {
      if (this.hoveredId !== best.id || this.hoveredSource !== sourceId) {
        this.hoveredId = best.id;
        this.hoveredSource = sourceId;
        this._updateCaption();
      }
      return { id: best.id, ordinal: best.ordinal, distance: bestDist };
    }
    // Only clear hover if this source owns it (prevents second XR controller misses from wiping first controller hover).
    if (this.hoveredSource === sourceId && this.hoveredId) {
      this.hoveredId = null;
      this.hoveredSource = null;
      this._updateCaption();
    }
    return null;
  }

  hoverProximity(worldPos, sourceId = 'xr') {
    if (!this.active || !worldPos || this.entries.length === 0) return null;
    const thresh = this.hoveredSource === sourceId && this.hoveredId ? 0.40 : 0.30;
    let best = null;
    let bestDist = thresh;
    for (const e of this.entries) {
      if (e.curScale < 0.05) continue;
      const d = worldPos.distanceTo(e.group ? e.group.position : e.slot.position);
      if (d <= bestDist) {
        bestDist = d;
        best = e;
      }
    }
    if (best) {
      if (this.hoveredId !== best.id || this.hoveredSource !== sourceId) {
        this.hoveredId = best.id;
        this.hoveredSource = sourceId;
        this._updateCaption();
      }
      return { id: best.id, ordinal: best.ordinal, distance: bestDist };
    }
    if (this.hoveredSource === sourceId && this.hoveredId) {
      this.hoveredId = null;
      this.hoveredSource = null;
      this._updateCaption();
    }
    return null;
  }

  resolveXrHover(rayCandidates = [], proxCandidates = []) {
    if (!this.active || this.entries.length === 0) return null;
    let bestProx = null;
    let bestProxDist = Infinity;
    let bestProxSource = null;
    for (const p of proxCandidates) {
      if (!p || !p.pos) continue;
      const src = p.sourceId || 'xr_prox';
      const thresh = this.hoveredSource === src && this.hoveredId ? 0.40 : 0.30;
      for (const e of this.entries) {
        if (e.curScale < 0.05) continue;
        const d = p.pos.distanceTo(e.group ? e.group.position : e.slot.position);
        if (d <= thresh && d < bestProxDist) {
          bestProxDist = d;
          bestProx = e;
          bestProxSource = src;
        }
      }
    }
    let bestEntry = bestProx;
    let bestSource = bestProxSource;
    let bestDist = bestProxDist;
    if (!bestEntry) {
      let bestRayDist = Infinity;
      for (const r of rayCandidates) {
        if (!r || !r.ray) continue;
        const src = r.sourceId || 'xr_ray';
        for (const e of this.entries) {
          if (e.curScale < 0.05) continue;
          if (r.ray.intersectSphere(e.hitSphere, this._hitPt)) {
            const d = r.ray.origin.distanceTo(this._hitPt);
            if (d < bestRayDist) {
              bestRayDist = d;
              bestEntry = e;
              bestSource = src;
              bestDist = d;
            }
          }
        }
      }
    }
    if (bestEntry) {
      if (this.hoveredId !== bestEntry.id || this.hoveredSource !== bestSource) {
        this.hoveredId = bestEntry.id;
        this.hoveredSource = bestSource;
        this._updateCaption();
      }
      return { id: bestEntry.id, ordinal: bestEntry.ordinal, sourceId: bestSource, distance: bestDist };
    }
    // Clear only XR-owned hover when all XR candidates miss this frame (leave desktop hover untouched).
    if (this.hoveredId && this.hoveredSource && this.hoveredSource.startsWith('xr_')) {
      this.hoveredId = null;
      this.hoveredSource = null;
      this._updateCaption();
    }
    return null;
  }

  select(ray, sourceId = 'desktop') {
    const hit = this.hoverRay(ray, sourceId);
    return hit ? hit.id : null;
  }

  step(dt, time = 0, activeCam = null) {
    if (!this.active || !this.root) return;
    this.elapsed += Math.max(0, dt);
    const t = this.elapsed;
    const n = this.entries.length;
    const isFull = n === 13;

    // Assembly completion
    const lastAppear = n > 0 ? this.entries[n - 1].appearAt + 0.55 : 0.6;
    if (this.phase === 'assembling' && t >= Math.max(lastAppear, isFull ? FULL_ASSEMBLE_TIME : lastAppear)) {
      this.phase = 'complete';
      if (isFull && !this.crownBowed) {
        this.crownBowed = true;
        this.onCompleteCrown?.();
      }
      this.onStateChange?.('complete');
    }

    // Arc filament reveal
    if (this.arcLine && this.arcMat) {
      const pArc = smoothstep(INITIAL_DELAY, Math.max(INITIAL_DELAY + 0.4, lastAppear), t);
      this.arcLine.geometry.setDrawRange(0, Math.floor(this.arcVertCount * pArc));
      this.arcMat.opacity = (isFull ? 0.90 : 0.78) * (pArc > 0 ? 1 : 0);
    }
    if (this.outerRimLine && this.outerRimMat) {
      const pRim = smoothstep(FULL_ASSEMBLE_TIME - 0.8, FULL_ASSEMBLE_TIME + 0.4, t);
      const breathe = 0.78 + 0.22 * Math.sin(time * 1.4);
      this.outerRimMat.opacity = 0.62 * pRim * breathe;
    }

    // Compute Living Passport screen rect for camera-aware sightline fade (only off default camera!)
    let ppMinX = 2, ppMaxX = -2, ppMinY = 2, ppMaxY = -2;
    let checkPassport = false;
    if (activeCam && activeCam.position.distanceTo(this.canonicalCam.position) > 0.6) {
      checkPassport = true;
      for (const c of this._passportCorners) {
        this._v0.copy(c).project(activeCam);
        ppMinX = Math.min(ppMinX, this._v0.x);
        ppMaxX = Math.max(ppMaxX, this._v0.x);
        ppMinY = Math.min(ppMinY, this._v0.y);
        ppMaxY = Math.max(ppMaxY, this._v0.y);
      }
    }

    for (const e of this.entries) {
      const p = smoothstep(e.appearAt, e.appearAt + 0.50, t);
      const isHover = e.id === this.hoveredId;
      const hoverBoost = isHover ? 1.12 : 1.0;
      const breathe = isFull ? (1.0 + 0.03 * Math.sin(time * 1.6 + e.ordinal * 0.48)) : 1.0;
      e.curScale = e.baseScale * p * hoverBoost * breathe;
      e.group.scale.setScalar(Math.max(0.001, e.curScale));
      e.group.position.y = e.slot.position.y + (isHover ? 0.14 : Math.sin(time * 1.1 + e.ordinal) * 0.04);
      e.hitSphere.center.copy(e.group.position);
      e.motifGroup.rotation.y = time * 0.55 + e.ordinal * 0.7;

      // Subtle occlusion fade if orbited over Living Passport
      let visFade = 1.0;
      if (checkPassport && p > 0.05) {
        this._v1.copy(e.group.position).project(activeCam);
        if (this._v1.x >= ppMinX - 0.04 && this._v1.x <= ppMaxX + 0.04 && this._v1.y >= ppMinY - 0.04 && this._v1.y <= ppMaxY + 0.04) {
          visFade = 0.22;
        }
      }
      e.fadeFactor = visFade;
      e.haloMat.opacity = (isHover ? 0.96 : 0.52) * p * visFade;
      e.rimMat.opacity = (isHover ? 1.0 : 0.90) * p * visFade;
    }
  }

  _disposeResources() {
    if (this.root) {
      this.root.parent?.remove(this.root);
      this.root = null;
    }
    for (const g of this.ownedGeos) this._disposeOnce(g);
    for (const m of this.ownedMats) this._disposeOnce(m);
    for (const t of this.ownedTexs) this._disposeOnce(t);
    this.ownedGeos.clear();
    this.ownedMats.clear();
    this.ownedTexs.clear();
    this.entries = [];
    this.arcLine = null;
    this.arcMat = null;
    this.outerRimLine = null;
    this.outerRimMat = null;
    this.captionSprite = null;
    this.captionBundle = null;
    this.drawCallCount = 0;
    this.triangleCount = 0;
  }

  dispose() {
    this.cancel();
  }

  getDebugState() {
    const slotScreens = this.slots.map((s) => {
      const p = this._v2.copy(s.position).project(this.canonicalCam);
      return {
        index: s.index,
        sx: Number(((p.x * 0.5 + 0.5) * 1440).toFixed(1)),
        sy: Number(((-p.y * 0.5 + 0.5) * 900).toFixed(1)),
        wx: Number(s.position.x.toFixed(3)),
        wy: Number(s.position.y.toFixed(3)),
        wz: Number(s.position.z.toFixed(3)),
        hitRadius: Number(s.hitRadius.toFixed(3)),
      };
    });
    let minCenterSepPx = Infinity;
    for (let i = 0; i < slotScreens.length; i++) {
      for (let j = i + 1; j < slotScreens.length; j++) {
        const d = Math.hypot(slotScreens[i].sx - slotScreens[j].sx, slotScreens[i].sy - slotScreens[j].sy);
        if (d < minCenterSepPx) minCenterSepPx = d;
      }
    }
    let minAstrolabeClearanceM = Infinity;
    for (const s of this.slots) {
      const c = Math.hypot(s.position.x - ASTROLABE_PIVOT.x, s.position.z - ASTROLABE_PIVOT.z) - ASTROLABE_ROT_RADIUS - s.hitRadius;
      if (c < minAstrolabeClearanceM) minAstrolabeClearanceM = c;
    }
    const hovEntry = this.entries.find((e) => e.id === this.hoveredId);
    return {
      active: this.active,
      phase: this.phase,
      elapsed: Number(this.elapsed.toFixed(3)),
      completedIds: [...this.completedIds],
      count: this.completedIds.length,
      isFullCrown: this.completedIds.length === 13,
      crownBowed: this.crownBowed,
      rootPresent: Boolean(this.root && this.root.parent),
      hoveredId: this.hoveredId,
      hoveredOrdinal: hovEntry?.ordinal ?? null,
      hoveredSource: this.hoveredSource,
      captionVisible: Boolean(this.captionSprite?.visible),
      captionText: hovEntry ? `${hovEntry.ordinal}:${hovEntry.meta.title}` : '',
      minCenterSepPx: Number(minCenterSepPx.toFixed(1)),
      minAstrolabeClearanceM: Number(minAstrolabeClearanceM.toFixed(3)),
      drawCallCount: this.drawCallCount,
      triangleCount: this.triangleCount,
      ownedGeos: this.ownedGeos.size,
      ownedMats: this.ownedMats.size,
      ownedTexs: this.ownedTexs.size,
      disposals: this.disposals,
      duplicateDisposals: this.duplicateDisposals,
      activeSlots: this.entries.map((e, idx) => ({
        id: e.id,
        ordinal: e.ordinal,
        sx: slotScreens[idx].sx,
        sy: slotScreens[idx].sy,
        wx: slotScreens[idx].wx,
        wy: slotScreens[idx].wy,
        wz: slotScreens[idx].wz,
      })),
      slotScreens,
    };
  }
}
