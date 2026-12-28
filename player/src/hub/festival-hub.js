/**
 * Zippie / Megatripolis-inspired Festival Hub (clearly labeled NEW).
 *
 * Features:
 * - Cyberdelic circular projection pavilion with glowing sacred-geometry floor rings
 * - Curved arc of glowing Exhibit Portals (4 core + Car Ride bonus) with live rotating
 *   miniature previews extracted directly from the real converted `.glb` files!
 * - High-DPI Canvas2D provenance plaques populated directly from credits.json
 * - Honest 3-drawer Lost Megatripolis Research Alcove
 * - In-World Credits Monument
 */

import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { assetUrl } from '../asset-url.js';

import { createHubKaleidoscopeFloor, createPortalVeilMaterial } from './../visuals/advanced-shaders.js';
import { JourneyRecollectionController } from './journey-recollection.js';
import { createImpossibleQuartet } from './impossible-quartet.js';

const PORTAL_META = {
  scuba: { accent: '#2cf0ff', label: 'c. 1995 · REND386', short: 'SCUBA', author: 'McKenzie', order: 0 },
  monolith: { accent: '#ff8a34', label: '1997–98 · VRML 2.0', short: 'MONOLITH', author: 'Nadeau', order: 1 },
  keyboard: { accent: '#ffcf56', label: '1997–98 · VRML 2.0', short: 'KEYBOARD', author: 'Nadeau', order: 2 },
  figures: { accent: '#ff47c2', label: '1995 · REND386 FIG', short: 'FIGURES', author: 'McKenzie', order: 3 },
  car: { accent: '#3ce5a4', label: 'c. 1994 · REND386', short: 'CAR RIDE', author: 'Moon-Dupree', order: 4 },
  room: { accent: '#a78bfa', label: '1992 · REND386', short: '1992 ROOM', author: 'Roehl', order: 5 },
  ogre_gallery: { accent: '#fb7185', label: '1992–94 · OGRE/PRISM', short: 'OGRE / PRISM', author: 'Boeren/Hand', order: 6 },
  hand: { accent: '#38bdf8', label: '1992 · HANDSM.FIG', short: '1992 HAND', author: 'Stampe', order: 7 },
  slabs: { accent: '#facc15', label: '1996 · VRML 2.0', short: 'SLAB WORLD', author: 'Nadeau', order: 8 },
  castle: { accent: '#f97316', label: '1997 · VRML 2.0', short: 'CASTLE', author: 'Nadeau', order: 9 },
  temple: { accent: '#38e8ff', label: '1997 · VRML 2.0', short: 'TEMPLE ORB', author: 'Nadeau', order: 10 },
  stairway: { accent: '#c084fc', label: '1997 · 2ND HUB', short: 'STAIRWAY', author: 'Nadeau', order: 11 },
  squisher: { accent: '#ff4d6d', label: '1997 · MINI-GAME', short: 'SQUISH!', author: 'Nadeau', order: 12 },
};

function drawPortalBannerCanvas(ctx, title, era, authorShort, accentHex, discovered) {
  ctx.clearRect(0, 0, 1024, 240);
  ctx.fillStyle = discovered ? 'rgba(8, 18, 32, 0.94)' : 'rgba(7, 11, 24, 0.92)';
  ctx.fillRect(0, 0, 1024, 240);
  ctx.strokeStyle = discovered ? '#3ce5a4' : accentHex;
  ctx.lineWidth = discovered ? 10 : 8;
  ctx.strokeRect(8, 8, 1008, 224);

  // Subtle top bar tint
  ctx.fillStyle = accentHex;
  ctx.globalAlpha = 0.16;
  ctx.fillRect(14, 14, 996, 74);
  ctx.globalAlpha = 1.0;

  // Era + author surname (top-left)
  ctx.fillStyle = accentHex;
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(authorShort ? `${era} · ${authorShort}` : era, 36, 52);

  // Living Passport status pill (top-right)
  const pillW = discovered ? 276 : 230;
  const pillX = 988 - pillW;
  ctx.fillStyle = discovered ? 'rgba(60, 229, 164, 0.22)' : 'rgba(148, 163, 184, 0.16)';
  ctx.fillRect(pillX, 24, pillW, 56);
  ctx.strokeStyle = discovered ? '#3ce5a4' : '#64748b';
  ctx.lineWidth = 3;
  ctx.strokeRect(pillX, 24, pillW, 56);
  ctx.fillStyle = discovered ? '#6ef7be' : '#94a3b8';
  ctx.font = 'bold 28px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(discovered ? '✓ DISCOVERED' : '○ UNVISITED', pillX + pillW / 2, 53);

  // Bold high-contrast title (bottom)
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 84px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 512, 164);
}

function makePortalBannerBundle(title, era, authorShort, accentHex) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 240;
  const ctx = c.getContext('2d');
  drawPortalBannerCanvas(ctx, title, era, authorShort, accentHex, false);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16;
  return { canvas: c, ctx, tex };
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
  const words = String(text || '').split(/\s+/);
  let line = '';
  let linesDrawn = 0;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + linesDrawn * lineHeight);
      linesDrawn++;
      line = words[i];
      if (linesDrawn >= maxLines - 1) break;
    } else {
      line = test;
    }
  }
  if (linesDrawn < maxLines && line) {
    ctx.fillText(line, x, y + linesDrawn * lineHeight);
  }
}

function makePlaqueTexture(manifest, credits, accentHex) {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 360;
  const ctx = c.getContext('2d');

  // Glass dark backdrop
  ctx.fillStyle = 'rgba(10, 15, 30, 0.94)';
  ctx.fillRect(0, 0, 640, 360);

  // Accent border
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 624, 344);

  // Subtle top bar
  ctx.fillStyle = accentHex;
  ctx.globalAlpha = 0.16;
  ctx.fillRect(11, 11, 618, 66);
  ctx.globalAlpha = 1.0;

  ctx.fillStyle = accentHex;
  ctx.font = 'bold 18px system-ui, sans-serif';
  const safeEra = manifest?.era || '1990s';
  const safeFmt = typeof manifest?.format === 'string' ? manifest.format.toUpperCase() : 'ARCHIVE';
  ctx.fillText(`${safeEra}  ·  ${safeFmt}`, 28, 38);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px system-ui, sans-serif';
  const safeTitle = String(manifest?.title || manifest?.exhibitId || 'Exhibit');
  ctx.fillText(safeTitle.length > 26 ? safeTitle.slice(0, 24) + '…' : safeTitle, 28, 70);

  ctx.fillStyle = '#ffcf56';
  ctx.font = '600 20px system-ui, sans-serif';
  ctx.fillText(`Creator: ${manifest?.creator || 'Archival'}`, 28, 112);

  ctx.fillStyle = '#c8d9ee';
  ctx.font = '18px system-ui, sans-serif';
  wrapText(ctx, manifest?.description || '', 28, 146, 584, 24, 3);

  // Ledger summary
  const lic = credits?.ledgerEntry?.license_summary || 'See ASSET_LEDGER.csv';
  ctx.fillStyle = '#8fa9c7';
  ctx.font = '15px ui-monospace, monospace';
  wrapText(ctx, `Rights: ${lic}`, 28, 232, 584, 20, 2);

  // Stats pills
  const s = manifest.stats || {};
  let statLine = '';
  if (manifest.exhibitId === 'scuba') {
    statLine = `${s.plgFilesOnDisk} PLGs · ${s.objectPlacements} obj · ${s.animationTracks} tracks · ${s.multiRepPlgs} ##MULTI`;
  } else if (manifest.exhibitId === 'monolith') {
    statLine = `${s.monoliths} slabs · ${s.floorQuads} floor quads · ${s.timers} timers (4.0–6.5s)`;
  } else if (manifest.exhibitId === 'keyboard') {
    statLine = `${s.keys} keys · ratios ${s.pitchMin}–${s.pitchMax} · tone1.wav (${s.tone1SampleRate} Hz)`;
  } else if (manifest.exhibitId === 'figures') {
    statLine = `${s.plgFilesOnDisk} PLGs · ${s.figFilesReferenced} FIGs · ${s.aniFilesReferenced} ANIs`;
  } else if (manifest.exhibitId === 'car') {
    statLine = `${s.plgFilesOnDisk} PLGs · ${s.objectPlacements} obj · ${s.animationTracks} tracks`;
  } else if (manifest.exhibitId === 'room') {
    statLine = `${s.plgFilesOnDisk} PLGs · ${s.objectPlacements} obj · ${s.polyobjDecks} slabs · ${s.animationTracks} tasks`;
  } else if (manifest.exhibitId === 'ogre_gallery') {
    statLine = `${s.ogreSculptures} OGRE + ${s.domesticCabinetObjects || 0} Cabinet · ${s.prismColumns} cols`;
  } else if (manifest.exhibitId === 'hand') {
    statLine = `${s.segments} FIG pivots · ${s.plgFilesOnDisk} PLGs · XRHand ready`;
  } else if (manifest.exhibitId === 'slabs') {
    statLine = `${s.slabs} boxes · ${s.emissiveSlabs} emissive · ${s.transparentSlabs} transparent`;
  } else if (manifest.exhibitId === 'castle') {
    statLine = `${s.meshes} primitive shapes · DEF/USE spires`;
  } else if (manifest.exhibitId === 'temple') {
    statLine = `${s.meshes} shapes · ${s.texturesEmbedded} textures · ${s.inlineFiles} inlines`;
  } else if (manifest.exhibitId === 'stairway') {
    statLine = `${s.anchors} Anchor doors · ${s.texturesEmbedded} textures`;
  } else if (manifest.exhibitId === 'squisher') {
    statLine = `${s.cycleSeconds}s cycle · Boing! combo game`;
  }
  ctx.fillStyle = accentHex;
  ctx.font = 'bold 17px ui-monospace, monospace';
  ctx.fillText(statLine, 28, 294);

  // Provenance badge strip
  ctx.fillStyle = '#3ce5a4';
  ctx.font = 'bold 15px system-ui, sans-serif';
  ctx.fillText('● RECOVERED   ', 28, 328);
  ctx.fillStyle = '#ffcf56';
  ctx.fillText('● RECONSTRUCTED   ', 175, 328);
  ctx.fillStyle = '#ff47c2';
  ctx.fillText('● NEW (Hub & Enhanced-Lite)', 360, 328);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function makeInfoBoardTexture(heading, sub, bullets, accent = '#ff47c2') {
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 380;
  const ctx = c.getContext('2d');
  ctx.fillStyle = 'rgba(12, 10, 26, 0.94)';
  ctx.fillRect(0, 0, 640, 380);
  ctx.strokeStyle = accent;
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, 624, 364);

  ctx.fillStyle = accent;
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.fillText(sub, 28, 42);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px system-ui, sans-serif';
  ctx.fillText(heading, 28, 78);

  ctx.fillStyle = '#d4e2f4';
  ctx.font = '18px system-ui, sans-serif';
  let y = 122;
  for (const b of bullets) {
    wrapText(ctx, `▸ ${b}`, 28, y, 584, 24, 3);
    y += 72;
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeHubFloorTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const ctx = c.getContext('2d');
  const cx = 512;
  const cy = 512;

  const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, 512);
  grad.addColorStop(0.0, '#18143b');
  grad.addColorStop(0.42, '#0d1028');
  grad.addColorStop(0.85, '#070917');
  grad.addColorStop(1.0, '#04060f');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Sacred-geometry radial spokes & concentric rave rings
  ctx.strokeStyle = 'rgba(44, 240, 255, 0.24)';
  ctx.lineWidth = 2;
  for (const r of [90, 175, 270, 365, 455]) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255, 71, 194, 0.22)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 90, cy + Math.sin(a) * 90);
    ctx.lineTo(cx + Math.cos(a) * 485, cy + Math.sin(a) * 485);
    ctx.stroke();
  }

  // Hexagram / sacred star
  ctx.strokeStyle = 'rgba(255, 207, 86, 0.35)';
  ctx.lineWidth = 3;
  for (const offset of [0, Math.PI / 6]) {
    ctx.beginPath();
    for (let i = 0; i <= 6; i++) {
      const a = offset + (i / 6) * Math.PI * 2;
      const px = cx + Math.cos(a) * 175;
      const py = cy + Math.sin(a) * 175;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }

  // Center emblem
  ctx.fillStyle = 'rgba(44, 240, 255, 0.72)';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ZIPPIELAND', cx, cy - 8);
  ctx.fillStyle = 'rgba(255, 71, 194, 0.85)';
  ctx.font = 'bold 18px system-ui, sans-serif';
  ctx.fillText('1992 – 1998  ·  VR ARCHIVE HUB', cx, cy + 24);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function makeSoftMoteTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  g.addColorStop(0.32, 'rgba(255,255,255,0.65)');
  g.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function findAncestorProp(obj, prop) {
  let cur = obj;
  while (cur) {
    if (cur.userData && cur.userData[prop] !== undefined) return cur.userData[prop];
    cur = cur.parent;
  }
  return undefined;
}

function findPlgFileOnAncestors(obj) {
  const val = findAncestorProp(obj, 'plgFile');
  return val ? String(val).toLowerCase() : '';
}

function extractHeroPreview(gltfScene, exhibitId) {
  const wrapper = new THREE.Group();
  const candidates = [];

  if (exhibitId === 'scuba') {
    gltfScene.traverse((o) => {
      if (o.isMesh) {
        const f = findPlgFileOnAncestors(o);
        if (f.includes('barrel') || f.includes('plank') || f.includes('beam') || f.includes('mast') || f.includes('wheel') || f.includes('whouse') || f.includes('sail') || f.includes('nest')) {
          const ord = findAncestorProp(o, 'runtimeOrdinal');
          if (ord === undefined || ord === 1) candidates.push(o);
        }
      }
    });
  } else if (exhibitId === 'monolith') {
    gltfScene.updateMatrixWorld(true);
    gltfScene.traverse((o) => {
      if (o.isMesh && (o.userData?.role === 'inner_fire' || o.parent?.userData?.role === 'inner_fire')) {
        const clone = new THREE.Mesh(
          o.geometry,
          new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff8a28'), side: THREE.DoubleSide })
        );
        clone.applyMatrix4(o.matrixWorld);
        wrapper.add(clone);
      }
    });
    const fitted = fitPreviewObject(wrapper, 1.95);
    fitted.rotation.y = 0.45;
    return fitted;
  } else if (exhibitId === 'figures') {
    gltfScene.traverse((o) => {
      if (o.isMesh) {
        const f = findPlgFileOnAncestors(o);
        if (f && !f.includes('lzrbolt') && !f.includes('flame')) {
          candidates.push(o);
        }
      }
    });
  } else if (exhibitId === 'car') {
    gltfScene.traverse((o) => {
      if (o.isMesh) {
        const f = findPlgFileOnAncestors(o);
        if (f && !f.includes('road') && !f.includes('fir') && !f.includes('cube')) {
          candidates.push(o);
        }
      }
    });
  } else if (exhibitId === 'room') {
    gltfScene.traverse((o) => {
      if (o.isMesh) {
        const f = findPlgFileOnAncestors(o);
        // High-contrast bright hero silhouette: ONLY Metalman's fig_segment cubes (skip shelf metlcube 9m away!)
        if (f.includes('metlcube') && findAncestorProp(o, 'kind') === 'fig_segment') {
          candidates.push(o);
        }
      }
    });
    if (candidates.length === 0) {
      gltfScene.traverse((o) => {
        if (o.isMesh && findPlgFileOnAncestors(o).includes('metlcube')) candidates.push(o);
      });
    }
    gltfScene.updateMatrixWorld(true);
    for (const m of candidates) {
      const clone = new THREE.Mesh(
        m.geometry,
        new THREE.MeshStandardMaterial({ color: '#38bdf8', emissive: '#0c4a6e', emissiveIntensity: 0.45, metalness: 0.55, roughness: 0.25, side: THREE.DoubleSide })
      );
      clone.applyMatrix4(m.matrixWorld);
      wrapper.add(clone);
    }
    return fitPreviewObject(wrapper, 2.35);
  } else if (exhibitId === 'ogre_gallery') {
    gltfScene.traverse((o) => {
      if (o.isMesh) {
        const f = findPlgFileOnAncestors(o);
        // Bold hero trio silhouette instead of wide scattered courtyard!
        if (f.includes('tiki_1') || f.includes('spider') || f.includes('flute20')) {
          candidates.push(o);
        }
      }
    });
  } else if (exhibitId === 'hand') {
    return fitPreviewObject(gltfScene, 2.35);
  } else if (exhibitId === 'slabs') {
    return fitPreviewObject(gltfScene, 2.3);
  } else if (exhibitId === 'castle') {
    gltfScene.traverse((o) => {
      if (o.isMesh && o.geometry) {
        const b = new THREE.Box3().setFromBufferAttribute(o.geometry.attributes.position);
        const s = new THREE.Vector3();
        b.getSize(s);
        // Skip the 2000m flat green ground box so the fairytale castle spires fill the portal!
        if (s.x < 500) candidates.push(o);
      }
    });
  } else if (exhibitId === 'temple') {
    gltfScene.traverse((o) => {
      if (o.isMesh && o.geometry) {
        const b = new THREE.Box3().setFromBufferAttribute(o.geometry.attributes.position);
        const s = new THREE.Vector3();
        b.getSize(s);
        // Skip the 21m flat floor so the gothic vaulted arches fill the portal!
        if (s.x < 15) candidates.push(o);
      }
    });
  } else if (exhibitId === 'stairway') {
    gltfScene.traverse((o) => {
      if (o.isMesh && o.geometry) {
        const b = new THREE.Box3().setFromBufferAttribute(o.geometry.attributes.position);
        const s = new THREE.Vector3();
        b.getSize(s);
        // Skip large flat base/shadow slabs so the twisting floating stairs fill portal 12!
        if (Math.max(s.x, s.z) < 8 && !o.material?.transparent) candidates.push(o);
      }
    });
  } else {
    return fitPreviewObject(gltfScene, 2.05);
  }

  gltfScene.updateMatrixWorld(true);
  for (const m of candidates) {
    const mat = m.material.clone ? m.material.clone() : m.material;
    mat.side = THREE.DoubleSide;
    const clone = new THREE.Mesh(m.geometry, mat);
    clone.applyMatrix4(m.matrixWorld);
    wrapper.add(clone);
  }
  if (wrapper.children.length === 0) return fitPreviewObject(gltfScene, 2.15);
  return fitPreviewObject(wrapper, exhibitId === 'scuba' ? 2.4 : 2.32);
}

function fitPreviewObject(obj, maxDim = 1.95) {
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);
  const longest = Math.max(size.x, size.y, size.z, 0.001);
  const scale = maxDim / longest;

  // Separate centering, scaling, and animation groups (Astra P0 catch: prevents 80–135m drift!)
  const spin = new THREE.Group();
  const scaleGroup = new THREE.Group();
  obj.position.sub(center);
  scaleGroup.scale.setScalar(scale);
  scaleGroup.add(obj);
  spin.add(scaleGroup);
  return spin;
}

