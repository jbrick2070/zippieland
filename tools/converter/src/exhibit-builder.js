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
import { parseFig } from './fig-parser.js';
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
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required license notice file: ${relPath}`);
  }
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
function buildPlgBlockMesh(glb, meshName, block, geometryScale, geometryShift, worldScale, extras = null, colorDiagnostics = [], surfaceMap = null, { shiftBeforeScale = false } = {}) {
  const [sx, sy, sz] = geometryScale;
  const [ox, oy, oz] = geometryShift;

  // REND386 FIGURE.DOC exact order: scale first, THEN shift (v * scale + shift)!
  // Normalized gallery centering explicitly passes { shiftBeforeScale: true }.
  const rhVerts = block.vertices.map((v) =>
    lhPosToRh(
      shiftBeforeScale
        ? [(v[0] + ox) * sx, (v[1] + oy) * sy, (v[2] + oz) * sz]
        : [v[0] * sx + ox, v[1] * sy + oy, v[2] * sz + oz],
      worldScale
    )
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
    const decoded = decodeSurfaceWord(colorWord, surfaceMap);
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
      const cr = cross3(sub3(b, a), sub3(c, a));
      if (Math.hypot(cr[0], cr[1], cr[2]) < 1e-10) continue; // skip zero-area degenerate triangles
      const n = normalize3(cr);
      positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      normals.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]);
      indices.push(vIdx, vIdx + 1, vIdx + 2);
      vIdx += 3;
    }

    if (indices.length === 0) continue;

    const posAcc = glb.addFloatAccessor(positions, 'VEC3', 34962, true);
    const normAcc = glb.addFloatAccessor(normals, 'VEC3', 34962, false);
    const idxAcc = glb.addIndexAccessor(indices, vIdx - 1);

    const matKey = `r386_${decoded.surfaceType}_${decoded.hex}_${decoded.mapped ? 'm' : decoded.hBitSet ? 'h' : 'n'}_ds`;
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
        mapped: decoded.mapped,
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

    // For single-sided horizontal room floors (y~0) & ceilings (y~2.4), orient interior-facing!
    const allY0 = po.kind === 'polyobj' && rhVerts.every((v) => Math.abs(v[1]) < 0.01);
    const allCeil = po.kind === 'polyobj' && rhVerts.every((v) => v[1] > 2.0);

    for (const [i0, i1, i2] of side.tris) {
      let a = rhVerts[i0];
      let b = rhVerts[i1];
      let c = rhVerts[i2];
      let n = normalize3(cross3(sub3(b, a), sub3(c, a)));
      if ((allY0 && n[1] < 0) || (allCeil && n[1] > 0)) {
        const tmp = b; b = c; c = tmp;
        n = [-n[0], -n[1], -n[2]];
      }
      positions.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
      normals.push(n[0], n[1], n[2], n[0], n[1], n[2], n[0], n[1], n[2]);
      triIdx.push(vIdx, vIdx + 1, vIdx + 2);
      vIdx += 3;
    }

    if (!triIdx.length) continue;
    const posAcc = glb.addFloatAccessor(positions, 'VEC3', 34962, true);
    const normAcc = glb.addFloatAccessor(normals, 'VEC3', 34962, false);
    const idxAcc = glb.addIndexAccessor(triIdx, vIdx - 1);

    const matKey = `r386_${decoded.surfaceType}_${decoded.hex}_${decoded.hBitSet ? 'h' : 'n'}_ss`;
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

    const nodeScale = p.kind === 'figure' ? p.geometryScale : [1, 1, 1];
    const nodeIdx = glb.addNode(
      {
        name: p.id,
        translation,
        rotation,
        scale: nodeScale,
        extras: {
          placementId: p.id,
          kind: p.kind,
          alias: p.alias,
          plgFile: p.plgFile,
          parentId: p.parentId,
          geometryScale: p.geometryScale,
          instanceScale: nodeScale,
        },
      },
      !p.parentId
    );
    glbNodeByPlacementId.set(p.id, nodeIdx);

    const repNodes = [];
    const resolvedSurfaceMap =
      p.mappings && p.mappings !== '.' && parsed.surfaceMaps
        ? parsed.surfaceMaps.get(p.mappings.toLowerCase()) || null
        : null;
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
            colorDiagnostics,
            resolvedSurfaceMap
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
      } else if (plg.blocks.length > 1) {
        // Non-##MULTI multipart PLG (e.g. ROOM/DESK3.PLG = desktop + drawres + leg):
        // emit ALL blocks simultaneously as visible child meshes!
        for (const block of plg.blocks) {
          const partName = `${p.id}::part_${block.fileOrdinal}`;
          const meshIdx = buildPlgBlockMesh(
            glb,
            partName,
            block,
            p.geometryScale,
            p.geometryShift || [0, 0, 0],
            ws,
            { placementId: p.id, plgFile: p.plgFile, partOrdinal: block.fileOrdinal },
            colorDiagnostics,
            resolvedSurfaceMap
          );
          if (meshIdx !== null) {
            const partNodeIdx = glb.addNode({
              name: partName,
              mesh: meshIdx,
              extras: {
                placementId: p.id,
                plgFile: p.plgFile,
                partOrdinal: block.fileOrdinal,
                nodeRole: 'primitive',
              },
            });
            glb.addChild(nodeIdx, partNodeIdx);
            repNodes.push({ nodeName: partName, runtimeOrdinal: 1, fileOrdinal: block.fileOrdinal, threshold: block.threshold });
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
          colorDiagnostics,
          resolvedSurfaceMap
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
        scale: nodeScale,
      },
      instanceScale: nodeScale,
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
    surfaceDefs: parsed.surfaceDefs || {},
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
 * Helper: build a VRML IndexedFaceSet (such as floor.wrl, vault.wrl, or temple pedestal)
 * supporting optional `ccw`, explicit `texCoord` / `texCoordIndex`, and `TextureTransform`.
 */
function buildIfsGeometry(coordPoints, coordIndex, texTransform = null, { ccw = true, forceUpward = false, texCoordPoints = null, texCoordIndex = null } = {}) {
  const pts = [];
  for (let i = 0; i + 2 < coordPoints.length; i += 3) {
    pts.push([coordPoints[i], coordPoints[i + 1], coordPoints[i + 2]]);
  }
  const tPts = [];
  if (texCoordPoints && texCoordPoints.length >= 2) {
    for (let i = 0; i + 1 < texCoordPoints.length; i += 2) {
      tPts.push([texCoordPoints[i], texCoordPoints[i + 1]]);
    }
  }
  const bounds = computeBounds(pts);
  const dx = bounds.max[0] - bounds.min[0] || 1;
  const dz = bounds.max[2] - bounds.min[2] || 1;
  const sx = texTransform?.scale?.[0] ?? 1;
  const sy = texTransform?.scale?.[1] ?? 1;
  const tx = texTransform?.translation?.[0] ?? 0;
  const ty = texTransform?.translation?.[1] ?? 0;

  // Split coordIndex (and optional texCoordIndex) by -1 polygon separator
  const polys = [];
  let cur = [];
  let curTex = [];
  for (let k = 0; k < coordIndex.length; k++) {
    const idx = coordIndex[k];
    if (idx === -1) {
      if (cur.length >= 3) polys.push({ v: cur, t: curTex });
      cur = [];
      curTex = [];
    } else {
      cur.push(idx);
      if (texCoordIndex && texCoordIndex[k] !== undefined && texCoordIndex[k] !== -1) {
        curTex.push(texCoordIndex[k]);
      } else {
        curTex.push(idx);
      }
    }
  }
  if (cur.length >= 3) polys.push({ v: cur, t: curTex });

  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let vIdx = 0;

  for (const poly of polys) {
    const vList = ccw ? poly.v : [...poly.v].reverse();
    const tList = ccw ? poly.t : [...poly.t].reverse();
    const posToTex = new Map();
    for (let i = 0; i < vList.length; i++) posToTex.set(vList[i], tList[i]);

    const tris = triangulatePolygon(pts, vList);
    for (const [i0, i1, i2] of tris) {
      let a = pts[i0];
      let b = pts[i1];
      let c = pts[i2];
      let idxs = [i0, i1, i2];
      let n = normalize3(cross3(sub3(b, a), sub3(c, a)));
      if (forceUpward && n[1] < 0) {
        const tmp = b; b = c; c = tmp;
        idxs = [i0, i2, i1];
        n = [0, 1, 0];
      }
      for (const id of idxs) {
        const p = pts[id];
        positions.push(p[0], p[1], p[2]);
        normals.push(n[0], n[1], n[2]);
        const tId = posToTex.get(id);
        if (tPts.length > 0 && tId !== undefined && tPts[tId]) {
          uvs.push(tPts[tId][0] * sx + tx, tPts[tId][1] * sy + ty);
        } else {
          uvs.push(((p[0] - bounds.min[0]) / dx) * sx + tx, ((p[2] - bounds.min[2]) / dz) * sy + ty);
        }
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

function buildCylinderGeometry(radius = 1, height = 2, { top = true, bottom = true, side = true, radialSegments = 24, texTransform = null } = {}) {
  const halfH = height * 0.5;
  const sx = texTransform?.scale?.[0] ?? 1;
  const sy = texTransform?.scale?.[1] ?? 1;
  const tx = texTransform?.translation?.[0] ?? 0;
  const ty = texTransform?.translation?.[1] ?? 0;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let base = 0;

  if (side) {
    for (let i = 0; i <= radialSegments; i++) {
      const u = i / radialSegments;
      const theta = u * Math.PI * 2;
      const cx = Math.sin(theta);
      const cz = Math.cos(theta);
      positions.push(cx * radius, -halfH, cz * radius, cx * radius, halfH, cz * radius);
      normals.push(cx, 0, cz, cx, 0, cz);
      uvs.push(u * sx + tx, ty, u * sx + tx, sy + ty);
    }
    for (let i = 0; i < radialSegments; i++) {
      const a = base + i * 2;
      indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
    base += (radialSegments + 1) * 2;
  }
  if (top) {
    const center = base++;
    positions.push(0, halfH, 0);
    normals.push(0, 1, 0);
    uvs.push(0.5, 0.5);
    for (let i = 0; i <= radialSegments; i++) {
      const th = (i / radialSegments) * Math.PI * 2;
      const cx = Math.sin(th);
      const cz = Math.cos(th);
      positions.push(cx * radius, halfH, cz * radius);
      normals.push(0, 1, 0);
      uvs.push(0.5 + cx * 0.5, 0.5 + cz * 0.5);
    }
    for (let i = 0; i < radialSegments; i++) {
      indices.push(center, center + 1 + i, center + 2 + i);
    }
    base += radialSegments + 1;
  }
  if (bottom) {
    const center = base++;
    positions.push(0, -halfH, 0);
    normals.push(0, -1, 0);
    uvs.push(0.5, 0.5);
    for (let i = 0; i <= radialSegments; i++) {
      const th = (i / radialSegments) * Math.PI * 2;
      const cx = Math.sin(th);
      const cz = Math.cos(th);
      positions.push(cx * radius, -halfH, cz * radius);
      normals.push(0, -1, 0);
      uvs.push(0.5 + cx * 0.5, 0.5 - cz * 0.5);
    }
    for (let i = 0; i < radialSegments; i++) {
      indices.push(center, center + 2 + i, center + 1 + i);
    }
    base += radialSegments + 1;
  }
  return { positions, normals, uvs, indices, vertexCount: base };
}

function buildConeGeometry(bottomRadius = 1, height = 2, { bottom = true, side = true, radialSegments = 24, texTransform = null } = {}) {
  const halfH = height * 0.5;
  const sx = texTransform?.scale?.[0] ?? 1;
  const sy = texTransform?.scale?.[1] ?? 1;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  let base = 0;
  const slope = bottomRadius / Math.max(0.001, height);

  if (side) {
    for (let i = 0; i <= radialSegments; i++) {
      const u = i / radialSegments;
      const th = u * Math.PI * 2;
      const cx = Math.sin(th);
      const cz = Math.cos(th);
      const n = normalize3([cx, slope, cz]);
      positions.push(cx * bottomRadius, -halfH, cz * bottomRadius, 0, halfH, 0);
      normals.push(n[0], n[1], n[2], n[0], n[1], n[2]);
      uvs.push(u * sx, 0, u * sx, sy);
    }
    for (let i = 0; i < radialSegments; i++) {
      const a = base + i * 2;
      indices.push(a, a + 2, a + 1);
    }
    base += (radialSegments + 1) * 2;
  }
  if (bottom) {
    const center = base++;
    positions.push(0, -halfH, 0);
    normals.push(0, -1, 0);
    uvs.push(0.5, 0.5);
    for (let i = 0; i <= radialSegments; i++) {
      const th = (i / radialSegments) * Math.PI * 2;
      const cx = Math.sin(th);
      const cz = Math.cos(th);
      positions.push(cx * bottomRadius, -halfH, cz * bottomRadius);
      normals.push(0, -1, 0);
      uvs.push(0.5 + cx * 0.5, 0.5 - cz * 0.5);
    }
    for (let i = 0; i < radialSegments; i++) {
      indices.push(center, center + 2 + i, center + 1 + i);
    }
    base += radialSegments + 1;
  }
  return { positions, normals, uvs, indices, vertexCount: base };
}

function buildSphereGeometry(radius = 1, { widthSegments = 24, heightSegments = 16, texTransform = null } = {}) {
  const sx = texTransform?.scale?.[0] ?? 1;
  const sy = texTransform?.scale?.[1] ?? 1;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  for (let y = 0; y <= heightSegments; y++) {
    const v = y / heightSegments;
    const phi = v * Math.PI;
    for (let x = 0; x <= widthSegments; x++) {
      const u = x / widthSegments;
      const theta = u * Math.PI * 2;
      const nx = -Math.cos(theta) * Math.sin(phi);
      const ny = Math.cos(phi);
      const nz = Math.sin(theta) * Math.sin(phi);
      positions.push(nx * radius, ny * radius, nz * radius);
      normals.push(nx, ny, nz);
      uvs.push(u * sx, (1 - v) * sy);
    }
  }
  const stride = widthSegments + 1;
  for (let y = 0; y < heightSegments; y++) {
    for (let x = 0; x < widthSegments; x++) {
      const a = y * stride + x;
      const b = a + 1;
      const c = a + stride;
      const d = c + 1;
      if (y !== 0) indices.push(a, c, b);
      if (y !== heightSegments - 1) indices.push(b, c, d);
    }
  }
  return { positions, normals, uvs, indices, vertexCount: (widthSegments + 1) * (heightSegments + 1) };
}

function buildElevationGridGeometry(xDim, zDim, xSpacing, zSpacing, heights, texTransform = null) {
  const sx = texTransform?.scale?.[0] ?? 1;
  const sy = texTransform?.scale?.[1] ?? 1;
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];
  for (let z = 0; z < zDim; z++) {
    for (let x = 0; x < xDim; x++) {
      const h = heights[z * xDim + x] ?? 0;
      positions.push(x * xSpacing, h, z * zSpacing);
      normals.push(0, 1, 0);
      uvs.push((x / Math.max(1, xDim - 1)) * sx, (z / Math.max(1, zDim - 1)) * sy);
    }
  }
  for (let z = 0; z < zDim - 1; z++) {
    for (let x = 0; x < xDim - 1; x++) {
      const a = z * xDim + x;
      const b = a + 1;
      const c = a + xDim;
      const d = c + 1;
      indices.push(a, c, b, b, c, d);
    }
  }
  return { positions, normals, uvs, indices, vertexCount: xDim * zDim };
}

function axisAngleToQuat(rot) {
  if (!rot || rot.length < 4) return [0, 0, 0, 1];
  const [ax, ay, az, angle] = rot;
  const len = Math.hypot(ax, ay, az) || 1;
  return quatFromAxisAngle(ax / len, ay / len, az / len, angle);
}

/**
 * Recursive clean-room VRML 2.0 scene-graph emitter into glTF 2.0 GLB.
 * Supports Transform, Group, Collision, Inline, Shape (Box/Cylinder/Cone/Sphere/IFS/ElevationGrid),
 * Material, embedded ImageTexture, TextureTransform, and KHR_materials_unlit.
 */
function emitVrmlNodeToGlb(rawNode, parentGlbIdx, ctx) {
  const node = resolveUse(rawNode);
  if (!node) return;
  const t = node.nodeType;
  const defName = rawNode?.defName || node.defName || null;

  if (t === 'Transform') {
    const tr = toArray(node.fields.translation);
    const rt = toArray(node.fields.rotation);
    const sc = toArray(node.fields.scale);
    const ct = toArray(node.fields.center);
    const hasCenter = ct.length === 3 && (ct[0] !== 0 || ct[1] !== 0 || ct[2] !== 0);

    const opts = { name: defName || 'vrml_xf' };
    if (hasCenter) {
      opts.translation = [(tr[0] || 0) + ct[0], (tr[1] || 0) + ct[1], (tr[2] || 0) + ct[2]];
    } else if (tr.length === 3) {
      opts.translation = tr;
    }
    if (rt.length === 4) opts.rotation = axisAngleToQuat(rt);
    if (sc.length === 3) opts.scale = sc;
    if (defName) opts.extras = { vrmlDef: defName };
    const nIdx = ctx.glb.addNode(opts, parentGlbIdx === null);
    if (parentGlbIdx !== null) ctx.glb.addChild(parentGlbIdx, nIdx);

    let childParent = nIdx;
    if (hasCenter) {
      const innerIdx = ctx.glb.addNode({ name: `${opts.name}_invCenter`, translation: [-ct[0], -ct[1], -ct[2]] });
      ctx.glb.addChild(nIdx, innerIdx);
      childParent = innerIdx;
    }
    for (const ch of toArray(node.fields.children)) emitVrmlNodeToGlb(ch, childParent, ctx);
    return;
  }

  if (t === 'Anchor') {
    const url = Array.isArray(node.fields.url) ? node.fields.url[0] : (node.fields.url || '');
    const description = node.fields.description || url;
    const targetExhibitId = ctx.anchorMap?.[String(url).toLowerCase()] || null;
    const anchorInfo = { url, description, targetExhibitId };
    if (ctx.anchors) ctx.anchors.push(anchorInfo);

    const opts = {
      name: defName || `anchor_${targetExhibitId || ctx.anchors?.length || 0}`,
      extras: {
        role: 'stairway_door',
        anchorUrl: url,
        anchorDesc: description,
        targetExhibitId: targetExhibitId || undefined,
      },
    };
    const nIdx = ctx.glb.addNode(opts, parentGlbIdx === null);
    if (parentGlbIdx !== null) ctx.glb.addChild(parentGlbIdx, nIdx);

    const prevAnchor = ctx.activeAnchor;
    ctx.activeAnchor = anchorInfo;
    for (const ch of toArray(node.fields.children)) emitVrmlNodeToGlb(ch, nIdx, ctx);
    ctx.activeAnchor = prevAnchor;
    return;
  }

  if (t === 'Group' || t === 'Collision') {
    const opts = { name: defName || `vrml_${t.toLowerCase()}` };
    if (defName) opts.extras = { vrmlDef: defName };
    const nIdx = ctx.glb.addNode(opts, parentGlbIdx === null);
    if (parentGlbIdx !== null) ctx.glb.addChild(parentGlbIdx, nIdx);
    for (const ch of toArray(node.fields.children)) emitVrmlNodeToGlb(ch, nIdx, ctx);
    return;
  }

  if (t === 'Inline') {
    const opts = { name: defName || 'vrml_inline' };
    if (defName) opts.extras = { vrmlDef: defName };
    const nIdx = ctx.glb.addNode(opts, parentGlbIdx === null);
    if (parentGlbIdx !== null) ctx.glb.addChild(parentGlbIdx, nIdx);
    for (const ch of node.inlinedNodes || []) emitVrmlNodeToGlb(ch, nIdx, ctx);
    return;
  }

  if (t === 'Shape') {
    const geom = resolveUse(node.fields.geometry);
    if (!geom) return;
    const app = resolveUse(node.fields.appearance);
    const hasMatField = Boolean(app && Object.prototype.hasOwnProperty.call(app.fields, 'material'));
    const matNode = app && app.fields.material ? resolveUse(app.fields.material) : null;
    const texNode = app && app.fields.texture ? resolveUse(app.fields.texture) : null;
    const texXfNode = app && app.fields.textureTransform ? resolveUse(app.fields.textureTransform) : null;

    const texXf = texXfNode
      ? { scale: toArray(texXfNode.fields.scale), translation: toArray(texXfNode.fields.translation) }
      : null;

    let geo = null;
    if (geom.nodeType === 'Box') {
      const sz = toArray(geom.fields.size);
      geo = buildBoxGeometry(sz.length === 3 ? sz : [2, 2, 2], texXf);
    } else if (geom.nodeType === 'Cylinder') {
      geo = buildCylinderGeometry(
        geom.fields.radius ?? 1,
        geom.fields.height ?? 2,
        { top: geom.fields.top !== false, bottom: geom.fields.bottom !== false, side: geom.fields.side !== false, texTransform: texXf }
      );
    } else if (geom.nodeType === 'Cone') {
      geo = buildConeGeometry(
        geom.fields.bottomRadius ?? 1,
        geom.fields.height ?? 2,
        { bottom: geom.fields.bottom !== false, side: geom.fields.side !== false, texTransform: texXf }
      );
    } else if (geom.nodeType === 'Sphere') {
      geo = buildSphereGeometry(geom.fields.radius ?? 1, { texTransform: texXf });
    } else if (geom.nodeType === 'ElevationGrid') {
      geo = buildElevationGridGeometry(
        geom.fields.xDimension ?? 2,
        geom.fields.zDimension ?? 2,
        geom.fields.xSpacing ?? 1,
        geom.fields.zSpacing ?? 1,
        toArray(geom.fields.height),
        texXf
      );
    } else if (geom.nodeType === 'IndexedFaceSet') {
      const coord = resolveUse(geom.fields.coord);
      const tc = resolveUse(geom.fields.texCoord);
      if (coord) {
        geo = buildIfsGeometry(
          toArray(coord.fields.point),
          toArray(geom.fields.coordIndex),
          texXf,
          {
            ccw: geom.fields.ccw !== false,
            texCoordPoints: tc ? toArray(tc.fields.point) : null,
            texCoordIndex: geom.fields.texCoordIndex ? toArray(geom.fields.texCoordIndex) : null,
          }
        );
      }
    }
    if (!geo || geo.indices.length === 0) return;

    const diff = matNode?.fields?.diffuseColor ? toArray(matNode.fields.diffuseColor) : [0.8, 0.8, 0.8];
    const em = matNode?.fields?.emissiveColor ? toArray(matNode.fields.emissiveColor) : [0, 0, 0];
    const tr = matNode?.fields?.transparency ?? 0;
    const texUrl = texNode?.fields?.url ? (Array.isArray(texNode.fields.url) ? texNode.fields.url[0] : texNode.fields.url) : null;
    const unlit = Boolean(texUrl && (!hasMatField || matNode === null));

    let baseColorTexIdx = null;
    if (texUrl) baseColorTexIdx = ctx.getTextureIndex(texUrl);

    const anc = ctx.activeAnchor || null;
    const matKey = JSON.stringify({
      diff, em, tr, texUrl, unlit,
      role: anc ? 'stairway_door' : (ctx.shapeRoleTag || ''),
      target: anc?.targetExhibitId || '',
    });
    const matIdx = ctx.glb.getOrAddMaterial(matKey, {
      name: `vrml_mat_${ctx.matCount++}`,
      doubleSided: true,
      baseColorFactor: texUrl && !matNode ? [1, 1, 1, 1 - tr] : [diff[0] ?? 0.8, diff[1] ?? 0.8, diff[2] ?? 0.8, 1 - tr],
      emissiveFactor: [em[0] ?? 0, em[1] ?? 0, em[2] ?? 0],
      baseColorTextureIndex: baseColorTexIdx,
      metallicFactor: 0.0,
      roughnessFactor: 0.82,
      alphaMode: tr > 0 ? 'BLEND' : 'OPAQUE',
      unlit,
      extras: {
        texUrl: texUrl || undefined,
        unlit: unlit || undefined,
        diffuseColor: diff,
        emissiveColor: em,
        transparency: tr,
        role: anc ? 'stairway_door' : (ctx.shapeRoleTag || undefined),
        anchorUrl: anc?.url || undefined,
        anchorDesc: anc?.description || undefined,
        targetExhibitId: anc?.targetExhibitId || undefined,
      },
    });

    const pAcc = ctx.glb.addFloatAccessor(geo.positions, 'VEC3', 34962, true);
    const nAcc = ctx.glb.addFloatAccessor(geo.normals, 'VEC3', 34962, false);
    const uAcc = ctx.glb.addFloatAccessor(geo.uvs, 'VEC2', 34962, false);
    const iAcc = ctx.glb.addIndexAccessor(geo.indices, geo.vertexCount - 1);
    const meshIdx = ctx.glb.addMesh(defName || `vrml_mesh_${ctx.meshCount++}`, [{
      attributes: { POSITION: pAcc, NORMAL: nAcc, TEXCOORD_0: uAcc },
      indices: iAcc,
      material: matIdx,
      mode: 4,
    }], { geomType: geom.nodeType, vrmlDef: defName || undefined, texUrl: texUrl || undefined });

    ctx.meshTotal++;
    const sIdx = ctx.glb.addNode({
      name: defName || `shape_${ctx.meshTotal}`,
      mesh: meshIdx,
      extras: {
        geomType: geom.nodeType,
        vrmlDef: defName || undefined,
        texUrl: texUrl || undefined,
        role: anc ? 'stairway_door' : (ctx.shapeRoleTag || undefined),
        anchorUrl: anc?.url || undefined,
        anchorDesc: anc?.description || undefined,
        targetExhibitId: anc?.targetExhibitId || undefined,
        title: anc ? `${anc.description} Doorway` : undefined,
      },
    }, parentGlbIdx === null);
    if (parentGlbIdx !== null) ctx.glb.addChild(parentGlbIdx, sIdx);
  }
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

/**
 * Build Exhibit #7: OGRE 5.0 & PRISM Classical Sculpture Garden.
 * Assembles 12 cleared generic OGRE 5.0 PLGs (David Boeren, freeware) atop classical
 * plinths framed by a Public Domain PRISM v1.1 fluted colonnade (Chris Hand, 1992).
 */
export function buildOgreGalleryExhibit(repoRoot) {
  const exhibitId = 'ogre_gallery';
  const ogreDir = path.join(repoRoot, 'sources', 'rend386', 'ogre', 'generic_objects');
  const prismDir = path.join(repoRoot, 'sources', 'rend386', 'rend386_core', 'prism');
  const outDir = path.join(repoRoot, 'exhibits', exhibitId);
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(path.join(outDir, 'scene'));
  ensureDir(path.join(outDir, 'original'));
  ensureDir(path.join(outDir, 'credits'));

  const SCULPTURES = [
    { file: 'TIKI_1.PLG', title: 'Tiki Totem I', wing: 'Island & Aquatic', spin: 10 },
    { file: 'TIKI_2.PLG', title: 'Tiki Totem II', wing: 'Island & Aquatic', spin: -8 },
    { file: 'BUOY.PLG', title: 'Harbor Buoy', wing: 'Island & Aquatic', spin: 12 },
    { file: 'SHARK2.PLG', title: 'Reef Shark II', wing: 'Island & Aquatic', spin: 16 },
    { file: 'KINGFISH.PLG', title: 'Kingfish', wing: 'Island & Aquatic', spin: -14 },
    { file: 'GENIE.PLG', title: 'Genie Lamp Vessel', wing: 'Curios', spin: 11 },
    { file: 'SPACESHP.PLG', title: 'Starship', wing: 'Sci-Fi & Mechanical', spin: 15 },
    { file: 'SSTATION.PLG', title: 'Space Station', wing: 'Sci-Fi & Mechanical', spin: -9 },
    { file: 'COG.PLG', title: 'Precision Gear', wing: 'Sci-Fi & Mechanical', spin: 18 },
    { file: 'SPIDER.PLG', title: 'Arachnid Study', wing: 'Curios', spin: -12 },
    { file: 'THE_EYE.PLG', title: 'The Eye', wing: 'Curios', spin: 14 },
    { file: 'SWORD.PLG', title: 'Broadsword', wing: 'Curios', spin: 13 },
  ];

  const glb = new GlbBuilder();
  const placements = [];
  const animations = [];
  const plgCatalog = [];
  const colorDiagnostics = [];
  let totalVerts = 0;
  let totalPolys = 0;
  let totalTris = 0;

  // 1. Place 6 Public Domain PRISM fluted classical columns + lintel behind the courtyard
  const colPath = path.join(prismDir, 'FLUTE20.PLG');
  const lintelPath = path.join(prismDir, 'LINTEL.PLG');
  const colPlg = parsePlg(fs.readFileSync(colPath, 'utf8'), 'prism/FLUTE20.PLG');
  const lintelPlg = parsePlg(fs.readFileSync(lintelPath, 'utf8'), 'prism/LINTEL.PLG');

  const colBlock = colPlg.blocks[0];
  const colBounds = computeBounds(colBlock.vertices);
  const colHeight = Math.max(0.001, colBounds.max[2] - colBounds.min[2]); // columns are Z-extruded in PRISM
  const colScale = 4.6 / colHeight; // scale to 4.6 m tall classical columns
  const colCenter = [
    (colBounds.min[0] + colBounds.max[0]) * 0.5,
    (colBounds.min[1] + colBounds.max[1]) * 0.5,
    colBounds.min[2],
  ];

  const colPositions = [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5];
  const colScaleX = 0.72 / Math.max(0.001, colBounds.max[0] - colBounds.min[0]);
  const colScaleY = 0.72 / Math.max(0.001, colBounds.max[1] - colBounds.min[1]);
  const colScaleZ = 4.9 / colHeight;
  colPositions.forEach((cx, i) => {
    const pid = `prism_col_${i + 1}`;
    const trans = [cx, 0, -5.8];
    // PRISM FLUTE20.PLG runs along LH +Z -> RH -Z; rotating LH -90° around X stands it straight UP along +Y!
    const rot = lhRotToRhQuat(-90, 0, 0);
    const nodeIdx = glb.addNode({
      name: pid,
      translation: trans,
      rotation: rot,
      scale: [1, 1, 1],
      extras: { placementId: pid, plgFile: 'prism/FLUTE20.PLG', title: `Fluted Column ${i + 1} (PRISM)` },
    }, true);
    const meshIdx = buildPlgBlockMesh(
      glb,
      `${pid}::mesh`,
      colBlock,
      [colScaleX, colScaleY, colScaleZ],
      [-colCenter[0], -colCenter[1], -colCenter[2]],
      1.0,
      { placementId: pid, plgFile: 'prism/FLUTE20.PLG' },
      colorDiagnostics,
      null,
      { shiftBeforeScale: true }
    );
    if (meshIdx !== null) {
      glb.addChild(nodeIdx, glb.addNode({ name: `${pid}::mesh`, mesh: meshIdx, extras: { placementId: pid, plgFile: 'prism/FLUTE20.PLG' } }));
    }
    placements.push({
      id: pid,
      recordIndex: i + 1,
      kind: 'object',
      alias: pid,
      parentId: null,
      plgFile: 'prism/FLUTE20.PLG',
      geometryScale: [colScaleX, colScaleY, colScaleZ],
      // Store LH raw pos matching canonical RH trans (z negated) so VM keeps column at Z=-5.8!
      rawTransform: { pos: [trans[0], trans[1], -trans[2]], rotDeg: [-90, 0, 0] },
      transform: { translation: trans, rotationQuat: rot, scale: [1, 1, 1] },
      representations: [{ nodeName: `${pid}::mesh`, runtimeOrdinal: 1, fileOrdinal: 1, threshold: 0 }],
      isMulti: false,
    });
  });

  // Architrave beam crowning the 6 upright fluted columns (derived from PRISM portico dimensions)
  const linBlock = lintelPlg.blocks[0];
  const linNodeIdx = glb.addNode({
    name: 'prism_lintel',
    translation: [0, 5.26, -5.8],
    rotation: [0, 0, 0, 1],
    scale: [1, 1, 1],
    extras: { placementId: 'prism_lintel', plgFile: 'prism/LINTEL.PLG', title: 'Classical Architrave (PRISM)' },
  }, true);
  const beamGeo = buildBoxGeometry([17.0, 0.72, 1.25]);
  const bPos = glb.addFloatAccessor(beamGeo.positions, 'VEC3', 34962, true);
  const bNorm = glb.addFloatAccessor(beamGeo.normals, 'VEC3', 34962, false);
  const bUv = glb.addFloatAccessor(beamGeo.uvs, 'VEC2', 34962, false);
  const bIdx = glb.addIndexAccessor(beamGeo.indices, beamGeo.vertexCount - 1);
  const beamMatIdx = glb.getOrAddMaterial('prism_architrave_mat', {
    name: 'prism_architrave_mat',
    doubleSided: false,
    baseColorFactor: [0.88, 0.85, 0.78, 1.0],
    metallicFactor: 0.04,
    roughnessFactor: 0.62,
    extras: { role: 'prism_architrave', plgFile: 'prism/LINTEL.PLG' },
  });
  const beamMeshIdx = glb.addMesh('prism_lintel::mesh', [{ attributes: { POSITION: bPos, NORMAL: bNorm, TEXCOORD_0: bUv }, indices: bIdx, material: beamMatIdx, mode: 4 }], { placementId: 'prism_lintel', plgFile: 'prism/LINTEL.PLG' });
  glb.addChild(linNodeIdx, glb.addNode({ name: 'prism_lintel::mesh', mesh: beamMeshIdx, extras: { placementId: 'prism_lintel', plgFile: 'prism/LINTEL.PLG' } }));

  plgCatalog.push(
    {
      file: 'prism/FLUTE20.PLG',
      sha256: sha256File(colPath),
      bytes: fs.statSync(colPath).size,
      referenced: true,
      primaryStats: { vertices: colBlock.vertexCount, polygons: colBlock.polyCount, triangles: colBlock.triangleCount },
    },
    {
      file: 'prism/LINTEL.PLG',
      sha256: sha256File(lintelPath),
      bytes: fs.statSync(lintelPath).size,
      referenced: false,
      note: 'Cataloged reference only; prism_lintel uses reconstructed box architrave matching portico span.',
      primaryStats: { vertices: linBlock.vertexCount, polygons: linBlock.polyCount, triangles: linBlock.triangleCount },
    }
  );
  // B-02: Do not count cataloged-only LINTEL.PLG geometry in recovered mesh totals
  totalVerts += colBlock.vertexCount;
  totalPolys += colBlock.polyCount;
  totalTris += colBlock.triangleCount;

  // 2. Place 12 generic OGRE 5.0 sculptures on plinths in a generous 2-row amphitheater!
  const pedestalMatIdx = glb.getOrAddMaterial('ogre_plinth_mat', {
    name: 'ogre_plinth_mat',
    doubleSided: false,
    baseColorFactor: [0.18, 0.21, 0.28, 1.0],
    metallicFactor: 0.12,
    roughnessFactor: 0.68,
    extras: { role: 'plinth' },
  });

  const pedGeo = buildBoxGeometry([1.45, 1.05, 1.45]);
  const pedPos = glb.addFloatAccessor(pedGeo.positions, 'VEC3', 34962, true);
  const pedNorm = glb.addFloatAccessor(pedGeo.normals, 'VEC3', 34962, false);
  const pedUv = glb.addFloatAccessor(pedGeo.uvs, 'VEC2', 34962, false);
  const pedIdx = glb.addIndexAccessor(pedGeo.indices, pedGeo.vertexCount - 1);
  const pedMeshIdx = glb.addMesh('PlinthMesh', [{ attributes: { POSITION: pedPos, NORMAL: pedNorm, TEXCOORD_0: pedUv }, indices: pedIdx, material: pedestalMatIdx, mode: 4 }]);

  SCULPTURES.forEach((sc, i) => {
    const absPath = path.join(ogreDir, sc.file);
    const plg = parsePlg(fs.readFileSync(absPath, 'utf8'), `ogre/${sc.file}`);
    const block = plg.blocks[0];
    const bounds = computeBounds(block.vertices);
    const size = [
      Math.max(0.001, bounds.max[0] - bounds.min[0]),
      Math.max(0.001, bounds.max[1] - bounds.min[1]),
      Math.max(0.001, bounds.max[2] - bounds.min[2]),
    ];
    const longest = Math.max(size[0], size[1], size[2]);
    const normScale = 1.45 / longest;
    const shift = [
      -(bounds.min[0] + bounds.max[0]) * 0.5,
      -bounds.min[1],
      -(bounds.min[2] + bounds.max[2]) * 0.5,
    ];

    // Two gentle curved rows of 6 sculptures each
    const row = Math.floor(i / 6);
    const col = i % 6;
    const ang = -0.95 + (col / 5) * 1.9;
    const radius = row === 0 ? 7.6 : 11.4;
    const sx = Math.sin(ang) * radius;
    const sz = row === 0 ? -Math.cos(ang) * radius * 0.42 - 0.8 : -Math.cos(ang) * radius * 0.32 + 3.2;

    // Static plinth
    glb.addNode({
      name: `plinth_${i + 1}`,
      translation: [cleanZero(sx), 0.525, cleanZero(sz)],
      mesh: pedMeshIdx,
      extras: { role: 'plinth', sculpture: sc.title },
    }, true);

    // Turntable sculpture node driven by VR386 VM (seated directly on 1.05m plinth top!)
    const pid = `ogre_${sc.file.replace('.PLG', '').toLowerCase()}`;
    const pos = [cleanZero(sx), 1.05, cleanZero(sz)];
    const nodeIdx = glb.addNode({
      name: pid,
      translation: pos,
      rotation: [0, 0, 0, 1],
      scale: [1, 1, 1],
      extras: {
        placementId: pid,
        plgFile: `ogre/${sc.file}`,
        title: sc.title,
        wing: sc.wing,
      },
    }, true);

    const meshIdx = buildPlgBlockMesh(
      glb,
      `${pid}::mesh`,
      block,
      [normScale, normScale, normScale],
      shift,
      1.0,
      { placementId: pid, plgFile: `ogre/${sc.file}`, title: sc.title },
      colorDiagnostics,
      null,
      { shiftBeforeScale: true }
    );
    if (meshIdx !== null) {
      glb.addChild(nodeIdx, glb.addNode({
        name: `${pid}::mesh`,
        mesh: meshIdx,
        extras: { placementId: pid, plgFile: `ogre/${sc.file}`, title: sc.title },
      }));
    }

    placements.push({
      id: pid,
      recordIndex: 10 + i,
      kind: 'object',
      alias: pid,
      parentId: null,
      plgFile: `ogre/${sc.file}`,
      title: sc.title,
      wing: sc.wing,
      geometryScale: [normScale, normScale, normScale],
      rawTransform: { pos: [pos[0], pos[1], -pos[2]], rotDeg: [0, 0, 0] },
      transform: { translation: pos, rotationQuat: [0, 0, 0, 1], scale: [1, 1, 1] },
      representations: [{ nodeName: `${pid}::mesh`, runtimeOrdinal: 1, fileOrdinal: 1, threshold: 0 }],
      isMulti: false,
    });

    animations.push({
      id: `${pid}#turntable`,
      rate: 20,
      periodTicks: 9,
      periodSeconds: 0.05,
      sourceFile: `ogre/${sc.file}`,
      includeInstancePath: pid,
      lineNumber: 1,
      trackIndex: animations.length,
      initialState: 'turn',
      states: [
        {
          name: 'turn',
          lineNumber: 1,
          instructions: [
            {
              kind: 'do',
              verb: 'step',
              targetAlias: pid,
              targetPlacementId: pid,
              args: [null, null, null, null, sc.spin, null],
              arms: [],
              lineNumber: 1,
              sourceFile: `ogre/${sc.file}`,
              raw: `turntable ${sc.spin} deg/s`,
            },
          ],
        },
      ],
    });

    plgCatalog.push({
      file: `ogre/${sc.file}`,
      title: sc.title,
      wing: sc.wing,
      sha256: sha256File(absPath),
      bytes: fs.statSync(absPath).size,
      referenced: true,
      primaryStats: { vertices: block.vertexCount, polygons: block.polyCount, triangles: block.triangleCount },
    });
    totalVerts += block.vertexCount;
    totalPolys += block.polyCount;
    totalTris += block.triangleCount;
  });

  // 3. Domestic VR Cabinet Wing (4 cleared generic OGRE 5.0 furnishings on flanking plinths!)
  const DOMESTIC_CABINET = [
    { file: 'CHAIR.PLG', title: 'Gallery Chair', pos: [-10.8, 1.05, -3.0], spin: 9 },
    { file: 'TABLE.PLG', title: 'Side Table', pos: [-10.8, 1.05, 0.2], spin: -8 },
    { file: 'LAMP1.PLG', title: 'Table Lamp I', pos: [10.8, 1.05, -3.0], spin: 10 },
    { file: 'VASE.PLG', title: 'Ceramic Vase', pos: [10.8, 1.05, 0.2], spin: -11 },
  ];

  DOMESTIC_CABINET.forEach((sc, i) => {
    const absPath = path.join(ogreDir, sc.file);
    const plg = parsePlg(fs.readFileSync(absPath, 'utf8'), `ogre/${sc.file}`);
    const block = plg.blocks[0];
    const bounds = computeBounds(block.vertices);
    const size = [
      Math.max(0.001, bounds.max[0] - bounds.min[0]),
      Math.max(0.001, bounds.max[1] - bounds.min[1]),
      Math.max(0.001, bounds.max[2] - bounds.min[2]),
    ];
    const longest = Math.max(size[0], size[1], size[2]);
    const normScale = 1.35 / longest;
    const shift = [
      -(bounds.min[0] + bounds.max[0]) * 0.5,
      -bounds.min[1],
      -(bounds.min[2] + bounds.max[2]) * 0.5,
    ];
    const [sx, sy, sz] = sc.pos;

    glb.addNode({
      name: `domestic_plinth_${i + 1}`,
      translation: [sx, 0.525, sz],
      mesh: pedMeshIdx,
      extras: { role: 'plinth', wing: 'Domestic VR Cabinet', sculpture: sc.title },
    }, true);

    const pid = `ogre_${sc.file.replace('.PLG', '').toLowerCase()}`;
    const nodeIdx = glb.addNode({
      name: pid,
      translation: [sx, sy, sz],
      rotation: [0, 0, 0, 1],
      scale: [1, 1, 1],
      extras: { placementId: pid, plgFile: `ogre/${sc.file}`, title: sc.title, wing: 'Domestic VR Cabinet' },
    }, true);
    const meshIdx = buildPlgBlockMesh(
      glb,
      `${pid}::mesh`,
      block,
      [normScale, normScale, normScale],
      shift,
      1.0,
      { placementId: pid, plgFile: `ogre/${sc.file}`, title: sc.title },
      colorDiagnostics,
      null,
      { shiftBeforeScale: true }
    );
    if (meshIdx !== null) {
      glb.addChild(nodeIdx, glb.addNode({ name: `${pid}::mesh`, mesh: meshIdx, extras: { placementId: pid, plgFile: `ogre/${sc.file}`, title: sc.title } }));
    }

    placements.push({
      id: pid,
      recordIndex: 30 + i,
      kind: 'object',
      alias: pid,
      parentId: null,
      plgFile: `ogre/${sc.file}`,
      title: sc.title,
      wing: 'Domestic VR Cabinet',
      geometryScale: [normScale, normScale, normScale],
      rawTransform: { pos: [sx, sy, -sz], rotDeg: [0, 0, 0] },
      transform: { translation: [sx, sy, sz], rotationQuat: [0, 0, 0, 1], scale: [1, 1, 1] },
      representations: [{ nodeName: `${pid}::mesh`, runtimeOrdinal: 1, fileOrdinal: 1, threshold: 0 }],
      isMulti: false,
    });
    animations.push({
      id: `${pid}#turntable`,
      rate: 20,
      periodTicks: 9,
      periodSeconds: 0.05,
      sourceFile: `ogre/${sc.file}`,
      includeInstancePath: pid,
      lineNumber: 1,
      trackIndex: animations.length,
      initialState: 'turn',
      states: [
        {
          name: 'turn',
          lineNumber: 1,
          instructions: [
            {
              kind: 'do',
              verb: 'step',
              targetAlias: pid,
              targetPlacementId: pid,
              args: [null, null, null, null, sc.spin, null],
              arms: [],
              lineNumber: 1,
              sourceFile: `ogre/${sc.file}`,
              raw: `turntable ${sc.spin} deg/s`,
            },
          ],
        },
      ],
    });
    plgCatalog.push({
      file: `ogre/${sc.file}`,
      title: sc.title,
      wing: 'Domestic VR Cabinet',
      sha256: sha256File(absPath),
      bytes: fs.statSync(absPath).size,
      referenced: true,
      primaryStats: { vertices: block.vertexCount, polygons: block.polyCount, triangles: block.triangleCount },
    });
    totalVerts += block.vertexCount;
    totalPolys += block.polyCount;
    totalTris += block.triangleCount;
  });

  // Courtyard stone floor
  const floorGeo = buildBoxGeometry([32, 0.2, 22]);
  const fPos = glb.addFloatAccessor(floorGeo.positions, 'VEC3', 34962, true);
  const fNorm = glb.addFloatAccessor(floorGeo.normals, 'VEC3', 34962, false);
  const fUv = glb.addFloatAccessor(floorGeo.uvs, 'VEC2', 34962, false);
  const fIdx = glb.addIndexAccessor(floorGeo.indices, floorGeo.vertexCount - 1);
  const fMatIdx = glb.getOrAddMaterial('ogre_floor_mat', {
    name: 'ogre_floor_mat',
    doubleSided: false,
    baseColorFactor: [0.13, 0.14, 0.19, 1.0],
    metallicFactor: 0.08,
    roughnessFactor: 0.78,
    extras: { role: 'courtyard_floor' },
  });
  glb.addNode({
    name: 'CourtyardFloor',
    translation: [0, -0.1, -0.8],
    mesh: glb.addMesh('CourtyardFloorMesh', [{ attributes: { POSITION: fPos, NORMAL: fNorm, TEXCOORD_0: fUv }, indices: fIdx, material: fMatIdx, mode: 4 }]),
    extras: { role: 'courtyard_floor' },
  }, true);

  const glbBuffer = glb.build();
  fs.writeFileSync(path.join(outDir, 'original', 'scene.glb'), glbBuffer);

  const sceneData = {
    schemaVersion: '1.0.0',
    exhibitId,
    format: 'rend386',
    coordinateBasis: {
      source: 'left-handed, Y-up, +Z into screen, degrees',
      canonical: 'right-handed, Y-up, +Z out of screen, meters',
      worldScaleMetersPerUnit: 1.0,
    },
    globals: {
      ambient: 85,
      skyColorDecoded: { hex: '#141c2c', rgb: [20, 28, 44] },
      groundColorDecoded: { hex: '#1f232e', rgb: [31, 35, 46] },
    },
    viewpoints: [
      { id: 'courtyard', label: 'Sculpture Courtyard', position: [0.0, 4.4, 16.5], target: [0.0, 1.8, -2.0] },
      { id: 'tikiWing', label: 'Island Wing', position: [-6.4, 2.2, 5.4], target: [-4.2, 1.5, -1.6] },
      { id: 'scifiWing', label: 'Sci-Fi Wing', position: [6.4, 2.2, 5.4], target: [4.2, 1.5, -1.6] },
      { id: 'domesticWing', label: 'Domestic Cabinet', position: [-10.8, 2.4, 5.6], target: [-10.8, 1.4, -1.4] },
      { id: 'colonnade', label: 'PRISM Colonnade', position: [0.0, 2.8, 3.2], target: [0.0, 2.6, -5.8] },
    ],
    placements,
    animations,
    plgCatalog,
    diagnostics: colorDiagnostics.map((d) => ({ severity: 'warning', code: 'color_decode', ...d })),
    uncertaintyLog: [],
  };
  writeJsonDeterministic(path.join(outDir, 'scene', 'scene.json'), sceneData);

  const ledger = loadLedgerMap(repoRoot);
  const creditsData = {
    schemaVersion: '1.0.0',
    exhibitId,
    ledgerId: 'rend386-ogre-src',
    title: 'OGRE 5.0 & PRISM Sculpture Garden',
    creator: 'David Boeren & Chris Hand',
    era: '1992–1994',
    ledgerEntry: ledger.get('rend386-ogre-src') || null,
    secondaryLedgerEntry: ledger.get('rend386-prism') || null,
    notices: [readNoticeIfExists(repoRoot, 'credits/notices/PRISM_PUBLIC_DOMAIN.txt')].filter(Boolean),
  };
  writeJsonDeterministic(path.join(outDir, 'credits', 'credits.json'), creditsData);

  const manifest = {
    schemaVersion: '1.0.0',
    exhibitId,
    title: 'OGRE & PRISM Sculpture Garden',
    creator: 'David Boeren & Chris Hand',
    era: '1992–1994',
    description: 'Open-air sculpture courtyard pairing Chris Hand’s Public Domain PRISM fluted portico with 12 iconic generic OGRE 5.0 PLG models on live rotating plinths.',
    format: 'rend386',
    units: 'meters',
    coordinateBasis: 'right-handed, Y-up, +Z out of screen',
    paths: {
      scene: 'scene/scene.json',
      originalGlb: 'original/scene.glb',
      credits: 'credits/credits.json',
    },
    sourceHashes: {
      ogreModels: SCULPTURES.length,
      prismModels: 2,
    },
    stats: {
      plgFilesOnDisk: plgCatalog.length,
      ogreSculptures: SCULPTURES.length,
      domesticCabinetObjects: DOMESTIC_CABINET.length,
      prismColumns: colPositions.length,
      uniquePlgVerts: totalVerts,
      uniquePlgPolys: totalPolys,
      uniquePlgTris: totalTris,
      animationTracks: animations.length,
      glbBytes: glbBuffer.byteLength,
    },
    editionBindings: {
      original: {
        label: 'Original (1992–94 Source-Faithful)',
        source: 'original/scene.glb',
        notes: 'Flat-shaded OGRE 5.0 and PRISM geometry with ogre41_COLOR.DOC palette.',
      },
      enhancedLite: {
        label: 'Enhanced-Lite (Procedural PBR / Lighting / Shader Preview — Same Source Geometry)',
        source: 'original/scene.glb',
        aiGeneratedMeshes: false,
        notes: 'Same recovered PLG sculptures with brushed metal/marble procedural PBR maps and warm gallery spotlighting.',
      },
    },
    provenanceClaims: [
      { tag: 'RECOVERED', claim: '12 generic OGRE 5.0 PLG models + 4 Domestic VR Cabinet furnishings (CHAIR, TABLE, LAMP1, VASE) and Public Domain PRISM FLUTE20.PLG columns (LINTEL.PLG & PORTICO.FIG cataloged as reference).' },
      { tag: 'RECONSTRUCTED', claim: 'prism_lintel uses a procedural box architrave spanning the 6 upright fluted columns (derived from PRISM portico dimensions).' },
      { tag: 'NEW', claim: 'Classical courtyard plinth arrangement, turntable rotation tracks, and Enhanced-Lite gallery PBR lighting.' },
    ],
    creditsRef: 'rend386-ogre-src',
  };
  writeJsonDeterministic(path.join(outDir, 'manifest.json'), manifest);
  return manifest;
}

