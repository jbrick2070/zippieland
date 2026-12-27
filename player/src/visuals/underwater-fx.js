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
    uFogColor: { value: new THREE.Color('#04293d') },
    uExtinction: { value: new THREE.Vector3(0.014, 0.0052, 0.0029) }, // Red absorbs ~5x faster than blue!
    uCausticsStrength: { value: 0.42 },
  };
}

/**
 * Patch a MeshStandardMaterial for Enhanced-Lite SCUBA with world-anchored caustics
 * and depth-graded RGB transmittance fog. Fully preserves Three.js local clipping planes!
 */
export function applyUnderwaterShaderPatch(material, uniforms, { receiveCaustics = true } = {}) {
  material.customProgramCacheKey = () => `zippie-uw-${receiveCaustics ? 'c1' : 'c0'}`;
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uniforms.uTime;
    shader.uniforms.uFogColor = uniforms.uFogColor;
    shader.uniforms.uExtinction = uniforms.uExtinction;
    shader.uniforms.uCausticsStrength = uniforms.uCausticsStrength;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vUwWorldPos;
         varying vec3 vUwWorldNormal;`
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
           vec2 a = p * 0.11 + vec2(t * 0.16, t * 0.11);
           vec2 b = p * 0.17 - vec2(t * 0.12, -t * 0.19);
           float w1 = sin(a.x + sin(a.y * 1.4 + t * 0.4));
           float w2 = cos(b.y + sin(b.x * 1.3 - t * 0.5));
           float cell = abs(w1 * w2);
           return pow(1.0 - clamp(cell, 0.0, 1.0), 4.0);
         }`
      )
      .replace(
        '#include <dithering_fragment>',
        `${receiveCaustics ? `
         float upMask = smoothstep(-0.08, 0.72, vUwWorldNormal.y);
         float depthMask = smoothstep(-48.0, 32.0, vUwWorldPos.y);
         float caust = uwCausticLayer(vUwWorldPos.xz + vUwWorldPos.y * 0.12, uTime);
         caust += 0.6 * uwCausticLayer(vUwWorldPos.xz * 1.45 - vec2(3.1, 7.4), -uTime * 0.85);
         float caustGlow = caust * upMask * depthMask * uCausticsStrength;
         gl_FragColor.rgb += vec3(0.18, 0.68, 0.82) * caustGlow;
        ` : ''}
         float uwDist = length(cameraPosition - vUwWorldPos);
         // Red attenuates faster than green/blue (Beer-Lambert RGB transmittance)
         vec3 transmittance = exp(-uExtinction * uwDist);
         // Depth darkening toward abyssal seabed
         float abyss = smoothstep(55.0, -35.0, vUwWorldPos.y);
         vec3 targetFog = mix(vec3(0.035, 0.34, 0.46), uFogColor, abyss * 0.82);
         gl_FragColor.rgb = mix(targetFog, gl_FragColor.rgb, clamp(transmittance, 0.0, 1.0));
         #include <dithering_fragment>`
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
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uAbyss;
      varying vec3 vDir;
      void main() {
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

export function createLightShafts(clipPlane = null) {
  const group = new THREE.Group();
  group.name = 'UnderwaterLightShafts';
  const shaftSpecs = [
    { pos: [42, 62, -6], topR: 11, botR: 34, h: 195, rotZ: 0.18, rotX: -0.06, opacity: 0.085 },
    { pos: [82, 68, -14], topR: 14, botR: 40, h: 205, rotZ: 0.14, rotX: 0.05, opacity: 0.095 },
    { pos: [122, 60, 8], topR: 10, botR: 28, h: 190, rotZ: 0.2, rotX: -0.04, opacity: 0.065 },
  ];

  const materials = [];
  for (const s of shaftSpecs) {
    const geo = new THREE.CylinderGeometry(s.topR, s.botR, s.h, 24, 1, true);
    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      clipping: true,
      clippingPlanes: clipPlane ? [clipPlane] : [],
      uniforms: {
        uTime: { value: 0 },
        uOpacity: { value: s.opacity },
        uColor: { value: new THREE.Color('#6fefff') },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vViewPos = -mv.xyz;
          vNormalView = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        uniform float uTime;
        uniform float uOpacity;
        uniform vec3 uColor;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewPos;
        void main() {
          float edge = pow(abs(dot(normalize(vNormalView), normalize(vViewPos))), 1.8);
          float vert = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.72, vUv.y);
          float pulse = 0.78 + 0.22 * sin(vUv.x * 18.84 + uTime * 0.55);
          float a = edge * vert * pulse * uOpacity;
          gl_FragColor = vec4(uColor * a, a);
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

export function createAmbientMicroBubbles(count = 240, clipPlane = null) {
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);
  const phases = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    // Deterministic pseudo-random distribution around the wreck
    const r1 = Math.sin(i * 12.9898 + 1.3) * 43758.5453;
    const r2 = Math.sin(i * 78.233 + 4.7) * 43758.5453;
    const r3 = Math.sin(i * 39.425 + 9.1) * 43758.5453;
    const u1 = r1 - Math.floor(r1);
    const u2 = r2 - Math.floor(r2);
    const u3 = r3 - Math.floor(r3);
    positions[i * 3] = -10 + u1 * 185;
    positions[i * 3 + 1] = -28 + u2 * 115;
    positions[i * 3 + 2] = -60 + u3 * 120;
    speeds[i] = 1.6 + u1 * 3.8;
    phases[i] = u3 * Math.PI * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    color: '#b8f7ff',
    size: 0.9,
    transparent: true,
    opacity: 0.58,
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
      const sway = Math.sin(time * 1.1 + phases[i]) * dt * 0.65;
      posAttr.setX(i, posAttr.getX(i) + sway);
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
}
