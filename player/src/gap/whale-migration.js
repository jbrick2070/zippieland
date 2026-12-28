/**
 * Sprint 51 — THE 100 MM WHALE (strictly tagged NEW — zero AI assets, zero archival mutation).
 *
 * Playable optical illusion inside The Museum in the Gap (designed by Codex Astra 6.3,
 * powered by Sprint 50's live per-role Studio 3D HRTF stem override API):
 *   - Measures the authentic 100 mm seam between 1992 ROOM5.WLD BLOCK.PLG (#42)
 *     and METHEAD.PLG (#43), alongside the 1992 Virtual Hand (HANDSM.FIG).
 *   - Visitor draws a swimming current through 4 musical stem apertures:
 *       heartbeat (drums), depth (bass), sunlight (synths), bubbles (fx).
 *   - Each unique aperture shrinks the 1995 SCUBA whale (43.35 m x 11.8 m, 70 tris)
 *     via scale = 1 / (32 * 2^(collected / 2)) -> 92.19 mm at 4/4 (3.91 mm spare top & bottom!).
 *   - The whale glides cleanly through the real 100 mm opening, vanishes into a cyan thread,
 *     then re-emerges ENORMOUS across the cathedral swimming the visitor's EXACT handwritten
 *     path while carrying all 4 Studio 3D HRTF stems!
 */

import * as THREE from 'three';

const SEAM_HEIGHT_M = 0.100;
const WHALE_NATIVE_HEIGHT_M = 11.800; // measured from converted SCUBA.WLD>fish.wld@1#36
const MAX_STROKE_PTS = 256;
const APERTURE_SPECS = [
  { id: 'heartbeat', role: 'drums', label: 'HEARTBEAT · DRUMS', color: '#ff47c2', local: [-1.18, 0.42, 0.10], r: 0.28 },
  { id: 'depth', role: 'bass', label: 'DEPTH · BASS', color: '#2cf0ff', local: [-0.88, -0.32, 0.12], r: 0.28 },
  { id: 'sunlight', role: 'synths', label: 'SUNLIGHT · SYNTHS', color: '#ffcf56', local: [0.92, 0.46, 0.10], r: 0.28 },
  { id: 'bubbles', role: 'fx', label: 'BUBBLES · FX', color: '#3ce5a4', local: [1.20, -0.28, 0.12], r: 0.28 },
];

export const MIGRATION_STATES = {
  IDLE: 'IDLE',
  MEASURE: 'MEASURE',
  DRAWING: 'DRAWING',
  CHECK_CLEARANCE: 'CHECK_CLEARANCE',
  CROSSING: 'CROSSING',
  CATHEDRAL_REPLAY: 'CATHEDRAL_REPLAY',
  FAREWELL: 'FAREWELL',
};

function makeBannerTex(title, sub, accent = '#2cf0ff') {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 176;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(8, 12, 26, 0.90)';
  ctx.fillRect(6, 10, 1012, 156);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 12, 1008, 152);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px system-ui, sans-serif';
  ctx.fillText(title, 512, 66);
  ctx.fillStyle = accent;
  ctx.font = '600 28px system-ui, sans-serif';
  ctx.fillText(sub, 512, 122);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeApertureMat(colorHex) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uCollected: { value: 0 },
      uColor: { value: new THREE.Color(colorHex) },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `
      uniform float uTime;
      uniform float uPulse;
      uniform float uCollected;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float d = length(vUv);
        if (d > 1.0) discard;
        float outer = exp(-pow((d - (0.82 - uPulse * 0.08)) / 0.09, 2.0));
        float inner = exp(-pow((d - 0.50) / 0.06, 2.0)) * (0.55 + 0.45 * sin(uTime * 3.0 + d * 6.0));
        float fill = (1.0 - smoothstep(0.0, 0.85, d)) * mix(0.10, 0.30, uCollected);
        float a = clamp(outer * 0.92 + inner * 0.45 + fill, 0.0, 1.0);
        vec3 col = mix(uColor, vec3(1.0, 0.92, 0.55), uCollected * 0.55);
        gl_FragColor = vec4(col * (1.0 + 0.45 * uPulse), a * mix(1.0, 0.45, uCollected));
      }
    `,
  });
}

function segmentToCircle2D(ax, ay, bx, by, cx, cy, r) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  let t = 0;
  if (lenSq > 1e-8) t = Math.max(0, Math.min(1, ((cx - ax) * dx + (cy - ay) * dy) / lenSq));
  const px = ax + dx * t;
  const py = ay + dy * t;
  return (px - cx) * (px - cx) + (py - cy) * (py - cy) <= r * r;
}

const APERTURE_TO_ROLE = {
  heartbeat: 'drums',
  depth: 'bass',
  sunlight: 'synths',
  bubbles: 'fx',
};

