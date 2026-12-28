/**
 * Automated verification suite for Zippieland's clean-room converter & VR386 VM.
 * Run with: npm run test:converter
 */

import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { decodePaletteIndex, decodeSurfaceWord } from '../src/color-palette.js';
import { buildAllExhibits } from '../src/exhibit-builder.js';
import { parsePlg } from '../src/plg-parser.js';
import { Vr386VM } from '../../../shared/vr386-vm.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..', '..');

function hashTree(dir) {
  const map = new Map();
  function walk(d) {
    for (const e of fs.readdirSync(d, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const full = path.join(d, e.name);
      if (e.isDirectory()) walk(full);
      else {
        const rel = path.relative(dir, full).replace(/\\/g, '/');
        const h = crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex');
        map.set(rel, h);
      }
    }
  }
  walk(dir);
  return map;
}

function validateGlbBuffer(buf, label) {
  assert.ok(buf.byteLength >= 20, `${label}: GLB too small`);
  assert.equal(buf.readUInt32LE(0), 0x46546c67, `${label}: invalid GLB magic`);
  assert.equal(buf.readUInt32LE(4), 2, `${label}: GLB version must be 2`);
  assert.equal(buf.readUInt32LE(8), buf.byteLength, `${label}: GLB totalLength mismatch`);

  const jsonLen = buf.readUInt32LE(12);
  const jsonType = buf.readUInt32LE(16);
  assert.equal(jsonType, 0x4e4f534a, `${label}: chunk 0 must be JSON`);
  assert.equal(jsonLen % 4, 0, `${label}: JSON chunk must be 4-byte aligned`);
  const jsonStr = buf.subarray(20, 20 + jsonLen).toString('utf8').trim();
  const gltf = JSON.parse(jsonStr);

  assert.equal(gltf.asset.version, '2.0', `${label}: glTF asset.version must be 2.0`);
  assert.ok(Array.isArray(gltf.nodes) && gltf.nodes.length > 0, `${label}: must have nodes`);
  assert.ok(Array.isArray(gltf.meshes) && gltf.meshes.length > 0, `${label}: must have meshes`);

  const binHeaderOff = 20 + jsonLen;
  let binBuf = Buffer.alloc(0);
  if (binHeaderOff < buf.byteLength) {
    const binLen = buf.readUInt32LE(binHeaderOff);
    const binType = buf.readUInt32LE(binHeaderOff + 4);
    assert.equal(binType, 0x004e4942, `${label}: chunk 1 must be BIN\\0`);
    assert.equal(binLen % 4, 0, `${label}: BIN chunk must be 4-byte aligned`);
    binBuf = buf.subarray(binHeaderOff + 8, binHeaderOff + 8 + binLen);
    assert.ok(binBuf.byteLength >= gltf.buffers[0].byteLength, `${label}: BIN chunk shorter than declared buffer`);
  }

  // Validate bufferViews alignment & bounds
  for (let i = 0; i < (gltf.bufferViews || []).length; i++) {
    const bv = gltf.bufferViews[i];
    assert.equal(bv.byteOffset % 4, 0, `${label}: bufferView[${i}] not 4-byte aligned`);
    assert.ok(bv.byteOffset + bv.byteLength <= binBuf.byteLength, `${label}: bufferView[${i}] out of bounds`);
  }

  // Validate accessors min/max and index ranges
  for (const mesh of gltf.meshes) {
    for (const prim of mesh.primitives) {
      const posAcc = gltf.accessors[prim.attributes.POSITION];
      assert.ok(posAcc && posAcc.count > 0, `${label}: empty POSITION accessor`);
      assert.ok(Array.isArray(posAcc.min) && Array.isArray(posAcc.max), `${label}: POSITION missing min/max`);
      for (let c = 0; c < 3; c++) {
        assert.ok(Number.isFinite(posAcc.min[c]) && Number.isFinite(posAcc.max[c]), `${label}: non-finite bound`);
        assert.ok(posAcc.min[c] <= posAcc.max[c], `${label}: inverted min/max`);
      }

      if (prim.indices !== undefined) {
        const idxAcc = gltf.accessors[prim.indices];
        const bv = gltf.bufferViews[idxAcc.bufferView];
        const slice = binBuf.subarray(bv.byteOffset, bv.byteOffset + bv.byteLength);
        const maxIdx = posAcc.count - 1;
        for (let k = 0; k < idxAcc.count; k++) {
          const val = idxAcc.componentType === 5123 ? slice.readUInt16LE(k * 2) : slice.readUInt32LE(k * 4);
          assert.ok(val <= maxIdx, `${label}: index ${val} > max ${maxIdx} in mesh ${mesh.name}`);
        }
      }
    }
  }
  return gltf;
}

test('BARREL.PLG exact geometry & 0x1366 lit_flat color decode', () => {
  const barrelPath = path.join(repoRoot, 'sources', 'rend386', 'scuba', 'unpacked', 'SCUBA', 'BARREL.PLG');
  const plg = parsePlg(fs.readFileSync(barrelPath, 'utf8'), 'SCUBA/BARREL.PLG');
  assert.equal(plg.isMulti, false);
  assert.equal(plg.blockCount, 1);
  const b = plg.blocks[0];
  assert.equal(b.vertexCount, 24);
  assert.equal(b.polyCount, 20);
  assert.equal(b.triangleCount, 44);
  assert.deepEqual(b.rawColorWords, [0x1366]);

  const decoded = decodeSurfaceWord(0x1366);
  assert.equal(decoded.surfaceType, 'lit_flat');
  assert.equal(decoded.hue, 3);
  assert.equal(decoded.brightness, 0x66);
  assert.equal(decoded.unlit, false);
  assert.deepEqual(decoded.rgb, [84, 42, 42]); // [255,127,127] * 0.33
});

test('WHEEL.PLG exact geometry (40 verts, 28 polys, 56 tris)', () => {
  const wheelPath = path.join(repoRoot, 'sources', 'rend386', 'scuba', 'unpacked', 'SCUBA', 'WHEEL.PLG');
  const plg = parsePlg(fs.readFileSync(wheelPath, 'utf8'), 'SCUBA/WHEEL.PLG');
  const b = plg.blocks[0];
  assert.equal(b.vertexCount, 40);
  assert.equal(b.polyCount, 28);
  assert.equal(b.triangleCount, 56);
  assert.deepEqual(b.rawColorWords, [0x1388]);
});

test('SAIL.PLG ##MULTI detection & reversed head-insertion userep(1..3) mapping', () => {
  const sailPath = path.join(repoRoot, 'sources', 'rend386', 'scuba', 'unpacked', 'SCUBA', 'SAIL.PLG');
  const plg = parsePlg(fs.readFileSync(sailPath, 'utf8'), 'SCUBA/SAIL.PLG');
  assert.equal(plg.isMulti, true);
  assert.equal(plg.blockCount, 3);
  assert.equal(plg.replist.length, 3);
  // Head insertion reverses equal-threshold (_50) blocks:
  // userep(1) -> fileOrdinal 3, userep(2) -> fileOrdinal 2, userep(3) -> fileOrdinal 1
  assert.equal(plg.replist[0].runtimeOrdinal, 1);
  assert.equal(plg.replist[0].fileOrdinal, 3);
  assert.equal(plg.replist[0].threshold, 50);
  assert.equal(plg.replist[1].runtimeOrdinal, 2);
  assert.equal(plg.replist[1].fileOrdinal, 2);
  assert.equal(plg.replist[2].runtimeOrdinal, 3);
  assert.equal(plg.replist[2].fileOrdinal, 1);
});

test('16-bit REND386 color/surface decoding across all SS types & truncation warning', () => {
  // SS=00 fixed direct index
  const c00 = decodeSurfaceWord(0x000b);
  assert.equal(c00.surfaceType, 'fixed');
  assert.equal(c00.unlit, true);

  // SS=01 lit_flat
  const c01 = decodeSurfaceWord(0x1366);
  assert.equal(c01.surfaceType, 'lit_flat');
  assert.equal(c01.hue, 3);

  // SS=10 metallic (gold coin)
  const c10 = decodeSurfaceWord(0x26ff);
  assert.equal(c10.surfaceType, 'metallic');
  assert.equal(c10.hue, 6);
  assert.deepEqual(c10.rgb, [255, 255, 0]);

  // SS=11 patterned transparency (bubble)
  const c11 = decodeSurfaceWord(0x3fff);
  assert.equal(c11.surfaceType, 'transparent_pattern');
  assert.equal(c11.patternedTransparency, true);
  assert.ok(c11.alpha < 1.0);

  // Truncation warning (NEST.PLG 0x11388)
  const cBig = decodeSurfaceWord(0x11388);
  assert.equal(cBig.word16, 0x1388);
  assert.ok(cBig.warnings.some((w) => w.includes('truncated_above_16bit')));

  // Unmapped surface-map H-bit warning (WHALE.PLG 0xbbbb)
  const cHigh = decodeSurfaceWord(0xbbbb);
  assert.ok(cHigh.warnings.some((w) => w.includes('unmapped_surface_word')));

  // Palette index for skycolor/groundcolor 0x10bb
  const sky = decodePaletteIndex('0x10bb');
  assert.equal(sky.index, 0xbb);
  assert.deepEqual(sky.rgb, [0, 0, 156]);
});

test('SCUBA package counts, wh collision binding, reef1 scale isolation, hither10', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'scuba', 'manifest.json'), 'utf8'));
  const scene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'scuba', 'scene', 'scene.json'), 'utf8'));

  assert.equal(manifest.stats.plgFilesOnDisk, 37);
  assert.equal(manifest.stats.multiRepPlgs, 6);
  assert.equal(manifest.stats.objectPlacements, 158);
  assert.equal(manifest.stats.polyobjDecks, 2);
  assert.equal(manifest.stats.segmentPlacements, 6);
  assert.equal(manifest.stats.animationTracks, 43);

  // Duplicate aliases verified
  for (const alias of ['wh', 'ss', 'sw', 'bb', 'mt']) {
    assert.ok(scene.duplicateAliases[alias], `Missing duplicate alias record for "${alias}"`);
  }
  assert.equal(scene.duplicateAliases.wh.length, 2);
  assert.equal(scene.duplicateAliases.ss.length, 3);
  assert.equal(scene.duplicateAliases.sw.length, 3);
  assert.equal(scene.duplicateAliases.bb.length, 6);
  assert.equal(scene.duplicateAliases.mt.length, 8);

  // Verify `wh` collision binding: whale track binds to FISH.WLD whale, NOT SCUBA.WLD wheel!
  const whaleObj = scene.placements.find((p) => p.plgFile?.toUpperCase().includes('WHALE.PLG'));
  const wheelObj = scene.placements.find((p) => p.plgFile?.toUpperCase().includes('WHEEL.PLG'));
  assert.ok(whaleObj && wheelObj && whaleObj.id !== wheelObj.id);

  const whaleAnim = scene.animations.find((a) => a.sourceFile.toUpperCase().includes('FISH.WLD') && a.states.some((s) => s.instructions.some((i) => i.targetAlias === 'wh')));
  const wheelAnim = scene.animations.find((a) => a.sourceFile.toUpperCase() === 'SCUBA.WLD' && a.states.some((s) => s.instructions.some((i) => i.targetAlias === 'wh')));
  assert.ok(whaleAnim && wheelAnim);
  assert.equal(whaleAnim.states[0].instructions[0].targetPlacementId, whaleObj.id);
  assert.equal(wheelAnim.states[0].instructions[0].targetPlacementId, wheelObj.id);

  // Verify reef1 .01 geometry scale does NOT affect its transform scale (which is [1,1,1])
  const reef1 = scene.placements.find((p) => p.alias === 'reef1');
  assert.ok(reef1);
  assert.deepEqual(reef1.geometryScale, [0.01, 0.01, 0.01]);
  assert.deepEqual(reef1.transform.scale, [1, 1, 1]);

  // Verify hither10 raw literal + normalized intent
  assert.equal(scene.globals.hitherRaw, 'hither10');
  assert.equal(scene.globals.hither, 10);
  assert.ok(scene.uncertaintyLog.some((u) => u.rawLiteral === 'hither10'));

  // Verify deterministic GLB validity & reversed sail rep metadata
  const glbBuf = fs.readFileSync(path.join(repoRoot, 'exhibits', 'scuba', 'original', 'scene.glb'));
  const gltf = validateGlbBuffer(glbBuf, 'scuba');
  const sailPlacement = scene.placements.find((p) => p.plgFile?.toUpperCase().includes('SAIL.PLG'));
  const sailRep1 = gltf.nodes.find((n) => n.name === `${sailPlacement.id}::rep_1`);
  const sailRep3 = gltf.nodes.find((n) => n.name === `${sailPlacement.id}::rep_3`);
  assert.equal(sailRep1.extras.fileOrdinal, 3);
  assert.equal(sailRep3.extras.fileOrdinal, 1);
});

