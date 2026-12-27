/**
 * Clean-room REND386 16-bit color & surface decoder.
 * Grounded in sources/rend386/rend386_core/demo4/DOC/COLORS.DOC
 * and sources/rend386/ogre/docs/ogre41_COLOR.DOC.
 */

export const SHADE_RAMP = Object.freeze([
  0.08, 0.13, 0.16, 0.20,
  0.24, 0.28, 0.33, 0.37,
  0.42, 0.48, 0.54, 0.61,
  0.69, 0.79, 0.89, 1.00,
]);

// Base hue table (1..15) verbatim from ogre41_COLOR.DOC; index 0 is black.
export const BASE_HUES = Object.freeze([
  [0, 0, 0],       // 0: black / direct-index sentinel
  [255, 0, 0],     // 1: sat. red
  [255, 127, 0],   // 2: orange/brown
  [255, 127, 127], // 3: pale pink
  [255, 191, 127], // 4: tan
  [255, 255, 127], // 5: pale yellow
  [255, 255, 0],   // 6: yellow
  [0, 255, 127],   // 7: pale green
  [0, 255, 0],     // 8: sat. green
  [0, 255, 191],   // 9: blue-green
  [0, 191, 255],   // 10: sky blue
  [0, 0, 255],     // 11: sat. blue
  [255, 0, 255],   // 12: purple-blue
  [255, 0, 191],   // 13: pink/purple
  [127, 127, 127], // 14: grey
  [255, 255, 255], // 15: white
]);

// Standard low 16 indices (0..15) approximating VGA/REND386 direct colors.
const LOW16_PALETTE = Object.freeze([
  [0, 0, 0],
  [0, 0, 170],
  [0, 170, 0],
  [0, 170, 170],
  [170, 0, 0],
  [170, 0, 170],
  [170, 85, 0],
  [170, 170, 170],
  [85, 85, 85],
  [85, 85, 255],
  [85, 255, 85],
  [85, 255, 255],
  [255, 85, 85],
  [255, 85, 255],
  [255, 255, 85],
  [255, 255, 255],
]);

function buildPalette256() {
  const pal = new Array(256);
  for (let i = 0; i < 16; i++) {
    pal[i] = LOW16_PALETTE[i];
  }
  for (let hue = 1; hue < 16; hue++) {
    const base = BASE_HUES[hue];
    for (let shade = 0; shade < 16; shade++) {
      const m = SHADE_RAMP[shade];
      pal[(hue << 4) | shade] = [
        Math.round(base[0] * m),
        Math.round(base[1] * m),
        Math.round(base[2] * m),
      ];
    }
  }
  return Object.freeze(pal);
}

export const PALETTE_256 = buildPalette256();

export function srgbChannelToLinear(c) {
  const x = Math.max(0, Math.min(1, c / 255));
  return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
}

export function rgbToLinear(rgb) {
  return [
    srgbChannelToLinear(rgb[0]),
    srgbChannelToLinear(rgb[1]),
    srgbChannelToLinear(rgb[2]),
  ];
}

