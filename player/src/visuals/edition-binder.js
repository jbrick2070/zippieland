/**
 * EditionBinder: loads an exhibit's canonical `original/scene.glb`, clones it into
 * BOTH `Original` (source-faithful 1990s rendering) and `Enhanced-Lite` (procedural
 * PBR / lighting / shader preview using the EXACT same source geometry, pivots,
 * hierarchy, and motions), and binds both under shared logical simulation nodes!
 *
 * Guarantees:
 * - Zero-hitch single-frame toggle (never resets simulation clock, sail frames, or audio).
 * - Archaeologist's Split-View Clip-Plane Lens (screen-aligned world-space plane
 *   showing Original on left & Enhanced-Lite on right simultaneously on the same live frame!).
 * - Zero AI-generated meshes (strictly Spec §6 compliant).
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { assetUrl } from '../asset-url.js';
import {
  createDaylightSkyDome,
  createKeyboardStageMaterial,
  createLaserBeamMaterial,
  createMonolithFireMaterial,
  createOceanSurfaceMesh,
  createPlasmaFlameMaterial,
  patchMonolithBasaltDissolve,
} from './advanced-shaders.js';
import {
  buildProceduralEnvMap,
  ensureBoxProjectedUvs,
  getProceduralPbrLibrary,
} from './procedural-pbr.js';
import {
  applyUnderwaterShaderPatch,
  createAmbientMicroBubbles,
  createLightShafts,
  createOceanSkyDome,
  createOriginalSkyDome,
  createUnderwaterUniforms,
} from './underwater-fx.js';

const loader = new GLTFLoader();
const _spOrigin = new THREE.Vector3();
const _spTarget = new THREE.Vector3();
const _spDir = new THREE.Vector3();
const _spQuat = new THREE.Quaternion();
const _spUp = new THREE.Vector3();
const _spRight = new THREE.Vector3();
const _spNegRight = new THREE.Vector3();

async function fetchJsonOk(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`HTTP ${r.status} loading ${url}`);
  return r.json();
}

function makePatternAlphaTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 8;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 8, 8);
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let y = 0; y < 8; y += 2) {
    for (let x = (y % 4 === 0 ? 0 : 1); x < 8; x += 2) {
      ctx.fillRect(x, y, 1, 1);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  return tex;
}

let cachedPatternTex = null;
function getPatternAlphaTex() {
  if (!cachedPatternTex) cachedPatternTex = makePatternAlphaTexture();
  return cachedPatternTex;
}

function classifyPlgMaterial(plgFile = '', nodeName = '', exhibitId = '') {
  const f = (plgFile || nodeName).toLowerCase();
  if (f.includes('sail') || f.includes('jolly')) return 'canvas';
  if (exhibitId === 'room' && (f.includes('shelf') || f.includes('desk') || f.includes('wall1'))) return 'wood';
  if (f.includes('barrel') || f.includes('plank') || f.includes('beam') || f.includes('mast') || f.includes('wheel') || f.includes('whouse') || f.includes('nest') || f.includes('hole') || f.includes('tear')) {
    return 'wood';
  }
  if (f.includes('shelf') || f.includes('rock') || f.includes('coral')) return 'sand';
  if (f.includes('coin') || f.includes('robot') || f.includes('lzr') || f.includes('tire') || f.includes('rod') || f.includes('ip') || f.includes('methead') || f.includes('metlcube')) return 'metal';
  return 'default';
}

function createEnhancedMaterial(exhibitId, origMat, meshMeta, pbrLib, uwUniforms, clipPlane, envMap, fxRefs) {
  const role = origMat?.userData?.role || meshMeta?.role || '';
  const surfType = origMat?.userData?.surfaceType || '';
  const isPatternTrans = Boolean(origMat?.userData?.patternedTransparency) || surfType === 'transparent_pattern';
  const fLower = (meshMeta?.plgFile || meshMeta?.name || '').toLowerCase();

  // Monolith special PBR & shader treatment (same exact 6 boxes + floor!)
  if (exhibitId === 'monolith') {
    if (role === 'monolith_fire') {
      const mId = origMat?.userData?.monolithId || meshMeta?.monolithId || '';
      const mat = createMonolithFireMaterial(origMat.map || null, clipPlane);
      if (fxRefs?.monolithFireMats && mId) fxRefs.monolithFireMats.set(mId, mat);
      return mat;
    }
    if (role === 'monolith_facade') {
      const mId = origMat?.userData?.monolithId || meshMeta?.monolithId || '';
      const m = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#606678'),
        map: pbrLib.basalt.map,
        normalMap: pbrLib.basalt.normalMap,
        normalScale: new THREE.Vector2(1.25, 1.25),
        roughnessMap: pbrLib.basalt.roughnessMap,
        roughness: 0.72,
        metalness: 0.14,
        envMap,
        envMapIntensity: 0.9,
        transparent: true,
        opacity: 1.0,
        clippingPlanes: [clipPlane],
      });
      const dissolveU = { uFadeFraction: { value: 0 }, uTime: { value: 0 } };
      patchMonolithBasaltDissolve(m, dissolveU);
      if (fxRefs?.monolithDissolveUniforms && mId) fxRefs.monolithDissolveUniforms.set(mId, dissolveU);
      return m;
    }
    if (role === 'floor') {
      const m = new THREE.MeshStandardMaterial({
        map: origMat.map || null,
        normalMap: pbrLib.basalt.normalMap,
        normalScale: new THREE.Vector2(0.5, 0.5),
        roughnessMap: pbrLib.basalt.roughnessMap,
        roughness: 0.58,
        metalness: 0.1,
        envMap,
        envMapIntensity: 0.6,
        clippingPlanes: [clipPlane],
      });
      return m;
    }
  }

  // Keyboard special PBR finish (same 13 key boxes!)
  if (exhibitId === 'keyboard') {
    const isBlack = Boolean(origMat?.userData?.isBlack);
    return new THREE.MeshStandardMaterial({
      color: isBlack ? new THREE.Color('#23262e') : new THREE.Color('#f7f4ec'),
      normalMap: pbrLib.metal.normalMap,
      normalScale: new THREE.Vector2(0.06, 0.06),
      roughness: isBlack ? 0.34 : 0.22,
      metalness: isBlack ? 0.18 : 0.04,
      envMap,
      envMapIntensity: 1.0,
      clippingPlanes: [clipPlane],
    });
  }

  // Figures plasma dragon breath & coherent laser beam shaders
  if (exhibitId === 'figures') {
    if (fLower.includes('flame')) {
      const mat = createPlasmaFlameMaterial(clipPlane);
      fxRefs?.animatedShaderMats?.push(mat);
      fxRefs?.reactiveFlameMats?.push(mat);
      return mat;
    }
    if (fLower.includes('lzrbolt')) {
      const mat = createLaserBeamMaterial(clipPlane);
      fxRefs?.animatedShaderMats?.push(mat);
      return mat;
    }
  }

  // 1996 Slab World: linear-HDR emissive glow + glass clearcoat on transparent slabs (same 7 boxes!)
  if (exhibitId === 'slabs' && (role === 'study_slab' || origMat?.userData?.role === 'study_slab')) {
    const tr = origMat?.userData?.transparency ?? 0;
    const emArr = origMat?.userData?.emissiveColor || [0, 0, 0];
    const emCol = new THREE.Color(emArr[0], emArr[1], emArr[2]);
    const hasEm = emCol.r > 0 || emCol.g > 0 || emCol.b > 0;
    const opacity = Math.max(0.15, 1.0 - tr);
    const mat = new THREE.MeshPhysicalMaterial({
      color: origMat?.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
      emissive: emCol,
      emissiveIntensity: hasEm ? 1.55 : 0.0,
      transparent: tr > 0,
      opacity,
      depthWrite: tr === 0,
      roughness: tr > 0 ? 0.14 : 0.32,
      metalness: hasEm ? 0.08 : 0.05,
      clearcoat: tr > 0 ? 0.85 : 0.35,
      clearcoatRoughness: 0.12,
      envMap,
      envMapIntensity: 1.15,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
    if (hasEm) fxRefs?.reactiveEmissiveMats?.push(mat);
    return mat;
  }

  // 1997 Fairy-tale Castle: limestone masonry, crimson slate spires, lush meadow ground (same geometry!)
  if (exhibitId === 'castle') {
    const col = origMat?.color ? origMat.color.clone() : new THREE.Color('#cccccc');
    const isRoof = col.r > 0.65 && col.g < 0.25 && col.b < 0.25;
    const isGrass = (origMat?.emissive && origMat.emissive.g > 0.05) || (col.r < 0.05 && col.g < 0.05 && col.b < 0.05);
    const isDoor = col.r > 0.25 && col.g < 0.2 && col.b < 0.1 && !isRoof && !isGrass;
    if (isGrass) {
      const gMap = pbrLib.sand.map ? pbrLib.sand.map.clone() : null;
      if (gMap) {
        gMap.wrapS = gMap.wrapT = THREE.RepeatWrapping;
        gMap.repeat.set(95, 95);
        gMap.needsUpdate = true;
      }
      const gNorm = pbrLib.sand.normalMap ? pbrLib.sand.normalMap.clone() : null;
      if (gNorm) {
        gNorm.wrapS = gNorm.wrapT = THREE.RepeatWrapping;
        gNorm.repeat.set(95, 95);
        gNorm.needsUpdate = true;
      }
      return new THREE.MeshStandardMaterial({
        color: new THREE.Color('#4d823b'),
        map: gMap,
        normalMap: gNorm,
        normalScale: new THREE.Vector2(0.45, 0.45),
        roughness: 0.94,
        metalness: 0.0,
        envMap,
        side: THREE.DoubleSide,
        clippingPlanes: [clipPlane],
      });
    }
    return new THREE.MeshStandardMaterial({
      color: isRoof ? new THREE.Color('#b83227') : isDoor ? new THREE.Color('#5a321b') : new THREE.Color('#ece5d8'),
      normalMap: isRoof ? pbrLib.metal.normalMap : pbrLib.basalt.normalMap,
      normalScale: new THREE.Vector2(isRoof ? 0.22 : 0.38, isRoof ? 0.22 : 0.38),
      roughness: isRoof ? 0.42 : isDoor ? 0.72 : 0.64,
      metalness: isRoof ? 0.15 : 0.04,
      envMap,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
  }

  // 1997 The Stairway (2nd Hub): crisp marble stairs, warm paneled portals, polygonOffset floor shadows!
  if (exhibitId === 'stairway') {
    const isShadow = origMat?.transparent || (origMat?.opacity !== undefined && origMat.opacity < 0.95);
    if (isShadow) {
      return new THREE.MeshBasicMaterial({
        color: new THREE.Color('#090c18'),
        transparent: true,
        opacity: 0.36,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
        side: THREE.DoubleSide,
        clippingPlanes: [clipPlane],
      });
    }
    const isDoor = origMat?.userData?.role === 'stairway_door';
    return new THREE.MeshStandardMaterial({
      map: origMat?.map || null,
      color: origMat?.color ? origMat.color.clone() : new THREE.Color('#e6e2dc'),
      emissive: isDoor ? new THREE.Color('#3b1f5e') : new THREE.Color('#000000'),
      emissiveIntensity: isDoor ? 0.38 : 0.0,
      normalMap: pbrLib.basalt.normalMap,
      normalScale: new THREE.Vector2(0.22, 0.22),
      roughness: isDoor ? 0.48 : 0.35,
      metalness: isDoor ? 0.18 : 0.08,
      envMap,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
  }

  // 1997 Squish Machine: glossy jelly/chrome carnival spheres (same 3 balls & 3 rods!)
  if (exhibitId === 'squisher') {
    const col = origMat?.color ? origMat.color.clone() : new THREE.Color('#cccccc');
    const isBall = col.b > 0.6 && col.r < 0.2;
    return new THREE.MeshPhysicalMaterial({
      color: isBall ? new THREE.Color('#0ea5e9') : col,
      roughness: isBall ? 0.14 : 0.28,
      metalness: isBall ? 0.12 : 0.72,
      clearcoat: isBall ? 1.0 : 0.2,
      clearcoatRoughness: 0.08,
      envMap,
      envMapIntensity: 1.25,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
  }

  // 1997 Temple of the Orb: normal-mapped gothic stone vaults + electric-cyan emissive rings!
  if (exhibitId === 'temple') {
    const em = origMat?.emissive;
    const isRing = em && em.b > 0.2 && em.r < 0.15;
    const isOrb = Boolean(origMat?.userData?.unlit || (origMat?.isMeshBasicMaterial && origMat?.map));
    if (isOrb) {
      return new THREE.MeshBasicMaterial({
        map: origMat.map || null,
        color: new THREE.Color('#bceeff'),
        side: THREE.DoubleSide,
        clippingPlanes: [clipPlane],
      });
    }
    if (isRing) {
      // Un-tonemapped blazing cyan astrolabe rings (Astra Sprint C Rank #3 fix!)
      return new THREE.MeshBasicMaterial({
        color: new THREE.Color('#5ef6ff'),
        toneMapped: false,
        side: THREE.DoubleSide,
        clippingPlanes: [clipPlane],
      });
    }
    return new THREE.MeshStandardMaterial({
      map: origMat?.map || null,
      color: origMat?.color ? origMat.color.clone() : new THREE.Color('#d8d2c6'),
      normalMap: pbrLib.basalt.normalMap,
      normalScale: new THREE.Vector2(0.36, 0.36),
      roughness: 0.66,
      metalness: 0.06,
      envMap,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
  }

  // 1992 Virtual Hand: cyber-ceramic metallic finish preserving authentic skin/hue tint!
  if (exhibitId === 'hand') {
    const col = origMat?.color ? origMat.color.clone().multiplyScalar(1.12) : new THREE.Color('#e0b89c');
    return new THREE.MeshStandardMaterial({
      color: col,
      normalMap: pbrLib.metal.normalMap,
      normalScale: new THREE.Vector2(0.18, 0.18),
      roughness: 0.34,
      metalness: 0.28,
      envMap,
      envMapIntensity: 1.25,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
  }

  // REND386 exhibits (SCUBA, Figures, Car Ride, Room, OGRE/PRISM Gallery)
  const baseColor = origMat?.color ? origMat.color.clone() : new THREE.Color(0.7, 0.7, 0.7);
  const plgClass = classifyPlgMaterial(meshMeta?.plgFile || '', meshMeta?.name || '', exhibitId);

  // Enhance palette richness gently while keeping historical hue recognizable
  const isScubaWheel = exhibitId === 'scuba' && fLower.includes('wheel');
  const isScubaSail = exhibitId === 'scuba' && fLower.includes('sail');
  const isScubaBarrel = exhibitId === 'scuba' && fLower.includes('barrel');
  if (exhibitId === 'scuba' && plgClass === 'wood') {
    baseColor.multiply(isScubaWheel ? new THREE.Color(2.05, 1.55, 0.95) : isScubaBarrel ? new THREE.Color(1.95, 1.42, 1.05) : new THREE.Color(1.9, 1.5, 1.15));
  } else if (exhibitId === 'scuba' && plgClass === 'canvas') {
    baseColor.set('#f5eedc');
  } else if (exhibitId === 'scuba' && plgClass === 'sand') {
    baseColor.multiply(new THREE.Color(1.08, 1.12, 0.98));
  } else if (exhibitId === 'ogre_gallery' && fLower.includes('prism')) {
    baseColor.set('#efe8da'); // classical pale limestone/marble column tone
  } else if (surfType === 'metallic') {
    baseColor.multiplyScalar(1.1);
  }

  const isCarRoad = exhibitId === 'car' && fLower.includes('road');
  const isCarBody = exhibitId === 'car' && (fLower.includes('frntend') || fLower.includes('rearend') || fLower.includes('door'));
  const isCarFloor = exhibitId === 'car' && fLower.includes('flrbrd');
  const isCarGlass = exhibitId === 'car' && fLower.includes('wndshld');
  const isRoomDoubleWall = exhibitId === 'room' && (fLower.includes('wall2') || fLower.includes('window'));
  const isScubaDoublePair = exhibitId === 'scuba' && (fLower.includes('planks') || fLower.includes('shelf') || fLower.includes('bubble') || fLower.includes('seaweed') || fLower.includes('manta'));

  // Avoid self-z-fighting on opposite-wound coplanar PLG pairs (CAR body, ROOM5 WALL2/WINDOWS, SCUBA pairs)
  const useFrontSide = isCarBody || isCarFloor || isRoomDoubleWall || isScubaDoublePair;

  const mat = new THREE.MeshStandardMaterial({
    color: baseColor,
    flatShading: false,
    side: useFrontSide ? THREE.FrontSide : (origMat?.side ?? THREE.DoubleSide),
    envMap,
    envMapIntensity: exhibitId === 'scuba' ? 0.95 : isCarBody ? 1.4 : 1.05,
    clippingPlanes: [clipPlane],
    roughness: isCarBody ? 0.18 : isCarRoad ? 0.88 : 0.65,
    metalness: isCarBody ? 0.52 : 0.05,
  });

  if (isCarRoad || isCarFloor) {
    mat.polygonOffset = true;
    mat.polygonOffsetFactor = isCarRoad ? 2 : 1;
    mat.polygonOffsetUnits = isCarRoad ? 2 : 1;
  }
  if (isCarGlass) {
    mat.transparent = true;
    mat.opacity = 0.42;
    mat.roughness = 0.08;
    mat.metalness = 0.15;
    mat.color.set('#b8e4ff');
  }

  if (exhibitId === 'ogre_gallery' && fLower.includes('prism')) {
    mat.normalMap = pbrLib.basalt.normalMap;
    mat.normalScale = new THREE.Vector2(0.24, 0.24);
    mat.roughness = 0.50;
    mat.metalness = 0.04;
  } else if (plgClass === 'wood') {
    if (exhibitId !== 'room') {
      mat.map = pbrLib.wood.map;
    }
    mat.normalMap = pbrLib.wood.normalMap;
    const woodNS = exhibitId === 'scuba' ? (isScubaBarrel || isScubaWheel ? 1.15 : 0.95) : exhibitId === 'room' ? 0.06 : 0.6;
    mat.normalScale = new THREE.Vector2(woodNS, woodNS);
    mat.roughnessMap = pbrLib.wood.roughnessMap;
    mat.roughness = isScubaWheel ? 0.42 : exhibitId === 'scuba' ? 0.60 : exhibitId === 'room' ? 0.80 : 0.72;
    if (isScubaWheel) mat.metalness = 0.28; // warm wet-brass sheen on hero helm wheel!
  } else if (plgClass === 'canvas') {
    mat.map = pbrLib.canvas.map;
    mat.normalMap = pbrLib.canvas.normalMap;
    mat.normalScale = new THREE.Vector2(isScubaSail ? 0.88 : 0.75, isScubaSail ? 0.88 : 0.75);
    mat.roughnessMap = pbrLib.canvas.roughnessMap;
    mat.roughness = isScubaSail ? 0.78 : 0.88;
    if (isScubaSail) {
      mat.emissive = new THREE.Color('#2e5868');
      mat.emissiveIntensity = 0.22; // subtle sunlit underwater translucency sheen
    }
  } else if (plgClass === 'sand') {
    mat.map = pbrLib.sand.map;
    mat.normalMap = pbrLib.sand.normalMap;
    mat.normalScale = new THREE.Vector2(0.9, 0.9);
    mat.roughnessMap = pbrLib.sand.roughnessMap;
    mat.roughness = 0.84;
  } else if (surfType === 'metallic' || plgClass === 'metal') {
    mat.normalMap = pbrLib.metal.normalMap;
    mat.normalScale = new THREE.Vector2(0.28, 0.28);
    mat.roughnessMap = pbrLib.metal.roughnessMap;
    mat.metalness = 0.75;
    mat.roughness = 0.28;
  } else if (exhibitId === 'room' && (fLower.includes('wall') || fLower.includes('window'))) {
    mat.normalMap = pbrLib.basalt.normalMap;
    mat.normalScale = new THREE.Vector2(0.16, 0.16);
    mat.roughness = 0.78;
  }

  if (isPatternTrans) {
    mat.transparent = true;
    mat.opacity = 0.56;
    mat.roughness = 0.14;
    mat.metalness = 0.28;
    mat.depthWrite = false;
  }

  if (exhibitId === 'scuba' && uwUniforms) {
    const isSeaweed = fLower.includes('seaweed');
    const isSail = fLower.includes('sail');
    const isMarine = fLower.includes('whale') || fLower.includes('shark') || fLower.includes('manta') || fLower.includes('fish') || fLower.includes('angel') || fLower.includes('coin');
    applyUnderwaterShaderPatch(mat, uwUniforms, {
      receiveCaustics: !isPatternTrans && !isSail,
      isWood: plgClass === 'wood',
      isSand: plgClass === 'sand',
      isMarine,
      // Preserve identical vertex positions across editions (Spec §6); let normals/caustics carry motion!
      swayAmp: 0.0,
    });
  }

  return mat;
}

function createOriginalMaterial(origMat, clipPlane) {
  const role = origMat?.userData?.role || '';
  const surfType = origMat?.userData?.surfaceType || '';
  const isPatternTrans = Boolean(origMat?.userData?.patternedTransparency) || surfType === 'transparent_pattern';

  if (role === 'monolith_fire') {
    return new THREE.MeshBasicMaterial({
      map: origMat.map || null,
      color: origMat.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
      clippingPlanes: [clipPlane],
    });
  }

  if (role === 'monolith_facade') {
    return new THREE.MeshLambertMaterial({
      color: origMat.color ? origMat.color.clone() : new THREE.Color(0.2, 0.2, 0.2),
      transparent: true,
      opacity: 1.0,
      clippingPlanes: [clipPlane],
    });
  }

  if (origMat.isMeshBasicMaterial) {
    const m = origMat.clone();
    m.clippingPlanes = [clipPlane];
    return m;
  }

  if (surfType === 'metallic') {
    return new THREE.MeshPhongMaterial({
      color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
      specular: new THREE.Color('#ffffff'),
      shininess: 48,
      flatShading: true,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
  }

  if (isPatternTrans) {
    return new THREE.MeshBasicMaterial({
      color: origMat.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
      alphaMap: getPatternAlphaTex(),
      transparent: true,
      opacity: 0.72,
      alphaTest: 0.2,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
  }

  if (role === 'study_slab' || origMat?.userData?.role === 'study_slab') {
    const tr = origMat?.userData?.transparency ?? 0;
    const emArr = origMat?.userData?.emissiveColor || [0, 0, 0];
    return new THREE.MeshLambertMaterial({
      color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
      emissive: new THREE.Color(emArr[0], emArr[1], emArr[2]),
      transparent: tr > 0,
      opacity: Math.max(0.0, 1.0 - tr),
      depthWrite: tr === 0,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
  }

  const origEm = origMat?.emissive ? origMat.emissive.clone() : new THREE.Color(0x000000);
  const origEmInt = origMat?.emissiveIntensity ?? 1.0;
  return new THREE.MeshLambertMaterial({
    color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
    emissive: origEm,
    emissiveIntensity: origEmInt,
    map: origMat.map || null,
    flatShading: true,
    side: origMat.side ?? THREE.DoubleSide,
    clippingPlanes: [clipPlane],
  });
}

function disableClipping(root) {
  root.traverse((obj) => {
    if (obj.isMesh && obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) m.clipping = false;
    }
  });
}

function setGroupClipping(root, plane) {
  root.traverse((obj) => {
    if ((obj.isMesh || obj.isPoints || obj.isLine) && obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        m.clippingPlanes = plane ? [plane] : [];
        m.clipShadows = false;
      }
    }
  });
}

export async function loadBoundExhibit(exhibitId, renderer) {
  const base = assetUrl(`exhibits/${exhibitId}`);
  const [manifest, sceneData, credits, gltf] = await Promise.all([
    fetchJsonOk(`${base}/manifest.json`),
    fetchJsonOk(`${base}/scene/scene.json`),
    fetchJsonOk(`${base}/credits/credits.json`),
    loader.loadAsync(`${base}/original/scene.glb`),
  ]);

  const pbrLib = getProceduralPbrLibrary();
  const envStyle =
    exhibitId === 'scuba' ? 'underwater' :
    exhibitId === 'monolith' ? 'monolith' :
    exhibitId === 'car' ? 'daylight' :
    exhibitId === 'ogre_gallery' ? 'monolith' : 'studio';
  const envMap = buildProceduralEnvMap(renderer, envStyle);

  // Complementary screen-aligned world-space clip planes for Archaeologist's Split Lens
  const originalClipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
  const enhancedClipPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);

  const originalRoot = gltf.scene;
  originalRoot.name = `${exhibitId}_OriginalRoot`;
  const enhancedRoot = gltf.scene.clone(true);
  enhancedRoot.name = `${exhibitId}_EnhancedLiteRoot`;
  const xrayRoot = gltf.scene.clone(true);
  xrayRoot.name = `${exhibitId}_XRayRoot`;
  xrayRoot.visible = false;

  const fxRefs = {
    monolithFireMats: new Map(),
    monolithDissolveUniforms: new Map(),
    animatedShaderMats: [],
    keyboardStageMat: null,
    oceanSurface: null,
    reactiveEnvMats: [],
    reactiveEmissiveMats: [],
    reactiveBounceLights: [],
    reactiveRingMat: null,
    reactiveRingBaseColor: null,
    reactiveRingBaseOpacity: null,
    reactiveFlameMats: [],
    carSkyMat: null,
  };

  const uwUniforms = exhibitId === 'scuba' ? createUnderwaterUniforms() : null;

  // Build Original materials
  originalRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.userData.placementId = obj.parent?.userData?.placementId || obj.userData?.placementId || obj.name;
    obj.userData.plgFile = obj.userData?.plgFile || obj.parent?.userData?.plgFile || '';
    obj.userData.title = obj.userData?.title || obj.parent?.userData?.title || '';
    obj.userData.role = obj.userData?.role || obj.parent?.userData?.role;
    obj.userData.monolithId = obj.userData?.monolithId || obj.parent?.userData?.monolithId;
    obj.userData.keyId = obj.userData?.keyId || obj.parent?.userData?.keyId;
    const origMat = obj.material;
    const isPatternTrans = Boolean(origMat?.userData?.patternedTransparency) || origMat?.userData?.surfaceType === 'transparent_pattern';
    if (isPatternTrans && obj.geometry && !obj.geometry.getAttribute('uv')) {
      obj.geometry = obj.geometry.clone();
      ensureBoxProjectedUvs(obj.geometry, 1.0);
    }
    obj.material = createOriginalMaterial(origMat, originalClipPlane);
    obj.material.userData = { ...(origMat.userData || {}) };
  });

  // Build X-Ray Polygon Archaeology Wireframe Overlay (synced live to VM!)
  const xrayMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#2cf0ff'),
    wireframe: true,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
  });
  let totalSceneTris = 0;
  let totalSceneVerts = 0;
  xrayRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.material = xrayMat;
    const posAttr = obj.geometry.getAttribute('position');
    const idxAttr = obj.geometry.getIndex();
    if (posAttr) totalSceneVerts += posAttr.count;
    if (idxAttr) totalSceneTris += idxAttr.count / 3;
    else if (posAttr) totalSceneTris += posAttr.count / 3;
  });

  // Build Enhanced-Lite materials (exact same geometry!)
  enhancedRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    // Clone geometry only if we add box-projected UVs so Original stays untouched
    if (!obj.geometry.getAttribute('uv')) {
      obj.geometry = obj.geometry.clone();
      const uvScale = exhibitId === 'scuba' ? 0.14 : exhibitId === 'car' ? 0.08 : 0.6;
      ensureBoxProjectedUvs(obj.geometry, uvScale);
    }
    obj.userData.placementId = obj.parent?.userData?.placementId || obj.userData?.placementId || obj.name;
    obj.userData.plgFile = obj.userData?.plgFile || obj.parent?.userData?.plgFile || '';
    obj.userData.title = obj.userData?.title || obj.parent?.userData?.title || '';
    const origMat = obj.material;
    const meta = {
      name: obj.name,
      plgFile: obj.userData?.plgFile || obj.parent?.userData?.plgFile || '',
      role: origMat?.userData?.role || obj.userData?.role || '',
      monolithId: origMat?.userData?.monolithId || obj.userData?.monolithId || '',
    };
    obj.material = createEnhancedMaterial(exhibitId, origMat, meta, pbrLib, uwUniforms, enhancedClipPlane, envMap, fxRefs);
    obj.material.userData = { ...(origMat.userData || {}) };
    obj.castShadow = false;
    obj.receiveShadow = true;
  });

  // Index logical nodes + multi-rep children via glTF extras (IMMUNE to GLTFLoader name sanitization!)
  const origNodes = new Map();
  const enhNodes = new Map();
  const xrayNodes = new Map();
  const origReps = new Map(); // placementId -> Map<runtimeOrdinal, Object3D>
  const enhReps = new Map();
  const xrayReps = new Map();

  const origDefs = new Map();
  const enhDefs = new Map();
  const xrayDefs = new Map();

  function indexHierarchy(root, nodeMap, repMap, defMap = null) {
    root.traverse((obj) => {
      const u = obj.userData;
      if (u?.vrmlDef && defMap && !defMap.has(u.vrmlDef)) defMap.set(u.vrmlDef, obj);
      const id = u?.placementId;
      if (!id) return;

      if (Number.isInteger(u.runtimeOrdinal)) {
        // Multi-rep node (avoid duplicating multi-primitive child meshes under the same rep group)
        if (obj.parent?.userData?.runtimeOrdinal != null) return;
        if (!repMap.has(id)) repMap.set(id, new Map());
        repMap.get(id).set(u.runtimeOrdinal, obj);
        return;
      }

      if (obj.parent?.userData?.placementId !== id && !nodeMap.has(id)) {
        nodeMap.set(id, obj);
      }
    });
  }
  indexHierarchy(originalRoot, origNodes, origReps, origDefs);
  indexHierarchy(enhancedRoot, enhNodes, enhReps, enhDefs);
  indexHierarchy(xrayRoot, xrayNodes, xrayReps, xrayDefs);

  // Set initial visibility for ##MULTI representations (runtimeOrdinal = 1 visible)
  function applyRepVisibility(repMap, pId, activeOrd) {
    const map = repMap.get(pId);
    if (!map || map.size <= 1) return;
    const target = activeOrd <= 0 ? 1 : Math.min(map.size, activeOrd);
    for (const [ord, obj] of map.entries()) {
      obj.visible = ord === target;
    }
  }
  for (const pId of origReps.keys()) {
    applyRepVisibility(origReps, pId, 1);
    applyRepVisibility(enhReps, pId, 1);
    applyRepVisibility(xrayReps, pId, 1);
  }

  // Enhanced-Lite extras (clearly tagged NEW; never mutate source geometry)
  const enhancedExtrasGroup = new THREE.Group();
  enhancedExtrasGroup.name = `${exhibitId}_EnhancedExtras`;
  const originalExtrasGroup = new THREE.Group();
  originalExtrasGroup.name = `${exhibitId}_OriginalExtras`;
  let skyDome = null;
  let origSkyDome = null;
  let lightShafts = null;
  let microBubbles = null;

  if (exhibitId === 'scuba') {
    skyDome = createOceanSkyDome(enhancedClipPlane);
    enhancedExtrasGroup.add(skyDome.mesh);
    origSkyDome = createOriginalSkyDome(sceneData?.globals?.skyColorDecoded?.hex || '#00009c', originalClipPlane);
    originalExtrasGroup.add(origSkyDome.mesh);
    fxRefs.oceanSurface = createOceanSurfaceMesh(enhancedClipPlane);
    enhancedExtrasGroup.add(fxRefs.oceanSurface.mesh);
    lightShafts = createLightShafts(enhancedClipPlane);
    enhancedExtrasGroup.add(lightShafts.group);
    microBubbles = createAmbientMicroBubbles(210, enhancedClipPlane);
    enhancedExtrasGroup.add(microBubbles.points);
    // Whale Whisperer luminous sonar pulse ring (hidden until triggered!)
    const sonarRing = new THREE.Mesh(
      new THREE.TorusGeometry(4.5, 0.25, 10, 48),
      new THREE.MeshBasicMaterial({
        color: '#48f6ff',
        transparent: true,
        opacity: 0.0,
        depthWrite: false,
        toneMapped: false,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    sonarRing.name = 'WhaleSonarRing';
    sonarRing.visible = false;
    enhancedExtrasGroup.add(sonarRing);
    fxRefs.whaleSonarRing = sonarRing;
  } else if (exhibitId === 'car') {
    // Rayleigh/Mie sunlit sky dome + meadow terrain (NEW staging)
    const carSky = createDaylightSkyDome(enhancedClipPlane, 'daylight');
    fxRefs.carSkyMat = carSky.material;
    enhancedExtrasGroup.add(carSky.mesh);
    const grass = new THREE.Mesh(
      new THREE.CircleGeometry(680, 64),
      new THREE.MeshStandardMaterial({
        color: '#4e7c44',
        normalMap: pbrLib.sand.normalMap,
        normalScale: new THREE.Vector2(0.35, 0.35),
        roughness: 0.92,
        metalness: 0.0,
        polygonOffset: true,
        polygonOffsetFactor: 4,
        polygonOffsetUnits: 4,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    grass.rotation.x = -Math.PI / 2;
    grass.position.y = -0.35;
    grass.receiveShadow = true;
    enhancedExtrasGroup.add(grass);
  } else if (exhibitId === 'ogre_gallery' || exhibitId === 'castle') {
    const gardenSky = createDaylightSkyDome(enhancedClipPlane, 'golden');
    fxRefs.skyDomeMat = gardenSky.material;
    fxRefs.animatedShaderMats.push(gardenSky.material);
    enhancedExtrasGroup.add(gardenSky.mesh);
    if (exhibitId === 'castle') {
      // Soft radial contact shadow decals grounding the citadel & entryway towers (Astra Sprint C Rank #1 fix!)
      const c = document.createElement('canvas');
      c.width = c.height = 128;
      const gctx = c.getContext('2d');
      const gr = gctx.createRadialGradient(64, 64, 14, 64, 64, 62);
      gr.addColorStop(0.0, 'rgba(18, 22, 12, 0.62)');
      gr.addColorStop(0.65, 'rgba(18, 22, 12, 0.30)');
      gr.addColorStop(1.0, 'rgba(18, 22, 12, 0.0)');
      gctx.fillStyle = gr;
      gctx.fillRect(0, 0, 128, 128);
      const sTex = new THREE.CanvasTexture(c);
      const makeShadow = (x, z, r) => {
        const dm = new THREE.Mesh(
          new THREE.CircleGeometry(r, 48),
          new THREE.MeshBasicMaterial({
            map: sTex,
            transparent: true,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -1,
            polygonOffsetUnits: -1,
            clippingPlanes: [enhancedClipPlane],
          })
        );
        dm.rotation.x = -Math.PI / 2;
        dm.position.set(x, -1.52, z);
        enhancedExtrasGroup.add(dm);
      };
      makeShadow(0, -200, 74);
      makeShadow(0, -148, 28);
      makeShadow(50, -200, 24);
      makeShadow(-35, -165, 24);
      // Warm amber entrance glow illuminating existing VRML doorway at night/aurora (zero new geometry!)
      const doorGlow = new THREE.PointLight('#ffaa44', 0.0, 62, 1.35);
      doorGlow.position.set(0, 4.5, -143.5);
      enhancedExtrasGroup.add(doorGlow);
      fxRefs.castleDoorGlow = doorGlow;
    }
  } else if (exhibitId === 'temple') {
    // Restrained soft additive cyan halo behind the levitating Orb & astrolabe rings (Enhanced-Lite only!)
    const hc = document.createElement('canvas');
    hc.width = hc.height = 128;
    const hctx = hc.getContext('2d');
    const hgrad = hctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    hgrad.addColorStop(0.0, 'rgba(94, 246, 255, 0.42)');
    hgrad.addColorStop(0.42, 'rgba(56, 189, 248, 0.16)');
    hgrad.addColorStop(1.0, 'rgba(56, 189, 248, 0.0)');
    hctx.fillStyle = hgrad;
    hctx.fillRect(0, 0, 128, 128);
    const haloTex = new THREE.CanvasTexture(hc);
    const haloMat = new THREE.SpriteMaterial({
      map: haloTex,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      toneMapped: false,
      opacity: 0.0,
      clippingPlanes: [enhancedClipPlane],
    });
    const haloSprite = new THREE.Sprite(haloMat);
    haloSprite.name = 'TempleOrbHalo';
    haloSprite.scale.set(0.95, 0.95, 1);
    const orbAllNode = enhDefs.get('OrbAll');
    if (orbAllNode) {
      orbAllNode.add(haloSprite);
    } else {
      haloSprite.position.set(0, 2.0, 0);
      enhancedExtrasGroup.add(haloSprite);
    }
    fxRefs.templeHaloMat = haloMat;
    // Auxiliary nave resonance light driven by the Temple Orb Resonance Ritual
    const ritualLight = new THREE.PointLight('#2cf0ff', 0.0, 26, 1.25);
    ritualLight.position.set(0, 1.8, 3.0);
    enhancedExtrasGroup.add(ritualLight);
    fxRefs.templeRitualLight = ritualLight;
  } else if (exhibitId === 'stairway') {
    // Celestial aurora twilight dome for The Stairway 2nd Hub (cascades bright aurora when all 6 seals are lit!)
    const sSkyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      clipping: true,
      clippingPlanes: [enhancedClipPlane],
      uniforms: {
        uTime: { value: 0 },
        uCelebration: { value: 0 },
      },
      vertexShader: `
        #include <common>
        #include <clipping_planes_pars_vertex>
        varying vec3 vD;
        void main() {
          vD = normalize(position);
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <clipping_planes_vertex>
        }
      `,
      fragmentShader: `
        #include <common>
        #include <clipping_planes_pars_fragment>
        uniform float uTime;
        uniform float uCelebration;
        varying vec3 vD;
        void main() {
          #include <clipping_planes_fragment>
          float h = clamp(vD.y * 0.5 + 0.5, 0.0, 1.0);
          vec3 c = mix(vec3(0.06, 0.03, 0.14), vec3(0.01, 0.06, 0.18), smoothstep(0.2, 0.85, h));
          float band = exp(-pow((vD.y - 0.12) * 5.0, 2.0));
          c += vec3(0.18, 0.06, 0.32) * band * 0.65;
          if (uCelebration > 0.01) {
            float az = atan(vD.x, -vD.z);
            float hMask = smoothstep(-0.15, 0.12, vD.y) * (1.0 - smoothstep(0.65, 0.96, vD.y));
            float r1 = exp(-pow((vD.y - (0.16 + 0.12 * sin(az * 2.5 + uTime * 0.6))) * 6.5, 2.0));
            float r2 = exp(-pow((vD.y - (0.34 + 0.10 * cos(az * 3.1 - uTime * 0.45))) * 7.0, 2.0));
            float shimmer = 0.65 + 0.35 * sin(az * 14.0 - uTime * 1.4);
            vec3 a1 = mix(vec3(0.08, 0.92, 0.72), vec3(0.18, 0.94, 1.0), 0.5 + 0.5 * sin(az * 2.0 + uTime));
            vec3 a2 = mix(vec3(0.85, 0.32, 1.0), vec3(1.0, 0.82, 0.34), 0.5 + 0.5 * cos(az * 3.0 - uTime * 0.7));
            c += (a1 * r1 + a2 * r2 * 0.85) * shimmer * hMask * uCelebration * 0.62;
          }
          c = min(c, vec3(0.86));
          gl_FragColor = vec4(c, 1.0);
        }
      `,
    });
    const sSky = new THREE.Mesh(new THREE.SphereGeometry(120, 32, 20), sSkyMat);
    enhancedExtrasGroup.add(sSky);
    fxRefs.animatedShaderMats.push(sSkyMat);
    fxRefs.stairwaySkyMat = sSkyMat;

    // Stairway of Secrets: Six Seals mapped to the 6 exported Anchor doorways
    enhancedRoot.updateMatrixWorld(true);
    const doorBoxes = new Map();
    enhancedRoot.traverse((obj) => {
      if (!obj.isMesh) return;
      let tid = obj.userData?.targetExhibitId || null;
      let p = obj.parent;
      while (!tid && p) {
        tid = p.userData?.targetExhibitId || null;
        p = p.parent;
      }
      if (!tid) return;
      const b = new THREE.Box3().setFromObject(obj);
      if (b.isEmpty()) return;
      if (!doorBoxes.has(tid)) doorBoxes.set(tid, b.clone());
      else doorBoxes.get(tid).union(b);
    });

    // Shared procedural radial translucent glow texture for Stairway Seal crowns (zero muddy fill!)
    const shc = document.createElement('canvas');
    shc.width = shc.height = 128;
    const shCtx = shc.getContext('2d');
    const shGrad = shCtx.createRadialGradient(64, 64, 34, 64, 64, 62);
    shGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.0)');
    shGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.88)');
    shGrad.addColorStop(0.75, 'rgba(255, 255, 255, 0.72)');
    shGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    shCtx.fillStyle = shGrad;
    shCtx.fillRect(0, 0, 128, 128);
    const sealHaloTex = new THREE.CanvasTexture(shc);

    const sealOrder = ['temple', 'ogre_gallery', 'castle', 'monolith', 'slabs', 'figures'];
    const seals = [];
    sealOrder.forEach((tid, idx) => {
      const box = doorBoxes.get(tid);
      if (!box) return;
      const c = new THREE.Vector3();
      box.getCenter(c);
      const sg = new THREE.Group();
      sg.name = `StairwaySeal_${tid}`;
      const baseY = box.max.y + 0.56;
      sg.position.set(c.x, baseY, c.z);

      const ringMat = new THREE.MeshBasicMaterial({
        color: '#6b4ca8',
        transparent: true,
        opacity: 0.6,
        toneMapped: false,
        clippingPlanes: [enhancedClipPlane],
      });
      const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.038, 10, 32), ringMat);
      sg.add(ringMesh);

      const haloMat = new THREE.MeshBasicMaterial({
        map: sealHaloTex,
        color: '#38f2ff',
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
        depthWrite: false,
        toneMapped: false,
        clippingPlanes: [enhancedClipPlane],
      });
      const innerMesh = new THREE.Mesh(new THREE.CircleGeometry(0.36, 32), haloMat);
      sg.add(innerMesh);

      const light = new THREE.PointLight('#8b5cf6', 2.0, 9.0, 1.4);
      sg.add(light);

      enhancedExtrasGroup.add(sg);
      seals.push({ targetId: tid, group: sg, ringMat, haloMat, light, baseY, index: idx });
    });
    fxRefs.stairwaySeals = seals;
    // Sprint 38: cache read-only Stairway tread centers (GLB mesh index order 0..93) & door Box3s for "The Six Doors Remember"
    fxRefs.stairwayDoorBoxes = doorBoxes;
    const stairwayMeshes = [];
    enhancedRoot.traverse((obj) => {
      if (!obj.isMesh) return;
      const b = new THREE.Box3().setFromObject(obj);
      const center = new THREE.Vector3();
      if (!b.isEmpty()) b.getCenter(center);
      stairwayMeshes.push({
        meshIdx: stairwayMeshes.length,
        vrmlDef: obj.userData?.vrmlDef || obj.parent?.userData?.vrmlDef || obj.name || '',
        center,
        box: b.isEmpty() ? null : b.clone(),
      });
    });
    fxRefs.stairwayMeshes = stairwayMeshes;

    // Floating world-space Six Seals Banner facing the entry camera
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 640;
    bCanvas.height = 128;
    const bCtx = bCanvas.getContext('2d');
    const bTex = new THREE.CanvasTexture(bCanvas);
    bTex.colorSpace = THREE.SRGBColorSpace;
    const bMat = new THREE.MeshBasicMaterial({
      map: bTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
      clippingPlanes: [enhancedClipPlane],
    });
    const bMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.68), bMat);
    bMesh.position.set(1.4, 5.08, -1.2);
    bMesh.lookAt(3.8, 2.2, 10.6);
    enhancedExtrasGroup.add(bMesh);
    fxRefs.stairwayBanner = bMesh;
    fxRefs.updateStairwayBanner = (litCount, total = 6) => {
      bCtx.clearRect(0, 0, 640, 128);
      const complete = litCount >= total;
      bCtx.fillStyle = complete ? 'rgba(18, 12, 42, 0.86)' : 'rgba(8, 12, 28, 0.80)';
      bCtx.fillRect(6, 12, 628, 104);
      bCtx.strokeStyle = complete ? '#ffcf56' : '#38bdf8';
      bCtx.lineWidth = complete ? 5 : 3;
      bCtx.strokeRect(8, 14, 624, 100);
      bCtx.textAlign = 'center';
      bCtx.textBaseline = 'middle';
      if (complete) {
        bCtx.fillStyle = '#ffe27a';
        bCtx.font = 'bold 26px system-ui, sans-serif';
        bCtx.fillText('✦ ALL 6 SEALS AWAKENED ✦', 320, 48);
        bCtx.fillStyle = '#67f5ff';
        bCtx.font = '600 20px system-ui, sans-serif';
        bCtx.fillText('CELESTIAL AURORA UNLOCKED', 320, 84);
      } else {
        bCtx.fillStyle = '#7de8ff';
        bCtx.font = 'bold 28px system-ui, sans-serif';
        bCtx.fillText(`STAIRWAY OF SECRETS`, 320, 46);
        bCtx.fillStyle = '#e2e8f0';
        bCtx.font = '600 22px system-ui, sans-serif';
        bCtx.fillText(`${litCount} / ${total} SEALS LIT`, 320, 84);
      }
      bTex.needsUpdate = true;
    };
    fxRefs.updateStairwayBanner(0, 6);
  } else if (exhibitId === 'figures') {
    // Sleek museum pedestal floor disc (NEW staging)
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(9.5, 9.8, 0.14, 48),
      new THREE.MeshStandardMaterial({
        color: '#1b2234',
        normalMap: pbrLib.basalt.normalMap,
        normalScale: new THREE.Vector2(0.18, 0.18),
        roughness: 0.42,
        metalness: 0.35,
        envMap,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    floor.position.set(0, -0.07, -1.6);
    floor.receiveShadow = true;
    enhancedExtrasGroup.add(floor);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#2cf0ff',
      side: THREE.DoubleSide,
      clippingPlanes: [enhancedClipPlane],
    });
    fxRefs.reactiveRingMat = ringMat;
    fxRefs.reactiveRingBaseColor = ringMat.color.clone();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(8.9, 9.25, 64),
      ringMat
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.01, -1.6);
    enhancedExtrasGroup.add(ring);
  } else if (exhibitId === 'keyboard') {
    // Note-reactive spectral shockwave synth deck (custom GLSL shader!)
    fxRefs.keyboardStageMat = createKeyboardStageMaterial(enhancedClipPlane);
    const stage = new THREE.Mesh(
      new THREE.BoxGeometry(2.65, 0.12, 2.05),
      fxRefs.keyboardStageMat
    );
    stage.position.set(0.875, -0.11, 0);
    enhancedExtrasGroup.add(stage);
  } else if (exhibitId === 'hand') {
    // Cyber-calibration pedestal for Dave Stampe's 1992 Virtual Hand (NEW staging)
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.56, 0.34, 48),
      new THREE.MeshStandardMaterial({
        color: '#11182c',
        normalMap: pbrLib.metal.normalMap,
        normalScale: new THREE.Vector2(0.18, 0.18),
        roughness: 0.38,
        metalness: 0.65,
        envMap,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    plinth.position.set(0, 0.17, 0);
    enhancedExtrasGroup.add(plinth);
    const handRingMat = new THREE.MeshBasicMaterial({ color: '#38bdf8', side: THREE.DoubleSide, clippingPlanes: [enhancedClipPlane] });
    fxRefs.reactiveRingMat = handRingMat;
    fxRefs.reactiveRingBaseColor = handRingMat.color.clone();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.49, 0.54, 64),
      handRingMat
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.345, 0);
    enhancedExtrasGroup.add(ring);
    const gridFloor = new THREE.Mesh(
      new THREE.CircleGeometry(4.5, 48),
      new THREE.MeshStandardMaterial({
        color: '#0c1222',
        roughness: 0.55,
        metalness: 0.25,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    gridFloor.rotation.x = -Math.PI / 2;
    gridFloor.position.y = -0.01;
    enhancedExtrasGroup.add(gridFloor);
  } else if (exhibitId === 'squisher') {
    // Subtle deep carnival-arcade radial backdrop dome (NEW staging)
    const sqDome = new THREE.Mesh(
      new THREE.SphereGeometry(28, 24, 16),
      new THREE.ShaderMaterial({
        side: THREE.BackSide,
        depthWrite: false,
        clipping: true,
        clippingPlanes: [enhancedClipPlane],
        vertexShader: `
          #include <common>
          #include <clipping_planes_pars_vertex>
          varying vec3 vD;
          void main() {
            vD = normalize(position);
            vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mvPosition;
            #include <clipping_planes_vertex>
          }
        `,
        fragmentShader: `
          #include <common>
          #include <clipping_planes_pars_fragment>
          varying vec3 vD;
          void main() {
            #include <clipping_planes_fragment>
            float glow = exp(-pow(length(vec2(vD.x * 0.9, vD.y - 0.05)) * 1.45, 2.0));
            vec3 baseCol = mix(vec3(0.04, 0.03, 0.12), vec3(0.14, 0.05, 0.24), clamp(vD.y * 0.5 + 0.5, 0.0, 1.0));
            vec3 col = baseCol + vec3(0.26, 0.06, 0.28) * glow * 0.65 + vec3(0.04, 0.20, 0.30) * glow * 0.35;
            gl_FragColor = vec4(col, 1.0);
          }
        `,
      })
    );
    sqDome.renderOrder = -10;
    enhancedExtrasGroup.add(sqDome);

    // Carnival arcade stage disc under the 1997 pendulum balls (NEW staging)
    const stage = new THREE.Mesh(
      new THREE.CylinderGeometry(3.8, 4.1, 0.18, 48),
      new THREE.MeshStandardMaterial({
        color: '#16142e',
        normalMap: pbrLib.metal.normalMap,
        normalScale: new THREE.Vector2(0.15, 0.15),
        roughness: 0.35,
        metalness: 0.45,
        envMap,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    stage.position.set(0, -1.65, 0);
    enhancedExtrasGroup.add(stage);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#ff4d6d',
      toneMapped: false,
      side: THREE.DoubleSide,
      clippingPlanes: [enhancedClipPlane],
    });
    const ring = new THREE.Mesh(new THREE.RingGeometry(3.35, 3.65, 64), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, -1.54, 0);
    enhancedExtrasGroup.add(ring);
    fxRefs.squisherRingMat = ringMat;

    // 3 soft elliptical tracking shadow decals on the stage disc
    const sc = document.createElement('canvas');
    sc.width = sc.height = 128;
    const sctx = sc.getContext('2d');
    const sgrad = sctx.createRadialGradient(64, 64, 8, 64, 64, 60);
    sgrad.addColorStop(0.0, 'rgba(0, 0, 0, 0.72)');
    sgrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.34)');
    sgrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 128, 128);
    const shTex = new THREE.CanvasTexture(sc);
    const makeTrackShadow = (x) => {
      const m = new THREE.Mesh(
        new THREE.CircleGeometry(0.75, 32),
        new THREE.MeshBasicMaterial({
          map: shTex,
          transparent: true,
          depthWrite: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1,
          clippingPlanes: [enhancedClipPlane],
        })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, -1.535, 0);
      enhancedExtrasGroup.add(m);
      return m;
    };
    fxRefs.squisherShadows = {
      swing1: makeTrackShadow(-1.6),
      center: makeTrackShadow(0),
      swing2: makeTrackShadow(1.6),
    };

    // Overhead chrome suspension crossbar at y = 4.0 (matches VRML center 0, 4, 0!)
    const bar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 5.2, 20),
      new THREE.MeshStandardMaterial({ color: '#cbd5e1', metalness: 0.9, roughness: 0.2, envMap, clippingPlanes: [enhancedClipPlane] })
    );
    bar.rotation.z = Math.PI / 2;
    bar.position.set(0, 4.0, 0);
    enhancedExtrasGroup.add(bar);

    // Floating world-space Score & Timing Board above the chrome bar
    const bdCanvas = document.createElement('canvas');
    bdCanvas.width = 512;
    bdCanvas.height = 128;
    const bdCtx = bdCanvas.getContext('2d');
    const bdTex = new THREE.CanvasTexture(bdCanvas);
    bdTex.colorSpace = THREE.SRGBColorSpace;
    const bdMat = new THREE.MeshBasicMaterial({
      map: bdTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
      clippingPlanes: [enhancedClipPlane],
    });
    const bdMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 0.95), bdMat);
    bdMesh.position.set(0, 4.78, 0);
    enhancedExtrasGroup.add(bdMesh);
    fxRefs.squisherBoard = bdMesh;
    let lastBdKey = '';
    fxRefs.updateSquisherBoard = (score, combo, judgement, phase) => {
      const pBin = Math.round(phase * 40);
      const key = `${score}|${combo}|${judgement || ''}|${pBin}`;
      if (key === lastBdKey) return;
      lastBdKey = key;
      const inPeak = Math.abs(phase - 0.5) <= 0.12;
      bdCtx.clearRect(0, 0, 512, 128);
      bdCtx.fillStyle = 'rgba(10, 12, 30, 0.86)';
      bdCtx.fillRect(6, 6, 500, 116);
      bdCtx.strokeStyle = inPeak ? '#ffcf56' : '#ff4d6d';
      bdCtx.lineWidth = inPeak ? 5 : 3;
      bdCtx.strokeRect(8, 8, 496, 112);

      bdCtx.textAlign = 'center';
      bdCtx.textBaseline = 'middle';
      bdCtx.fillStyle = '#ffffff';
      bdCtx.font = 'bold 28px system-ui, sans-serif';
      bdCtx.fillText(`SCORE ${score}  ·  ${combo}× COMBO`, 256, 36);

      bdCtx.fillStyle = inPeak ? '#ffe27a' : '#7dd3fc';
      bdCtx.font = 'bold 22px system-ui, sans-serif';
      bdCtx.fillText(judgement || (inPeak ? 'NOW! HIT BOING!' : 'WAIT FOR PEAK (0.50)'), 256, 69);

      // Peak timing meter bar
      const bx = 56, by = 92, bw = 400, bh = 16;
      bdCtx.fillStyle = 'rgba(255,255,255,0.14)';
      bdCtx.fillRect(bx, by, bw, bh);
      // Good zone (0.26..0.74) & Perfect peak zone (0.38..0.62)
      bdCtx.fillStyle = 'rgba(56, 189, 248, 0.35)';
      bdCtx.fillRect(bx + bw * 0.26, by, bw * 0.48, bh);
      bdCtx.fillStyle = 'rgba(255, 207, 86, 0.72)';
      bdCtx.fillRect(bx + bw * 0.38, by, bw * 0.24, bh);
      // Phase needle
      const nx = bx + Math.max(0, Math.min(1, phase)) * bw;
      bdCtx.fillStyle = '#ffffff';
      bdCtx.fillRect(nx - 3, by - 4, 6, bh + 8);
      bdTex.needsUpdate = true;
    };
    fxRefs.updateSquisherBoard(0, 0, null, 0);
  } else if (exhibitId === 'slabs') {
    // Sleek dark gallery floor catching colored emissive spill from Nadeau's 7 study slabs!
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 36),
      new THREE.MeshStandardMaterial({
        color: '#10141f',
        normalMap: pbrLib.basalt.normalMap,
        normalScale: new THREE.Vector2(0.14, 0.14),
        roughness: 0.22,
        metalness: 0.45,
        envMap,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0.5, 0, -1.0);
    enhancedExtrasGroup.add(floor);
    // Colored bounce lights matching the 3 emissive slabs (Red, Blue, Magenta)
    const redGlow = new THREE.PointLight('#ff2a2a', 14, 14, 1.4);
    redGlow.position.set(0.0, 2.0, 0.8);
    enhancedExtrasGroup.add(redGlow);
    const blueGlow = new THREE.PointLight('#2b6bff', 12, 14, 1.4);
    blueGlow.position.set(4.0, 2.0, -1.2);
    enhancedExtrasGroup.add(blueGlow);
    const magGlow = new THREE.PointLight('#e030ff', 12, 14, 1.4);
    magGlow.position.set(2.0, 2.0, -5.0);
    enhancedExtrasGroup.add(magGlow);
    fxRefs.reactiveBounceLights.push(redGlow, blueGlow, magGlow);
  }

  // Track C zero-allocation reversible Enhanced-Lite-only reactive cache
  const _rxEnvMats = [];
  const _rxEnvSaved = [];
  enhancedRoot.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const m = obj.material;
    if (m.isMeshStandardMaterial || m.isMeshPhysicalMaterial) {
      if ((exhibitId === 'car' || exhibitId === 'squisher' || exhibitId === 'hand' || exhibitId === 'ogre_gallery' || exhibitId === 'room') && !_rxEnvMats.includes(m)) {
        _rxEnvMats.push(m);
        _rxEnvSaved.push(m.envMapIntensity ?? 1.0);
      }
    }
  });
  const _rxState = { active: false, level: 0, bass: 0, synths: 0, fx: 0, drumsPulse: 0, energy: 0, saved: false };
  const _rxWhite = new THREE.Color('#ffffff');
  const _rxSaved = {
    ringCol: new THREE.Color(),
    sqRingCol: new THREE.Color(),
    flameGains: fxRefs.reactiveFlameMats.map(() => 0),
    emissive: fxRefs.reactiveEmissiveMats.map(() => 0),
    bounce: fxRefs.reactiveBounceLights.map(() => 0),
    fire: [...fxRefs.monolithFireMats.values()].map(() => 0),
    fireMats: [...fxRefs.monolithFireMats.values()],
    sealHalo: (fxRefs.stairwaySeals || []).map(() => 0),
    shaftOps: lightShafts ? lightShafts.materials.map(() => 0) : [],
    templeHalo: 0,
    templeLight: 0,
    castleGlow: 0,
    skyHalo: 0,
    carSkyHalo: 0,
    caustics: 0,
    kbdX: 0,
    kbdY: 0,
    bubbleScale: 1,
    bubbleOp: 0,
  };

  return {
    exhibitId,
    manifest,
    sceneData,
    credits,
    envMap,
    originalRoot,
    originalExtrasGroup,
    enhancedRoot,
    enhancedExtrasGroup,
    xrayRoot,
    origNodes,
    enhNodes,
    xrayNodes,
    origDefs,
    enhDefs,
    xrayDefs,
    origReps,
    enhReps,
    xrayReps,
    fxRefs,
    totalSceneTris: Math.round(totalSceneTris),
    totalSceneVerts,
    boundNodeCount: origNodes.size,
    boundRepGroupCount: origReps.size,
    originalClipPlane,
    enhancedClipPlane,
    uwUniforms,
    skyDome,
    lightShafts,
    microBubbles,
    applyRepVisibility(pId, activeOrd) {
      applyRepVisibility(origReps, pId, activeOrd);
      applyRepVisibility(enhReps, pId, activeOrd);
      applyRepVisibility(xrayReps, pId, activeOrd);
    },
    setXRay(enabled) {
      xrayRoot.visible = Boolean(enabled);
    },
    setOriginalStencilMode(enabled) {
      const on = Boolean(enabled);
      const apply = (root) => {
        root.traverse((obj) => {
          if (!obj.isMesh || !obj.material) return;
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const m of mats) {
            m.stencilWrite = on;
            m.stencilRef = 1;
            m.stencilFunc = on ? THREE.EqualStencilFunc : THREE.AlwaysStencilFunc;
            m.stencilWriteMask = 0x00;
            m.stencilZPass = THREE.KeepStencilOp;
            m.stencilFail = THREE.KeepStencilOp;
            m.stencilZFail = THREE.KeepStencilOp;
          }
        });
      };
      apply(originalRoot);
      apply(originalExtrasGroup);
    },
    setEditionMode(mode, splitActive) {
      if (splitActive) {
        originalRoot.visible = true;
        originalExtrasGroup.visible = true;
        enhancedRoot.visible = true;
        enhancedExtrasGroup.visible = true;
        renderer.localClippingEnabled = true;
        setGroupClipping(originalRoot, originalClipPlane);
        setGroupClipping(originalExtrasGroup, originalClipPlane);
        setGroupClipping(enhancedRoot, enhancedClipPlane);
        setGroupClipping(enhancedExtrasGroup, enhancedClipPlane);
      } else if (mode === 'original') {
        originalRoot.visible = true;
        originalExtrasGroup.visible = true;
        enhancedRoot.visible = false;
        enhancedExtrasGroup.visible = false;
        renderer.localClippingEnabled = false;
        setGroupClipping(originalRoot, null);
        setGroupClipping(originalExtrasGroup, null);
      } else {
        originalRoot.visible = false;
        originalExtrasGroup.visible = false;
        enhancedRoot.visible = true;
        enhancedExtrasGroup.visible = true;
        renderer.localClippingEnabled = false;
        setGroupClipping(enhancedRoot, null);
        setGroupClipping(enhancedExtrasGroup, null);
      }
    },
    updateSplitPlanes(camera, splitRatio) {
      const ndcX = splitRatio * 2 - 1;
      camera.getWorldPosition(_spOrigin);
      camera.getWorldQuaternion(_spQuat);
      _spTarget.set(ndcX, 0, 0.5).unproject(camera);
      _spDir.subVectors(_spTarget, _spOrigin).normalize();
      _spUp.set(0, 1, 0).applyQuaternion(_spQuat);
      _spRight.crossVectors(_spDir, _spUp).normalize();
      _spNegRight.copy(_spRight).negate();
      enhancedClipPlane.setFromNormalAndCoplanarPoint(_spRight, _spOrigin);
      originalClipPlane.setFromNormalAndCoplanarPoint(_spNegRight, _spOrigin);
    },
    updateFx(dt, time, reactive = null) {
      if (uwUniforms) uwUniforms.uTime.value = time;
      if (skyDome) skyDome.material.uniforms.uTime.value = time;
      if (fxRefs.oceanSurface) fxRefs.oceanSurface.material.uniforms.uTime.value = time;
      if (fxRefs.keyboardStageMat) fxRefs.keyboardStageMat.uniforms.uTime.value = time;
      for (const m of fxRefs.monolithFireMats.values()) m.uniforms.uTime.value = time;
      for (const u of fxRefs.monolithDissolveUniforms.values()) u.uTime.value = time;
      for (const m of fxRefs.animatedShaderMats) m.uniforms.uTime.value = time;
      if (lightShafts) {
        for (const m of lightShafts.materials) m.uniforms.uTime.value = time;
      }
      if (microBubbles) microBubbles.update(dt, time);
      if (reactive && reactive.active) {
        _rxState.active = true;
        _rxState.level = Math.max(0, Math.min(1, reactive.reactLevel ?? 0.35));
        _rxState.bass = reactive.bass ?? 0;
        _rxState.synths = reactive.synths ?? 0;
        _rxState.fx = reactive.fx ?? 0;
        _rxState.drumsPulse = reactive.drumsPulse ?? 0;
        _rxState.energy = reactive.energy ?? 0;
      } else {
        _rxState.active = false;
        _rxState.level = 0;
      }
    },
    beginReactiveFx() {
      if (!_rxState.active || _rxState.level <= 0.001 || _rxState.saved) return;
      _rxState.saved = true;
      const lv = _rxState.level;
      const bass = _rxState.bass;
      const syn = _rxState.synths;
      const fx = _rxState.fx;
      const pulse = _rxState.drumsPulse;
      const en = _rxState.energy;

      if (exhibitId === 'scuba') {
        if (uwUniforms?.uCausticsStrength) {
          _rxSaved.caustics = uwUniforms.uCausticsStrength.value;
          uwUniforms.uCausticsStrength.value = _rxSaved.caustics * (1 + lv * (0.28 * syn + 0.22 * pulse));
        }
        if (lightShafts) {
          for (let i = 0; i < lightShafts.materials.length; i++) {
            const u = lightShafts.materials[i].uniforms?.uOpacity;
            if (!u) continue;
            _rxSaved.shaftOps[i] = u.value;
            u.value = Math.min(0.95, u.value * (1 + lv * (0.35 * bass + 0.25 * en)));
          }
        }
        if (microBubbles?.points?.material) {
          _rxSaved.bubbleScale = microBubbles.points.material.size;
          _rxSaved.bubbleOp = microBubbles.points.material.opacity;
          microBubbles.points.material.size = _rxSaved.bubbleScale * (1 + lv * 0.28 * fx);
          microBubbles.points.material.opacity = Math.min(1, _rxSaved.bubbleOp * (1 + lv * 0.25 * en));
        }
      }
      if (fxRefs.carSkyMat?.uniforms?.uHaloIntensity) {
        _rxSaved.carSkyHalo = fxRefs.carSkyMat.uniforms.uHaloIntensity.value;
        fxRefs.carSkyMat.uniforms.uHaloIntensity.value = _rxSaved.carSkyHalo * (1 + lv * 0.45 * syn);
      }
      if (fxRefs.skyDomeMat?.uniforms?.uHaloIntensity) {
        _rxSaved.skyHalo = fxRefs.skyDomeMat.uniforms.uHaloIntensity.value;
        fxRefs.skyDomeMat.uniforms.uHaloIntensity.value = _rxSaved.skyHalo * (1 + lv * 0.40 * en);
      }
      if (fxRefs.castleDoorGlow) {
        _rxSaved.castleGlow = fxRefs.castleDoorGlow.intensity;
        fxRefs.castleDoorGlow.intensity = _rxSaved.castleGlow + lv * (6.0 * bass + 4.5 * pulse);
      }
      if (fxRefs.templeHaloMat) {
        _rxSaved.templeHalo = fxRefs.templeHaloMat.opacity;
        fxRefs.templeHaloMat.opacity = Math.min(0.92, _rxSaved.templeHalo + lv * (0.24 * syn + 0.16 * fx));
      }
      if (fxRefs.templeRitualLight) {
        _rxSaved.templeLight = fxRefs.templeRitualLight.intensity;
        fxRefs.templeRitualLight.intensity = _rxSaved.templeLight + lv * (3.2 * bass + 2.4 * fx);
      }
      if (fxRefs.stairwaySeals) {
        for (let i = 0; i < fxRefs.stairwaySeals.length; i++) {
          const hm = fxRefs.stairwaySeals[i].haloMat;
          _rxSaved.sealHalo[i] = hm.opacity;
          hm.opacity = Math.min(0.95, hm.opacity * (1 + lv * (0.35 * pulse + 0.28 * syn)));
        }
      }
      if (fxRefs.squisherRingMat) {
        _rxSaved.sqRingCol.copy(fxRefs.squisherRingMat.color);
        fxRefs.squisherRingMat.color.lerp(_rxWhite, Math.min(0.35, lv * (0.28 * pulse + 0.18 * bass)));
      }
      if (fxRefs.reactiveRingMat) {
        _rxSaved.ringCol.copy(fxRefs.reactiveRingMat.color);
        fxRefs.reactiveRingMat.color.lerp(_rxWhite, Math.min(0.35, lv * (0.28 * pulse + 0.18 * syn)));
      }
      if (fxRefs.keyboardStageMat?.uniforms?.uReactive) {
        _rxSaved.kbdX = fxRefs.keyboardStageMat.uniforms.uReactive.value.x;
        _rxSaved.kbdY = fxRefs.keyboardStageMat.uniforms.uReactive.value.y;
        fxRefs.keyboardStageMat.uniforms.uReactive.value.set(lv * bass, lv * pulse);
      }
      for (let i = 0; i < fxRefs.reactiveFlameMats.length; i++) {
        const u = fxRefs.reactiveFlameMats[i].uniforms?.uReactiveGain;
        if (!u) continue;
        _rxSaved.flameGains[i] = u.value;
        u.value = _rxSaved.flameGains[i] + lv * (0.55 * bass + 0.45 * pulse);
      }
      for (let i = 0; i < _rxSaved.fireMats.length; i++) {
        const u = _rxSaved.fireMats[i].uniforms?.uIntensity;
        if (!u) continue;
        _rxSaved.fire[i] = u.value;
        u.value = _rxSaved.fire[i] * (1 + lv * (0.30 * bass + 0.22 * fx));
      }
      for (let i = 0; i < fxRefs.reactiveEmissiveMats.length; i++) {
        const m = fxRefs.reactiveEmissiveMats[i];
        _rxSaved.emissive[i] = m.emissiveIntensity;
        m.emissiveIntensity = _rxSaved.emissive[i] * (1 + lv * (0.36 * bass + 0.28 * syn));
      }
      for (let i = 0; i < fxRefs.reactiveBounceLights.length; i++) {
        const l = fxRefs.reactiveBounceLights[i];
        _rxSaved.bounce[i] = l.intensity;
        l.intensity = _rxSaved.bounce[i] * (1 + lv * (0.32 * bass + 0.22 * pulse));
      }
      for (let i = 0; i < _rxEnvMats.length; i++) {
        _rxEnvSaved[i] = _rxEnvMats[i].envMapIntensity;
        _rxEnvMats[i].envMapIntensity = _rxEnvSaved[i] * (1 + lv * (0.35 * en + 0.25 * syn));
      }
    },
    endReactiveFx() {
      if (!_rxState.saved) return;
      _rxState.saved = false;
      if (exhibitId === 'scuba') {
        if (uwUniforms?.uCausticsStrength) uwUniforms.uCausticsStrength.value = _rxSaved.caustics;
        if (lightShafts) {
          for (let i = 0; i < lightShafts.materials.length; i++) {
            const u = lightShafts.materials[i].uniforms?.uOpacity;
            if (u) u.value = _rxSaved.shaftOps[i];
          }
        }
        if (microBubbles?.points?.material) {
          microBubbles.points.material.size = _rxSaved.bubbleScale;
          microBubbles.points.material.opacity = _rxSaved.bubbleOp;
        }
      }
      if (fxRefs.carSkyMat?.uniforms?.uHaloIntensity) fxRefs.carSkyMat.uniforms.uHaloIntensity.value = _rxSaved.carSkyHalo;
      if (fxRefs.skyDomeMat?.uniforms?.uHaloIntensity) fxRefs.skyDomeMat.uniforms.uHaloIntensity.value = _rxSaved.skyHalo;
      if (fxRefs.castleDoorGlow) fxRefs.castleDoorGlow.intensity = _rxSaved.castleGlow;
      if (fxRefs.templeHaloMat) fxRefs.templeHaloMat.opacity = _rxSaved.templeHalo;
      if (fxRefs.templeRitualLight) fxRefs.templeRitualLight.intensity = _rxSaved.templeLight;
      if (fxRefs.stairwaySeals) {
        for (let i = 0; i < fxRefs.stairwaySeals.length; i++) {
          fxRefs.stairwaySeals[i].haloMat.opacity = _rxSaved.sealHalo[i];
        }
      }
      if (fxRefs.squisherRingMat) fxRefs.squisherRingMat.color.copy(_rxSaved.sqRingCol);
      if (fxRefs.reactiveRingMat) fxRefs.reactiveRingMat.color.copy(_rxSaved.ringCol);
      if (fxRefs.keyboardStageMat?.uniforms?.uReactive) {
        fxRefs.keyboardStageMat.uniforms.uReactive.value.set(_rxSaved.kbdX, _rxSaved.kbdY);
      }
      for (let i = 0; i < fxRefs.reactiveFlameMats.length; i++) {
        const u = fxRefs.reactiveFlameMats[i].uniforms?.uReactiveGain;
        if (u) u.value = _rxSaved.flameGains[i];
      }
      for (let i = 0; i < _rxSaved.fireMats.length; i++) {
        const u = _rxSaved.fireMats[i].uniforms?.uIntensity;
        if (u) u.value = _rxSaved.fire[i];
      }
      for (let i = 0; i < fxRefs.reactiveEmissiveMats.length; i++) {
        fxRefs.reactiveEmissiveMats[i].emissiveIntensity = _rxSaved.emissive[i];
      }
      for (let i = 0; i < fxRefs.reactiveBounceLights.length; i++) {
        fxRefs.reactiveBounceLights[i].intensity = _rxSaved.bounce[i];
      }
      for (let i = 0; i < _rxEnvMats.length; i++) {
        _rxEnvMats[i].envMapIntensity = _rxEnvSaved[i];
      }
    },
    dispose() {
      const sharedTex = new Set();
      for (const grp of Object.values(pbrLib || {})) {
        if (!grp) continue;
        for (const v of Object.values(grp)) {
          if (v?.isTexture) sharedTex.add(v);
        }
      }
      if (cachedPatternTex) sharedTex.add(cachedPatternTex);
      const geos = new Set();
      const mats = new Set();
      const texs = new Set();
      const collectMat = (m) => {
        if (!m || mats.has(m)) return;
        mats.add(m);
        for (const [k, v] of Object.entries(m)) {
          if (k === 'envMap') continue;
          if (v?.isTexture && !sharedTex.has(v)) texs.add(v);
        }
        if (m.uniforms) {
          for (const u of Object.values(m.uniforms)) {
            if (u?.value?.isTexture && !sharedTex.has(u.value)) texs.add(u.value);
          }
        }
      };
      for (const r of [originalRoot, enhancedRoot, xrayRoot, originalExtrasGroup, enhancedExtrasGroup]) {
        if (!r) continue;
        r.traverse((o) => {
          if (o.geometry && !o.isSprite) geos.add(o.geometry);
          if (o.material) {
            const arr = Array.isArray(o.material) ? o.material : [o.material];
            for (const m of arr) collectMat(m);
          }
        });
      }
      for (const g of geos) g.dispose();
      for (const m of mats) m.dispose();
      for (const t of texs) t.dispose();
      envMap.userData?._pmremTarget?.dispose?.();
      envMap.dispose();
    },
  };
}