test('VR386 VM: whale vs wheel independence, CURRENT.WLD overlaps, 72 vs 90 Hz determinism', () => {
  const scene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'scuba', 'scene', 'scene.json'), 'utf8'));
  const whaleObj = scene.placements.find((p) => p.plgFile?.toUpperCase().includes('WHALE.PLG'));
  const wheelObj = scene.placements.find((p) => p.plgFile?.toUpperCase().includes('WHEEL.PLG'));

  // 72 Hz vs 90 Hz exact logical parity over 10 seconds
  const vm72 = new Vr386VM(scene, { enableSensors: false });
  const vm90 = new Vr386VM(scene, { enableSensors: false });
  for (let i = 0; i < 720; i++) vm72.step(1 / 72);
  for (let i = 0; i < 900; i++) vm90.step(1 / 90);

  assert.equal(vm72.ticks, vm90.ticks);
  assert.deepEqual(vm72.nodes.get(whaleObj.id).posRaw, vm90.nodes.get(whaleObj.id).posRaw);
  assert.deepEqual(vm72.nodes.get(wheelObj.id).rotDegRaw, vm90.nodes.get(wheelObj.id).rotDegRaw);
  // Wheel actually spun on Z
  assert.notEqual(vm72.nodes.get(wheelObj.id).rotDegRaw[2], wheelObj.rawTransform.rotDeg[2]);
  // At t=10.0s the whale completes 15 exact 2/3s bob cycles; step mid-cycle to confirm motion
  vm72.step(0.2);
  vm90.step(0.2);
  assert.notEqual(vm72.nodes.get(whaleObj.id).posRaw[1], whaleObj.rawTransform.pos[1]);
  assert.notEqual(vm72.nodes.get(whaleObj.id).rotDegRaw[0], whaleObj.rawTransform.rotDeg[0]);
  assert.deepEqual(vm72.nodes.get(whaleObj.id).posRaw, vm90.nodes.get(whaleObj.id).posRaw);

  // Verify sail userep progression cycles through 1..3
  const sailObj = scene.placements.find((p) => p.plgFile?.toUpperCase().includes('SAIL.PLG'));
  const vmSail = new Vr386VM(scene, { enableSensors: false });
  const seenReps = new Set();
  for (let i = 0; i < 60; i++) {
    vmSail.step(0.1);
    seenReps.add(vmSail.nodes.get(sailObj.id).activeRep);
  }
  assert.ok(seenReps.has(1) && seenReps.has(2) && seenReps.has(3), `Expected sail reps 1,2,3, got ${[...seenReps]}`);

  // Verify crab 3-arg moveto resets position without NaN
  const crabObj = scene.placements.find((p) => p.plgFile?.toUpperCase().includes('CRAB.PLG'));
  assert.ok(crabObj);
  vmSail.step(2.0);
  const crabPos = vmSail.nodes.get(crabObj.id).posRaw;
  assert.ok(crabPos.every((n) => Number.isFinite(n)));

  // CURRENT.WLD overlapping sensor band boundaries (7999, 8000, 80000, 80001, 100000)
  const vmSensor = new Vr386VM(scene, { enableSensors: true });
  const carrierAt = (y) => {
    vmSensor.setProbePosRaw(0, y, 0);
    const id = vmSensor.evaluateSensorsNow();
    return id ? vmSensor.nodes.get(id).alias : null;
  };
  assert.equal(carrierAt(7999), 'c2');
  assert.equal(carrierAt(8000), 'c5');
  assert.equal(carrierAt(80000), 'c5');
  assert.equal(carrierAt(80001), 'c5');
  assert.equal(carrierAt(100000), 'c6');
});

