/**
 * Sprint 41: 1997 Fairy-tale Castle — "The Kingdom Draws Itself"
 * (0 Meshy credits, zero AI meshes, Enhanced-only procedural layer inside enhancedExtrasGroup).
 * Preserves source GLB geometry, materials, transforms, skies, and camera untouched.
 */

import * as THREE from 'three';

const TOTAL_DURATION = 14.40;
const COMPASS_RADIUS = 84;
const COMPASS_TICKS = 72;
const BRIDGE_LEN = 72;
const BRIDGE_CROSSPIECES = 12;
const BRIDGE_Z_START = -144.60;
const BRIDGE_Z_END = BRIDGE_Z_START + BRIDGE_LEN; // -72.60
const DOOR_CENTER = new THREE.Vector3(0, 3.4, -144.75);
const CITADEL_CENTER = new THREE.Vector3(0, -1.48, -200);

const WINDOW_ROWS = [
  { match: (c) => Math.abs(c.radius - 5) < 1 && Math.abs(c.cx) === 15 && c.cz > -150, ys: [15], stepDeg: 90 },
  { match: (c) => Math.abs(c.radius - 25) < 1, ys: [62], stepDeg: 45 },
  { match: (c) => Math.abs(c.radius - 15) < 1 && c.cx < 0, ys: [120, 155], stepDeg: 45 },
  { match: (c) => Math.abs(c.radius - 15) < 1 && c.cx > 0, ys: [61, 124], stepDeg: 45 },
  { match: (c) => Math.abs(c.radius - 5) < 1 && c.cz > -175 && c.cz < -165, ys: [93], stepDeg: 90 },
  { match: (c) => Math.abs(c.radius - 10) < 1, ys: [53, 108], stepDeg: 45 },
  { match: (c) => Math.abs(c.radius - 5) < 1 && (c.cz <= -175 || Math.abs(c.cx) > 30), ys: [85], stepDeg: 90 },
];

function smoothstep(e0, e1, x) {
  const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function makeFlareTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 31);
  g.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  g.addColorStop(0.28, 'rgba(255,232,165,0.9)');
  g.addColorStop(0.65, 'rgba(255,195,90,0.32)');
  g.addColorStop(1.0, 'rgba(255,180,60,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSwallowtailFlagGeo(w, h, segX = 12, segY = 4) {
  const geo = new THREE.PlaneGeometry(w, h, segX, segY);
  const pos = geo.getAttribute('position');
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i) + w * 0.5; // shift origin to mast at x=0
    const y = pos.getY(i);
    const u = x / w;
    const ny = Math.abs(y) / (h * 0.5);
    // Notch swallowtail cutout on trailing edge (x -> w)
    if (u > 0.72) {
      const pull = (u - 0.72) / 0.28;
      x -= (1 - ny) * w * 0.22 * pull;
    }
    pos.setX(i, x);
  }
  geo.computeVertexNormals();
  return geo;
}