function resampleStrokeByArcLength(rawPts, sampleCount = 49) {
  const src = rawPts && rawPts.length >= 4
    ? rawPts
    : [
        new THREE.Vector3(-1.2, 0.25, 0),
        new THREE.Vector3(-0.6, -0.35, 0),
        new THREE.Vector3(0.0, 0.15, 0),
        new THREE.Vector3(0.6, 0.45, 0),
        new THREE.Vector3(1.2, -0.2, 0),
      ];
  const cumLen = [0];
  let totalLen = 0;
  for (let i = 1; i < src.length; i++) {
    totalLen += Math.hypot(src[i].x - src[i - 1].x, src[i].y - src[i - 1].y);
    cumLen.push(totalLen);
  }
  const sampled = [];
  if (totalLen < 1e-5) {
    for (let i = 0; i < sampleCount; i++) sampled.push([i / (sampleCount - 1) - 0.5, 0]);
    return sampled;
  }
  let seg = 0;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < sampleCount; i++) {
    const target = (i / (sampleCount - 1)) * totalLen;
    while (seg < cumLen.length - 2 && cumLen[seg + 1] < target) seg++;
    const segLen = Math.max(1e-6, cumLen[seg + 1] - cumLen[seg]);
    const t = Math.max(0, Math.min(1, (target - cumLen[seg]) / segLen));
    const x = src[seg].x + (src[seg + 1].x - src[seg].x) * t;
    const y = src[seg].y + (src[seg + 1].y - src[seg].y) * t;
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    sampled.push([x, y]);
  }
  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const span = Math.max(0.5, maxX - minX, maxY - minY);
  const inv = 2.0 / span; // preserves aspect ratio inside [-1, 1] x [-1, 1]
  return sampled.map(([x, y]) => [Number(((x - cx) * inv).toFixed(4)), Number(((y - cy) * inv).toFixed(4))]);
}