test('Monolith, Keyboard, Figures & Car Ride packages + GLB validation', () => {
  // Monolith
  const monoManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'monolith', 'manifest.json'), 'utf8'));
  const monoScene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'monolith', 'scene', 'scene.json'), 'utf8'));
  assert.equal(monoManifest.stats.monoliths, 6);
  assert.equal(monoManifest.stats.floorVertices, 121);
  assert.equal(monoManifest.stats.floorTris, 200);
  assert.equal(monoScene.monoliths.every((m) => m.initialOpacity === 1.0), true);
  assert.equal(monoScene.monoliths[0].cycleInterval, 4.0);
  assert.equal(monoScene.monoliths[5].cycleInterval, 6.5);
  assert.equal(fs.existsSync(path.join(repoRoot, 'exhibits', 'monolith', 'original', 'media', '.htaccess')), false);
  const monoGltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'monolith', 'original', 'scene.glb')), 'monolith');
  assert.ok(monoGltf.extensionsUsed?.includes('KHR_materials_unlit'));

  // Keyboard
  const kbdManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'keyboard', 'manifest.json'), 'utf8'));
  const kbdScene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'keyboard', 'scene', 'scene.json'), 'utf8'));
  assert.equal(kbdManifest.stats.keys, 13);
  assert.equal(kbdScene.keys[0].pitch, 1.0);
  assert.equal(kbdScene.keys[12].pitch, 2.0);
  assert.equal(kbdScene.audio.bytes, 19170);
  assert.equal(kbdScene.audio.frames, 9562);
  assert.equal(kbdScene.audio.sampleRate, 6000);
  validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'keyboard', 'original', 'scene.glb')), 'keyboard');

  // Figures
  const figManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'figures', 'manifest.json'), 'utf8'));
  const figScene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'figures', 'scene', 'scene.json'), 'utf8'));
  const figCredits = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'figures', 'credits', 'credits.json'), 'utf8'));
  assert.equal(figManifest.stats.plgFilesOnDisk, 57);
  assert.equal(figManifest.stats.figFilesReferenced, 3);
  assert.equal(figManifest.stats.aniFilesReferenced, 3);
  assert.ok(figCredits.notices.some((n) => n.text.includes('3DMAN.FIG')));
  assert.ok(figCredits.notices.some((n) => n.text.includes('ROBOT.FIG')));
  assert.ok(figCredits.notices.some((n) => n.text.includes('DRAGON.FIG')));
  validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'figures', 'original', 'scene.glb')), 'figures');

  // Verify Figures VM executes poslimit, dotted paths, and timer
  const figVm = new Vr386VM(figScene);
  const dragonJaw = figScene.placements.find((p) => p.alias === 'dgn.jaw');
  const robElbow = figScene.placements.find((p) => p.alias === 'rob.lelbow');
  assert.ok(dragonJaw && robElbow);
  figVm.step(5.0);
  assert.notEqual(figVm.nodes.get(robElbow.id).rotDegRaw[0], 0);

  // Car Ride (bonus 5th exhibit)
  if (fs.existsSync(path.join(repoRoot, 'exhibits', 'car', 'manifest.json'))) {
    validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'car', 'original', 'scene.glb')), 'car');
  }

  // Exhibit #6: 1992 REND386 Demo Room (ROOM5.WLD)
  const roomManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'room', 'manifest.json'), 'utf8'));
  const roomScene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'room', 'scene', 'scene.json'), 'utf8'));
  assert.ok(roomManifest.stats.objectPlacements >= 38);
  assert.equal(roomManifest.stats.animationTracks, 2, 'ROOM5.WLD sculspin tasks should create 2 tracks');
  assert.ok(Object.keys(roomScene.surfaceDefs || {}).includes('brick'));
  assert.ok(Object.keys(roomScene.surfaceDefs || {}).includes('carpet'));
  validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'room', 'original', 'scene.glb')), 'room');

  // Exhibit #7: OGRE 5.0 & PRISM Classical Sculpture Garden (+ Domestic VR Cabinet)
  const ogreManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'ogre_gallery', 'manifest.json'), 'utf8'));
  const ogreScene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'ogre_gallery', 'scene', 'scene.json'), 'utf8'));
  assert.equal(ogreManifest.stats.ogreSculptures, 12);
  assert.equal(ogreManifest.stats.domesticCabinetObjects, 4);
  assert.equal(ogreManifest.stats.prismColumns, 6);
  assert.equal(ogreManifest.stats.animationTracks, 16);
  assert.ok(ogreScene.plgCatalog.every((p) => /^[0-9a-f]{64}$/.test(p.sha256)));
  validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'ogre_gallery', 'original', 'scene.glb')), 'ogre_gallery');
});

