/**
 * Enhanced-Lite underwater atmosphere craft for Virtual SCUBA (tagged NEW in provenance):
 * - Depth-graded RGB transmittance fog (red attenuates faster than green/blue!)
 * - Animated world-anchored dual-layer sunlight caustics gated by upward normal & depth
 * - 3 bounded light-shaft cones descending past the shipwreck masts
 * - Subtle rising ambient micro-bubbles (distinct from McKenzie's 6 authored BUBBLE.PLG placements)
 * - Deep oceanic gradient sky dome
 * - Gentle synthesized Web Audio underwater ambience (muted until audio enabled)
 */

import * as THREE from 'three';

export function createUnderwaterUniforms() {
  return {
    uTime: { value: 0 },
    uFogColor: { value: new THREE.Color('#043046') },
    uExtinction: { value: new THREE.Vector3(0.0085, 0.0038, 0.0022) }, // Red absorbs faster than green/blue!
    uCausticsStrength: { value: 0.46 },
  };
}

/**
 * Patch a MeshStandardMaterial for Enhanced-Lite SCUBA with world-anchored caustics
 * and depth-graded RGB transmittance fog. Fully preserves Three.js local clipping planes!
 */
export function applyUnderwaterShaderPatch(material, uniforms, { receiveCaustics = true, isWood = false, isSand = false, isMarine = false, swayAmp = 0.0 } = {}) {
  material.customProgramCacheKey = () =>
    `zippie-uw-${receiveCaustics ? 'c1' : 'c0'}-${isWood ? 'w' : isSand ? 's' : isMarine ? 'm' : 'n'}-${swayAmp > 0 ? 'sw' : 'ns'}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uFogColor = uniforms.uFogColor;
    shader.uniforms.uExtinction = uniforms.uExtinction;
    shader.uniforms.uCausticsStrength = uniforms.uCausticsStrength;
    shader.uniforms.uSwayAmp = { value: swayAmp };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;
         uniform float uSwayAmp;
         varying vec3 vUwWorldPos;
         varying vec3 vUwWorldNormal;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         if (uSwayAmp > 0.0) {
           float swayH = clamp(abs(transformed.y) * 0.08, 0.0, 1.0);
           transformed.x += sin(uTime * 1.45 + transformed.y * 0.25 + position.z * 0.1) * uSwayAmp * swayH;
           transformed.z += cos(uTime * 1.1 + transformed.y * 0.18) * uSwayAmp * 0.65 * swayH;
         }`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
         vec4 uwWp = vec4(transformed, 1.0);
         #ifdef USE_INSTANCING
           uwWp = instanceMatrix * uwWp;
         #endif
         uwWp = modelMatrix * uwWp;
         vUwWorldPos = uwWp.xyz;
         vec3 uwWn = objectNormal;
         #ifdef USE_INSTANCING
           uwWn = mat3(instanceMatrix) * uwWn;
         #endif
         vUwWorldNormal = normalize(mat3(modelMatrix) * uwWn);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uTime;
         uniform vec3 uFogColor;
         uniform vec3 uExtinction;
         uniform float uCausticsStrength;
         varying vec3 vUwWorldPos;
         varying vec3 vUwWorldNormal;

         float uwCausticLayer(vec2 p, float t) {
           vec2 a = p * 0.105 + vec2(t * 0.16, t * 0.11);
           vec2 b = p * 0.165 - vec2(t * 0.12, -t * 0.19);
           float w1 = sin(a.x + sin(a.y * 1.4 + t * 0.4));
           float w2 = cos(b.y + sin(b.x * 1.3 - t * 0.5));
           float cell = abs(w1 * w2);
           return pow(1.0 - clamp(cell, 0.0, 1.0), 4.0);
         }

         // World-space triplanar wood/sand micro-detail (fixes 1000x stretched WLD planks!)
         float uwTriplanarGrain(vec3 wp, vec3 wn, float freq) {
           vec3 blend = pow(abs(wn), vec3(4.0));
           blend /= max(dot(blend, vec3(1.0)), 0.0001);
           float gx = sin(wp.y * freq + sin(wp.z * freq * 0.25) * 1.8) * 0.5 + 0.5;
           float gy = sin(wp.z * freq + sin(wp.x * freq * 0.22) * 1.9) * 0.5 + 0.5;
           float gz = sin(wp.y * freq + sin(wp.x * freq * 0.25) * 1.8) * 0.5 + 0.5;
           return gx * blend.x + gy * blend.y + gz * blend.z;
         }`
      )
      .replace(
        '#include <opaque_fragment>',
        `${isWood ? `
         float tGrain = uwTriplanarGrain(vUwWorldPos, vUwWorldNormal, 2.6);
         outgoingLight *= 0.84 + tGrain * 0.28;
        ` : isSand ? `
         float tRipple = uwTriplanarGrain(vUwWorldPos, vUwWorldNormal, 0.28);
         outgoingLight *= 0.88 + tRipple * 0.22;
        ` : ''}
        ${isMarine ? `
         vec3 uwV = normalize(cameraPosition - vUwWorldPos);
         float rimF = pow(1.0 - max(dot(uwV, normalize(vUwWorldNormal)), 0.0), 3.0);
         outgoingLight += vec3(0.18, 0.78, 0.92) * rimF * 0.45;
        ` : ''}
        ${receiveCaustics ? `
         float upMask = smoothstep(-0.08, 0.72, vUwWorldNormal.y);
         float depthMask = smoothstep(-48.0, 42.0, vUwWorldPos.y);
         vec2 cp = vUwWorldPos.xz + vUwWorldPos.y * 0.12;
         // Subtle chromatic caustic dispersion in linear space (before tone mapping!)
         float cR = uwCausticLayer(cp + vec2(0.18, 0.0), uTime) + 0.55 * uwCausticLayer((cp + vec2(0.18, 0.0)) * 1.45 - vec2(3.1, 7.4), -uTime * 0.85);
         float cG = uwCausticLayer(cp, uTime) + 0.55 * uwCausticLayer(cp * 1.45 - vec2(3.1, 7.4), -uTime * 0.85);
         float cB = uwCausticLayer(cp - vec2(0.18, 0.0), uTime) + 0.55 * uwCausticLayer((cp - vec2(0.18, 0.0)) * 1.45 - vec2(3.1, 7.4), -uTime * 0.85);
         outgoingLight += vec3(cR * 0.14, cG * 0.48, cB * 0.65) * upMask * depthMask * uCausticsStrength;
        ` : ''}
         float uwDist = length(cameraPosition - vUwWorldPos);
         // Beer-Lambert RGB transmittance in linear space: red attenuates faster than green/blue!
         vec3 transmittance = exp(-uExtinction * uwDist);
         float abyss = 1.0 - smoothstep(-35.0, 65.0, vUwWorldPos.y);
         vec3 targetFog = mix(vec3(0.012, 0.14, 0.24), vec3(0.004, 0.032, 0.062), abyss * 0.82);
         outgoingLight = mix(targetFog, outgoingLight, clamp(transmittance, 0.0, 1.0));
         #include <opaque_fragment>`
      );
  };
  material.needsUpdate = true;
}

