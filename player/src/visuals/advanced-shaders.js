/**
 * Zippieland Advanced GLSL Shader Suite (Enhanced-Lite & Hub — clearly tagged NEW).
 *
 * Strictly obeys Spec §6 ("No Crappy AI 3D"):
 * - ZERO AI-generated meshes or textures.
 * - Original mode NEVER uses these shaders; it stays 100% source-faithful.
 * - Every exhibit shader honors Three.js `localClippingEnabled` (clippingPlanes)
 *   so the Archaeologist's Split-View Clip-Plane Lens slices seamlessly at any angle!
 */

import * as THREE from 'three';

/**
 * Shared compact GLSL 2D/3D noise helpers.
 */
const GLSL_NOISE = /* glsl */ `
float zHash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float zNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = zHash21(i);
  float b = zHash21(i + vec2(1.0, 0.0));
  float c = zHash21(i + vec2(0.0, 1.0));
  float d = zHash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float zFbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 4; i++) {
    v += a * zNoise2(p);
    p = rot * p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}
`;

/**
 * 1. SCUBA Overhead Ocean Surface with Gerstner Wave Ripples & Snell's Window.
 * Rendered DoubleSide at y = +96 above the shipwreck masts!
 */
export function createOceanSurfaceMesh(clipPlane = null) {
  const geo = new THREE.PlaneGeometry(520, 520, 48, 48);
  geo.rotateX(Math.PI / 2); // face downward toward diver

  const mat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    clipping: Boolean(clipPlane),
    clippingPlanes: clipPlane ? [clipPlane] : [],
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.28, 0.92, -0.18).normalize() },
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_vertex>
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying float vWave;
      void main() {
        vUv = uv;
        vec3 p = position;
        float w1 = sin(p.x * 0.055 + uTime * 1.05) * cos(p.z * 0.048 - uTime * 0.78) * 1.8;
        float w2 = sin((p.x * 0.11 - p.z * 0.09) + uTime * 1.55) * 0.85;
        p.y += w1 + w2;
        vWave = (w1 + w2) * 0.35 + 0.5;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_fragment>
      uniform float uTime;
      uniform vec3 uSunDir;
      varying vec3 vWorldPos;
      varying vec2 vUv;
      varying float vWave;
      ${GLSL_NOISE}
      void main() {
        #include <clipping_planes_fragment>
        vec3 toSurf = normalize(vWorldPos - cameraPosition);
        // Snell's window: critical angle ~48.6° => cos(angle) > 0.66
        float elev = max(0.0, toSurf.y);
        float snell = smoothstep(0.46, 0.74, elev);
        float ripples = zFbm(vWorldPos.xz * 0.045 + vec2(uTime * 0.14, -uTime * 0.11));
        float crest = smoothstep(0.54, 0.82, ripples + (vWave - 0.5) * 0.25);

        vec3 tirCol = mix(vec3(0.03, 0.28, 0.42), vec3(0.09, 0.48, 0.62), crest);
        vec3 skyCol = mix(vec3(0.24, 0.86, 0.96), vec3(0.82, 0.98, 1.0), pow(elev, 1.4));
        float sunDisc = pow(max(dot(toSurf, uSunDir), 0.0), 22.0);
        skyCol += vec3(1.0, 0.96, 0.82) * sunDisc * 1.1;

        vec3 col = mix(tirCol, skyCol, snell);
        float rim = smoothstep(0.44, 0.56, elev) * (1.0 - smoothstep(0.56, 0.72, elev));
        col += vec3(0.32, 0.94, 0.88) * rim * 0.45;

        float distFade = 1.0 - smoothstep(140.0, 250.0, length(vWorldPos.xz - vec2(76.0, 0.0)));
        gl_FragColor = vec4(col, (0.62 + snell * 0.28) * distFade);
      }
    `,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(76, 98, 0);
  mesh.name = 'OceanSurfaceSnellWindow';
  mesh.renderOrder = 3;
  return { mesh, material: mat };
}

/**
 * 2. Monolith World: Living FBM Fire composited over authentic 1998 `fire.jpg`.
 */
export function createMonolithFireMaterial(fireTex, clipPlane = null) {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    clipping: Boolean(clipPlane),
    clippingPlanes: clipPlane ? [clipPlane] : [],
    uniforms: {
      uTime: { value: 0 },
      uIntensity: { value: 0.35 },
      uFireMap: { value: fireTex || null },
      uHasMap: { value: fireTex ? 1.0 : 0.0 },
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_vertex>
      varying vec2 vUv;
      varying vec3 vNormalW;
      void main() {
        vUv = uv;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_fragment>
      uniform float uTime;
      uniform float uIntensity;
      uniform sampler2D uFireMap;
      uniform float uHasMap;
      varying vec2 vUv;
      varying vec3 vNormalW;
      ${GLSL_NOISE}
      void main() {
        #include <clipping_planes_fragment>
        vec2 fuv = vUv;
        float n1 = zFbm(vec2(fuv.x * 6.0, fuv.y * 5.0 - uTime * 0.95));
        float n2 = zFbm(vec2(fuv.x * 11.0 + n1 * 1.4, fuv.y * 9.0 - uTime * 1.65));
        float heat = clamp(n1 * 0.55 + n2 * 0.65, 0.0, 1.0);

        vec3 baseTex = vec3(1.0, 0.45, 0.08);
        if (uHasMap > 0.5) {
          vec2 warp = vec2((n1 - 0.5) * 0.14, (n2 - 0.5) * 0.18 - uTime * 0.12);
          baseTex = texture2D(uFireMap, fuv + warp).rgb;
        }

        vec3 magma = mix(vec3(0.28, 0.02, 0.005), vec3(0.95, 0.28, 0.02), smoothstep(0.16, 0.58, heat));
        magma = mix(magma, vec3(1.0, 0.78, 0.24), smoothstep(0.68, 0.94, heat));

        vec3 col = mix(magma, baseTex * 1.05, 0.52);
        col *= 0.62 + uIntensity * 0.42 + heat * 0.22;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * 3. Monolith World: Incandescent Ember-Dissolve edge on fading volcanic basalt facades!
 * Driven by uFadeFraction = 1.0 - opacity (0 = solid stone, 1 = fully dissolved).
 */
export function patchMonolithBasaltDissolve(material, dissolveUniforms) {
  material.customProgramCacheKey = () => 'zippie-basalt-dissolve';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uFadeFraction = dissolveUniforms.uFadeFraction;
    shader.uniforms.uTime = dissolveUniforms.uTime;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         varying vec3 vMonoLocalPos;
         varying vec2 vMonoUv;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         vMonoLocalPos = position;
         vMonoUv = uv;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
         uniform float uFadeFraction;
         uniform float uTime;
         varying vec3 vMonoLocalPos;
         varying vec2 vMonoUv;
         ${GLSL_NOISE}`
      )
      .replace(
        '#include <dithering_fragment>',
        `if (uFadeFraction > 0.002) {
           vec2 np = vMonoLocalPos.xy * 1.65 + vec2(vMonoLocalPos.z * 2.1, 0.0);
           float mask = zFbm(np * 1.25) * 0.72 + zNoise2(np * 3.4) * 0.28;
           // Bias slightly upward so stone melts organically toward the center
           float edgeDist = mask - uFadeFraction * 1.12;
           if (edgeDist < 0.0) {
             // Preserve smooth remnant ghost below discard threshold? No: crisp molten dissolve!
             discard;
           }
           float burnBand = 1.0 - smoothstep(0.0, 0.14, edgeDist);
           float flicker = 0.85 + 0.15 * sin(uTime * 11.0 + mask * 18.0);
           vec3 ember = mix(vec3(1.0, 0.26, 0.02), vec3(1.0, 0.92, 0.56), smoothstep(0.45, 0.95, burnBand));
           gl_FragColor.rgb += ember * burnBand * 1.8 * flicker;
         }
         #include <dithering_fragment>`
      );
  };
  material.needsUpdate = true;
}