/**
 * Exhibit #8: The 1992 Virtual Hand (HANDSM.FIG, Dave Stampe, July 1992).
 * Recovers the exact 11-segment articulated polygon hand hierarchy using authentic
 * REND386 `v * scale + shift` pivot math, scaled 4x for museum display.
 */
export function buildVirtualHandExhibit(repoRoot) {
  const exhibitId = 'hand';
  const roomDir = path.join(repoRoot, 'sources', 'rend386', 'rend386_core', 'demo4', 'ROOM');
  const figPath = path.join(roomDir, 'HANDSM.FIG');
  const outDir = path.join(repoRoot, 'exhibits', exhibitId);
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(path.join(outDir, 'scene'));
  ensureDir(path.join(outDir, 'original'));
  ensureDir(path.join(outDir, 'credits'));

  const figText = fs.readFileSync(figPath, 'utf8');
  const parsedFig = parseFig(figText, 'HANDSM.FIG');
  const displayWorldScale = 0.004; // 4× museum display scale (~0.95 m tall)

  const glb = new GlbBuilder();
  const colorDiagnostics = [];
  const plgCache = new Map();
  const plgCatalogMap = new Map();
  const handSegments = [];
  const placements = [];
  let totalVerts = 0;
  let totalPolys = 0;
  let totalTris = 0;

  const ROLE_BY_SEGNUM = {
    0: 'palm',
    1: 'thumb_proximal',
    2: 'thumb_distal',
    3: 'index_proximal',
    4: 'index_distal',
    5: 'middle_proximal',
    6: 'middle_distal',
    7: 'ring_proximal',
    8: 'ring_distal',
    9: 'pinky_proximal',
    10: 'pinky_distal',
  };

  function resolveRoomPlg(name) {
    const entries = fs.readdirSync(roomDir);
    const hit = entries.find((e) => e.toLowerCase() === name.toLowerCase());
    return hit ? path.join(roomDir, hit) : null;
  }

  function addHandSeg(seg, parentNodeIdx, parentId, usedNames) {
    const segNum = seg.segnum ?? handSegments.length;
    const role = ROLE_BY_SEGNUM[segNum] || `seg${segNum}`;
    let baseName = (seg.name || '').trim().replace(/\s+/g, '_') || role;
    if (usedNames.has(baseName.toLowerCase())) baseName = `${baseName}_${segNum}`;
    usedNames.add(baseName.toLowerCase());

    const pid = parentId ? `${parentId}.${baseName}` : `handsm.${baseName}`;
    const trans = lhPosToRh(seg.pos || [0, 0, 0], displayWorldScale);
    const rot = lhRotToRhQuat(seg.rot?.[0] || 0, seg.rot?.[1] || 0, seg.rot?.[2] || 0);

    const nodeIdx = glb.addNode(
      {
        name: pid,
        translation: trans,
        rotation: rot,
        scale: [1, 1, 1],
        extras: { placementId: pid, segnum: segNum, role, plgFile: seg.plgfile?.file || null },
      },
      parentNodeIdx === null
    );
    if (parentNodeIdx !== null) glb.addChild(parentNodeIdx, nodeIdx);

    let plgRel = null;
    if (seg.plgfile?.file) {
      const absPlg = resolveRoomPlg(seg.plgfile.file);
      if (absPlg) {
        plgRel = path.basename(absPlg);
        if (!plgCache.has(plgRel)) {
          const parsedPlg = parsePlg(fs.readFileSync(absPlg, 'utf8'), plgRel);
          plgCache.set(plgRel, parsedPlg);
          const b0 = parsedPlg.blocks[0];
          totalVerts += b0.vertexCount;
          totalPolys += b0.polyCount;
          totalTris += b0.triangleCount;
          plgCatalogMap.set(plgRel, {
            file: plgRel,
            sha256: sha256File(absPlg),
            bytes: fs.statSync(absPlg).size,
            referenced: true,
            primaryStats: { vertices: b0.vertexCount, polygons: b0.polyCount, triangles: b0.triangleCount },
          });
        }
        const block = plgCache.get(plgRel).blocks[0];
        const meshIdx = buildPlgBlockMesh(
          glb,
          `${pid}::mesh`,
          block,
          seg.plgfile.scale,
          seg.plgfile.shift,
          displayWorldScale,
          { placementId: pid, segnum: segNum, role, plgFile: plgRel },
          colorDiagnostics
        );
        if (meshIdx !== null) {
          glb.addChild(nodeIdx, glb.addNode({
            name: `${pid}::mesh`,
            mesh: meshIdx,
            extras: { placementId: pid, segnum: segNum, role, plgFile: plgRel },
          }));
        }
      }
    }

    placements.push({
      id: pid,
      recordIndex: segNum + 1,
      kind: 'fig_segment',
      alias: pid.toLowerCase(),
      parentId,
      plgFile: plgRel,
      segnum: segNum,
      role,
      geometryScale: seg.plgfile?.scale || [1, 1, 1],
      geometryShift: seg.plgfile?.shift || [0, 0, 0],
      rawTransform: { pos: seg.pos || [0, 0, 0], rotDeg: seg.rot || [0, 0, 0] },
      transform: { translation: trans, rotationQuat: rot, scale: [1, 1, 1] },
      representations: plgRel ? [{ nodeName: `${pid}::mesh`, runtimeOrdinal: 1, fileOrdinal: 1, threshold: 0 }] : [],
      isMulti: false,
    });
    handSegments.push({
      segnum: segNum,
      role,
      placementId: pid,
      plgFile: plgRel,
      restPosRaw: seg.pos || [0, 0, 0],
      restRotDeg: seg.rot || [0, 0, 0],
    });

    const childNames = new Set();
    for (const c of seg.children || []) {
      addHandSeg(c, nodeIdx, pid, childNames);
    }
  }

  // Mount root palm atop museum pedestal height (y = 0.55 m)
  const mountIdx = glb.addNode({
    name: 'handsm_mount',
    translation: [0, 0.55, 0],
    rotation: [0, 0, 0, 1],
    scale: [1, 1, 1],
    extras: { placementId: 'handsm_mount', role: 'mount' },
  }, true);
  const rootNames = new Set();
  for (const r of parsedFig.roots) {
    addHandSeg(r, mountIdx, null, rootNames);
  }

  const glbBuffer = glb.build();
  fs.writeFileSync(path.join(outDir, 'original', 'scene.glb'), glbBuffer);

  const sceneData = {
    schemaVersion: '1.0.0',
    exhibitId,
    format: 'rend386',
    coordinateBasis: {
      source: 'left-handed, Y-up, +Z into screen, degrees, RYXZ',
      canonical: 'right-handed, Y-up, +Z out of screen, meters',
      worldScaleMetersPerUnit: displayWorldScale,
      note: '4× museum display scale (0.004 m/unit vs 0.001 m/unit native) so Dave Stampe’s 1992 VR hand fills a gallery plinth.',
    },
    globals: {
      ambient: 88,
      skyColorDecoded: { hex: '#081024', rgb: [8, 16, 36] },
      groundColorDecoded: { hex: '#141a2b', rgb: [20, 26, 43] },
    },
    viewpoints: [
      { id: 'front', label: 'Front Palm', position: [0.05, 1.02, 2.25], target: [0.0, 0.85, 0.0] },
      { id: 'side', label: 'Profile Curl', position: [1.85, 1.05, 1.1], target: [0.0, 0.85, 0.0] },
      { id: 'palmClose', label: 'Finger Pivots', position: [-0.45, 1.25, 1.38], target: [0.0, 0.92, 0.0] },
    ],
    placements,
    handSegments: handSegments.sort((a, b) => a.segnum - b.segnum),
    animations: [],
    plgCatalog: [...plgCatalogMap.values()].sort((a, b) => a.file.localeCompare(b.file)),
    diagnostics: colorDiagnostics.map((d) => ({ severity: 'warning', code: 'color_decode', ...d })),
    uncertaintyLog: [],
  };
  writeJsonDeterministic(path.join(outDir, 'scene', 'scene.json'), sceneData);

  const ledger = loadLedgerMap(repoRoot);
  const creditsData = {
    schemaVersion: '1.0.0',
    exhibitId,
    ledgerId: 'rend386-demo4',
    title: 'The 1992 Virtual Hand (HANDSM.FIG)',
    creator: 'Dave Stampe',
    era: 'July 1992',
    ledgerEntry: ledger.get('rend386-demo4') || null,
    notices: [readNoticeIfExists(repoRoot, 'credits/notices/REND386_ATTRIBUTION.txt')].filter(Boolean),
  };
  writeJsonDeterministic(path.join(outDir, 'credits', 'credits.json'), creditsData);

  const manifest = {
    schemaVersion: '1.0.0',
    exhibitId,
    title: '1992 Virtual Hand',
    creator: 'Dave Stampe',
    era: 'July 1992',
    description: 'Dave Stampe’s iconic 11-segment REND386 polygon hand (HANDSM.FIG) restored with exact sub-millimeter pivots and live WebXR hand-tracking pose binding.',
    format: 'rend386',
    units: 'meters',
    coordinateBasis: 'right-handed, Y-up, +Z out of screen',
    worldScaleMetersPerUnit: displayWorldScale,
    paths: {
      scene: 'scene/scene.json',
      originalGlb: 'original/scene.glb',
      credits: 'credits/credits.json',
    },
    sourceHashes: {
      entryFile: { path: 'HANDSM.FIG', sha256: sha256File(figPath) },
      plgFilesHashed: plgCatalogMap.size,
    },
    stats: {
      plgFilesOnDisk: plgCatalogMap.size,
      segments: handSegments.length,
      uniquePlgVerts: totalVerts,
      uniquePlgPolys: totalPolys,
      uniquePlgTris: totalTris,
      glbBytes: glbBuffer.byteLength,
    },
    editionBindings: {
      original: {
        label: 'Original (1992 Source-Faithful)',
        source: 'original/scene.glb',
        notes: 'Exact 5 PLGs and 11-segment hierarchy using authentic v * scale + shift pivots.',
      },
      enhancedLite: {
        label: 'Enhanced-Lite (Procedural PBR / Lighting / Shader Preview — Same Source Geometry)',
        source: 'original/scene.glb',
        aiGeneratedMeshes: false,
        notes: 'Same 1992 polygon hand with cyber-ceramic PBR finish and pedestal lighting.',
      },
    },
    provenanceClaims: [
      { tag: 'RECOVERED', claim: 'HANDSM.FIG (July 1992, Dave Stampe) with all 5 PLG meshes (PALM, THUMB, THTIP, FINGER1, FINGER2) and 11 exact pivots.' },
      { tag: 'RECONSTRUCTED', claim: '4× museum display scale (0.004 m/unit) and disambiguated unnamed distal fingertip IDs (segnum 2, 4, 6, 8, 10).' },
      { tag: 'NEW', claim: 'Interactive gesture poses (Wave, Pinch, Peace, Fist, Open) and live WebXR XRHand joint-curl mapper.' },
    ],
    creditsRef: 'rend386-demo4',
  };
  writeJsonDeterministic(path.join(outDir, 'manifest.json'), manifest);
  return manifest;
}