test('Hierarchical .FIG joint registration (Metalman, Robot, 3DMan, Dragon & 1992 Virtual Hand)', () => {
  // 1. Metalman in ROOM5.WLD: root instance scale [1.3, 1.5, 1.3] preserved + authentic v*scale+shift alignment
  const roomScene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'room', 'scene', 'scene.json'), 'utf8'));
  const mmRoot = roomScene.placements.find((p) => p.kind === 'figure' && (p.figFile || '').toUpperCase().includes('METALMAN'));
  assert.ok(mmRoot, 'metalman figure root missing');
  assert.deepEqual(mmRoot.instanceScale, [1.3, 1.5, 1.3]);
  const mmGltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'room', 'original', 'scene.glb')), 'room_mm');
  const mmNode = mmGltf.nodes.find((n) => n.extras?.placementId === mmRoot.id);
  assert.deepEqual(mmNode.scale, [1.3, 1.5, 1.3]);

  const mmChest = roomScene.placements.find((p) => p.alias === 'metalman.chest');
  const mmHead = roomScene.placements.find((p) => p.alias === 'metalman.head');
  const mmLarm = roomScene.placements.find((p) => p.alias === 'metalman.left upper arm');
  assert.ok(mmChest && mmHead && mmLarm);
  // Check exact parent-relative attachment (mmChest at y=+50mm, head at +450mm from chest)
  assert.equal(mmChest.rawTransform.pos[1], 50);
  assert.equal(mmHead.rawTransform.pos[1], 450);
  assert.equal(mmLarm.rawTransform.pos[1], 400);

  // Verify Metalman chest GLB mesh spans y = [0.05, 0.45]m (v*scale+shift, NOT [0.2, 0.6]m!)
  const chestMeshNode = mmGltf.nodes.find((n) => n.name === `${mmChest.id}::mesh`);
  assert.ok(chestMeshNode, 'chest mesh node missing');
  const chestPosAcc = mmGltf.accessors[mmGltf.meshes[chestMeshNode.mesh].primitives[0].attributes.POSITION];
  assert.ok(Math.abs(chestPosAcc.min[1] - 0.05) < 1e-4, `Metalman chest minY=${chestPosAcc.min[1]} expected 0.05`);
  assert.ok(Math.abs(chestPosAcc.max[1] - 0.45) < 1e-4, `Metalman chest maxY=${chestPosAcc.max[1]} expected 0.45`);

  // 2. 1992 Virtual Hand (HANDSM.FIG): all 11 unique segments (segnum 0..10), no duplicate names
  const handManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'hand', 'manifest.json'), 'utf8'));
  const handScene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'hand', 'scene', 'scene.json'), 'utf8'));
  assert.equal(handManifest.stats.segments, 11);
  assert.equal(handScene.handSegments.length, 11);
  const segIds = new Set(handScene.handSegments.map((s) => s.placementId));
  assert.equal(segIds.size, 11, 'HANDSM.FIG segments must have unique placement IDs');
  const segNums = handScene.handSegments.map((s) => s.segnum);
  assert.deepEqual(segNums, [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'hand', 'original', 'scene.glb')), 'hand');
});