/**
 * 4. Synthesizer Keyboard: Note-Reactive Spectral Shockwave Stage Shader!
 * Stores the last 4 struck notes as (keyX, keyZ, triggerTime, pitchNorm).
 */
export function createKeyboardStageMaterial(clipPlane = null) {
  return new THREE.ShaderMaterial({
    clipping: Boolean(clipPlane),
    clippingPlanes: clipPlane ? [clipPlane] : [],
    uniforms: {
      uTime: { value: 0 },
      uReactive: { value: new THREE.Vector2(0, 0) },
      uRipples: {
        value: [
          new THREE.Vector4(0.875, 0.0, -10.0, 0.5),
          new THREE.Vector4(0.875, 0.0, -10.0, 0.5),
          new THREE.Vector4(0.875, 0.0, -10.0, 0.5),
          new THREE.Vector4(0.875, 0.0, -10.0, 0.5),
        ],
      },
    },
    vertexShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_vertex>
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_fragment>
      uniform float uTime;
      uniform vec2 uReactive;
      uniform vec4 uRipples[4];
      varying vec3 vWorldPos;
      varying vec3 vWorldNormal;
      varying vec2 vUv;

      vec3 pitchColor(float t) {
        vec3 c0 = vec3(0.16, 0.94, 1.0);  // C4 cyan
        vec3 c1 = vec3(1.0, 0.80, 0.25);  // G4 gold
        vec3 c2 = vec3(1.0, 0.28, 0.76);  // C5 magenta
        return t < 0.5 ? mix(c0, c1, t * 2.0) : mix(c1, c2, (t - 0.5) * 2.0);
      }

      void main() {
        #include <clipping_planes_fragment>
        vec3 base = vec3(0.05, 0.065, 0.11);
        float isTop = smoothstep(0.65, 0.9, vWorldNormal.y);

        // Restrict XZ synth grid strictly to upward-facing deck surface and guard fwidth()
        vec2 fw = max(fwidth(vWorldPos.xz * 8.0), vec2(1e-4));
        vec2 g = abs(fract(vWorldPos.xz * 8.0 - 0.5) - 0.5) / fw;
        float gridLine = (1.0 - min(min(g.x, g.y), 1.0)) * isTop;
        base += vec3(0.04, 0.14, 0.20) * gridLine * 0.45 * (1.0 + 0.18 * uReactive.x);

        // Clean edge trim glow on deck perimeter + subtle dark trim on vertical fascia
        float border = max(smoothstep(0.47, 0.5, abs(vUv.x - 0.5)), smoothstep(0.46, 0.5, abs(vUv.y - 0.5))) * isTop;
        base += mix(vec3(0.12, 0.85, 1.0), vec3(1.0, 0.26, 0.74), vUv.x) * border * 0.7 * (1.0 + 0.22 * uReactive.y);
        base = mix(vec3(0.035, 0.045, 0.075), base, mix(0.25, 1.0, isTop));

        // Expanding pitch-colored spectral shockwaves (top deck only)
        if (isTop > 0.05) {
          for (int i = 0; i < 4; i++) {
            vec4 r = uRipples[i];
            float age = uTime - r.z;
            if (age > 0.0 && age < 2.2) {
              float d = length(vWorldPos.xz - r.xy);
              float radius = age * 1.15;
              float ring = exp(-pow((d - radius) * 14.0, 2.0));
              float fade = exp(-age * 1.35);
              base += pitchColor(r.w) * ring * fade * 1.6 * isTop;
              // Core strike bloom
              base += pitchColor(r.w) * exp(-d * 4.5) * exp(-age * 2.6) * 0.75 * isTop;
            }
          }
        }

        gl_FragColor = vec4(base, 1.0);
      }
    `,
  });
}

/**
 * 5. Figures: Animated swirling plasma breath for Dragon `FLAME.PLG`.
 */
export function createPlasmaFlameMaterial(clipPlane = null) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    clipping: Boolean(clipPlane),
    clippingPlanes: clipPlane ? [clipPlane] : [],
    uniforms: { uTime: { value: 0 }, uReactiveGain: { value: 1.0 } },
    vertexShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_vertex>
      varying vec3 vLocal;
      void main() {
        vLocal = position;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_fragment>
      uniform float uTime;
      uniform float uReactiveGain;
      varying vec3 vLocal;
      ${GLSL_NOISE}
      void main() {
        #include <clipping_planes_fragment>
        float n = zFbm(vLocal.xy * 1.8 - vec2(0.0, uTime * 3.8));
        vec3 col = mix(vec3(1.0, 0.22, 0.04), vec3(1.0, 0.92, 0.35), smoothstep(0.3, 0.85, n));
        gl_FragColor = vec4(col * 1.4 * uReactiveGain, 0.78 + n * 0.2);
      }
    `,
  });
}