/**
 * Exhibit #9: 1996 Slab World (slabs.wrl, David R. Nadeau, 1996).
 * Material-study & rendering regression fixture: 7 boxes exercising diffuse, emissive,
 * and transparency semantics in VRML 2.0 vs Enhanced-Lite linear-HDR glass/emissive craft.
 */
export function buildSlabWorldExhibit(repoRoot) {
  const exhibitId = 'slabs';
  const wrlPath = path.join(repoRoot, 'sources', 'web3d_vrml2sourcebook', 'Siggraph98Course', 'originals', 'slabs.wrl');
  const outDir = path.join(repoRoot, 'exhibits', exhibitId);
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(path.join(outDir, 'scene'));
  ensureDir(path.join(outDir, 'original'));
  ensureDir(path.join(outDir, 'credits'));

  const text = fs.readFileSync(wrlPath, 'utf8');
  const blockRe = /#\s*([A-Za-z]+)\s+slab\s*\(([^)]*)\)\s*[\r\n]+Transform\s*\{\s*translation\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)[\s\S]*?material\s+Material\s*\{([\s\S]*?)\}/g;
  const slabs = [];
  let match;
  while ((match = blockRe.exec(text)) !== null) {
    const [, name, note, tx, ty, tz, matBody] = match;
    const diffM = /diffuseColor\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)/.exec(matBody);
    const emM = /emissiveColor\s+([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)/.exec(matBody);
    const trM = /transparency\s+([-\d.]+)/.exec(matBody);
    const diffuseColor = diffM ? [Number(diffM[1]), Number(diffM[2]), Number(diffM[3])] : [0.8, 0.8, 0.8];
    const emissiveColor = emM ? [Number(emM[1]), Number(emM[2]), Number(emM[3])] : [0, 0, 0];
    const transparency = trM ? Number(trM[1]) : 0.0;
    slabs.push({
      id: `slab_${name.toLowerCase()}`,
      name,
      note: note.trim(),
      translation: [Number(tx), Number(ty), Number(tz)],
      size: [2.0, 4.0, 0.3],
      diffuseColor,
      emissiveColor,
      transparency,
      opacity: cleanZero(1.0 - transparency),
    });
  }

  const glb = new GlbBuilder();
  const boxGeo = buildBoxGeometry([2.0, 4.0, 0.3]);
  const posAcc = glb.addFloatAccessor(boxGeo.positions, 'VEC3', 34962, true);
  const normAcc = glb.addFloatAccessor(boxGeo.normals, 'VEC3', 34962, false);
  const uvAcc = glb.addFloatAccessor(boxGeo.uvs, 'VEC2', 34962, false);
  const idxAcc = glb.addIndexAccessor(boxGeo.indices, boxGeo.vertexCount - 1);

  for (const s of slabs) {
    const matIdx = glb.getOrAddMaterial(`mat_${s.id}`, {
      name: `mat_${s.id}`,
      doubleSided: true,
      baseColorFactor: [s.diffuseColor[0], s.diffuseColor[1], s.diffuseColor[2], s.opacity],
      emissiveFactor: s.emissiveColor,
      metallicFactor: 0.0,
      roughnessFactor: 0.85,
      alphaMode: s.transparency > 0 ? 'BLEND' : 'OPAQUE',
      extras: {
        role: 'study_slab',
        slabId: s.id,
        slabName: s.name,
        diffuseColor: s.diffuseColor,
        emissiveColor: s.emissiveColor,
        transparency: s.transparency,
      },
    });
    const meshIdx = glb.addMesh(`mesh_${s.id}`, [{
      attributes: { POSITION: posAcc, NORMAL: normAcc, TEXCOORD_0: uvAcc },
      indices: idxAcc,
      material: matIdx,
      mode: 4,
    }], { role: 'study_slab', slabId: s.id, slabName: s.name });
    glb.addNode({
      name: s.id,
      translation: s.translation,
      mesh: meshIdx,
      extras: {
        role: 'study_slab',
        slabId: s.id,
        slabName: s.name,
        title: `${s.name} Slab (${s.note})`,
        diffuseColor: s.diffuseColor,
        emissiveColor: s.emissiveColor,
        transparency: s.transparency,
      },
    }, true);
  }

  const glbBuffer = glb.build();
  fs.writeFileSync(path.join(outDir, 'original', 'scene.glb'), glbBuffer);

  const sceneData = {
    schemaVersion: '1.0.0',
    exhibitId,
    format: 'vrml2',
    coordinateBasis: {
      source: 'right-handed, Y-up, +Z out of screen, meters (VRML 2.0)',
      canonical: 'right-handed, Y-up, +Z out of screen, meters',
    },
    viewpoints: [
      { id: 'entry', label: '1996 Entry View', position: [2.8, 2.35, 15.2], target: [0.4, 1.9, -1.0] },
      { id: 'oblique', label: 'Side Oblique', position: [11.5, 3.2, 9.5], target: [0.5, 2.0, -1.0] },
      { id: 'emissive', label: 'Emissive Core', position: [-6.2, 2.4, 7.5], target: [1.0, 2.0, -2.5] },
    ],
    slabs,
    diagnostics: [],
  };
  writeJsonDeterministic(path.join(outDir, 'scene', 'scene.json'), sceneData);

  const ledger = loadLedgerMap(repoRoot);
  const creditsData = {
    schemaVersion: '1.0.0',
    exhibitId,
    ledgerId: 'web3d-vrml2sourcebook',
    title: 'Slab World (slabs.wrl)',
    creator: 'David R. Nadeau',
    era: '1996',
    ledgerEntry: ledger.get('web3d-vrml2sourcebook') || null,
    notices: [readNoticeIfExists(repoRoot, 'credits/notices/WEB3D_BSD3_LICENSE.txt')].filter(Boolean),
  };
  writeJsonDeterministic(path.join(outDir, 'credits', 'credits.json'), creditsData);

  const manifest = {
    schemaVersion: '1.0.0',
    exhibitId,
    title: '1996 Slab World',
    creator: 'David R. Nadeau',
    era: '1996',
    description: 'Seven material-study slabs demonstrating VRML 2.0 diffuse, emissive, and transparency semantics — doubles as Zippieland’s permanent rendering regression exhibit.',
    format: 'vrml2',
    units: 'meters',
    coordinateBasis: 'right-handed, Y-up, +Z out of screen',
    paths: {
      scene: 'scene/scene.json',
      originalGlb: 'original/scene.glb',
      credits: 'credits/credits.json',
    },
    sourceHashes: {
      entryFile: { path: 'slabs.wrl', sha256: sha256File(wrlPath) },
    },
    stats: {
      slabs: slabs.length,
      emissiveSlabs: slabs.filter((s) => s.emissiveColor.some((v) => v > 0)).length,
      transparentSlabs: slabs.filter((s) => s.transparency > 0).length,
      glbBytes: glbBuffer.byteLength,
    },
    editionBindings: {
      original: {
        label: 'Original (1996 Source-Faithful)',
        source: 'original/scene.glb',
        notes: 'Exact VRML 2.0 diffuseColor, emissiveColor, and transparency values.',
      },
      enhancedLite: {
        label: 'Enhanced-Lite (Procedural PBR / Lighting / Shader Preview — Same Source Geometry)',
        source: 'original/scene.glb',
        aiGeneratedMeshes: false,
        notes: 'Same 7 boxes with linear-HDR emissive glow, glass clearcoat on transparent slabs, and reflective dark gallery floor.',
      },
    },
    provenanceClaims: [
      { tag: 'RECOVERED', claim: 'All 7 slabs from David R. Nadeau’s 1996 slabs.wrl with exact diffuse, emissive, and transparency parameters.' },
      { tag: 'NEW', claim: 'Interactive Headlight On/Off lab recreating Nadeau’s original experiment plus Enhanced-Lite glass/emissive floor preview.' },
    ],
    creditsRef: 'web3d-vrml2sourcebook',
  };
  writeJsonDeterministic(path.join(outDir, 'manifest.json'), manifest);
  return manifest;
}

