/**
 * Deterministic procedural PBR canvas texture generator (Enhanced-Lite mode).
 * Strictly complies with Spec §6 ("No Crappy AI 3D"): zero AI-generated meshes,
 * zero AI-generated textures. All maps are synthesized mathematically in Canvas2D
 * with Sobel tangent-space normal maps and matching roughness variation.
 */

import * as THREE from 'three';

function hash2(x, y, seed = 1) {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function valueNoise(x, y, period, seed) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const x0 = ((xi % period) + period) % period;
  const x1 = (x0 + 1) % period;
  const y0 = ((yi % period) + period) % period;
  const y1 = (y0 + 1) % period;
  const a = hash2(x0, y0, seed);
  const b = hash2(x1, y0, seed);
  const c = hash2(x0, y1, seed);
  const d = hash2(x1, y1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(u, v, baseFreq, octaves, seed) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let freq = baseFreq;
  for (let o = 0; o < octaves; o++) {
    sum += valueNoise(u * freq, v * freq, freq, seed + o * 17) * amp;
    norm += amp;
    amp *= 0.5;
    freq *= 2;
  }
  return sum / norm;
}

function buildNormalFromHeight(heightField, size, strength = 2.6) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const data = img.data;

  const hAt = (x, y) => {
    const wx = ((x % size) + size) % size;
    const wy = ((y % size) + size) % size;
    return heightField[wy * size + wx];
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (hAt(x + 1, y) - hAt(x - 1, y)) * strength;
      const dy = (hAt(x, y + 1) - hAt(x, y - 1)) * strength;
      const dz = 1.0;
      const invLen = 1 / Math.hypot(dx, dy, dz);
      const i = (y * size + x) * 4;
      data[i] = Math.round(((-dx * invLen) * 0.5 + 0.5) * 255);
      data[i + 1] = Math.round(((-dy * invLen) * 0.5 + 0.5) * 255);
      data[i + 2] = Math.round(((dz * invLen) * 0.5 + 0.5) * 255);
      data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function buildGrayscaleTexture(values, size) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let i = 0; i < size * size; i++) {
    const v = Math.max(0, Math.min(255, Math.round(values[i] * 255)));
    d[i * 4] = v;
    d[i * 4 + 1] = v;
    d[i * 4 + 2] = v;
    d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

function makeWoodSet(size = 256, seed = 11) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const h = new Float32Array(size * size);
  const rough = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    const plankId = Math.floor(v * 6);
    const seamDist = Math.min((v * 6) % 1, 1 - ((v * 6) % 1));
    const seam = seamDist < 0.04 ? seamDist / 0.04 : 1.0;

    for (let x = 0; x < size; x++) {
      const u = x / size;
      const n = fbm(u, v, 8, 4, seed + plankId * 3);
      const grain = Math.sin((v * 42 + n * 5.2 + plankId * 1.7) * Math.PI * 2) * 0.5 + 0.5;
      const stain = fbm(u, v, 4, 3, seed + 101);
      const tone = (0.58 + grain * 0.24 + (hash2(plankId, 1, seed) - 0.5) * 0.14) * (0.45 + 0.55 * seam);
      const moss = stain > 0.62 ? (stain - 0.62) * 0.7 : 0;

      const idx = y * size + x;
      h[idx] = (grain * 0.35 + n * 0.3) * seam;
      rough[idx] = Math.min(0.95, Math.max(0.32, 0.56 + (1 - seam) * 0.3 + grain * 0.18 - moss * 0.25));

      const i = idx * 4;
      img.data[i] = Math.round(Math.min(255, (152 * tone * (1 - moss * 0.45))));
      img.data[i + 1] = Math.round(Math.min(255, (108 * tone + moss * 34)));
      img.data[i + 2] = Math.round(Math.min(255, (72 * tone * (1 - moss * 0.15))));
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  return {
    map,
    normalMap: buildNormalFromHeight(h, size, 3.4),
    roughnessMap: buildGrayscaleTexture(rough, size),
  };
}

function makeCanvasWeaveSet(size = 256, seed = 23) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const h = new Float32Array(size * size);
  const rough = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const warp = Math.sin(u * 64 * Math.PI * 2) * 0.5 + 0.5;
      const weft = Math.sin(v * 64 * Math.PI * 2) * 0.5 + 0.5;
      const weave = ((x + y) & 1) ? warp * 0.65 + weft * 0.35 : weft * 0.65 + warp * 0.35;
      const age = fbm(u, v, 6, 4, seed);
      const panel = Math.min((u * 4) % 1, 1 - ((u * 4) % 1)) < 0.02 ? 0.72 : 1.0;

      const idx = y * size + x;
      h[idx] = weave * 0.45 + age * 0.2;
      rough[idx] = 0.78 + (1 - weave) * 0.16;

      const shade = (0.76 + weave * 0.14 - age * 0.14) * panel;
      const i = idx * 4;
      img.data[i] = Math.round(234 * shade);
      img.data[i + 1] = Math.round(226 * shade);
      img.data[i + 2] = Math.round(202 * shade);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  return {
    map,
    normalMap: buildNormalFromHeight(h, size, 2.2),
    roughnessMap: buildGrayscaleTexture(rough, size),
  };
}

function makeSandSet(size = 256, seed = 47) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const h = new Float32Array(size * size);
  const rough = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const n = fbm(u, v, 8, 4, seed);
      const ripple = Math.sin((u * 9 + v * 3 + n * 1.4) * Math.PI * 2) * 0.5 + 0.5;
      const grain = hash2(x, y, seed + 5) * 0.08;
      const idx = y * size + x;
      h[idx] = ripple * 0.6 + n * 0.35 + grain;
      rough[idx] = 0.72 + n * 0.2;

      const t = 0.72 + ripple * 0.16 + n * 0.1 + grain;
      const i = idx * 4;
      img.data[i] = Math.round(Math.min(255, 178 * t));
      img.data[i + 1] = Math.round(Math.min(255, 166 * t));
      img.data[i + 2] = Math.round(Math.min(255, 134 * t));
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  return {
    map,
    normalMap: buildNormalFromHeight(h, size, 2.8),
    roughnessMap: buildGrayscaleTexture(rough, size),
  };
}