export async function buildFestivalHub(catalog, envMap = null, opts = {}) {
  const onMaestroNoteCallback = typeof opts.onMaestroNote === 'function' ? opts.onMaestroNote : null;
  const onLivingScoreSavedCallback = typeof opts.onLivingScoreSaved === 'function' ? opts.onLivingScoreSaved : null;
  const onLivingScoreHapticCallback = typeof opts.onLivingScoreHaptic === 'function' ? opts.onLivingScoreHaptic : null;
  const onConductorPhaseCallback = typeof opts.onConductorPhase === 'function' ? opts.onConductorPhase : null;
  const onSymphonyPhaseCallback = typeof opts.onSymphonyPhase === 'function' ? opts.onSymphonyPhase : null;
  const onEternalEncoreSavedCallback = typeof opts.onEternalEncoreSaved === 'function' ? opts.onEternalEncoreSaved : null;
  const onEternalEncorePhaseCallback = typeof opts.onEternalEncorePhase === 'function' ? opts.onEternalEncorePhase : null;
  const group = new THREE.Group();
  group.name = 'ZippielandFestivalHub';
  const gltfLoader = new GLTFLoader();

  // Floor (Cyberdelic sacred-geometry kaleidoscope GLSL shader!)
  const floorTex = makeHubFloorTexture();
  const floorMat = createHubKaleidoscopeFloor(floorTex);
  const floor = new THREE.Mesh(
    new THREE.CircleGeometry(28, 72),
    floorMat
  );
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  // Outer cyberdelic pavilion sky shell
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      varying vec3 vPos;
      void main() {
        vPos = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vPos;
      void main() {
        float h = clamp(vPos.y, 0.0, 1.0);
        vec3 base = mix(vec3(0.06, 0.03, 0.16), vec3(0.01, 0.03, 0.09), h);
        float aurora = sin(vPos.x * 5.0 + uTime * 0.25) * cos(vPos.z * 4.5 - uTime * 0.18);
        base += vec3(0.18, 0.03, 0.22) * smoothstep(0.0, 0.65, aurora) * (1.0 - h * 0.65);
        base += vec3(0.02, 0.16, 0.22) * smoothstep(0.2, 0.9, -aurora) * (1.0 - h * 0.55);
        gl_FragColor = vec4(base, 1.0);
      }
    `,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(75, 32, 20), skyMat);
  group.add(sky);

  // Overhead neon truss rings (Megatripolis club-meets-museum tribute, NEW)
  const archGroup = new THREE.Group();
  const ringBases = [];
  for (let i = 0; i < 3; i++) {
    const r = 13.5 - i * 2.2;
    const baseHex = i === 0 ? '#ff47c2' : i === 1 ? '#2cf0ff' : '#ffcf56';
    const baseCol = new THREE.Color(baseHex);
    ringBases.push(baseCol);
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.06, 12, 96),
      new THREE.MeshBasicMaterial({
        color: baseCol.clone(),
      })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 8.4 + i * 1.1;
    archGroup.add(ring);
  }
  group.add(archGroup);
  const _reactWhite = new THREE.Color('#ffffff');
  const _linkedSet = new Set();
  const _ceremonySet = new Set(['scuba', 'hand', 'temple']);
  const _reactState = {
    gAmb: 0,
    gPortal: 0,
    rippleT: 99,
    wasIdlePortals: true,
    moteBaseSize: 0.28,
    moteBaseOpacity: 0.85,
  };

  // Floating cyberdelic dust motes
  const moteCount = 220;
  const motePos = new Float32Array(moteCount * 3);
  const moteCol = new Float32Array(moteCount * 3);
  const palette = [new THREE.Color('#2cf0ff'), new THREE.Color('#ff47c2'), new THREE.Color('#ffcf56')];
  for (let i = 0; i < moteCount; i++) {
    const r1 = Math.sin(i * 19.31) * 43758.5453;
    const r2 = Math.sin(i * 41.73) * 43758.5453;
    const r3 = Math.sin(i * 73.11) * 43758.5453;
    const u1 = r1 - Math.floor(r1);
    const u2 = r2 - Math.floor(r2);
    const u3 = r3 - Math.floor(r3);
    const ang = u1 * Math.PI * 2;
    const rad = 3.5 + u2 * 18;
    motePos[i * 3] = Math.cos(ang) * rad;
    motePos[i * 3 + 1] = 0.8 + u3 * 10.5;
    motePos[i * 3 + 2] = Math.sin(ang) * rad;
    const col = palette[i % palette.length];
    moteCol[i * 3] = col.r;
    moteCol[i * 3 + 1] = col.g;
    moteCol[i * 3 + 2] = col.b;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
  moteGeo.setAttribute('color', new THREE.BufferAttribute(moteCol, 3));
  const motes = new THREE.Points(
    moteGeo,
    new THREE.PointsMaterial({
      map: makeSoftMoteTexture(),
      size: 0.28,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  group.add(motes);

  // Build glowing Exhibit Portals in a generous semicircle facing the entry camera!
  const sortedExhibits = [...(catalog.exhibits || [])].sort(
    (a, b) => (PORTAL_META[a.exhibitId]?.order ?? 99) - (PORTAL_META[b.exhibitId]?.order ?? 99)
  );

  const portalTargets = [];
  const hubCommissionTargets = [];
  const animatedPreviews = [];
  const veilMaterials = [];
  const portalCards = new Map();
  const portalCount = sortedExhibits.length;
  const arcRadius = 16.8;
  const startAngle = -1.44; // radians around -Z
  const endAngle = 1.44;

  await Promise.all(
    sortedExhibits.map(async (entry, idx) => {
      const id = entry.exhibitId;
      const meta = PORTAL_META[id] || { accent: '#2cf0ff', label: entry.era };
      const t = portalCount > 1 ? idx / (portalCount - 1) : 0.5;
      const ang = startAngle + (endAngle - startAngle) * t;
      const px = Math.sin(ang) * arcRadius;
      const pz = -Math.cos(ang) * arcRadius;

      const pGroup = new THREE.Group();
      pGroup.position.set(px, 0, pz);
      pGroup.lookAt(0, 0, 2.5);

      const accent = new THREE.Color(meta.accent);

      // Pedestal base
      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(1.55, 1.75, 0.34, 24),
        new THREE.MeshStandardMaterial({ color: '#141a2e', roughness: 0.4, metalness: 0.55 })
      );
      base.position.y = 0.17;
      pGroup.add(base);

      // Glowing portal arch ring
      const archMat = new THREE.MeshBasicMaterial({ color: accent });
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(1.48, 0.085, 14, 48),
        archMat
      );
      arch.position.y = 2.45;
      pGroup.add(arch);

      // Inner swirling plasma event-horizon veil (clickable)
      const veilMat = createPortalVeilMaterial(accent);
      veilMaterials.push(veilMat);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(1.42, 36), veilMat);
      disc.position.y = 2.45;
      disc.userData.portalExhibitId = id;
      pGroup.add(disc);
      portalTargets.push(disc);

      // Load manifest & credits for the plaque (resilient to transient fetch failures)
      let manifest = {
        exhibitId: id,
        title: meta.short || id,
        era: meta.label || '1990s',
        format: 'archive',
        creator: meta.author || 'Archival',
        description: 'Metadata unavailable — click to retry loading exhibit.',
        stats: {},
        provenanceClaims: [],
      };
      let credits = {};
      try {
        const [mRes, cRes] = await Promise.all([
          fetch(assetUrl(`exhibits/${id}/manifest.json`)),
          fetch(assetUrl(`exhibits/${id}/credits/credits.json`)),
        ]);
        if (mRes.ok) {
          const parsedM = await mRes.json();
          if (parsedM && typeof parsedM.title === 'string' && typeof parsedM.era === 'string' && typeof parsedM.format === 'string') {
            manifest = parsedM;
          }
        }
        if (cRes.ok) credits = await cRes.json();
      } catch (err) {
        console.warn(`Hub plaque fetch fallback for ${id}:`, err);
      }

      const plaqueTex = makePlaqueTexture(manifest, credits, meta.accent);
      const plaque = new THREE.Mesh(
        new THREE.PlaneGeometry(2.26, 1.30),
        new THREE.MeshBasicMaterial({ map: plaqueTex, side: THREE.DoubleSide })
      );
      plaque.position.set(0, 0.90, 1.42);
      plaque.rotation.x = -0.34;
      plaque.userData.portalExhibitId = id;
      pGroup.add(plaque);
      portalTargets.push(plaque);

      // High-DPI Living Passport overhead banner legible from Hub entry camera!
      const titleShort = meta.short || manifest.title.toUpperCase();
      const authorShort = meta.author || '';
      const bannerBundle = makePortalBannerBundle(titleShort, manifest.era, authorShort, meta.accent);
      const banner = new THREE.Mesh(
        new THREE.PlaneGeometry(2.55, 0.62),
        new THREE.MeshBasicMaterial({ map: bannerBundle.tex, side: THREE.DoubleSide })
      );
      banner.position.set(0, 4.46, 0.15);
      banner.userData.portalExhibitId = id;
      pGroup.add(banner);
      portalTargets.push(banner);
      // Dedicated subtle portal hero fill light so Room / OGRE / Hand pop clearly!
      const pFill = new THREE.PointLight(accent, 1.65, 6.2, 1.6);
      pFill.position.set(0, 2.9, 1.8);
      pGroup.add(pFill);

      portalCards.set(id, {
        id,
        idx,
        title: titleShort,
        era: manifest.era,
        authorShort,
        accent: meta.accent,
        bannerCanvas: bannerBundle.canvas,
        bannerCtx: bannerBundle.ctx,
        bannerTex: bannerBundle.tex,
        arch,
        archMat,
        veilMat,
        pGroup,
        pFill,
      });

      // Load real converted GLB miniature hero preview spinning inside the portal!
      try {
        const gltf = await gltfLoader.loadAsync(assetUrl(`exhibits/${id}/original/scene.glb`));
        const mini = gltf.scene;
        const fitted = extractHeroPreview(mini, id);
        fitted.position.set(0, 2.52, 0.0);
        pGroup.add(fitted);
        const cardEntry = portalCards.get(id);
        if (cardEntry) cardEntry.previewObj = fitted;
        animatedPreviews.push({ obj: fitted, speed: 0.42 + idx * 0.08, bobPhase: idx * 1.4 });
      } catch (err) {
        console.warn(`Hub mini-preview skipped for ${id}:`, err);
      }

      // Vertical pillar accents
      for (const sx of [-1.45, 1.45]) {
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.06, 0.08, 2.5, 10),
          new THREE.MeshStandardMaterial({ color: '#1b2238', metalness: 0.7, roughness: 0.3 })
        );
        post.position.set(sx, 1.25, 0);
        pGroup.add(post);
      }

      group.add(pGroup);
    })
  );

  // Lost Megatripolis Research Alcove (left flank, honest 3-drawer curatorial plaque)
  const alcoveTex = makeInfoBoardTexture(
    'Lost Megatripolis Research Alcove',
    'HONEST ARCHIVAL STATUS  ·  OPEN CALL',
    [
      'Drawer 1: Kavanagh & Clint’s networked Doom Heaven / VirtualiTea Room account (no verified WAD recovered yet).',
      'Drawer 2: Sean Clark’s separate REND386 rig at the physical Megatripolis club (archive ephemera cataloged).',
      'Drawer 3: Jeffrey’s Worlds Chat tie-dye avatar recollection. Seeking dated files, disks, or screenshots.',
    ],
    '#ff47c2'
  );
  const alcove = new THREE.Mesh(
    new THREE.PlaneGeometry(4.0, 2.35),
    new THREE.MeshBasicMaterial({ map: alcoveTex, side: THREE.DoubleSide })
  );
  alcove.position.set(-16.0, 2.15, 6.8);
  alcove.rotation.y = Math.PI * 0.25;
  group.add(alcove);

  // In-World Credits Monument (right flank)
  const creditsTex = makeInfoBoardTexture(
    'In-World Credits & Vault Policy',
    'ASSET_LEDGER.CSV  ·  NO AI 3D MESHES (§6)',
    [
      'Dennis McKenzie: SCUBA & Figures (1995). Bernie Roehl & Dave Stampe: Room & Hand (1992).',
      'David R. Nadeau / Web3D (BSD-3): Monolith, Kbd, Slabs, Castle, Temple, Stairway, Squisher.',
      'David Boeren: OGRE 5.0 (1993–94). Chris Hand: PRISM (PD, 1992). James Moon-Dupree: Car.',
    ],
    '#3ce5a4'
  );
  const credMonument = new THREE.Mesh(
    new THREE.PlaneGeometry(4.0, 2.35),
    new THREE.MeshBasicMaterial({ map: creditsTex, side: THREE.DoubleSide })
  );
  credMonument.position.set(16.0, 2.15, 6.8);
  credMonument.rotation.y = -Math.PI * 0.25;
  group.add(credMonument);

  // Floating Living Passport Overview Arch Banner hovering cleanly above center of portal arc
  const lpCanvas = document.createElement('canvas');
  lpCanvas.width = 1024;
  lpCanvas.height = 160;
  const lpCtx = lpCanvas.getContext('2d');
  const lpTex = new THREE.CanvasTexture(lpCanvas);
  lpTex.colorSpace = THREE.SRGBColorSpace;
  lpTex.anisotropy = 16;
  const lpBanner = new THREE.Mesh(
    new THREE.PlaneGeometry(12.2, 1.92),
    new THREE.MeshBasicMaterial({ map: lpTex, transparent: true, side: THREE.DoubleSide, toneMapped: false })
  );
  lpBanner.position.set(0, 7.85, -8.6);
  lpBanner.lookAt(0, 5.8, 28.6);
  group.add(lpBanner);

  const STAMP_MEMORIES = {
    whale_whisperer: {
      id: 'whale_whisperer',
      title: '★ WHALE WHISPERER',
      era: '1995 · SCUBA.WLD · DENNIS McKENZIE',
      memory: '“The ocean remembers you.”',
      accent: '#2cf0ff',
      border: '#ffcf56',
      portals: ['scuba'],
      action: 'Click to dive back beneath the surface →',
    },
    orb_keeper: {
      id: 'orb_keeper',
      title: '★ ORB KEEPER',
      era: '1997 · TEMPLE.WRL · DAVID R. NADEAU',
      memory: '“You awakened the temple.”',
      accent: '#ffcf56',
      border: '#2cf0ff',
      portals: ['temple'],
      action: 'Click to return to the Temple of the Orb →',
    },
    time_traveler: {
      id: 'time_traveler',
      title: '★ ONE TOUCH',
      era: '1992 · HANDSM.FIG · DAVE STAMPE',
      memory: '“A hand reached across time.”',
      accent: '#ff6ad5',
      border: '#ff47c2',
      portals: ['hand', 'room'],
      action: 'Click to return to The Museum in the Gap →',
    },
    midnight_maestro: {
      id: 'midnight_maestro',
      title: '★ MIDNIGHT MAESTRO',
      era: '1992–1997 · WING 2 · YOUR ENCORE',
      memory: '“You conducted the cathedral.”',
      accent: '#c084fc',
      border: '#ffcf56',
      portals: ['room', 'scuba'],
      action: 'Click to return to The Museum in the Gap →',
    },
  };

  let lastDiscoveredSet = new Set();
  let lastStampsSet = new Set();
  let focusedStampId = null;
  let memCardAlpha = 0;
  let gazeStampId = null;
  let gazeHold = 0;

  // 4 invisible raycast hit planes aligned to the 4 pill badges on lpBanner
  const passportTargets = [];
  const pillHitDefs = [
    { id: 'whale_whisperer', x: -4.36, w: 3.05 },
    { id: 'orb_keeper', x: -1.43, w: 2.53 },
    { id: 'time_traveler', x: 1.26, w: 2.53 },
    { id: 'midnight_maestro', x: 4.27, w: 3.19 },
  ];
  for (const ph of pillHitDefs) {
    const hit = new THREE.Mesh(
      new THREE.PlaneGeometry(ph.w, 0.65),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
    );
    hit.position.set(ph.x, -0.35, 0.08);
    hit.userData.passportStampId = ph.id;
    lpBanner.add(hit);
    passportTargets.push(hit);
  }

  // Large floating commemorative memory card hovering cleanly in open foreground
  const memCanvas = document.createElement('canvas');
  memCanvas.width = 1024;
  memCanvas.height = 320;
  const memCtx = memCanvas.getContext('2d');
  const memTex = new THREE.CanvasTexture(memCanvas);
  memTex.colorSpace = THREE.SRGBColorSpace;
  memTex.anisotropy = 16;
  const memCardMat = new THREE.MeshBasicMaterial({
    map: memTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const memCard = new THREE.Mesh(new THREE.PlaneGeometry(10.0, 3.05), memCardMat);
  memCard.position.set(0, 10.45, -7.2);
  memCard.lookAt(0, 5.8, 28.6);
  memCard.visible = false;
  group.add(memCard);
  passportTargets.push(memCard);

  // Luminous curved additive Bezier tether linking focused memory card to its primary portal!
  const tetherPts = new Array(33).fill(null).map(() => new THREE.Vector3());
  const tetherGeo = new THREE.BufferGeometry().setFromPoints(tetherPts);
  const tetherMat = new THREE.LineBasicMaterial({
    color: '#ff6ad5',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const tetherLine = new THREE.Line(tetherGeo, tetherMat);
  tetherLine.visible = false;
  group.add(tetherLine);

  function drawMemoryCard(meta) {
    memCtx.clearRect(0, 0, 1024, 320);
    memCtx.fillStyle = 'rgba(6, 10, 26, 0.94)';
    memCtx.fillRect(10, 10, 1004, 300);
    memCtx.strokeStyle = meta.border;
    memCtx.lineWidth = 8;
    memCtx.strokeRect(14, 14, 996, 292);
    memCtx.strokeStyle = meta.accent;
    memCtx.lineWidth = 2;
    memCtx.strokeRect(26, 26, 972, 268);
    memCtx.textAlign = 'center';
    memCtx.textBaseline = 'middle';
    memCtx.fillStyle = meta.accent;
    memCtx.font = 'bold 44px system-ui, sans-serif';
    memCtx.fillText(meta.title, 512, 70);
    memCtx.fillStyle = '#c4d0ff';
    memCtx.font = 'bold 28px system-ui, sans-serif';
    memCtx.fillText(meta.era, 512, 126);
    memCtx.fillStyle = '#f8fafc';
    memCtx.font = 'italic bold 48px system-ui, sans-serif';
    memCtx.fillText(meta.memory, 512, 196);
    memCtx.fillStyle = meta.border;
    memCtx.font = 'bold 26px system-ui, sans-serif';
    memCtx.fillText(meta.action, 512, 260);
    memTex.needsUpdate = true;
  }

  let activeCurve = null;
  const sparkCanvas = document.createElement('canvas');
  sparkCanvas.width = sparkCanvas.height = 64;
  const sctx = sparkCanvas.getContext('2d');
  const sg = sctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  sg.addColorStop(0.0, 'rgba(255,255,255,1.0)');
  sg.addColorStop(0.35, 'rgba(255,215,96,0.92)');
  sg.addColorStop(1.0, 'rgba(0,0,0,0)');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 64, 64);
  const sparkTex = new THREE.CanvasTexture(sparkCanvas);
  const homecomingSpark = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: sparkTex, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  homecomingSpark.scale.set(2.2, 2.2, 1);
  homecomingSpark.visible = false;
  group.add(homecomingSpark);

  const homecoming = { active: false, elapsed: 0, stampId: null };
  const dream = { active: false, elapsed: 0, idleSeconds: 0, nextAt: 8.0, stampId: null, lastStampId: null };

  function notifyUserActivity(isPassive = false) {
    dream.idleSeconds = 0;
    dream.nextAt = 8.0;
    if (dream.active) {
      dream.active = false;
      homecomingSpark.visible = false;
      archGroup.scale.setScalar(1.0);
      focusPassportStamp(null, true);
    }
    if (!isPassive && constellation.ceremonyActive) {
      cancelConstellationCeremony();
    }
  }

  function pickNextDreamStamp() {
    const earned = [...lastStampsSet].filter((id) => Boolean(STAMP_MEMORIES[id]));
    if (earned.length === 0) return null;
    if (earned.length === 1) return dream.lastStampId === earned[0] ? null : earned[0];
    const pool = earned.filter((id) => id !== dream.lastStampId);
    const nextIdx = Math.floor(dream.idleSeconds * 7.3) % pool.length;
    return pool[nextIdx] || pool[0];
  }

  function updateTetherToPortal(meta) {
    const pId = meta.portals[0];
    const card = portalCards.get(pId);
    if (!card || !card.pGroup) {
      tetherLine.visible = false;
      activeCurve = null;
      return;
    }
    group.updateMatrixWorld(true);
    const start = new THREE.Vector3(0, 8.95, -7.2);
    const end = new THREE.Vector3(0, 3.2, 0.25);
    card.pGroup.localToWorld(end);
    group.worldToLocal(end);
    const mid = start.clone().lerp(end, 0.5);
    mid.y = Math.max(start.y, end.y) + 0.6;
    activeCurve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const pts = activeCurve.getPoints(32);
    tetherGeo.setFromPoints(pts);
    tetherMat.color.set(meta.accent);
    tetherLine.visible = true;
  }

  function drawLivingPassport(discoveredSet, stampsSet) {
    const discCount = sortedExhibits.filter((e) => discoveredSet?.has(e.exhibitId)).length;
    const hasWhale = Boolean(stampsSet?.has('whale_whisperer'));
    const hasOrb = Boolean(stampsSet?.has('orb_keeper'));
    const hasTouch = Boolean(stampsSet?.has('time_traveler'));
    const hasMaestro = Boolean(stampsSet?.has('midnight_maestro'));
    lpCtx.clearRect(0, 0, 1024, 160);
    lpCtx.fillStyle = 'rgba(6, 10, 26, 0.92)';
    lpCtx.fillRect(6, 8, 1012, 144);
    lpCtx.strokeStyle = discCount >= portalCount ? '#ffcf56' : '#2cf0ff';
    lpCtx.lineWidth = 6;
    lpCtx.strokeRect(10, 12, 1004, 136);
    lpCtx.textAlign = 'center';
    lpCtx.textBaseline = 'middle';
    lpCtx.fillStyle = '#8ef0ff';
    lpCtx.font = 'bold 34px system-ui, sans-serif';
    lpCtx.fillText(`LIVING PASSPORT  ·  ${discCount} / ${portalCount} WORLDS`, 512, 50);

    const pills = [
      { id: 'whale_whisperer', label: hasWhale ? '★ WHALE WHISPERER' : '☆ WHALE WHISPERER', active: hasWhale, x: 146, w: 256, col: '#ffcf56' },
      { id: 'orb_keeper', label: hasOrb ? '★ ORB KEEPER' : '☆ ORB KEEPER', active: hasOrb, x: 392, w: 212, col: '#ffcf56' },
      { id: 'time_traveler', label: hasTouch ? '★ ONE TOUCH' : '☆ ONE TOUCH', active: hasTouch, x: 618, w: 212, col: '#ff6ad5' },
      { id: 'midnight_maestro', label: hasMaestro ? '★ MIDNIGHT MAESTRO' : '☆ MIDNIGHT MAESTRO', active: hasMaestro, x: 870, w: 268, col: '#c084fc' },
    ];
    for (const p of pills) {
      const isFoc = p.active && focusedStampId === p.id;
      lpCtx.fillStyle = isFoc ? 'rgba(48, 30, 74, 0.98)' : (p.active ? 'rgba(28, 22, 48, 0.95)' : 'rgba(18, 24, 38, 0.75)');
      lpCtx.fillRect(p.x - p.w / 2, 84, p.w, 48);
      lpCtx.strokeStyle = isFoc ? '#ffffff' : (p.active ? p.col : 'rgba(100,116,139,0.5)');
      lpCtx.lineWidth = isFoc ? 4 : (p.active ? 3 : 2);
      lpCtx.strokeRect(p.x - p.w / 2, 84, p.w, 48);
      let px = 21;
      lpCtx.font = `bold ${px}px system-ui, sans-serif`;
      while (px > 14 && lpCtx.measureText(p.label).width > p.w - 16) {
        px -= 1;
        lpCtx.font = `bold ${px}px system-ui, sans-serif`;
      }
      lpCtx.fillStyle = isFoc ? '#ffffff' : (p.active ? p.col : '#7c8ba1');
      lpCtx.fillText(p.label, p.x, 109);
    }
    lpTex.needsUpdate = true;
  }
  drawLivingPassport(new Set(), new Set());

  function focusPassportStamp(stampId, fromHomecoming = false) {
    if (stampId && journeyRecollect?.active) {
      cancelJourneyRecollection();
    }
    if (stampId && constellation.ceremonyActive) {
      cancelConstellationCeremony();
    }
    if (!fromHomecoming && homecoming.active && homecoming.stampId !== stampId) {
      homecoming.active = false;
      homecomingSpark.visible = false;
      archGroup.scale.setScalar(1);
    }
    if (!stampId || !STAMP_MEMORIES[stampId] || !lastStampsSet.has(stampId)) {
      if (focusedStampId !== null) {
        focusedStampId = null;
        memCard.userData.passportStampId = null;
        drawLivingPassport(lastDiscoveredSet, lastStampsSet);
      }
      return false;
    }
    if (focusedStampId === stampId) return true;
    focusedStampId = stampId;
    const meta = STAMP_MEMORIES[stampId];
    memCard.userData.passportStampId = stampId;
    drawMemoryCard(meta);
    updateTetherToPortal(meta);
    drawLivingPassport(lastDiscoveredSet, lastStampsSet);
    return true;
  }

  // Hub ambient & dramatic rim lights
  const hemi = new THREE.HemisphereLight('#78a6ff', '#26143b', 0.95);
  group.add(hemi);
  const key = new THREE.DirectionalLight('#ffffff', 1.35);
  key.position.set(6, 14, 10);
  group.add(key);
  const mag = new THREE.PointLight('#ff47c2', 3.2, 26, 1.4);
  mag.position.set(-8, 6, -4);
  group.add(mag);
  const cyn = new THREE.PointLight('#2cf0ff', 3.2, 26, 1.4);
  cyn.position.set(8, 6, -4);
  group.add(cyn);

  const gazeRay = new THREE.Raycaster();
  const gazeCenter = new THREE.Vector2(0, 0);

  // --- Sprint 19 Contemporary Commissions (strictly separated under commissions/festival-hub/) ---
  let astrolabeLoaded = false;
  let astrolabePivot = null;
  let curatorLoaded = false;
  let curatorMixer = null;
  let curatorActions = {};
  let curatorAction = 'idle';
  let curatorClips = [];

  function playCuratorAction(name = 'idle') {
    const target = curatorActions[name];
    if (!target || !curatorMixer) return false;
    if (curatorAction === name && name === 'idle') return true;
    const prev = curatorActions[curatorAction];
    if (prev && prev !== target) prev.fadeOut(0.32);
    target.reset().setEffectiveWeight(1.0).fadeIn(0.28).play();
    curatorAction = name;
    return true;
  }

  // Soft commission gallery lighting (warm key + cool cyan rim)
  const astroLightWarm = new THREE.PointLight('#ffdca0', 2.6, 8.5, 1.5);
  astroLightWarm.position.set(0, 1.85, -0.5);
  group.add(astroLightWarm);
  const astroLightRim = new THREE.PointLight('#5ef6ff', 1.6, 7.5, 1.5);
  astroLightRim.position.set(0, 1.5, -3.6);
  group.add(astroLightRim);
  const astroBackWarm = new THREE.PointLight('#ffd27d', 3.4, 8.5, 1.4);
  astroBackWarm.position.set(0, 2.35, -3.9);
  group.add(astroBackWarm);

  // Subtle radial contact shadows beneath Astrolabe & Curator (Astra #19 polish)
  const shCanvas = document.createElement('canvas');
  shCanvas.width = shCanvas.height = 128;
  const shCtx = shCanvas.getContext('2d');
  const shGrad = shCtx.createRadialGradient(64, 64, 8, 64, 64, 62);
  shGrad.addColorStop(0.0, 'rgba(0, 0, 0, 0.72)');
  shGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.34)');
  shGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
  shCtx.fillStyle = shGrad;
  shCtx.fillRect(0, 0, 128, 128);
  const contactTex = new THREE.CanvasTexture(shCanvas);
  const mkContactShadow = (x, z, radius) => {
    const m = new THREE.Mesh(
      new THREE.CircleGeometry(radius, 36),
      new THREE.MeshBasicMaterial({ map: contactTex, transparent: true, depthWrite: false })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.015, z);
    group.add(m);
  };
  mkContactShadow(0, -2.2, 1.65);
  mkContactShadow(6.6, 2.2, 1.15);

  const curatorKey = new THREE.PointLight('#fff4df', 3.4, 9.5, 1.4);
  curatorKey.position.set(5.4, 2.7, 4.3);
  group.add(curatorKey);
  const curatorRim = new THREE.PointLight('#38e8ff', 1.8, 7.5, 1.5);
  curatorRim.position.set(7.9, 2.2, 0.7);
  group.add(curatorRim);

  // Low Museum Curator plaque
  const curPlaqueCanvas = document.createElement('canvas');
  curPlaqueCanvas.width = 512;
  curPlaqueCanvas.height = 160;
  const cpCtx = curPlaqueCanvas.getContext('2d');
  cpCtx.fillStyle = 'rgba(8, 12, 26, 0.92)';
  cpCtx.fillRect(6, 6, 500, 148);
  cpCtx.strokeStyle = '#ffcf56';
  cpCtx.lineWidth = 5;
  cpCtx.strokeRect(8, 8, 496, 144);
  cpCtx.textAlign = 'center';
  cpCtx.textBaseline = 'middle';
  cpCtx.fillStyle = '#ffcf56';
  cpCtx.font = 'bold 24px system-ui, sans-serif';
  cpCtx.fillText('CONTEMPORARY COMMISSION', 256, 48);
  cpCtx.fillStyle = '#f8fafc';
  cpCtx.font = 'bold 34px system-ui, sans-serif';
  cpCtx.fillText('MUSEUM CURATOR', 256, 94);
  cpCtx.fillStyle = '#8ef0ff';
  cpCtx.font = 'bold 23px system-ui, sans-serif';
  cpCtx.fillText('Click to greet · Meshy 7.5 + Mixamo', 256, 130);
  const curPlaqueTex = new THREE.CanvasTexture(curPlaqueCanvas);
  curPlaqueTex.colorSpace = THREE.SRGBColorSpace;
  curPlaqueTex.anisotropy = 8;
  const curPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.46),
    new THREE.MeshBasicMaterial({ map: curPlaqueTex, side: THREE.DoubleSide })
  );
  curPlaque.position.set(6.6, 0.20, 3.55);
  curPlaque.rotation.x = -0.78;
  curPlaque.userData.hubCommissionId = 'curator';
  group.add(curPlaque);
  hubCommissionTargets.push(curPlaque);

  // Low Astrolabe plaque
  const astPlaqueCanvas = document.createElement('canvas');
  astPlaqueCanvas.width = 512;
  astPlaqueCanvas.height = 140;
  const apCtx = astPlaqueCanvas.getContext('2d');
  apCtx.fillStyle = 'rgba(8, 12, 26, 0.90)';
  apCtx.fillRect(6, 6, 500, 128);
  apCtx.strokeStyle = '#5ef6ff';
  apCtx.lineWidth = 4;
  apCtx.strokeRect(8, 8, 496, 124);
  apCtx.textAlign = 'center';
  apCtx.textBaseline = 'middle';
  apCtx.fillStyle = '#ffcf56';
  apCtx.font = 'bold 21px system-ui, sans-serif';
  apCtx.fillText('CONTEMPORARY COMMISSION', 256, 42);
  apCtx.fillStyle = '#f8fafc';
  apCtx.font = 'bold 31px system-ui, sans-serif';
  apCtx.fillText('ARCHIVAL ASTROLABE', 256, 86);
  apCtx.fillStyle = '#8ef0ff';
  apCtx.font = 'bold 21px system-ui, sans-serif';
  apCtx.fillText('Centerpiece · Meshy 7.5 2K PBR', 256, 114);
  const astPlaqueTex = new THREE.CanvasTexture(astPlaqueCanvas);
  astPlaqueTex.colorSpace = THREE.SRGBColorSpace;
  astPlaqueTex.anisotropy = 8;
  const astPlaque = new THREE.Mesh(
    new THREE.PlaneGeometry(1.75, 0.48),
    new THREE.MeshBasicMaterial({ map: astPlaqueTex, side: THREE.DoubleSide })
  );
  astPlaque.position.set(0, 0.28, -0.72);
  astPlaque.rotation.x = -0.52;
  astPlaque.userData.hubCommissionId = 'astrolabe';
  group.add(astPlaque);
  hubCommissionTargets.push(astPlaque);

  // Load Astrolabe Centerpiece asynchronously (never blocks boot!)
  gltfLoader.loadAsync(assetUrl('commissions/festival-hub/runtime/hub-astrolabe-centerpiece.glb')).then((gltf) => {
    const model = gltf.scene;
    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const scale = 2.75 / Math.max(size.y, 0.01);
    model.scale.setScalar(scale);
    model.updateMatrixWorld(true);
    const box2 = new THREE.Box3().setFromObject(model);
    const center = box2.getCenter(new THREE.Vector3());
    model.position.set(-center.x, -box2.min.y + 0.02, -center.z);
    model.traverse((o) => {
      if (o.isMesh) {
        o.userData.hubCommissionId = 'astrolabe';
        hubCommissionTargets.push(o);
        if (o.material) {
          o.material.envMap = envMap || null;
          o.material.envMapIntensity = 1.25;
          o.material.needsUpdate = true;
        }
      }
    });
    astrolabePivot = new THREE.Group();
    astrolabePivot.position.set(0, 0, -2.2);
    astrolabePivot.add(model);
    group.add(astrolabePivot);
    astrolabeLoaded = true;
  }).catch((err) => console.warn('Hub Astrolabe commission skipped:', err));

  // Load Rigged & Animated Museum Curator Automaton (Idle, Big_Wave_Hello, Formal_Bow)
  Promise.all([
    gltfLoader.loadAsync(assetUrl('commissions/festival-hub/runtime/curator-idle.glb')),
    gltfLoader.loadAsync(assetUrl('commissions/festival-hub/runtime/curator-wave.glb')),
    gltfLoader.loadAsync(assetUrl('commissions/festival-hub/runtime/curator-bow.glb')),
  ]).then(([idleGltf, waveGltf, bowGltf]) => {
    const model = idleGltf.scene;
    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const scale = 2.25 / Math.max(size.y, 0.01);
    model.scale.setScalar(scale);
    model.updateMatrixWorld(true);
    const box2 = new THREE.Box3().setFromObject(model);
    const center = box2.getCenter(new THREE.Vector3());
    model.position.set(-center.x, -box2.min.y, -center.z);
    model.traverse((o) => {
      if (o.isMesh) {
        o.frustumCulled = false;
        o.userData.hubCommissionId = 'curator';
        if (o.material) {
          o.material.envMap = envMap || null;
          o.material.envMapIntensity = 1.2;
          o.material.needsUpdate = true;
        }
      }
    });
    const curatorGroup = new THREE.Group();
    curatorGroup.position.set(6.6, 0, 2.2);
    curatorGroup.lookAt(0.8, 0, 18.0);
    curatorGroup.add(model);

    // Generous invisible hitbox cylinder so raycast click always hits cleanly mid-animation
    const hitMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.72, 2.3, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    hitMesh.position.y = 1.15;
    hitMesh.userData.hubCommissionId = 'curator';
    curatorGroup.add(hitMesh);
    hubCommissionTargets.push(hitMesh);

    group.add(curatorGroup);

    curatorMixer = new THREE.AnimationMixer(model);
    const idleClip = idleGltf.animations[0];
    const waveClip = waveGltf.animations[0];
    const bowClip = bowGltf.animations[0];
    if (idleClip) {
      curatorActions.idle = curatorMixer.clipAction(idleClip);
      curatorActions.idle.setLoop(THREE.LoopRepeat, Infinity);
      curatorActions.idle.play();
      curatorClips.push(idleClip.name || 'Idle');
    }
    if (waveClip) {
      curatorActions.wave = curatorMixer.clipAction(waveClip);
      curatorActions.wave.setLoop(THREE.LoopOnce, 1);
      curatorActions.wave.clampWhenFinished = false;
      curatorClips.push(waveClip.name || 'Big_Wave_Hello');
    }
    if (bowClip) {
      curatorActions.bow = curatorMixer.clipAction(bowClip);
      curatorActions.bow.setLoop(THREE.LoopOnce, 1);
      curatorActions.bow.clampWhenFinished = false;
      curatorClips.push(bowClip.name || 'Formal_Bow');
    }
    curatorMixer.addEventListener('finished', (e) => {
      if (e.action !== curatorActions.idle && e.action === curatorActions[curatorAction]) {
        playCuratorAction('idle');
      }
    });
    curatorLoaded = true;
  }).catch((err) => console.warn('Hub Curator commission skipped:', err));

  // --- Sprint 19: The Constellation of Memory (0 cr, Astra #18) ---
  const constellationGroup = new THREE.Group();
  constellationGroup.name = 'ConstellationOfMemory';
  group.add(constellationGroup);
  const starTex = makeSoftMoteTexture();

  function buildConstellationMotif(centerVec, ptsLocal, edges, colorHex, starSize = 0.42) {
    const g = new THREE.Group();
    g.position.copy(centerVec);
    const pArr = new Float32Array(ptsLocal.length * 3);
    ptsLocal.forEach((p, i) => {
      pArr[i * 3] = p[0];
      pArr[i * 3 + 1] = p[1];
      pArr[i * 3 + 2] = p[2];
    });
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pArr, 3));
    const pMat = new THREE.PointsMaterial({
      map: starTex,
      color: colorHex,
      size: starSize,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    g.add(new THREE.Points(pGeo, pMat));

    const lArr = [];
    for (const [a, b] of edges) {
      lArr.push(...ptsLocal[a], ...ptsLocal[b]);
    }
    const lGeo = new THREE.BufferGeometry();
    lGeo.setAttribute('position', new THREE.Float32BufferAttribute(lArr, 3));
    const lMat = new THREE.LineBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    g.add(new THREE.LineSegments(lGeo, lMat));
    constellationGroup.add(g);
    return { g, pMat, lMat };
  }

  const whaleCenter = new THREE.Vector3(-10.8, 10.6, -10.5);
  const handCenter = new THREE.Vector3(0.0, 12.6, -10.5);
  const orbCenter = new THREE.Vector3(10.8, 10.6, -10.5);

  const whaleMotif = buildConstellationMotif(
    whaleCenter,
    [
      [-2.1, 0.7, 0], [-1.5, 0.1, 0], [-2.2, -0.5, 0], // tail fluke
      [-1.0, 0.25, 0], [-0.1, 0.85, 0], [1.1, 0.9, 0], [2.1, 0.2, 0], // dorsal arch
      [1.7, -0.45, 0], [0.5, -0.55, 0], [-0.6, -0.3, 0], // belly
      [0.35, -1.05, 0], [0.75, -0.5, 0], // pectoral fin
      [2.55, 0.55, 0], [2.85, 0.2, 0], [2.55, -0.15, 0], // sonar arc
    ],
    [[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,3],[8,10],[10,11],[12,13],[13,14]],
    '#38f6ff',
    0.78
  );

  const handMotif = buildConstellationMotif(
    handCenter,
    [
      [-0.5, -1.0, 0], [0.5, -1.0, 0], [0.7, -0.2, 0], [0.0, 0.0, 0], [-0.7, -0.2, 0], // wrist & palm
      [-1.25, 0.45, 0], // thumb tip
      [-0.65, 1.15, 0], // index tip
      [0.0, 1.38, 0], // middle tip
      [0.62, 1.12, 0], // ring tip
      [1.12, 0.65, 0], // pinky tip
    ],
    [[0,1],[1,2],[2,3],[3,4],[4,0],[4,5],[4,6],[3,7],[2,8],[2,9]],
    '#ff7ae0',
    0.76
  );

  const orbPts = [[0, 0, 0]];
  const orbEdges = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    orbPts.push([Math.cos(a) * 1.15, Math.sin(a) * 1.15, 0]);
    orbEdges.push([i + 1, ((i + 1) % 8) + 1]);
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    orbPts.push([Math.cos(a) * 1.75, Math.sin(a) * 0.85, 0.15]);
    orbEdges.push([i + 9, ((i + 1) % 8) + 9]);
  }
  const orbMotif = buildConstellationMotif(orbCenter, orbPts, orbEdges, '#ffcf56', 0.76);

  // Golden ley-lines linking Whale <-> Hand <-> Orb across the upper vault
  const leyMat = new THREE.LineBasicMaterial({
    color: '#ffcf56',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const leyCurveL = new THREE.QuadraticBezierCurve3(whaleCenter, new THREE.Vector3(-5.4, 12.8, -11.2), handCenter);
  const leyCurveR = new THREE.QuadraticBezierCurve3(handCenter, new THREE.Vector3(5.4, 12.8, -11.2), orbCenter);
  const leyLineL = new THREE.Line(new THREE.BufferGeometry().setFromPoints(leyCurveL.getPoints(24)), leyMat);
  const leyLineR = new THREE.Line(new THREE.BufferGeometry().setFromPoints(leyCurveR.getPoints(24)), leyMat);
  constellationGroup.add(leyLineL, leyLineR);

  // 3 Portal-to-Constellation luminous trails & traveling comet sprites
  const trailDefs = [
    { portalId: 'scuba', target: whaleCenter, color: '#2cf0ff' },
    { portalId: 'hand', target: handCenter, color: '#ff6ad5' },
    { portalId: 'temple', target: orbCenter, color: '#ffcf56' },
  ];
  const constellationTrails = [];
  group.updateMatrixWorld(true);
  for (const td of trailDefs) {
    const card = portalCards.get(td.portalId);
    const start = new THREE.Vector3(0, 3.2, 0.25);
    if (card?.pGroup) {
      card.pGroup.localToWorld(start);
      group.worldToLocal(start);
    }
    const mid = start.clone().lerp(td.target, 0.5);
    mid.y = Math.max(start.y, td.target.y) + 1.8;
    const curve = new THREE.QuadraticBezierCurve3(start, mid, td.target);
    const mat = new THREE.LineBasicMaterial({
      color: td.color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(28)), mat);
    constellationGroup.add(line);
    const comet = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: sparkTex,
        color: td.color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    comet.scale.set(2.4, 2.4, 1);
    comet.visible = false;
    constellationGroup.add(comet);
    constellationTrails.push({ portalId: td.portalId, curve, mat, comet });
  }

  // Sprint 25: "The Maestro's Constellation" — visitor's persisted Encore melody written across the Hub sky!
  const MAESTRO_META = {
    leviathan: { color: '#2cf0ff', row: 0, hz: 293.66 },
    first_body: { color: '#c084fc', row: 1, hz: 392.00 },
    sunday_machine: { color: '#ffcf56', row: 2, hz: 440.00 },
    heartbeat: { color: '#ff47c2', row: 3, hz: 523.25 },
  };
  const maestroGroup = new THREE.Group();
  maestroGroup.name = 'MaestrosConstellation';
  maestroGroup.visible = false;
  group.add(maestroGroup);

  const maestroStarsGroup = new THREE.Group();
  maestroGroup.add(maestroStarsGroup);

  const mCapCanvas = document.createElement('canvas');
  mCapCanvas.width = 1024;
  mCapCanvas.height = 112;
  const mCapCtx = mCapCanvas.getContext('2d');
  const mCapTex = new THREE.CanvasTexture(mCapCanvas);
  mCapTex.colorSpace = THREE.SRGBColorSpace;
  mCapTex.anisotropy = 8;
  const mCapMat = new THREE.MeshBasicMaterial({
    map: mCapTex,
    transparent: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const mCapBanner = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 1.28), mCapMat);
  mCapBanner.position.set(0, 6.08, -8.4);
  mCapBanner.lookAt(0, 5.8, 28.6);
  mCapBanner.userData.hubCommissionId = 'maestro_constellation';
  maestroGroup.add(mCapBanner);

  const mHitPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(17.5, 4.6),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
  );
  mHitPlane.position.set(0, 13.6, -4.6);
  mHitPlane.userData.hubCommissionId = 'maestro_constellation';
  maestroGroup.add(mHitPlane);

  const mSpark = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: sparkTex,
      color: '#ffdf7e',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  mSpark.scale.set(2.2, 2.2, 1);
  mSpark.visible = false;
  maestroGroup.add(mSpark);

  const maestro = {
    song: [],
    stars: [],
    melodyLine: null,
    active: false,
    elapsed: 0,
    duration: 8.2,
    replayIdx: 0,
    replayedNotes: 0,
    replaysCompleted: 0,
  };

  function paintMaestroCaption(playing, count) {
    mCapCtx.clearRect(0, 0, 1024, 112);
    mCapCtx.fillStyle = 'rgba(8, 10, 26, 0.98)';
    mCapCtx.fillRect(6, 6, 1012, 100);
    mCapCtx.strokeStyle = playing ? '#ffcf56' : '#c084fc';
    mCapCtx.lineWidth = 6;
    mCapCtx.strokeRect(9, 9, 1006, 94);
    mCapCtx.textAlign = 'center';
    mCapCtx.textBaseline = 'middle';
    mCapCtx.fillStyle = playing ? '#ffcf56' : '#f0e8ff';
    mCapCtx.font = 'bold 34px system-ui, sans-serif';
    mCapCtx.fillText(
      playing
        ? `♪ CONDUCTING YOUR ${count}-NOTE ENCORE CONSTELLATION ♪`
        : `★ MAESTRO'S CONSTELLATION · ${count} NOTES · J TO DUET`,
      512,
      56
    );
    mCapTex.needsUpdate = true;
  }

  function syncMaestroSong(notes) {
    const clean = Array.isArray(notes)
      ? notes
          .filter((n) => n && MAESTRO_META[n.key] && Number.isFinite(Number(n.t)))
          .map((n) => ({ key: n.key, t: Math.max(0, Math.min(8.0, Number(n.t))) }))
          .sort((a, b) => a.t - b.t)
          .slice(0, 32)
      : [];
    maestro.song = clean;
    maestro.active = false;
    maestro.elapsed = 0;
    maestro.replayIdx = 0;
    maestro.replayedNotes = 0;
    mSpark.visible = false;
    while (maestroStarsGroup.children.length > 0) {
      const child = maestroStarsGroup.children[0];
      if (child.geometry && !child.isSprite) child.geometry.dispose();
      if (child.material && child.material.dispose) child.material.dispose(); // preserves shared sparkTex!
      maestroStarsGroup.remove(child);
    }
    maestro.stars = [];
    maestro.melodyLine = null;
    if (clean.length === 0) {
      maestroGroup.visible = false;
      return;
    }
    const pts = [];
    clean.forEach((n, idx) => {
      const meta = MAESTRO_META[n.key];
      const u = clean.length === 1 ? 0.5 : (n.t / 8.0);
      const sx = -7.2 + u * 14.4;
      const sy = 12.6 + meta.row * 0.72 + Math.sin(u * Math.PI) * 0.65;
      const sz = -4.8 + Math.sin(u * Math.PI) * 0.55;
      const pos = new THREE.Vector3(sx, sy, sz);
      pts.push(pos);
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: sparkTex,
          color: meta.color,
          transparent: true,
          opacity: 0.78,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      halo.position.copy(pos);
      halo.scale.set(1.5, 1.5, 1);
      maestroStarsGroup.add(halo);
      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.18, 0),
        new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.92, toneMapped: false })
      );
      core.position.copy(pos);
      maestroStarsGroup.add(core);
      maestro.stars.push({ key: n.key, t: n.t, pos, halo, core, flare: 0, meta, idx });
    });
    if (pts.length >= 2) {
      const lm = new THREE.LineBasicMaterial({
        color: '#c084fc',
        transparent: true,
        opacity: 0.45,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lm);
      maestroStarsGroup.add(line);
      maestro.melodyLine = { line, mat: lm, pts };
    }
    paintMaestroCaption(false, clean.length);
    maestroGroup.visible = true;
  }

  function triggerMaestroReplay() {
    if (maestro.song.length === 0) return false;
    if (journeyRecollect.active) cancelJourneyRecollection();
    if (eternalEncore.phase !== 'idle') cancelEternalEncore();
    if (symphony.phase !== 'idle') cancelSymphonyOfThirty();
    if (livingScore.replaying) cancelLivingScoreReplay();
    if (conductor.phase !== 'idle') cancelPortalConductor();
    if (orchestra.active) cancelPortalOrchestra();
    if (duet.phase !== 'idle') {
      cancelCuratorsDuet(true);
      clearDuetDynamic();
      curatorDuetGroup.visible = false;
    }
    dream.idleSeconds = 0;
    dream.active = false;
    maestro.active = true;
    maestro.elapsed = 0;
    maestro.replayIdx = 0;
    maestro.replayedNotes = 0;
    for (const s of maestro.stars) s.flare = 0;
    paintMaestroCaption(true, maestro.song.length);
    if (curatorLoaded) playCuratorAction('wave');
    return true;
  }

  function getMaestroConstellationState() {
    return {
      visible: maestroGroup.visible,
      starCount: maestro.stars.length,
      active: maestro.active,
      elapsed: Number(maestro.elapsed.toFixed(3)),
      replayedNotes: maestro.replayedNotes,
      replaysCompleted: maestro.replaysCompleted,
      curatorAction,
    };
  }

  // Sprint 26: "The Curator's Duet" — golden answering constellation + live 1–4 call-and-response (0 cr!)
  const DUET_ORDER = ['leviathan', 'first_body', 'sunday_machine', 'heartbeat'];
  const curatorDuetGroup = new THREE.Group();
  curatorDuetGroup.name = 'CuratorsDuetConstellation';
  curatorDuetGroup.visible = false;
  group.add(curatorDuetGroup);

  const duetDynamicGroup = new THREE.Group();
  curatorDuetGroup.add(duetDynamicGroup);

  const duetSpark = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: sparkTex,
      color: '#ffe38a',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  duetSpark.scale.set(2.3, 2.3, 1);
  duetSpark.visible = false;
  curatorDuetGroup.add(duetSpark);

  const duet = {
    phase: 'idle', // 'idle' | 'curator_answering' | 'visitor_turn' | 'intertwined'
    elapsed: 0,
    curatorStars: [],
    visitorStars: [],
    bridges: [],
    curatorLine: null,
    answerIdx: 0,
    curatorNotesPlayed: 0,
    visitorNotes: [],
    duetsCompleted: 0,
    ringBoost: 0,
  };

  function clearDuetDynamic() {
    while (duetDynamicGroup.children.length > 0) {
      const ch = duetDynamicGroup.children[0];
      if (ch.geometry && !ch.isSprite) ch.geometry.dispose();
      if (ch.material && ch.material.dispose) ch.material.dispose(); // preserves shared sparkTex!
      duetDynamicGroup.remove(ch);
    }
    duet.curatorStars = [];
    duet.visitorStars = [];
    duet.bridges = [];
    duet.curatorLine = null;
    duetSpark.visible = false;
  }

  function paintDuetBanner(line, accent = '#ffcf56') {
    mCapCtx.clearRect(0, 0, 1024, 112);
    mCapCtx.fillStyle = 'rgba(8, 10, 26, 0.98)';
    mCapCtx.fillRect(6, 6, 1012, 100);
    mCapCtx.strokeStyle = accent;
    mCapCtx.lineWidth = 6;
    mCapCtx.strokeRect(9, 9, 1006, 94);
    mCapCtx.textAlign = 'center';
    mCapCtx.textBaseline = 'middle';
    mCapCtx.fillStyle = accent;
    mCapCtx.font = 'bold 36px system-ui, sans-serif';
    mCapCtx.fillText(line, 512, 56);
    mCapTex.needsUpdate = true;
  }

  function spawnDuetStar(pos, color, size = 1.65) {
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: sparkTex,
        color,
        transparent: true,
        opacity: 0.92,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    halo.position.copy(pos);
    halo.scale.set(size, size, 1);
    duetDynamicGroup.add(halo);
    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16, 0),
      new THREE.MeshBasicMaterial({ color: '#fff8df', transparent: true, opacity: 0.95, toneMapped: false })
    );
    core.position.copy(pos);
    duetDynamicGroup.add(core);
    return { pos: pos.clone(), halo, core, flare: 1.0 };
  }

  function triggerCuratorsDuet() {
    if (maestro.stars.length === 0 || duet.phase !== 'idle') return false;
    if (journeyRecollect.active) cancelJourneyRecollection();
    if (eternalEncore.phase !== 'idle') cancelEternalEncore();
    if (symphony.phase !== 'idle') cancelSymphonyOfThirty();
    if (livingScore.replaying) cancelLivingScoreReplay();
    if (conductor.phase !== 'idle') cancelPortalConductor();
    if (orchestra.active) cancelPortalOrchestra();
    dream.idleSeconds = 0;
    dream.active = false;
    maestro.active = false;
    mSpark.visible = false;
    clearDuetDynamic();
    duet.phase = 'curator_answering';
    duet.elapsed = 0;
    duet.answerIdx = 0;
    duet.curatorNotesPlayed = 0;
    duet.visitorNotes = [];
    duet.ringBoost = 0;

    // Build a 4-note golden counterpoint constellation mirroring the visitor's untouched melody!
    const ansCount = Math.min(4, Math.max(2, maestro.stars.length));
    const pts = [];
    for (let i = 0; i < ansCount; i++) {
      const src = maestro.stars[Math.min(maestro.stars.length - 1, i)];
      const ansRow = (src.meta.row + 1) % 4;
      const u = ansCount === 1 ? 0.5 : i / (ansCount - 1);
      const gx = 6.2 - u * 12.4;
      const gy = 11.95 + ansRow * 0.52 + Math.cos(u * Math.PI) * 0.42;
      const gz = -4.35;
      const p = new THREE.Vector3(gx, gy, gz);
      pts.push(p);
      const st = spawnDuetStar(p, '#ffcf56', 1.25);
      st.flare = 0;
      st.halo.material.opacity = 0.25;
      st.t = 0.35 + i * 0.90;
      st.hz = src.meta.hz * 1.498;
      st.key = DUET_ORDER[ansRow];
      duet.curatorStars.push(st);
    }
    if (pts.length >= 2) {
      const mat = new THREE.LineBasicMaterial({
        color: '#ffcf56',
        transparent: true,
        opacity: 0.28,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
      duetDynamicGroup.add(line);
      duet.curatorLine = { line, mat };
    }
    curatorDuetGroup.visible = true;
    paintDuetBanner('♪ CURATOR ANSWERS · GOLDEN COUNTERPOINT ♪', '#ffcf56');
    if (curatorLoaded) playCuratorAction('wave');
    return true;
  }

  function playDuetNote(keyOrIndex) {
    if (duet.phase !== 'visitor_turn') return { accepted: false, reason: 'not_visitor_turn' };
    let key = null;
    if (typeof keyOrIndex === 'number') key = DUET_ORDER[keyOrIndex - 1] || null;
    else if (MAESTRO_META[keyOrIndex]) key = keyOrIndex;
    if (!key) return { accepted: false, reason: 'unknown_note' };
    if (duet.visitorNotes.length >= 12) return { accepted: false, reason: 'cap_reached' };
    const meta = MAESTRO_META[key];
    const idx = duet.visitorNotes.length;
    const vx = -6.0 + idx * 1.09; // cleanly spaces all 12 replies with zero overlap!
    const vy = 12.85 + meta.row * 0.45;
    const vz = -4.1;
    const star = spawnDuetStar(new THREE.Vector3(vx, vy, vz), meta.color, 1.95);
    duet.visitorStars.push(star);
    duet.visitorNotes.push({ key, t: Number(duet.elapsed.toFixed(3)) });
    onMaestroNoteCallback?.({
      key,
      hz: meta.hz,
      harmonicHz: meta.hz * 1.498,
      position: [vx, vy, vz],
    });
    paintDuetBanner(`♪ YOUR REPLY (${duet.visitorNotes.length}) · KEEP PLAYING 1–4 ♪`, meta.color);
    return { accepted: true, key, count: duet.visitorNotes.length };
  }

  function beginDuetIntertwine() {
    duet.phase = 'intertwined';
    duet.elapsed = 0;
    // Weave golden/violet bridge filaments linking untouched Maestro stars <-> Curator golden stars!
    const pairs = Math.min(maestro.stars.length, duet.curatorStars.length);
    for (let i = 0; i < pairs; i++) {
      const a = maestro.stars[i].pos;
      const b = duet.curatorStars[i].pos;
      const mid = a.clone().lerp(b, 0.5);
      mid.y += (i % 2 === 0 ? 0.55 : -0.45);
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      const bm = new THREE.LineBasicMaterial({
        color: i % 2 === 0 ? '#ffcf56' : '#c084fc',
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(20)), bm);
      duetDynamicGroup.add(line);
      duet.bridges.push({ line, mat: bm });
    }
    paintDuetBanner('★ DUET IN HARMONY · 1992 – 2026 INTERTWINED ★', '#ffcf56');
    if (curatorLoaded) playCuratorAction('bow');
  }

  function cancelCuratorsDuet(hideGroup = true) {
    duet.phase = 'idle';
    duet.elapsed = 0;
    duet.ringBoost = 0;
    duetSpark.visible = false;
    if (hideGroup) {
      clearDuetDynamic();
      curatorDuetGroup.visible = false;
    }
    if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
  }

  function getCuratorsDuetState() {
    return {
      phase: duet.phase,
      elapsed: Number(duet.elapsed.toFixed(3)),
      curatorNotesPlayed: duet.curatorNotesPlayed,
      visitorNoteCount: duet.visitorNotes.length,
      bridgeCount: duet.bridges.length,
      duetsCompleted: duet.duetsCompleted,
      maestroStarCount: maestro.stars.length,
      ringScale: Number(archGroup.scale.x.toFixed(4)),
      curatorAction,
    };
  }

  // Sprint 27: "The Portal Orchestra" — conduct all 13 portals as spatial instruments (0 cr!)
  const ORCH_NOTES = [261.63, 293.66, 329.63, 369.99, 392.00, 440.00, 493.88, 523.25, 587.33, 659.25, 739.99, 783.99, 880.00];
  const orchGroup = new THREE.Group();
  orchGroup.name = 'PortalOrchestraGroup';
  orchGroup.visible = false;
  group.add(orchGroup);

  const orchSpark = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: sparkTex,
      color: '#ffffff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  orchSpark.scale.set(2.8, 2.8, 1);
  orchSpark.visible = false;
  orchGroup.add(orchSpark);

  const orchRibbonGroup = new THREE.Group();
  orchGroup.add(orchRibbonGroup);

  const orchestra = {
    active: false,
    phase: 'idle', // 'idle' | 'wave' | 'curtain_call'
    elapsed: 0,
    duration: 12.0,
    nextIdx: 0,
    litPortals: new Set(),
    pulses: new Map(),
    portalOrder: [],
    portalPositions: [],
    ribbonMat: null,
    curtainBowFired: false,
    curtainChordFired: false,
    orchestrasCompleted: 0,
    ringBoost: 0,
    hadMaestroVisible: false,
  };

  function clearOrchRibbon() {
    while (orchRibbonGroup.children.length > 0) {
      const ch = orchRibbonGroup.children[0];
      if (ch.geometry) ch.geometry.dispose();
      if (ch.material && ch.material.dispose) ch.material.dispose();
      orchRibbonGroup.remove(ch);
    }
    orchestra.ribbonMat = null;
  }

  function restoreAllPortals() {
    for (const card of portalCards.values()) {
      const disc = Boolean(lastDiscoveredSet.has(card.id));
      card.archMat.color.set(disc ? '#3ce5a4' : card.accent);
      card.arch.scale.setScalar(1.0);
      card.pFill.color.set(card.accent);
      card.pFill.intensity = 1.65;
    }
    clearOrchRibbon();
    orchSpark.visible = false;
    orchGroup.visible = false;
  }

  function paintOrchBanner(line, accent = '#2cf0ff') {
    mCapCtx.clearRect(0, 0, 1024, 112);
    mCapCtx.fillStyle = 'rgba(8, 10, 26, 0.98)';
    mCapCtx.fillRect(6, 6, 1012, 100);
    mCapCtx.strokeStyle = accent;
    mCapCtx.lineWidth = 6;
    mCapCtx.strokeRect(9, 9, 1006, 94);
    mCapCtx.textAlign = 'center';
    mCapCtx.textBaseline = 'middle';
    mCapCtx.fillStyle = accent;
    mCapCtx.font = 'bold 34px system-ui, sans-serif';
    mCapCtx.fillText(line, 512, 56);
    mCapTex.needsUpdate = true;
  }

  function triggerPortalOrchestra() {
    if (orchestra.active || sortedExhibits.length === 0) return false;
    if (journeyRecollect.active) cancelJourneyRecollection();
    if (eternalEncore.phase !== 'idle') cancelEternalEncore();
    if (symphony.phase !== 'idle') cancelSymphonyOfThirty();
    if (livingScore.replaying) cancelLivingScoreReplay();
    if (conductor.phase !== 'idle') cancelPortalConductor();
    dream.idleSeconds = 0;
    dream.active = false;
    maestro.active = false;
    mSpark.visible = false;
    if (duet.phase !== 'idle') cancelCuratorsDuet(true);
    restoreAllPortals();

    orchestra.portalOrder = sortedExhibits.map((e) => e.exhibitId).filter((id) => portalCards.has(id));
    orchestra.portalPositions = orchestra.portalOrder.map((id) => {
      const c = portalCards.get(id);
      const p = new THREE.Vector3(0, 4.1, 0);
      c.pGroup.localToWorld(p);
      group.worldToLocal(p);
      return p;
    });
    if (orchestra.portalPositions.length >= 2) {
      const curve = new THREE.CatmullRomCurve3(orchestra.portalPositions);
      const rMat = new THREE.MeshBasicMaterial({
        color: '#2cf0ff',
        transparent: true,
        opacity: 0.62,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      const rMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 96, 0.085, 8, false), rMat);
      orchRibbonGroup.add(rMesh);
      orchestra.ribbonMat = rMat;
    }

    orchestra.active = true;
    orchestra.phase = 'wave';
    orchestra.elapsed = 0;
    orchestra.nextIdx = 0;
    orchestra.litPortals.clear();
    orchestra.pulses.clear();
    orchestra.curtainBowFired = false;
    orchestra.curtainChordFired = false;
    orchestra.ringBoost = 0;
    orchestra.hadMaestroVisible = maestroGroup.visible;
    maestroGroup.visible = true;
    orchGroup.visible = true;
    paintOrchBanner(`♪ PORTAL ORCHESTRA · 0 / ${orchestra.portalOrder.length} WORLDS ♪`, '#2cf0ff');
    if (curatorLoaded) playCuratorAction('wave');
    return true;
  }

  function cancelPortalOrchestra() {
    if (!orchestra.active) return false;
    orchestra.active = false;
    orchestra.phase = 'idle';
    orchestra.elapsed = 0;
    orchestra.ringBoost = 0;
    restoreAllPortals();
    if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
    else maestroGroup.visible = orchestra.hadMaestroVisible;
    return true;
  }

  function getPortalOrchestraState() {
    let allPortalsRestored = true;
    let peakFillIntensity = 0;
    for (const card of portalCards.values()) {
      const fi = card.pFill?.intensity ?? 0;
      if (fi > peakFillIntensity) peakFillIntensity = fi;
      if (Math.abs(fi - 1.65) > 0.01 || Math.abs(card.arch.scale.x - 1.0) > 0.005) {
        allPortalsRestored = false;
      }
    }
    return {
      active: orchestra.active,
      phase: orchestra.phase,
      elapsed: Number(orchestra.elapsed.toFixed(3)),
      totalPortals: orchestra.portalOrder.length || portalCards.size,
      litCount: orchestra.litPortals.size,
      orchestrasCompleted: orchestra.orchestrasCompleted,
      ringScale: Number(archGroup.scale.x.toFixed(4)),
      peakFillIntensity: Number(peakFillIntensity.toFixed(3)),
      allPortalsRestored,
      curatorAction,
    };
  }

  // Sprint 28: "The Portal Conductor" — sweep portals yourself & Curator replays in reverse! (0 cr!)
  const CONDUCTOR_DURATION = 8.0;
  const CONDUCTOR_COOLDOWN = 0.25;
  const CONDUCTOR_MAX_NOTES = 32; // aligned with Living Score persistence limit (zero silent note loss!)

  // Procedural golden conductor's baton beside the Curator (zero AI meshes!)
  const batonGroup = new THREE.Group();
  batonGroup.name = 'PortalConductorBatonStand';
  batonGroup.position.set(5.25, 0, 2.75);
  group.add(batonGroup);

  const batonPedestalMat = new THREE.MeshStandardMaterial({
    color: '#111626',
    metalness: 0.72,
    roughness: 0.32,
  });
  const batonGoldMat = new THREE.MeshStandardMaterial({
    color: '#ffcf56',
    emissive: '#ff9e2c',
    emissiveIntensity: 0.38,
    metalness: 0.92,
    roughness: 0.16,
  });
  const batonTipMat = new THREE.MeshBasicMaterial({
    color: '#2cf0ff',
    toneMapped: false,
  });
  const bBase = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.34, 0.12, 24), batonPedestalMat);
  bBase.position.y = 0.06;
  const bStem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.92, 16), batonPedestalMat);
  bStem.position.y = 0.56;
  const bRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 10, 32), batonGoldMat);
  bRing.rotation.x = Math.PI / 2;
  bRing.position.y = 1.02;
  const bBatonPivot = new THREE.Group();
  bBatonPivot.position.set(0, 1.06, 0);
  bBatonPivot.rotation.set(0.22, 0.35, -0.58);
  const bHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.18, 12), batonPedestalMat);
  bHandle.position.y = 0.09;
  const bShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.016, 0.66, 12), batonGoldMat);
  bShaft.position.y = 0.48;
  const bTip = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 12), batonTipMat);
  bTip.position.y = 0.82;
  // Astra #28 polish: subtle additive sparkle at baton tip for default-camera discoverability
  const batonIdleSpark = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: sparkTex,
      color: '#ffcf56',
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  batonIdleSpark.position.y = 0.82;
  batonIdleSpark.scale.set(0.46, 0.46, 1);
  bBatonPivot.add(bHandle, bShaft, bTip, batonIdleSpark);
  const bHit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.45, 1.75, 12),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  bHit.position.y = 0.88;
  for (const part of [bBase, bStem, bRing, bHandle, bShaft, bTip, bHit]) {
    part.userData.hubCommissionId = 'conductor_baton';
  }
  batonGroup.add(bBase, bStem, bRing, bBatonPivot, bHit);
  hubCommissionTargets.push(bHit, bShaft, bRing);

  const condGroup = new THREE.Group();
  condGroup.name = 'PortalConductorGroup';
  condGroup.visible = false;
  group.add(condGroup);

  const condTrailGroup = new THREE.Group();
  condGroup.add(condTrailGroup);

  const condSpark = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: sparkTex,
      color: '#2cf0ff',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  condSpark.scale.set(2.5, 2.5, 1);
  condSpark.visible = false;
  condGroup.add(condSpark);

  const conductor = {
    phase: 'idle', // 'idle' | 'conducting' | 'curator_reversing'
    elapsed: 0, // 0..8 inside active phase (global time = phase==='curator_reversing' ? 8+elapsed : elapsed)
    clock: 0, // monotonic sim clock for shared 250 ms cooldown
    recorded: [], // { id, t }
    reverseSchedule: [], // { id, origT, replayAt } where replayAt = 8 - origT (global 16 - origT!)
    nextReplayIdx: 0,
    replayedOrder: [],
    replayedTimes: [], // global timestamps (8..16)
    prevPortalByRay: new Map(),
    cooldownByPortal: new Map(),
    pulses: new Map(),
    pulseColorHex: '#2cf0ff',
    trailPoints: [],
    trailMesh: null,
    trailMat: null,
    conductorsCompleted: 0,
    bravoShown: false,
    ringBoost: 0,
    hadMaestroVisible: false,
    lastBannerSec: -1,
  };

  function clearConductorTrail() {
    while (condTrailGroup.children.length > 0) {
      const ch = condTrailGroup.children[0];
      if (ch.geometry) ch.geometry.dispose();
      condTrailGroup.remove(ch);
    }
    conductor.trailMesh = null;
    if (conductor.trailMat) {
      conductor.trailMat.dispose();
      conductor.trailMat = null;
    }
  }

  function rebuildConductorTrail(colorHex) {
    if (conductor.trailPoints.length < 2) return;
    const pts = conductor.trailPoints;
    const curve = new THREE.CatmullRomCurve3(pts);
    const geom = new THREE.TubeGeometry(curve, 64, 0.065, 8, false);
    if (!conductor.trailMat) {
      conductor.trailMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
    } else {
      conductor.trailMat.color.set(colorHex);
    }
    if (conductor.trailMesh) {
      conductor.trailMesh.geometry.dispose();
      conductor.trailMesh.geometry = geom;
    } else {
      const mesh = new THREE.Mesh(geom, conductor.trailMat);
      condTrailGroup.add(mesh);
      conductor.trailMesh = mesh;
    }
  }

  function paintConductorBanner(line, accent = '#2cf0ff') {
    mCapCtx.clearRect(0, 0, 1024, 112);
    mCapCtx.fillStyle = 'rgba(8, 10, 26, 0.98)';
    mCapCtx.fillRect(6, 6, 1012, 100);
    mCapCtx.strokeStyle = accent;
    mCapCtx.lineWidth = 6;
    mCapCtx.strokeRect(9, 9, 1006, 94);
    mCapCtx.textAlign = 'center';
    mCapCtx.textBaseline = 'middle';
    mCapCtx.fillStyle = accent;
    mCapCtx.font = 'bold 38px system-ui, sans-serif';
    mCapCtx.fillText(line, 512, 56);
    mCapTex.needsUpdate = true;
  }

  function restoreConductorVisuals() {
    for (const card of portalCards.values()) {
      const disc = Boolean(lastDiscoveredSet.has(card.id));
      card.archMat.color.set(disc ? '#3ce5a4' : card.accent);
      card.arch.scale.setScalar(1.0);
      card.pFill.color.set(card.accent);
      card.pFill.intensity = 1.65;
    }
    clearConductorTrail();
    condSpark.visible = false;
    condGroup.visible = false;
    batonTipMat.color.set('#2cf0ff');
    batonGoldMat.emissiveIntensity = 0.38;
  }

  function triggerPortalConductor() {
    if (conductor.phase !== 'idle') {
      cancelPortalConductor();
      return false;
    }
    if (sortedExhibits.length === 0) return false;
    if (journeyRecollect.active) cancelJourneyRecollection();
    dream.idleSeconds = 0;
    dream.active = false;
    homecoming.active = false;
    homecomingSpark.visible = false;
    maestro.active = false;
    mSpark.visible = false;
    if (constellation.ceremonyActive) cancelConstellationCeremony();
    if (eternalEncore.phase !== 'idle') cancelEternalEncore();
    if (symphony.phase !== 'idle') cancelSymphonyOfThirty();
    if (livingScore.replaying) cancelLivingScoreReplay();
    if (duet.phase !== 'idle') cancelCuratorsDuet(true);
    if (orchestra.active) cancelPortalOrchestra();
    focusPassportStamp(null, true);
    clearConductorTrail();

    conductor.phase = 'conducting';
    conductor.elapsed = 0;
    conductor.recorded = [];
    conductor.reverseSchedule = [];
    conductor.nextReplayIdx = 0;
    conductor.replayedOrder = [];
    conductor.replayedTimes = [];
    conductor.prevPortalByRay.clear();
    conductor.cooldownByPortal.clear();
    conductor.pulses.clear();
    conductor.pulseColorHex = '#2cf0ff';
    conductor.trailPoints = [];
    conductor.bravoShown = false;
    conductor.ringBoost = 0;
    conductor.lastBannerSec = 8;
    conductor.hadMaestroVisible = maestroGroup.visible;
    maestroGroup.visible = true;
    condGroup.visible = true;
    batonTipMat.color.set('#2cf0ff');
    batonGoldMat.emissiveIntensity = 0.85;
    paintConductorBanner('YOUR TURN · 8s', '#2cf0ff');
    if (curatorLoaded) playCuratorAction('wave');
    return true;
  }

  function cancelPortalConductor() {
    if (conductor.phase === 'idle') return false;
    conductor.phase = 'idle';
    conductor.elapsed = 0;
    conductor.ringBoost = 0;
    conductor.prevPortalByRay.clear();
    conductor.pulses.clear();
    conductor.trailPoints = [];
    conductor.bravoShown = false;
    restoreConductorVisuals();
    livingScoreGroup.visible = livingScore.stars.length > 0 && !focusedStampId && !orchestra.active;
    if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
    else maestroGroup.visible = conductor.hadMaestroVisible;
    if (curatorLoaded) playCuratorAction('idle');
    onConductorPhaseCallback?.('idle', { reason: 'cancelled', count: conductor.recorded.length });
    return true;
  }

  function getPortalLocalCenter(id) {
    const c = portalCards.get(id);
    if (!c) return null;
    const p = new THREE.Vector3(0, 4.1, 0);
    c.pGroup.localToWorld(p);
    group.worldToLocal(p);
    return p;
  }

  function getPortalNoteHz(id) {
    const idx = sortedExhibits.findIndex((e) => e.exhibitId === id);
    return ORCH_NOTES[(idx >= 0 ? idx : 0) % ORCH_NOTES.length];
  }

  function triggerPortalNote(id, isReverse = false) {
    const card = portalCards.get(id);
    const pos = getPortalLocalCenter(id);
    if (!card || !pos) return false;
    const hz = getPortalNoteHz(id);
    conductor.pulses.set(id, 1.15);
    conductor.pulseColorHex = isReverse ? '#ffcf56' : '#2cf0ff';
    onMaestroNoteCallback?.({
      key: id,
      hz,
      harmonicHz: hz * 1.498,
      position: [pos.x, pos.y, pos.z],
    });
    condSpark.visible = true;
    condSpark.position.copy(pos);
    condSpark.material.color.set(isReverse ? '#ffcf56' : card.accent);
    condSpark.material.opacity = 1.0;

    // Slight graceful lift between repeated portals keeps TubeGeometry non-degenerate
    const pt = pos.clone();
    if (conductor.trailPoints.length > 0 && conductor.trailPoints[conductor.trailPoints.length - 1].distanceTo(pt) < 0.05) {
      pt.y += 0.35;
    }
    conductor.trailPoints.push(pt);
    rebuildConductorTrail(isReverse ? '#ffcf56' : '#2cf0ff');
    return true;
  }

  function handleConductorRay(rayId = 'mouse', portalId = null, opts = {}) {
    if (conductor.phase !== 'conducting') return { accepted: false, reason: 'not_conducting' };
    const bypassHover = Boolean(opts && opts.bypassHover);
    const prev = conductor.prevPortalByRay.has(rayId) ? conductor.prevPortalByRay.get(rayId) : null;
    conductor.prevPortalByRay.set(rayId, portalId || null);
    if (!portalId) return { accepted: false, reason: 'no_hit' };
    if (!bypassHover && portalId === prev) return { accepted: false, reason: 'stationary_hover' };
    if (!portalCards.has(portalId)) return { accepted: false, reason: 'unknown_portal' };
    const lastHit = conductor.cooldownByPortal.get(portalId);
    if (lastHit !== undefined && conductor.clock - lastHit < CONDUCTOR_COOLDOWN - 1e-6) {
      return { accepted: false, reason: 'cooldown' };
    }
    if (conductor.recorded.length >= CONDUCTOR_MAX_NOTES) {
      return { accepted: false, reason: 'cap_reached' };
    }
    conductor.cooldownByPortal.set(portalId, conductor.clock);
    const t = Number(conductor.elapsed.toFixed(3));
    conductor.recorded.push({ id: portalId, t });
    triggerPortalNote(portalId, false);
    const remSec = Math.max(1, Math.ceil(CONDUCTOR_DURATION - conductor.elapsed));
    paintConductorBanner(`YOUR TURN · ${remSec}s · ${conductor.recorded.length} ${conductor.recorded.length === 1 ? 'NOTE' : 'NOTES'}`, '#2cf0ff');
    return { accepted: true, id: portalId, t, count: conductor.recorded.length };
  }

  function getPortalOrchestraPhase() {
    return orchestra.phase;
  }

  function getPortalConductorPhase() {
    return conductor.phase;
  }

  function getPortalConductorState() {
    let allPortalsRestored = true;
    let peakFillIntensity = 0;
    for (const card of portalCards.values()) {
      const fi = card.pFill?.intensity ?? 0;
      if (fi > peakFillIntensity) peakFillIntensity = fi;
      if (Math.abs(fi - 1.65) > 0.01 || Math.abs(card.arch.scale.x - 1.0) > 0.005) {
        allPortalsRestored = false;
      }
    }
    const globalElapsed = conductor.phase === 'curator_reversing'
      ? CONDUCTOR_DURATION + conductor.elapsed
      : conductor.elapsed;
    return {
      phase: conductor.phase,
      elapsed: Number(globalElapsed.toFixed(3)),
      recordedCount: conductor.recorded.length,
      recorded: conductor.recorded.map((n) => ({ ...n })),
      replayedOrder: [...conductor.replayedOrder],
      replayedTimes: [...conductor.replayedTimes],
      conductorsCompleted: conductor.conductorsCompleted,
      trailGeometryCount: condTrailGroup.children.length,
      trailPointCount: conductor.trailPoints.length,
      peakFillIntensity: Number(peakFillIntensity.toFixed(3)),
      allPortalsRestored,
      ringScale: Number(archGroup.scale.x.toFixed(4)),
      curatorAction,
    };
  }

  // Sprint 29: "The Living Score" — persisted overhead constellation of the visitor's conducted performance (0 cr!)
  const livingScoreGroup = new THREE.Group();
  livingScoreGroup.name = 'LivingScoreConstellation';
  livingScoreGroup.visible = false;
  group.add(livingScoreGroup);

  const livingScoreStarsGroup = new THREE.Group();
  livingScoreGroup.add(livingScoreStarsGroup);

  const livingScoreTrailGroup = new THREE.Group();
  livingScoreGroup.add(livingScoreTrailGroup);

  const livingScoreSpark = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: sparkTex,
      color: '#ffcf56',
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  livingScoreSpark.scale.set(1.9, 1.9, 1);
  livingScoreSpark.visible = false;
  livingScoreGroup.add(livingScoreSpark);

  const livingScoreHitPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(14.0, 2.0),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide })
  );
  livingScoreHitPlane.position.set(0, 9.85, -6.0);
  livingScoreHitPlane.lookAt(0, 5.8, 28.6);
  livingScoreHitPlane.userData.hubCommissionId = 'living_score';
  livingScoreGroup.add(livingScoreHitPlane);

  const livingScore = {
    notes: [], // persisted { id, t }[]
    stars: [], // { id, t, pos, halo, core, flare }
    staffLine: null,
    replaying: false,
    elapsed: 0,
    duration: 5.5,
    nextRevIdx: 0,
    replayedOrder: [],
    trailPts: [],
    trailMesh: null,
    trailMat: null,
    pulses: new Map(),
    replaysCompleted: 0,
    hadMaestroVisible: false,
    ringBoost: 0,
  };

  function clearLivingScoreTrail() {
    while (livingScoreTrailGroup.children.length > 0) {
      const ch = livingScoreTrailGroup.children[0];
      if (ch.geometry) ch.geometry.dispose();
      livingScoreTrailGroup.remove(ch);
    }
    livingScore.trailMesh = null;
    if (livingScore.trailMat) {
      livingScore.trailMat.dispose();
      livingScore.trailMat = null;
    }
  }

  function rebuildLivingScoreTrail() {
    if (livingScore.trailPts.length < 2) return;
    const curve = new THREE.CatmullRomCurve3(livingScore.trailPts);
    const geom = new THREE.TubeGeometry(curve, 64, 0.055, 8, false);
    if (!livingScore.trailMat) {
      livingScore.trailMat = new THREE.MeshBasicMaterial({
        color: '#ffcf56',
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
    }
    if (livingScore.trailMesh) {
      livingScore.trailMesh.geometry.dispose();
      livingScore.trailMesh.geometry = geom;
    } else {
      const mesh = new THREE.Mesh(geom, livingScore.trailMat);
      livingScoreTrailGroup.add(mesh);
      livingScore.trailMesh = mesh;
    }
  }

  function clearLivingScoreStars() {
    while (livingScoreStarsGroup.children.length > 0) {
      const ch = livingScoreStarsGroup.children[0];
      if (ch.geometry && !ch.isSprite) ch.geometry.dispose();
      if (ch.material && ch.material.dispose) ch.material.dispose(); // preserves shared sparkTex
      livingScoreStarsGroup.remove(ch);
    }
    livingScore.stars = [];
    livingScore.staffLine = null;
  }

  function syncLivingScore(notes, notifySave = false) {
    const clean = Array.isArray(notes)
      ? notes
          .filter((n) => n && portalCards.has(n.id) && Number.isFinite(Number(n.t)))
          .map((n) => ({ id: n.id, t: Math.max(0, Math.min(CONDUCTOR_DURATION, Number(n.t))) }))
          .sort((a, b) => a.t - b.t)
          .slice(0, 32)
      : [];
    livingScore.notes = clean;
    livingScore.replaying = false;
    livingScore.elapsed = 0;
    livingScore.nextRevIdx = 0;
    livingScore.trailPts = [];
    livingScore.pulses.clear();
    livingScore.ringBoost = 0;
    livingScoreSpark.visible = false;
    clearLivingScoreTrail();
    clearLivingScoreStars();
    if (clean.length === 0) {
      livingScoreGroup.visible = false;
      if (notifySave) onLivingScoreSavedCallback?.([]);
      return;
    }
    const pts = [];
    clean.forEach((n) => {
      const card = portalCards.get(n.id);
      const pIdx = Math.max(0, sortedExhibits.findIndex((e) => e.exhibitId === n.id));
      const u = clean.length === 1 ? 0.5 : (n.t / CONDUCTOR_DURATION);
      const sx = -6.4 + u * 12.8;
      const sy = 9.05 + (pIdx / Math.max(1, sortedExhibits.length - 1)) * 0.72 + Math.sin(u * Math.PI) * 0.16;
      const sz = -6.2;
      const pos = new THREE.Vector3(sx, sy, sz);
      pts.push(pos);
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: sparkTex,
          color: card?.accent || '#2cf0ff',
          transparent: true,
          opacity: 0.82,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      halo.position.copy(pos);
      halo.scale.set(1.25, 1.25, 1);
      livingScoreStarsGroup.add(halo);
      const core = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.14, 0),
        new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.95, toneMapped: false })
      );
      core.position.copy(pos);
      core.userData.hubCommissionId = 'living_score';
      livingScoreStarsGroup.add(core);
      livingScore.stars.push({ id: n.id, t: n.t, pos, halo, core, flare: 0, baseColor: card?.accent || '#2cf0ff' });
    });
    if (pts.length >= 2) {
      const lm = new THREE.LineBasicMaterial({
        color: '#8ef0ff',
        transparent: true,
        opacity: 0.42,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), lm);
      livingScoreStarsGroup.add(line);
      livingScore.staffLine = { line, mat: lm };
    }
    livingScoreGroup.visible = true;
    if (notifySave) onLivingScoreSavedCallback?.(clean.map((n) => ({ ...n })));
  }

  function restoreLivingScorePortals() {
    for (const card of portalCards.values()) {
      const disc = Boolean(lastDiscoveredSet.has(card.id));
      card.archMat.color.set(disc ? '#3ce5a4' : card.accent);
      card.arch.scale.setScalar(1.0);
      card.pFill.color.set(card.accent);
      card.pFill.intensity = 1.65;
    }
    for (const s of livingScore.stars) {
      s.flare = 0;
      s.halo.material.color.set(s.baseColor);
      s.halo.scale.set(1.25, 1.25, 1);
    }
    if (livingScore.staffLine) livingScore.staffLine.mat.color.set('#8ef0ff');
    clearLivingScoreTrail();
    livingScoreSpark.visible = false;
  }

  function cancelLivingScoreReplay() {
    if (!livingScore.replaying) return false;
    livingScore.replaying = false;
    livingScore.elapsed = 0;
    livingScore.ringBoost = 0;
    livingScore.trailPts = [];
    livingScore.pulses.clear();
    restoreLivingScorePortals();
    if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
    else maestroGroup.visible = livingScore.hadMaestroVisible;
    if (curatorLoaded) playCuratorAction('idle');
    return true;
  }

  function triggerLivingScoreReplay() {
    if (livingScore.stars.length === 0) return false;
    if (livingScore.replaying) {
      cancelLivingScoreReplay();
      return false;
    }
    if (journeyRecollect.active) cancelJourneyRecollection();
    if (conductor.phase !== 'idle') cancelPortalConductor();
    if (eternalEncore.phase !== 'idle') cancelEternalEncore();
    if (symphony.phase !== 'idle') cancelSymphonyOfThirty();
    if (orchestra.active) cancelPortalOrchestra();
    if (duet.phase !== 'idle') cancelCuratorsDuet(true);
    if (constellation.ceremonyActive) cancelConstellationCeremony();
    dream.idleSeconds = 0;
    dream.active = false;
    homecoming.active = false;
    homecomingSpark.visible = false;
    maestro.active = false;
    mSpark.visible = false;
    focusPassportStamp(null, true);
    restoreLivingScorePortals();

    livingScore.replaying = true;
    livingScore.elapsed = 0;
    livingScore.nextRevIdx = 0;
    livingScore.replayedOrder = [];
    livingScore.trailPts = [];
    livingScore.pulses.clear();
    livingScore.ringBoost = 0;
    livingScore.hadMaestroVisible = maestroGroup.visible;
    maestroGroup.visible = true;
    livingScoreGroup.visible = true;
    if (livingScore.staffLine) livingScore.staffLine.mat.color.set('#ffcf56');
    paintConductorBanner(`★ LIVING SCORE · ${livingScore.stars.length} STARS IN GOLD ★`, '#ffcf56');
    if (curatorLoaded) playCuratorAction('bow');
    return true;
  }

  function getLivingScorePhase() {
    return livingScore.replaying ? 'replaying' : 'idle';
  }

  function getLivingScoreState() {
    let allPortalsRestored = true;
    let peakFillIntensity = 0;
    for (const card of portalCards.values()) {
      const fi = card.pFill?.intensity ?? 0;
      if (fi > peakFillIntensity) peakFillIntensity = fi;
      if (Math.abs(fi - 1.65) > 0.01 || Math.abs(card.arch.scale.x - 1.0) > 0.005) {
        allPortalsRestored = false;
      }
    }
    return {
      visible: livingScoreGroup.visible,
      starCount: livingScore.stars.length,
      replaying: livingScore.replaying,
      elapsed: Number(livingScore.elapsed.toFixed(3)),
      replayedOrder: [...livingScore.replayedOrder],
      replaysCompleted: livingScore.replaysCompleted,
      trailGeometryCount: livingScoreTrailGroup.children.length,
      peakFillIntensity: Number(peakFillIntensity.toFixed(3)),
      allPortalsRestored,
      ringScale: Number(archGroup.scale.x.toFixed(4)),
      curatorAction,
    };
  }

  // Sprint 30: "The Symphony of Thirty" — 30 luminous halo beats + procedural 3D Golden Crown! (0 cr!)
  const SYMPHONY_TOTAL_BEATS = 30;
  const SYMPHONY_BASE_BEAT_SEC = 60.0 / 90.0; // 90 BPM -> 20.0s nominal
  const SYMPHONY_FINALE_SEC = 4.0;
  const SYMPHONY_HALO_CENTER = new THREE.Vector3(0, 11.55, -2.2);
  const SYMPHONY_HALO_RADIUS = 6.5;

  const symphonyGroup = new THREE.Group();
  symphonyGroup.name = 'SymphonyOfThirtyGroup';
  symphonyGroup.visible = false;
  group.add(symphonyGroup);

  const symphonyHaloGroup = new THREE.Group();
  symphonyGroup.add(symphonyHaloGroup);

  const symphonyCrownGroup = new THREE.Group();
  symphonyCrownGroup.position.set(0, 13.85, -2.2); // Astra #30 polish: +5% top headroom for spire glow
  symphonyGroup.add(symphonyCrownGroup);

  const _symDummy = new THREE.Object3D();
  const _symColor = new THREE.Color();

  const symphony = {
    phase: 'idle', // 'idle' | 'conducting_30' | 'crown_finale'
    beatsCompleted: 0,
    beatAccum: 0,
    tempo: 1.0,
    queuedPortalId: null,
    playedPortals: [],
    finaleElapsed: 0,
    symphoniesCompleted: 0,
    ringBoost: 0,
    hadMaestroVisible: false,
    haloInstanced: null,
    crownMats: [],
    pulses: new Map(),
    beatFlare: new Float32Array(SYMPHONY_TOTAL_BEATS),
    lastTempoLabel: '1.00',
  };

  function clearSymphonyGroup(g) {
    while (g.children.length > 0) {
      const ch = g.children[0];
      ch.traverse((o) => {
        if (o.isInstancedMesh && typeof o.dispose === 'function') o.dispose(); // Astra #30 polish: release instance buffers!
        if (o.geometry && !o.isSprite) o.geometry.dispose();
        if (o.material) {
          if (Array.isArray(o.material)) o.material.forEach((m) => m.dispose?.());
          else o.material.dispose?.();
        }
      });
      g.remove(ch);
    }
  }

  function clearSymphonyVisuals() {
    clearSymphonyGroup(symphonyHaloGroup);
    clearSymphonyGroup(symphonyCrownGroup);
    symphony.haloInstanced = null;
    symphony.crownMats = [];
    symphonyGroup.visible = false;
  }

  function buildSymphonyHalo() {
    clearSymphonyGroup(symphonyHaloGroup);
    const geo = new THREE.OctahedronGeometry(0.28, 0);
    const mat = new THREE.MeshBasicMaterial({
      color: '#ffffff',
      transparent: true,
      opacity: 0.94,
      toneMapped: false,
    });
    const inst = new THREE.InstancedMesh(geo, mat, SYMPHONY_TOTAL_BEATS);
    inst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < SYMPHONY_TOTAL_BEATS; i++) {
      const ang = (i / SYMPHONY_TOTAL_BEATS) * Math.PI * 2 - Math.PI / 2;
      _symDummy.position.set(
        SYMPHONY_HALO_CENTER.x + Math.cos(ang) * SYMPHONY_HALO_RADIUS,
        SYMPHONY_HALO_CENTER.y,
        SYMPHONY_HALO_CENTER.z + Math.sin(ang) * SYMPHONY_HALO_RADIUS
      );
      _symDummy.rotation.set(0, -ang, 0);
      _symDummy.scale.setScalar(0.62);
      _symDummy.updateMatrix();
      inst.setMatrixAt(i, _symDummy.matrix);
      inst.setColorAt(i, _symColor.set('#4a3714'));
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
    symphonyHaloGroup.add(inst);
    symphony.haloInstanced = inst;
  }

  function buildGoldenCrown() {
    clearSymphonyGroup(symphonyCrownGroup);
    symphony.crownMats = [];
    const goldMat = new THREE.MeshStandardMaterial({
      color: '#ffcf56',
      emissive: '#ff9e2c',
      emissiveIntensity: 0.85,
      metalness: 0.92,
      roughness: 0.14,
      transparent: true,
      opacity: 0,
    });
    const jewelMat = new THREE.MeshBasicMaterial({
      color: '#2cf0ff',
      transparent: true,
      opacity: 0,
      toneMapped: false,
    });
    symphony.crownMats.push(goldMat, jewelMat);

    // Two luminous gold torus bands
    const bandGeo = new THREE.TorusGeometry(2.2, 0.09, 14, 72);
    const bandLo = new THREE.Mesh(bandGeo, goldMat);
    bandLo.rotation.x = Math.PI / 2;
    bandLo.position.y = -0.20;
    const bandHi = new THREE.Mesh(bandGeo.clone(), goldMat);
    bandHi.rotation.x = Math.PI / 2;
    bandHi.position.y = 0.20;
    symphonyCrownGroup.add(bandLo, bandHi);

    // Ten tapered triangular spires alternating 1.8m / 1.1m
    const spireTallGeo = new THREE.ConeGeometry(0.24, 1.8, 3);
    const spireShortGeo = new THREE.ConeGeometry(0.22, 1.1, 3);
    const jewelGeo = new THREE.OctahedronGeometry(0.18, 0);
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2;
      const isTall = i % 2 === 0;
      const h = isTall ? 1.8 : 1.1;
      const spire = new THREE.Mesh(isTall ? spireTallGeo.clone() : spireShortGeo.clone(), goldMat);
      spire.position.set(Math.cos(ang) * 2.2, 0.20 + h / 2, Math.sin(ang) * 2.2);
      spire.rotation.y = -ang + Math.PI / 2;
      symphonyCrownGroup.add(spire);

      const jewel = new THREE.Mesh(jewelGeo.clone(), jewelMat);
      jewel.position.set(Math.cos(ang) * 2.24, 0.22, Math.sin(ang) * 2.24);
      symphonyCrownGroup.add(jewel);

      if (isTall) {
        const spMat = new THREE.SpriteMaterial({
          map: sparkTex,
          color: '#ffdf6b',
          transparent: true,
          opacity: 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        });
        const sp = new THREE.Sprite(spMat);
        sp.position.set(Math.cos(ang) * 2.2, 0.20 + 1.84, Math.sin(ang) * 2.2);
        sp.scale.set(1.35, 1.35, 1);
        symphonyCrownGroup.add(sp);
        symphony.crownMats.push(spMat);
      }
    }
    // Dispose template geometries that were cloned
    spireTallGeo.dispose();
    spireShortGeo.dispose();
    jewelGeo.dispose();
    symphonyCrownGroup.rotation.set(0, 0, 0);
    symphonyCrownGroup.scale.setScalar(0.80);
  }

  function restoreSymphonyPortals() {
    for (const card of portalCards.values()) {
      const disc = Boolean(lastDiscoveredSet.has(card.id));
      card.archMat.color.set(disc ? '#3ce5a4' : card.accent);
      card.arch.scale.setScalar(1.0);
      card.pFill.color.set(card.accent);
      card.pFill.intensity = 1.65;
    }
  }

  function paintSymphonyBanner() {
    if (symphony.phase === 'crown_finale') {
      paintConductorBanner('★ SYMPHONY OF THIRTY · CROWN OF LIGHT ★', '#ffcf56');
    } else {
      paintConductorBanner(
        `♪ SYMPHONY OF THIRTY · BEAT ${symphony.beatsCompleted} / ${SYMPHONY_TOTAL_BEATS} · ${symphony.tempo.toFixed(2)}× ♪`,
        '#ffcf56'
      );
    }
  }

  function triggerSymphonyOfThirty() {
    if (symphony.phase !== 'idle') {
      cancelSymphonyOfThirty();
      return false;
    }
    if (sortedExhibits.length === 0) return false;
    if (journeyRecollect.active) cancelJourneyRecollection();
    dream.idleSeconds = 0;
    dream.active = false;
    homecoming.active = false;
    homecomingSpark.visible = false;
    maestro.active = false;
    mSpark.visible = false;
    if (constellation.ceremonyActive) cancelConstellationCeremony();
    if (eternalEncore.phase !== 'idle') cancelEternalEncore();
    if (duet.phase !== 'idle') cancelCuratorsDuet(true);
    if (orchestra.active) cancelPortalOrchestra();
    if (conductor.phase !== 'idle') cancelPortalConductor();
    if (livingScore.replaying) cancelLivingScoreReplay();
    focusPassportStamp(null, true);
    restoreSymphonyPortals();
    buildSymphonyHalo();

    symphony.phase = 'conducting_30';
    symphony.beatsCompleted = 0;
    symphony.beatAccum = 0;
    symphony.tempo = 1.0;
    symphony.lastTempoLabel = '1.00';
    symphony.queuedPortalId = null;
    symphony.playedPortals = [];
    symphony.finaleElapsed = 0;
    symphony.ringBoost = 0;
    symphony.pulses.clear();
    symphony.beatFlare.fill(0);
    symphony.hadMaestroVisible = maestroGroup.visible;
    maestroStarsGroup.visible = false;
    livingScoreGroup.visible = false;
    maestroGroup.visible = true;
    symphonyGroup.visible = true;
    paintSymphonyBanner();
    if (curatorLoaded) playCuratorAction('wave');
    onSymphonyPhaseCallback?.('conducting_30', { tempo: 1.0 });
    return true;
  }

  function cancelSymphonyOfThirty() {
    if (symphony.phase === 'idle') return false;
    symphony.phase = 'idle';
    symphony.beatsCompleted = 0;
    symphony.beatAccum = 0;
    symphony.queuedPortalId = null;
    symphony.finaleElapsed = 0;
    symphony.ringBoost = 0;
    symphony.pulses.clear();
    clearSymphonyVisuals();
    restoreSymphonyPortals();
    maestroStarsGroup.visible = true;
    livingScoreGroup.visible = livingScore.stars.length > 0 && !focusedStampId && !orchestra.active;
    if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
    else maestroGroup.visible = symphony.hadMaestroVisible;
    if (curatorLoaded) playCuratorAction('idle');
    onSymphonyPhaseCallback?.('idle', { reason: 'cancelled' });
    return true;
  }

  function setSymphonyTempo(mult) {
    const clamped = Math.max(0.6, Math.min(1.8, Number(mult) || 1.0));
    symphony.tempo = clamped;
    const label = symphony.tempo.toFixed(2);
    // Astra #30 polish: avoid repainting Canvas2D banner every VR frame if displayed tempo unchanged!
    if (symphony.phase === 'conducting_30' && label !== symphony.lastTempoLabel) {
      symphony.lastTempoLabel = label;
      paintSymphonyBanner();
    }
    return Number(label);
  }

  function nudgeSymphonyTempo(delta) {
    return setSymphonyTempo(symphony.tempo + (Number(delta) || 0));
  }

  function queueSymphonyPortal(portalId) {
    if (symphony.phase !== 'conducting_30' || !portalCards.has(portalId)) return false;
    symphony.queuedPortalId = portalId;
    return true;
  }

  function getSymphonyPhase() {
    return symphony.phase;
  }

  function getSymphonyState() {
    let allPortalsRestored = true;
    let peakFillIntensity = 0;
    for (const card of portalCards.values()) {
      const fi = card.pFill?.intensity ?? 0;
      if (fi > peakFillIntensity) peakFillIntensity = fi;
      if (Math.abs(fi - 1.65) > 0.01 || Math.abs(card.arch.scale.x - 1.0) > 0.005) {
        allPortalsRestored = false;
      }
    }
    return {
      phase: symphony.phase,
      beatsCompleted: symphony.beatsCompleted,
      totalBeats: SYMPHONY_TOTAL_BEATS,
      tempo: Number(symphony.tempo.toFixed(2)),
      finaleElapsed: Number(symphony.finaleElapsed.toFixed(3)),
      crownVisible: symphonyCrownGroup.children.length > 0,
      haloGeometryCount: symphonyHaloGroup.children.length,
      crownGeometryCount: symphonyCrownGroup.children.length,
      symphoniesCompleted: symphony.symphoniesCompleted,
      playedCount: symphony.playedPortals.length,
      peakFillIntensity: Number(peakFillIntensity.toFixed(3)),
      allPortalsRestored,
      ringScale: Number(archGroup.scale.x.toFixed(4)),
      curatorAction,
    };
  }

  // Sprint 31: "The Eternal Encore" — replay the visitor's 30-portal symphony beneath the Golden Crown + 13-portal salute! (0 cr!)
  const ETERNAL_BEAT_SEC = 0.24; // 30 beats = 7.2s brisk replay
  const ETERNAL_SALUTE_SEC = 2.8;

  const eternalEncore = {
    phase: 'idle', // 'idle' | 'eternal_replaying' | 'eternal_salute'
    savedSequence: [], // exact 30 portal IDs persisted in localStorage
    beatsCompleted: 0,
    beatAccum: 0,
    replayedPortals: [],
    saluteElapsed: 0,
    eternalEncoresCompleted: 0,
    ringBoost: 0,
    hadMaestroVisible: false,
    pulses: new Map(),
    beatFlare: new Float32Array(SYMPHONY_TOTAL_BEATS),
  };

  function syncEternalEncore(seq, notifySave = false) {
    // Astra #32 polish: reject incomplete OR overlength (!== 30) sequences outright instead of slicing!
    const valid = Array.isArray(seq)
      && seq.length === SYMPHONY_TOTAL_BEATS
      && seq.every((id) => typeof id === 'string' && portalCards.has(id));
    const clean = valid ? [...seq] : [];
    eternalEncore.savedSequence = clean;
    if (notifySave) onEternalEncoreSavedCallback?.([...clean]);
  }

  function cancelEternalEncore() {
    if (eternalEncore.phase === 'idle') return false;
    eternalEncore.phase = 'idle';
    eternalEncore.beatsCompleted = 0;
    eternalEncore.beatAccum = 0;
    eternalEncore.saluteElapsed = 0;
    eternalEncore.ringBoost = 0;
    eternalEncore.pulses.clear();
    clearSymphonyVisuals();
    restoreSymphonyPortals();
    maestroStarsGroup.visible = true;
    livingScoreGroup.visible = livingScore.stars.length > 0 && !focusedStampId && !orchestra.active;
    if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
    else maestroGroup.visible = eternalEncore.hadMaestroVisible;
    if (curatorLoaded) playCuratorAction('idle');
    onEternalEncorePhaseCallback?.('idle', { reason: 'cancelled' });
    return true;
  }

  function triggerEternalEncore() {
    if (eternalEncore.phase !== 'idle') {
      cancelEternalEncore();
      return false;
    }
    if (eternalEncore.savedSequence.length !== SYMPHONY_TOTAL_BEATS) return false;
    if (journeyRecollect.active) cancelJourneyRecollection();
    dream.idleSeconds = 0;
    dream.active = false;
    homecoming.active = false;
    homecomingSpark.visible = false;
    maestro.active = false;
    mSpark.visible = false;
    if (constellation.ceremonyActive) cancelConstellationCeremony();
    if (duet.phase !== 'idle') cancelCuratorsDuet(true);
    if (orchestra.active) cancelPortalOrchestra();
    if (conductor.phase !== 'idle') cancelPortalConductor();
    if (livingScore.replaying) cancelLivingScoreReplay();
    if (symphony.phase !== 'idle') cancelSymphonyOfThirty();
    focusPassportStamp(null, true);
    restoreSymphonyPortals();
    buildSymphonyHalo();
    buildGoldenCrown();
    for (const m of symphony.crownMats) m.opacity = m.isSpriteMaterial ? 0.85 : 0.96;
    symphonyCrownGroup.position.y = 13.85;
    symphonyCrownGroup.scale.setScalar(0.95);

    eternalEncore.phase = 'eternal_replaying';
    eternalEncore.beatsCompleted = 0;
    eternalEncore.beatAccum = 0;
    eternalEncore.replayedPortals = [];
    eternalEncore.saluteElapsed = 0;
    eternalEncore.ringBoost = 0;
    eternalEncore.pulses.clear();
    eternalEncore.beatFlare.fill(0);
    eternalEncore.hadMaestroVisible = maestroGroup.visible;
    maestroStarsGroup.visible = false;
    livingScoreGroup.visible = false;
    maestroGroup.visible = true;
    symphonyGroup.visible = true;
    paintConductorBanner(`★ ETERNAL ENCORE · BEAT 0 / ${eternalEncore.savedSequence.length} ★`, '#ffcf56');
    if (curatorLoaded) playCuratorAction('wave');
    onEternalEncorePhaseCallback?.('eternal_replaying', { count: eternalEncore.savedSequence.length });
    return true;
  }

  function getEternalEncorePhase() {
    return eternalEncore.phase;
  }

  function getEternalEncoreState() {
    let allPortalsRestored = true;
    let peakFillIntensity = 0;
    for (const card of portalCards.values()) {
      const fi = card.pFill?.intensity ?? 0;
      if (fi > peakFillIntensity) peakFillIntensity = fi;
      if (Math.abs(fi - 1.65) > 0.01 || Math.abs(card.arch.scale.x - 1.0) > 0.005) {
        allPortalsRestored = false;
      }
    }
    return {
      phase: eternalEncore.phase,
      savedCount: eternalEncore.savedSequence.length,
      beatsCompleted: eternalEncore.beatsCompleted,
      replayedPortals: [...eternalEncore.replayedPortals],
      saluteElapsed: Number(eternalEncore.saluteElapsed.toFixed(3)),
      eternalEncoresCompleted: eternalEncore.eternalEncoresCompleted,
      crownVisible: symphonyCrownGroup.children.length > 0,
      haloGeometryCount: symphonyHaloGroup.children.length,
      crownGeometryCount: symphonyCrownGroup.children.length,
      peakFillIntensity: Number(peakFillIntensity.toFixed(3)),
      allPortalsRestored,
      ringScale: Number(archGroup.scale.x.toFixed(4)),
      curatorAction,
    };
  }

  // Ceremony inscription plaque
  const constCanvas = document.createElement('canvas');
  constCanvas.width = 1024;
  constCanvas.height = 180;
  const cctx = constCanvas.getContext('2d');
  cctx.fillStyle = 'rgba(6, 10, 26, 0.90)';
  cctx.fillRect(14, 12, 996, 156);
  cctx.strokeStyle = '#ffcf56';
  cctx.lineWidth = 6;
  cctx.strokeRect(18, 16, 988, 148);
  cctx.strokeStyle = '#2cf0ff';
  cctx.lineWidth = 2;
  cctx.strokeRect(28, 26, 968, 128);
  cctx.textAlign = 'center';
  cctx.textBaseline = 'middle';
  cctx.fillStyle = '#ffcf56';
  cctx.font = 'bold 52px system-ui, sans-serif';
  cctx.fillText('THE MUSEUM REMEMBERS YOU.', 512, 68);
  cctx.fillStyle = '#eef8ff';
  cctx.font = 'bold 26px system-ui, sans-serif';
  cctx.fillText('1992 – 1997 · WHALE · HAND · ORB · CONSTELLATION COMPLETE', 512, 128);
  const constTex = new THREE.CanvasTexture(constCanvas);
  constTex.colorSpace = THREE.SRGBColorSpace;
  constTex.anisotropy = 16;
  const constBannerMat = new THREE.MeshBasicMaterial({
    map: constTex,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const constBanner = new THREE.Mesh(new THREE.PlaneGeometry(8.8, 1.52), constBannerMat);
  constBanner.position.set(0, 9.75, -7.8);
  constBanner.lookAt(0, 5.8, 28.6);
  constBanner.visible = false;
  constellationGroup.add(constBanner);

  const constellation = { unlocked: false, ceremonyActive: false, elapsed: 0, opacity: 0 };

  function cancelConstellationCeremony() {
    if (!constellation.ceremonyActive) return;
    constellation.ceremonyActive = false;
    constellation.elapsed = 0;
    constBanner.visible = false;
    constBannerMat.opacity = 0;
    for (const tr of constellationTrails) {
      tr.comet.visible = false;
      tr.comet.material.opacity = 0;
    }
    archGroup.scale.setScalar(1.0);
    if (curatorAction === 'bow') playCuratorAction('idle');
  }

  function triggerConstellationCeremony() {
    const unlocked = ['whale_whisperer', 'orb_keeper', 'time_traveler'].every((id) => lastStampsSet.has(id));
    if (!unlocked) return false;
    if (journeyRecollect.active) cancelJourneyRecollection();
    if (eternalEncore.phase !== 'idle') cancelEternalEncore();
    if (symphony.phase !== 'idle') cancelSymphonyOfThirty();
    if (livingScore.replaying) cancelLivingScoreReplay();
    if (conductor.phase !== 'idle') cancelPortalConductor();
    if (orchestra.active) cancelPortalOrchestra();
    constellation.unlocked = true;
    constellation.ceremonyActive = true;
    constellation.elapsed = 0;
    homecoming.active = false;
    homecomingSpark.visible = false;
    dream.active = false;
    dream.idleSeconds = 0;
    focusPassportStamp(null, true);
    if (curatorLoaded) playCuratorAction('bow');
    return true;
  }

  const journeyRecollect = new JourneyRecollectionController({
    parentGroup: group,
    catalog: sortedExhibits,
    onCompleteCrown: () => { if (curatorLoaded) playCuratorAction('bow'); },
    onStateChange: (p) => opts.onJourneyStateChange?.(p),
  });

  function cancelMaestroReplay() {
    maestro.active = false;
    maestro.elapsed = 0;
    maestro.replayIdx = 0;
    mSpark.visible = false;
    paintMaestroCaption(false, maestro.stars.length);
  }

  function cancelOtherHubPerformances(except = '') {
    if (except !== 'eternal' && eternalEncore.phase !== 'idle') cancelEternalEncore();
    if (except !== 'symphony' && symphony.phase !== 'idle') cancelSymphonyOfThirty();
    if (except !== 'living' && livingScore.replaying) cancelLivingScoreReplay();
    if (except !== 'conductor' && conductor.phase !== 'idle') cancelPortalConductor();
    if (except !== 'orchestra' && orchestra.active) cancelPortalOrchestra();
    if (except !== 'duet') {
      cancelCuratorsDuet(true);
      clearDuetDynamic();
      curatorDuetGroup.visible = false;
    }
    if (except !== 'maestro') cancelMaestroReplay();
    if (except !== 'constellation' && constellation.ceremonyActive) cancelConstellationCeremony();
    homecoming.active = false;
    homecomingSpark.visible = false;
    dream.active = false;
    dream.idleSeconds = 0;
    focusedStampId = null;
    gazeStampId = null;
    gazeHold = 0;
    memCard.userData.passportStampId = null;
    memCardAlpha = 0;
    memCard.visible = false;
    tetherLine.visible = false;
    archGroup.scale.setScalar(1.0);
    for (const card of portalCards.values()) {
      if (card.pFill) card.pFill.intensity = 1.65;
    }
    if (except !== 'recollect' && journeyRecollect.active) journeyRecollect.cancel();
    if (except !== 'quartet' && quartet.isActive()) quartet.cancel();
  }

  const quartet = createImpossibleQuartet({
    hubGroup: group,
    sound: opts.sound || null,
    getCaptures: opts.getHouseBandCaptures || null,
    getMigrationScore: opts.getMigrationScore || null,
    isEligible: opts.isQuartetEligible || null,
    onToast: opts.onToast || null,
    onChime: opts.onChime || null,
    onStateChange: opts.onQuartetStateChange || null,
  });

  function triggerImpossibleQuartet(cam = null) {
    if (quartet.isActive()) {
      quartet.cancel();
      return { ok: true, cancelled: true };
    }
    cancelOtherHubPerformances('quartet');
    return quartet.trigger(cam);
  }

  function syncShowcases(completedIds = []) {
    journeyRecollect.sync(completedIds);
  }

  function triggerJourneyRecollection() {
    if (journeyRecollect.active) {
      journeyRecollect.cancel();
      return { active: false, cancelled: true, empty: false };
    }
    if (journeyRecollect.completedIds.length === 0) {
      return { active: false, empty: true };
    }
    cancelOtherHubPerformances('recollect');
    return journeyRecollect.trigger();
  }

  function cancelJourneyRecollection() {
    return journeyRecollect.cancel();
  }

  function triggerHomecoming(stampId) {
    if (!stampId || !STAMP_MEMORIES[stampId] || !lastStampsSet.has(stampId)) return false;
    if (journeyRecollect.active) cancelJourneyRecollection();
    homecoming.active = true;
    homecoming.elapsed = 0;
    homecoming.stampId = stampId;
    focusPassportStamp(stampId, true);
    homecomingSpark.visible = true;
    if (stampId === 'midnight_maestro') playCuratorAction('bow');
    return true;
  }

    hubCommissionTargets.push(mHitPlane, mCapBanner, livingScoreHitPlane);
    return {
    group,
    portalTargets,
    passportTargets,
    hubCommissionTargets,
    focusPassportStamp,
    triggerHomecoming,
    notifyUserActivity,
    playCuratorAction,
    triggerConstellationCeremony,
    cancelConstellationCeremony,
    syncMaestroSong,
    triggerMaestroReplay,
    getMaestroConstellationState,
    triggerCuratorsDuet,
    playDuetNote,
    cancelCuratorsDuet,
    getCuratorsDuetState,
    triggerPortalOrchestra,
    cancelPortalOrchestra,
    getPortalOrchestraPhase,
    getPortalOrchestraState,
    triggerPortalConductor,
    cancelPortalConductor,
    handleConductorRay,
    getPortalConductorPhase,
    getPortalConductorState,
    syncLivingScore,
    triggerLivingScoreReplay,
    cancelLivingScoreReplay,
    getLivingScorePhase,
    getLivingScoreState,
    triggerSymphonyOfThirty,
    cancelSymphonyOfThirty,
    setSymphonyTempo,
    nudgeSymphonyTempo,
    queueSymphonyPortal,
    getSymphonyPhase,
    getSymphonyState,
    syncEternalEncore,
    triggerEternalEncore,
    cancelEternalEncore,
    getEternalEncorePhase,
    getEternalEncoreState,
    cancelMaestroReplay,
    cancelOtherHubPerformances,
    syncShowcases,
    triggerJourneyRecollection,
    cancelJourneyRecollection,
    triggerImpossibleQuartet,
    cancelImpossibleQuartet: () => quartet.cancel(),
    getQuartetState: () => quartet.getState(),
    isQuartetActive: () => quartet.isActive(),
    hoverJourneyRay: (ray, sourceId) => journeyRecollect.hoverRay(ray, sourceId),
    hoverJourneyProximity: (worldPos, sourceId) => journeyRecollect.hoverProximity(worldPos, sourceId),
    resolveJourneyXrHover: (rays, proxPoints) => journeyRecollect.resolveXrHover(rays, proxPoints),
    selectJourneyRay: (ray, sourceId) => journeyRecollect.select(ray, sourceId),
    getJourneyRecollectionState: () => journeyRecollect.getDebugState(),
    getHubCommissionState() {
      return {
        astrolabeLoaded,
        curatorLoaded,
        curatorAction,
        curatorClips: [...curatorClips],
      };
    },
    getConstellationState() {
      return {
        unlocked: constellation.unlocked,
        ceremonyActive: constellation.ceremonyActive,
        elapsed: Number(constellation.elapsed.toFixed(3)),
        cometsVisible: constellationTrails.some((t) => t.comet.visible),
        bannerOpacity: Number(constBannerMat.opacity.toFixed(4)),
        curatorAction,
      };
    },
    getDreamState() {
      return {
        active: dream.active,
        elapsed: Number(dream.elapsed.toFixed(3)),
        idleSeconds: Number(dream.idleSeconds.toFixed(3)),
        stampId: dream.stampId,
        lastStampId: dream.lastStampId,
      };
    },
    getHomecomingState() {
      return {
        active: homecoming.active,
        elapsed: Number(homecoming.elapsed.toFixed(3)),
        stampId: homecoming.stampId,
        sparkVisible: homecomingSpark.visible,
        ringScale: Number(archGroup.scale.x.toFixed(4)),
      };
    },
    getPassportFocusState() {
      const linked = focusedStampId && STAMP_MEMORIES[focusedStampId] ? STAMP_MEMORIES[focusedStampId].portals : [];
      return {
        focusedStampId,
        cardOpacity: Number(memCardAlpha.toFixed(4)),
        cardVisible: memCard.visible,
        earnedStamps: [...lastStampsSet],
        linkedPortals: linked,
      };
    },
    getReactiveYield() {
      return {
        gAmb: Number(_reactState.gAmb.toFixed(4)),
        gPortal: Number(_reactState.gPortal.toFixed(4)),
        yieldGain: Number(Math.max(_reactState.gAmb, _reactState.gPortal).toFixed(4)),
      };
    },
    resetReactive() {
      _reactState.gAmb = 0;
      _reactState.gPortal = 0;
      _reactState.rippleT = 99;
      for (let i = 0; i < 3; i++) {
        const ring = archGroup.children[i];
        if (!ring) continue;
        ring.scale.setScalar(1.0);
        if (ringBases[i] && ring.material?.color) ring.material.color.copy(ringBases[i]);
      }
      if (floorMat.uniforms?.uPulse) floorMat.uniforms.uPulse.value = 0;
      if (floorMat.uniforms?.uBass) floorMat.uniforms.uBass.value = 0;
      motes.material.size = _reactState.moteBaseSize;
      motes.material.opacity = _reactState.moteBaseOpacity;
      astroLightWarm.intensity = 2.6;
      astroLightRim.intensity = 1.6;
      astroBackWarm.intensity = 3.4;
      for (const card of portalCards.values()) {
        if (card.veilMat?.uniforms?.uGlow) card.veilMat.uniforms.uGlow.value = 0;
        if (card.arch) card.arch.scale.setScalar(1.0);
      }
    },
    syncPassport(discoveredSet, stampsSet) {
      lastDiscoveredSet = new Set(discoveredSet || []);
      lastStampsSet = new Set(stampsSet || []);
      if (lastStampsSet.size === 0) dream.lastStampId = null;
      constellation.unlocked = ['whale_whisperer', 'orb_keeper', 'time_traveler'].every((id) => lastStampsSet.has(id));
      if (!constellation.unlocked && constellation.ceremonyActive) cancelConstellationCeremony();
      if (focusedStampId && !lastStampsSet.has(focusedStampId)) focusedStampId = null;
      drawLivingPassport(lastDiscoveredSet, lastStampsSet);
      for (const card of portalCards.values()) {
        const disc = Boolean(lastDiscoveredSet.has(card.id));
        drawPortalBannerCanvas(card.bannerCtx, card.title, card.era, card.authorShort, card.accent, disc);
        card.bannerTex.needsUpdate = true;
        card.archMat.color.set(disc ? '#3ce5a4' : card.accent);
      }
    },
    update(dt, time, activeCamera = null, reactiveEnergy = null) {
      const safeDt = Math.max(0, Math.min(dt || 0, 0.25));
      skyMat.uniforms.uTime.value = time;
      floorMat.uniforms.uTime.value = time;
      for (const vm of veilMaterials) vm.uniforms.uTime.value = time;
      archGroup.rotation.y = time * 0.05;
      motes.rotation.y = -time * 0.025;
      for (const p of animatedPreviews) {
        p.obj.rotation.y = 0.42 + time * p.speed;
        p.obj.position.y = 2.52 + Math.sin(time * 1.4 + p.bobPhase) * 0.08;
      }
      if (astrolabePivot) astrolabePivot.rotation.y = time * 0.14;
      if (curatorMixer) curatorMixer.update(safeDt);

      // Sprint 25: Maestro's Constellation live replay & ambient twinkle
      if (maestroGroup.visible && maestro.stars.length > 0) {
        if (maestro.active) {
          maestro.elapsed += safeDt;
          while (maestro.replayIdx < maestro.stars.length && maestro.stars[maestro.replayIdx].t <= maestro.elapsed) {
            const st = maestro.stars[maestro.replayIdx];
            maestro.replayIdx += 1;
            maestro.replayedNotes += 1;
            st.flare = 1.15;
            onMaestroNoteCallback?.({
              key: st.key,
              hz: st.meta.hz,
              harmonicHz: st.meta.hz * 1.498,
              position: [st.pos.x, st.pos.y, st.pos.z],
            });
          }
          // Traveling golden spark gliding accurately between adjacent note timestamps
          if (maestro.stars.length >= 2) {
            const first = maestro.stars[0];
            const last = maestro.stars[maestro.stars.length - 1];
            mSpark.visible = true;
            if (maestro.elapsed <= first.t) {
              mSpark.position.copy(first.pos);
            } else if (maestro.elapsed >= last.t) {
              mSpark.position.copy(last.pos);
            } else {
              let segI = 0;
              for (let i = 0; i < maestro.stars.length - 1; i++) {
                if (maestro.elapsed >= maestro.stars[i].t && maestro.elapsed <= maestro.stars[i + 1].t) {
                  segI = i;
                  break;
                }
              }
              const sA = maestro.stars[segI];
              const sB = maestro.stars[segI + 1];
              const span = Math.max(0.001, sB.t - sA.t);
              const frac = Math.max(0, Math.min(1, (maestro.elapsed - sA.t) / span));
              mSpark.position.lerpVectors(sA.pos, sB.pos, frac);
            }
            mSpark.material.opacity = 0.95;
            mSpark.scale.setScalar(2.4 + Math.sin(maestro.elapsed * 14) * 0.35);
          }
          if (maestro.melodyLine) maestro.melodyLine.mat.opacity = 0.85;
          if (maestro.elapsed >= maestro.duration) {
            maestro.active = false;
            maestro.elapsed = 0;
            maestro.replaysCompleted += 1;
            mSpark.visible = false;
            paintMaestroCaption(false, maestro.stars.length);
            if (curatorLoaded) playCuratorAction('bow');
          }
        } else if (maestro.melodyLine) {
          maestro.melodyLine.mat.opacity = 0.42 + Math.sin(time * 1.3) * 0.1;
        }
        for (let i = 0; i < maestro.stars.length; i++) {
          const st = maestro.stars[i];
          if (st.flare > 0) st.flare = Math.max(0, st.flare - safeDt);
          const f = st.flare > 0 ? Math.sin(Math.PI * (1 - st.flare / 1.15)) : 0;
          const tw = 0.72 + Math.sin(time * 2.2 + i * 1.3) * 0.16;
          st.halo.scale.setScalar(1.45 + f * 2.15 + Math.sin(time * 2.0 + i) * 0.12);
          st.halo.material.opacity = Math.min(1, tw * 0.72 + f * 0.6);
          st.core.scale.setScalar(1.0 + f * 1.4);
          st.core.rotation.y = time * 1.6 + i;
        }
      }

      // Sprint 26: Curator's Duet — golden answer -> visitor 1–4 turn -> intertwined crescendo!
      let duetRingBoost = 0;
      if (duet.phase === 'curator_answering') {
        duet.elapsed += safeDt;
        while (duet.answerIdx < duet.curatorStars.length && duet.curatorStars[duet.answerIdx].t <= duet.elapsed) {
          const st = duet.curatorStars[duet.answerIdx];
          duet.answerIdx += 1;
          duet.curatorNotesPlayed += 1;
          st.flare = 1.15;
          onMaestroNoteCallback?.({
            key: st.key,
            hz: st.hz,
            harmonicHz: st.hz * 0.75,
            position: [st.pos.x, st.pos.y, st.pos.z],
          });
        }
        if (duet.curatorStars.length >= 2) {
          const first = duet.curatorStars[0];
          const last = duet.curatorStars[duet.curatorStars.length - 1];
          duetSpark.visible = true;
          if (duet.elapsed <= first.t) duetSpark.position.copy(first.pos);
          else if (duet.elapsed >= last.t) duetSpark.position.copy(last.pos);
          else {
            let si = 0;
            for (let i = 0; i < duet.curatorStars.length - 1; i++) {
              if (duet.elapsed >= duet.curatorStars[i].t && duet.elapsed <= duet.curatorStars[i + 1].t) { si = i; break; }
            }
            const a = duet.curatorStars[si];
            const b = duet.curatorStars[si + 1];
            const fr = Math.max(0, Math.min(1, (duet.elapsed - a.t) / Math.max(0.001, b.t - a.t)));
            duetSpark.position.lerpVectors(a.pos, b.pos, fr);
          }
          duetSpark.material.opacity = 0.95;
        }
        if (duet.curatorLine) duet.curatorLine.mat.opacity = 0.75;
        if (duet.elapsed >= 4.2) {
          duet.phase = 'visitor_turn';
          duet.elapsed = 0;
          duetSpark.visible = false;
          paintDuetBanner('♪ YOUR TURN · PRESS KEYS 1–4 TO ANSWER ♪', '#2cf0ff');
        }
      } else if (duet.phase === 'visitor_turn') {
        duet.elapsed += safeDt;
        if (duet.elapsed >= 5.5) beginDuetIntertwine();
      } else if (duet.phase === 'intertwined') {
        duet.elapsed += safeDt;
        const env = Math.sin(Math.PI * Math.min(1, duet.elapsed / 4.5));
        duetRingBoost = 0.048 * env;
        duet.ringBoost = duetRingBoost;
        for (const b of duet.bridges) b.mat.opacity = 0.35 + 0.65 * env;
        if (duet.curatorLine) duet.curatorLine.mat.opacity = 0.85;
        if (duet.elapsed >= 4.5) {
          duet.duetsCompleted += 1;
          duet.phase = 'idle';
          duet.elapsed = 0;
          duet.ringBoost = 0;
          for (const b of duet.bridges) b.mat.opacity = 0.25;
          paintMaestroCaption(false, maestro.stars.length);
        }
      }
      if (curatorDuetGroup.visible) {
        for (const st of [...duet.curatorStars, ...duet.visitorStars]) {
          if (st.flare > 0) st.flare = Math.max(0, st.flare - safeDt);
          const f = st.flare > 0 ? Math.sin(Math.PI * (1 - st.flare / 1.15)) : 0;
          st.halo.scale.setScalar(1.35 + f * 2.15 + Math.sin(time * 2.1) * 0.08);
          st.halo.material.opacity = Math.min(1, 0.58 + f * 0.42);
          st.core.scale.setScalar(1.0 + f * 1.25);
          st.core.rotation.y = -time * 1.7;
        }
      }

      // Sprint 27: The Portal Orchestra — 13-portal wave sweep + curtain call + clean restore!
      let orchRingBoost = 0;
      if (orchestra.active) {
        orchestra.elapsed += safeDt;
        const ot = orchestra.elapsed;
        const count = orchestra.portalOrder.length;
        if (ot < 8.0) {
          orchestra.phase = 'wave';
          const stepSec = 7.4 / Math.max(1, count);
          while (orchestra.nextIdx < count && orchestra.nextIdx * stepSec <= ot) {
            const idx = orchestra.nextIdx;
            const id = orchestra.portalOrder[idx];
            const card = portalCards.get(id);
            const pos = orchestra.portalPositions[idx];
            orchestra.nextIdx += 1;
            orchestra.litPortals.add(id);
            orchestra.pulses.set(id, 1.4);
            if (card && pos) {
              onMaestroNoteCallback?.({
                key: id,
                hz: ORCH_NOTES[idx % ORCH_NOTES.length],
                harmonicHz: ORCH_NOTES[idx % ORCH_NOTES.length] * 1.498,
                position: [pos.x, pos.y, pos.z],
              });
              orchSpark.visible = true;
              orchSpark.position.copy(pos);
              orchSpark.material.color.set(card.accent);
              orchSpark.material.opacity = 1.0;
            }
            paintOrchBanner(`♪ PORTAL ORCHESTRA · ${orchestra.litPortals.size} / ${count} WORLDS ♪`, card?.accent || '#2cf0ff');
          }
          // Glide comet spark cleanly between active portal arches
          if (count >= 2 && orchestra.nextIdx > 0) {
            const pA = orchestra.portalPositions[Math.min(count - 1, orchestra.nextIdx - 1)];
            const pB = orchestra.portalPositions[Math.min(count - 1, orchestra.nextIdx)];
            const frac = Math.max(0, Math.min(1, (ot - (orchestra.nextIdx - 1) * stepSec) / stepSec));
            orchSpark.position.lerpVectors(pA, pB, frac);
          }
          if (orchestra.ribbonMat) {
            orchestra.ribbonMat.color.set('#2cf0ff');
            orchestra.ribbonMat.opacity = 0.42 + Math.sin(ot * 4.5) * 0.16;
          }
        } else if (ot < orchestra.duration) {
          orchestra.phase = 'curtain_call';
          const u = (ot - 8.0) / 4.0;
          const env = Math.sin(Math.PI * Math.min(1, u));
          orchRingBoost = 0.052 * env;
          orchestra.ringBoost = orchRingBoost;
          orchSpark.visible = false;
          if (!orchestra.curtainBowFired) {
            orchestra.curtainBowFired = true;
            if (curatorLoaded) playCuratorAction('bow');
            paintOrchBanner(`★ CURTAIN CALL · ${count} WORLDS · 1992 – 1998 ★`, '#ffcf56');
          }
          if (!orchestra.curtainChordFired) {
            orchestra.curtainChordFired = true;
            onMaestroNoteCallback?.({ key: 'curtain', hz: 261.63, harmonicHz: 392.0, position: [0, 6, -10] });
            onMaestroNoteCallback?.({ key: 'curtain2', hz: 523.25, harmonicHz: 659.25, position: [0, 6, -10] });
          }
          if (orchestra.ribbonMat) {
            orchestra.ribbonMat.color.set('#ffcf56');
            orchestra.ribbonMat.opacity = 0.92 * Math.max(0.25, env);
          }
        } else {
          orchestra.active = false;
          orchestra.phase = 'idle';
          orchestra.elapsed = 0;
          orchestra.ringBoost = 0;
          orchestra.orchestrasCompleted += 1;
          restoreAllPortals();
          if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
          else maestroGroup.visible = orchestra.hadMaestroVisible;
        }

        // Update per-portal rim & fill light pulses
        if (orchestra.active) {
          orchestra.portalOrder.forEach((id, idx) => {
            const card = portalCards.get(id);
            if (!card) return;
            let pVal = 0;
            if (orchestra.phase === 'curtain_call') {
              const u = (ot - 8.0) / 4.0;
              pVal = Math.sin(Math.PI * Math.min(1, u)) * (0.78 + 0.22 * Math.sin(ot * 8 + idx * 0.5));
              card.archMat.color.set('#ffcf56').lerp(new THREE.Color(card.accent), 0.45);
            } else {
              const rem = orchestra.pulses.get(id) || 0;
              if (rem > 0) {
                const next = Math.max(0, rem - safeDt);
                orchestra.pulses.set(id, next);
                pVal = Math.sin(Math.PI * (1 - next / 1.4));
                card.archMat.color.set('#ffffff').lerp(new THREE.Color(card.accent), 1 - pVal * 0.72);
              }
            }
            card.arch.scale.setScalar(1.0 + pVal * 0.14);
            card.pFill.intensity = 1.65 + pVal * 6.5;
          });
        }
      }

      // Sprint 28: The Portal Conductor — live 8s sweep + 8s reversed Curator answer!
      conductor.clock += safeDt;
      bBatonPivot.rotation.z = conductor.phase === 'conducting'
        ? -0.45 + Math.sin(time * 5.2) * 0.24
        : (conductor.phase === 'curator_reversing' ? -0.35 + Math.sin(time * 3.6) * 0.16 : -0.58 + Math.sin(time * 1.4) * 0.04);
      // Astra #28 polish: gentle idle sparkle pulsing at baton tip
      batonIdleSpark.material.color.set(
        conductor.phase === 'conducting' ? '#2cf0ff' : '#ffcf56'
      );
      const spPulse = conductor.phase === 'idle'
        ? 0.42 + Math.sin(time * 3.4) * 0.14
        : 0.72 + Math.sin(time * 10.0) * 0.20;
      batonIdleSpark.scale.set(spPulse, spPulse, 1);
      batonIdleSpark.material.opacity = conductor.phase === 'idle'
        ? 0.62 + Math.sin(time * 3.4) * 0.28
        : 0.95;
      let condRingBoost = 0;
      if (conductor.phase !== 'idle') {
        conductor.elapsed += safeDt;
        if (conductor.phase === 'conducting') {
          const remSec = Math.max(1, Math.ceil(CONDUCTOR_DURATION - conductor.elapsed));
          if (remSec !== conductor.lastBannerSec && conductor.elapsed < CONDUCTOR_DURATION) {
            conductor.lastBannerSec = remSec;
            const n = conductor.recorded.length;
            paintConductorBanner(
              n > 0 ? `YOUR TURN · ${remSec}s · ${n} ${n === 1 ? 'NOTE' : 'NOTES'}` : `YOUR TURN · ${remSec}s`,
              '#2cf0ff'
            );
          }
          if (conductor.elapsed >= CONDUCTOR_DURATION) {
            if (conductor.recorded.length === 0) {
              // Empty recording recovery: restore cleanly immediately!
              conductor.phase = 'idle';
              conductor.elapsed = 0;
              conductor.ringBoost = 0;
              conductor.prevPortalByRay.clear();
              conductor.pulses.clear();
              conductor.trailPoints = [];
              restoreConductorVisuals();
              if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
              else maestroGroup.visible = conductor.hadMaestroVisible;
              if (curatorLoaded) playCuratorAction('idle');
              onConductorPhaseCallback?.('idle', { reason: 'empty', count: 0 });
            } else {
              conductor.phase = 'curator_reversing';
              conductor.elapsed = 0;
              conductor.nextReplayIdx = 0;
              conductor.replayedOrder = [];
              conductor.replayedTimes = [];
              conductor.trailPoints = [];
              conductor.bravoShown = false;
              clearConductorTrail();
              conductor.reverseSchedule = conductor.recorded
                .map((ev, seq) => ({
                  id: ev.id,
                  origT: ev.t,
                  seq,
                  replayAt: Math.max(0, CONDUCTOR_DURATION - ev.t),
                }))
                .sort((a, b) => (a.replayAt - b.replayAt) || (b.seq - a.seq));
              batonTipMat.color.set('#ffcf56');
              paintConductorBanner('THE CURATOR ANSWERS', '#ffcf56');
              if (curatorLoaded) playCuratorAction('bow');
              onConductorPhaseCallback?.('curator_reversing', { count: conductor.recorded.length });
            }
          }
        } else if (conductor.phase === 'curator_reversing') {
          const ct = conductor.elapsed;
          while (
            conductor.nextReplayIdx < conductor.reverseSchedule.length &&
            conductor.reverseSchedule[conductor.nextReplayIdx].replayAt <= ct + 1e-6
          ) {
            const ev = conductor.reverseSchedule[conductor.nextReplayIdx++];
            conductor.replayedOrder.push(ev.id);
            conductor.replayedTimes.push(Number((CONDUCTOR_DURATION + ct).toFixed(3)));
            triggerPortalNote(ev.id, true);
          }
          const u = Math.min(1, ct / CONDUCTOR_DURATION);
          condRingBoost = 0.036 * Math.sin(Math.PI * u);
          conductor.ringBoost = condRingBoost;
          if (!conductor.bravoShown && conductor.nextReplayIdx >= conductor.reverseSchedule.length && ct >= 6.8) {
            conductor.bravoShown = true;
            paintConductorBanner('BRAVO!', '#ffcf56');
          }
          if (ct >= CONDUCTOR_DURATION) {
            conductor.phase = 'idle';
            conductor.elapsed = 0;
            conductor.ringBoost = 0;
            conductor.prevPortalByRay.clear();
            conductor.pulses.clear();
            conductor.trailPoints = [];
            conductor.conductorsCompleted += 1;
            const savedCopy = conductor.recorded.map((n) => ({ ...n })).slice(0, CONDUCTOR_MAX_NOTES);
            restoreConductorVisuals();
            syncLivingScore(savedCopy, true);
            if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
            else maestroGroup.visible = conductor.hadMaestroVisible;
            if (curatorLoaded) playCuratorAction('idle');
            onConductorPhaseCallback?.('idle', { reason: 'completed', count: savedCopy.length });
          }
        }

        // Update per-portal rim & fill light pulses while conducting/reversing
        if (conductor.phase !== 'idle') {
          const pulseTargetColor = new THREE.Color(conductor.pulseColorHex);
          for (const card of portalCards.values()) {
            const rem = conductor.pulses.get(card.id) || 0;
            let pVal = 0;
            if (rem > 0) {
              const next = Math.max(0, rem - safeDt);
              conductor.pulses.set(card.id, next);
              pVal = Math.sin(Math.PI * (1 - next / 1.15));
              card.archMat.color.copy(pulseTargetColor).lerp(new THREE.Color(card.accent), 1 - pVal * 0.85);
            } else {
              const disc = Boolean(lastDiscoveredSet.has(card.id));
              card.archMat.color.set(disc ? '#3ce5a4' : card.accent);
            }
            card.arch.scale.setScalar(1.0 + pVal * 0.14);
            card.pFill.intensity = 1.65 + pVal * 6.5;
          }
        }
      }

      // Sprint 29: The Living Score — idle star twinkle + gold reverse retrace replay!
      let lsRingBoost = 0;
      const shouldShowLS = livingScore.stars.length > 0 && !focusedStampId && !orchestra.active && conductor.phase === 'idle' && symphony.phase === 'idle' && eternalEncore.phase === 'idle';
      livingScoreGroup.visible = shouldShowLS || livingScore.replaying;
      if (livingScore.stars.length > 0 && !livingScore.replaying) {
        livingScore.stars.forEach((s, idx) => {
          const tw = 0.88 + 0.16 * Math.sin(time * 2.2 + idx * 0.8);
          s.halo.scale.set(1.25 * tw, 1.25 * tw, 1);
          s.core.rotation.y += safeDt * 1.4;
        });
      }
      if (livingScore.replaying) {
        livingScore.elapsed += safeDt;
        const lt = livingScore.elapsed;
        const stars = livingScore.stars;
        const n = stars.length;
        const stepSec = Math.min(0.85, (livingScore.duration - 0.9) / Math.max(1, n));
        while (livingScore.nextRevIdx < n && livingScore.nextRevIdx * stepSec <= lt) {
          const sIdx = (n - 1) - livingScore.nextRevIdx; // exact reverse!
          const s = stars[sIdx];
          livingScore.nextRevIdx += 1;
          livingScore.replayedOrder.push(s.id);
          s.flare = 1.0;
          s.halo.material.color.set('#ffcf56');
          livingScore.pulses.set(s.id, 1.1);
          const pPos = getPortalLocalCenter(s.id);
          const hz = getPortalNoteHz(s.id);
          onMaestroNoteCallback?.({
            key: s.id,
            hz,
            harmonicHz: hz * 1.498,
            position: pPos ? [pPos.x, pPos.y, pPos.z] : [s.pos.x, s.pos.y, s.pos.z],
          });
          onLivingScoreHapticCallback?.();
          livingScoreSpark.visible = true;
          livingScoreSpark.position.copy(s.pos);
          livingScoreSpark.material.opacity = 1.0;
          const tp = s.pos.clone();
          if (livingScore.trailPts.length > 0 && livingScore.trailPts[livingScore.trailPts.length - 1].distanceTo(tp) < 0.05) {
            tp.y += 0.25;
          }
          livingScore.trailPts.push(tp);
          rebuildLivingScoreTrail();
        }
        // Glide spark between consecutive retraced stars
        if (n >= 2 && livingScore.nextRevIdx > 0 && livingScore.nextRevIdx < n) {
          const sA = stars[(n - 1) - (livingScore.nextRevIdx - 1)];
          const sB = stars[(n - 1) - livingScore.nextRevIdx];
          const frac = Math.max(0, Math.min(1, (lt - (livingScore.nextRevIdx - 1) * stepSec) / Math.max(0.01, stepSec)));
          livingScoreSpark.position.lerpVectors(sA.pos, sB.pos, frac);
        }
        for (const s of stars) {
          if (s.flare > 0) {
            s.flare = Math.max(0, s.flare - safeDt * 1.2);
            const sc = 1.25 + s.flare * 1.15;
            s.halo.scale.set(sc, sc, 1);
            s.core.rotation.y += safeDt * 5.0;
          }
        }
        const u = Math.min(1, lt / livingScore.duration);
        lsRingBoost = 0.030 * Math.sin(Math.PI * u);
        livingScore.ringBoost = lsRingBoost;
        for (const card of portalCards.values()) {
          const rem = livingScore.pulses.get(card.id) || 0;
          let pVal = 0;
          if (rem > 0) {
            const next = Math.max(0, rem - safeDt);
            livingScore.pulses.set(card.id, next);
            pVal = Math.sin(Math.PI * (1 - next / 1.1));
            card.archMat.color.set('#ffcf56').lerp(new THREE.Color(card.accent), 1 - pVal * 0.85);
          } else {
            const disc = Boolean(lastDiscoveredSet.has(card.id));
            card.archMat.color.set(disc ? '#3ce5a4' : card.accent);
          }
          card.arch.scale.setScalar(1.0 + pVal * 0.11);
          card.pFill.intensity = 1.65 + pVal * 4.5;
        }
        if (lt >= livingScore.duration) {
          livingScore.replaying = false;
          livingScore.elapsed = 0;
          livingScore.ringBoost = 0;
          livingScore.trailPts = [];
          livingScore.pulses.clear();
          livingScore.replaysCompleted += 1;
          restoreLivingScorePortals();
          if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
          else maestroGroup.visible = livingScore.hadMaestroVisible;
          if (curatorLoaded) playCuratorAction('idle');
        }
      }

      // Sprint 30: The Symphony of Thirty — 30-beat halo + procedural 3D Golden Crown!
      let symRingBoost = 0;
      if (symphony.phase === 'conducting_30') {
        symphony.beatAccum += safeDt * symphony.tempo;
        while (symphony.phase === 'conducting_30' && symphony.beatAccum >= SYMPHONY_BASE_BEAT_SEC) {
          symphony.beatAccum -= SYMPHONY_BASE_BEAT_SEC;
          const bIdx = symphony.beatsCompleted;
          const portalId = symphony.queuedPortalId || sortedExhibits[bIdx % sortedExhibits.length]?.exhibitId;
          symphony.queuedPortalId = null;
          symphony.beatsCompleted += 1;
          symphony.beatFlare[bIdx] = 1.0;
          if (portalId) {
            symphony.playedPortals.push(portalId);
            symphony.pulses.set(portalId, 0.9);
            const pPos = getPortalLocalCenter(portalId);
            const hz = getPortalNoteHz(portalId);
            onMaestroNoteCallback?.({
              key: portalId,
              hz,
              harmonicHz: hz * 1.498,
              position: pPos ? [pPos.x, pPos.y, pPos.z] : [0, 8, -6],
            });
            onLivingScoreHapticCallback?.();
          }
          paintSymphonyBanner();
          if (symphony.beatsCompleted >= SYMPHONY_TOTAL_BEATS) {
            symphony.phase = 'crown_finale';
            symphony.finaleElapsed = 0;
            syncEternalEncore(symphony.playedPortals, true); // Sprint 31: persist exact 30-portal performance!
            buildGoldenCrown();
            paintSymphonyBanner();
            if (curatorLoaded) playCuratorAction('bow');
            onMaestroNoteCallback?.({ key: 'crown1', hz: 261.63, harmonicHz: 392.0, position: [0, 14, -2.2] });
            onMaestroNoteCallback?.({ key: 'crown2', hz: 523.25, harmonicHz: 659.25, position: [0, 14, -2.2] });
            onMaestroNoteCallback?.({ key: 'crown3', hz: 783.99, harmonicHz: 1046.5, position: [0, 14, -2.2] });
            onLivingScoreHapticCallback?.();
            onSymphonyPhaseCallback?.('crown_finale', { beats: SYMPHONY_TOTAL_BEATS });
            break;
          }
        }
        // Animate instanced 30-beat halo beads
        if (symphony.haloInstanced) {
          for (let i = 0; i < SYMPHONY_TOTAL_BEATS; i++) {
            const ang = (i / SYMPHONY_TOTAL_BEATS) * Math.PI * 2 - Math.PI / 2;
            const lit = i < symphony.beatsCompleted;
            if (symphony.beatFlare[i] > 0) symphony.beatFlare[i] = Math.max(0, symphony.beatFlare[i] - safeDt * 2.2);
            const sc = lit ? 1.05 + symphony.beatFlare[i] * 0.55 : 0.62;
            _symDummy.position.set(
              SYMPHONY_HALO_CENTER.x + Math.cos(ang) * SYMPHONY_HALO_RADIUS,
              SYMPHONY_HALO_CENTER.y + (lit ? Math.sin(time * 2.6 + i * 0.35) * 0.14 : 0),
              SYMPHONY_HALO_CENTER.z + Math.sin(ang) * SYMPHONY_HALO_RADIUS
            );
            _symDummy.rotation.set(lit ? time * 1.4 : 0, -ang + (lit ? time * 0.9 : 0), 0);
            _symDummy.scale.setScalar(sc);
            _symDummy.updateMatrix();
            symphony.haloInstanced.setMatrixAt(i, _symDummy.matrix);
            symphony.haloInstanced.setColorAt(
              i,
              lit ? _symColor.set('#ffdf6b').lerp(new THREE.Color('#2cf0ff'), symphony.beatFlare[i] * 0.45) : _symColor.set('#4a3714')
            );
          }
          symphony.haloInstanced.instanceMatrix.needsUpdate = true;
          if (symphony.haloInstanced.instanceColor) symphony.haloInstanced.instanceColor.needsUpdate = true;
        }
        for (const card of portalCards.values()) {
          const rem = symphony.pulses.get(card.id) || 0;
          let pVal = 0;
          if (rem > 0) {
            const next = Math.max(0, rem - safeDt);
            symphony.pulses.set(card.id, next);
            pVal = Math.sin(Math.PI * (1 - next / 0.9));
            card.archMat.color.set('#ffcf56').lerp(new THREE.Color(card.accent), 1 - pVal * 0.85);
          } else {
            const disc = Boolean(lastDiscoveredSet.has(card.id));
            card.archMat.color.set(disc ? '#3ce5a4' : card.accent);
          }
          card.arch.scale.setScalar(1.0 + pVal * 0.13);
          card.pFill.intensity = 1.65 + pVal * 5.8;
        }
      } else if (symphony.phase === 'crown_finale') {
        symphony.finaleElapsed += safeDt;
        const ft = symphony.finaleElapsed;
        const u = Math.min(1, ft / SYMPHONY_FINALE_SEC);
        const alpha = ft < 0.5 ? ft / 0.5 : (ft > 3.1 ? Math.max(0, (SYMPHONY_FINALE_SEC - ft) / 0.9) : 1.0);
        const env = Math.sin(Math.PI * u);
        symRingBoost = 0.055 * env;
        symphony.ringBoost = symRingBoost;
        for (const m of symphony.crownMats) m.opacity = alpha * (m.isSpriteMaterial ? 0.88 : 1.0);
        symphonyCrownGroup.rotation.y = ft * 0.55;
        symphonyCrownGroup.position.y = 13.85 + Math.sin(ft * 2.0) * 0.14;
        symphonyCrownGroup.scale.setScalar(0.80 + alpha * 0.15);
        if (symphony.haloInstanced) {
          for (let i = 0; i < SYMPHONY_TOTAL_BEATS; i++) {
            const ang = (i / SYMPHONY_TOTAL_BEATS) * Math.PI * 2 - Math.PI / 2 + ft * 0.25;
            _symDummy.position.set(
              SYMPHONY_HALO_CENTER.x + Math.cos(ang) * (SYMPHONY_HALO_RADIUS * (1 + env * 0.06)),
              SYMPHONY_HALO_CENTER.y + Math.sin(ft * 3.0 + i * 0.4) * 0.18,
              SYMPHONY_HALO_CENTER.z + Math.sin(ang) * (SYMPHONY_HALO_RADIUS * (1 + env * 0.06))
            );
            _symDummy.rotation.set(ft * 1.8, -ang, 0);
            _symDummy.scale.setScalar(1.15 * Math.max(0.4, alpha));
            _symDummy.updateMatrix();
            symphony.haloInstanced.setMatrixAt(i, _symDummy.matrix);
            symphony.haloInstanced.setColorAt(i, _symColor.set('#ffdf6b'));
          }
          symphony.haloInstanced.instanceMatrix.needsUpdate = true;
          if (symphony.haloInstanced.instanceColor) symphony.haloInstanced.instanceColor.needsUpdate = true;
        }
        portalCards.forEach((card, id) => {
          const pVal = env * (0.78 + 0.22 * Math.sin(ft * 7.5 + (PORTAL_META[id]?.order ?? 0) * 0.5));
          card.archMat.color.set('#ffcf56').lerp(new THREE.Color(card.accent), 0.35);
          card.arch.scale.setScalar(1.0 + pVal * 0.14);
          card.pFill.intensity = 1.65 + pVal * 6.5;
        });
        if (ft >= SYMPHONY_FINALE_SEC) {
          symphony.phase = 'idle';
          symphony.beatsCompleted = 0;
          symphony.beatAccum = 0;
          symphony.finaleElapsed = 0;
          symphony.ringBoost = 0;
          symphony.pulses.clear();
          symphony.symphoniesCompleted += 1;
          clearSymphonyVisuals();
          restoreSymphonyPortals();
          maestroStarsGroup.visible = true;
          livingScoreGroup.visible = livingScore.stars.length > 0 && !focusedStampId;
          if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
          else maestroGroup.visible = symphony.hadMaestroVisible;
          if (curatorLoaded) playCuratorAction('idle');
          onSymphonyPhaseCallback?.('idle', { reason: 'completed' });
        }
      }

      // Sprint 31: The Eternal Encore — 30-beat remembered replay beneath Golden Crown + 13-portal salute!
      let eeRingBoost = 0;
      if (eternalEncore.phase === 'eternal_replaying') {
        eternalEncore.beatAccum += safeDt;
        const total = eternalEncore.savedSequence.length;
        while (eternalEncore.phase === 'eternal_replaying' && eternalEncore.beatAccum >= ETERNAL_BEAT_SEC) {
          eternalEncore.beatAccum -= ETERNAL_BEAT_SEC;
          const bIdx = eternalEncore.beatsCompleted;
          const portalId = eternalEncore.savedSequence[bIdx];
          eternalEncore.beatsCompleted += 1;
          if (bIdx < SYMPHONY_TOTAL_BEATS) eternalEncore.beatFlare[bIdx] = 1.0;
          if (portalId) {
            eternalEncore.replayedPortals.push(portalId);
            eternalEncore.pulses.set(portalId, 0.7);
            const pPos = getPortalLocalCenter(portalId);
            const hz = getPortalNoteHz(portalId);
            onMaestroNoteCallback?.({
              key: portalId,
              hz,
              harmonicHz: hz * 1.498,
              position: pPos ? [pPos.x, pPos.y, pPos.z] : [0, 8, -6],
            });
            onLivingScoreHapticCallback?.();
          }
          paintConductorBanner(`★ ETERNAL ENCORE · BEAT ${eternalEncore.beatsCompleted} / ${total} ★`, '#ffcf56');
          if (eternalEncore.beatsCompleted >= total) {
            eternalEncore.phase = 'eternal_salute';
            eternalEncore.saluteElapsed = 0;
            paintConductorBanner('★ ETERNAL ENCORE · 13-PORTAL SALUTE ★', '#2cf0ff');
            if (curatorLoaded) playCuratorAction('bow');
            onMaestroNoteCallback?.({ key: 'salute1', hz: 261.63, harmonicHz: 392.0, position: [0, 12, -4] });
            onMaestroNoteCallback?.({ key: 'salute2', hz: 523.25, harmonicHz: 659.25, position: [0, 12, -4] });
            onMaestroNoteCallback?.({ key: 'salute3', hz: 783.99, harmonicHz: 1046.5, position: [0, 12, -4] });
            onLivingScoreHapticCallback?.();
            onEternalEncorePhaseCallback?.('eternal_salute', { count: total });
            break;
          }
        }
        symphonyCrownGroup.rotation.y = time * 0.45;
        symphonyCrownGroup.position.y = 13.85 + Math.sin(time * 2.0) * 0.14;
        if (symphony.haloInstanced) {
          for (let i = 0; i < SYMPHONY_TOTAL_BEATS; i++) {
            const ang = (i / SYMPHONY_TOTAL_BEATS) * Math.PI * 2 - Math.PI / 2;
            const lit = i < eternalEncore.beatsCompleted;
            if (eternalEncore.beatFlare[i] > 0) eternalEncore.beatFlare[i] = Math.max(0, eternalEncore.beatFlare[i] - safeDt * 2.8);
            const sc = lit ? 1.05 + eternalEncore.beatFlare[i] * 0.55 : 0.62;
            _symDummy.position.set(
              SYMPHONY_HALO_CENTER.x + Math.cos(ang) * SYMPHONY_HALO_RADIUS,
              SYMPHONY_HALO_CENTER.y + (lit ? Math.sin(time * 2.8 + i * 0.35) * 0.14 : 0),
              SYMPHONY_HALO_CENTER.z + Math.sin(ang) * SYMPHONY_HALO_RADIUS
            );
            _symDummy.rotation.set(lit ? time * 1.6 : 0, -ang, 0);
            _symDummy.scale.setScalar(sc);
            _symDummy.updateMatrix();
            symphony.haloInstanced.setMatrixAt(i, _symDummy.matrix);
            symphony.haloInstanced.setColorAt(
              i,
              lit ? _symColor.set('#ffdf6b').lerp(new THREE.Color('#2cf0ff'), eternalEncore.beatFlare[i] * 0.65) : _symColor.set('#4a3714')
            );
          }
          symphony.haloInstanced.instanceMatrix.needsUpdate = true;
          if (symphony.haloInstanced.instanceColor) symphony.haloInstanced.instanceColor.needsUpdate = true;
        }
        for (const card of portalCards.values()) {
          const rem = eternalEncore.pulses.get(card.id) || 0;
          let pVal = 0;
          if (rem > 0) {
            const next = Math.max(0, rem - safeDt);
            eternalEncore.pulses.set(card.id, next);
            pVal = Math.sin(Math.PI * (1 - next / 0.7));
            card.archMat.color.set('#ffcf56').lerp(new THREE.Color(card.accent), 1 - pVal * 0.85);
          } else {
            const disc = Boolean(lastDiscoveredSet.has(card.id));
            card.archMat.color.set(disc ? '#3ce5a4' : card.accent);
          }
          card.arch.scale.setScalar(1.0 + pVal * 0.13);
          card.pFill.intensity = 1.65 + pVal * 5.8;
        }
      } else if (eternalEncore.phase === 'eternal_salute') {
        eternalEncore.saluteElapsed += safeDt;
        const st = eternalEncore.saluteElapsed;
        const u = Math.min(1, st / ETERNAL_SALUTE_SEC);
        const env = Math.sin(Math.PI * u);
        const alpha = st > 2.0 ? Math.max(0, (ETERNAL_SALUTE_SEC - st) / 0.8) : 1.0;
        eeRingBoost = 0.052 * env;
        eternalEncore.ringBoost = eeRingBoost;
        for (const m of symphony.crownMats) m.opacity = alpha * (m.isSpriteMaterial ? 0.88 : 1.0);
        symphonyCrownGroup.rotation.y = time * 0.85;
        symphonyCrownGroup.position.y = 13.85 + Math.sin(st * 2.5) * 0.14;
        symphonyCrownGroup.scale.setScalar(0.88 + env * 0.10);
        if (symphony.haloInstanced) {
          for (let i = 0; i < SYMPHONY_TOTAL_BEATS; i++) {
            const ang = (i / SYMPHONY_TOTAL_BEATS) * Math.PI * 2 - Math.PI / 2 + st * 0.35;
            _symDummy.position.set(
              SYMPHONY_HALO_CENTER.x + Math.cos(ang) * (SYMPHONY_HALO_RADIUS * (1 + env * 0.06)),
              SYMPHONY_HALO_CENTER.y + Math.sin(st * 3.5 + i * 0.4) * 0.16,
              SYMPHONY_HALO_CENTER.z + Math.sin(ang) * (SYMPHONY_HALO_RADIUS * (1 + env * 0.06))
            );
            _symDummy.rotation.set(st * 2.0, -ang, 0);
            _symDummy.scale.setScalar(1.18 * Math.max(0.4, alpha));
            _symDummy.updateMatrix();
            symphony.haloInstanced.setMatrixAt(i, _symDummy.matrix);
            symphony.haloInstanced.setColorAt(i, i % 2 === 0 ? _symColor.set('#ffdf6b') : _symColor.set('#2cf0ff'));
          }
          symphony.haloInstanced.instanceMatrix.needsUpdate = true;
          if (symphony.haloInstanced.instanceColor) symphony.haloInstanced.instanceColor.needsUpdate = true;
        }
        portalCards.forEach((card, id) => {
          const pVal = env * (0.82 + 0.18 * Math.sin(st * 8.0 + (PORTAL_META[id]?.order ?? 0) * 0.5));
          card.archMat.color.set('#2cf0ff').lerp(new THREE.Color('#ffcf56'), 0.5 + 0.5 * Math.sin(st * 6.0));
          card.arch.scale.setScalar(1.0 + pVal * 0.14);
          card.pFill.intensity = 1.65 + pVal * 6.8;
        });
        if (st >= ETERNAL_SALUTE_SEC) {
          eternalEncore.phase = 'idle';
          eternalEncore.beatsCompleted = 0;
          eternalEncore.beatAccum = 0;
          eternalEncore.saluteElapsed = 0;
          eternalEncore.ringBoost = 0;
          eternalEncore.pulses.clear();
          eternalEncore.eternalEncoresCompleted += 1;
          clearSymphonyVisuals();
          restoreSymphonyPortals();
          maestroStarsGroup.visible = true;
          livingScoreGroup.visible = livingScore.stars.length > 0 && !focusedStampId;
          if (maestro.stars.length > 0) paintMaestroCaption(false, maestro.stars.length);
          else maestroGroup.visible = eternalEncore.hadMaestroVisible;
          if (curatorLoaded) playCuratorAction('idle');
          onEternalEncorePhaseCallback?.('idle', { reason: 'completed' });
        }
      }

      // Sprint 19: Constellation of Memory animation & ceremony
      let constTrailSurge = 0;
      let constRingBoost = 0;
      if (constellation.ceremonyActive) {
        constellation.elapsed += safeDt;
        const ct = constellation.elapsed;
        constTrailSurge = ct < 2.2 ? 1.0 : Math.max(0, 1.0 - (ct - 2.2) / 2.4);
        constRingBoost = ct < 2.6 ? Math.sin((ct / 2.6) * Math.PI) * 0.055 : 0;
        for (const tr of constellationTrails) {
          if (ct <= 2.40) {
            const u = Math.min(1, ct / 2.40);
            tr.comet.visible = true;
            tr.comet.position.copy(tr.curve.getPoint(u));
            tr.comet.material.opacity = 1.0;
            tr.comet.scale.setScalar(2.3 + Math.sin(ct * 16.0) * 0.42);
          } else {
            tr.comet.visible = false;
            tr.comet.material.opacity = 0;
          }
        }
        let bAlpha = 0;
        if (ct >= 0.9 && ct < 1.35) bAlpha = (ct - 0.9) / 0.45;
        else if (ct >= 1.35 && ct < 5.5) bAlpha = 1.0;
        else if (ct >= 5.5 && ct < 6.2) bAlpha = 1.0 - (ct - 5.5) / 0.7;
        constBannerMat.opacity = Math.max(0, Math.min(1, bAlpha));
        constBanner.visible = bAlpha > 0.01;
        if (ct >= 6.2) {
          cancelConstellationCeremony();
        }
      }
      const targetConstO = constellation.unlocked
        ? (constellation.ceremonyActive ? 1.0 : (focusedStampId ? 0.18 : 0.48))
        : 0;
      constellation.opacity += (targetConstO - constellation.opacity) * Math.min(1, safeDt * 4.0);
      const co = constellation.opacity;
      const breath = 0.88 + 0.12 * Math.sin(time * 1.4);
      for (const m of [whaleMotif, handMotif, orbMotif]) {
        m.pMat.opacity = co * breath;
        m.lMat.opacity = co * 0.62 * breath;
      }
      whaleMotif.g.position.y = 10.6 + Math.sin(time * 0.9) * 0.16;
      handMotif.g.position.y = 12.6 + Math.sin(time * 0.9 + 1.8) * 0.16;
      orbMotif.g.position.y = 10.6 + Math.sin(time * 0.9 + 3.6) * 0.16;
      leyMat.opacity = co * (0.36 + constTrailSurge * 0.64);
      for (const tr of constellationTrails) {
        tr.mat.opacity = constellation.unlocked ? Math.max(co * 0.18, constTrailSurge * 0.82) : 0;
      }

      // WebXR gaze dwell auto-focus (0.45 s looking straight at a passport badge; suppressed during Recollect)
      if (!journeyRecollect.active && activeCamera && lastStampsSet.size > 0 && activeCamera.isPerspectiveCamera) {
        gazeRay.setFromCamera(gazeCenter, activeCamera);
        const pillHits = gazeRay.intersectObjects(passportTargets.slice(0, 4), false);
        const hitId = pillHits[0]?.object?.userData?.passportStampId || null;
        if (hitId && lastStampsSet.has(hitId)) {
          if (hitId === gazeStampId) {
            gazeHold += safeDt;
            if (gazeHold >= 0.45 && focusedStampId !== hitId) focusPassportStamp(hitId);
          } else {
            gazeStampId = hitId;
            gazeHold = 0;
          }
        } else {
          gazeStampId = null;
          gazeHold = 0;
        }
      } else {
        gazeStampId = null;
        gazeHold = 0;
      }

      // "The Museum Awakens" homecoming spark + synchronized orbital ring pulse (5.15 s)
      if (homecoming.active) {
        dream.active = false;
        dream.idleSeconds = 0;
        homecoming.elapsed += safeDt;
        const ht = homecoming.elapsed;
        if (ht <= 1.15 && activeCurve) {
          const u = 1.0 - Math.min(1, ht / 1.15);
          homecomingSpark.visible = true;
          homecomingSpark.position.copy(activeCurve.getPoint(u));
          homecomingSpark.material.opacity = 1.0;
          homecomingSpark.scale.setScalar(1.9 + Math.sin(ht * 14.0) * 0.35);
        } else {
          homecomingSpark.visible = false;
        }
        const ringPulse = ht < 2.2 ? Math.sin((ht / 2.2) * Math.PI) : 0;
        archGroup.scale.setScalar(1.0 + ringPulse * 0.045);
        if (ht >= 5.15) {
          homecoming.active = false;
          homecomingSpark.visible = false;
          archGroup.scale.setScalar(1.0);
          focusPassportStamp(null, true);
        }
      } else if (lastStampsSet.size > 0 && !journeyRecollect.active && !maestro.active && duet.phase === 'idle' && !orchestra.active && conductor.phase === 'idle' && !livingScore.replaying && symphony.phase === 'idle' && eternalEncore.phase === 'idle' && (!focusedStampId || dream.active)) {
        // "The Museum Dreams" — after 8 s idle, reminisce through earned stamps every 12 s!
        dream.idleSeconds += safeDt;
        if (!dream.active && dream.idleSeconds >= dream.nextAt) {
          const nextId = pickNextDreamStamp();
          if (nextId) {
            dream.active = true;
            dream.elapsed = 0;
            dream.stampId = nextId;
            dream.lastStampId = nextId;
            focusPassportStamp(nextId, true);
          }
          dream.nextAt = dream.idleSeconds + 12.0;
        }
        if (dream.active) {
          dream.elapsed += safeDt;
          const dtDream = dream.elapsed;
          if (dtDream <= 1.35 && activeCurve) {
            const u = 1.0 - Math.min(1, dtDream / 1.35);
            homecomingSpark.visible = true;
            homecomingSpark.position.copy(activeCurve.getPoint(u));
            homecomingSpark.material.opacity = 0.65;
            homecomingSpark.scale.setScalar(1.45 + Math.sin(dtDream * 8.0) * 0.2);
          } else {
            homecomingSpark.visible = false;
          }
          const softPulse = dtDream < 2.6 ? Math.sin((dtDream / 2.6) * Math.PI) : 0;
          archGroup.scale.setScalar(1.0 + softPulse * 0.018);
          if (dtDream >= 5.0) {
            dream.active = false;
            homecomingSpark.visible = false;
            archGroup.scale.setScalar(1.0);
            focusPassportStamp(null, true);
          }
        } else {
          archGroup.scale.setScalar(1.0);
        }
      } else if (constellation.ceremonyActive) {
        archGroup.scale.setScalar(1.0 + constRingBoost);
      } else if (duet.phase === 'intertwined') {
        archGroup.scale.setScalar(1.0 + duetRingBoost);
      } else if (orchestra.phase === 'curtain_call') {
        archGroup.scale.setScalar(1.0 + orchRingBoost);
      } else if (conductor.phase === 'curator_reversing') {
        archGroup.scale.setScalar(1.0 + condRingBoost);
      } else if (livingScore.replaying) {
        archGroup.scale.setScalar(1.0 + lsRingBoost);
      } else if (symphony.phase === 'crown_finale') {
        archGroup.scale.setScalar(1.0 + symRingBoost);
      } else if (eternalEncore.phase === 'eternal_salute') {
        archGroup.scale.setScalar(1.0 + eeRingBoost);
      } else {
        archGroup.scale.setScalar(1.0);
      }

      // Smooth fade/scale commemorative memory card + crisper pulsing linked portal tether
      const targetA = focusedStampId ? (dream.active ? 0.84 : 1.0) : 0;
      const step = safeDt / 0.25;
      if (Math.abs(memCardAlpha - targetA) > 0.001) {
        memCardAlpha = memCardAlpha < targetA ? Math.min(targetA, memCardAlpha + step) : Math.max(targetA, memCardAlpha - step);
      } else {
        memCardAlpha = targetA;
      }
      memCard.visible = memCardAlpha > 0.01;
      memCardMat.opacity = memCardAlpha;
      memCard.scale.setScalar(0.92 + memCardAlpha * 0.08);
      memCard.position.y = 10.45 + Math.sin(time * 1.6) * 0.08;
      tetherLine.visible = memCardAlpha > 0.01 && Boolean(focusedStampId);
      tetherMat.opacity = memCardAlpha * (0.78 + 0.22 * Math.sin(time * 4.5));

      const idleOwnsPortals = !journeyRecollect.active && !quartet.isActive() && !orchestra.active && conductor.phase === 'idle' && !livingScore.replaying && symphony.phase === 'idle' && eternalEncore.phase === 'idle';
      if (!idleOwnsPortals && _reactState.wasIdlePortals && journeyRecollect.active) {
        // Recollection writes neither pFill nor arch.scale — clear any ripple boost once!
        for (const card of portalCards.values()) {
          if (card.pFill) card.pFill.intensity = 1.65;
          if (card.arch) card.arch.scale.setScalar(1.0);
        }
      }
      _reactState.wasIdlePortals = idleOwnsPortals;

      // Track D Hub Ambient + Portal audio reactivity (never touches archGroup.scale, banners, plaques, or archival previews!)
      const rf = reactiveEnergy;
      if (!rf) {
        _reactState.gAmb = 0;
        _reactState.gPortal = 0;
        _reactState.rippleT = 99;
        for (let i = 0; i < 3; i++) {
          const ring = archGroup.children[i];
          if (!ring) continue;
          ring.scale.setScalar(1.0);
          if (ringBases[i] && ring.material?.color) ring.material.color.copy(ringBases[i]);
        }
        if (floorMat.uniforms?.uPulse) floorMat.uniforms.uPulse.value = 0;
        if (floorMat.uniforms?.uBass) floorMat.uniforms.uBass.value = 0;
        motes.material.size = _reactState.moteBaseSize;
        motes.material.opacity = _reactState.moteBaseOpacity;
        astroLightWarm.intensity = 2.6;
        astroLightRim.intensity = 1.6;
        astroBackWarm.intensity = 3.4;
        for (const card of portalCards.values()) {
          if (card.veilMat?.uniforms?.uGlow) card.veilMat.uniforms.uGlow.value = 0;
          if (card.arch && idleOwnsPortals) card.arch.scale.setScalar(1.0);
        }
      } else {
        let tAmb = 1.0;
        let tPortal = 1.0;
        if (symphony.phase !== 'idle') { tAmb = Math.min(tAmb, 0.20); tPortal = 0; }
        if (eternalEncore.phase !== 'idle') { tAmb = Math.min(tAmb, 0.20); tPortal = 0; }
        if (conductor.phase !== 'idle') { tAmb = Math.min(tAmb, 0.25); tPortal = 0; }
        if (orchestra.active) { tAmb = Math.min(tAmb, 0.25); tPortal = 0; }
        if (livingScore.replaying) { tAmb = Math.min(tAmb, 0.30); tPortal = 0; }
        if (duet.phase !== 'idle') { tAmb = Math.min(tAmb, 0.30); tPortal = Math.min(tPortal, 0.30); }
        if (journeyRecollect.active) { tAmb = Math.min(tAmb, 0.35); tPortal = 0; }
        if (quartet.isActive()) { tAmb = Math.min(tAmb, 0.30); tPortal = 0; }
        if (maestro.active) { tAmb = Math.min(tAmb, 0.50); tPortal = Math.min(tPortal, 0.50); }
        if (constellation.ceremonyActive || homecoming.active) { tAmb = Math.min(tAmb, 0.50); tPortal = Math.min(tPortal, 0.30); }
        if (focusedStampId || dream.active) { tAmb = Math.min(tAmb, 0.60); tPortal = Math.min(tPortal, 0.40); }
        const aA = 1 - Math.exp(-safeDt / (tAmb < _reactState.gAmb ? 0.35 : 1.2));
        const aP = 1 - Math.exp(-safeDt / (tPortal < _reactState.gPortal ? 0.35 : 1.2));
        _reactState.gAmb += (tAmb - _reactState.gAmb) * aA;
        _reactState.gPortal += (tPortal - _reactState.gPortal) * aP;
        const rGain = rf.active ? (rf.gain ?? 1.0) : 0;
        const gA = _reactState.gAmb * rGain;
        const gP = _reactState.gPortal * rGain;
        const rBass = rf.active ? (rf.bass ?? 0) : 0;
        const rSyn = rf.active ? (rf.synths ?? rf.mid ?? 0) : 0;
        const rFx = rf.active ? (rf.fx ?? rf.high ?? 0) : 0;
        const rPulse = rf.active ? (rf.drumsPulse ?? rf.beatPulse ?? 0) : 0;
        const rEnergy = rf.active ? (rf.energy ?? (rBass + rSyn + rFx) / 3) : 0;

        if (rf.active && rf.downbeat) _reactState.rippleT = 0;
        else _reactState.rippleT = Math.min(99, _reactState.rippleT + safeDt);

        const rDrivers = [rPulse, rSyn, rBass];
        for (let i = 0; i < 3; i++) {
          const ring = archGroup.children[i];
          if (!ring || !ringBases[i]) continue;
          const mixAmt = Math.min(0.22, rDrivers[i] * gA * 0.22);
          ring.material.color.copy(ringBases[i]).lerp(_reactWhite, mixAmt);
          ring.scale.setScalar(1.0 + Math.min(0.025, 0.012 * rBass * gA));
        }
        if (floorMat.uniforms?.uPulse) floorMat.uniforms.uPulse.value = Math.min(1.5, rPulse * gA);
        if (floorMat.uniforms?.uBass) floorMat.uniforms.uBass.value = Math.min(1.5, rBass * gA);
        motes.material.size = _reactState.moteBaseSize * (1 + Math.min(0.35, 0.25 * rFx * gA));
        motes.material.opacity = Math.min(1.0, _reactState.moteBaseOpacity * (1 + 0.12 * rEnergy * gA));
        astroLightWarm.intensity = 2.6 * (1 + Math.min(0.45, 0.25 * rSyn * gA));
        astroLightRim.intensity = 1.6 * (1 + Math.min(0.55, 0.30 * rFx * gA));
        astroBackWarm.intensity = 3.4 * (1 + Math.min(0.40, 0.20 * rEnergy * gA));

        const midIdx = (portalCount - 1) * 0.5;
        if (idleOwnsPortals) {
          _linkedSet.clear();
          const memPortals = focusedStampId && STAMP_MEMORIES[focusedStampId] ? STAMP_MEMORIES[focusedStampId].portals : null;
          if (memPortals) {
            for (let i = 0; i < memPortals.length; i++) _linkedSet.add(memPortals[i]);
          }
          const useCeremony = constellation.ceremonyActive;
          for (const card of portalCards.values()) {
            const waveDist = _reactState.rippleT * 18.0 - Math.abs((card.idx ?? 0) - midIdx);
            const ripple = _reactState.rippleT < 1.2 ? Math.exp(-2.0 * waveDist * waveDist) : 0;
            if (card.pFill) {
              const baseFill = _linkedSet.has(card.id)
                ? 4.2 + Math.sin(time * 5.0) * 1.1
                : (useCeremony && _ceremonySet.has(card.id) ? 5.0 + Math.sin(time * 7.0) * 1.4 : 1.65);
              card.pFill.intensity = baseFill * (1 + gP * Math.min(0.9, 0.30 * rBass + 0.35 * ripple));
            }
            if (card.arch) card.arch.scale.setScalar(1.0 + Math.min(0.04, gP * 0.04 * ripple));
            if (card.veilMat?.uniforms?.uGlow) {
              card.veilMat.uniforms.uGlow.value = Math.min(1.4, gP * (0.6 * rSyn + 0.8 * ripple));
            }
          }
        } else {
          for (const card of portalCards.values()) {
            if (card.veilMat?.uniforms?.uGlow) card.veilMat.uniforms.uGlow.value = 0;
          }
        }
      }
      journeyRecollect.step(safeDt, time, activeCamera);
      quartet.update(safeDt, time, activeCamera, rf);
    },
  };
}
