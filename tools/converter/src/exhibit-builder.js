/**
 * Canonical Exhibit Package builder for Zippieland.
 *
 * Reads raw archives from sources/ (READ-ONLY) and credits/ASSET_LEDGER.csv (READ-ONLY),
 * and emits deterministic Exhibit Packages under exhibits/<id>/:
 *   manifest.json
 *   scene/scene.json
 *   original/scene.glb
 *   original/media/*   (explicit allowlist only — NEVER .htaccess!)
 *   credits/credits.json
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {
  decodePaletteIndex,
  decodeSurfaceWord,
  parseColorToken,
} from './color-palette.js';
import {
  cleanZero,
  computeBounds,
  cross3,
  lhPosToRh,
  lhRotToRhQuat,
  normalize3,
  quatFromAxisAngle,
  sub3,
  triangulatePolygon,
} from './geometry-utils.js';
import { GlbBuilder } from './glb-writer.js';
import { parsePlg } from './plg-parser.js';
import { parseVrml, resolveUse, toArray } from './vrml-parser.js';
import { parseWld } from './wld-parser.js';

export function sha256File(filePath) {
  const hash = crypto.createHash('sha256');
  hash.update(fs.readFileSync(filePath));
  return hash.digest('hex');
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeJsonDeterministic(filePath, data) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

/**
 * Simple RFC-4180 CSV parser for reading credits/ASSET_LEDGER.csv cleanly.
 */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      // ignore CR
    } else if (ch === '\n') {
      row.push(field);
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((c) => c.length > 0)) rows.push(row);
  }
  const headers = rows[0] || [];
  return rows.slice(1).map((vals) => {
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = vals[i] ?? '';
    });
    return obj;
  });
}

function loadLedgerMap(repoRoot) {
  const csvPath = path.join(repoRoot, 'credits', 'ASSET_LEDGER.csv');
  const rows = parseCsv(fs.readFileSync(csvPath, 'utf8'));
  const map = new Map();
  for (const r of rows) map.set(r.id, r);
  return map;
}

function readNoticeIfExists(repoRoot, relPath) {
  const full = path.join(repoRoot, relPath);
  if (!fs.existsSync(full)) return null;
  return {
    path: relPath.replace(/\\/g, '/'),
    sha256: sha256File(full),
    text: fs.readFileSync(full, 'utf8'),
  };
}

/**
 * Emit a REND386 PLG block as a glTF mesh with geometry scale & shift baked in
 * (never inheriting scale onto child segments!).
 */
function buildPlgBlockMesh(glb, meshName, block, geometryScale, geometryShift, worldScale, extras = null, colorDiagnostics = []) {
  const [sx, sy, sz] = geometryScale;
  const [ox, oy, oz] = geometryShift;

  // Transform vertices: (raw + shift) * scale -> LH-to-RH * worldScale
  const rhVerts = block.vertices.map((v) =>
    lhPosToRh([(v[0] + ox) * sx, (v[1] + oy) * sy, (v[2] + oz) * sz], worldScale)
  );

  // Group triangles by surface color word
  const byColor = new Map();
  for (const poly of block.polygons) {
    if (poly.indices.length < 3) continue;
    const tris = triangulatePolygon(rhVerts, poly.indices);
    if (!tris.length) continue;
    const key = String(poly.colorWord >>> 0);
    if (!byColor.has(key)) byColor.set(key, { colorWord: poly.colorWord, tris: [] });
    const bucket = byColor.get(key);
    for (const tri of tris) bucket.tris.push(tri);
  }

  const primitives = [];
  const sortedKeys = [...byColor.keys()].sort((a, b) => Number(a) - Number(b));

  for (const key of sortedKeys) {
    const { colorWord, tris } = byColor.get(key);
    const decoded = decodeSurfaceWord(colorWord);
    if (decoded.warnings.length) {
      for (const w of decoded.warnings) {
        colorDiagnostics.push({ meshName, rawWord: `0x${(colorWord >>> 0).toString(16)}`, warning: w });
      }
    }

    // Flat per-triangle positions & normals for crisp 1990s faceted shading
    const positions = [];
    const normals = [];
    const indices = [];
    let vIdx = 0;

    for (const [i0, i1, i2] of tris) {
      const a = rhVerts[i0];
      const b = rhVerts[i1];
      const c = rhVerts[i2];
      if (!a || !b || !c) continue;
      const n = normalize3(cross3(sub3(b, a), sub3(c, a)));
      positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      normals.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]);
      indices.push(vIdx, vIdx + 1, vIdx + 2);
      vIdx += 3;
    }

    if (indices.length === 0) continue;

    const posAcc = glb.addFloatAccessor(positions, 'VEC3', 34962, true);
    const normAcc = glb.addFloatAccessor(normals, 'VEC3', 34962, false);
    const idxAcc = glb.addIndexAccessor(indices, vIdx - 1);

    const matKey = `r386_${decoded.surfaceType}_${decoded.hex}_${decoded.hBitSet ? 'h' : 'n'}`;
    const matIdx = glb.getOrAddMaterial(matKey, {
      name: matKey,
      doubleSided: true,
      baseColorFactor: [...decoded.linearRgb, decoded.alpha],
      metallicFactor: decoded.metallicFactor,
      roughnessFactor: decoded.roughnessFactor,
      alphaMode: decoded.patternedTransparency ? 'BLEND' : 'OPAQUE',
      unlit: decoded.unlit,
      extras: {
        rend386RawWord: decoded.rawWord,
        rend386Hex: decoded.hex,
        surfaceType: decoded.surfaceType,
        hue: decoded.hue,
        brightness: decoded.brightness,
        patternedTransparency: decoded.patternedTransparency,
        srgb: decoded.rgb,
      },
    });

    primitives.push({
      attributes: { POSITION: posAcc, NORMAL: normAcc },
      indices: idxAcc,
      material: matIdx,
      mode: 4, // TRIANGLES
    });
  }

  if (primitives.length === 0) return null;
  return glb.addMesh(meshName, primitives, extras);
}

/**
 * Emit a polyobj or polyobj2 inline deck polygon as a glTF mesh.
 */
function buildPolyObjMesh(glb, po, worldScale) {
  const rhVerts = po.verticesRaw.map((v) => lhPosToRh(v, worldScale));
  const indices = rhVerts.map((_, i) => i);
  const primitives = [];

  const sides = po.kind === 'polyobj2'
    ? [
        { surf: po.surfaces[0], tris: triangulatePolygon(rhVerts, indices), tag: 'front' },
        { surf: po.surfaces[1] || po.surfaces[0], tris: triangulatePolygon(rhVerts, [...indices].reverse()), tag: 'back' },
      ]
    : [
        { surf: po.surfaces[0], tris: triangulatePolygon(rhVerts, indices), tag: 'front' },
      ];

  for (const side of sides) {
    const colorWord = parseColorToken(side.surf);
    const decoded = decodeSurfaceWord(colorWord);
    const positions = [];
    const normals = [];
    const triIdx = [];
    let vIdx = 0;

    for (const [i0, i1, i2] of side.tris) {
      const a = rhVerts[i0];
      const b = rhVerts[i1];
      const c = rhVerts[i2];
      const n = normalize3(cross3(sub3(b, a), sub3(c, a)));
      positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      normals.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]);
      triIdx.push(vIdx, vIdx + 1, vIdx + 2);
      vIdx += 3;
    }

    if (!triIdx.length) continue;
    const posAcc = glb.addFloatAccessor(positions, 'VEC3', 34962, true);
    const normAcc = glb.addFloatAccessor(normals, 'VEC3', 34962, false);
    const idxAcc = glb.addIndexAccessor(triIdx, vIdx - 1);

    const matKey = `r386_${decoded.surfaceType}_${decoded.hex}_${decoded.hBitSet ? 'h' : 'n'}`;
    const matIdx = glb.getOrAddMaterial(matKey, {
      name: matKey,
      doubleSided: false,
      baseColorFactor: [...decoded.linearRgb, decoded.alpha],
      metallicFactor: decoded.metallicFactor,
      roughnessFactor: decoded.roughnessFactor,
      alphaMode: decoded.patternedTransparency ? 'BLEND' : 'OPAQUE',
      unlit: decoded.unlit,
      extras: {
        rend386RawWord: decoded.rawWord,
        rend386Hex: decoded.hex,
        surfaceType: decoded.surfaceType,
        hue: decoded.hue,
        brightness: decoded.brightness,
        patternedTransparency: decoded.patternedTransparency,
        srgb: decoded.rgb,
      },
    });

    primitives.push({
      attributes: { POSITION: posAcc, NORMAL: normAcc },
      indices: idxAcc,
      material: matIdx,
      mode: 4,
    });
  }

  if (!primitives.length) return null;
  return glb.addMesh(`${po.id}::${po.kind}`, primitives, { polyobjId: po.id, kind: po.kind });
}