function makeBasaltSet(size = 256, seed = 79) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const h = new Float32Array(size * size);
  const rough = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const n1 = fbm(u, v, 8, 5, seed);
      const n2 = fbm(u, v, 16, 3, seed + 31);
      const chisels = Math.abs(Math.sin((u * 12 + n1 * 0.6) * Math.PI)) * 0.18;
      const idx = y * size + x;
      h[idx] = n1 * 0.55 + n2 * 0.3 + chisels;
      rough[idx] = 0.48 + n1 * 0.38;

      const t = 0.42 + n1 * 0.34 + n2 * 0.16;
      const i = idx * 4;
      img.data[i] = Math.round(72 * t);
      img.data[i + 1] = Math.round(76 * t);
      img.data[i + 2] = Math.round(88 * t);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  return {
    map,
    normalMap: buildNormalFromHeight(h, size, 3.6),
    roughnessMap: buildGrayscaleTexture(rough, size),
  };
}

function makeBrushedMetalSet(size = 256, seed = 93) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const h = new Float32Array(size * size);
  const rough = new Float32Array(size * size);

  for (let y = 0; y < size; y++) {
    const streak = hash2(0, y, seed) * 0.16;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      const micro = fbm(u, v, 8, 3, seed + 13);
      const idx = y * size + x;
      h[idx] = streak + micro * 0.2;
      rough[idx] = 0.24 + micro * 0.2 + streak * 0.5;
      const t = 0.85 + streak * 0.5 + (micro - 0.5) * 0.12;
      const i = idx * 4;
      const val = Math.round(Math.min(255, 224 * t));
      img.data[i] = val;
      img.data[i + 1] = val;
      img.data[i + 2] = Math.min(255, Math.round(val * 1.03));
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  return {
    map,
    normalMap: buildNormalFromHeight(h, size, 1.4),
    roughnessMap: buildGrayscaleTexture(rough, size),
  };
}

let cachedLibrary = null;

export function getProceduralPbrLibrary() {
  if (cachedLibrary) return cachedLibrary;
  cachedLibrary = {
    wood: makeWoodSet(256, 11),
    canvas: makeCanvasWeaveSet(256, 23),
    sand: makeSandSet(256, 47),
    basalt: makeBasaltSet(256, 79),
    metal: makeBrushedMetalSet(256, 93),
  };
  return cachedLibrary;
}

/**
 * Generate a lightweight procedural PMREM environment map for Enhanced-Lite reflections.
 */
export function buildProceduralEnvMap(renderer, style = 'studio') {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  if (style === 'underwater') {
    grad.addColorStop(0.0, '#6ceeff');
    grad.addColorStop(0.32, '#167a99');
    grad.addColorStop(0.68, '#08324a');
    grad.addColorStop(1.0, '#04141f');
  } else if (style === 'monolith') {
    grad.addColorStop(0.0, '#0e1938');
    grad.addColorStop(0.55, '#191426');
    grad.addColorStop(1.0, '#2e1a10');
  } else if (style === 'daylight') {
    grad.addColorStop(0.0, '#4da3ff');
    grad.addColorStop(0.48, '#b8ddff');
    grad.addColorStop(0.55, '#465e3b');
    grad.addColorStop(1.0, '#2a3324');
  } else {
    grad.addColorStop(0.0, '#446898');
    grad.addColorStop(0.4, '#1b2640');
    grad.addColorStop(0.7, '#2a183a');
    grad.addColorStop(1.0, '#0d101c');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 128);

  // Soft studio highlight patches
  ctx.fillStyle = style === 'underwater' ? 'rgba(200,255,255,0.45)' : 'rgba(255,244,225,0.4)';
  ctx.beginPath();
  ctx.ellipse(90, 24, 34, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = style === 'underwater' ? 'rgba(80,220,240,0.22)' : 'rgba(130,190,255,0.28)';
  ctx.beginPath();
  ctx.ellipse(195, 38, 28, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  const envRt = pmrem.fromEquirectangular(tex);
  tex.dispose();
  pmrem.dispose();
  envRt.texture.userData._pmremTarget = envRt;
  return envRt.texture;
}

/**
 * Triplanar-free quick UV generator for PLG meshes (which have no native UVs).
 * Projects each triangle along its dominant face normal axis in object space.
 */
export function ensureBoxProjectedUvs(geometry, scale = 0.25) {
  if (geometry.getAttribute('uv')) return;
  const pos = geometry.getAttribute('position');
  const norm = geometry.getAttribute('normal');
  if (!pos) return;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = norm ? Math.abs(norm.getX(i)) : 0;
    const ny = norm ? Math.abs(norm.getY(i)) : 1;
    const nz = norm ? Math.abs(norm.getZ(i)) : 0;
    let u = x * scale;
    let v = z * scale;
    if (nx >= ny && nx >= nz) {
      u = z * scale;
      v = y * scale;
    } else if (nz >= nx && nz >= ny) {
      u = x * scale;
      v = y * scale;
    }
    uvs[i * 2] = u;
    uvs[i * 2 + 1] = v;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
}
