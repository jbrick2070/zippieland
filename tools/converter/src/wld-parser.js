/**
 * Clean-room REND386 .WLD and .ANI parser.
 *
 * Implements all audited rules from Source_Asset_Technical_Audit.md:
 * - In-place `include` expansion with active DOS `loadpath` (case-insensitive on disk).
 * - Deterministic placement IDs: `<include_instance_path>#<record_index>`.
 * - Declaration-order alias binding (latest preceding wins, case-insensitive)
 *   resolved AT PARSE TIME so duplicate aliases (`wh`, `ss`, `sw`, `bb`, `mt`)
 *   never collide or overwrite each other.
 * - `hither10` raw literal preserved with documented normalized intent.
 * - Separate PLG `geometryScale` vs parent `transform`.
 * - Full VR386 animation track & verb parser (8 SCUBA verbs + Figures + Car Ride).
 *
 * Zero code copied from devel5 or AVRIL.
 */

import fs from 'node:fs';
import path from 'node:path';
import { parseFig } from './fig-parser.js';

function stripComment(line) {
  const idx = line.indexOf('#');
  return (idx >= 0 ? line.slice(0, idx) : line).trim();
}

function normalizeDosPath(p) {
  return String(p).replace(/\\/g, '/').replace(/\/+/g, '/').replace(/^\/+/, '').replace(/\/+$/, '');
}

/**
 * Case-insensitive file resolver relative to baseDir.
 */
export function resolveCaseInsensitive(baseDir, relPath) {
  const norm = normalizeDosPath(relPath);
  if (!norm) return null;
  const parts = norm.split('/').filter(Boolean);
  let cur = baseDir;
  for (const part of parts) {
    if (!fs.existsSync(cur) || !fs.statSync(cur).isDirectory()) return null;
    const targetLower = part.toLowerCase();
    const entries = fs.readdirSync(cur);
    const match = entries.find((e) => e.toLowerCase() === targetLower);
    if (!match) return null;
    cur = path.join(cur, match);
  }
  return fs.existsSync(cur) && fs.statSync(cur).isFile() ? cur : null;
}

/**
 * Tokenize a WLD record line keeping `=` tokens clean even with optional spaces.
 * E.g. "frame = flrbrd .01,.01,.01" -> ["frame=flrbrd", ".01,.01,.01"]
 */
function tokenizeWldArgs(str) {
  const raw = str.trim().replace(/\s*=\s*/g, '=');
  return raw.split(/\s+/).filter(Boolean);
}

/**
 * Pull N numbers from token array starting at cursor, handling:
 * - "1,2,3"
 * - "1,2, 3" (space after comma)
 * - "48000,-30000 47000" (missing comma)
 */
function consumeVec(tokens, cursor, count, defaultVal = 0) {
  const values = [];
  let i = cursor;
  while (i < tokens.length && values.length < count) {
    const t = tokens[i];
    if (t === '.') break;
    // Split on comma keeping non-empty parts
    const parts = t.split(',').filter((p) => p.length > 0);
    let consumedAny = false;
    let allNumeric = parts.length > 0;
    for (const p of parts) {
      const n = Number(p);
      if (!Number.isFinite(n)) {
        allNumeric = false;
        break;
      }
    }
    if (!allNumeric) break;
    for (const p of parts) {
      if (values.length < count) {
        values.push(Number(p));
        consumedAny = true;
      }
    }
    if (consumedAny) i++;
    else break;
  }
  while (values.length < count) values.push(defaultVal);
  return { values, next: i };
}

function parseArgValue(tok) {
  const t = String(tok ?? '').trim();
  if (!t || t.toLowerCase() === 'x') return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : t;
}

function splitAnimArgs(argStr) {
  // Replace commas with spaces, preserve empty double-comma as 'x'
  const normalized = argStr
    .replace(/,\s*,/g, ',x,')
    .replace(/^\s*,/, 'x,')
    .replace(/,\s*$/, ',x')
    .replace(/,/g, ' ')
    .trim();
  if (!normalized) return [];
  return normalized.split(/\s+/).map(parseArgValue);
}