function listFilesRecursive(dir, ext) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...listFilesRecursive(full, ext));
    else if (!ext || e.name.toLowerCase().endsWith(ext)) out.push(full);
  }
  return out.sort();
}

/**
 * Build any REND386 exhibit (SCUBA, Figures, Car Ride).
 */
export function buildRend386Exhibit(repoRoot, config) {
  const {
    exhibitId,
    title,
    creator,
    era,
    description,
    ledgerId,
    sourceUnpackedDir,
    entryWld,
    sourceZipRel,
    noticePaths = [],
    explicitParentAliases = {},
    viewpoints = [],
    provenanceClaims = [],
    editionNotes = {},
  } = config;

  const outDir = path.join(repoRoot, 'exhibits', exhibitId);
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(path.join(outDir, 'scene'));
  ensureDir(path.join(outDir, 'original'));
  ensureDir(path.join(outDir, 'credits'));

  const parsed = parseWld(sourceUnpackedDir, entryWld, { explicitParentAliases });
  const ws = parsed.worldScale;

  // Parse all PLGs on disk so both referenced AND unreferenced PLGs are cataloged!
  const allPlgPaths = listFilesRecursive(sourceUnpackedDir, '.plg');
  const plgCache = new Map();
  const plgCatalog = [];
  let uniqueVerts = 0;
  let uniquePolys = 0;
  let uniqueTris = 0;
  let multiPlgCount = 0;

  for (const absPath of allPlgPaths) {
    const rel = path.relative(sourceUnpackedDir, absPath).replace(/\\/g, '/');
    const text = fs.readFileSync(absPath, 'utf8');
    const plg = parsePlg(text, rel);
    plgCache.set(rel, plg);
    const first = plg.blocks[0];
    if (plg.isMulti && plg.blockCount > 1) multiPlgCount++;
    if (first) {
      uniqueVerts += first.vertexCount;
      uniquePolys += first.polyCount;
      uniqueTris += first.triangleCount;
    }
    plgCatalog.push({
      file: rel,
      sha256: sha256File(absPath),
      bytes: fs.statSync(absPath).size,
      referenced: parsed.referencedPlgs.includes(rel),
      isMulti: plg.isMulti,
      blockCount: plg.blockCount,
      replist: plg.replist,
      primaryStats: first
        ? {
            vertices: first.vertexCount,
            polygons: first.polyCount,
            triangles: first.triangleCount,
            nonTriPrimitives: first.nonTriPrimitives.length,
          }
        : null,
    });
  }

  // Build deterministic GLB preserving per-placement node hierarchy & ##MULTI reps
  const glb = new GlbBuilder();
  const colorDiagnostics = [];
  const glbNodeByPlacementId = new Map();
  const placementOutputs = [];

  for (const p of parsed.placements) {
    const translation = lhPosToRh(p.transform.posRaw, ws);
    const rotation = lhRotToRhQuat(p.transform.rotDegRaw[0], p.transform.rotDegRaw[1], p.transform.rotDegRaw[2]);

    const nodeIdx = glb.addNode(
      {
        name: p.id,
        translation,
        rotation,
        scale: [1, 1, 1],
        extras: {
          placementId: p.id,
          kind: p.kind,
          alias: p.alias,
          plgFile: p.plgFile,
          parentId: p.parentId,
          geometryScale: p.geometryScale,
        },
      },
      !p.parentId
    );
    glbNodeByPlacementId.set(p.id, nodeIdx);

    const repNodes = [];
    if (p.plgFile && plgCache.has(p.plgFile)) {
      const plg = plgCache.get(p.plgFile);
      if (plg.isMulti && plg.blockCount > 1) {
        // Emit EVERY representation in runtimeOrdinal order (1..N) under this placement node
        for (const block of plg.replistBlocks) {
          const repName = `${p.id}::rep_${block.runtimeOrdinal}`;
          const meshIdx = buildPlgBlockMesh(
            glb,
            repName,
            block,
            p.geometryScale,
            p.geometryShift || [0, 0, 0],
            ws,
            {
              placementId: p.id,
              plgFile: p.plgFile,
              fileOrdinal: block.fileOrdinal,
              runtimeOrdinal: block.runtimeOrdinal,
              threshold: block.threshold,
            },
            colorDiagnostics
          );
          if (meshIdx !== null) {
            const repNodeIdx = glb.addNode({
              name: repName,
              mesh: meshIdx,
              extras: {
                placementId: p.id,
                plgFile: p.plgFile,
                fileOrdinal: block.fileOrdinal,
                runtimeOrdinal: block.runtimeOrdinal,
                threshold: block.threshold,
              },
            });
            glb.addChild(nodeIdx, repNodeIdx);
            repNodes.push({
              nodeName: repName,
              runtimeOrdinal: block.runtimeOrdinal,
              fileOrdinal: block.fileOrdinal,
              threshold: block.threshold,
            });
          }
        }
      } else if (plg.blocks[0]) {
        const block = plg.blocks[0];
        const meshName = `${p.id}::mesh`;
        const meshIdx = buildPlgBlockMesh(
          glb,
          meshName,
          block,
          p.geometryScale,
          p.geometryShift || [0, 0, 0],
          ws,
          { placementId: p.id, plgFile: p.plgFile },
          colorDiagnostics
        );
        if (meshIdx !== null) {
          const meshNodeIdx = glb.addNode({
            name: meshName,
            mesh: meshIdx,
            extras: {
              placementId: p.id,
              plgFile: p.plgFile,
              nonTriPrimitives: block.nonTriPrimitives.length,
            },
          });
          glb.addChild(nodeIdx, meshNodeIdx);
          repNodes.push({ nodeName: meshName, runtimeOrdinal: 1, fileOrdinal: 1, threshold: block.threshold });
        }
      }
    }

    placementOutputs.push({
      id: p.id,
      recordIndex: p.recordIndex,
      kind: p.kind,
      alias: p.alias,
      parentId: p.parentId,
      parentAlias: p.parentAlias,
      plgFile: p.plgFile,
      figFile: p.figFile || null,
      segnum: p.segnum ?? null,
      isFixed: Boolean(p.isFixed),
      sourceFile: p.sourceFile,
      lineNumber: p.lineNumber,
      geometryScale: p.geometryScale,
      geometryShift: p.geometryShift || [0, 0, 0],
      rawTransform: {
        pos: p.transform.posRaw,
        rotDeg: p.transform.rotDegRaw,
      },
      transform: {
        translation,
        rotationQuat: rotation,
        scale: [1, 1, 1],
      },
      representations: repNodes,
      isMulti: repNodes.length > 1,
    });
  }

  // Link parent-child hierarchy in GLB nodes
  for (const p of parsed.placements) {
    if (p.parentId && glbNodeByPlacementId.has(p.parentId) && glbNodeByPlacementId.has(p.id)) {
      glb.addChild(glbNodeByPlacementId.get(p.parentId), glbNodeByPlacementId.get(p.id));
    }
  }

  // Emit inline polyobj / polyobj2 decks
  for (const po of parsed.polyobjs) {
    const meshIdx = buildPolyObjMesh(glb, po, ws);
    if (meshIdx !== null) {
      glb.addNode(
        {
          name: po.id,
          mesh: meshIdx,
          extras: { polyobjId: po.id, kind: po.kind, surfaces: po.surfaces },
        },
        true
      );
    }
  }

  const glbBuffer = glb.build();
  const glbPath = path.join(outDir, 'original', 'scene.glb');
  fs.writeFileSync(glbPath, glbBuffer);

  // Decode sky/ground/lights/cameras
  const skyDecoded = parsed.globals.skycolor ? decodePaletteIndex(parsed.globals.skycolor) : { raw: null, rgb: [0, 0, 0], hex: '#000000' };
  const groundDecoded = parsed.globals.groundcolor ? decodePaletteIndex(parsed.globals.groundcolor) : { raw: null, rgb: [0, 0, 0], hex: '#000000' };

  const sceneData = {
    schemaVersion: '1.0.0',
    exhibitId,
    format: 'rend386',
    coordinateBasis: {
      source: 'left-handed, Y-up, +Z into screen, degrees, RYXZ',
      canonical: 'right-handed, Y-up, +Z out of screen, meters, glTF quaternion',
      worldScaleMetersPerUnit: ws,
      conjugation: 'S = diag(1, 1, -1); LH(rx,ry,rz) -> RH R_y(-ry)*R_x(-rx)*R_z(+rz)',
      windingNote: 'Original PLG vertex winding is outward CCW under (x, y, -z); do not blindly reverse indices.',
    },
    globals: {
      ...parsed.globals,
      skyColorDecoded: skyDecoded,
      groundColorDecoded: groundDecoded,
      titles: parsed.titles,
    },
    lights: parsed.lights.map((l) => ({
      posRaw: l.posRaw,
      position: lhPosToRh(l.posRaw, ws),
      flags: l.flags,
      sourceFile: l.sourceFile,
      lineNumber: l.lineNumber,
    })),
    cameras: parsed.cameras.map((c) => ({
      id: c.id,
      posRaw: c.posRaw,
      rotDegRaw: c.rotDegRaw,
      position: lhPosToRh(c.posRaw, ws),
      rotationQuat: lhRotToRhQuat(c.rotDegRaw[0], c.rotDegRaw[1], c.rotDegRaw[2]),
      zoom: c.zoom,
      sourceFile: c.sourceFile,
      lineNumber: c.lineNumber,
    })),
    viewpoints,
    splits: parsed.splits,
    placements: placementOutputs,
    polyobjs: parsed.polyobjs.map((po) => ({
      ...po,
      vertices: po.verticesRaw.map((v) => lhPosToRh(v, ws)),
    })),
    figures: parsed.figures,
    animations: parsed.animations,
    duplicateAliases: parsed.duplicateAliases,
    plgCatalog,
    sourceFiles: parsed.sourceFiles.map((sf) => {
      const full = path.join(sourceUnpackedDir, sf.relPath);
      return {
        ...sf,
        sha256: fs.existsSync(full) ? sha256File(full) : null,
      };
    }),
    diagnostics: [...parsed.diagnostics, ...colorDiagnostics.map((d) => ({ severity: 'warning', code: 'color_decode', ...d }))],
    uncertaintyLog: parsed.uncertaintyLog,
  };

  writeJsonDeterministic(path.join(outDir, 'scene', 'scene.json'), sceneData);

  // Credits & verbatim notices
  const ledger = loadLedgerMap(repoRoot);
  const ledgerEntry = ledger.get(ledgerId) || null;
  const notices = noticePaths.map((np) => readNoticeIfExists(repoRoot, np)).filter(Boolean);
  for (const fn of parsed.figNotices) {
    notices.push({
      path: fn.file,
      kind: 'embedded_fig_header_notice',
      text: fn.notice,
    });
  }

  const creditsData = {
    schemaVersion: '1.0.0',
    exhibitId,
    ledgerId,
    title,
    creator,
    era,
    ledgerEntry,
    notices,
  };
  writeJsonDeterministic(path.join(outDir, 'credits', 'credits.json'), creditsData);

  const objectPlacementsCount = parsed.placements.filter((p) => p.kind === 'object').length;
  const figPlacementsCount = parsed.placements.filter((p) => p.kind === 'figure').length;
  const segmentPlacementsCount = parsed.placements.filter((p) => p.kind === 'segment').length;

  const sourceZipPath = sourceZipRel ? path.join(repoRoot, sourceZipRel) : null;
  const manifest = {
    schemaVersion: '1.0.0',
    exhibitId,
    title,
    creator,
    era,
    description,
    format: 'rend386',
    units: 'meters',
    coordinateBasis: 'right-handed, Y-up, +Z out of screen',
    worldScaleMetersPerUnit: ws,
    paths: {
      scene: 'scene/scene.json',
      originalGlb: 'original/scene.glb',
      credits: 'credits/credits.json',
    },
    sourceHashes: {
      archive: sourceZipPath && fs.existsSync(sourceZipPath) ? { path: sourceZipRel, sha256: sha256File(sourceZipPath), bytes: fs.statSync(sourceZipPath).size } : null,
      entryFile: { path: parsed.entryFile, sha256: sha256File(path.join(sourceUnpackedDir, parsed.entryFile)) },
      plgFilesHashed: plgCatalog.length,
    },
    stats: {
      plgFilesOnDisk: plgCatalog.length,
      plgFilesReferenced: parsed.referencedPlgs.length,
      multiRepPlgs: multiPlgCount,
      figFilesReferenced: parsed.referencedFigs.length,
      aniFilesReferenced: parsed.referencedAnis.length,
      uniquePlgVerts: uniqueVerts,
      uniquePlgPolys: uniquePolys,
      uniquePlgTris: uniqueTris,
      objectPlacements: objectPlacementsCount,
      figurePlacements: figPlacementsCount,
      segmentPlacements: segmentPlacementsCount,
      polyobjDecks: parsed.polyobjs.length,
      animationTracks: parsed.animations.length,
      duplicateAliasesCount: Object.keys(parsed.duplicateAliases).length,
      glbBytes: glbBuffer.byteLength,
    },
    editionBindings: {
      original: {
        label: 'Original (1990s Source-Faithful)',
        source: 'original/scene.glb',
        notes: editionNotes.original || 'Direct conversion using COLORS.DOC / ogre41_COLOR.DOC palette and flat REND386 shading.',
      },
      enhancedLite: {
        label: 'Enhanced-Lite (Procedural PBR / Lighting / Shader Preview — Same Source Geometry)',
        source: 'original/scene.glb',
        aiGeneratedMeshes: false,
        notes: editionNotes.enhancedLite || 'Uses the exact same source geometry, pivots, hierarchy, and motions with procedural PBR textures, lighting, and shader effects.',
      },
    },
    provenanceClaims,
    uncertaintyLogCount: parsed.uncertaintyLog.length,
    creditsRef: ledgerId,
  };

  writeJsonDeterministic(path.join(outDir, 'manifest.json'), manifest);
  return manifest;
}