/**
 * 6. Figures: Coherent pulsing energy beam for Robot `LZRBOLT.PLG`.
 */
export function createLaserBeamMaterial(clipPlane = null) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    clipping: Boolean(clipPlane),
    clippingPlanes: clipPlane ? [clipPlane] : [],
    uniforms: { uTime: { value: 0 }, uReactiveGain: { value: 1.0 } },
    vertexShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_vertex>
      varying vec3 vLocal;
      void main() {
        vLocal = position;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <clipping_planes_vertex>
      }
    `,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_fragment>
      uniform float uTime;
      varying vec3 vLocal;
      void main() {
        #include <clipping_planes_fragment>
        float pulse = 0.72 + 0.28 * sin(uTime * 18.0 + vLocal.y * 6.0);
        gl_FragColor = vec4(vec3(0.18, 0.95, 1.0) * pulse * 1.6, 0.9);
      }
    `,
  });
}

/**
 * 7. Car Ride & OGRE/PRISM Garden: Rayleigh/Mie sunlit atmospheric sky dome.
 */
export function createDaylightSkyDome(clipPlane = null, style = 'daylight') {
  const isGolden = style === 'golden';
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    clipping: Boolean(clipPlane),
    clippingPlanes: clipPlane ? [clipPlane] : [],
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(isGolden ? 0.45 : 0.35, isGolden ? 0.28 : 0.52, -0.82).normalize() },
      uZenith: { value: new THREE.Color(isGolden ? '#1a3562' : '#1b64be') },
      uHorizon: { value: new THREE.Color(isGolden ? '#f2a46c' : '#a8d8f8') },
      uGround: { value: new THREE.Color(isGolden ? '#2a2232' : '#4a6b42') },
      uAuroraStrength: { value: 0.0 },
      uStarStrength: { value: 0.0 },
      uSunColor: { value: new THREE.Color('#fff5d6') },
      uSunSize: { value: 0.996 },
      uSunIntensity: { value: 1.4 },
      uHaloIntensity: { value: 0.42 },
      uHaloColor: { value: new THREE.Color('#ffe0a6') },
    },
    vertexShader: /* glsl */ `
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
    fragmentShader: /* glsl */ `
      #include <common>
      #include <clipping_planes_pars_fragment>
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uGround;
      uniform float uAuroraStrength;
      uniform float uStarStrength;
      uniform vec3 uSunColor;
      uniform float uSunSize;
      uniform float uSunIntensity;
      uniform float uHaloIntensity;
      uniform vec3 uHaloColor;
      varying vec3 vDir;

      float skyHash21(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      void main() {
        #include <clipping_planes_fragment>
        vec3 d = normalize(vDir);
        vec3 skyCol = mix(uHorizon, uZenith, pow(max(d.y, 0.0), 0.55));
        vec3 groundCol = mix(uHorizon, uGround, pow(max(-d.y, 0.0), 0.4));
        vec3 col = mix(groundCol, skyCol, smoothstep(-0.04, 0.10, d.y));
        col += uHorizon * exp(-abs(d.y) * 18.0) * 0.25 * uAuroraStrength;

        // Mie scattering halo + solar/lunar disc (crisp moon edge at night)
        float mu = max(dot(d, uSunDir), 0.0);
        col += uHaloColor * pow(mu, 10.0) * uHaloIntensity;
        float edgeSpan = uStarStrength > 0.5 ? 0.0005 : 0.0025;
        float discOuter = min(0.9997, uSunSize + edgeSpan);
        col += uSunColor * smoothstep(uSunSize, discOuter, mu) * uSunIntensity;

        // Sparse, crisp, stable procedural starfield
        if (uStarStrength > 0.01 && d.y > 0.03) {
          float az = atan(d.x, -d.z);
          float el = asin(clamp(d.y, -1.0, 1.0));
          vec2 uv = vec2(az * 42.0, el * 42.0);
          vec2 g = floor(uv);
          vec2 f = fract(uv) - 0.5;
          float rnd = skyHash21(g);
          if (rnd > 0.94) {
            vec2 off = (vec2(skyHash21(g + 7.1), skyHash21(g + 13.7)) - 0.5) * 0.55;
            float dist = length(f - off);
            float star = smoothstep(0.16, 0.02, dist);
            float twinkle = 0.72 + 0.28 * sin(uTime * (1.2 + rnd * 2.4) + rnd * 62.83);
            float horizonFade = smoothstep(0.03, 0.22, d.y);
            vec3 starTint = mix(vec3(0.76, 0.88, 1.0), vec3(1.0, 0.95, 0.84), skyHash21(g + 29.3));
            col += starTint * star * twinkle * horizonFade * uStarStrength * 1.15;
          }
        }

        // Two slowly undulating emerald/cyan/violet aurora curtains across the northern sky
        if (uAuroraStrength > 0.01 && d.y > 0.01) {
          float az = atan(d.x, -d.z);
          float horizonFade = smoothstep(0.01, 0.18, d.y) * (1.0 - smoothstep(0.68, 0.95, d.y));
          float northMask = 0.45 + 0.55 * smoothstep(-0.35, 0.65, -d.z);

          // Curtain 1: Emerald -> Electric Cyan -> Violet
          float y1 = 0.22 + 0.08 * sin(az * 2.3 + uTime * 0.24) + 0.04 * sin(az * 5.7 - uTime * 0.18);
          float dy1 = d.y - y1;
          float band1 = dy1 >= 0.0 ? exp(-dy1 * 7.5) : exp(dy1 * 28.0);
          float ray1 = 0.6 + 0.4 * sin(az * 19.0 + uTime * 0.55 + sin(az * 4.0) * 2.0);
          vec3 c1 = mix(vec3(0.07, 0.94, 0.66), vec3(0.17, 0.94, 1.0), smoothstep(0.0, 0.11, max(dy1, 0.0)));
          c1 = mix(c1, vec3(0.71, 0.30, 1.0), smoothstep(0.10, 0.28, max(dy1, 0.0)));
          col += c1 * band1 * ray1 * horizonFade * northMask * uAuroraStrength * 0.95;

          // Curtain 2: Higher secondary teal -> magenta-violet veil
          float y2 = 0.36 + 0.09 * cos(az * 1.9 - uTime * 0.19) + 0.05 * sin(az * 4.3 + uTime * 0.27);
          float dy2 = d.y - y2;
          float band2 = dy2 >= 0.0 ? exp(-dy2 * 6.5) : exp(dy2 * 22.0);
          float ray2 = 0.55 + 0.45 * sin(az * 14.0 - uTime * 0.42 + cos(az * 3.5) * 1.8);
          vec3 c2 = mix(vec3(0.12, 0.78, 0.85), vec3(0.85, 0.27, 0.94), smoothstep(0.0, 0.22, max(dy2, 0.0)));
          col += c2 * band2 * ray2 * horizonFade * (0.5 + 0.5 * northMask) * uAuroraStrength * 0.62;
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const radius = style === 'golden' ? 280 : 780;
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 20), mat);
  mesh.name = 'DaylightSkyDome';
  mesh.renderOrder = -12;
  return { mesh, material: mat };
}

