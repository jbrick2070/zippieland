/**
 * Clean-room VRML 2.0 parser tailored for Web3D SIGGRAPH 98 Course period originals:
 * - originals/monolith.wrl (+ Inline "floor.wrl", fire.jpg, stone2.jpg)
 * - originals/kbd.wrl (+ tone1.wav)
 *
 * Preserves exact 1998 authored semantics:
 * - Monolith: opaque start (transparency 0.0), unlit inner fire (material NULL -> KHR_materials_unlit),
 *   6 independent non-looping TimeSensors (4.0..6.5s), 18 ROUTEs.
 * - Keyboard: 13 keys (C4..C5), exact stored pitch ratios (1.0..2.0), TouchSensor release-trigger semantics.
 */

import fs from 'node:fs';
import path from 'node:path';

function tokenizeVrml(text) {
  const tokens = [];
  let i = 0;
  const n = text.length;
  while (i < n) {
    const ch = text[i];
    if (ch === '#') {
      while (i < n && text[i] !== '\n') i++;
      continue;
    }
    if (/\s|,/.test(ch)) {
      i++;
      continue;
    }
    if (ch === '{' || ch === '}' || ch === '[' || ch === ']') {
      tokens.push({ type: 'punct', value: ch });
      i++;
      continue;
    }
    if (ch === '"') {
      let s = '';
      i++;
      while (i < n && text[i] !== '"') {
        if (text[i] === '\\' && i + 1 < n) {
          s += text[i + 1];
          i += 2;
        } else {
          s += text[i++];
        }
      }
      if (text[i] === '"') i++;
      tokens.push({ type: 'string', value: s });
      continue;
    }
    let word = '';
    while (i < n && !/[\s,{}\[\]"#]/.test(text[i])) {
      word += text[i++];
    }
    tokens.push({ type: 'word', value: word });
  }
  return tokens;
}

const NODE_TYPE_HINT = /^[A-Z][A-Za-z0-9_]*$/;

export function parseVrml(text, baseDir, fileName = 'scene.wrl') {
  const tokens = tokenizeVrml(text);
  let pos = 0;
  const defs = new Map();
  const routes = [];
  const rootNodes = [];
  const inlineFiles = [];

  function peek(offset = 0) {
    return tokens[pos + offset];
  }
  function next() {
    return tokens[pos++];
  }

  function parseValue() {
    const t = peek();
    if (!t) return null;
    if (t.type === 'string') {
      return next().value;
    }
    if (t.type === 'punct' && t.value === '[') {
      next();
      const arr = [];
      while (peek() && !(peek().type === 'punct' && peek().value === ']')) {
        arr.push(parseValue());
      }
      if (peek() && peek().value === ']') next();
      return arr;
    }
    if (t.type === 'word' && (t.value === 'TRUE' || t.value === 'FALSE')) {
      return next().value === 'TRUE';
    }
    if (t.type === 'word' && t.value === 'NULL') {
      next();
      return null;
    }
    if (t.type === 'word' && t.value === 'DEF') {
      return parseNode();
    }
    if (t.type === 'word' && t.value === 'USE') {
      next();
      const refName = next()?.value;
      const target = defs.get(refName);
      return { nodeType: 'USE', useName: refName, target: target || null };
    }
    if (t.type === 'word' && NODE_TYPE_HINT.test(t.value) && peek(1)?.type === 'punct' && peek(1)?.value === '{') {
      return parseNode();
    }
    if (t.type === 'word') {
      const val = next().value;
      const num = Number(val);
      return Number.isFinite(num) && !/^[a-zA-Z]/.test(val) ? num : val;
    }
    next();
    return null;
  }

  function parseNode() {
    let defName = null;
    if (peek()?.type === 'word' && peek().value === 'DEF') {
      next();
      defName = next()?.value || null;
    }
    if (peek()?.type === 'word' && peek().value === 'USE') {
      next();
      const refName = next()?.value;
      return { nodeType: 'USE', useName: refName, target: defs.get(refName) || null };
    }
    const typeTok = next();
    const nodeType = typeTok?.value || 'Unknown';
    if (peek()?.type !== 'punct' || peek().value !== '{') {
      return { nodeType, defName, fields: {} };
    }
    next(); // consume '{'
    const fields = {};
    while (peek() && !(peek().type === 'punct' && peek().value === '}')) {
      const fieldTok = next();
      if (!fieldTok || fieldTok.type !== 'word') continue;
      if (fieldTok.value === 'ROUTE') {
        const fromSpec = next()?.value || '';
        next(); // 'TO'
        const toSpec = next()?.value || '';
        const [fromNode, fromField] = fromSpec.split('.');
        const [toNode, toField] = toSpec.split('.');
        routes.push({ fromNode, fromField, toNode, toField });
        continue;
      }
      const vals = [];
      // Gather multi-number values (SFVec3f, SFColor, SFRotation, etc.)
      while (peek()) {
        const nxt = peek();
        if (nxt.type === 'punct' && nxt.value === '}') break;
        if (nxt.type === 'punct' && nxt.value === '[') {
          vals.push(parseValue());
          break;
        }
        if (nxt.type === 'string') {
          vals.push(parseValue());
          break;
        }
        if (nxt.type === 'word') {
          if (nxt.value === 'DEF' || nxt.value === 'USE' || nxt.value === 'NULL' || nxt.value === 'TRUE' || nxt.value === 'FALSE') {
            vals.push(parseValue());
            break;
          }
          if (NODE_TYPE_HINT.test(nxt.value) && peek(1)?.value === '{') {
            vals.push(parseValue());
            break;
          }
          const num = Number(nxt.value);
          if (Number.isFinite(num)) {
            vals.push(Number(next().value));
            // Peek ahead: stop if next is a field name (non-numeric word)
            continue;
          }
          break;
        }
        break;
      }
      fields[fieldTok.value] = vals.length === 1 ? vals[0] : vals;
    }
    if (peek()?.value === '}') next();

    const node = { nodeType, defName, fields };
    if (defName) defs.set(defName, node);

    // Inline expansion
    if (nodeType === 'Inline' && fields.url && baseDir) {
      const url = Array.isArray(fields.url) ? fields.url[0] : fields.url;
      const incPath = path.join(baseDir, url);
      if (fs.existsSync(incPath)) {
        inlineFiles.push(url);
        const childParsed = parseVrml(fs.readFileSync(incPath, 'utf8'), path.dirname(incPath), url);
        node.inlinedNodes = childParsed.rootNodes;
        for (const f of childParsed.inlineFiles) inlineFiles.push(f);
      }
    }

    return node;
  }

  while (pos < tokens.length) {
    const t = peek();
    if (!t) break;
    if (t.type === 'word' && t.value === 'ROUTE') {
      next();
      const fromSpec = next()?.value || '';
      next(); // 'TO'
      const toSpec = next()?.value || '';
      const [fromNode, fromField] = fromSpec.split('.');
      const [toNode, toField] = toSpec.split('.');
      routes.push({ fromNode, fromField, toNode, toField });
      continue;
    }
    if (t.type === 'word' && (t.value === 'DEF' || t.value === 'USE' || (NODE_TYPE_HINT.test(t.value) && peek(1)?.value === '{'))) {
      rootNodes.push(parseNode());
    } else {
      next();
    }
  }

  return { fileName, rootNodes, defs, routes, inlineFiles };
}

export function resolveUse(node) {
  let cur = node;
  while (cur && cur.nodeType === 'USE') cur = cur.target;
  return cur;
}

export function toArray(v) {
  if (v === undefined || v === null) return [];
  return Array.isArray(v) ? v : [v];
}