/**
 * Helper: build a Box geometry (24 vertices, 12 triangles, UVs with optional TextureTransform).
 */
function buildBoxGeometry(size, texTransform = null) {
  const [hx, hy, hz] = [size[0] / 2, size[1] / 2, size[2] / 2];
  const sx = texTransform?.scale?.[0] ?? 1;
  const sy = texTransform?.scale?.[1] ?? 1;
  const tx = texTransform?.translation?.[0] ?? 0;
  const ty = texTransform?.translation?.[1] ?? 0;

  const faces = [
    // +Z front
    { n: [0, 0, 1], v: [[-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz]] },
    // -Z back
    { n: [0, 0, -1], v: [[hx, -hy, -hz], [-hx, -hy, -hz], [-hx, hy, -hz], [hx, hy, -hz]] },
    // +X right
    { n: [1, 0, 0], v: [[hx, -hy, hz], [hx, -hy, -hz], [hx, hy, -hz], [hx, hy, hz]] },
    // -X left
    { n: [-1, 0, 0], v: [[-hx, -hy, -hz], [-hx, -hy, hz], [-hx, hy, hz], [-hx, hy, -hz]] },
    // +Y top
    { n: [0, 1, 0], v: [[-hx, hy, hz], [hx, hy, hz], [hx, hy, -hz], [-hx, hy, -hz]] },
    // -Y bottom
    { n: [0, -1, 0], v: [[-hx, -hy, -hz], [hx, -hy, -hz], [hx, -hy, hz], [-hx, -hy, hz]] },
  ];
  const baseUv = [[0, 0], [1, 0], [1, 1], [0, 1]];

  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let base = 0;
  for (const f of faces) {
    for (let i = 0; i < 4; i++) {
      positions.push(f.v[i][0], f.v[i][1], f.v[i][2]);
      normals.push(f.n[0], f.n[1], f.n[2]);
      uvs.push(baseUv[i][0] * sx + tx, baseUv[i][1] * sy + ty);
    }
    indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    base += 4;
  }
  return { positions, normals, uvs, indices, vertexCount: base };
}