export function createWhaleMigration({ parentGroup, sound = null, onToast = null, onChime = null, onStateChange = null, onScoreComplete = null }) {
  const root = new THREE.Group();
  root.name = 'WhaleMigration100mm';
  root.visible = false;
  parentGroup.add(root);

  const ownedGeos = [];
  const ownedMats = [];
  const ownedTexs = [];
  const mkGeo = (g) => { ownedGeos.push(g); return g; };
  const mkMat = (m) => { ownedMats.push(m); return m; };
  const mkTex = (t) => { ownedTexs.push(t); return t; };

  // Installation-local stage (anchored once ~3.4 m ahead of Gap vista camera!)
  const stage = new THREE.Group();
  root.add(stage);
  const drawPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);

  // Authentic pedestal duplicate + METHEAD crown + exact 100 mm opening bracket
  const pedGroup = new THREE.Group();
  stage.add(pedGroup);
  const pedBoxMat = mkMat(new THREE.MeshStandardMaterial({ color: '#c48aa8', roughness: 0.45, metalness: 0.12 }));
  const pedBox = new THREE.Mesh(mkGeo(new THREE.BoxGeometry(0.56, 0.50, 0.56)), pedBoxMat);
  pedBox.position.set(0, -0.30, 0); // top surface sits cleanly at y = -0.05
  pedGroup.add(pedBox);

  const headMount = new THREE.Group();
  headMount.position.set(0, 0.05, 0); // bottom of METHEAD sits cleanly at y = +0.05 -> EXACT 100 mm seam!
  pedGroup.add(headMount);
  const headPlaceholder = new THREE.Mesh(
    mkGeo(new THREE.IcosahedronGeometry(0.22, 0)),
    mkMat(new THREE.MeshStandardMaterial({ color: '#b4c8e0', roughness: 0.35, metalness: 0.55, flatShading: true }))
  );
  headPlaceholder.position.set(0, 0.22, 0);
  headMount.add(headPlaceholder);

  // Subtle wireframe edge highlight + glowing 100 mm gap plane so the seam reads crisply at distance!
  const pedEdges = new THREE.LineSegments(
    mkGeo(new THREE.EdgesGeometry(pedBox.geometry)),
    mkMat(new THREE.LineBasicMaterial({ color: '#ff8fd6', transparent: true, opacity: 0.72 }))
  );
  pedEdges.position.copy(pedBox.position);
  pedGroup.add(pedEdges);
  const seamBandMat = mkMat(new THREE.MeshBasicMaterial({
    color: '#2cf0ff',
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  }));
  const seamBand = new THREE.Mesh(mkGeo(new THREE.PlaneGeometry(0.84, SEAM_HEIGHT_M)), seamBandMat);
  seamBand.position.set(0, 0, 0.02);
  pedGroup.add(seamBand);

  // Measurement bracket spanning EXACTLY 100 mm (y = -0.05 to +0.05) + crisp tick label
  const bracketMat = mkMat(new THREE.LineBasicMaterial({ color: '#2cf0ff', transparent: true, opacity: 0.95, toneMapped: false }));
  const bracketPts = new Float32Array([
    -0.42, -0.05, 0.08, -0.42, 0.05, 0.08,
    -0.49, -0.05, 0.08, -0.35, -0.05, 0.08,
    -0.49, 0.05, 0.08, -0.35, 0.05, 0.08,
    0.42, -0.05, 0.08, 0.42, 0.05, 0.08,
    0.35, -0.05, 0.08, 0.49, -0.05, 0.08,
    0.35, 0.05, 0.08, 0.49, 0.05, 0.08,
  ]);
  const bracketGeo = mkGeo(new THREE.BufferGeometry());
  bracketGeo.setAttribute('position', new THREE.BufferAttribute(bracketPts, 3));
  const bracketLines = new THREE.LineSegments(bracketGeo, bracketMat);
  pedGroup.add(bracketLines);

  // Crisp 100 mm caliper tag beside the right bracket
  const mmCanvas = document.createElement('canvas');
  mmCanvas.width = 256;
  mmCanvas.height = 64;
  const mmCtx = mmCanvas.getContext('2d');
  mmCtx.fillStyle = 'rgba(8, 16, 30, 0.88)';
  mmCtx.fillRect(2, 4, 252, 56);
  mmCtx.strokeStyle = '#2cf0ff';
  mmCtx.lineWidth = 3;
  mmCtx.strokeRect(3, 5, 250, 54);
  mmCtx.fillStyle = '#8ef8ff';
  mmCtx.font = 'bold 30px system-ui, sans-serif';
  mmCtx.textAlign = 'center';
  mmCtx.textBaseline = 'middle';
  mmCtx.fillText('100 mm', 128, 33);
  const mmTex = mkTex(new THREE.CanvasTexture(mmCanvas));
  mmTex.colorSpace = THREE.SRGBColorSpace;
  const mmTag = new THREE.Mesh(
    mkGeo(new THREE.PlaneGeometry(0.32, 0.08)),
    mkMat(new THREE.MeshBasicMaterial({ map: mmTex, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }))
  );
  mmTag.position.set(0.68, 0.0, 0.09);
  pedGroup.add(mmTag);

  // Invisible click target covering the 100 mm opening
  const seamTarget = new THREE.Mesh(
    mkGeo(new THREE.BoxGeometry(0.76, 0.24, 0.40)),
    mkMat(new THREE.MeshBasicMaterial({ visible: false }))
  );
  seamTarget.name = 'MigrationSeamTarget';
  pedGroup.add(seamTarget);

  // 4 floating musical stem apertures
  const apertures = [];
  const apGeo = mkGeo(new THREE.PlaneGeometry(0.62, 0.62));
  for (const sp of APERTURE_SPECS) {
    const mat = mkMat(makeApertureMat(sp.color));
    const mesh = new THREE.Mesh(apGeo, mat);
    mesh.position.set(sp.local[0], sp.local[1], sp.local[2]);
    mesh.userData.migrationAperture = sp.id;
    stage.add(mesh);
    apertures.push({ ...sp, mesh, mat, collected: false });
  }

  // Miniature swimming whale + giant cathedral replay whale (share immutable source geometry refs!)
  const miniWhaleWrap = new THREE.Group();
  stage.add(miniWhaleWrap);
  const giantWhaleWrap = new THREE.Group();
  giantWhaleWrap.visible = false;
  root.add(giantWhaleWrap);

  // Fallback low-poly whale silhouette (used only if GLB hasn't been attached yet)
  const makeFallbackWhale = (scale) => {
    const g = new THREE.Group();
    const m = mkMat(new THREE.MeshStandardMaterial({ color: '#4589c9', flatShading: true, roughness: 0.45, metalness: 0.15 }));
    const body = new THREE.Mesh(mkGeo(new THREE.ConeGeometry(0.55 * scale, 2.2 * scale, 6)), m);
    body.rotation.z = -Math.PI / 2;
    g.add(body);
    return g;
  };
  let miniWhaleModel = makeFallbackWhale(0.18);
  miniWhaleWrap.add(miniWhaleModel);
  let giantWhaleModel = makeFallbackWhale(1.8);
  giantWhaleWrap.add(giantWhaleModel);
  let whaleNativeReady = false;
  let metheadAttached = false;
  let whaleHeightAtScale1 = 0.36; // fallback normalized height

  // Miniature 1992 Virtual Hand pointer following the drawing cursor
  const handWrap = new THREE.Group();
  stage.add(handWrap);
  const handFallback = new THREE.Mesh(
    mkGeo(new THREE.BoxGeometry(0.14, 0.24, 0.08)),
    mkMat(new THREE.MeshStandardMaterial({ color: '#e2c0a4', flatShading: true, roughness: 0.45 }))
  );
  handWrap.add(handFallback);
  let handAttached = false;

  // Dynamic glowing swimming current line (preallocated 256 points!)
  const strokePts = [];
  const strokeLineGeo = mkGeo(new THREE.BufferGeometry());
  const strokeArr = new Float32Array(MAX_STROKE_PTS * 3);
  strokeLineGeo.setAttribute('position', new THREE.BufferAttribute(strokeArr, 3));
  const strokeMat = mkMat(new THREE.LineBasicMaterial({ color: '#5ef6ff', transparent: true, opacity: 0.92, toneMapped: false }));
  const strokeLine = new THREE.Line(strokeLineGeo, strokeMat);
  strokeLine.frustumCulled = false;
  stage.add(strokeLine);

  // Cathedral-scale replay ribbon
  const replayGeo = mkGeo(new THREE.BufferGeometry());
  const replayArr = new Float32Array(MAX_STROKE_PTS * 3);
  replayGeo.setAttribute('position', new THREE.BufferAttribute(replayArr, 3));
  const replayMat = mkMat(new THREE.LineBasicMaterial({ color: '#ffcf56', transparent: true, opacity: 0.85, toneMapped: false }));
  const replayLine = new THREE.Line(replayGeo, replayMat);
  replayLine.frustumCulled = false;
  replayLine.visible = false;
  root.add(replayLine);

  // 96 instanced wake bubbles (zero per-frame allocs!)
  const BUBBLE_COUNT = 96;
  const bubbleGeo = mkGeo(new THREE.SphereGeometry(0.06, 6, 5));
  const bubbleMat = mkMat(new THREE.MeshBasicMaterial({ color: '#8ff6ff', transparent: true, opacity: 0.58, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  const bubbleMesh = new THREE.InstancedMesh(bubbleGeo, bubbleMat, BUBBLE_COUNT);
  bubbleMesh.visible = false;
  bubbleMesh.frustumCulled = false;
  root.add(bubbleMesh);
  const bubblePos = new Float32Array(BUBBLE_COUNT * 3);
  const bubbleAge = new Float32Array(BUBBLE_COUNT).fill(99);
  const _bMat = new THREE.Matrix4();
  const _bPos = new THREE.Vector3();
  const _bScale = new THREE.Vector3();
  const _bQuat = new THREE.Quaternion();
  let bubbleHead = 0;

  // World-locked installation banner
  const bannerTexs = {
    MEASURE: mkTex(makeBannerTex('CAN YOU GET ME THROUGH?', '1992 · 100 mm GAP  |  1995 · 43.35 m WHALE', '#2cf0ff')),
    DRAWING: mkTex(makeBannerTex('DRAW ITS WAY HOME', 'Sweep through all 4 musical stem apertures', '#ffcf56')),
    CROSSING: mkTex(makeBannerTex('70 TRIANGLES. 100 MILLIMETRES.', '92.19 mm whale · 3.91 mm spare top & bottom', '#3ce5a4')),
    REPLAY: mkTex(makeBannerTex('THE CATHEDRAL REMEMBERS', 'Swimming your exact path with 4 spatial stems', '#ff47c2')),
    FAREWELL: mkTex(makeBannerTex('SWIM AGAIN?', 'Touch the whale or press G to finish', '#ffcf56')),
  };
  const bannerMat = mkMat(new THREE.MeshBasicMaterial({ map: bannerTexs.MEASURE, transparent: true, opacity: 0.94, depthWrite: false, side: THREE.DoubleSide, toneMapped: false }));
  const banner = new THREE.Mesh(mkGeo(new THREE.PlaneGeometry(2.15, 0.36)), bannerMat);
  banner.position.set(0, -0.78, 0.35);
  stage.add(banner);

  // State machine variables
  let state = MIGRATION_STATES.IDLE;
  let stateTime = 0;
  let collected = []; // ordered aperture ids
  let activeOwner = null;
  let replayCurve = null;
  let bumpTimer = 0;
  let replayT = 0;
  let crossT = 0;
  let farewellTouchCount = 0;
  let bubbleTimer = 0;
  let audioOverrideActive = false;
  let lastCompletedScore = null;
  let stemPosOut = {
    drums: new THREE.Vector3(),
    bass: new THREE.Vector3(),
    synths: new THREE.Vector3(),
    fx: new THREE.Vector3(),
  };

  const _tmpW = new THREE.Vector3();
  const _tmpP = new THREE.Vector3();
  const _tmpDir = new THREE.Vector3();
  const _tmpHit = new THREE.Vector3();
  const _tmpNormal = new THREE.Vector3(0, 0, 1);

  function setBanner(key) {
    const tex = bannerTexs[key];
    if (!tex) return;
    bannerMat.map = tex;
    bannerMat.needsUpdate = true;
  }

  function whaleScaleForCount(n) {
    // Exact Codex Astra 6.3 formula: 1 / (32 * 2^(n/2)) -> at n=4, 1/128 = 92.1875 mm height!
    return 1 / (32 * Math.pow(2, n / 2));
  }

  function whaleHeightMeters(n = collected.length) {
    return WHALE_NATIVE_HEIGHT_M * whaleScaleForCount(n);
  }

  function applyMiniWhaleScale() {
    const h = whaleHeightMeters(collected.length);
    const s = h / Math.max(0.01, whaleHeightAtScale1);
    miniWhaleWrap.scale.setScalar(s);
  }

  function setSourceAssets({ metheadObj = null, whaleObj = null, handObj = null }) {
    if (metheadObj && !metheadAttached) {
      headPlaceholder.visible = false;
      const clone = metheadObj.clone(true);
      clone.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(clone);
      const sz = b.getSize(new THREE.Vector3());
      const sc = 0.44 / Math.max(sz.x, sz.y, sz.z, 0.01);
      clone.scale.setScalar(sc);
      clone.updateMatrixWorld(true);
      const b2 = new THREE.Box3().setFromObject(clone);
      const c2 = b2.getCenter(new THREE.Vector3());
      clone.position.set(-c2.x, -b2.min.y, -c2.z); // bottom rests EXACTLY at y = 0 -> seam y = +0.05!
      headMount.add(clone);
      metheadAttached = true;
    }
    if (whaleObj && !whaleNativeReady) {
      miniWhaleWrap.remove(miniWhaleModel);
      giantWhaleWrap.remove(giantWhaleModel);
      const m1 = whaleObj.clone(true);
      m1.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(m1);
      const sz = b.getSize(new THREE.Vector3());
      const c = b.getCenter(new THREE.Vector3());
      m1.position.set(-c.x, -c.y, -c.z);
      const wNorm = new THREE.Group();
      wNorm.add(m1);
      whaleHeightAtScale1 = Math.max(0.01, sz.y);
      miniWhaleModel = wNorm;
      miniWhaleWrap.add(miniWhaleModel);

      const m2 = wNorm.clone(true);
      const giantScale = 1.75 / Math.max(0.01, sz.y);
      m2.scale.setScalar(giantScale);
      // Native whale snout points along +X; rotate -90 deg about Y so lookAt(+Z) swims nose-first!
      m2.rotation.y = -Math.PI / 2;
      giantWhaleModel = m2;
      giantWhaleWrap.add(giantWhaleModel);
      whaleNativeReady = true;
      applyMiniWhaleScale();
    }
    if (handObj && !handAttached) {
      handFallback.visible = false;
      const h = handObj.clone(true);
      h.updateMatrixWorld(true);
      const b = new THREE.Box3().setFromObject(h);
      const sz = b.getSize(new THREE.Vector3());
      const sc = 0.28 / Math.max(sz.x, sz.y, sz.z, 0.01);
      h.scale.setScalar(sc);
      handWrap.add(h);
      handAttached = true;
    }
  }

  function clearAudioOverrides() {
    if (audioOverrideActive) {
      sound?.clearAllStemWorldOverrides?.(true);
      audioOverrideActive = false;
    }
  }

  function resetStroke() {
    strokePts.length = 0;
    strokeLineGeo.setDrawRange(0, 0);
    replayLine.visible = false;
    replayCurve = null;
  }

  function start(camera = null) {
    state = MIGRATION_STATES.MEASURE;
    stateTime = 0;
    collected = [];
    activeOwner = null;
    bumpTimer = 0;
    crossT = 0;
    replayT = 0;
    farewellTouchCount = 0;
    bubbleAge.fill(99);
    bubbleMesh.visible = false;
    giantWhaleWrap.visible = false;
    miniWhaleWrap.visible = true;
    pedGroup.visible = true;
    handWrap.visible = true;
    strokeLine.visible = true;
    seamBandMat.color.set('#2cf0ff');
    seamBandMat.opacity = 0.16;
    for (const a of apertures) {
      a.collected = false;
      a.mat.uniforms.uCollected.value = 0;
      a.mesh.visible = true;
    }
    resetStroke();
    bracketMat.color.set('#2cf0ff');
    setBanner('MEASURE');

    // Anchor stage comfortably 3.4 m ahead of the Gap vista camera (stationary visitor!)
    if (camera) {
      camera.getWorldPosition(_tmpP);
      camera.getWorldDirection(_tmpDir);
      _tmpDir.y = 0;
      if (_tmpDir.lengthSq() < 1e-4) _tmpDir.set(0, 0, -1);
      _tmpDir.normalize();
      stage.position.set(_tmpP.x + _tmpDir.x * 3.4, Math.max(1.55, _tmpP.y - 0.12), _tmpP.z + _tmpDir.z * 3.4);
      stage.lookAt(_tmpP.x, stage.position.y, _tmpP.z);
    } else {
      stage.position.set(0, 2.0, -1.6);
      stage.rotation.set(0, 0, 0);
    }
    stage.updateMatrixWorld(true);
    _tmpNormal.set(0, 0, 1).applyQuaternion(stage.quaternion).normalize();
    drawPlane.setFromNormalAndCoplanarPoint(_tmpNormal, stage.position);

    miniWhaleWrap.position.set(-0.92, -0.05, 0.24);
    miniWhaleWrap.rotation.set(0, 0, 0);
    applyMiniWhaleScale();
    handWrap.position.set(-0.78, -0.10, 0.34);
    root.visible = true;
    onToast?.('The 100 mm Whale — Draw a current through all 4 apertures!', 3200);
    onStateChange?.(getDebugState());
    return true;
  }

  function pushStrokePoint(localX, localY, localZ = 0.16) {
    if (strokePts.length >= MAX_STROKE_PTS) return false;
    const prev = strokePts.length > 0 ? strokePts[strokePts.length - 1] : null;
    if (prev) {
      const dist = Math.hypot(localX - prev.x, localY - prev.y);
      if (dist < 0.03) return false;
      // Swept segment-to-circle intersection against all 4 musical stem apertures!
      for (const a of apertures) {
        if (a.collected) continue;
        if (segmentToCircle2D(prev.x, prev.y, localX, localY, a.local[0], a.local[1], a.r + 0.08)) {
          collectAperture(a);
        }
      }
    }
    strokePts.push(new THREE.Vector3(localX, localY, localZ));
    const idx = (strokePts.length - 1) * 3;
    strokeArr[idx] = localX; strokeArr[idx + 1] = localY; strokeArr[idx + 2] = localZ;
    strokeLineGeo.setDrawRange(0, strokePts.length);
    strokeLineGeo.attributes.position.needsUpdate = true;
    return true;
  }

  function collectAperture(a) {
    if (a.collected) return;
    a.collected = true;
    collected.push(a.id);
    a.mat.uniforms.uCollected.value = 1;
    applyMiniWhaleScale();
    onChime?.(collected.length === 4 ? 659.25 : 293.66 + collected.length * 65);
    if (collected.length === 4) {
      bracketMat.color.set('#ffcf56');
      seamBandMat.color.set('#3ce5a4');
      seamBandMat.opacity = 0.28;
      onToast?.('4/4 STEMS CAPTURED · 92.19 mm whale ready for the 100 mm gap!', 3200);
    }
  }

  function beginCrossingOrBump() {
    if (collected.length < 4) {
      bumpTimer = 0.9;
      state = MIGRATION_STATES.DRAWING;
      onToast?.(`Too wide (${Math.round(whaleHeightMeters() * 1000)} mm)! Collect ${4 - collected.length} more stem aperture(s).`, 2400);
      return false;
    }
    state = MIGRATION_STATES.CROSSING;
    stateTime = 0;
    crossT = 0;
    handWrap.visible = false;
    setBanner('CROSSING');
    onChime?.(587.33);
    return true;
  }

  function buildCathedralReplayCurve() {
    // Normalize the visitor's handwritten stroke uniformly into a 10 m sanctuary loop!
    const raw = strokePts.length >= 4
      ? strokePts.map((p) => p.clone())
      : [
          new THREE.Vector3(-1.2, 0.2, 0),
          new THREE.Vector3(-0.6, 0.6, 0),
          new THREE.Vector3(0.0, 0.0, 0),
          new THREE.Vector3(0.6, 0.6, 0),
          new THREE.Vector3(1.2, 0.1, 0),
        ];
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    for (const p of raw) {
      if (p.x < minX) minX = p.x; if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y; if (p.y > maxY) maxY = p.y;
    }
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const span = Math.max(0.5, maxX - minX, maxY - minY);
    const k = 10.5 / span;
    const worldPts = raw.map((p, i) => {
      const u = i / Math.max(1, raw.length - 1);
      return new THREE.Vector3(
        (p.x - cx) * k,
        4.45 + (p.y - cy) * k * 0.48,
        -4.2 + Math.sin(u * Math.PI * 2) * 2.0
      );
    });
    // Sample into replay line geometry
    const sampleCount = Math.min(MAX_STROKE_PTS, Math.max(24, worldPts.length));
    const curve = new THREE.CatmullRomCurve3(worldPts, false, 'centripetal');
    for (let i = 0; i < sampleCount; i++) {
      const pt = curve.getPoint(i / (sampleCount - 1));
      replayArr[i * 3] = pt.x; replayArr[i * 3 + 1] = pt.y; replayArr[i * 3 + 2] = pt.z;
    }
    replayGeo.setDrawRange(0, sampleCount);
    replayGeo.attributes.position.needsUpdate = true;
    replayLine.visible = true;
    return curve;
  }

  function updatePointer(raycaster, sourceId = 'desktop') {
    if (state !== MIGRATION_STATES.DRAWING && state !== MIGRATION_STATES.MEASURE) return false;
    if (activeOwner && sourceId !== activeOwner) return false;
    if (!raycaster?.ray?.intersectPlane(drawPlane, _tmpHit)) return false;
    stage.worldToLocal(_tmpHit);
    const lx = Math.max(-1.6, Math.min(1.6, _tmpHit.x));
    const ly = Math.max(-0.8, Math.min(0.85, _tmpHit.y));
    handWrap.position.set(lx, ly, 0.24);
    if (state === MIGRATION_STATES.DRAWING) {
      pushStrokePoint(lx, ly, 0.16);
      // Direct gentle check on aperture proximity even for first point
      for (const a of apertures) {
        if (!a.collected && Math.hypot(lx - a.local[0], ly - a.local[1]) <= a.r + 0.08) {
          collectAperture(a);
        }
      }
      return true;
    }
    return false;
  }

  function select(raycaster, sourceId = 'desktop') {
    if (state === MIGRATION_STATES.IDLE) return false;
    if (state === MIGRATION_STATES.MEASURE) {
      state = MIGRATION_STATES.DRAWING;
      activeOwner = sourceId;
      setBanner('DRAWING');
      updatePointer(raycaster, sourceId);
      return true;
    }
    if (state === MIGRATION_STATES.DRAWING) {
      if (activeOwner && sourceId !== activeOwner) return false;
      return beginCrossingOrBump();
    }
    if (state === MIGRATION_STATES.FAREWELL) {
      farewellTouchCount += 1;
      onChime?.(523.25);
      cancel();
      return true;
    }
    return false;
  }

  function testMigrationRay(sourceId, u, v) {
    // Deterministic QA driver mapping normalized [0..1] x [0..1] straight onto installation plane!
    if (state === MIGRATION_STATES.IDLE) return false;
    if (state === MIGRATION_STATES.MEASURE) {
      state = MIGRATION_STATES.DRAWING;
      activeOwner = sourceId;
      setBanner('DRAWING');
    }
    if (state === MIGRATION_STATES.DRAWING && (!activeOwner || activeOwner === sourceId)) {
      const lx = -1.5 + Math.max(0, Math.min(1, u)) * 3.0;
      const ly = -0.65 + Math.max(0, Math.min(1, v)) * 1.3;
      handWrap.position.set(lx, ly, 0.24);
      pushStrokePoint(lx, ly, 0.16);
      for (const a of apertures) {
        if (!a.collected && Math.hypot(lx - a.local[0], ly - a.local[1]) <= a.r + 0.08) {
          collectAperture(a);
        }
      }
      return true;
    }
    return false;
  }

  function triggerCrossingForQA() {
    return beginCrossingOrBump();
  }

  function spawnBubble(pos) {
    const i = bubbleHead;
    bubbleHead = (bubbleHead + 1) % BUBBLE_COUNT;
    bubblePos[i * 3] = pos.x + (Math.random() - 0.5) * 0.28;
    bubblePos[i * 3 + 1] = pos.y + (Math.random() - 0.5) * 0.22;
    bubblePos[i * 3 + 2] = pos.z + (Math.random() - 0.5) * 0.28;
    bubbleAge[i] = 0;
  }

  function update(dt, time, _camera, rf = null, alpha = 1.0) {
    if (state === MIGRATION_STATES.IDLE) return;
    const safeDt = Math.max(0, Math.min(0.25, dt || 0));
    stateTime += safeDt;
    root.visible = alpha > 0.02;
    if (alpha <= 0.02) {
      cancel();
      return;
    }

    const rPulse = rf?.active ? (rf.drumsPulse ?? 0) : 0;
    const rBass = rf?.active ? (rf.bass ?? 0) : 0;
    const rSyn = rf?.active ? (rf.synths ?? 0) : 0;
    const rFx = rf?.active ? (rf.fx ?? 0) : 0;
    const roleVals = { drums: rPulse, bass: rBass, synths: rSyn, fx: rFx };

    for (const a of apertures) {
      a.mat.uniforms.uTime.value = time;
      a.mat.uniforms.uPulse.value = roleVals[a.role] || 0;
      a.mesh.visible = state === MIGRATION_STATES.MEASURE || state === MIGRATION_STATES.DRAWING;
    }

    if (bumpTimer > 0) {
      bumpTimer = Math.max(0, bumpTimer - safeDt);
      miniWhaleWrap.rotation.z = Math.sin(bumpTimer * 18) * 0.35;
    } else if (state === MIGRATION_STATES.MEASURE || state === MIGRATION_STATES.DRAWING) {
      miniWhaleWrap.rotation.z = 0;
      if (strokePts.length > 0) {
        const tgt = strokePts[Math.max(0, strokePts.length - 1)];
        miniWhaleWrap.position.lerp(tgt, Math.min(1, safeDt * 6.5));
      } else {
        miniWhaleWrap.position.y = -0.05 + Math.sin(time * 2.1) * 0.06;
      }
    }

    if (state === MIGRATION_STATES.CROSSING) {
      crossT = Math.min(1, crossT + safeDt / 3.2);
      const z = -0.95 + crossT * 1.90;
      miniWhaleWrap.position.set(0, 0, z);
      miniWhaleWrap.rotation.set(0, -Math.PI / 2, 0);
      if (crossT >= 1) {
        state = MIGRATION_STATES.CATHEDRAL_REPLAY;
        stateTime = 0;
        replayT = 0;
        miniWhaleWrap.visible = false;
        pedGroup.visible = false;
        handWrap.visible = false;
        strokeLine.visible = false;
        giantWhaleWrap.visible = true;
        bubbleMesh.visible = true;
        replayCurve = buildCathedralReplayCurve();
        setBanner('REPLAY');
        onChime?.(392.0);
      }
    } else if (state === MIGRATION_STATES.CATHEDRAL_REPLAY && replayCurve) {
      replayT = Math.min(1, replayT + safeDt / 7.5);
      replayCurve.getPoint(replayT, _tmpW);
      giantWhaleWrap.position.copy(_tmpW);
      replayCurve.getTangent(replayT, _tmpDir);
      giantWhaleWrap.lookAt(_tmpW.x + _tmpDir.x, _tmpW.y + _tmpDir.y, _tmpW.z + _tmpDir.z);

      bubbleTimer += safeDt;
      if (bubbleTimer >= 0.06) {
        bubbleTimer = 0;
        spawnBubble(_tmpW);
      }

      // Live spatial stem migration: all 4 Studio HRTF stems swim along the whale's wake!
      if (sound?._studioPlaying && sound.spatialMode === '3d') {
        const uLead = Math.min(1, replayT + 0.02);
        const uMid = Math.max(0, replayT - 0.05);
        const uTail = Math.max(0, replayT - 0.14);
        replayCurve.getPoint(uLead, stemPosOut.drums);
        stemPosOut.bass.copy(_tmpW);
        replayCurve.getPoint(uMid, stemPosOut.synths);
        replayCurve.getPoint(uTail, stemPosOut.fx);
        sound.setStemWorldOverride('drums', { x: stemPosOut.drums.x, y: stemPosOut.drums.y, z: stemPosOut.drums.z });
        sound.setStemWorldOverride('bass', { x: stemPosOut.bass.x, y: stemPosOut.bass.y, z: stemPosOut.bass.z });
        sound.setStemWorldOverride('synths', { x: stemPosOut.synths.x, y: stemPosOut.synths.y, z: stemPosOut.synths.z });
        sound.setStemWorldOverride('fx', { x: stemPosOut.fx.x, y: stemPosOut.fx.y, z: stemPosOut.fx.z });
        audioOverrideActive = true;
      }

      if (replayT >= 1) {
        state = MIGRATION_STATES.FAREWELL;
        stateTime = 0;
        const roleOrder = collected.map((id) => APERTURE_TO_ROLE[id]).filter(Boolean);
        lastCompletedScore = {
          points: resampleStrokeByArcLength(strokePts, 49),
          roleOrder: roleOrder.length > 0 ? roleOrder : ['drums', 'bass', 'synths', 'fx'],
          pointCount: 49,
          completedAt: Math.round(performance.now()),
        };
        setBanner('FAREWELL');
        onChime?.(523.25);
        onScoreComplete?.(lastCompletedScore);
      }
    } else if (state === MIGRATION_STATES.FAREWELL) {
      giantWhaleWrap.position.y += Math.sin(time * 1.4) * safeDt * 0.08;
    }

    // Update wake bubbles (instanced, zero alloc!)
    if (bubbleMesh.visible) {
      for (let i = 0; i < BUBBLE_COUNT; i++) {
        bubbleAge[i] += safeDt;
        const age = bubbleAge[i];
        if (age > 2.8) {
          _bScale.set(0, 0, 0);
          _bMat.compose(_bPos.set(0, -100, 0), _bQuat, _bScale);
        } else {
          const s = (1 - age / 2.8) * (1 + rFx * 0.4);
          _bPos.set(bubblePos[i * 3], bubblePos[i * 3 + 1] + age * 0.55, bubblePos[i * 3 + 2]);
          _bScale.setScalar(s);
          _bMat.compose(_bPos, _bQuat, _bScale);
        }
        bubbleMesh.setMatrixAt(i, _bMat);
      }
      bubbleMesh.instanceMatrix.needsUpdate = true;
    }

    // Live uncollected stems stay parked at their apertures during DRAWING
    if ((state === MIGRATION_STATES.DRAWING || state === MIGRATION_STATES.MEASURE) && sound?._studioPlaying && sound.spatialMode === '3d') {
      for (const a of apertures) {
        a.mesh.getWorldPosition(_tmpW);
        if (a.collected) miniWhaleWrap.getWorldPosition(_tmpW);
        sound.setStemWorldOverride(a.role, { x: _tmpW.x, y: _tmpW.y, z: _tmpW.z });
      }
      audioOverrideActive = true;
    }
  }

  function cancel() {
    if (state === MIGRATION_STATES.IDLE) return false;
    state = MIGRATION_STATES.IDLE;
    activeOwner = null;
    root.visible = false;
    giantWhaleWrap.visible = false;
    bubbleMesh.visible = false;
    clearAudioOverrides();
    resetStroke();
    onStateChange?.(getDebugState());
    return true;
  }

  function getDebugState() {
    return {
      state,
      active: state !== MIGRATION_STATES.IDLE,
      collected: [...collected],
      collectedCount: collected.length,
      whaleHeightMeters: Number(whaleHeightMeters(collected.length).toFixed(7)),
      seamHeightMeters: SEAM_HEIGHT_M,
      clearanceEachSideMm: Number((((SEAM_HEIGHT_M - whaleHeightMeters(collected.length)) * 500)).toFixed(3)),
      strokePointCount: strokePts.length,
      activeOwner,
      crossT: Number(crossT.toFixed(3)),
      replayT: Number(replayT.toFixed(3)),
      audioOverrideActive,
      farewellTouchCount,
      whaleNativeReady,
      hasCompletedScore: Boolean(lastCompletedScore),
    };
  }

  function dispose() {
    cancel();
    parentGroup.remove(root);
    for (const g of ownedGeos) g.dispose();
    for (const m of ownedMats) m.dispose();
    for (const t of ownedTexs) t.dispose();
  }

  return {
    start,
    select,
    updatePointer,
    testMigrationRay,
    triggerCrossingForQA,
    update,
    setSourceAssets,
    cancel,
    dispose,
    getDebugState,
    getLastScore: () => lastCompletedScore,
    isActive: () => state !== MIGRATION_STATES.IDLE,
    seamTarget,
  };
}