/**
 * Exhibit #10: Fairy-tale Castle (castle.wrl, David R. Nadeau, 1997).
 * Classic primitive VRML 2.0 study (Box, Cone, Cylinder) standing ~230m tall at z=-200.
 */
export function buildCastleExhibit(repoRoot) {
  const exhibitId = 'castle';
  const origDir = path.join(repoRoot, 'sources', 'web3d_vrml2sourcebook', 'Siggraph98Course', 'originals');
  const wrlPath = path.join(origDir, 'castle.wrl');
  const outDir = path.join(repoRoot, 'exhibits', exhibitId);
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(path.join(outDir, 'scene'));
  ensureDir(path.join(outDir, 'original'));
  ensureDir(path.join(outDir, 'credits'));

  const parsed = parseVrml(fs.readFileSync(wrlPath, 'utf8'), origDir, 'castle.wrl');
  const glb = new GlbBuilder();
  const ctx = { glb, matCount: 0, meshCount: 0, meshTotal: 0, getTextureIndex: () => null };
  for (const n of parsed.rootNodes) emitVrmlNodeToGlb(n, null, ctx);

  const glbBuffer = glb.build();
  fs.writeFileSync(path.join(outDir, 'original', 'scene.glb'), glbBuffer);

  const sceneData = {
    schemaVersion: '1.0.0',
    exhibitId,
    format: 'vrml2',
    coordinateBasis: {
      source: 'right-handed, Y-up, +Z out of screen, meters (VRML 2.0)',
      canonical: 'right-handed, Y-up, +Z out of screen, meters',
    },
    viewpoints: [
      { id: 'entry', label: 'Hero Citadel', position: [0, 62, 145], target: [0, 96, -200] },
      { id: 'vrml1997', label: '1997 Entry View', position: [0, 4, 10], target: [0, 78, -200] },
      { id: 'towers', label: 'Spire Overview', position: [140, 130, -65], target: [0, 78, -200] },
    ],
    diagnostics: [],
  };
  writeJsonDeterministic(path.join(outDir, 'scene', 'scene.json'), sceneData);

  const ledger = loadLedgerMap(repoRoot);
  writeJsonDeterministic(path.join(outDir, 'credits', 'credits.json'), {
    schemaVersion: '1.0.0',
    exhibitId,
    ledgerId: 'web3d-vrml2sourcebook',
    title: 'Fairy-tale Castle (castle.wrl)',
    creator: 'David R. Nadeau',
    era: '1997',
    ledgerEntry: ledger.get('web3d-vrml2sourcebook') || null,
    notices: [readNoticeIfExists(repoRoot, 'credits/notices/WEB3D_BSD3_LICENSE.txt')].filter(Boolean),
  });

  const manifest = {
    schemaVersion: '1.0.0',
    exhibitId,
    title: 'Fairy-tale Castle',
    creator: 'David R. Nadeau',
    era: '1997',
    description: 'Monumental primitive-built VRML 2.0 citadel assembled from Boxes, Cones, and Cylinders — elevated with golden-hour sky & masonry PBR in Enhanced-Lite.',
    format: 'vrml2',
    units: 'meters',
    coordinateBasis: 'right-handed, Y-up, +Z out of screen',
    paths: { scene: 'scene/scene.json', originalGlb: 'original/scene.glb', credits: 'credits/credits.json' },
    sourceHashes: { entryFile: { path: 'castle.wrl', sha256: sha256File(wrlPath) } },
    stats: { meshes: ctx.meshTotal, glbBytes: glbBuffer.byteLength },
    editionBindings: {
      original: { label: 'Original (1997 Source-Faithful)', source: 'original/scene.glb', notes: 'Exact VRML 2.0 primitive cylinders, cones, boxes, and flat colors.' },
      enhancedLite: { label: 'Enhanced-Lite (Procedural PBR / Lighting / Shader Preview — Same Source Geometry)', source: 'original/scene.glb', aiGeneratedMeshes: false, notes: 'Same castle geometry with limestone masonry, crimson slate spires, meadow grass, and golden-hour Rayleigh sky.' },
    },
    provenanceClaims: [
      { tag: 'RECOVERED', claim: 'Complete castle.wrl primitive hierarchy (DEF/USE towers, spires, entryway, and hill plane).' },
      { tag: 'NEW', claim: 'Enhanced-Lite golden-hour atmosphere, limestone/slate PBR maps, and meadow lighting.' },
    ],
    creditsRef: 'web3d-vrml2sourcebook',
  };
  writeJsonDeterministic(path.join(outDir, 'manifest.json'), manifest);
  return manifest;
}