/**
 * Helper: build a VRML IndexedFaceSet (such as floor.wrl) with planar UVs.
 */
function buildIfsGeometry(coordPoints, coordIndex, texTransform = null) {
  const pts = [];
  for (let i = 0; i + 2 < coordPoints.length; i += 3) {
    pts.push([coordPoints[i], coordPoints[i + 1], coordPoints[i + 2]]);
  }
  const bounds = computeBounds(pts);
  const dx = bounds.max[0] - bounds.min[0] || 1;
  const dz = bounds.max[2] - bounds.min[2] || 1;
  const sx = texTransform?.scale?.[0] ?? 1;
  const sy = texTransform?.scale?.[1] ?? 1;

  // Split by -1 polygon separator
  const polys = [];
  let cur = [];
  for (const idx of coordIndex) {
    if (idx === -1) {
      if (cur.length >= 3) polys.push(cur);
      cur = [];
    } else {
      cur.push(idx);
    }
  }
  if (cur.length >= 3) polys.push(cur);

  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let vIdx = 0;

  for (const poly of polys) {
    const tris = triangulatePolygon(pts, poly);
    for (const [i0, i1, i2] of tris) {
      const a = pts[i0];
      const b = pts[i1];
      const c = pts[i2];
      // Ensure upward normal for floor mesh
      let n = normalize3(cross3(sub3(b, a), sub3(c, a)));
      let tri = [a, b, c];
      if (n[1] < 0) {
        tri = [a, c, b];
        n = [0, 1, 0];
      }
      for (const p of tri) {
        positions.push(p[0], p[1], p[2]);
        normals.push(n[0], n[1], n[2]);
        uvs.push(((p[0] - bounds.min[0]) / dx) * sx, ((p[2] - bounds.min[2]) / dz) * sy);
      }
      indices.push(vIdx, vIdx + 1, vIdx + 2);
      vIdx += 3;
    }
  }

  return {
    positions,
    normals,
    uvs,
    indices,
    vertexCount: vIdx,
    sourceVertexCount: pts.length,
    sourcePolyCount: polys.length,
  };
}

function axisAngleToQuat(rot) {
  if (!rot || rot.length < 4) return [0, 0, 0, 1];
  const [ax, ay, az, angle] = rot;
  const len = Math.hypot(ax, ay, az) || 1;
  return quatFromAxisAngle(ax / len, ay / len, az / len, angle);
}

/**
 * Build Monolith World exhibit from Siggraph98Course/originals/monolith.wrl.
 */