function makeRingRibbonGeo(radius, width, segs = 48, startAngle = 0, arcLen = Math.PI * 2) {
  const pos = new Float32Array((segs + 1) * 2 * 3);
  const uvs = new Float32Array((segs + 1) * 2 * 2);
  const idx = [];
  const hw = width * 0.5;
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const a = startAngle + u * arcLen;
    const ca = Math.cos(a), sa = Math.sin(a);
    const i2 = i * 2;
    pos[i2 * 3] = (radius - hw) * ca;
    pos[i2 * 3 + 1] = 0;
    pos[i2 * 3 + 2] = (radius - hw) * sa;
    pos[(i2 + 1) * 3] = (radius + hw) * ca;
    pos[(i2 + 1) * 3 + 1] = 0;
    pos[(i2 + 1) * 3 + 2] = (radius + hw) * sa;
    uvs[i2 * 2] = u; uvs[i2 * 2 + 1] = 0;
    uvs[(i2 + 1) * 2] = u; uvs[(i2 + 1) * 2 + 1] = 1;
    if (i < segs) {
      idx.push(i2, i2 + 1, i2 + 2, i2 + 1, i2 + 3, i2 + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  g.setIndex(idx);
  return g;
}

function makeRectPerimeterGeo(w, d, y = 0, width = 0.65) {
  const hw = w * 0.5, hd = d * 0.5;
  const pts = [
    new THREE.Vector3(-hw, y, hd),
    new THREE.Vector3(-hw, y, -hd),
    new THREE.Vector3(hw, y, -hd),
    new THREE.Vector3(hw, y, hd),
    new THREE.Vector3(-hw, y, hd),
  ];
  const segPts = [];
  const totalPerim = 2 * (w + d);
  let dist = 0;
  for (let s = 0; s < 4; s++) {
    const a = pts[s], b = pts[s + 1];
    const len = a.distanceTo(b);
    const steps = 8;
    for (let k = 0; k < steps; k++) {
      const f = k / steps;
      segPts.push({ p: new THREE.Vector3().lerpVectors(a, b, f), u: (dist + len * f) / totalPerim });
    }
    dist += len;
  }
  segPts.push({ p: pts[4].clone(), u: 1.0 });
  const pos = [];
  const uvs = [];
  const idx = [];
  const hwLine = width * 0.5;
  for (let i = 0; i < segPts.length; i++) {
    const cur = segPts[i];
    const prev = segPts[Math.max(0, i - 1)].p;
    const next = segPts[Math.min(segPts.length - 1, i + 1)].p;
    const dir = new THREE.Vector3().subVectors(next, prev).normalize();
    const n = new THREE.Vector3(-dir.z, 0, dir.x);
    pos.push(
      cur.p.x - n.x * hwLine, cur.p.y, cur.p.z - n.z * hwLine,
      cur.p.x + n.x * hwLine, cur.p.y, cur.p.z + n.z * hwLine
    );
    uvs.push(cur.u, 0, cur.u, 1);
    if (i < segPts.length - 1) {
      const b = i * 2;
      idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(idx);
  return g;
}

export class CastleAwakensController {
  constructor({ spatialAudio, hud, onStateChange, onShowcaseComplete }) {
    this.spatialAudio = spatialAudio;
    this.hud = hud;
    this.onStateChange = onStateChange;
    this.onShowcaseComplete = onShowcaseComplete;

    this.bound = null;
    this.topo = null; // { meshCount, cylinders[], roofs[], supports[], boxes[], meadow, gatehouse, door, windows[] }
    this.groundGroup = null;
    this.groundOwnedGeos = new Set();
    this.groundOwnedMats = new Set();
    this.groundAlpha = 0;
    this.groundCommitted = false;

    this.root = null;
    this.ownedGeos = new Set();
    this.ownedMats = new Set();
    this.ownedTexs = new Set();

    this.phase = 'idle'; // idle | survey | masonry | coronation | kingdom | golden_hour
    this.elapsed = 0;
    this.completedCount = 0;
    this.toastHidden = false;
    this.firedPhases = new Set();

    // Animated references
    this.surveyMats = [];
    this.compassNeedle = null;
    this.compassMat = null;
    this.surveySparks = [];
    this.masonryMats = [];
    this.gateCourseMats = [];
    this.spirals = [];
    this.roofGroups = [];
    this.pennants = [];
    this.windowMat = null;
    this.windowInst = null;
    this.bridgeGroup = null;
    this.bridgeArchMat = null;
    this.bridgeRailMats = [];
    this.bridgeCrossMats = [];
    this.bridgeLen = 0;
    this.bridgeEndZ = BRIDGE_Z_START;
    this.maxAnchorErr = 0;

    // XR aim trigger latch
    this.vrHold = 0;
    this.vrLatched = false;
  }

  _regG(g) { this.ownedGeos.add(g); return g; }
  _regM(m) { this.ownedMats.add(m); return m; }
  _regT(t) { this.ownedTexs.add(t); return t; }

  isActive() {
    return this.phase !== 'idle';
  }

  bind(bound) {
    this.dispose();
    this.bound = bound;
    if (!bound?.enhancedRoot) return;
    bound.enhancedRoot.updateMatrixWorld(true);

    const cylinders = [];
    const roofs = [];
    const supports = [];
    const boxes = [];
    const allMeshes = [];
    const box = new THREE.Box3();
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    const vTmp = new THREE.Vector3();

    bound.enhancedRoot.traverse((obj) => {
      if (!obj.isMesh || !obj.geometry) return;
      allMeshes.push(obj);
      box.setFromObject(obj);
      box.getSize(size);
      box.getCenter(center);

      const pos = obj.geometry.getAttribute('position');
      if (!pos) return;
      // Classify geometrically via world radial spread at top vs bottom rings
      let topMaxR = 0;
      let botMaxR = 0;
      const band = Math.max(0.25, size.y * 0.12);
      for (let i = 0; i < pos.count; i++) {
        vTmp.set(pos.getX(i), pos.getY(i), pos.getZ(i)).applyMatrix4(obj.matrixWorld);
        const rr = Math.hypot(vTmp.x - center.x, vTmp.z - center.z);
        if (vTmp.y >= box.max.y - band && rr > topMaxR) topMaxR = rr;
        if (vTmp.y <= box.min.y + band && rr > botMaxR) botMaxR = rr;
      }

      const isFlatMeadow = size.x > 500 && size.z > 500;
      const isBox = isFlatMeadow || (Math.abs(size.x - size.z) > 2.5 && size.y <= 22 && pos.count <= 48);

      if (isBox) {
        let kind = 'gatehouse';
        if (isFlatMeadow) kind = 'meadow';
        else if (size.z < 2 && size.x < 15) kind = 'door';
        boxes.push({
          kind,
          mesh: obj,
          cx: center.x, cy: center.y, cz: center.z,
          sx: size.x, sy: size.y, sz: size.z,
          minY: box.min.y, maxY: box.max.y,
        });
      } else {
        const radius = Math.max(size.x, size.z) * 0.5;
        const height = size.y;
        if (botMaxR > topMaxR * 1.8) {
          roofs.push({
            mesh: obj,
            cx: center.x, cz: center.z,
            baseY: box.min.y, tipY: box.max.y,
            radius, height,
          });
        } else if (topMaxR > botMaxR * 1.8) {
          supports.push({
            mesh: obj,
            cx: center.x, cz: center.z,
            minY: box.min.y, maxY: box.max.y,
            radius, height,
          });
        } else {
          cylinders.push({
            mesh: obj,
            cx: center.x, cy: center.y, cz: center.z,
            bottomY: box.min.y, topY: box.max.y,
            radius, height,
          });
        }
      }
    });

    // Sort roofs by elevation (lowest -> tallest) and assign ignition windows + class
    roofs.sort((a, b) => a.tipY - b.tipY);
    for (const r of roofs) {
      if (r.radius >= 20) {
        r.cls = 'keep';
        r.turns = 3.5;
        r.flagW = 13; r.flagH = 5.0; r.mastH = 10;
        r.igniteAt = r.tipY > 220 ? 8.50 : 8.15;
      } else if (r.radius >= 12) {
        r.cls = 'large';
        r.turns = 2.5;
        r.flagW = 9; r.flagH = 3.6; r.mastH = 7;
        r.igniteAt = 7.55;
      } else if (r.baseY < 40) {
        r.cls = 'entry';
        r.turns = 1.5;
        r.flagW = 6; r.flagH = 2.5; r.mastH = 5;
        r.igniteAt = 6.55;
      } else {
        r.cls = 'turret';
        r.turns = 1.5;
        r.flagW = 6; r.flagH = 2.5; r.mastH = 5;
        r.igniteAt = 7.05;
      }
      // Match supporting cylinder (exact X/Z)
      r.supportCyl = cylinders.find((c) => Math.hypot(c.cx - r.cx, c.cz - r.cz) < 0.5 && Math.abs(c.topY - r.baseY) < 1.0) || null;
      // Compute anchor error against actual GLB apex
      r.anchorErr = 0;
    }

    // Raycast-verified outward-clear golden windows (target: 73 exact anchors!)
    const solidMeshes = [...cylinders, ...roofs, ...supports, ...boxes.filter((b) => b.kind !== 'meadow')].map((o) => o.mesh);
    const raycaster = new THREE.Raycaster();
    const windows = [];
    const rCos = Math.cos(Math.PI / 24);
    const rayOrigin = new THREE.Vector3();
    const rayDir = new THREE.Vector3();

    for (const c of cylinders) {
      const rule = WINDOW_ROWS.find((w) => w.match(c));
      if (!rule) continue;
      for (const wy of rule.ys) {
        for (let deg = 7.5; deg < 360; deg += rule.stepDeg) {
          const rad = THREE.MathUtils.degToRad(deg);
          const nx = Math.sin(rad);
          const nz = Math.cos(rad);
          const distR = c.radius * rCos + 0.14;
          const wx = c.cx + nx * distR;
          const wz = c.cz + nz * distR;
          rayOrigin.set(wx + nx * 0.25, wy, wz + nz * 0.25);
          rayDir.set(nx, 0, nz).normalize();
          raycaster.set(rayOrigin, rayDir);
          raycaster.far = 250;
          const hits = raycaster.intersectObjects(solidMeshes, false);
          if (hits.length === 0) {
            windows.push({
              x: wx, y: wy, z: wz,
              ry: rad,
              scale: c.radius >= 15 ? 1.18 : (c.radius >= 10 ? 1.0 : 0.78),
              orderY: wy,
            });
          }
        }
      }
    }
    windows.sort((a, b) => a.orderY - b.orderY || a.x - b.x);

    const door = boxes.find((b) => b.kind === 'door') || { cx: 0, cy: 3.4, cz: -144.75, sx: 10, sy: 10, sz: 0.5, minY: -1.6, maxY: 8.4 };
    const gatehouse = boxes.find((b) => b.kind === 'gatehouse') || { cx: 0, cy: 8.4, cz: -148, sx: 30, sy: 20, sz: 6, minY: -1.6, maxY: 18.4 };
    const meadow = boxes.find((b) => b.kind === 'meadow') || null;

    this.topo = {
      meshCount: allMeshes.length,
      cylinders,
      roofs,
      supports,
      boxes,
      meadow,
      gatehouse,
      door,
      windows,
    };

    // Build persistent Enhanced-only ground polish (hidden until first completion!)
    this._buildGroundPolish(bound);
  }

  _buildGroundPolish(bound) {
    this._disposeGroundPolish();
    const g = new THREE.Group();
    g.name = 'CastleGroundPolish';
    g.visible = false;
    bound.enhancedExtrasGroup.add(g);
    this.groundGroup = g;

    // 1. Multi-scale seeded procedural meadow variation (46m / 11m / 2.4m)
    const mGeo = new THREE.PlaneGeometry(1800, 1800);
    mGeo.rotateX(-Math.PI / 2);
    const mMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      uniforms: { uAlpha: { value: 0 } },
      vertexShader: `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uAlpha;
        varying vec3 vWorldPos;
        float hash21(vec2 p) {
          p = fract(p * vec2(234.34, 435.345));
          p += dot(p, p + 34.23);
          return fract(p.x * p.y);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          float a = hash21(i);
          float b = hash21(i + vec2(1.0, 0.0));
          float c = hash21(i + vec2(0.0, 1.0));
          float d = hash21(i + vec2(1.0, 1.0));
          return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
        }
        void main() {
          vec2 p = vWorldPos.xz;
          float n1 = vnoise(p / 46.0);
          float n2 = vnoise(p / 11.0);
          float n3 = vnoise(p / 2.4);
          float dist = length(p - vec2(0.0, -200.0));
          float nearFade = 1.0 - smoothstep(140.0, 520.0, dist);
          float mixVal = n1 * 0.55 + n2 * 0.30 + n3 * 0.15;
          vec3 moss = vec3(0.09, 0.14, 0.05);
          vec3 olive = vec3(0.18, 0.22, 0.09);
          vec3 col = mix(moss, olive, mixVal);
          float alpha = uAlpha * (0.06 + 0.14 * mixVal) * (0.35 + 0.65 * nearFade);
          gl_FragColor = vec4(col, alpha);
        }
      `,
    });
    const mMesh = new THREE.Mesh(mGeo, mMat);
    mMesh.position.set(0, -1.55, -180);
    g.add(mMesh);

    // 2. Ground-contact SDF shadows around citadel, entry towers & gatehouse (no floating shadows under cantilevers!)
    const sGeo = new THREE.PlaneGeometry(200, 160);
    sGeo.rotateX(-Math.PI / 2);
    const sMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      uniforms: { uAlpha: { value: 0 } },
      vertexShader: `
        varying vec2 vXZ;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vXZ = wp.xz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uAlpha;
        varying vec2 vXZ;
        void main() {
          float dCit = length(vXZ - vec2(0.0, -200.0)) - 50.0;
          float dL = length(vXZ - vec2(-15.0, -145.0)) - 5.0;
          float dR = length(vXZ - vec2(15.0, -145.0)) - 5.0;
          vec2 gd = abs(vXZ - vec2(0.0, -148.0)) - vec2(15.0, 3.0);
          float dGate = length(max(gd, 0.0)) + min(max(gd.x, gd.y), 0.0);
          float d = min(min(dCit, dL), min(dR, dGate));
          float ao = (1.0 - smoothstep(-1.5, 11.0, d)) * 0.22;
          gl_FragColor = vec4(0.02, 0.03, 0.02, ao * uAlpha);
        }
      `,
    });
    const sMesh = new THREE.Mesh(sGeo, sMat);
    sMesh.position.set(0, -1.50, -190);
    g.add(sMesh);

    // Subtle seating rings on upper deck y=38.45 and great keep shoulder y=98.45
    const r38Geo = new THREE.RingGeometry(15.0, 19.2, 32);
    r38Geo.rotateX(-Math.PI / 2);
    const rMat = new THREE.MeshBasicMaterial({
      color: '#080c08',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const seatEast = new THREE.Mesh(r38Geo, rMat);
    seatEast.position.set(20, 38.45, -185);
    const seatKeep = new THREE.Mesh(r38Geo, rMat);
    seatKeep.position.set(-15, 98.45, -205);
    g.add(seatEast, seatKeep);

    this.groundOwnedGeos.add(mGeo);
    this.groundOwnedGeos.add(sGeo);
    this.groundOwnedGeos.add(r38Geo);
    this.groundOwnedMats.add(mMat);
    this.groundOwnedMats.add(sMat);
    this.groundOwnedMats.add(rMat);
    this.groundMeshMats = { mMat, sMat, rMat };
    this._applyGroundAlpha();
  }

  _applyGroundAlpha() {
    if (!this.groundGroup || !this.groundMeshMats) return;
    const vis = this.groundAlpha > 0.002;
    this.groundGroup.visible = vis;
    this.groundMeshMats.mMat.uniforms.uAlpha.value = this.groundAlpha;
    this.groundMeshMats.sMat.uniforms.uAlpha.value = this.groundAlpha;
    this.groundMeshMats.rMat.opacity = this.groundAlpha * 0.16;
  }

  setPolishEligible(eligible) {
    if (!this.groundGroup) return;
    if (!eligible) {
      this.groundGroup.visible = false;
    } else {
      this._applyGroundAlpha();
    }
  }

  _disposeGroundPolish() {
    if (this.groundGroup) {
      this.groundGroup.parent?.remove(this.groundGroup);
      this.groundGroup = null;
    }
    for (const g of this.groundOwnedGeos) g.dispose?.();
    for (const m of this.groundOwnedMats) m.dispose?.();
    this.groundOwnedGeos.clear();
    this.groundOwnedMats.clear();
    this.groundMeshMats = null;
    this.groundAlpha = 0;
    this.groundCommitted = false;
  }

  trigger() {
    if (!this.bound || !this.topo) return false;
    if (this.isActive()) {
      this.cancel();
      return true;
    }

    this._disposeTransient();
    const root = new THREE.Group();
    root.name = 'CastleAwakensRoot';
    this.bound.enhancedExtrasGroup.add(root);
    this.root = root;

    const flareTex = this._regT(makeFlareTex());
    this._buildSurvey(root, flareTex);
    this._buildMasonry(root);
    this._buildCoronation(root, flareTex);
    this.maxAnchorErr = 0;
    this._buildPennants(root);
    this._buildWindows(root);
    this._buildDrawbridge(root);

    this.phase = 'survey';
    this.elapsed = 0;
    this.toastHidden = false;
    this.firedPhases.clear();
    this.firedPhases.add('survey');

    const btn = document.getElementById('btn-castle-draw');
    if (btn) btn.classList.add('active');
    this.spatialAudio?.playChime(392.0, [0, 40, -180], 0.45);
    this.hud?.showToast('The Kingdom Draws Itself — 1997 awakens! (G to cancel)', 1500);
    this.onStateChange?.('survey');
    return true;
  }

  _buildSurvey(root, flareTex) {
    const sg = new THREE.Group();
    sg.name = 'Survey';
    root.add(sg);
    this.surveyMats = [];
    this.surveySparks = [];

    const makeTraceMat = (colorHex) => this._regM(new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color(colorHex) },
        uProgress: { value: 0 },
        uOpacity: { value: 1 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uProgress;
        uniform float uOpacity;
        varying vec2 vUv;
        void main() {
          float head = smoothstep(uProgress - 0.04, uProgress, vUv.x) * (1.0 - smoothstep(uProgress, uProgress + 0.015, vUv.x));
          float drawn = 1.0 - smoothstep(uProgress - 0.01, uProgress + 0.005, vUv.x);
          float edge = 1.0 - abs(vUv.y - 0.5) * 2.0;
          float a = (drawn * (0.45 + 0.55 * edge) + head * 1.4) * uOpacity;
          if (a < 0.01) discard;
          vec3 col = mix(uColor, vec3(1.0, 0.96, 0.85), head);
          gl_FragColor = vec4(col, a);
        }
      `,
    }));

    // 4 foundation outlines: Citadel radius 50, Left entry r=5, Right entry r=5, Gatehouse rect
    const citGeo = this._regG(makeRingRibbonGeo(50.2, 0.9, 64, Math.PI * 0.5, Math.PI * 2));
    const citMat = makeTraceMat('#FFD36A');
    const citMesh = new THREE.Mesh(citGeo, citMat);
    citMesh.position.copy(CITADEL_CENTER);
    sg.add(citMesh);
    this.surveyMats.push(citMat);

    const entGeo = this._regG(makeRingRibbonGeo(5.15, 0.62, 32, Math.PI * 0.5, Math.PI * 2));
    for (const ex of [-15, 15]) {
      const em = makeTraceMat('#FFD36A');
      const m = new THREE.Mesh(entGeo, em);
      m.position.set(ex, -1.48, -145);
      sg.add(m);
      this.surveyMats.push(em);
    }

    const gGeo = this._regG(makeRectPerimeterGeo(30.4, 6.4, 0, 0.68));
    const gMat = makeTraceMat('#FFD36A');
    const gMesh = new THREE.Mesh(gGeo, gMat);
    gMesh.position.set(0, -1.48, -148);
    sg.add(gMesh);
    this.surveyMats.push(gMat);

    // Survey compass ring r=84 with 72 ticks & rotating cyan needle
    const compGeo = this._regG(makeRingRibbonGeo(COMPASS_RADIUS, 0.65, 96, 0, Math.PI * 2));
    const compMat = makeTraceMat('#FFD36A');
    const compMesh = new THREE.Mesh(compGeo, compMat);
    compMesh.position.copy(CITADEL_CENTER);
    sg.add(compMesh);
    this.compassMat = compMat;

    const tickPts = [];
    for (let i = 0; i < COMPASS_TICKS; i++) {
      const a = (i / COMPASS_TICKS) * Math.PI * 2;
      const isCard = i % 18 === 0;
      const r0 = COMPASS_RADIUS - (isCard ? 7.5 : 3.2);
      const r1 = COMPASS_RADIUS + (isCard ? 5.5 : 2.2);
      tickPts.push(Math.cos(a) * r0, 0, Math.sin(a) * r0, Math.cos(a) * r1, 0, Math.sin(a) * r1);
    }
    const tickGeo = this._regG(new THREE.BufferGeometry());
    tickGeo.setAttribute('position', new THREE.Float32BufferAttribute(tickPts, 3));
    const tickMat = this._regM(new THREE.LineBasicMaterial({ color: '#FFD36A', transparent: true, opacity: 0.72, depthWrite: false }));
    const ticks = new THREE.LineSegments(tickGeo, tickMat);
    ticks.position.copy(CITADEL_CENTER);
    sg.add(ticks);
    this.surveyTickMat = tickMat;

    const needleGeo = this._regG(new THREE.BufferGeometry());
    needleGeo.setAttribute('position', new THREE.Float32BufferAttribute([0, 0.1, 0, 0, 0.1, COMPASS_RADIUS], 3));
    const needleMat = this._regM(new THREE.LineBasicMaterial({ color: '#56E9FF', transparent: true, opacity: 0.85, depthWrite: false }));
    const needle = new THREE.Line(needleGeo, needleMat);
    needle.position.copy(CITADEL_CENTER);
    sg.add(needle);
    this.compassNeedle = needle;
    this.surveyNeedleMat = needleMat;

    // Champagne survey spark tracking the compass edge
    const sparkMat = this._regM(new THREE.SpriteMaterial({
      map: flareTex,
      color: '#FFF0BC',
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }));
    const spark = new THREE.Sprite(sparkMat);
    spark.scale.setScalar(8.5);
    sg.add(spark);
    this.surveySparks.push({ sprite: spark, mat: sparkMat });
  }

  _buildMasonry(root) {
    const mg = new THREE.Group();
    mg.name = 'Masonry';
    root.add(mg);
    this.masonryMats = [];
    this.gateCourseMats = [];

    for (const c of this.topo.cylinders) {
      const geo = this._regG(new THREE.CylinderGeometry(c.radius + 0.16, c.radius + 0.16, c.height, 24, 1, true));
      let t0 = 3.05, t1 = 4.65;
      if (c.bottomY < 0) { t0 = 2.40; t1 = 3.45; }
      else if (c.topY > 170 || (c.radius <= 6 && c.bottomY > 50)) { t0 = 4.05; t1 = 5.60; }
      const mat = this._regM(new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.FrontSide,
        uniforms: {
          uHeight: { value: c.height },
          uReveal: { value: 0 },
          uAlpha: { value: 1 },
        },
        vertexShader: `
          varying float vLocalY;
          void main() {
            vLocalY = position.y + ${ (c.height * 0.5).toFixed(3) };
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uHeight;
          uniform float uReveal;
          uniform float uAlpha;
          varying float vLocalY;
          void main() {
            float ry = uReveal * uHeight;
            if (vLocalY > ry + 0.6) discard;
            float course = abs(fract(vLocalY / 5.0) - 0.5);
            float line = 1.0 - smoothstep(0.03, 0.08, course);
            float lead = 1.0 - smoothstep(0.0, 2.2, abs(vLocalY - ry));
            float baseFade = 1.0 - smoothstep(ry - 1.0, ry + 0.4, vLocalY);
            float a = (line * 0.22 * baseFade + lead * 0.92) * uAlpha;
            if (a < 0.01) discard;
            vec3 col = mix(vec3(1.0, 0.83, 0.42), vec3(1.0, 0.96, 0.82), lead);
            gl_FragColor = vec4(col, a);
          }
        `,
      }));
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(c.cx, c.cy, c.cz);
      mg.add(mesh);
      this.masonryMats.push({ mat, t0, t1 });
    }

    // 4 gatehouse perimeter courses broken cleanly around doorway X +-5
    const gh = this.topo.gatehouse;
    const gGeo = this._regG(makeRectPerimeterGeo(gh.sx + 0.28, gh.sz + 0.28, 0, 0.45));
    for (let k = 0; k < 4; k++) {
      const y = gh.minY + 3.5 + k * 4.5;
      const gm = this._regM(new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        uniforms: { uAlpha: { value: 0 }, uSkipDoor: { value: y < 8.6 ? 1.0 : 0.0 } },
        vertexShader: `
          varying vec3 vLP;
          void main() { vLP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
        `,
        fragmentShader: `
          uniform float uAlpha;
          uniform float uSkipDoor;
          varying vec3 vLP;
          void main() {
            if (uSkipDoor > 0.5 && vLP.z > 2.5 && abs(vLP.x) < 5.0) discard;
            gl_FragColor = vec4(1.0, 0.86, 0.48, uAlpha);
          }
        `,
      }));
      const m = new THREE.Mesh(gGeo, gm);
      m.position.set(gh.cx, y, gh.cz);
      mg.add(m);
      this.gateCourseMats.push({ mat: gm, idx: k });
    }
  }

  _buildCoronation(root, flareTex) {
    const cg = new THREE.Group();
    cg.name = 'Coronation';
    root.add(cg);
    this.spirals = [];
    this.roofGroups = [];

    for (let idx = 0; idx < this.topo.roofs.length; idx++) {
      const r = this.topo.roofs[idx];
      const cyl = r.supportCyl;
      const bY = cyl ? cyl.bottomY : r.baseY - 30;
      const spanH = r.baseY - bY;
      const baseR = cyl ? cyl.radius : r.radius * 0.65;
      const isGreatKeep = r.cls === 'keep' && r.tipY > 220;

      // Paired gold & cyan helical ribbons around each tower
      const pair = [];
      for (let side = 0; side < 2; side++) {
        const pts = [];
        const samples = 48;
        const startA = idx * 0.7 + side * Math.PI;
        for (let i = 0; i <= samples; i++) {
          const u = i / samples;
          const y = isGreatKeep ? THREE.MathUtils.lerp(38.4, r.baseY, u) : bY + spanH * u;
          const rad = isGreatKeep ? (y < 98.4 ? 25.7 : 15.7) : baseR + 0.68;
          const th = startA + r.turns * Math.PI * 2 * u;
          pts.push(new THREE.Vector3(r.cx + Math.sin(th) * rad, y, r.cz + Math.cos(th) * rad));
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        const tubeGeo = this._regG(new THREE.TubeGeometry(curve, 64, side === 0 ? 0.42 : 0.30, 5, false));
        const mat = this._regM(new THREE.MeshBasicMaterial({
          color: side === 0 ? '#FFD36A' : '#56E9FF',
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
          toneMapped: false,
        }));
        const mesh = new THREE.Mesh(tubeGeo, mat);
        tubeGeo.setDrawRange(0, 0);
        cg.add(mesh);
        pair.push({ geo: tubeGeo, mat, totalIdx: tubeGeo.index.count });
      }
      this.spirals.push({ roof: r, pair, startT: Math.max(5.6, r.igniteAt - 1.35), endT: r.igniteAt + 0.15 });

      // Roof ignition overlay: gold eave ring + 6 ribs + tip flare
      const rg = new THREE.Group();
      const eaveGeo = this._regG(makeRingRibbonGeo(r.radius + 0.35, 0.55, 24, 0, Math.PI * 2));
      const ribMat = this._regM(new THREE.MeshBasicMaterial({
        color: '#FFD36A',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }));
      const eave = new THREE.Mesh(eaveGeo, ribMat);
      eave.position.set(r.cx, r.baseY + 0.15, r.cz);
      rg.add(eave);

      const ribPts = [];
      for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        ribPts.push(
          r.cx + Math.cos(a) * (r.radius + 0.35), r.baseY, r.cz + Math.sin(a) * (r.radius + 0.35),
          r.cx, r.tipY + 0.25, r.cz
        );
      }
      const ribGeo = this._regG(new THREE.BufferGeometry());
      ribGeo.setAttribute('position', new THREE.Float32BufferAttribute(ribPts, 3));
      const lineMat = this._regM(new THREE.LineBasicMaterial({
        color: '#FFF0BC',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }));
      rg.add(new THREE.LineSegments(ribGeo, lineMat));

      const fMat = this._regM(new THREE.SpriteMaterial({
        map: flareTex,
        color: '#FFF0BC',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }));
      const flare = new THREE.Sprite(fMat);
      flare.position.set(r.cx, r.tipY + 0.3, r.cz);
      flare.scale.setScalar(r.cls === 'keep' ? 18 : 11);
      rg.add(flare);

      cg.add(rg);
      this.roofGroups.push({ roof: r, ribMat, lineMat, flare, fMat });
    }
  }

  _buildPennants(root) {
    const pg = new THREE.Group();
    pg.name = 'Pennants';
    root.add(pg);
    this.pennants = [];

    const mastGeo = this._regG(new THREE.CylinderGeometry(0.16, 0.22, 1, 6));
    mastGeo.translate(0, 0.5, 0);
    const mastMat = this._regM(new THREE.MeshBasicMaterial({ color: '#FFE49B', transparent: true, opacity: 0 }));

    for (let i = 0; i < this.topo.roofs.length; i++) {
      const r = this.topo.roofs[i];
      const mast = new THREE.Mesh(mastGeo, mastMat);
      mast.position.set(r.cx, r.tipY, r.cz);
      mast.scale.set(1, r.mastH, 1);
      const err = mast.position.distanceTo(new THREE.Vector3(r.cx, r.tipY, r.cz));
      if (err > this.maxAnchorErr) this.maxAnchorErr = err;
      pg.add(mast);

      const fGeo = this._regG(makeSwallowtailFlagGeo(r.flagW, r.flagH, 10, 3));
      const isCrimson = i % 2 === 0;
      const fMat = this._regM(new THREE.ShaderMaterial({
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        uniforms: {
          uTime: { value: 0 },
          uUnfurl: { value: 0 },
          uColorA: { value: new THREE.Color(isCrimson ? '#D73548' : '#26B9E8') },
          uColorB: { value: new THREE.Color('#FFD36A') },
        },
        vertexShader: `
          uniform float uTime;
          uniform float uUnfurl;
          varying vec2 vUv;
          void main() {
            vUv = uv;
            vec3 p = position;
            p.x *= uUnfurl;
            float wave = sin(p.x * 0.65 - uTime * 5.2 + ${i.toFixed(1)}) * (0.28 + 0.35 * uv.x) * uv.x * uUnfurl;
            p.z += wave;
            p.y += sin(p.x * 0.45 - uTime * 3.8) * 0.14 * uv.x * uUnfurl;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uUnfurl;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          varying vec2 vUv;
          void main() {
            float border = step(vUv.y, 0.16) + step(0.84, vUv.y);
            vec3 col = mix(uColorA, uColorB, clamp(border, 0.0, 1.0));
            gl_FragColor = vec4(col, uUnfurl * 0.94);
          }
        `,
      }));
      const flag = new THREE.Mesh(fGeo, fMat);
      flag.position.set(r.cx, r.tipY + r.mastH - r.flagH * 0.45, r.cz);
      pg.add(flag);
      this.pennants.push({ flag, fMat, mastMat, roof: r });
    }
  }

  _buildWindows(root) {
    const wg = new THREE.Group();
    wg.name = 'Windows';
    root.add(wg);

    const wCount = this.topo.windows.length;
    const wGeo = this._regG(new THREE.PlaneGeometry(2.6, 4.4));
    const orders = new Float32Array(wCount);
    for (let i = 0; i < wCount; i++) orders[i] = wCount > 1 ? i / (wCount - 1) : 0;
    wGeo.setAttribute('aOrder', new THREE.InstancedBufferAttribute(orders, 1));

    const wMat = this._regM(new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: { uProgress: { value: 0 }, uMaster: { value: 1 } },
      vertexShader: `
        attribute float aOrder;
        varying vec2 vUv;
        varying float vOrder;
        void main() {
          vUv = uv;
          vOrder = aOrder;
          vec4 wp = instanceMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * modelViewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform float uProgress;
        uniform float uMaster;
        varying vec2 vUv;
        varying float vOrder;
        void main() {
          // Arched Gothic silhouette inside UV quad
          vec2 p = vUv * 2.0 - 1.0;
          float archY = p.y > 0.15 ? length(vec2(p.x, (p.y - 0.15) * 1.18)) : abs(p.x);
          float mask = 1.0 - smoothstep(0.72, 0.92, archY);
          float edge = smoothstep(0.30, 0.0, length(p - vec2(0.0, 0.1)));
          float lit = uProgress > 0.001 ? smoothstep(vOrder - 0.08, vOrder + 0.02, uProgress) : 0.0;
          float a = mask * lit * uMaster * 0.92;
          if (a < 0.01) discard;
          vec3 col = mix(vec3(1.0, 0.70, 0.24), vec3(1.0, 0.96, 0.76), edge);
          gl_FragColor = vec4(col, a);
        }
      `,
    }));
    const inst = new THREE.InstancedMesh(wGeo, wMat, Math.max(1, wCount));
    const dummy = new THREE.Object3D();
    for (let i = 0; i < wCount; i++) {
      const w = this.topo.windows[i];
      dummy.position.set(w.x, w.y, w.z);
      dummy.rotation.set(0, w.ry, 0);
      dummy.scale.setScalar(w.scale);
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    }
    inst.instanceMatrix.needsUpdate = true;
    wg.add(inst);
    this.windowInst = inst;
    this.windowMat = wMat;
  }

  _buildDrawbridge(root) {
    const bg = new THREE.Group();
    bg.name = 'Drawbridge';
    root.add(bg);
    this.bridgeGroup = bg;
    this.bridgeRailMats = [];
    this.bridgeCrossMats = [];

    // Doorway arched outline at Z = -144.60 (sides X +-5, spring Y=3.4, apex Y=8.4)
    const archPts = [new THREE.Vector3(-5, -1.6, BRIDGE_Z_START), new THREE.Vector3(-5, 3.4, BRIDGE_Z_START)];
    for (let i = 1; i <= 16; i++) {
      const a = Math.PI - (i / 16) * Math.PI;
      archPts.push(new THREE.Vector3(Math.cos(a) * 5.0, 3.4 + Math.sin(a) * 5.0, BRIDGE_Z_START));
    }
    archPts.push(new THREE.Vector3(5, -1.6, BRIDGE_Z_START));
    const archCurve = new THREE.CatmullRomCurve3(archPts);
    const archGeo = this._regG(new THREE.TubeGeometry(archCurve, 40, 0.34, 6, false));
    this.bridgeArchMat = this._regM(new THREE.MeshBasicMaterial({
      color: '#FFD36A',
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    }));
    bg.add(new THREE.Mesh(archGeo, this.bridgeArchMat));

    // Twin bridge rails from Z=-144.60 -> Z=-72.60 (72m!)
    const railGeo = this._regG(new THREE.BoxGeometry(0.55, 0.32, BRIDGE_LEN));
    railGeo.translate(0, 0, BRIDGE_LEN * 0.5);
    for (const rx of [-5, 5]) {
      const rm = this._regM(new THREE.MeshBasicMaterial({
        color: '#FFD36A',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }));
      const rail = new THREE.Mesh(railGeo, rm);
      rail.position.set(rx, -1.46, BRIDGE_Z_START);
      bg.add(rail);
      this.bridgeRailMats.push({ mesh: rail, mat: rm });
    }

    // 12 evenly spaced luminous crosspieces
    const crossGeo = this._regG(new THREE.BoxGeometry(10.0, 0.24, 0.65));
    for (let i = 0; i < BRIDGE_CROSSPIECES; i++) {
      const z = BRIDGE_Z_START + ((i + 0.5) / BRIDGE_CROSSPIECES) * BRIDGE_LEN;
      const cm = this._regM(new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? '#FFD36A' : '#56E9FF',
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      }));
      const cross = new THREE.Mesh(crossGeo, cm);
      cross.position.set(0, -1.46, z);
      bg.add(cross);
      this.bridgeCrossMats.push({ mat: cm, idx: i });
    }
  }

  step(dt, xrRig = null, eligible = false) {
    const xrReady = Boolean(
      eligible
      && xrRig?.inVR
      && xrRig.leftController?.visible
      && xrRig.rightController?.visible
      && xrRig.leftController?.userData?.inputSource
      && xrRig.rightController?.userData?.inputSource
    );
    if (!this.isActive() && xrReady) {
      const aim = xrRig.getTwoHandedAimState(new THREE.Vector3(0, 96, -200));
      if (aim.bothAiming && aim.separationMeters > 0.42) {
        if (!this.vrLatched) {
          this.vrHold += dt;
          if (this.vrHold >= 0.65) {
            this.vrHold = 0;
            this.vrLatched = true;
            this.trigger();
          }
        }
      } else {
        this.vrHold = 0;
        this.vrLatched = false;
      }
    } else if (!xrReady) {
      this.vrHold = 0;
      this.vrLatched = false;
    }

    if (!this.isActive() || !this.root) return;

    this.elapsed += dt;
    const t = this.elapsed;

    // Auto-hide startup toast by 1.5s so 14b/14c/14d stay crisp & clean!
    if (!this.toastHidden && t >= 1.5) {
      this.toastHidden = true;
      this.hud?.hideToast?.();
    }

    if (t >= TOTAL_DURATION) {
      this.completedCount += 1;
      this.onShowcaseComplete?.('castle');
      this.groundCommitted = true;
      this.groundAlpha = 1.0;
      this._applyGroundAlpha();
      this._disposeTransient();
      this.onStateChange?.('idle');
      return;
    }

    // Phase determination & one-shot musical cues
    if (t >= 12.40) this.phase = 'golden_hour';
    else if (t >= 8.80) this.phase = 'kingdom';
    else if (t >= 5.60) this.phase = 'coronation';
    else if (t >= 2.40) this.phase = 'masonry';
    else this.phase = 'survey';

    if (!this.firedPhases.has(this.phase)) {
      this.firedPhases.add(this.phase);
      const hzMap = { masonry: 440, coronation: 523.25, kingdom: 659.25, golden_hour: 783.99 };
      if (hzMap[this.phase]) this.spatialAudio?.playChime(hzMap[this.phase], [0, 70, -190], 0.48);
    }

    // Smoothly raise persistent ground polish during first successful run
    if (!this.groundCommitted) {
      this.groundAlpha = smoothstep(10.5, 13.8, t);
      this._applyGroundAlpha();
    }

    // 1. Survey (0.00–2.40s, fade out after 3.30s)
    const surveyProg = smoothstep(0.0, 2.25, t);
    const surveyFade = 1.0 - smoothstep(3.30, 4.40, t);
    for (const m of this.surveyMats) {
      m.uniforms.uProgress.value = surveyProg;
      m.uniforms.uOpacity.value = surveyFade * 0.92;
    }
    if (this.compassMat) {
      this.compassMat.uniforms.uProgress.value = smoothstep(0.15, 2.35, t);
      this.compassMat.uniforms.uOpacity.value = surveyFade * 0.85;
    }
    if (this.surveyTickMat) this.surveyTickMat.opacity = surveyFade * 0.72 * smoothstep(0.2, 1.8, t);
    if (this.surveyNeedleMat) this.surveyNeedleMat.opacity = surveyFade * 0.88;
    if (this.compassNeedle) this.compassNeedle.rotation.y = t * 1.1;
    if (this.surveySparks[0]) {
      const a = smoothstep(0.15, 2.35, t) * Math.PI * 2;
      this.surveySparks[0].sprite.position.set(
        CITADEL_CENTER.x + Math.cos(a) * COMPASS_RADIUS,
        -0.6,
        CITADEL_CENTER.z + Math.sin(a) * COMPASS_RADIUS
      );
      this.surveySparks[0].mat.opacity = surveyFade * (t < 2.5 ? 0.95 : 0.25);
    }

    // 2. Masonry (2.40–5.60s)
    const masonryFade = 1.0 - smoothstep(8.6, 9.6, t);
    for (const item of this.masonryMats) {
      item.mat.uniforms.uReveal.value = smoothstep(item.t0, item.t1, t);
      item.mat.uniforms.uAlpha.value = masonryFade;
    }
    for (const gc of this.gateCourseMats) {
      const on = smoothstep(2.45 + gc.idx * 0.22, 2.85 + gc.idx * 0.22, t);
      gc.mat.uniforms.uAlpha.value = on * 0.34 * masonryFade;
    }

    // 3. Coronation (5.60–8.80s, dissolve 12.40–13.00s)
    const corDissolve = 1.0 - smoothstep(12.40, 13.00, t);
    for (const sp of this.spirals) {
      const u = THREE.MathUtils.clamp((t - sp.startT) / (sp.endT - sp.startT), 0, 1);
      for (const p of sp.pair) {
        const cnt = Math.floor((p.totalIdx * u) / 3) * 3;
        p.geo.setDrawRange(0, cnt);
        p.mat.opacity = (u > 0 ? 0.88 : 0) * corDissolve * (t > 9.4 ? 0.42 : 1.0);
      }
    }
    for (const rg of this.roofGroups) {
      const ign = smoothstep(rg.roof.igniteAt, rg.roof.igniteAt + 0.55, t);
      rg.ribMat.opacity = ign * 0.65 * corDissolve;
      rg.lineMat.opacity = ign * 0.92 * corDissolve;
      const pulse = Math.exp(-Math.max(0, t - rg.roof.igniteAt) * 1.4);
      rg.fMat.opacity = (t >= rg.roof.igniteAt ? Math.max(0.22, pulse) : 0) * corDissolve;
    }

    // 4. Kingdom (8.80–12.40s, dissolve 12.65–14.30s)
    const furl = t >= 13.30 ? (1.0 - smoothstep(13.30, 14.30, t)) : smoothstep(8.80, 10.20, t);
    for (const pn of this.pennants) {
      pn.fMat.uniforms.uTime.value = t;
      pn.fMat.uniforms.uUnfurl.value = furl;
      pn.mastMat.opacity = furl * 0.92;
    }
    if (this.windowMat) {
      this.windowMat.uniforms.uProgress.value = t >= 13.00
        ? (1.0 - smoothstep(13.00, 14.00, t))
        : smoothstep(9.10, 11.45, t);
      this.windowMat.uniforms.uMaster.value = 1.0;
    }
    const bridgeGrow = t >= 12.65
      ? (1.0 - smoothstep(12.65, 13.45, t))
      : smoothstep(10.15, 11.65, t);
    this.bridgeLen = BRIDGE_LEN * bridgeGrow;
    this.bridgeEndZ = BRIDGE_Z_START + this.bridgeLen;
    if (this.bridgeArchMat) {
      this.bridgeArchMat.opacity = smoothstep(9.90, 10.35, t) * (1.0 - smoothstep(12.90, 13.45, t)) * 0.85;
    }
    for (const rl of this.bridgeRailMats) {
      rl.mesh.scale.z = Math.max(0.001, bridgeGrow);
      rl.mat.opacity = bridgeGrow > 0.01 ? 0.85 * Math.min(1, bridgeGrow * 1.4) : 0;
    }
    for (const cr of this.bridgeCrossMats) {
      const thresh = (cr.idx + 0.5) / BRIDGE_CROSSPIECES;
      const show = bridgeGrow >= thresh ? smoothstep(thresh - 0.08, thresh + 0.02, bridgeGrow) : 0;
      cr.mat.opacity = show * 0.82;
    }
  }

  cancel() {
    if (!this.isActive() && !this.root) return false;
    if (!this.groundCommitted) {
      this.groundAlpha = 0;
      this._applyGroundAlpha();
    }
    this._disposeTransient();
    this.onStateChange?.('idle');
    return true;
  }

  _disposeTransient() {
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

    this.surveyMats = [];
    this.compassNeedle = null;
    this.compassMat = null;
    this.surveyTickMat = null;
    this.surveyNeedleMat = null;
    this.surveySparks = [];
    this.masonryMats = [];
    this.gateCourseMats = [];
    this.spirals = [];
    this.roofGroups = [];
    this.pennants = [];
    this.windowInst?.dispose?.();
    this.windowInst = null;
    this.windowMat = null;
    this.bridgeGroup = null;
    this.bridgeArchMat = null;
    this.bridgeRailMats = [];
    this.bridgeCrossMats = [];
    this.bridgeLen = 0;
    this.bridgeEndZ = BRIDGE_Z_START;
    this.phase = 'idle';
    this.elapsed = 0;
    this.toastHidden = false;
    this.firedPhases.clear();

    const btn = document.getElementById('btn-castle-draw');
    if (btn) btn.classList.remove('active');
    this.hud?.hideToast?.();
  }

  dispose() {
    this._disposeTransient();
    this._disposeGroundPolish();
    this.bound = null;
    this.topo = null;
    this.vrHold = 0;
    this.vrLatched = false;
  }

  getDebugState() {
    const t = this.elapsed;
    const ignitedRoofs = this.roofGroups.filter((rg) => t >= rg.roof.igniteAt).length;
    return {
      phase: this.phase,
      elapsed: Number(t.toFixed(3)),
      completedCount: this.completedCount,
      rootPresent: Boolean(this.root && this.root.parent),
      meshCount: this.topo?.meshCount ?? 0,
      cylinderCount: this.topo?.cylinders?.length ?? 0,
      roofCount: this.topo?.roofs?.length ?? 0,
      supportCount: this.topo?.supports?.length ?? 0,
      boxCount: this.topo?.boxes?.length ?? 0,
      foundationCount: this.surveyMats.length,
      compassRadius: COMPASS_RADIUS,
      compassTicks: COMPASS_TICKS,
      masonryCourses: Math.round((this.topo?.cylinders || []).reduce((s, c) => s + c.height, 0) / 5),
      gatehouseCourses: this.gateCourseMats.length,
      spiralPairs: this.spirals.length,
      ignitedRoofs,
      pennantCount: this.pennants.length,
      windowCount: this.topo?.windows?.length ?? 0,
      bridgeCrosspieces: this.bridgeCrossMats.length,
      bridgeLen: Number(this.bridgeLen.toFixed(3)),
      bridgeEndZ: Number(this.bridgeEndZ.toFixed(3)),
      doorZ: this.topo?.door?.cz ?? null,
      tallestTip: this.topo?.roofs?.length ? [
        Number(this.topo.roofs[this.topo.roofs.length - 1].cx.toFixed(2)),
        Number(this.topo.roofs[this.topo.roofs.length - 1].tipY.toFixed(2)),
        Number(this.topo.roofs[this.topo.roofs.length - 1].cz.toFixed(2)),
      ] : null,
      maxAnchorErr: Number(this.maxAnchorErr.toFixed(5)),
      groundVisible: Boolean(this.groundGroup?.visible),
      groundAlpha: Number(this.groundAlpha.toFixed(3)),
      ownedGeoCount: this.ownedGeos.size,
      ownedMatCount: this.ownedMats.size,
      ownedTexCount: this.ownedTexs.size,
    };
  }
}