/**
 * Exhibit #11: Temple of the Orb (temple.wrl, David R. Nadeau, 1997).
 * Resolves vaulted gothic ceiling (vault.wrl, ccw FALSE) + marble columns (column.wrl),
 * embeds authentic 1997 textures, and copies allowlisted willow1.wav (never .htaccess!).
 */
export function buildTempleExhibit(repoRoot) {
  const exhibitId = 'temple';
  const origDir = path.join(repoRoot, 'sources', 'web3d_vrml2sourcebook', 'Siggraph98Course', 'originals');
  const wrlPath = path.join(origDir, 'temple.wrl');
  const outDir = path.join(repoRoot, 'exhibits', exhibitId);
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(path.join(outDir, 'scene'));
  ensureDir(path.join(outDir, 'original', 'media'));
  ensureDir(path.join(outDir, 'credits'));

  const allowMedia = ['stonebrk.jpg', 'marble_g.jpg', 'stone2.jpg', 'granit_g.jpg', 'brtsky.jpg'];
  const glb = new GlbBuilder();
  const texIdxMap = new Map();
  for (const mFile of allowMedia) {
    const src = path.join(origDir, mFile);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(outDir, 'original', 'media', mFile));
      texIdxMap.set(mFile.toLowerCase(), glb.addEmbeddedImage(new Uint8Array(fs.readFileSync(src)), 'image/jpeg', mFile));
    }
  }
  const wavSrc = path.join(origDir, 'willow1.wav');
  const hasWav = fs.existsSync(wavSrc);
  if (hasWav) fs.copyFileSync(wavSrc, path.join(outDir, 'original', 'media', 'willow1.wav'));

  const parsed = parseVrml(fs.readFileSync(wrlPath, 'utf8'), origDir, 'temple.wrl');
  const ctx = {
    glb,
    matCount: 0,
    meshCount: 0,
    meshTotal: 0,
    shapeRoleTag: null,
    getTextureIndex: (url) => texIdxMap.get(String(url).toLowerCase()) ?? null,
  };
  for (const n of parsed.rootNodes) emitVrmlNodeToGlb(n, null, ctx);

  const glbBuffer = glb.build();
  fs.writeFileSync(path.join(outDir, 'original', 'scene.glb'), glbBuffer);

  const sceneData = {
    schemaVersion: '1.0.0',
    exhibitId,
    format: 'vrml2',
    coordinateBasis: {
      source: 'right-handed, Y-up, +Z out of screen, meters (VRML 2.0)',
      canonical: 'right-handed, Y-up, +Z out of screen, meters',
    },
    viewpoints: [
      { id: 'entry', label: 'Nave & Orb', position: [0.0, 1.75, 7.6], target: [0.0, 1.75, 0.0] },
      { id: 'orbClose', label: 'Orb & Rings', position: [2.1, 1.82, 2.35], target: [0.0, 1.625, 0.0] },
      { id: 'vaults', label: 'Gothic Vaults', position: [-4.2, 1.1, 4.4], target: [0.0, 3.1, 0.0] },
    ],
    orbAnimation: {
      orbScaleCycle: 12.0,
      orbSpinCycle: 20.0,
      ring1Cycle: 2.0,
      ring2Cycle: 2.2,
      lightKeys: [0.0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0],
      lightValues: [0.0, 0.5, 0.7, 1.0, 0.9, 0.8, 1.0, 0.9, 0.9, 0.5, 0.0],
      scaleKeys: [0.0, 0.3, 0.9, 1.0],
      scaleValues: [0.001, 3.25, 3.25, 0.001],
    },
    audio: hasWav ? { file: 'original/media/willow1.wav', bytes: fs.statSync(wavSrc).size } : null,
    inlineFiles: parsed.inlineFiles,
    diagnostics: [],
  };
  writeJsonDeterministic(path.join(outDir, 'scene', 'scene.json'), sceneData);

  const ledger = loadLedgerMap(repoRoot);
  writeJsonDeterministic(path.join(outDir, 'credits', 'credits.json'), {
    schemaVersion: '1.0.0',
    exhibitId,
    ledgerId: 'web3d-vrml2sourcebook',
    title: 'Temple of the Orb (temple.wrl)',
    creator: 'David R. Nadeau',
    era: '1997',
    ledgerEntry: ledger.get('web3d-vrml2sourcebook') || null,
    notices: [readNoticeIfExists(repoRoot, 'credits/notices/WEB3D_BSD3_LICENSE.txt')].filter(Boolean),
  });

  const manifest = {
    schemaVersion: '1.0.0',
    exhibitId,
    title: 'Temple of the Orb',
    creator: 'David R. Nadeau',
    era: '1997',
    description: 'Vaulted gothic VRML 2.0 sanctuary resolving vault.wrl & column.wrl with an interactive levitating orb, counter-rotating cyan rings, flickering point light, and willow1.wav audio.',
    format: 'vrml2',
    units: 'meters',
    coordinateBasis: 'right-handed, Y-up, +Z out of screen',
    paths: { scene: 'scene/scene.json', originalGlb: 'original/scene.glb', credits: 'credits/credits.json' },
    sourceHashes: { entryFile: { path: 'temple.wrl', sha256: sha256File(wrlPath) } },
    stats: { meshes: ctx.meshTotal, texturesEmbedded: texIdxMap.size, inlineFiles: parsed.inlineFiles.length, glbBytes: glbBuffer.byteLength },
    editionBindings: {
      original: { label: 'Original (1997 Source-Faithful)', source: 'original/scene.glb', notes: 'Exact gothic vaults (ccw FALSE), marble columns, embedded 1997 JPG textures, and unlit glowing orb.' },
      enhancedLite: { label: 'Enhanced-Lite (Procedural PBR / Lighting / Shader Preview — Same Source Geometry)', source: 'original/scene.glb', aiGeneratedMeshes: false, notes: 'Same sanctuary geometry with normal-mapped stone/marble, electric-cyan emissive rings, and live flickering OrbLight.' },
    },
    provenanceClaims: [
      { tag: 'RECOVERED', claim: 'Complete temple.wrl + inline vault.wrl (ccw FALSE) & column.wrl, 5 embedded JPG textures, and untouched willow1.wav.' },
      { tag: 'NEW', claim: 'Interactive Orb activation controls, Enhanced-Lite normal-mapped vaults, and glowing emissive ring shader boost.' },
    ],
    creditsRef: 'web3d-vrml2sourcebook',
  };
  writeJsonDeterministic(path.join(outDir, 'manifest.json'), manifest);
  return manifest;
}