export function buildMonolithExhibit(repoRoot) {
  const exhibitId = 'monolith';
  const origDir = path.join(repoRoot, 'sources', 'web3d_vrml2sourcebook', 'Siggraph98Course', 'originals');
  const outDir = path.join(repoRoot, 'exhibits', exhibitId);
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(path.join(outDir, 'scene'));
  ensureDir(path.join(outDir, 'original', 'media'));
  ensureDir(path.join(outDir, 'credits'));

  const monolithPath = path.join(origDir, 'monolith.wrl');
  const floorPath = path.join(origDir, 'floor.wrl');
  const fireSrc = path.join(origDir, 'fire.jpg');
  const stoneSrc = path.join(origDir, 'stone2.jpg');

  // Explicit allowlist media copy (NEVER copies .htaccess!)
  fs.copyFileSync(fireSrc, path.join(outDir, 'original', 'media', 'fire.jpg'));
  fs.copyFileSync(stoneSrc, path.join(outDir, 'original', 'media', 'stone2.jpg'));

  const parsed = parseVrml(fs.readFileSync(monolithPath, 'utf8'), origDir, 'monolith.wrl');
  const glb = new GlbBuilder();
  const fireTexIdx = glb.addEmbeddedImage(new Uint8Array(fs.readFileSync(fireSrc)), 'image/jpeg', 'fire.jpg');
  const stoneTexIdx = glb.addEmbeddedImage(new Uint8Array(fs.readFileSync(stoneSrc)), 'image/jpeg', 'stone2.jpg');

  const monoliths = [];
  const lights = [];
  const timers = [];
  let floorInfo = null;
  let background = null;
  let viewpoint = null;

  for (const node of parsed.rootNodes) {
    if (node.nodeType === 'Background') {
      background = {
        skyColor: toArray(node.fields.skyColor),
        skyAngle: toArray(node.fields.skyAngle),
      };
    } else if (node.nodeType === 'Viewpoint') {
      viewpoint = {
        position: toArray(node.fields.position),
        description: node.fields.description || 'Entry View',
      };
    } else if (node.nodeType === 'PointLight') {
      lights.push({
        defName: node.defName || 'AmbientPointLight',
        intensity: node.fields.intensity ?? 1.0,
        ambientIntensity: node.fields.ambientIntensity ?? 0.0,
        color: toArray(node.fields.color),
        location: toArray(node.fields.location),
      });
    } else if (node.nodeType === 'TimeSensor') {
      timers.push({
        defName: node.defName,
        cycleInterval: node.fields.cycleInterval ?? 4.0,
        loop: Boolean(node.fields.loop),
        startTime: node.fields.startTime ?? 0.0,
        stopTime: node.fields.stopTime ?? 0.0,
      });
    } else if (node.nodeType === 'Transform') {
      const translation = toArray(node.fields.translation);
      const children = toArray(node.fields.children);
      let outerShape = null;
      let innerShape = null;
      let touchName = null;

      for (const ch of children) {
        const resolved = resolveUse(ch);
        if (!resolved) continue;
        if (resolved.nodeType === 'TouchSensor') {
          touchName = resolved.defName;
        } else if (resolved.nodeType === 'Shape') {
          const app = resolveUse(resolved.fields.appearance);
          const mat = app?.fields?.material === null ? null : resolveUse(app?.fields?.material);
          if (mat === null || app?.fields?.material === null) {
            innerShape = resolved;
          } else {
            outerShape = resolved;
          }
        }
      }

      if (outerShape && innerShape) {
        const outerApp = resolveUse(outerShape.fields.appearance);
        const outerMat = resolveUse(outerApp.fields.material);
        const outerBox = resolveUse(outerShape.fields.geometry);
        const outerSize = toArray(outerBox.fields.size);

        const innerApp = resolveUse(innerShape.fields.appearance);
        const innerTexXf = resolveUse(innerApp.fields.textureTransform);
        const innerBox = resolveUse(innerShape.fields.geometry);
        const innerSize = toArray(innerBox.fields.size);

        const tt = {
          scale: innerTexXf?.fields?.scale ? toArray(innerTexXf.fields.scale) : [1, 1],
          translation: innerTexXf?.fields?.translation ? toArray(innerTexXf.fields.translation) : [0, 0],
        };

        const index = monoliths.length + 1;
        const mId = `Monolith${index}`;
        const rootIdx = glb.addNode({ name: mId, translation, scale: [1, 1, 1] }, true);

        // Outer opaque facade (transparency: 0.0 -> opacity: 1.0 in period monolith.wrl!)
        const oGeo = buildBoxGeometry(outerSize);
        const oPos = glb.addFloatAccessor(oGeo.positions, 'VEC3', 34962, true);
        const oNorm = glb.addFloatAccessor(oGeo.normals, 'VEC3', 34962, false);
        const oUv = glb.addFloatAccessor(oGeo.uvs, 'VEC2', 34962, false);
        const oIdx = glb.addIndexAccessor(oGeo.indices, oGeo.vertexCount - 1);
        const dc = outerMat.fields.diffuseColor ? toArray(outerMat.fields.diffuseColor) : [0.2, 0.2, 0.2];
        const tr = outerMat.fields.transparency ?? 0.0;
        const oMatIdx = glb.getOrAddMaterial(`${mId}Facade`, {
          name: `${mId}Facade`,
          doubleSided: false,
          baseColorFactor: [dc[0], dc[1], dc[2], 1.0 - tr],
          metallicFactor: 0.0,
          roughnessFactor: 0.88,
          alphaMode: 'OPAQUE',
          extras: { role: 'monolith_facade', monolithId: mId, periodTransparency: tr },
        });
        const oMeshIdx = glb.addMesh(`${mId}FacadeMesh`, [{ attributes: { POSITION: oPos, NORMAL: oNorm, TEXCOORD_0: oUv }, indices: oIdx, material: oMatIdx, mode: 4 }]);
        glb.addChild(rootIdx, glb.addNode({ name: `${mId}_Outer`, mesh: oMeshIdx, extras: { role: 'facade', monolithId: mId } }));

        // Inner unlit fire core (material NULL -> KHR_materials_unlit)
        const iGeo = buildBoxGeometry(innerSize, tt);
        const iPos = glb.addFloatAccessor(iGeo.positions, 'VEC3', 34962, true);
        const iNorm = glb.addFloatAccessor(iGeo.normals, 'VEC3', 34962, false);
        const iUv = glb.addFloatAccessor(iGeo.uvs, 'VEC2', 34962, false);
        const iIdx = glb.addIndexAccessor(iGeo.indices, iGeo.vertexCount - 1);
        const iMatIdx = glb.getOrAddMaterial(`${mId}InnerFire`, {
          name: `${mId}InnerFire`,
          doubleSided: false,
          baseColorFactor: [1, 1, 1, 1],
          baseColorTextureIndex: fireTexIdx,
          unlit: true,
          extras: { role: 'monolith_fire', monolithId: mId, textureTransform: tt },
        });
        const iMeshIdx = glb.addMesh(`${mId}FireMesh`, [{ attributes: { POSITION: iPos, NORMAL: iNorm, TEXCOORD_0: iUv }, indices: iIdx, material: iMatIdx, mode: 4 }]);
        glb.addChild(rootIdx, glb.addNode({ name: `${mId}_Inner`, mesh: iMeshIdx, extras: { role: 'inner_fire', monolithId: mId } }));

        monoliths.push({
          id: mId,
          index,
          translation,
          outerSize,
          innerSize,
          facadeDef: outerMat.defName,
          diffuseColor: dc,
          initialTransparency: tr,
          initialOpacity: 1.0 - tr,
          innerTexture: 'original/media/fire.jpg',
          textureTransform: tt,
          touchSensorDef: touchName,
          lightDef: `${mId}Light`,
          timerDef: `${mId}Timer`,
        });
      }
    } else if (node.nodeType === 'Inline' && node.inlinedNodes) {
      for (const inNode of node.inlinedNodes) {
        if (inNode.nodeType === 'Shape') {
          const app = resolveUse(inNode.fields.appearance);
          const ttNode = resolveUse(app?.fields?.textureTransform);
          const tt = {
            scale: ttNode?.fields?.scale ? toArray(ttNode.fields.scale) : [1, 1],
          };
          const ifs = resolveUse(inNode.fields.geometry);
          const coord = resolveUse(ifs.fields.coord);
          const fGeo = buildIfsGeometry(toArray(coord.fields.point), toArray(ifs.fields.coordIndex), tt);
          const fPos = glb.addFloatAccessor(fGeo.positions, 'VEC3', 34962, true);
          const fNorm = glb.addFloatAccessor(fGeo.normals, 'VEC3', 34962, false);
          const fUv = glb.addFloatAccessor(fGeo.uvs, 'VEC2', 34962, false);
          const fIdx = glb.addIndexAccessor(fGeo.indices, fGeo.vertexCount - 1);
          const fMatIdx = glb.getOrAddMaterial('MonolithFloorMat', {
            name: 'MonolithFloorMat',
            doubleSided: false,
            baseColorFactor: [0.8, 0.8, 0.8, 1.0],
            baseColorTextureIndex: stoneTexIdx,
            metallicFactor: 0.0,
            roughnessFactor: 0.9,
            extras: { role: 'floor', textureTransform: tt },
          });
          const fMeshIdx = glb.addMesh('FloorMesh', [{ attributes: { POSITION: fPos, NORMAL: fNorm, TEXCOORD_0: fUv }, indices: fIdx, material: fMatIdx, mode: 4 }]);
          glb.addNode({ name: 'Floor', mesh: fMeshIdx, extras: { role: 'floor' } }, true);

          floorInfo = {
            sourceFile: 'floor.wrl',
            sourceVertices: fGeo.sourceVertexCount,
            sourceQuads: fGeo.sourcePolyCount,
            triangles: fGeo.indices.length / 3,
            texture: 'original/media/stone2.jpg',
            textureTransform: tt,
          };
        }
      }
    }
  }

  // Pair each monolith with its timer & point light
  for (const m of monoliths) {
    const t = timers.find((x) => x.defName === m.timerDef);
    const l = lights.find((x) => x.defName === m.lightDef);
    m.cycleInterval = t?.cycleInterval ?? 4.0;
    m.loop = t?.loop ?? false;
    m.light = l || null;
  }

  const glbBuffer = glb.build();
  fs.writeFileSync(path.join(outDir, 'original', 'scene.glb'), glbBuffer);

  const sceneData = {
    schemaVersion: '1.0.0',
    exhibitId,
    format: 'vrml2',
    sourceFile: 'originals/monolith.wrl',
    note: 'Uses period 1998 originals/monolith.wrl (opaque start transparency 0.0), NOT later Monolith.x3d (which sets transparency 1.0).',
    background,
    viewpoint,
    viewpoints: [
      { id: 'entry', label: '1998 Entry View', position: [0, 1.9, 10.5], target: [0.3, 1.9, -1.0] },
      { id: 'close', label: 'Twin Slabs Close-Up', position: [-1.4, 2.0, 5.2], target: [-1.4, 2.0, 0.8] },
      { id: 'overview', label: 'Gallery Overview', position: [8.5, 6.2, 10.5], target: [0.5, 1.6, -1.5] },
    ],
    lights,
    monoliths,
    floor: floorInfo,
    timers,
    routes: parsed.routes,
    mediaAllowlist: [
      { file: 'original/media/fire.jpg', source: 'originals/fire.jpg', sha256: sha256File(fireSrc), bytes: fs.statSync(fireSrc).size },
      { file: 'original/media/stone2.jpg', source: 'originals/stone2.jpg', sha256: sha256File(stoneSrc), bytes: fs.statSync(stoneSrc).size },
    ],
    excludedFiles: ['originals/.htaccess (excluded by manifest allowlist)'],
  };
  writeJsonDeterministic(path.join(outDir, 'scene', 'scene.json'), sceneData);

  const ledger = loadLedgerMap(repoRoot);
  const creditsData = {
    schemaVersion: '1.0.0',
    exhibitId,
    ledgerId: 'web3d-vrml2sourcebook',
    title: 'Monolith World',
    creator: 'David R. Nadeau (1997)',
    era: '1997–1998',
    ledgerEntry: ledger.get('web3d-vrml2sourcebook') || null,
    notices: [readNoticeIfExists(repoRoot, 'credits/notices/WEB3D_BSD3_LICENSE.txt')].filter(Boolean),
  };
  writeJsonDeterministic(path.join(outDir, 'credits', 'credits.json'), creditsData);

  const manifest = {
    schemaVersion: '1.0.0',
    exhibitId,
    title: 'Monolith World',
    creator: 'David R. Nadeau',
    era: '1997–1998',
    description: 'Six opaque monolithic slabs that fade away on click (4.0–6.5s non-looping timers) to reveal unlit inner fire and cast warm orange light across a subdivided 100-quad stone floor.',
    format: 'vrml2',
    units: 'meters',
    coordinateBasis: 'right-handed, Y-up, +Z out of screen',
    paths: {
      scene: 'scene/scene.json',
      originalGlb: 'original/scene.glb',
      credits: 'credits/credits.json',
    },
    sourceHashes: {
      entryFile: { path: 'originals/monolith.wrl', sha256: sha256File(monolithPath), bytes: fs.statSync(monolithPath).size },
      inlinedFloor: { path: 'originals/floor.wrl', sha256: sha256File(floorPath), bytes: fs.statSync(floorPath).size },
      fireJpg: { path: 'originals/fire.jpg', sha256: sha256File(fireSrc), bytes: fs.statSync(fireSrc).size },
      stone2Jpg: { path: 'originals/stone2.jpg', sha256: sha256File(stoneSrc), bytes: fs.statSync(stoneSrc).size },
    },
    stats: {
      monoliths: monoliths.length,
      floorVertices: floorInfo?.sourceVertices ?? 0,
      floorQuads: floorInfo?.sourceQuads ?? 0,
      floorTris: floorInfo?.triangles ?? 0,
      timers: timers.length,
      routes: parsed.routes.length,
      glbBytes: glbBuffer.byteLength,
    },
    editionBindings: {
      original: {
        label: 'Original (1998 Period WRL)',
        source: 'original/scene.glb',
        notes: 'Opaque start (transparency 0.0), unlit inner fire (KHR_materials_unlit), per-slab TextureTransform, 100-quad vertex-lit floor.',
      },
      enhancedLite: {
        label: 'Enhanced-Lite (Procedural PBR / Lighting / Shader Preview — Same Source Geometry)',
        source: 'original/scene.glb',
        aiGeneratedMeshes: false,
        notes: 'Same 6 boxes and subdivided floor with carved volcanic basalt PBR facades, animated inner ember shimmer, stone normal/roughness maps, and volumetric glow pools.',
      },
    },
    provenanceClaims: [
      { tag: 'RECOVERED', claim: 'All 6 monolith placements, sizes, fire.jpg, stone2.jpg, floor.wrl, opaque start, and 4.0–6.5s non-looping timers from originals/monolith.wrl.' },
      { tag: 'NEW', claim: 'Enhanced-Lite procedural basalt/stone PBR maps and ambient ember shader preview (exact same source geometry).' },
    ],
    creditsRef: 'web3d-vrml2sourcebook',
  };
  writeJsonDeterministic(path.join(outDir, 'manifest.json'), manifest);
  return manifest;
}