/**
 * 8. Festival Hub: Cyberdelic Sacred-Geometry Kaleidoscope Floor Shader.
 * Blends crisp typography texture with slowly pulsing neon interference rings.
 */
export function createHubKaleidoscopeFloor(baseTex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uBass: { value: 0 },
      uBaseTex: { value: baseTex },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uPulse;
      uniform float uBass;
      uniform sampler2D uBaseTex;
      varying vec2 vUv;
      void main() {
        vec4 base = texture2D(uBaseTex, vUv);
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float a = atan(p.y, p.x);

        // Rotating 12-fold cyberdelic mandala harmonic rings
        float wave = sin(r * 26.0 - uTime * 0.9) * cos(a * 6.0 + uTime * 0.25);
        float rings = smoothstep(0.65, 0.98, wave) * (1.0 - smoothstep(0.75, 1.0, r));
        vec3 neon = mix(vec3(0.16, 0.94, 1.0), vec3(1.0, 0.26, 0.75), 0.5 + 0.5 * sin(a * 3.0 + uTime * 0.35));
        float pulse = smoothstep(0.15, 0.95, r) * rings * 0.22 * (1.0 + uPulse * 1.4);

        // Soft center golden glow ring
        float centerRing = exp(-pow((r - 0.35) * 24.0, 2.0)) * (0.28 + 0.1 * sin(uTime * 1.4)) * (1.0 + uBass * 0.9);
        vec3 col = base.rgb + neon * pulse + vec3(1.0, 0.81, 0.34) * centerRing;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
}

/**
 * 9. Festival Hub: Swirling Plasma Event-Horizon Portal Veil.
 */
export function createPortalVeilMaterial(accentColor) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uGlow: { value: 0 },
      uColor: { value: accentColor.clone() },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uGlow;
      uniform vec3 uColor;
      varying vec2 vUv;
      ${GLSL_NOISE}
      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        float a = atan(p.y, p.x);
        float swirl = zFbm(vec2(r * 3.5 - uTime * 0.65, a * 1.2 + r * 2.2));
        float rim = smoothstep(0.58, 0.98, r);
        float veil = (rim * 0.42 + swirl * 0.16) * (1.0 - smoothstep(0.95, 1.02, r)) * (1.0 + uGlow * 0.5);
        vec3 col = uColor * (0.7 + swirl * 0.8);
        gl_FragColor = vec4(col * veil, veil);
      }
    `,
  });
}