/**
 * Exhibit #12: The Stairway — Second Festival Hub (stairwy.wrl, David R. Nadeau, 1997).
 * Recovers branching curved marble staircases (using Transform.center) and 6 clickable
 * Anchor doorways wired directly to live Zippieland exhibits!
 */
export function buildStairwayExhibit(repoRoot) {
  const exhibitId = 'stairway';
  const origDir = path.join(repoRoot, 'sources', 'web3d_vrml2sourcebook', 'Siggraph98Course', 'originals');
  const wrlPath = path.join(origDir, 'stairwy.wrl');
  const outDir = path.join(repoRoot, 'exhibits', exhibitId);
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(path.join(outDir, 'scene'));
  ensureDir(path.join(outDir, 'original', 'media'));
  ensureDir(path.join(outDir, 'credits'));

  const allowMedia = ['marble_g.jpg', 'panel.jpg', 'blur.jpg', 'stone2.jpg'];
  const glb = new GlbBuilder();
  const texIdxMap = new Map();
  for (const mFile of allowMedia) {
    const src = path.join(origDir, mFile);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(outDir, 'original', 'media', mFile));
      texIdxMap.set(mFile.toLowerCase(), glb.addEmbeddedImage(new Uint8Array(fs.readFileSync(src)), 'image/jpeg', mFile));
    }
  }

  const parsed = parseVrml(fs.readFileSync(wrlPath, 'utf8'), origDir, 'stairwy.wrl');
  const ctx = {
    glb,
    matCount: 0,
    meshCount: 0,
    meshTotal: 0,
    shapeRoleTag: null,
    activeAnchor: null,
    anchors: [],
    anchorMap: {
      'temple.wrl': 'temple',
      'monolith.wrl': 'monolith',
      'doorway.wrl': 'castle',
      'prim.wrl': 'ogre_gallery',
      'towers.wrl': 'slabs',
      'robobill.wrl': 'figures',
    },
    getTextureIndex: (url) => texIdxMap.get(String(url).toLowerCase()) ?? null,
  };
  for (const n of parsed.rootNodes) emitVrmlNodeToGlb(n, null, ctx);

  const glbBuffer = glb.build();
  fs.writeFileSync(path.join(outDir, 'original', 'scene.glb'), glbBuffer);

  const sceneData = {
    schemaVersion: '1.0.0',
    exhibitId,
    format: 'vrml2',
    coordinateBasis: {
      source: 'right-handed, Y-up, +Z out of screen, meters (VRML 2.0, global scale 0.4)',
      canonical: 'right-handed, Y-up, +Z out of screen, meters',
    },
    viewpoints: [
      { id: 'entry', label: 'Grand Stair Vista', position: [3.8, 0.9, 10.6], target: [1.4, 0.2, -1.2] },
      { id: 'templeDoor', label: 'Temple Doorway', position: [2.0, 2.35, -0.4], target: [2.0, 2.0, -4.0] },
      { id: 'monolithSpire', label: 'Spiral Curves', position: [-3.4, 2.6, 4.8], target: [-1.4, 0.8, 1.2] },
      { id: 'panorama', label: 'Sky Panorama', position: [8.4, 4.2, 7.6], target: [1.0, 0.0, -0.6] },
    ],
    anchors: ctx.anchors,
    diagnostics: [],
  };
  writeJsonDeterministic(path.join(outDir, 'scene', 'scene.json'), sceneData);

  const ledger = loadLedgerMap(repoRoot);
  writeJsonDeterministic(path.join(outDir, 'credits', 'credits.json'), {
    schemaVersion: '1.0.0',
    exhibitId,
    ledgerId: 'web3d-vrml2sourcebook',
    title: 'The Stairway (stairwy.wrl)',
    creator: 'David R. Nadeau',
    era: '1997',
    ledgerEntry: ledger.get('web3d-vrml2sourcebook') || null,
    notices: [readNoticeIfExists(repoRoot, 'credits/notices/WEB3D_BSD3_LICENSE.txt')].filter(Boolean),
  });

  const manifest = {
    schemaVersion: '1.0.0',
    exhibitId,
    title: 'The Stairway (2nd Hub)',
    creator: 'David R. Nadeau',
    era: '1997',
    description: 'Escher-inspired branching marble staircases leading to 6 clickable VRML 2.0 doorway portals wired directly into Zippieland’s live exhibits.',
    format: 'vrml2',
    units: 'meters',
    coordinateBasis: 'right-handed, Y-up, +Z out of screen',
    paths: { scene: 'scene/scene.json', originalGlb: 'original/scene.glb', credits: 'credits/credits.json' },
    sourceHashes: { entryFile: { path: 'stairwy.wrl', sha256: sha256File(wrlPath) } },
    stats: { meshes: ctx.meshTotal, texturesEmbedded: texIdxMap.size, anchors: ctx.anchors.length, glbBytes: glbBuffer.byteLength },
    editionBindings: {
      original: { label: 'Original (1997 Source-Faithful)', source: 'original/scene.glb', notes: 'Exact curving marble steps (Transform.center), 4 embedded JPG textures, and 6 clickable Anchors.' },
      enhancedLite: { label: 'Enhanced-Lite (Procedural PBR / Lighting / Shader Preview — Same Source Geometry)', source: 'original/scene.glb', aiGeneratedMeshes: false, notes: 'Same staircase geometry with normal-mapped marble, celestial aurora twilight sky, and warm portal landing lamps.' },
    },
    provenanceClaims: [
      { tag: 'RECOVERED', claim: 'Complete stairwy.wrl with Transform.center spiral math, 4 embedded JPG textures, and all 6 authored Anchor doorways.' },
      { tag: 'NEW', claim: 'Live doorway navigation into Zippieland exhibits, celestial Enhanced-Lite sky dome, and comfort landing viewpoints.' },
    ],
    creditsRef: 'web3d-vrml2sourcebook',
  };
  writeJsonDeterministic(path.join(outDir, 'manifest.json'), manifest);
  return manifest;
}