/**
 * Build Synthesizer Keyboard exhibit from Siggraph98Course/originals/kbd.wrl + tone1.wav.
 */
export function buildKeyboardExhibit(repoRoot) {
  const exhibitId = 'keyboard';
  const origDir = path.join(repoRoot, 'sources', 'web3d_vrml2sourcebook', 'Siggraph98Course', 'originals');
  const outDir = path.join(repoRoot, 'exhibits', exhibitId);
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(path.join(outDir, 'scene'));
  ensureDir(path.join(outDir, 'original', 'media'));
  ensureDir(path.join(outDir, 'credits'));

  const kbdPath = path.join(origDir, 'kbd.wrl');
  const toneSrc = path.join(origDir, 'tone1.wav');
  fs.copyFileSync(toneSrc, path.join(outDir, 'original', 'media', 'tone1.wav'));

  const parsed = parseVrml(fs.readFileSync(kbdPath, 'utf8'), origDir, 'kbd.wrl');
  const glb = new GlbBuilder();
  const keys = [];
  let viewpoint = null;
  let dirLight = null;

  const desktopBindings = ['a', 'w', 's', 'e', 'd', 'f', 't', 'g', 'y', 'h', 'u', 'j', 'k'];

  for (const node of parsed.rootNodes) {
    if (node.nodeType === 'Viewpoint') {
      viewpoint = {
        position: toArray(node.fields.position),
        orientation: toArray(node.fields.orientation),
        description: node.fields.description || 'Entry view',
      };
    } else if (node.nodeType === 'DirectionalLight') {
      dirLight = { direction: toArray(node.fields.direction) };
    } else if (node.nodeType === 'Transform') {
      const translation = node.fields.translation ? toArray(node.fields.translation) : [0, 0, 0];
      const children = toArray(node.fields.children);
      let shapeNode = null;
      let touchDef = null;
      let audioClip = null;

      for (const ch of children) {
        const res = resolveUse(ch);
        if (!res) continue;
        if (res.nodeType === 'Shape') shapeNode = res;
        else if (res.nodeType === 'TouchSensor') touchDef = res.defName;
        else if (res.nodeType === 'Sound') {
          const src = resolveUse(res.fields.source);
          if (src && src.nodeType === 'AudioClip') {
            audioClip = {
              defName: src.defName,
              url: Array.isArray(src.fields.url) ? src.fields.url[0] : src.fields.url,
              pitch: src.fields.pitch ?? 1.0,
            };
          }
        }
      }

      if (shapeNode && audioClip) {
        const app = resolveUse(shapeNode.fields.appearance);
        const mat = resolveUse(app?.fields?.material);
        const box = resolveUse(shapeNode.fields.geometry);
        const size = toArray(box.fields.size);
        const dc = mat?.fields?.diffuseColor ? toArray(mat.fields.diffuseColor) : [1, 1, 1];
        const isBlack = dc[0] < 0.6;
        const keyId = touchDef || `Key${keys.length + 1}`;

        const geo = buildBoxGeometry(size);
        const posAcc = glb.addFloatAccessor(geo.positions, 'VEC3', 34962, true);
        const normAcc = glb.addFloatAccessor(geo.normals, 'VEC3', 34962, false);
        const uvAcc = glb.addFloatAccessor(geo.uvs, 'VEC2', 34962, false);
        const idxAcc = glb.addIndexAccessor(geo.indices, geo.vertexCount - 1);

        const matKey = isBlack ? 'BlackKeyMat' : 'WhiteKeyMat';
        const matIdx = glb.getOrAddMaterial(matKey, {
          name: matKey,
          doubleSided: false,
          baseColorFactor: [dc[0], dc[1], dc[2], 1.0],
          metallicFactor: 0.0,
          roughnessFactor: isBlack ? 0.45 : 0.35,
          extras: { isBlack },
        });
        const meshIdx = glb.addMesh(`${keyId}_Mesh`, [{ attributes: { POSITION: posAcc, NORMAL: normAcc, TEXCOORD_0: uvAcc }, indices: idxAcc, material: matIdx, mode: 4 }]);
        glb.addNode(
          {
            name: keyId,
            translation,
            mesh: meshIdx,
            extras: {
              keyId,
              pitch: audioClip.pitch,
              isBlack,
              audioClipDef: audioClip.defName,
            },
          },
          true
        );

        keys.push({
          id: keyId,
          index: keys.length,
          translation,
          size,
          isBlack,
          diffuseColor: dc,
          pitch: audioClip.pitch,
          audioClipDef: audioClip.defName,
          audioUrl: 'original/media/tone1.wav',
          touchSensorDef: touchDef,
          desktopHotkey: desktopBindings[keys.length] || null,
        });
      }
    }
  }

  const glbBuffer = glb.build();
  fs.writeFileSync(path.join(outDir, 'original', 'scene.glb'), glbBuffer);

  // Inspect WAV header deterministically (RIFF/WAVE)
  const wavBuf = fs.readFileSync(toneSrc);
  const channels = wavBuf.readUInt16LE(22);
  const sampleRate = wavBuf.readUInt32LE(24);
  const bitsPerSample = wavBuf.readUInt16LE(34);
  // Locate 'data' chunk
  let dataBytes = 0;
  let off = 12;
  while (off + 8 <= wavBuf.length) {
    const chunkId = wavBuf.toString('ascii', off, off + 4);
    const chunkSize = wavBuf.readUInt32LE(off + 4);
    if (chunkId === 'data') {
      dataBytes = chunkSize;
      break;
    }
    off += 8 + chunkSize + (chunkSize & 1);
  }
  const frames = dataBytes / (channels * (bitsPerSample / 8));

  const sceneData = {
    schemaVersion: '1.0.0',
    exhibitId,
    format: 'vrml2',
    sourceFile: 'originals/kbd.wrl',
    note: 'Uses actual archived file originals/kbd.wrl (Keyboard.x3d metadata cites keybd.wrl). Triggers notes on pointer release over key (TouchSensor.touchTime).',
    viewpoint,
    viewpoints: [
      { id: 'entry', label: '1998 Entry View', position: [0.875, 1.55, 1.65], target: [0.875, 0.0, -0.05] },
      { id: 'overhead', label: 'Overhead Octave', position: [0.875, 2.35, 0.25], target: [0.875, 0.0, -0.08] },
      { id: 'lowAngle', label: 'Keybed Close-Up', position: [-0.35, 0.65, 1.15], target: [0.875, 0.05, -0.1] },
    ],
    directionalLight: dirLight,
    keys,
    routes: parsed.routes,
    audio: {
      file: 'original/media/tone1.wav',
      source: 'originals/tone1.wav',
      sha256: sha256File(toneSrc),
      bytes: wavBuf.byteLength,
      channels,
      sampleRate,
      bitsPerSample,
      frames,
      durationSeconds: Number((frames / sampleRate).toFixed(4)),
    },
  };
  writeJsonDeterministic(path.join(outDir, 'scene', 'scene.json'), sceneData);

  const ledger = loadLedgerMap(repoRoot);
  const creditsData = {
    schemaVersion: '1.0.0',
    exhibitId,
    ledgerId: 'web3d-vrml2sourcebook',
    title: 'Synthesizer Keyboard',
    creator: 'David R. Nadeau (1997)',
    era: '1997–1998',
    ledgerEntry: ledger.get('web3d-vrml2sourcebook') || null,
    notices: [readNoticeIfExists(repoRoot, 'credits/notices/WEB3D_BSD3_LICENSE.txt')].filter(Boolean),
  };
  writeJsonDeterministic(path.join(outDir, 'credits', 'credits.json'), creditsData);

  const manifest = {
    schemaVersion: '1.0.0',
    exhibitId,
    title: 'Synthesizer Keyboard',
    creator: 'David R. Nadeau',
    era: '1997–1998',
    description: 'Interactive 13-key octave (C4–C5) pitching one untouched 1998 6 kHz mono recording (tone1.wav, 9,562 frames) across ratios 1.0–2.0.',
    format: 'vrml2',
    units: 'meters',
    coordinateBasis: 'right-handed, Y-up, +Z out of screen',
    paths: {
      scene: 'scene/scene.json',
      originalGlb: 'original/scene.glb',
      credits: 'credits/credits.json',
    },
    sourceHashes: {
      entryFile: { path: 'originals/kbd.wrl', sha256: sha256File(kbdPath), bytes: fs.statSync(kbdPath).size },
      tone1Wav: { path: 'originals/tone1.wav', sha256: sha256File(toneSrc), bytes: wavBuf.byteLength },
    },
    stats: {
      keys: keys.length,
      routes: parsed.routes.length,
      pitchMin: Math.min(...keys.map((k) => k.pitch)),
      pitchMax: Math.max(...keys.map((k) => k.pitch)),
      tone1Frames: frames,
      tone1SampleRate: sampleRate,
      glbBytes: glbBuffer.byteLength,
    },
    editionBindings: {
      original: {
        label: 'Original (1998 Period WRL)',
        source: 'original/scene.glb',
        notes: 'Exact 13 boxes, white/grey materials, single directional light, untouched tone1.wav.',
      },
      enhancedLite: {
        label: 'Enhanced-Lite (Procedural PBR / Lighting / Shader Preview — Same Source Geometry)',
        source: 'original/scene.glb',
        aiGeneratedMeshes: false,
        notes: 'Same 13 key boxes with procedural ivory/ebony PBR finish, studio rim lighting, and glowing keybed feedback.',
      },
    },
    provenanceClaims: [
      { tag: 'RECOVERED', claim: 'All 13 key positions, sizes, DEF names, pitch ratios (1.0–2.0), and untouched tone1.wav (9,562 frames @ 6 kHz mono).' },
      { tag: 'NEW', claim: 'Enhanced-Lite procedural ivory/ebony PBR materials and studio stage backdrop (same source geometry).' },
    ],
    creditsRef: 'web3d-vrml2sourcebook',
  };
  writeJsonDeterministic(path.join(outDir, 'manifest.json'), manifest);
  return manifest;
}

