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

import { createHubKaleidoscopeFloor, createPortalVeilMaterial } from './../visuals/advanced-shaders.js';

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
  ctx.fillText(`${manifest.era}  ·  ${manifest.format.toUpperCase()}`, 28, 38);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px system-ui, sans-serif';
  ctx.fillText(manifest.title.length > 26 ? manifest.title.slice(0, 24) + '…' : manifest.title, 28, 70);

  ctx.fillStyle = '#ffcf56';
  ctx.font = '600 20px system-ui, sans-serif';
  ctx.fillText(`Creator: ${manifest.creator}`, 28, 112);

  ctx.fillStyle = '#c8d9ee';
  ctx.font = '18px system-ui, sans-serif';
  wrapText(ctx, manifest.description, 28, 146, 584, 24, 3);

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

export async function buildFestivalHub(catalog) {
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
  for (let i = 0; i < 3; i++) {
    const r = 13.5 - i * 2.2;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(r, 0.06, 12, 96),
      new THREE.MeshBasicMaterial({
        color: i === 0 ? '#ff47c2' : i === 1 ? '#2cf0ff' : '#ffcf56',
      })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 8.4 + i * 1.1;
    archGroup.add(ring);
  }
  group.add(archGroup);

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

      // Load manifest & credits for the plaque
      const [manifest, credits] = await Promise.all([
        fetch(`/exhibits/${id}/manifest.json`).then((r) => r.json()),
        fetch(`/exhibits/${id}/credits/credits.json`).then((r) => r.json()),
      ]);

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
      portalCards.set(id, {
        id,
        title: titleShort,
        era: manifest.era,
        authorShort,
        accent: meta.accent,
        bannerCanvas: bannerBundle.canvas,
        bannerCtx: bannerBundle.ctx,
        bannerTex: bannerBundle.tex,
        archMat,
      });

      // Dedicated subtle portal hero fill light so Room / OGRE / Hand pop clearly!
      const pFill = new THREE.PointLight(accent, 1.65, 6.2, 1.6);
      pFill.position.set(0, 2.9, 1.8);
      pGroup.add(pFill);

      // Load real converted GLB miniature hero preview spinning inside the portal!
      try {
        const gltf = await gltfLoader.loadAsync(`/exhibits/${id}/original/scene.glb`);
        const mini = gltf.scene;
        const fitted = extractHeroPreview(mini, id);
        fitted.position.set(0, 2.52, 0.0);
        pGroup.add(fitted);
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

  function drawLivingPassport(discoveredSet, stampsSet) {
    const discCount = sortedExhibits.filter((e) => discoveredSet?.has(e.exhibitId)).length;
    const hasWhale = Boolean(stampsSet?.has('whale_whisperer'));
    const hasOrb = Boolean(stampsSet?.has('orb_keeper'));
    const hasTouch = Boolean(stampsSet?.has('time_traveler'));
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
      { label: hasWhale ? '★ WHALE WHISPERER' : '☆ WHALE WHISPERER', active: hasWhale, x: 186, w: 320, col: '#ffcf56' },
      { label: hasOrb ? '★ ORB KEEPER' : '☆ ORB KEEPER', active: hasOrb, x: 526, w: 260, col: '#ffcf56' },
      { label: hasTouch ? '★ ONE TOUCH' : '☆ ONE TOUCH', active: hasTouch, x: 822, w: 252, col: '#ff6ad5' },
    ];
    lpCtx.font = 'bold 26px system-ui, sans-serif';
    for (const p of pills) {
      lpCtx.fillStyle = p.active ? 'rgba(28, 22, 48, 0.95)' : 'rgba(18, 24, 38, 0.75)';
      lpCtx.fillRect(p.x - p.w / 2, 84, p.w, 48);
      lpCtx.strokeStyle = p.active ? p.col : 'rgba(100,116,139,0.5)';
      lpCtx.lineWidth = p.active ? 3 : 2;
      lpCtx.strokeRect(p.x - p.w / 2, 84, p.w, 48);
      lpCtx.fillStyle = p.active ? p.col : '#7c8ba1';
      lpCtx.fillText(p.label, p.x, 109);
    }
    lpTex.needsUpdate = true;
  }
  drawLivingPassport(new Set(), new Set());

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

  return {
    group,
    portalTargets,
    syncPassport(discoveredSet, stampsSet) {
      drawLivingPassport(discoveredSet, stampsSet);
      for (const card of portalCards.values()) {
        const disc = Boolean(discoveredSet?.has(card.id));
        drawPortalBannerCanvas(card.bannerCtx, card.title, card.era, card.authorShort, card.accent, disc);
        card.bannerTex.needsUpdate = true;
        card.archMat.color.set(disc ? '#3ce5a4' : card.accent);
      }
    },
    update(dt, time) {
      skyMat.uniforms.uTime.value = time;
      floorMat.uniforms.uTime.value = time;
      for (const vm of veilMaterials) vm.uniforms.uTime.value = time;
      archGroup.rotation.y = time * 0.05;
      motes.rotation.y = -time * 0.025;
      for (const p of animatedPreviews) {
        p.obj.rotation.y = 0.42 + time * p.speed;
        p.obj.position.y = 2.52 + Math.sin(time * 1.4 + p.bobPhase) * 0.08;
      }
    },
  };
}