test('1996 Slab World 7-material regression fixture & 9-exhibit GLB check', () => {
  const slabsManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'slabs', 'manifest.json'), 'utf8'));
  const slabsScene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'slabs', 'scene', 'scene.json'), 'utf8'));
  assert.equal(slabsManifest.stats.slabs, 7);
  assert.equal(slabsManifest.stats.transparentSlabs, 3);
  assert.equal(slabsManifest.stats.emissiveSlabs, 3);
  const byName = new Map(slabsScene.slabs.map((s) => [s.name, s]));
  assert.deepEqual(byName.get('White').diffuseColor, [1, 1, 1]);
  assert.deepEqual(byName.get('Red').emissiveColor, [1, 0, 0]);
  assert.equal(byName.get('Green').transparency, 0.5);
  assert.equal(byName.get('Blue').transparency, 0.25);
  assert.equal(byName.get('Yellow').transparency, 0.5);
  assert.deepEqual(byName.get('Magenta').emissiveColor, [0.5, 0, 0.5]);
  validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'slabs', 'original', 'scene.glb')), 'slabs');

  const catalog = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'catalog.json'), 'utf8'));
  assert.equal(catalog.exhibits.length, 13);
});

test('1997 Squish Machine (squisher.wrl) & glTF emissiveFactor serialization (Temple rings + Slabs)', () => {
  // 1. Verify glTF emissiveFactor actually serializes (Astra Sprint D catch!)
  const templeGltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'temple', 'original', 'scene.glb')), 'temple_em');
  assert.ok(
    templeGltf.materials.some((m) => Array.isArray(m.emissiveFactor) && m.emissiveFactor[2] > 0.5),
    'Temple GLB must serialize emissiveFactor [0, 0.3, 0.8] on Ring material!'
  );
  const slabsGltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'slabs', 'original', 'scene.glb')), 'slabs_em');
  assert.ok(
    slabsGltf.materials.some((m) => Array.isArray(m.emissiveFactor) && m.emissiveFactor[0] === 1),
    'Slabs GLB must serialize emissiveFactor [1, 0, 0] on Red slab!'
  );

  // 2. Verify squisher.wrl package
  const sqManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'squisher', 'manifest.json'), 'utf8'));
  assert.ok(sqManifest.stats.meshes >= 6);
  const sqGltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'squisher', 'original', 'scene.glb')), 'squisher');
  const sqDefs = new Set(sqGltf.nodes.map((n) => n.extras?.vrmlDef).filter(Boolean));
  for (const req of ['Swingee1', 'Swingee2', 'Squishee']) {
    assert.ok(sqDefs.has(req), `squisher.glb missing vrmlDef "${req}"`);
  }
});