export function buildAllExhibits(repoRoot, { includeCar = true } = {}) {
  const manifests = [];

  manifests.push(
    buildRend386Exhibit(repoRoot, {
      exhibitId: 'scuba',
      title: 'Virtual SCUBA',
      creator: 'Dennis McKenzie',
      era: 'c. 1995',
      description: 'Recovered REND386 sunken shipwreck with 37 PLG models, 43 live animation tracks, swimming whale, sharks, manta ray, undulating 3-frame sails, rising bubbles, spinning wheel, and 6 opt-in underwater currents.',
      ledgerId: 'rend386-scuba',
      sourceUnpackedDir: path.join(repoRoot, 'sources', 'rend386', 'scuba', 'unpacked'),
      entryWld: 'SCUBA.WLD',
      sourceZipRel: 'sources/rend386/scuba/scuba.zip',
      noticePaths: ['credits/notices/SCUBA_WLD_NOTICE.txt'],
      viewpoints: [
        { id: 'hero', label: 'Foredeck Hero', position: [13, 30, 56], target: [76, 12, -4] },
        { id: 'entry', label: '1995 Entry Camera', position: [-100, 50, 0], target: [75, 0, 0] },
        { id: 'wheel', label: 'Aft Helm & Wheel', position: [122, 14, 18], target: [140, 4, 0] },
        { id: 'seabed', label: 'Seabed Coins & Bubbles', position: [8, -21, 52], target: [26, -24, 24] },
        { id: 'whale', label: 'Whale & Reef', position: [-60, 60, -180], target: [120, 40, -250] },
      ],
      provenanceClaims: [
        { tag: 'RECOVERED', claim: 'All 37 PLG models, 158 placements, 2 decks, 6 current carriers, 43 VR386 animation tracks, and SCUBA.WLD author notice.' },
        { tag: 'RECONSTRUCTED', claim: 'hither10 missing-whitespace repair intent and 0.001 m/unit world scale from WORLDSCALE default; OGRE COLOR.DOC palette profile.' },
        { tag: 'NEW', claim: 'Enhanced-Lite procedural timber/canvas/sand PBR maps, depth-graded RGB transmittance fog, caustics, light shafts, ambient micro-bubbles, and optional Web Audio ambience.' },
      ],
      editionNotes: {
        original: 'Source-faithful flat-shaded 1995 polygons, ogre41_COLOR.DOC palette, reversed ##MULTI userep(1..3) sail order, declaration-order wh alias binding.',
        enhancedLite: 'Exact same 37 PLG source meshes with procedural wet-timber/iron/canvas PBR maps, RGB transmittance fog (red attenuating faster), animated caustics, bounded light shafts, and rising micro-bubbles.',
      },
    })
  );

  manifests.push(buildMonolithExhibit(repoRoot));
  manifests.push(buildKeyboardExhibit(repoRoot));

  manifests.push(
    buildRend386Exhibit(repoRoot, {
      exhibitId: 'figures',
      title: 'Figures: Robot, 3DMan & Dragon',
      creator: 'Dennis McKenzie',
      era: '1995',
      description: 'Three articulated hierarchical .FIG puppets — a waving/laser-firing Robot, a running 3DMan, and a winged fire-breathing Dragon — driven by live dotted-path VR386 .ANI programs.',
      ledgerId: 'rend386-figures',
      sourceUnpackedDir: path.join(repoRoot, 'sources', 'rend386', 'figures', 'unpacked'),
      entryWld: 'FIGURES.WLD',
      sourceZipRel: 'sources/rend386/figures/figures.zip',
      noticePaths: ['credits/notices/FIGURES_NOTICES.txt'],
      viewpoints: [
        { id: 'gallery', label: 'Wide Gallery', position: [0.2, 2.5, 8.8], target: [0.0, 1.8, -1.8] },
        { id: 'robot', label: 'Robot Close-Up', position: [-1.1, 1.8, 3.0], target: [-1.0, 1.3, 0.0] },
        { id: 'runner', label: '3DMan Close-Up', position: [1.1, 1.7, 3.0], target: [1.0, 1.1, 0.0] },
        { id: 'dragon', label: 'Dragon Close-Up', position: [5.5, 7.2, 4.5], target: [0.0, 5.2, -5.0] },
      ],
      provenanceClaims: [
        { tag: 'RECOVERED', claim: 'All 3 .FIG hierarchies (preserving embedded copyright notices), 6 .ANI files, 51 active PLGs (+6 unreferenced archived PLGs cataloged), and exact spellings (e.g. dgn.tounge).' },
        { tag: 'RECONSTRUCTED', claim: 'hither10 missing-whitespace repair intent and 0.001 m/unit world scale; OGRE COLOR.DOC palette profile.' },
        { tag: 'NEW', claim: 'Enhanced-Lite procedural metallic/scale PBR finish, museum lighting, and interactive bone-chain hierarchy highlighter.' },
      ],
    })
  );

  if (includeCar) {
    manifests.push(
      buildRend386Exhibit(repoRoot, {
        exhibitId: 'car',
        title: 'Car Ride',
        creator: 'James F. Moon-Dupree',
        era: 'c. 1994',
        description: 'Classic Sunday-ride REND386 roadster with hierarchical axles, spinning wheels, opening doors, fir-lined loop road, and an interactive ignition key state machine.',
        ledgerId: 'rend386-car',
        sourceUnpackedDir: path.join(repoRoot, 'sources', 'rend386', 'car', 'unpacked'),
        entryWld: 'CAR.WLD',
        sourceZipRel: 'sources/rend386/car/car.zip',
        noticePaths: ['credits/notices/CAR_README.txt'],
        explicitParentAliases: {
          // CAR.WLD:59 declares `instruement_panel_a`, lines 60-61 reference `instrument_panel_a`
          instrument_panel_a: 'instruement_panel_a',
        },
        viewpoints: [
          { id: 'threeQuarter', label: 'Roadster Three-Quarter', position: [-65, 42, 235], target: [50, 12, 150] },
          { id: 'driver', label: 'Driver Seat', position: [12, 32, 152], target: [80, 22, 150] },
          { id: 'overhead', label: 'Loop Track Overview', position: [100, 320, 240], target: [80, 0, 0] },
        ],
        provenanceClaims: [
          { tag: 'RECOVERED', claim: 'CAR.WLD roadster, road, fir trees, 3 .FIG files, 21 PLGs, and conditional ignition/driving animation tracks.' },
          { tag: 'RECONSTRUCTED', claim: 'Spelling alias bridge for CAR.WLD:59 (instruement_panel_a -> instrument_panel_a) logged in scene.json.' },
          { tag: 'NEW', claim: 'Enhanced-Lite procedural metallic paint/asphalt/foliage PBR finish and daylight sky dome (same source geometry).' },
        ],
      })
    );
  }

  const catalog = {
    schemaVersion: '1.0.0',
    generator: 'zippieland-cleanroom-converter/1.0',
    exhibits: manifests.map((m) => ({
      exhibitId: m.exhibitId,
      title: m.title,
      creator: m.creator,
      era: m.era,
      format: m.format,
      description: m.description,
      manifestPath: `exhibits/${m.exhibitId}/manifest.json`,
      stats: m.stats,
    })),
  };
  writeJsonDeterministic(path.join(repoRoot, 'exhibits', 'catalog.json'), catalog);

  return { manifests, catalog };
}
