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
  createUnderwaterUniforms,
} from './underwater-fx.js';

const loader = new GLTFLoader();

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

function classifyPlgMaterial(plgFile = '', nodeName = '') {
  const f = (plgFile || nodeName).toLowerCase();
  if (f.includes('sail') || f.includes('jolly')) return 'canvas';
  if (f.includes('barrel') || f.includes('plank') || f.includes('beam') || f.includes('mast') || f.includes('wheel') || f.includes('whouse') || f.includes('nest') || f.includes('hole') || f.includes('tear')) {
    return 'wood';
  }
  if (f.includes('shelf') || f.includes('rock') || f.includes('coral') || f.includes('road')) return 'sand';
  if (f.includes('coin') || f.includes('robot') || f.includes('lzr') || f.includes('tire') || f.includes('rod') || f.includes('ip')) return 'metal';
  return 'default';
}

function createEnhancedMaterial(exhibitId, origMat, meshMeta, pbrLib, uwUniforms, clipPlane, envMap) {
  const role = origMat?.userData?.role || meshMeta?.role || '';
  const surfType = origMat?.userData?.surfaceType || '';
  const isPatternTrans = Boolean(origMat?.userData?.patternedTransparency) || surfType === 'transparent_pattern';

  // Monolith special PBR treatment (same exact 6 boxes + floor!)
  if (exhibitId === 'monolith') {
    if (role === 'monolith_fire') {
      const m = new THREE.MeshBasicMaterial({
        map: origMat.map || null,
        color: new THREE.Color('#ffcf8a'),
        clippingPlanes: [clipPlane],
        side: THREE.FrontSide,
      });
      return m;
    }
    if (role === 'monolith_facade') {
      const m = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#5a6070'),
        map: pbrLib.basalt.map,
        normalMap: pbrLib.basalt.normalMap,
        normalScale: new THREE.Vector2(1.1, 1.1),
        roughnessMap: pbrLib.basalt.roughnessMap,
        roughness: 0.78,
        metalness: 0.12,
        envMap,
        envMapIntensity: 0.85,
        transparent: true,
        opacity: 1.0,
        clippingPlanes: [clipPlane],
      });
      return m;
    }
    if (role === 'floor') {
      const m = new THREE.MeshStandardMaterial({
        map: origMat.map || null,
        normalMap: pbrLib.basalt.normalMap,
        normalScale: new THREE.Vector2(0.45, 0.45),
        roughnessMap: pbrLib.basalt.roughnessMap,
        roughness: 0.62,
        metalness: 0.08,
        envMap,
        envMapIntensity: 0.55,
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
      normalScale: new THREE.Vector2(0.08, 0.08),
      roughness: isBlack ? 0.28 : 0.18,
      metalness: isBlack ? 0.22 : 0.05,
      envMap,
      envMapIntensity: 1.15,
      clippingPlanes: [clipPlane],
    });
  }

  // REND386 exhibits (SCUBA, Figures, Car Ride)
  const baseColor = origMat?.color ? origMat.color.clone() : new THREE.Color(0.7, 0.7, 0.7);
  const plgClass = classifyPlgMaterial(meshMeta?.plgFile || '', meshMeta?.name || '');

  // Enhance underwater palette richness gently while keeping historical hue recognizable
  if (exhibitId === 'scuba' && plgClass === 'wood') {
    baseColor.multiply(new THREE.Color(1.22, 1.08, 0.92));
  } else if (exhibitId === 'scuba' && plgClass === 'canvas') {
    baseColor.set('#f2ebd6');
  } else if (exhibitId === 'scuba' && plgClass === 'sand') {
    baseColor.multiply(new THREE.Color(0.95, 1.02, 0.94));
  } else if (surfType === 'metallic') {
    baseColor.multiplyScalar(1.1);
  }

  const mat = new THREE.MeshStandardMaterial({
    color: baseColor,
    flatShading: false,
    side: origMat?.side ?? THREE.DoubleSide,
    envMap,
    envMapIntensity: exhibitId === 'scuba' ? 0.9 : 1.05,
    clippingPlanes: [clipPlane],
    roughness: 0.65,
    metalness: 0.05,
  });

  if (plgClass === 'wood') {
    mat.map = pbrLib.wood.map;
    mat.normalMap = pbrLib.wood.normalMap;
    mat.normalScale = new THREE.Vector2(exhibitId === 'scuba' ? 0.95 : 0.6, exhibitId === 'scuba' ? 0.95 : 0.6);
    mat.roughnessMap = pbrLib.wood.roughnessMap;
    mat.roughness = exhibitId === 'scuba' ? 0.62 : 0.72; // wet timber sheen
  } else if (plgClass === 'canvas') {
    mat.map = pbrLib.canvas.map;
    mat.normalMap = pbrLib.canvas.normalMap;
    mat.normalScale = new THREE.Vector2(0.75, 0.75);
    mat.roughnessMap = pbrLib.canvas.roughnessMap;
    mat.roughness = 0.88;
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
    mat.metalness = 0.72;
    mat.roughness = 0.3;
  }

  if (isPatternTrans) {
    mat.transparent = true;
    mat.opacity = 0.56;
    mat.roughness = 0.14;
    mat.metalness = 0.28;
    mat.depthWrite = false;
  }

  if (exhibitId === 'scuba' && uwUniforms) {
    applyUnderwaterShaderPatch(mat, uwUniforms, {
      receiveCaustics: !isPatternTrans && plgClass !== 'canvas',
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

  return new THREE.MeshLambertMaterial({
    color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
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
    if (obj.isMesh && obj.material) {
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        m.clippingPlanes = plane ? [plane] : [];
        m.clipShadows = false;
      }
    }
  });
}

export async function loadBoundExhibit(exhibitId, renderer) {
  const base = `/exhibits/${exhibitId}`;
  const [manifest, sceneData, credits, gltf] = await Promise.all([
    fetch(`${base}/manifest.json`).then((r) => r.json()),
    fetch(`${base}/scene/scene.json`).then((r) => r.json()),
    fetch(`${base}/credits/credits.json`).then((r) => r.json()),
    loader.loadAsync(`${base}/original/scene.glb`),
  ]);

  const pbrLib = getProceduralPbrLibrary();
  const envStyle = exhibitId === 'scuba' ? 'underwater' : exhibitId === 'monolith' ? 'monolith' : exhibitId === 'car' ? 'daylight' : 'studio';
  const envMap = buildProceduralEnvMap(renderer, envStyle);

  // Complementary screen-aligned world-space clip planes for Archaeologist's Split Lens
  const originalClipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
  const enhancedClipPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);

  const originalRoot = gltf.scene;
  originalRoot.name = `${exhibitId}_OriginalRoot`;
  const enhancedRoot = gltf.scene.clone(true);
  enhancedRoot.name = `${exhibitId}_EnhancedLiteRoot`;

  const uwUniforms = exhibitId === 'scuba' ? createUnderwaterUniforms() : null;

  // Build Original materials
  originalRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.userData.placementId = obj.parent?.userData?.placementId || obj.userData?.placementId || obj.name;
    obj.userData.role = obj.userData?.role || obj.parent?.userData?.role;
    obj.userData.monolithId = obj.userData?.monolithId || obj.parent?.userData?.monolithId;
    obj.userData.keyId = obj.userData?.keyId || obj.parent?.userData?.keyId;
    const origMat = obj.material;
    obj.material = createOriginalMaterial(origMat, originalClipPlane);
    obj.material.userData = { ...(origMat.userData || {}) };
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
    const origMat = obj.material;
    const meta = {
      name: obj.name,
      plgFile: obj.userData?.plgFile || obj.parent?.userData?.plgFile || '',
      role: origMat?.userData?.role || obj.userData?.role || '',
    };
    obj.material = createEnhancedMaterial(exhibitId, origMat, meta, pbrLib, uwUniforms, enhancedClipPlane, envMap);
    obj.material.userData = { ...(origMat.userData || {}) };
    obj.castShadow = exhibitId !== 'scuba';
    obj.receiveShadow = true;
  });

  // Index logical nodes + multi-rep children in BOTH editions in parallel
  const origNodes = new Map();
  const enhNodes = new Map();
  const origReps = new Map(); // placementId -> Map<runtimeOrdinal, Object3D>
  const enhReps = new Map();

  function indexHierarchy(root, nodeMap, repMap) {
    root.traverse((obj) => {
      if (obj.name && obj.name.includes('::rep_')) {
        const [pId, repTag] = obj.name.split('::rep_');
        const ordinal = parseInt(repTag, 10);
        if (!repMap.has(pId)) repMap.set(pId, new Map());
        repMap.get(pId).set(ordinal, obj);
      } else if (obj.name && !obj.name.includes('::mesh')) {
        nodeMap.set(obj.name, obj);
      }
    });
  }
  indexHierarchy(originalRoot, origNodes, origReps);
  indexHierarchy(enhancedRoot, enhNodes, enhReps);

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
  }

  // Enhanced-Lite extras (clearly tagged NEW; never mutate source geometry)
  const enhancedExtrasGroup = new THREE.Group();
  enhancedExtrasGroup.name = `${exhibitId}_EnhancedExtras`;
  let skyDome = null;
  let lightShafts = null;
  let microBubbles = null;

  if (exhibitId === 'scuba') {
    skyDome = createOceanSkyDome(enhancedClipPlane);
    enhancedExtrasGroup.add(skyDome.mesh);
    lightShafts = createLightShafts(enhancedClipPlane);
    enhancedExtrasGroup.add(lightShafts.group);
    microBubbles = createAmbientMicroBubbles(260, enhancedClipPlane);
    enhancedExtrasGroup.add(microBubbles.points);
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
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(8.9, 9.25, 64),
      new THREE.MeshBasicMaterial({
        color: '#2cf0ff',
        side: THREE.DoubleSide,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.01, -1.6);
    enhancedExtrasGroup.add(ring);
  } else if (exhibitId === 'keyboard') {
    const stage = new THREE.Mesh(
      new THREE.BoxGeometry(2.45, 0.12, 1.85),
      new THREE.MeshStandardMaterial({
        color: '#141925',
        normalMap: pbrLib.wood.normalMap,
        normalScale: new THREE.Vector2(0.25, 0.25),
        roughness: 0.35,
        metalness: 0.25,
        envMap,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    stage.position.set(0.875, -0.11, 0);
    stage.receiveShadow = true;
    enhancedExtrasGroup.add(stage);
  }

  return {
    exhibitId,
    manifest,
    sceneData,
    credits,
    envMap,
    originalRoot,
    enhancedRoot,
    enhancedExtrasGroup,
    origNodes,
    enhNodes,
    origReps,
    enhReps,
    originalClipPlane,
    enhancedClipPlane,
    uwUniforms,
    skyDome,
    lightShafts,
    microBubbles,
    applyRepVisibility(pId, activeOrd) {
      applyRepVisibility(origReps, pId, activeOrd);
      applyRepVisibility(enhReps, pId, activeOrd);
    },
    setEditionMode(mode, splitActive) {
      if (splitActive) {
        originalRoot.visible = true;
        enhancedRoot.visible = true;
        enhancedExtrasGroup.visible = true;
        renderer.localClippingEnabled = true;
        setGroupClipping(originalRoot, originalClipPlane);
        setGroupClipping(enhancedRoot, enhancedClipPlane);
        setGroupClipping(enhancedExtrasGroup, enhancedClipPlane);
      } else if (mode === 'original') {
        originalRoot.visible = true;
        enhancedRoot.visible = false;
        enhancedExtrasGroup.visible = false;
        renderer.localClippingEnabled = false;
        setGroupClipping(originalRoot, null);
      } else {
        originalRoot.visible = false;
        enhancedRoot.visible = true;
        enhancedExtrasGroup.visible = true;
        renderer.localClippingEnabled = false;
        setGroupClipping(enhancedRoot, null);
        setGroupClipping(enhancedExtrasGroup, null);
      }
    },
    updateSplitPlanes(camera, splitRatio) {
      const ndcX = splitRatio * 2 - 1;
      const origin = camera.position.clone();
      const targetPt = new THREE.Vector3(ndcX, 0, 0.5).unproject(camera);
      const dir = targetPt.sub(origin).normalize();
      const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
      const right = new THREE.Vector3().crossVectors(dir, camUp).normalize();
      enhancedClipPlane.setFromNormalAndCoplanarPoint(right, origin);
      originalClipPlane.setFromNormalAndCoplanarPoint(right.clone().negate(), origin);
    },
    updateFx(dt, time) {
      if (uwUniforms) uwUniforms.uTime.value = time;
      if (skyDome) skyDome.material.uniforms.uTime.value = time;
      if (lightShafts) {
        for (const m of lightShafts.materials) m.uniforms.uTime.value = time;
      }
      if (microBubbles) microBubbles.update(dt, time);
    },
    dispose() {
      envMap.dispose();
    },
  };
}