test('1997 The Stairway second hub (stairwy.wrl) Transform.center & 6 Anchor doorways', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'stairway', 'manifest.json'), 'utf8'));
  const scene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'stairway', 'scene', 'scene.json'), 'utf8'));
  assert.equal(manifest.stats.texturesEmbedded, 4);
  assert.equal(manifest.stats.anchors, 6);
  assert.equal(scene.anchors.length, 6);
  assert.ok(scene.anchors.every((a) => Boolean(a.targetExhibitId)));
  assert.equal(fs.existsSync(path.join(repoRoot, 'exhibits', 'stairway', 'original', 'media', '.htaccess')), false);
  const gltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'stairway', 'original', 'scene.glb')), 'stairway');
  assert.ok(gltf.nodes.some((n) => n.name.includes('_invCenter')), 'Transform.center decomposition node missing');
  assert.ok(gltf.nodes.some((n) => n.extras?.targetExhibitId === 'temple'));
});

test('1997 Fairy-tale Castle (castle.wrl) & Temple of the Orb (temple.wrl) VRML scene-graph', () => {
  const castleManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'castle', 'manifest.json'), 'utf8'));
  assert.ok(castleManifest.stats.meshes >= 15, `expected >=15 castle meshes, got ${castleManifest.stats.meshes}`);
  const castleGltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'castle', 'original', 'scene.glb')), 'castle');
  assert.ok(castleGltf.nodes.length >= 20);

  const templeManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'temple', 'manifest.json'), 'utf8'));
  assert.ok(templeManifest.stats.meshes >= 20, `expected >=20 temple meshes, got ${templeManifest.stats.meshes}`);
  assert.equal(templeManifest.stats.texturesEmbedded, 5);
  assert.equal(fs.existsSync(path.join(repoRoot, 'exhibits', 'temple', 'original', 'media', '.htaccess')), false);
  assert.equal(fs.existsSync(path.join(repoRoot, 'exhibits', 'temple', 'original', 'media', 'willow1.wav')), true);
  const templeGltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'temple', 'original', 'scene.glb')), 'temple');
  assert.ok(templeGltf.extensionsUsed?.includes('KHR_materials_unlit'));
  const defs = new Set(templeGltf.nodes.map((n) => n.extras?.vrmlDef).filter(Boolean));
  for (const req of ['OrbAll', 'Orb', 'RingSet1', 'RingSet2']) {
    assert.ok(defs.has(req), `temple.glb missing vrmlDef "${req}"`);
  }
});