function parseBranchArm(armStr) {
  const s = String(armStr ?? '').trim();
  if (!s) return [];
  const actions = [];
  const tokens = s.replace(/\s*=\s*/g, '=').split(/\s+/).filter(Boolean);
  for (const tok of tokens) {
    const lower = tok.toLowerCase();
    if (lower === 'exit') {
      actions.push({ type: 'exit' });
    } else if (lower.startsWith('state=')) {
      actions.push({ type: 'setState', state: tok.slice(6).toLowerCase() });
    } else if (tok.includes('=')) {
      const eq = tok.indexOf('=');
      const name = tok.slice(0, eq).toLowerCase();
      const valRaw = tok.slice(eq + 1);
      const valNum = Number(valRaw);
      actions.push({ type: 'setVar', name, value: Number.isFinite(valNum) ? valNum : valRaw });
    } else {
      actions.push({ type: 'raw', value: tok });
    }
  }
  return actions;
}

function extractBracketArms(rest) {
  const arms = [];
  let i = 0;
  while (i < rest.length) {
    const open = rest.indexOf('[', i);
    if (open === -1) break;
    const close = rest.indexOf(']', open + 1);
    if (close === -1) break;
    arms.push(parseBranchArm(rest.slice(open + 1, close)));
    i = close + 1;
  }
  return arms;
}

/**
 * Parse a single `do ...` or `if (...) set [...]` instruction line.
 */
function parseAnimationLine(line, lineNumber, sourceFile, lookupAlias) {
  const trimmed = line.trim();
  const lower = trimmed.toLowerCase();

  // `if (var=val) set [actions]`
  const ifMatch = /^if\s*\(([^)]*)\)\s*set\s*(.*)$/i.exec(trimmed);
  if (ifMatch) {
    const condStr = ifMatch[1].trim();
    const condParts = condStr.split(/\s*(=|!=|<=|>=|<|>)\s*/);
    const varName = (condParts[0] || '').toLowerCase();
    const op = condParts[1] || '=';
    const rhsRaw = condParts[2] ?? '';
    const rhsNum = Number(rhsRaw);
    const arms = extractBracketArms(ifMatch[2]);
    return {
      kind: 'if',
      verb: 'if',
      condition: { variable: varName, op, value: Number.isFinite(rhsNum) ? rhsNum : rhsRaw },
      thenActions: arms[0] || [],
      elseActions: arms[1] || [],
      lineNumber,
      sourceFile,
      raw: trimmed,
    };
  }

  if (!lower.startsWith('do ')) return null;
  const body = trimmed.slice(3).trim();

  // `do set [p=1 state=a]`
  const setMatch = /^set\s*(\[.*)$/i.exec(body);
  if (setMatch) {
    const arms = extractBracketArms(setMatch[1]);
    return {
      kind: 'set',
      verb: 'set',
      thenActions: arms[0] || [],
      lineNumber,
      sourceFile,
      raw: trimmed,
    };
  }

  // `do poptext(.5) Select the Ignition Key to Start`
  const popMatch = /^poptext\s*\(([^)]*)\)\s*(.*)$/i.exec(body);
  if (popMatch) {
    const dur = parseFloat(popMatch[1].trim()) || 0;
    return {
      kind: 'do',
      verb: 'poptext',
      targetAlias: null,
      targetPlacementId: null,
      duration: dur,
      text: popMatch[2].trim(),
      args: [dur],
      arms: [],
      lineNumber,
      sourceFile,
      raw: trimmed,
    };
  }

  // Generic: `do [target =] verb (args) [arm1] [arm2]`
  const genericMatch = /^(?:([a-z0-9_.]+)\s*=\s*)?([a-z0-9_]+)\s*\(([^)]*)\)(.*)$/i.exec(body);
  if (!genericMatch) {
    return {
      kind: 'unknown',
      verb: 'unknown',
      lineNumber,
      sourceFile,
      raw: trimmed,
    };
  }

  const targetAlias = genericMatch[1] ? genericMatch[1].toLowerCase() : null;
  const verb = genericMatch[2].toLowerCase();
  const args = splitAnimArgs(genericMatch[3]);
  const arms = extractBracketArms(genericMatch[4]);

  let targetPlacementId = null;
  if (targetAlias) {
    const resolved = lookupAlias(targetAlias);
    targetPlacementId = resolved ? resolved.id : null;
  }

  return {
    kind: 'do',
    verb,
    targetAlias,
    targetPlacementId,
    args,
    arms,
    lineNumber,
    sourceFile,
    raw: trimmed,
  };
}

