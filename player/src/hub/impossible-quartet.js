/**
 * Sprint 52 — THE IMPOSSIBLE QUARTET (strictly tagged NEW — zero AI assets, zero extra GLB fetches).
 *
 * Converged from Codex Astra 6.3 + Claude Opus Sprint 52 proposals:
 *   Whenever a visitor inhabits a real 1990s actor with a House Band stem stone inside
 *   any exhibit (Enhanced mode), House Band bakes an independent, normalized pose snapshot
 *   (<= 1,024 tris, zero retained exhibit references). Back in the Festival Hub, pressing B
 *   (or tapping the Quest wrist "Band ✦" button) unfolds up to 4 cross-era sculptures
 *   (e.g., 1992 Hand playing drums beside a 1995 Whale playing bass, 1995 Dragon playing
 *   synths, 1997 Temple Orb playing FX) on a glowing crescent stage 3.4 m ahead of the visitor.
 *
 *   Live Studio 3D HRTF stems follow each sculpture via setStemWorldOverride(), so visitors
 *   can walk around their curated 1992–1997 ensemble and hear each instrument separately.
 */

import * as THREE from 'three';
import { ROLE_COLORS, ROLE_ORDER } from '../visuals/house-band.js';

export const QUARTET_STATES = {
  IDLE: 'IDLE',
  UNFOLD: 'UNFOLD',
  PERFORM: 'PERFORM',
  BOW: 'BOW',
};

const UNFOLD_DUR = 2.4;
const PERFORM_DUR = 12.0;
const BOW_DUR = 1.6;

function makeLabelTexture(topText, bottomText, accent) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(8, 12, 26, 0.90)';
  ctx.fillRect(4, 8, 504, 112);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(6, 10, 500, 108);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText(topText, 256, 46);
  ctx.fillStyle = accent;
  ctx.font = '600 26px system-ui, sans-serif';
  ctx.fillText(bottomText, 256, 88);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const PRELUDE_DUR = 1.0;
const WRITE_DUR = 8.0;
const RIBBON_HALF_W = 0.055;

function makePlaybillTexture(count, eraSpan, hasScore = false) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 160;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(8, 12, 26, 0.92)';
  ctx.fillRect(6, 8, 1012, 144);
  ctx.strokeStyle = '#ffcf56';
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 10, 1008, 140);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 46px system-ui, sans-serif';
  ctx.fillText(hasScore ? 'THE FIFTH PLAYER' : 'THE IMPOSSIBLE QUARTET', 512, 60);
  ctx.fillStyle = '#ffcf56';
  ctx.font = '600 26px system-ui, sans-serif';
  ctx.fillText(
    hasScore
      ? `COMPOSED IN THE GAP  ·  PERFORMED BY ${eraSpan}  ·  CONDUCTED BY YOU`
      : `${eraSpan}  ·  ${count} LIVE SPATIAL ${count === 1 ? 'SCULPTURE' : 'SCULPTURES'}  ·  WALK AROUND`,
    512,
    112
  );
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeFallbackGeo(role) {
  if (role === 'drums') return new THREE.BoxGeometry(0.52, 0.52, 0.52);
  if (role === 'bass') return new THREE.OctahedronGeometry(0.38, 0);
  if (role === 'synths') return new THREE.IcosahedronGeometry(0.34, 0);
  return new THREE.TetrahedronGeometry(0.38, 0);
}

function shortEra(eraStr) {
  const m = String(eraStr || '').match(/19\d\d/);
  return m ? m[0] : '1990s';
}