test('Car Ride VR386 VM wraps rotations and completes multiple laps', () => {
  const carScene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'car', 'scene', 'scene.json'), 'utf8'));
  const vm = new Vr386VM(carScene);
  vm.vars.set('onboard', 1);
  const keyP = carScene.placements.find((p) => p.alias === 'key');
  if (keyP) vm.setSelected(keyP.id, true);
  const carPivot = carScene.placements.find((p) => p.alias === 'car' || p.alias === 'turnpivot' || p.id.endsWith('#2'));
  const trackStates = new Set();
  let transitions = 0;
  let prevState = null;
  for (let i = 0; i < 120 * 60; i++) {
    vm.step(1 / 60);
    for (const tr of vm.tracks || []) {
      const s = tr.currentState;
      if (s && s !== prevState && ['curve_a', 'back_straight', 'curve_b', 'front_straight'].includes(s)) {
        transitions += 1;
        prevState = s;
        trackStates.add(s);
      }
    }
    for (const n of vm.nodes.values()) {
      for (let k = 0; k < 3; k++) {
        assert.ok(Math.abs(n.rotDegRaw[k]) < 360, `rotation axis ${k} failed to wrap: ${n.rotDegRaw[k]}`);
      }
    }
  }
  assert.ok(transitions >= 8, `expected >=8 Car loop state transitions (2+ laps) in 120s, got ${transitions} (${[...trackStates].join(',')})`);
});

