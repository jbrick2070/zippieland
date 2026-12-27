/**
 * Clean-room REND386 PLG parser.
 *
 * Critical rules implemented:
 * 1. Detect `##MULTI` / `#MULTI` BEFORE stripping `#` comments!
 * 2. Skip blank lines, `*`-prefixed metadata lines, and `#` comments.
 * 3. Replicate REND386 head-insertion `replist` ordering for equal-or-smaller
 *    screen-size threshold suffixes (`<name>_<digits>`), so for `SAIL.PLG`:
 *      userep(1) -> physical block 3 (fileOrdinal=3, runtimeOrdinal=1)
 *      userep(2) -> physical block 2 (fileOrdinal=2, runtimeOrdinal=2)
 *      userep(3) -> physical block 1 (fileOrdinal=1, runtimeOrdinal=3)
 * 4. Preserve <3-vertex primitives (e.g. POINT.PLG, CURRENT.PLG) in metadata.
 */

import { parseColorToken } from './color-palette.js';

function stripComment(line) {
  const idx = line.indexOf('#');
  return (idx >= 0 ? line.slice(0, idx) : line).trim();
}

function parseThreshold(name) {
  const m = /_(\d+)$/.exec(name);
  return m ? parseInt(m[1], 10) : 0;
}

export function parsePlg(text, fileName = 'unknown.plg') {
  const rawLines = text.split(/\r?\n/);

  // 1. Detect ##MULTI / #MULTI on the first non-empty line BEFORE stripping comments
  let isMulti = false;
  let startLineIdx = 0;
  for (let i = 0; i < rawLines.length; i++) {
    const trimmed = rawLines[i].trim();
    if (!trimmed) continue;
    if (/^#{1,2}multi\b/i.test(trimmed)) {
      isMulti = true;
      startLineIdx = i + 1;
    } else {
      startLineIdx = i;
    }
    break;
  }

  // 2. Collect clean content lines after stripping comments and `*` lines
  const lines = [];
  for (let i = startLineIdx; i < rawLines.length; i++) {
    const rawTrimmed = rawLines[i].trim();
    if (!rawTrimmed || rawTrimmed.startsWith('*')) continue;
    const cleaned = stripComment(rawLines[i]);
    if (!cleaned || cleaned.startsWith('*')) continue;
    lines.push({ text: cleaned, lineNumber: i + 1 });
  }

  const blocks = [];
  let cursor = 0;
  let fileOrdinal = 0;

  while (cursor < lines.length) {
    const header = lines[cursor++];
    const headerTokens = header.text.split(/\s+/);
    if (headerTokens.length < 3) break;

    const name = headerTokens[0];
    const vertexCount = parseInt(headerTokens[1], 10);
    const polyCount = parseInt(headerTokens[2], 10);
    if (!Number.isFinite(vertexCount) || !Number.isFinite(polyCount) || vertexCount < 0 || polyCount < 0) {
      throw new Error(`Invalid PLG header in ${fileName}:${header.lineNumber}: "${header.text}"`);
    }

    const vertices = [];
    for (let v = 0; v < vertexCount; v++) {
      if (cursor >= lines.length) {
        throw new Error(`Unexpected EOF reading vertex ${v} in ${fileName}`);
      }
      const tok = lines[cursor++].text.split(/\s+/);
      vertices.push([parseFloat(tok[0]), parseFloat(tok[1]), parseFloat(tok[2])]);
    }

    const polygons = [];
    const nonTriPrimitives = [];
    const rawColorWords = new Set();
    let triangleCount = 0;

    for (let p = 0; p < polyCount; p++) {
      if (cursor >= lines.length) {
        throw new Error(`Unexpected EOF reading polygon ${p} in ${fileName}`);
      }
      const pLine = lines[cursor++];
      const tok = pLine.text.split(/\s+/);
      const colorWord = parseColorToken(tok[0]);
      const n = parseInt(tok[1], 10);
      const indices = [];
      for (let k = 0; k < n; k++) {
        indices.push(parseInt(tok[2 + k], 10));
      }
      rawColorWords.add(colorWord);

      const poly = {
        colorWord,
        colorToken: tok[0],
        indices,
        lineNumber: pLine.lineNumber,
      };
      polygons.push(poly);
      if (n >= 3) {
        triangleCount += n - 2;
      } else {
        nonTriPrimitives.push(poly);
      }
    }

    fileOrdinal += 1;
    blocks.push({
      name,
      fileOrdinal,
      threshold: parseThreshold(name),
      runtimeOrdinal: 0, // assigned below
      headerLine: header.lineNumber,
      vertexCount,
      polyCount,
      triangleCount,
      vertices,
      polygons,
      nonTriPrimitives,
      rawColorWords: [...rawColorWords],
    });

    if (!isMulti && cursor >= lines.length) break;
  }

  // 3. Replicate REND386 head-insertion replist ordering (descending threshold, equal inserted AT HEAD)
  const replist = [];
  for (const block of blocks) {
    let insertIdx = replist.findIndex((existing) => existing.threshold <= block.threshold);
    if (insertIdx === -1) {
      replist.push(block);
    } else {
      replist.splice(insertIdx, 0, block);
    }
  }
  replist.forEach((block, idx) => {
    block.runtimeOrdinal = idx + 1; // 1-based for userep(1..N)
  });

  // Compute unique stats across first block (or single block) for summary reporting
  return {
    fileName,
    isMulti,
    blockCount: blocks.length,
    blocks, // in physical file order (fileOrdinal = 1..N)
    replist: replist.map((b) => ({
      runtimeOrdinal: b.runtimeOrdinal,
      fileOrdinal: b.fileOrdinal,
      name: b.name,
      threshold: b.threshold,
      vertexCount: b.vertexCount,
      polyCount: b.polyCount,
      triangleCount: b.triangleCount,
    })),
    replistBlocks: replist, // in runtime userep(1..N) order
  };
}