export function rgbToHex(rgb) {
  const h = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${h(rgb[0])}${h(rgb[1])}${h(rgb[2])}`;
}

export function parseColorToken(token) {
  const s = String(token).trim();
  if (/^0x/i.test(s)) return parseInt(s, 16);
  return parseInt(s, 10);
}

/**
 * Decode a REND386 16-bit surface word: H R SS CCCC BBBBBBBB
 */
export function decodeSurfaceWord(rawWord, surfaceMap = null) {
  const warnings = [];
  if (!Number.isFinite(rawWord)) {
    return {
      rawWord: 0,
      word16: 0,
      hex: '0x0000',
      surfaceType: 'fixed',
      surfaceBits: 0,
      hue: 0,
      brightness: 0,
      shadeIndex: 0,
      mapped: false,
      rgb: [0, 0, 0],
      linearRgb: [0, 0, 0],
      alpha: 1,
      unlit: true,
      metallicFactor: 0,
      roughnessFactor: 0.9,
      patternedTransparency: false,
      warnings: ['non_numeric_color_word'],
    };
  }

  let word = rawWord >>> 0;
  if (word > 0xffff) {
    warnings.push(`truncated_above_16bit:0x${word.toString(16)}->0x${(word & 0xffff).toString(16)}`);
    word = word & 0xffff;
  }

  const hBit = (word & 0x8000) !== 0;
  let mapped = false;
  if (hBit) {
    const mapIdx = word & 0x7fff;
    if (surfaceMap && surfaceMap.has(mapIdx)) {
      word = surfaceMap.get(mapIdx) & 0xffff;
      mapped = true;
    } else {
      warnings.push(`unmapped_surface_word:0x${word.toString(16)}`);
    }
  }

  const ss = (word >> 12) & 0x03;
  const hue = (word >> 8) & 0x0f;
  const brightness = word & 0xff;
  const shadeTop4 = (brightness >> 4) & 0x0f;
  const shadeMetal5 = (brightness >> 3) & 0x1f;

  let surfaceType = 'fixed';
  let rgb = [0, 0, 0];
  let alpha = 1.0;
  let unlit = false;
  let metallicFactor = 0.0;
  let roughnessFactor = 0.85;
  let patternedTransparency = false;
  let shadeIndex = shadeTop4;

  if (ss === 0) {
    surfaceType = 'fixed';
    unlit = true;
    roughnessFactor = 1.0;
    if (hue === 0) {
      rgb = [...(PALETTE_256[brightness] || [0, 0, 0])];
      shadeIndex = brightness;
    } else {
      const m = SHADE_RAMP[shadeTop4];
      const base = BASE_HUES[hue];
      rgb = [Math.round(base[0] * m), Math.round(base[1] * m), Math.round(base[2] * m)];
    }
  } else if (ss === 1) {
    surfaceType = 'lit_flat';
    unlit = false;
    roughnessFactor = 0.82;
    if (hue === 0) {
      rgb = [0, 0, 0];
    } else {
      const m = SHADE_RAMP[shadeTop4];
      const base = BASE_HUES[hue];
      rgb = [Math.round(base[0] * m), Math.round(base[1] * m), Math.round(base[2] * m)];
    }
  } else if (ss === 2) {
    surfaceType = 'metallic';
    unlit = false;
    metallicFactor = 0.6;
    roughnessFactor = 0.36;
    shadeIndex = Math.min(15, Math.max(4, Math.round((shadeMetal5 / 31) * 15)));
    if (hue === 0) {
      rgb = [0, 0, 0];
    } else {
      const m = SHADE_RAMP[shadeTop4];
      const base = BASE_HUES[hue];
      rgb = [Math.round(base[0] * m), Math.round(base[1] * m), Math.round(base[2] * m)];
    }
  } else {
    surfaceType = 'transparent_pattern';
    unlit = false;
    patternedTransparency = true;
    alpha = 0.45;
    metallicFactor = 0.25;
    roughnessFactor = 0.22;
    shadeIndex = Math.min(15, Math.max(4, Math.round((shadeMetal5 / 31) * 15)));
    if (hue === 0) {
      rgb = [255, 255, 255];
    } else {
      const m = SHADE_RAMP[shadeTop4];
      const base = BASE_HUES[hue];
      rgb = [Math.round(base[0] * m), Math.round(base[1] * m), Math.round(base[2] * m)];
    }
  }

  return {
    rawWord,
    word16: word,
    hex: `0x${word.toString(16).padStart(4, '0')}`,
    surfaceType,
    surfaceBits: ss,
    hue,
    brightness,
    shadeIndex,
    mapped,
    hBitSet: hBit,
    rgb,
    linearRgb: rgbToLinear(rgb),
    alpha,
    unlit,
    metallicFactor,
    roughnessFactor,
    patternedTransparency,
    warnings,
  };
}

/**
 * Resolve skycolor/groundcolor directive value (palette index or 0x10bb-style word).
 */
export function decodePaletteIndex(rawValue) {
  const num = typeof rawValue === 'number' ? rawValue : parseColorToken(rawValue);
  if (!Number.isFinite(num)) return { raw: rawValue, index: 0, rgb: [0, 0, 0], hex: '#000000' };
  const idx = num & 0xff;
  const rgb = [...(PALETTE_256[idx] || [0, 0, 0])];
  return { raw: rawValue, index: idx, rgb, hex: rgbToHex(rgb) };
}