export function createImpossibleQuartet({
  hubGroup,
  sound = null,
  getCaptures = null,
  getMigrationScore = null,
  isEligible = null,
  onToast = null,
  onChime = null,
  onStateChange = null,
}) {
  const stageRoot = new THREE.Group();
  stageRoot.name = 'ImpossibleQuartetStage';
  stageRoot.visible = false;
  hubGroup.add(stageRoot);

  // Persistent lightweight stage primitives (disposed in dispose())
  const baseGeos = [];
  const baseMats = [];
  const mkBaseGeo = (g) => { baseGeos.push(g); return g; };
  const mkBaseMat = (m) => { baseMats.push(m); return m; };

  const stageFloorMat = mkBaseMat(new THREE.MeshBasicMaterial({
    color: '#0e1326',
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    side: THREE.DoubleSide,
  }));
  const stageFloor = new THREE.Mesh(mkBaseGeo(new THREE.CircleGeometry(2.65, 48)), stageFloorMat);
  stageFloor.rotation.x = -Math.PI / 2;
  stageFloor.position.y = 0.04;
  stageRoot.add(stageFloor);

  const outerRingMat = mkBaseMat(new THREE.MeshBasicMaterial({
    color: '#2cf0ff',
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  }));
  const outerRing = new THREE.Mesh(mkBaseGeo(new THREE.RingGeometry(2.55, 2.66, 64)), outerRingMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.05;
  stageRoot.add(outerRing);

  const innerRingMat = mkBaseMat(new THREE.MeshBasicMaterial({
    color: '#ff47c2',
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  }));
  const innerRing = new THREE.Mesh(mkBaseGeo(new THREE.RingGeometry(1.55, 1.62, 48)), innerRingMat);
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.05;
  stageRoot.add(innerRing);

  const playbillGeo = mkBaseGeo(new THREE.PlaneGeometry(3.15, 0.48));
  const playbillMat = mkBaseMat(new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  }));
  const playbillMesh = new THREE.Mesh(playbillGeo, playbillMat);
  playbillMesh.position.set(0, 0.28, 2.05);
  stageRoot.add(playbillMesh);
  let playbillTex = null;

  const performersGroup = new THREE.Group();
  stageRoot.add(performersGroup);

  // Per-performance owned resources (disposed cleanly on every cancel/exit)
  let dynGeos = [];
  let dynMats = [];
  let dynTexs = [];
  let performers = []; // { role, exhibitId, hostId, label, era, wrap, mesh, mat, basePos, baseScale, triCount, plinthMat }
  let activeScore = null; // { points: [[x,y]...], roleOrder: [...], worldPts: Vector3[], writers: [], segRanges: [] }
  let ribbonMesh = null;
  let ribbonGeo = null;
  let ribbonMat = null;
  let scorePhase = 'NONE';
  let writerRole = null;
  let scoreProgress = 0;
  let visibleSegments = 0;

  let state = QUARTET_STATES.IDLE;
  let phaseTime = 0;
  let totalTime = 0;
  let audioOverrideActive = false;
  let smoothVals = { drums: 0, bass: 0, synths: 0, fx: 0 };

  const _tmpPos = new THREE.Vector3();
  const _tmpDir = new THREE.Vector3();
  const _tmpWorld = new THREE.Vector3();
  const _overrideVec = { x: 0, y: 0, z: 0 };

  function clearDynamic() {
    while (performersGroup.children.length > 0) {
      performersGroup.remove(performersGroup.children[0]);
    }
    for (const g of dynGeos) g.dispose();
    for (const m of dynMats) m.dispose();
    for (const t of dynTexs) t.dispose();
    dynGeos = [];
    dynMats = [];
    dynTexs = [];
    performers = [];
    activeScore = null;
    ribbonMesh = null;
    ribbonGeo = null;
    ribbonMat = null;
    scorePhase = 'NONE';
    writerRole = null;
    scoreProgress = 0;
    visibleSegments = 0;
    if (playbillTex) {
      playbillTex.dispose();
      playbillTex = null;
    }
    playbillMat.map = null;
  }

  function clearAudioOverrides(immediate = true) {
    if (audioOverrideActive) {
      sound?.clearAllStemWorldOverrides?.(immediate);
      audioOverrideActive = false;
    }
  }

  function checkReady() {
    if (typeof isEligible === 'function') {
      const r = isEligible();
      if (r && r.ok === false) return r;
    }
    return { ok: true };
  }

  function trigger(camera = null) {
    if (state !== QUARTET_STATES.IDLE) {
      cancel();
      return { ok: true, cancelled: true };
    }
    const el = checkReady();
    if (!el.ok) {
      const msg = el.reason === 'stereo'
        ? 'Switch Spatial Audio to 3D HRTF to summon the Quartet.'
        : el.reason === 'audioOff'
          ? 'Turn Audio On to summon the Impossible Quartet.'
          : 'Impossible Quartet requires live Enhanced Hub audio.';
      onToast?.(msg, 2800);
      return { ok: false, reason: el.reason };
    }

    const rawCaps = getCaptures?.() || {};
    const ordered = ROLE_ORDER.map((r) => rawCaps[r]).filter(Boolean);
    if (ordered.length === 0) {
      onToast?.('Inhabit a 1990s actor with House Band (B) inside any exhibit first!', 3400);
      return { ok: false, reason: 'empty' };
    }

    clearDynamic();

    // Anchor stage grounded at y = 0.02, adapting distance & scale for desktop overview vs VR floor!
    if (camera) {
      camera.getWorldPosition(_tmpPos);
      camera.getWorldDirection(_tmpDir);
      _tmpDir.y = 0;
      if (_tmpDir.lengthSq() < 1e-4) _tmpDir.set(0, 0, -1);
      _tmpDir.normalize();
      const isElevated = _tmpPos.y >= 3.0;
      const distAhead = isElevated ? 15.0 : 4.0;
      stageRoot.scale.setScalar(isElevated ? 1.38 : 1.0);
      stageRoot.position.set(_tmpPos.x + _tmpDir.x * distAhead, 0.02, _tmpPos.z + _tmpDir.z * distAhead);
      stageRoot.lookAt(_tmpPos.x, 0.02, _tmpPos.z);
    } else {
      stageRoot.scale.setScalar(1.38);
      stageRoot.position.set(0, 0.02, 13.6);
      stageRoot.rotation.set(0, 0, 0);
    }

    // Build semicircular crescent facing the visitor (+Z local)
    const count = ordered.length;
    const radius = 1.95;
    const arcSpan = count === 1 ? 0 : Math.min(Math.PI * 0.72, 0.68 * (count - 1));
    const years = [];

    ordered.forEach((cap, idx) => {
      const color = ROLE_COLORS[cap.role] || '#2cf0ff';
      const frac = count === 1 ? 0 : idx / (count - 1) - 0.5;
      const angle = frac * arcSpan;
      const px = Math.sin(angle) * radius;
      const pz = -Math.cos(angle) * radius + 0.65;
      const basePos = new THREE.Vector3(px, 0.88, pz);

      const wrap = new THREE.Group();
      wrap.position.set(px, 0.05, pz);
      performersGroup.add(wrap);

      // Sleek illuminated floor plinth disc directly underneath each sculpture
      const plinthGeo = new THREE.CylinderGeometry(0.46, 0.54, 0.14, 16);
      const plinthMat = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      dynGeos.push(plinthGeo);
      dynMats.push(plinthMat);
      const plinth = new THREE.Mesh(plinthGeo, plinthMat);
      plinth.position.set(px, 0.08, pz);
      performersGroup.add(plinth);

      // Independent pose geometry (<= 1,024 tris) OR role-stone fallback
      let geo;
      let triCount = 0;
      if (cap.pose?.positions && cap.pose?.normals && cap.pose.triCount > 0) {
        geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(cap.pose.positions), 3));
        geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(cap.pose.normals), 3));
        triCount = cap.pose.triCount;
      } else {
        geo = makeFallbackGeo(cap.role);
        triCount = Math.floor((geo.index ? geo.index.count : geo.attributes.position.count) / 3);
      }
      dynGeos.push(geo);

      const mat = new THREE.MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.28,
        roughness: 0.34,
        metalness: 0.18,
        flatShading: true,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.0,
      });
      dynMats.push(mat);

      const mesh = new THREE.Mesh(geo, mat);
      const baseScale = cap.pose ? 1.05 : 1.0;
      mesh.scale.setScalar(baseScale);
      wrap.add(mesh);

      // Crisp wireframe silhouette edge highlight (REND386 museum-cast look!)
      const edgeGeo = new THREE.EdgesGeometry(geo, 22);
      const edgeMat = new THREE.LineBasicMaterial({
        color: '#ffffff',
        transparent: true,
        opacity: 0.58,
        toneMapped: false,
      });
      dynGeos.push(edgeGeo);
      dynMats.push(edgeMat);
      mesh.add(new THREE.LineSegments(edgeGeo, edgeMat));

      // World-space museum label card
      const yr = shortEra(cap.era);
      years.push(yr);
      const lblTex = makeLabelTexture(`${yr} · ${cap.label}`, cap.role.toUpperCase(), color);
      dynTexs.push(lblTex);
      const lblGeo = new THREE.PlaneGeometry(1.18, 0.30);
      const lblMat = new THREE.MeshBasicMaterial({
        map: lblTex,
        transparent: true,
        opacity: 0.94,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      dynGeos.push(lblGeo);
      dynMats.push(lblMat);
      const lbl = new THREE.Mesh(lblGeo, lblMat);
      lbl.position.set(px, 0.24, pz + 0.56);
      if (camera) {
        lbl.userData.faceCam = true;
      } else {
        lbl.lookAt(px * 0.25, 2.2, pz + 6.0);
      }
      performersGroup.add(lbl);

      performers.push({
        role: cap.role,
        exhibitId: cap.exhibitId,
        hostId: cap.hostId,
        label: cap.label,
        era: yr,
        wrap,
        mesh,
        mat,
        edgeMat,
        plinthMat,
        lbl,
        lblMat,
        basePos,
        baseScale,
        triCount,
        angle,
      });
    });

    const uniqYears = [...new Set(years)].sort();
    const eraSpan = uniqYears.length > 1 ? `${uniqYears[0]} ↔ ${uniqYears[uniqYears.length - 1]}` : (uniqYears[0] || '1992–1997');

    // Sprint 53: THE FIFTH PLAYER — load completed Gap migration signature if available!
    const rawScore = getMigrationScore?.();
    if (rawScore && Array.isArray(rawScore.points) && rawScore.points.length >= 2) {
      const worldPts = rawScore.points.map(([nx, ny], i) => {
        const u = i / Math.max(1, rawScore.points.length - 1);
        return new THREE.Vector3(
          nx * 1.95,
          2.25 + ny * 0.85,
          -0.25 + Math.sin(u * Math.PI * 2) * 0.35
        );
      });
      const availSet = new Set(performers.map((p) => p.role));
      const orderFromGap = (Array.isArray(rawScore.roleOrder) ? rawScore.roleOrder : ROLE_ORDER).filter((r) => availSet.has(r));
      const writers = [...orderFromGap];
      for (const p of performers) {
        if (!writers.includes(p.role)) writers.push(p.role);
      }
      const segCount = worldPts.length - 1;
      const posArr = new Float32Array(segCount * 6 * 3);
      const colArr = new Float32Array(segCount * 6 * 3);
      const wCount = Math.max(1, writers.length);
      const _cTmp = new THREE.Color();
      const _dTmp = new THREE.Vector3();
      const _nTmp = new THREE.Vector3();
      for (let s = 0; s < segCount; s++) {
        const wIdx = Math.min(wCount - 1, Math.floor((s / segCount) * wCount));
        const role = writers[wIdx];
        _cTmp.set(ROLE_COLORS[role] || '#2cf0ff');
        const p0 = worldPts[s];
        const p1 = worldPts[s + 1];
        _dTmp.subVectors(p1, p0);
        _nTmp.set(-_dTmp.y, _dTmp.x, 0);
        if (_nTmp.lengthSq() < 1e-8) _nTmp.set(0, 1, 0);
        _nTmp.normalize().multiplyScalar(RIBBON_HALF_W);
        const o = s * 18;
        // Triangle 1
        posArr[o + 0] = p0.x + _nTmp.x; posArr[o + 1] = p0.y + _nTmp.y; posArr[o + 2] = p0.z;
        posArr[o + 3] = p0.x - _nTmp.x; posArr[o + 4] = p0.y - _nTmp.y; posArr[o + 5] = p0.z;
        posArr[o + 6] = p1.x + _nTmp.x; posArr[o + 7] = p1.y + _nTmp.y; posArr[o + 8] = p1.z;
        // Triangle 2
        posArr[o + 9] = p1.x + _nTmp.x; posArr[o + 10] = p1.y + _nTmp.y; posArr[o + 11] = p1.z;
        posArr[o + 12] = p0.x - _nTmp.x; posArr[o + 13] = p0.y - _nTmp.y; posArr[o + 14] = p0.z;
        posArr[o + 15] = p1.x - _nTmp.x; posArr[o + 16] = p1.y - _nTmp.y; posArr[o + 17] = p1.z;
        for (let v = 0; v < 6; v++) {
          colArr[o + v * 3 + 0] = _cTmp.r;
          colArr[o + v * 3 + 1] = _cTmp.g;
          colArr[o + v * 3 + 2] = _cTmp.b;
        }
      }
      ribbonGeo = new THREE.BufferGeometry();
      ribbonGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      ribbonGeo.setAttribute('color', new THREE.BufferAttribute(colArr, 3));
      ribbonGeo.setDrawRange(0, 0);
      ribbonMat = new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.94,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      });
      dynGeos.push(ribbonGeo);
      dynMats.push(ribbonMat);
      ribbonMesh = new THREE.Mesh(ribbonGeo, ribbonMat);
      ribbonMesh.frustumCulled = false;
      performersGroup.add(ribbonMesh);
      activeScore = {
        worldPts,
        segCount,
        writers,
        roleOrder: writers,
      };
      scorePhase = 'PRELUDE';
      writerRole = writers[0] || null;
      scoreProgress = 0;
      visibleSegments = 0;
    }

    playbillTex = makePlaybillTexture(count, eraSpan, Boolean(activeScore));
    playbillMat.map = playbillTex;
    playbillMat.needsUpdate = true;

    state = QUARTET_STATES.UNFOLD;
    phaseTime = 0;
    totalTime = 0;
    smoothVals = { drums: 0, bass: 0, synths: 0, fx: 0 };
    stageRoot.visible = true;
    stageRoot.updateMatrixWorld(true);

    onChime?.(293.66);
    onToast?.(
      activeScore
        ? `The Fifth Player · ${count} sculptures performing your Gap signature!`
        : `The Impossible Quartet · ${count} cross-era ${count === 1 ? 'sculpture' : 'sculptures'} playing live!`,
      3400
    );
    onStateChange?.(getState());
    return { ok: true, count, eraSpan, hasScore: Boolean(activeScore), scoreOrder: activeScore ? [...activeScore.roleOrder] : null };
  }

  function cancel() {
    if (state === QUARTET_STATES.IDLE) return false;
    state = QUARTET_STATES.IDLE;
    phaseTime = 0;
    stageRoot.visible = false;
    clearDynamic();
    clearAudioOverrides(true);
    onStateChange?.(getState());
    return true;
  }

  function update(dt, _time, camera, rf = null) {
    if (state === QUARTET_STATES.IDLE) return;
    const el = checkReady();
    if (!el.ok) {
      cancel();
      return;
    }

    const safeDt = Math.max(0, Math.min(0.25, dt || 0));
    phaseTime += safeDt;
    totalTime += safeDt;

    const alphaS = 1 - Math.exp(-safeDt / 0.12);
    const rActive = Boolean(rf?.active);
    smoothVals.drums += ((rActive ? (rf.drumsPulse ?? 0) : 0) - smoothVals.drums) * alphaS;
    smoothVals.bass += ((rActive ? (rf.bass ?? 0) : 0) - smoothVals.bass) * alphaS;
    smoothVals.synths += ((rActive ? (rf.synths ?? 0) : 0) - smoothVals.synths) * alphaS;
    smoothVals.fx += ((rActive ? (rf.fx ?? 0) : 0) - smoothVals.fx) * alphaS;

    let stageAlpha = 1.0;
    if (state === QUARTET_STATES.UNFOLD) {
      const u = Math.min(1, phaseTime / UNFOLD_DUR);
      stageAlpha = u;
      outerRing.scale.setScalar(0.2 + 0.8 * u);
      innerRing.scale.setScalar(0.2 + 0.8 * u);
      if (u >= 1) {
        state = QUARTET_STATES.PERFORM;
        phaseTime = 0;
        onChime?.(440);
        onStateChange?.(getState());
      }
    } else if (state === QUARTET_STATES.PERFORM) {
      outerRing.scale.setScalar(1.0 + smoothVals.bass * 0.04);
      innerRing.scale.setScalar(1.0 + smoothVals.drums * 0.06);
      if (phaseTime >= PERFORM_DUR) {
        state = QUARTET_STATES.BOW;
        phaseTime = 0;
        onChime?.(523.25);
        onStateChange?.(getState());
      }
    } else if (state === QUARTET_STATES.BOW) {
      const b = Math.min(1, phaseTime / BOW_DUR);
      stageAlpha = 1 - b;
      if (b >= 1) {
        cancel();
        return;
      }
    }

    stageFloorMat.opacity = 0.72 * stageAlpha;
    outerRingMat.opacity = (0.72 + smoothVals.bass * 0.25) * stageAlpha;
    innerRingMat.opacity = (0.48 + smoothVals.drums * 0.35) * stageAlpha;
    playbillMat.opacity = 0.94 * stageAlpha;
    if (camera) {
      camera.getWorldPosition(_tmpPos);
      playbillMesh.lookAt(_tmpPos);
    }

    // Sprint 53: evaluate THE FIFTH PLAYER drawing relay state during PERFORM!
    let tipPos = null;
    if (activeScore && state === QUARTET_STATES.PERFORM) {
      if (phaseTime < PRELUDE_DUR) {
        scorePhase = 'PRELUDE';
        scoreProgress = 0;
        visibleSegments = 0;
        writerRole = activeScore.writers[0] || null;
      } else if (phaseTime < PRELUDE_DUR + WRITE_DUR) {
        scorePhase = 'WRITE';
        const u = Math.max(0, Math.min(1, (phaseTime - PRELUDE_DUR) / WRITE_DUR));
        scoreProgress = u;
        const floatSeg = u * activeScore.segCount;
        visibleSegments = Math.min(activeScore.segCount, Math.max(1, Math.ceil(floatSeg)));
        const idx0 = Math.min(activeScore.worldPts.length - 2, Math.floor(floatSeg));
        const frac = floatSeg - idx0;
        const wIdx = Math.min(activeScore.writers.length - 1, Math.floor(u * activeScore.writers.length));
        writerRole = activeScore.writers[wIdx] || null;
        tipPos = _tmpDir.lerpVectors(activeScore.worldPts[idx0], activeScore.worldPts[idx0 + 1], frac);
      } else {
        scorePhase = 'SIGNED';
        scoreProgress = 1;
        visibleSegments = activeScore.segCount;
        writerRole = null;
      }
      if (ribbonGeo) ribbonGeo.setDrawRange(0, visibleSegments * 6);
      if (ribbonMat) ribbonMat.opacity = 0.94;
    } else if (activeScore && state === QUARTET_STATES.BOW) {
      if (ribbonMat) ribbonMat.opacity = 0.94 * stageAlpha;
    }

    const useAudio = Boolean(sound?._studioPlaying && sound?.spatialMode === '3d');

    for (let i = 0; i < performers.length; i++) {
      const p = performers[i];
      const v = smoothVals[p.role] || 0;
      const stagger = state === QUARTET_STATES.UNFOLD
        ? Math.max(0, Math.min(1, (phaseTime - i * 0.28) / 1.1))
        : 1.0;
      const ease = 1 - Math.pow(1 - stagger, 3);
      const bow = state === QUARTET_STATES.BOW ? Math.min(1, phaseTime / BOW_DUR) : 0;

      // Sculptural pose & audio-reactive choreography
      const yBase = 0.25 + (p.basePos.y - 0.25) * ease * (1 - bow * 0.55);
      let bobY = Math.sin(totalTime * 1.9 + i * 1.4) * 0.05;
      let scaleBoost = 1.0;
      let rotY = p.angle * -0.45 + totalTime * 0.35;
      let rotX = bow * 0.42;

      if (p.role === 'drums') {
        bobY += v * 0.22;
        scaleBoost = 1.0 + v * 0.14;
      } else if (p.role === 'bass') {
        bobY += v * 0.10;
        scaleBoost = 1.0 + v * 0.18;
      } else if (p.role === 'synths') {
        bobY += 0.08 + v * 0.26 + Math.sin(totalTime * 2.6 + i) * 0.08;
        rotY = Math.sin(totalTime * 0.9) * 0.55;
      } else if (p.role === 'fx') {
        bobY += 0.12 + v * 0.18;
        rotY = totalTime * 0.85;
        rotX += Math.sin(totalTime * 2.2) * 0.14;
      }

      p.wrap.position.set(p.basePos.x, yBase + bobY * (1 - bow), p.basePos.z);
      // Sprint 53: active writer lifts off its plinth to draw your signature across the sky!
      const isPreludeLeader = activeScore && state === QUARTET_STATES.PERFORM && scorePhase === 'PRELUDE' && writerRole === p.role;
      const isActiveWriter = activeScore && state === QUARTET_STATES.PERFORM && scorePhase === 'WRITE' && writerRole === p.role && tipPos;
      if (isActiveWriter) {
        p.wrap.position.set(tipPos.x, tipPos.y, tipPos.z + 0.12);
        scaleBoost *= 1.12;
      }
      p.wrap.rotation.set(rotX, rotY, 0);
      p.mesh.scale.setScalar(Math.max(0.05, p.baseScale * (0.25 + 0.75 * ease) * scaleBoost * (1 - bow * 0.45)));
      p.mat.opacity = 0.88 * ease * stageAlpha;
      p.mat.emissiveIntensity = isActiveWriter ? 0.95 : (0.22 + v * 0.85);
      p.edgeMat.opacity = 0.62 * ease * stageAlpha;
      p.plinthMat.opacity = (isPreludeLeader ? 0.88 : (0.24 + v * 0.45)) * ease * stageAlpha;
      p.lblMat.opacity = 0.94 * ease * stageAlpha;
      if (camera && p.lbl) p.lbl.lookAt(_tmpPos);

      // Live 3D HRTF spatial audio routing directly to each sculpture's world position!
      if (useAudio) {
        p.wrap.updateWorldMatrix(true, false);
        p.wrap.getWorldPosition(_tmpWorld);
        _overrideVec.x = _tmpWorld.x;
        _overrideVec.y = _tmpWorld.y;
        _overrideVec.z = _tmpWorld.z;
        sound.setStemWorldOverride(p.role, _overrideVec);
        audioOverrideActive = true;
      }
    }

    if (!useAudio && audioOverrideActive) {
      clearAudioOverrides(true);
    }
  }

  function getState() {
    let totalTris = 0;
    const members = performers.map((p) => {
      totalTris += p.triCount;
      p.wrap.getWorldPosition(_tmpWorld);
      return {
        role: p.role,
        exhibitId: p.exhibitId,
        hostId: p.hostId,
        label: p.label,
        era: p.era,
        triCount: p.triCount,
        worldPos: [Number(_tmpWorld.x.toFixed(3)), Number(_tmpWorld.y.toFixed(3)), Number(_tmpWorld.z.toFixed(3))],
      };
    });
    return {
      state,
      active: state !== QUARTET_STATES.IDLE,
      phaseTime: Number(phaseTime.toFixed(3)),
      totalTime: Number(totalTime.toFixed(3)),
      performerCount: performers.length,
      totalTriangles: totalTris,
      audioOverrideActive,
      hasScore: Boolean(activeScore),
      scorePhase,
      writerRole,
      scoreProgress: Number(scoreProgress.toFixed(3)),
      visibleSegments,
      scoreOrder: activeScore ? [...activeScore.roleOrder] : null,
      members,
    };
  }

  function dispose() {
    cancel();
    hubGroup.remove(stageRoot);
    for (const g of baseGeos) g.dispose();
    for (const m of baseMats) m.dispose();
  }

  return {
    trigger,
    cancel,
    update,
    dispose,
    getState,
    isActive: () => state !== QUARTET_STATES.IDLE,
  };
}