export function createOceanSkyDome(clipPlane = null) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    clipping: Boolean(clipPlane),
    clippingPlanes: clipPlane ? [clipPlane] : [],
    uniforms: {
      uTime: { value: 0 },
      uZenith: { value: new THREE.Color('#2abed8') },
      uMid: { value: new THREE.Color('#095370') },
      uAbyss: { value: new THREE.Color('#021826') },
    },
    vertexShader: `
      #include <common>
      #include <clipping_planes_pars_vertex>
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,
    fragmentShader: `
      #include <common>
      #include <clipping_planes_pars_fragment>
      uniform float uTime;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uAbyss;
      varying vec3 vDir;
      void main() {
        #include <clipping_planes_fragment>
        float h = clamp(vDir.y, -1.0, 1.0);
        vec3 col = h >= 0.0
          ? mix(uMid, uZenith, pow(h, 0.62))
          : mix(uMid, uAbyss, pow(-h, 0.72));
        // Subtle sunlit surface ripple disc overhead
        vec3 sunDir = normalize(vec3(0.28, 0.92, -0.2));
        float sun = pow(max(dot(normalize(vDir), sunDir), 0.0), 18.0);
        float ripple = 0.85 + 0.15 * sin(vDir.x * 24.0 + uTime * 0.9) * cos(vDir.z * 20.0 - uTime * 0.7);
        col += vec3(0.42, 0.92, 1.0) * sun * 0.85 * ripple;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(480, 32, 20), mat);
  mesh.name = 'UnderwaterSkyDome';
  mesh.renderOrder = -10;
  return { mesh, material: mat };
}