test('Byte-identical determinism across 2 consecutive converter runs', () => {
  const exhibitsDir = path.join(repoRoot, 'exhibits');
  buildAllExhibits(repoRoot, { includeCar: true });
  const run1 = hashTree(exhibitsDir);
  buildAllExhibits(repoRoot, { includeCar: true });
  const run2 = hashTree(exhibitsDir);

  assert.equal(run1.size, run2.size, 'File count differs between converter runs');
  for (const [rel, h1] of run1.entries()) {
    assert.equal(run2.get(rel), h1, `Non-deterministic output detected in exhibits/${rel}`);
  }
});

test('All 13 exhibit credits.json packages include at least one license notice', () => {
  const exhibitsDir = path.join(repoRoot, 'exhibits');
  const catalog = JSON.parse(fs.readFileSync(path.join(exhibitsDir, 'catalog.json'), 'utf8'));
  assert.equal(catalog.exhibits.length, 13, 'Expected 13 exhibits in catalog.json');
  for (const ex of catalog.exhibits) {
    const creditsPath = path.join(exhibitsDir, ex.exhibitId, 'credits', 'credits.json');
    const credits = JSON.parse(fs.readFileSync(creditsPath, 'utf8'));
    assert.ok(Array.isArray(credits.notices) && credits.notices.length > 0, `${ex.exhibitId} credits.json missing license notices!`);
  }
});