/**
 * Exhibit #13: The Squish Machine (squisher.wrl, David R. Nadeau, 1997).
 * Playful 2-second VRML 2.0 squash-and-stretch pendulum + interactive timing game!
 */
export function buildSquisherExhibit(repoRoot) {
  const exhibitId = 'squisher';
  const origDir = path.join(repoRoot, 'sources', 'web3d_vrml2sourcebook', 'Siggraph98Course', 'originals');
  const wrlPath = path.join(origDir, 'squisher.wrl');
  const outDir = path.join(repoRoot, 'exhibits', exhibitId);
  fs.rmSync(outDir, { recursive: true, force: true });
  ensureDir(path.join(outDir, 'scene'));
  ensureDir(path.join(outDir, 'original'));
  ensureDir(path.join(outDir, 'credits'));

  const parsed = parseVrml(fs.readFileSync(wrlPath, 'utf8'), origDir, 'squisher.wrl');
  const glb = new GlbBuilder();
  const ctx = { glb, matCount: 0, meshCount: 0, meshTotal: 0, shapeRoleTag: null, getTextureIndex: () => null };
  for (const n of parsed.rootNodes) emitVrmlNodeToGlb(n, null, ctx);

  // Also add subtle overhead pivot bar (marked NEW in manifest? No — keep Original GLB strictly faithful to squisher.wrl!)
  const glbBuffer = glb.build();
  fs.writeFileSync(path.join(outDir, 'original', 'scene.glb'), glbBuffer);

  const sceneData = {
    schemaVersion: '1.0.0',
    exhibitId,
    format: 'vrml2',
    coordinateBasis: {
      source: 'right-handed, Y-up, +Z out of screen, meters (VRML 2.0)',
      canonical: 'right-handed, Y-up, +Z out of screen, meters',
    },
    viewpoints: [
      { id: 'entry', label: 'Squish Front', position: [0.0, 2.0, 11.2], target: [0.0, 1.05, 0.0] },
      { id: 'oblique', label: 'Pendulum Angle', position: [6.8, 2.8, 7.2], target: [0.0, 1.4, 0.0] },
      { id: 'close', label: 'Impact Zone', position: [0.0, 0.8, 4.8], target: [0.0, 0.3, 0.0] },
    ],
    squishAnimation: {
      cycleInterval: 2.0,
      swing1Z: [-0.5, -0.2, -0.5],
      swing2Z: [0.5, 0.2, 0.5],
      squishScale: [[1.0, 1.0, 1.0], [0.5, 1.4, 1.4], [1.0, 1.0, 1.0]],
      squishColor: [[0.0, 0.5, 1.0], [1.0, 0.0, 0.0], [0.0, 0.5, 1.0]],
    },
    diagnostics: [],
  };
  writeJsonDeterministic(path.join(outDir, 'scene', 'scene.json'), sceneData);

  const ledger = loadLedgerMap(repoRoot);
  writeJsonDeterministic(path.join(outDir, 'credits', 'credits.json'), {
    schemaVersion: '1.0.0',
    exhibitId,
    ledgerId: 'web3d-vrml2sourcebook',
    title: 'Squishy Ball (squisher.wrl)',
    creator: 'David R. Nadeau',
    era: '1997',
    ledgerEntry: ledger.get('web3d-vrml2sourcebook') || null,
    notices: [readNoticeIfExists(repoRoot, 'credits/notices/WEB3D_BSD3_LICENSE.txt')].filter(Boolean),
  });

  const manifest = {
    schemaVersion: '1.0.0',
    exhibitId,
    title: 'The Squish Machine',
    creator: 'David R. Nadeau',
    era: '1997',
    description: 'Two swinging balls crush a central sphere red and bulging every 2.0 s — turned into a playful VR timing mini-game with combo chimes!',
    format: 'vrml2',
    units: 'meters',
    coordinateBasis: 'right-handed, Y-up, +Z out of screen',
    paths: { scene: 'scene/scene.json', originalGlb: 'original/scene.glb', credits: 'credits/credits.json' },
    sourceHashes: { entryFile: { path: 'squisher.wrl', sha256: sha256File(wrlPath) } },
    stats: { meshes: ctx.meshTotal, cycleSeconds: 2.0, glbBytes: glbBuffer.byteLength },
    editionBindings: {
      original: { label: 'Original (1997 Source-Faithful)', source: 'original/scene.glb', notes: 'Exact VRML 2.0 pendulum balls, squash-and-stretch, and red/blue color interpolation.' },
      enhancedLite: { label: 'Enhanced-Lite (Procedural PBR / Lighting / Shader Preview — Same Source Geometry)', source: 'original/scene.glb', aiGeneratedMeshes: false, notes: 'Same spheres & rods with glossy jelly/chrome PBR finish, arcade stage ring, and hit-peak combo chimes.' },
    },
    provenanceClaims: [
      { tag: 'RECOVERED', claim: 'Complete squisher.wrl pendulum hierarchy, Transform.center pivots, 2.0s TimeSensor, and 8 interpolator ROUTEs.' },
      { tag: 'NEW', claim: 'Optional carnival timing combo game (Boing! at peak squish), arcade stage ring, and glossy jelly PBR materials.' },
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
        { id: 'hero', label: 'Foredeck Hero', position: [5, 40, 110], target: [76, 25, -4] },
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
        { id: 'gallery', label: 'Wide Gallery', position: [1.6, 3.2, 11.4], target: [0.0, 2.35, -1.8] },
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
          { id: 'threeQuarter', label: 'Roadster Three-Quarter', position: [-30, 15, 190], target: [-6, 4.5, 150] },
          { id: 'driver', label: 'Driver Seat', position: [12, 6.2, 151.5], target: [80, 4.2, 150] },
          { id: 'overhead', label: 'Loop Track Overview', position: [100, 320, 240], target: [80, 0, 0] },
        ],
        provenanceClaims: [
          { tag: 'RECOVERED', claim: 'CAR.WLD roadster, road, fir trees, 3 .FIG files, 21 PLGs, and conditional ignition/driving animation tracks.' },
          { tag: 'RECONSTRUCTED', claim: 'Spelling alias bridge for CAR.WLD:59 (instruement_panel_a -> instrument_panel_a) logged in scene.json.' },
          { tag: 'NEW', claim: 'Enhanced-Lite procedural metallic paint/asphalt/foliage PBR finish, Rayleigh daylight sky dome, and meadow terrain (same source geometry).' },
        ],
      })
    );
  }

  // Exhibit #6: 1992 REND386 Demo Room (Bernie Roehl, ROOM5.WLD)
  manifests.push(
    buildRend386Exhibit(repoRoot, {
      exhibitId: 'room',
      title: '1992 REND386 Demo Room',
      creator: 'Bernie Roehl',
      era: 'June 1992',
      description: 'The iconic earliest REND386 demo suite featuring mapped brick/plaster/glass surfaces, Metalman figure, spinning sculptures, office desk, windows, and forest courtyard.',
      ledgerId: 'rend386-demo4',
      sourceUnpackedDir: path.join(repoRoot, 'sources', 'rend386', 'rend386_core', 'demo4', 'ROOM'),
      entryWld: 'ROOM5.WLD',
      sourceZipRel: 'sources/rend386/rend386_core/demo4.zip',
      noticePaths: ['credits/notices/REND386_ATTRIBUTION.txt'],
      viewpoints: [
        { id: 'gallery', label: 'Gallery & Metalman', position: [7.6, 1.55, -2.0], target: [2.8, 1.15, -2.6] },
        { id: 'hall', label: 'Main Hall & Desk', position: [3.2, 1.55, -6.2], target: [3.4, 0.7, -9.8] },
        { id: 'sunroom', label: 'Sunroom & Sofa', position: [4.2, 1.65, -9.2], target: [6.5, 1.0, -12.0] },
        { id: 'courtyard', label: 'Exterior Road', position: [14.5, 3.6, -4.8], target: [5.5, 1.4, -7.2] },
      ],
      provenanceClaims: [
        { tag: 'RECOVERED', claim: 'Complete June 1992 ROOM5.WLD with 28 PLGs, METALMAN.FIG, surfacedef/surfacemap mappings, 10 floor/ceiling polyobjs, and 2 sculspin tasks.' },
        { tag: 'RECONSTRUCTED', claim: '0.001 m/unit world scale from WORLDSCALE 1.0 and OGRE COLOR.DOC palette profile.' },
        { tag: 'NEW', claim: 'Enhanced-Lite procedural plaster/brick/wood/metal PBR materials and warm architectural gallery lighting.' },
      ],
    })
  );

  // Exhibit #7: OGRE 5.0 & PRISM Classical Sculpture Garden (+ Domestic VR Cabinet)
  manifests.push(buildOgreGalleryExhibit(repoRoot));

  // Exhibit #8: 1992 Virtual Hand (HANDSM.FIG, Dave Stampe)
  manifests.push(buildVirtualHandExhibit(repoRoot));

  // Exhibit #9: 1996 Slab World (slabs.wrl, David R. Nadeau)
  manifests.push(buildSlabWorldExhibit(repoRoot));

  // Exhibit #10: 1997 Fairy-tale Castle (castle.wrl, David R. Nadeau)
  manifests.push(buildCastleExhibit(repoRoot));

  // Exhibit #11: 1997 Temple of the Orb (temple.wrl, David R. Nadeau)
  manifests.push(buildTempleExhibit(repoRoot));

  // Exhibit #12: 1997 The Stairway — Second Festival Hub (stairwy.wrl, David R. Nadeau)
  manifests.push(buildStairwayExhibit(repoRoot));

  // Exhibit #13: 1997 The Squish Machine (squisher.wrl, David R. Nadeau)
  manifests.push(buildSquisherExhibit(repoRoot));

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
