/**
 * Dev-only Stage 1 studio reference turntable for Meshy 7.5 (0 credits).
 * Renders isolated 1990s relics on a pure #D8DCE2 neutral backdrop with even 2:1 diffuse
 * studio lighting, OrthographicCamera, 80% framing, zero shadows, bloom, or UI.
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { assetUrl } from './asset-url.js';

const canvas = document.getElementById('studio-canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;

const scene = new THREE.Scene();
scene.background = new THREE.Color('#D8DCE2');

// Even 2:1 neutral studio lighting (5500-6500 K, no cast shadows)
scene.add(new THREE.HemisphereLight('#ffffff', '#c8ccd4', 1.35));
const key = new THREE.DirectionalLight('#ffffff', 0.95);
key.position.set(4, 6, 8);
scene.add(key);
const fill = new THREE.DirectionalLight('#f4f6fa', 0.48);
fill.position.set(-5, -2, -6);
scene.add(fill);

const half = 1.0;
const camera = new THREE.OrthographicCamera(-half, half, half, -half, 0.01, 100);
const loader = new GLTFLoader();

let activePivot = null;
let fittedRadius = 1.0;

function disposePivot(pivot) {
  if (!pivot) return;
  const geos = new Set();
  const mats = new Set();
  const texs = new Set();
  pivot.traverse((o) => {
    if (o.geometry && !o.isSprite) geos.add(o.geometry);
    if (o.material) {
      const arr = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of arr) {
        if (!m || mats.has(m)) continue;
        mats.add(m);
        for (const [k, v] of Object.entries(m)) {
          if (k === 'envMap') continue;
          if (v?.isTexture) texs.add(v);
        }
      }
    }
  });
  for (const g of geos) g.dispose();
  for (const m of mats) m.dispose();
  for (const t of texs) t.dispose();
  scene.remove(pivot);
}

function ancestorMatches(obj, fn) {
  let cur = obj;
  while (cur) {
    if (fn(cur)) return true;
    cur = cur.parent;
  }
  return false;
}

function renderNow() {
  renderer.render(scene, camera);
}

window.__STUDIO__ = {
  async loadAsset(exhibitId, filterObj = {}) {
    if (activePivot) {
      disposePivot(activePivot);
      activePivot = null;
    }
    const gltf = await loader.loadAsync(assetUrl(`exhibits/${exhibitId}/original/scene.glb`));
    gltf.scene.updateMatrixWorld(true);

    const wrap = new THREE.Group();
    let verts = 0;
    let tris = 0;

    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      if (filterObj.plgContains) {
        const needle = String(filterObj.plgContains).toUpperCase();
        const ok = ancestorMatches(o, (n) => String(n.userData?.plgFile || '').toUpperCase().includes(needle));
        if (!ok) return;
      }
      if (filterObj.vrmlDef) {
        const target = String(filterObj.vrmlDef);
        const ok = ancestorMatches(o, (n) => n.userData?.vrmlDef === target);
        if (!ok) return;
      }
      const posAttr = o.geometry.getAttribute('position');
      const idxAttr = o.geometry.getIndex();
      if (posAttr) verts += posAttr.count;
      if (idxAttr) tris += idxAttr.count / 3;
      else if (posAttr) tris += posAttr.count / 3;

      const srcCol = o.material?.color ? o.material.color.clone() : new THREE.Color('#c8cdd4');
      const mat = new THREE.MeshLambertMaterial({
        color: srcCol,
        emissive: o.material?.emissive ? o.material.emissive.clone().multiplyScalar(0.35) : new THREE.Color(0x000000),
        flatShading: true,
        side: THREE.DoubleSide,
      });
      const clone = new THREE.Mesh(o.geometry, mat);
      clone.applyMatrix4(o.matrixWorld);
      wrap.add(clone);
    });

    wrap.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(wrap);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    wrap.position.sub(center);
    activePivot = new THREE.Group();
    activePivot.add(wrap);
    scene.add(activePivot);

    // Frame longest dimension to ~80% of the viewport
    const longest = Math.max(size.x, size.y, size.z, 0.001);
    fittedRadius = (longest / 0.80) * 0.5;
    camera.left = -fittedRadius;
    camera.right = fittedRadius;
    camera.top = fittedRadius;
    camera.bottom = -fittedRadius;
    camera.updateProjectionMatrix();

    this.setAngle(0, 0);
    return {
      verts,
      tris: Math.round(tris),
      sizeMeters: size.toArray().map((v) => Number(v.toFixed(4))),
      centerMeters: center.toArray().map((v) => Number(v.toFixed(4))),
    };
  },
  async loadGlbUrl(url, whiteClay = true) {
    if (activePivot) {
      disposePivot(activePivot);
      activePivot = null;
    }
    const gltf = await loader.loadAsync(url);
    gltf.scene.updateMatrixWorld(true);

    const wrap = new THREE.Group();
    let verts = 0;
    let tris = 0;
    const clayMat = new THREE.MeshStandardMaterial({
      color: '#e2e5ea',
      roughness: 0.72,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      const posAttr = o.geometry.getAttribute('position');
      const idxAttr = o.geometry.getIndex();
      if (posAttr) verts += posAttr.count;
      if (idxAttr) tris += idxAttr.count / 3;
      else if (posAttr) tris += posAttr.count / 3;

      const mat = whiteClay ? clayMat : o.material;
      const clone = new THREE.Mesh(o.geometry, mat);
      clone.applyMatrix4(o.matrixWorld);
      wrap.add(clone);
    });

    wrap.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(wrap);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    wrap.position.sub(center);
    activePivot = new THREE.Group();
    activePivot.add(wrap);
    scene.add(activePivot);

    const longest = Math.max(size.x, size.y, size.z, 0.001);
    fittedRadius = (longest / 0.80) * 0.5;
    camera.left = -fittedRadius;
    camera.right = fittedRadius;
    camera.top = fittedRadius;
    camera.bottom = -fittedRadius;
    camera.updateProjectionMatrix();

    this.setAngle(0, 0);
    return {
      verts,
      tris: Math.round(tris),
      sizeMeters: size.toArray().map((v) => Number(v.toFixed(4))),
      centerMeters: center.toArray().map((v) => Number(v.toFixed(4))),
    };
  },
  setAngle(yawDeg, elevDeg) {
    const yaw = THREE.MathUtils.degToRad(yawDeg);
    const elev = THREE.MathUtils.degToRad(elevDeg);
    const dist = Math.max(10, fittedRadius * 4.0);
    const x = dist * Math.cos(elev) * Math.sin(yaw);
    const y = dist * Math.sin(elev);
    const z = dist * Math.cos(elev) * Math.cos(yaw);
    camera.position.set(x, y, z);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
    renderNow();
  },
};

renderNow();