export function createOriginalSkyDome(colorHex = '#00009c', clipPlane = null) {
  const mat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(colorHex),
    side: THREE.BackSide,
    depthWrite: false,
    toneMapped: false,
    clippingPlanes: clipPlane ? [clipPlane] : [],
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(520, 24, 16), mat);
  mesh.name = 'OriginalSkyDome';
  mesh.renderOrder = -11;
  return { mesh, material: mat };
}

export function createLightShafts(clipPlane = null) {
  const group = new THREE.Group();
  group.name = 'UnderwaterLightShafts';
  const shaftSpecs = [
    { pos: [34, 72, -12], topR: 13, botR: 38, h: 215, rotZ: 0.22, rotX: -0.05, opacity: 0.16 },
    { pos: [78, 78, -16], topR: 16, botR: 46, h: 230, rotZ: 0.18, rotX: 0.04, opacity: 0.18 },
    { pos: [122, 68, 4], topR: 12, botR: 34, h: 210, rotZ: 0.24, rotX: -0.04, opacity: 0.13 },
  ];

  const materials = [];
  for (const s of shaftSpecs) {
    const geo = new THREE.CylinderGeometry(s.topR, s.botR, s.h, 24, 1, true);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      clipping: Boolean(clipPlane),
      clippingPlanes: clipPlane ? [clipPlane] : [],
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: s.opacity },
        uColor: { value: new THREE.Color('#6fefff') },
      },
      vertexShader: `
        #include <common>
        #include <clipping_planes_pars_vertex>
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mvPosition.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mvPosition;
          #include <clipping_planes_vertex>
        }
      `,
      fragmentShader: `
        #include <common>
        #include <clipping_planes_pars_fragment>
        uniform float uTime;
        uniform float uOpacity;
        uniform vec3 uColor;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          #include <clipping_planes_fragment>
          float edge = pow(abs(dot(normalize(vNormalView), normalize(vViewPos))), 1.8);
          float vert = smoothstep(0.0, 0.35, vUv.y) * (1.0 - smoothstep(0.72, 1.0, vUv.y));
          float pulse = 0.78 + 0.22 * sin(vUv.x * 18.84 + uTime * 0.55);
          float a = edge * vert * pulse * uOpacity;
          gl_FragColor = vec4(uColor, a);
        }
      `,
    });
    materials.push(mat);
    const cone = new THREE.Mesh(geo, mat);
    cone.position.set(...s.pos);
    cone.rotation.set(s.rotX, 0, s.rotZ);
    cone.renderOrder = 4;
    group.add(cone);
  }
  return { group, materials };
}

function makeSoftBubbleTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
  g.addColorStop(0.0, 'rgba(180, 245, 255, 0.06)');
  g.addColorStop(0.68, 'rgba(155, 238, 255, 0.22)');
  g.addColorStop(0.86, 'rgba(220, 252, 255, 0.85)');
  g.addColorStop(1.0, 'rgba(160, 240, 255, 0.0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(32, 32, 30, 0, Math.PI * 2);
  ctx.fill();
  // Specular glint
  ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.beginPath();
  ctx.ellipse(22, 21, 5.5, 3.2, -0.6, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createAmbientMicroBubbles(count = 220, clipPlane = null) {
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const phases = new Float32Array(count);
  const baseX = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    // Deterministic pseudo-random distribution around the wreck
    const r1 = Math.sin(i * 12.9898 + 1.3) * 43758.5453;
    const r2 = Math.sin(i * 78.233 + 4.7) * 43758.5453;
    const r3 = Math.sin(i * 39.425 + 9.1) * 43758.5453;
    const u1 = r1 - Math.floor(r1);
    const u2 = r2 - Math.floor(r2);
    const u3 = r3 - Math.floor(r3);
    positions[i * 3] = -10 + u1 * 185;
    baseX[i] = positions[i * 3];
    positions[i * 3 + 1] = -28 + u2 * 115;
    positions[i * 3 + 2] = -60 + u3 * 120;
    speeds[i] = 1.6 + u1 * 3.8;
    phases[i] = u3 * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    map: makeSoftBubbleTexture(),
    color: '#d8fbff',
    size: 0.95,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    sizeAttenuation: true,
    clippingPlanes: clipPlane ? [clipPlane] : [],
  });

  const points = new THREE.Points(geo, mat);
  points.name = 'AmbientMicroBubbles';
  points.renderOrder = 5;

  function update(dt, time) {
    const posAttr = geo.getAttribute('position');
    for (let i = 0; i < count; i++) {
      let y = posAttr.getY(i) + speeds[i] * dt;
      if (y > 92) y = -28;
      posAttr.setX(i, baseX[i] + Math.sin(time * 1.1 + phases[i]) * 0.65);
      posAttr.setY(i, y);
    }
    posAttr.needsUpdate = true;
  }

  return { points, material: mat, update };
}

/**
 * Gentle procedural Web Audio underwater ambience (clearly tagged NEW; muted by default).
 */
export class UnderwaterAmbience {
  constructor() {
    this.ctx = null;
    this.gain = null;
    this.running = false;
  }

  setEnabled(enabled) {
    if (enabled && !this.running) {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return;
      if (!this.ctx) {
        this.ctx = new Ctor();
        // Low-pass filtered pink-ish ocean noise
        const len = this.ctx.sampleRate * 3;
        const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
        const data = buf.getChannelData(0);
        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < len; i++) {
          const w = Math.random() * 2 - 1;
          b0 = 0.997 * b0 + w * 0.029;
          b1 = 0.985 * b1 + w * 0.032;
          b2 = 0.950 * b2 + w * 0.048;
          data[i] = (b0 + b1 + b2 + w * 0.008) * 0.7;
        }
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 340;

        this.gain = this.ctx.createGain();
        this.gain.gain.value = 0.0;

        src.connect(filter);
        filter.connect(this.gain);
        this.gain.connect(this.ctx.destination);
        this._src = src;
        this._filter = filter;
        src.start();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
      this.gain.gain.setTargetAtTime(0.18, this.ctx.currentTime, 0.3);
      this.running = true;
    } else if (!enabled && this.running && this.gain && this.ctx) {
      this.gain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.15);
      this.running = false;
    }
  }

  dispose() {
    this.running = false;
    if (this._src) { try { this._src.stop(); this._src.disconnect(); } catch {} this._src = null; }
    if (this._filter) { try { this._filter.disconnect(); } catch {} this._filter = null; }
    if (this.gain) { try { this.gain.disconnect(); } catch {} this.gain = null; }
    if (this.ctx) { this.ctx.close().catch(() => {}); this.ctx = null; }
  }
}