export function parseWld(rootDir, entryRelPath, options = {}) {
  const { explicitParentAliases = {} } = options;

  let loadpath = '';
  let worldScale = 0.001; // REND386 default: 1 mm per unit -> 0.001 m/unit
  const cameras = [];
  const lights = [];
  const splits = [];
  const titles = [];
  const globals = {
    version: null,
    hither: null,
    hitherRaw: null,
    yon: null,
    ambient: 76,
    stepsize: null,
    anglestep: null,
    groundcolor: null,
    skycolor: null,
    options: [],
  };
  const diagnostics = [];
  const uncertaintyLog = [];
  const sourceFiles = [];
  const placements = [];
  const placementById = new Map();
  const segments = [];
  const figures = [];
  const polyobjs = [];
  const animations = [];
  const referencedPlgs = new Set();
  const referencedFigs = new Set();
  const referencedAnis = new Set();
  const figNotices = [];
  const aliasCollisions = new Map(); // alias -> list of placement IDs in declaration order
  const aliasStack = []; // prepended (latest preceding wins)
  const surfaceDefs = new Map(); // nameLower -> numeric color word
  const surfaceMaps = new Map(); // mapNameLower -> Map<index, colorWord>
  let currentSurfaceMapName = null;

  const includeCounters = new Map();
  let recordCounter = 0;

  function registerAlias(alias, entry) {
    if (!alias) return;
    const key = alias.toLowerCase();
    // Prepend so head search finds latest preceding declaration (matches REND386 v5 behavior)
    aliasStack.unshift({ alias: key, entry });
    if (!aliasCollisions.has(key)) aliasCollisions.set(key, []);
    aliasCollisions.get(key).push({
      id: entry.id,
      kind: entry.kind,
      file: entry.plgFile || entry.figFile || entry.kind,
      sourceFile: entry.sourceFile,
      lineNumber: entry.lineNumber,
    });
  }

  function lookupAlias(alias) {
    if (!alias) return null;
    const key = alias.toLowerCase();
    for (const item of aliasStack) {
      if (item.alias === key) return item.entry;
    }
    if (explicitParentAliases[key]) {
      const mapped = explicitParentAliases[key].toLowerCase();
      for (const item of aliasStack) {
        if (item.alias === mapped) return item.entry;
      }
    }
    return null;
  }

  function resolveAssetFile(name) {
    const norm = normalizeDosPath(name);
    if (norm.includes('/')) {
      return resolveCaseInsensitive(rootDir, norm);
    }
    if (loadpath) {
      const inLoad = resolveCaseInsensitive(rootDir, `${loadpath}/${norm}`);
      if (inLoad) return inLoad;
    }
    return resolveCaseInsensitive(rootDir, norm);
  }

  function mountFigSegment(seg, parentPlacementId, figAlias, figFile, sourceFile, lineNumber, depth = 0, usedSiblingNames = new Set(), childIdx = 0) {
    const rawSegName = (seg.name || '').trim();
    let baseName = rawSegName || `seg${seg.segnum ?? childIdx}`;
    let normKey = baseName.toLowerCase();
    if (usedSiblingNames.has(normKey)) {
      baseName = `${baseName}_${seg.segnum ?? childIdx}`;
      normKey = baseName.toLowerCase();
    }
    usedSiblingNames.add(normKey);

    const dottedAlias = `${figAlias.toLowerCase()}.${normKey}`;
    const placementId = `${parentPlacementId}.${baseName}`;

    let resolvedPlgPath = null;
    let plgRelPath = null;
    if (seg.plgfile && seg.plgfile.file) {
      resolvedPlgPath = resolveAssetFile(seg.plgfile.file);
      if (resolvedPlgPath) {
        plgRelPath = path.relative(rootDir, resolvedPlgPath).replace(/\\/g, '/');
        referencedPlgs.add(plgRelPath);
      } else {
        diagnostics.push({
          severity: 'warning',
          code: 'missing_fig_plg',
          message: `Missing PLG "${seg.plgfile.file}" in ${figFile} (loadpath="${loadpath}")`,
          sourceFile,
          lineNumber,
        });
      }
    }

    const entry = {
      id: placementId,
      recordIndex: ++recordCounter,
      kind: 'fig_segment',
      alias: dottedAlias,
      segmentName: baseName,
      figAlias,
      figFile,
      segnum: seg.segnum,
      limits: seg.limits,
      plgFile: plgRelPath,
      geometryScale: seg.plgfile ? seg.plgfile.scale : [1, 1, 1],
      geometryShift: seg.plgfile ? seg.plgfile.shift : [0, 0, 0],
      sort: seg.plgfile ? seg.plgfile.sort : 0,
      map: seg.plgfile ? seg.plgfile.map : null,
      transform: {
        posRaw: seg.pos,
        rotDegRaw: seg.rot,
      },
      parentId: parentPlacementId,
      parentAlias: parentPlacementId,
      depth,
      sourceFile,
      lineNumber,
    };

    placements.push(entry);
    placementById.set(entry.id, entry);
    registerAlias(dottedAlias, entry);

    const childNames = new Set();
    for (let ci = 0; ci < seg.children.length; ci++) {
      mountFigSegment(seg.children[ci], placementId, figAlias, figFile, sourceFile, lineNumber, depth + 1, childNames, ci);
    }
  }

  let currentAnimation = null;
  let currentState = null;

  function flushAnimation() {
    if (currentAnimation) {
      currentAnimation.trackIndex = animations.length;
      animations.push(currentAnimation);
      currentAnimation = null;
      currentState = null;
    }
  }

  function processFile(absPath, instancePath) {
    const relPath = path.relative(rootDir, absPath).replace(/\\/g, '/');
    sourceFiles.push({ relPath, instancePath });
    const rawText = fs.readFileSync(absPath, 'utf8');
    const lines = rawText.split(/\r?\n/);

    let localRecord = 0;

    for (let li = 0; li < lines.length; li++) {
      const lineNumber = li + 1;
      const clean = stripComment(lines[li]);
      if (!clean) continue;

      const kwMatch = /^([a-z0-9_]+)\b(.*)$/i.exec(clean);
      if (!kwMatch) continue;
      const kw = kwMatch[1].toLowerCase();
      const rest = kwMatch[2].trim();

      // Detect `hither10` typo (missing whitespace)
      if (kw === 'hither10' || /^hither\d+$/.test(kw)) {
        const val = parseInt(kw.slice(6), 10);
        globals.hitherRaw = kw;
        globals.hither = Number.isFinite(val) ? val : 10;
        diagnostics.push({
          severity: 'info',
          code: 'hither_missing_whitespace',
          message: `Raw literal "${kw}" preserved; normalized editorial intent is "hither ${globals.hither}".`,
          sourceFile: relPath,
          lineNumber,
        });
        uncertaintyLog.push({
          id: `hither_typo_${relPath}_${lineNumber}`,
          claim: 'RECONSTRUCTED',
          topic: 'hither10 directive',
          rawLiteral: kw,
          observedEngineBehavior: 'Ignored by REND386 v5 exact-token dispatcher',
          normalizedIntent: `hither ${globals.hither}`,
          sourceFile: relPath,
          lineNumber,
        });
        continue;
      }

      // Animation block keywords
      if (kw === 'animation') {
        flushAnimation();
        const rate = parseFloat(rest) || 1;
        const periodTicks = Math.max(1, Math.round(180 / rate));
        currentAnimation = {
          id: `${instancePath}#anim_${++localRecord}`,
          rate,
          periodTicks,
          periodSeconds: periodTicks / 180,
          sourceFile: relPath,
          includeInstancePath: instancePath,
          lineNumber,
          states: [],
          initialState: null,
        };
        currentState = null;
        continue;
      }

      if (kw === 'state' && currentAnimation) {
        const stateName = rest.split(/\s+/)[0].toLowerCase();
        currentState = {
          name: stateName,
          instructions: [],
          lineNumber,
        };
        currentAnimation.states.push(currentState);
        if (!currentAnimation.initialState) currentAnimation.initialState = stateName;
        continue;
      }

      if ((kw === 'do' || kw === 'if') && currentAnimation && currentState) {
        const inst = parseAnimationLine(clean, lineNumber, relPath, lookupAlias);
        if (inst) {
          currentState.instructions.push(inst);
        }
        continue;
      }

      // Outside animation directives flush any open animation
      if (currentAnimation) {
        flushAnimation();
      }

      if (kw === 'version') {
        globals.version = parseFloat(rest) || rest;
      } else if (kw === 'loadpath') {
        loadpath = normalizeDosPath(rest);
      } else if (kw === 'worldscale') {
        const ws = parseFloat(rest);
        if (Number.isFinite(ws) && ws > 0) worldScale = ws * 0.001; // mm/unit -> m/unit
      } else if (kw === 'hither') {
        globals.hitherRaw = clean;
        globals.hither = parseFloat(rest);
      } else if (kw === 'yon') {
        globals.yon = parseFloat(rest);
      } else if (kw === 'ambient') {
        globals.ambient = parseFloat(rest);
      } else if (kw === 'stepsize') {
        globals.stepsize = parseFloat(rest);
      } else if (kw === 'anglestep' || kw === 'anglesize') {
        globals.anglestep = parseFloat(rest);
      } else if (kw === 'groundcolor') {
        globals.groundcolor = rest.split(/\s+/)[0];
      } else if (kw === 'skycolor') {
        globals.skycolor = rest.split(/\s+/)[0];
      } else if (kw === 'options') {
        globals.options.push(rest);
      } else if (kw === 'title') {
        titles.push(rest);
      } else if (kw === 'light') {
        const toks = tokenizeWldArgs(rest);
        const p = consumeVec(toks, 0, 3, 0);
        lights.push({ posRaw: p.values, flags: toks[p.next] ?? '0', sourceFile: relPath, lineNumber });
      } else if (kw === 'camera') {
        const toks = tokenizeWldArgs(rest);
        const id = parseInt(toks[0], 10);
        const p = consumeVec(toks, 1, 3, 0);
        const r = consumeVec(toks, p.next, 3, 0);
        const zoom = Number(toks[r.next]) || 1;
        cameras.push({ id, posRaw: p.values, rotDegRaw: r.values, zoom, sourceFile: relPath, lineNumber });
      } else if (kw === 'split') {
        const toks = tokenizeWldArgs(rest);
        const p = consumeVec(toks, 0, 3, 0);
        const n = consumeVec(toks, p.next, 3, 0);
        splits.push({ pointRaw: p.values, normalRaw: n.values, sourceFile: relPath, lineNumber });
      } else if (kw === 'include') {
        const incName = rest.split(/\s+/)[0];
        const incPath = resolveAssetFile(incName);
        if (!incPath) {
          diagnostics.push({
            severity: 'error',
            code: 'missing_include',
            message: `Cannot resolve include "${incName}" (loadpath="${loadpath}")`,
            sourceFile: relPath,
            lineNumber,
          });
          continue;
        }
        const incRel = path.relative(rootDir, incPath).replace(/\\/g, '/');
        if (incRel.toLowerCase().endsWith('.ani')) referencedAnis.add(incRel);
        const countKey = `${instancePath}>${normalizeDosPath(incName).toLowerCase()}`;
        const occ = (includeCounters.get(countKey) || 0) + 1;
        includeCounters.set(countKey, occ);
        const childInstancePath = `${instancePath}>${normalizeDosPath(incName).toLowerCase()}@${occ}`;
        processFile(incPath, childInstancePath);
      } else if (kw === 'segment') {
        const toks = tokenizeWldArgs(rest);
        const namePart = toks[0] || '';
        const eq = namePart.indexOf('=');
        const alias = eq >= 0 ? namePart.slice(0, eq).toLowerCase() : null;
        const parentName = eq >= 0 ? namePart.slice(eq + 1) : 'world';
        const p = consumeVec(toks, 1, 3, 0);
        const r = consumeVec(toks, p.next, 3, 0);
        const placementId = `${instancePath}#${++localRecord}`;
        let parentId = null;
        if (parentName && parentName.toLowerCase() !== 'world' && parentName.toLowerCase() !== 'fixed' && parentName !== '.') {
          const parentEntry = lookupAlias(parentName);
          parentId = parentEntry ? parentEntry.id : null;
        }
        const entry = {
          id: placementId,
          recordIndex: ++recordCounter,
          kind: 'segment',
          alias,
          plgFile: null,
          geometryScale: [1, 1, 1],
          geometryShift: [0, 0, 0],
          transform: {
            posRaw: p.values,
            rotDegRaw: r.values,
          },
          parentId,
          parentAlias: parentName,
          sourceFile: relPath,
          includeInstancePath: instancePath,
          lineNumber,
        };
        placements.push(entry);
        placementById.set(entry.id, entry);
        segments.push(entry);
        if (alias) registerAlias(alias, entry);
      } else if (kw === 'object') {
        const toks = tokenizeWldArgs(rest);
        const namePart = toks[0] || '';
        const eq = namePart.indexOf('=');
        const alias = eq >= 0 ? namePart.slice(0, eq).toLowerCase() : null;
        const rawPlgName = eq >= 0 ? namePart.slice(eq + 1) : namePart;
        const plgFileName = rawPlgName.toLowerCase().endsWith('.plg') ? rawPlgName : `${rawPlgName}.plg`;

        const s = consumeVec(toks, 1, 3, 1);
        const r = consumeVec(toks, s.next, 3, 0);
        const t = consumeVec(toks, r.next, 3, 0);
        const depthType = toks[t.next] !== undefined ? Number(toks[t.next]) : 0;
        const mappings = toks[t.next + 1] !== undefined ? toks[t.next + 1] : '.';
        const parentAlias = toks[t.next + 2] !== undefined ? toks[t.next + 2] : null;

        let parentId = null;
        let isFixed = false;
        if (parentAlias && parentAlias.toLowerCase() === 'fixed') {
          isFixed = true;
        } else if (parentAlias && parentAlias !== '.') {
          const parentEntry = lookupAlias(parentAlias);
          if (parentEntry) {
            parentId = parentEntry.id;
            if (parentAlias.toLowerCase() in explicitParentAliases) {
              uncertaintyLog.push({
                id: `alias_fix_${relPath}_${lineNumber}`,
                claim: 'RECONSTRUCTED',
                topic: 'parent alias spelling',
                rawLiteral: parentAlias,
                normalizedIntent: explicitParentAliases[parentAlias.toLowerCase()],
                sourceFile: relPath,
                lineNumber,
              });
            }
          } else {
            diagnostics.push({
              severity: 'warning',
              code: 'unresolved_parent',
              message: `Unresolved parent "${parentAlias}" for object "${rawPlgName}"`,
              sourceFile: relPath,
              lineNumber,
            });
          }
        }

        const resolvedPlgPath = resolveAssetFile(plgFileName);
        let plgRelPath = null;
        if (resolvedPlgPath) {
          plgRelPath = path.relative(rootDir, resolvedPlgPath).replace(/\\/g, '/');
          referencedPlgs.add(plgRelPath);
        } else {
          diagnostics.push({
            severity: 'error',
            code: 'missing_plg',
            message: `Missing PLG "${plgFileName}" (loadpath="${loadpath}")`,
            sourceFile: relPath,
            lineNumber,
          });
        }

        const placementId = `${instancePath}#${++localRecord}`;
        const entry = {
          id: placementId,
          recordIndex: ++recordCounter,
          kind: 'object',
          alias,
          rawPlgName,
          plgFile: plgRelPath,
          // Geometry scale is strictly separate from parent motion segment transform!
          geometryScale: s.values,
          geometryShift: [0, 0, 0],
          transform: {
            posRaw: t.values,
            rotDegRaw: r.values,
          },
          depthType: Number.isFinite(depthType) ? depthType : 0,
          mappings,
          parentId,
          parentAlias,
          isFixed,
          sourceFile: relPath,
          includeInstancePath: instancePath,
          lineNumber,
        };
        placements.push(entry);
        placementById.set(entry.id, entry);
        if (alias) registerAlias(alias, entry);
      } else if (kw === 'figure') {
        const toks = tokenizeWldArgs(rest);
        const namePart = toks[0] || '';
        const eq = namePart.indexOf('=');
        const alias = eq >= 0 ? namePart.slice(0, eq).toLowerCase() : null;
        const rawFigName = eq >= 0 ? namePart.slice(eq + 1) : namePart;
        const figFileName = rawFigName.toLowerCase().endsWith('.fig') ? rawFigName : `${rawFigName}.fig`;

        const s = consumeVec(toks, 1, 3, 1);
        const r = consumeVec(toks, s.next, 3, 0);
        const t = consumeVec(toks, r.next, 3, 0);
        const parentAlias = toks[t.next] !== undefined ? toks[t.next] : null;
        let parentId = null;
        if (parentAlias && parentAlias !== '.' && parentAlias.toLowerCase() !== 'fixed') {
          const pe = lookupAlias(parentAlias);
          parentId = pe ? pe.id : null;
        }

        const resolvedFigPath = resolveAssetFile(figFileName);
        if (!resolvedFigPath) {
          diagnostics.push({
            severity: 'error',
            code: 'missing_fig',
            message: `Missing FIG "${figFileName}" (loadpath="${loadpath}")`,
            sourceFile: relPath,
            lineNumber,
          });
          continue;
        }
        const figRelPath = path.relative(rootDir, resolvedFigPath).replace(/\\/g, '/');
        referencedFigs.add(figRelPath);

        const figText = fs.readFileSync(resolvedFigPath, 'utf8');
        const parsedFig = parseFig(figText, figRelPath);
        if (parsedFig.notice) {
          figNotices.push({ file: figRelPath, notice: parsedFig.notice });
        }

        const placementId = `${instancePath}#${++localRecord}`;
        const rootEntry = {
          id: placementId,
          recordIndex: ++recordCounter,
          kind: 'figure',
          alias,
          figFile: figRelPath,
          geometryScale: s.values,
          geometryShift: [0, 0, 0],
          transform: {
            posRaw: t.values,
            rotDegRaw: r.values,
          },
          parentId,
          parentAlias,
          sourceFile: relPath,
          includeInstancePath: instancePath,
          lineNumber,
        };
        placements.push(rootEntry);
        placementById.set(rootEntry.id, rootEntry);
        figures.push({
          id: placementId,
          alias,
          figFile: figRelPath,
          sourceFile: relPath,
          lineNumber,
          noticePreserved: Boolean(parsedFig.notice),
        });
        if (alias) registerAlias(alias, rootEntry);

        for (const figRoot of parsedFig.roots) {
          mountFigSegment(figRoot, placementId, alias || rawFigName, figRelPath, relPath, lineNumber, 1);
        }
      } else if (kw === 'surfacedef') {
        const toks = rest.split(/\s+/).filter(Boolean);
        if (toks.length >= 2) {
          const defName = toks[0].toLowerCase();
          const valRaw = toks[1];
          const val = /^0x/i.test(valRaw) ? parseInt(valRaw, 16) : parseInt(valRaw, 10);
          if (Number.isFinite(val)) surfaceDefs.set(defName, val);
        }
      } else if (kw === 'surfacemap') {
        const name = rest.split(/\s+/)[0]?.toLowerCase();
        if (name) {
          currentSurfaceMapName = name;
          if (!surfaceMaps.has(name)) surfaceMaps.set(name, new Map());
        }
      } else if (kw === 'surface' && currentSurfaceMapName) {
        const toks = rest.split(/\s+/).filter(Boolean);
        if (toks.length >= 2) {
          const idx = parseInt(toks[0], 10);
          const defOrVal = toks[1].toLowerCase();
          let colorWord = surfaceDefs.get(defOrVal);
          if (colorWord === undefined) {
            colorWord = /^0x/i.test(defOrVal) ? parseInt(defOrVal, 16) : parseInt(defOrVal, 10);
          }
          if (Number.isFinite(idx) && Number.isFinite(colorWord)) {
            surfaceMaps.get(currentSurfaceMapName).set(idx, colorWord);
          }
        }
      } else if (kw === 'start') {
        const toks = tokenizeWldArgs(rest);
        const p = consumeVec(toks, 0, 3, 0);
        const r = consumeVec(toks, p.next, 3, 0);
        const zoom = Number(toks[r.next]) || 1;
        cameras.push({ id: cameras.length + 1, posRaw: p.values, rotDegRaw: r.values, zoom, sourceFile: relPath, lineNumber });
      } else if (kw === 'task') {
        // E.g. `task sculspin 25 c6;0,-15,0` -> continuous step animation track
        const toks = rest.split(/\s+/).filter(Boolean);
        const taskType = toks[0]?.toLowerCase();
        const rate = parseFloat(toks[1]) || 10;
        const spec = toks[2] || '';
        if (taskType === 'sculspin' && spec.includes(';')) {
          const [tAlias, rotStr] = spec.split(';');
          const rotVals = rotStr.split(',').map((n) => parseFloat(n) || 0);
          const resolved = lookupAlias(tAlias.toLowerCase());
          if (resolved) {
            const periodTicks = Math.max(1, Math.round(180 / rate));
            animations.push({
              id: `${instancePath}#task_${++localRecord}`,
              rate,
              periodTicks,
              periodSeconds: periodTicks / 180,
              sourceFile: relPath,
              includeInstancePath: instancePath,
              lineNumber,
              trackIndex: animations.length,
              initialState: 'spin',
              states: [
                {
                  name: 'spin',
                  lineNumber,
                  instructions: [
                    {
                      kind: 'do',
                      verb: 'step',
                      targetAlias: tAlias.toLowerCase(),
                      targetPlacementId: resolved.id,
                      args: [null, null, null, (rotVals[0] || 0) * 4, (rotVals[1] || 0) * 4, (rotVals[2] || 0) * 4],
                      arms: [],
                      lineNumber,
                      sourceFile: relPath,
                      raw: clean,
                    },
                  ],
                },
              ],
            });
          } else {
            diagnostics.push({
              severity: 'warning',
              code: 'unresolved_task_target',
              message: `Unresolved task target "${tAlias}"`,
              sourceFile: relPath,
              lineNumber,
            });
          }
        }
      } else if (kw === 'polyobj' || kw === 'polyobj2') {
        const toks = tokenizeWldArgs(rest);
        const npts = parseInt(toks[0], 10);
        const surfTok = toks[1] || '0x1fff';
        const resolveSurf = (s) => {
          const key = s.toLowerCase();
          if (surfaceDefs.has(key)) return `0x${surfaceDefs.get(key).toString(16)}`;
          return s;
        };
        const surfParts = surfTok.split(',').map(resolveSurf);
        const surf1 = surfParts[0];
        const surf2 = kw === 'polyobj2' ? (surfParts[1] || surfParts[0]) : null;
        const coords = [];
        let cursor = 2;
        for (let i = 0; i < npts; i++) {
          const v = consumeVec(toks, cursor, 3, 0);
          coords.push(v.values);
          cursor = v.next;
        }
        const placementId = `${instancePath}#${++localRecord}`;
        polyobjs.push({
          id: placementId,
          kind: kw,
          npts,
          surfaces: surf2 ? [surf1, surf2] : [surf1],
          verticesRaw: coords,
          sourceFile: relPath,
          includeInstancePath: instancePath,
          lineNumber,
        });
      }
    }
  }

  const entryAbs = resolveCaseInsensitive(rootDir, entryRelPath);
  if (!entryAbs) {
    throw new Error(`Cannot locate entry WLD "${entryRelPath}" under "${rootDir}"`);
  }
  processFile(entryAbs, path.basename(entryAbs));
  flushAnimation();

  // Summarize duplicate alias collisions (>1 declaration)
  const duplicateAliases = {};
  for (const [alias, list] of aliasCollisions.entries()) {
    if (list.length > 1) {
      duplicateAliases[alias] = list;
    }
  }

  return {
    rootDir,
    entryFile: path.relative(rootDir, entryAbs).replace(/\\/g, '/'),
    worldScale,
    globals,
    titles,
    cameras,
    lights,
    splits,
    placements,
    segments,
    figures,
    polyobjs,
    animations,
    referencedPlgs: [...referencedPlgs].sort(),
    referencedFigs: [...referencedFigs].sort(),
    referencedAnis: [...referencedAnis].sort(),
    figNotices,
    duplicateAliases,
    surfaceDefs: Object.fromEntries([...surfaceDefs.entries()].map(([k, v]) => [k, `0x${v.toString(16)}`])),
    surfaceMaps,
    sourceFiles,
    diagnostics,
    uncertaintyLog,
  };
}
