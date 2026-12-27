/**
 * Clean-room REND386 .FIG hierarchical figure parser.
 * Grounded in sources/rend386/rend386_core/demo4/DOC/FIGURE.DOC.
 * Preserves verbatim top-of-file copyright notices.
 */

function parseVec3(str, fallback = [0, 0, 0]) {
  const nums = String(str)
    .replace(/,/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(Number);
  return [
    Number.isFinite(nums[0]) ? nums[0] : fallback[0],
    Number.isFinite(nums[1]) ? nums[1] : fallback[1],
    Number.isFinite(nums[2]) ? nums[2] : fallback[2],
  ];
}

function parsePlgfileAttr(value) {
  const tokens = value.trim().split(/\s+/).filter(Boolean);
  const result = {
    file: tokens[0] || '',
    scale: [1, 1, 1],
    shift: [0, 0, 0],
    sort: 0,
    map: null,
  };
  let i = 1;
  while (i < tokens.length) {
    const kw = tokens[i].toLowerCase();
    if (kw === 'scale') {
      i++;
      const vals = [];
      while (i < tokens.length && vals.length < 3) {
        const parts = tokens[i].split(',').filter(Boolean);
        for (const p of parts) {
          if (vals.length < 3 && !Number.isNaN(Number(p))) vals.push(Number(p));
        }
        i++;
      }
      result.scale = [vals[0] ?? 1, vals[1] ?? 1, vals[2] ?? 1];
    } else if (kw === 'shift') {
      i++;
      const vals = [];
      while (i < tokens.length && vals.length < 3) {
        const parts = tokens[i].split(',').filter(Boolean);
        for (const p of parts) {
          if (vals.length < 3 && !Number.isNaN(Number(p))) vals.push(Number(p));
        }
        i++;
      }
      result.shift = [vals[0] ?? 0, vals[1] ?? 0, vals[2] ?? 0];
    } else if (kw === 'sort') {
      i++;
      result.sort = parseInt(tokens[i] || '0', 10) || 0;
      i++;
    } else if (kw === 'map') {
      i++;
      result.map = tokens[i] || null;
      i++;
    } else {
      i++;
    }
  }
  return result;
}

export function extractTopNotice(text) {
  const lines = text.split(/\r?\n/);
  const notice = [];
  let sawComment = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      if (sawComment) break;
      continue;
    }
    if (trimmed.startsWith('#')) {
      sawComment = true;
      notice.push(line);
    } else {
      break;
    }
  }
  return notice.join('\n');
}

export function parseFig(text, fileName = 'unknown.fig') {
  const notice = extractTopNotice(text);

  // Strip # comments while preserving braces and semicolons
  const cleaned = text
    .split(/\r?\n/)
    .map((line) => {
      const idx = line.indexOf('#');
      return idx >= 0 ? line.slice(0, idx) : line;
    })
    .join('\n');

  let pos = 0;

  function skipWs() {
    while (pos < cleaned.length && /\s/.test(cleaned[pos])) pos++;
  }

  function parseSegment() {
    skipWs();
    if (cleaned[pos] !== '{') return null;
    pos++; // consume '{'

    const seg = {
      name: '',
      plgfile: null,
      pos: [0, 0, 0],
      rot: [0, 0, 0],
      segnum: null,
      limits: {},
      children: [],
    };

    while (pos < cleaned.length) {
      skipWs();
      if (pos >= cleaned.length) break;
      if (cleaned[pos] === '}') {
        pos++;
        break;
      }
      if (cleaned[pos] === '{') {
        const child = parseSegment();
        if (child) seg.children.push(child);
        continue;
      }

      // Parse attribute up to ';' (or closing '}')
      let stmt = '';
      while (pos < cleaned.length && cleaned[pos] !== ';' && cleaned[pos] !== '}' && cleaned[pos] !== '{') {
        stmt += cleaned[pos++];
      }
      if (cleaned[pos] === ';') pos++;

      const eqIdx = stmt.indexOf('=');
      if (eqIdx === -1) continue;
      const key = stmt.slice(0, eqIdx).trim().toLowerCase();
      const val = stmt.slice(eqIdx + 1).trim();

      if (key === 'name') {
        seg.name = val;
      } else if (key === 'pos') {
        seg.pos = parseVec3(val, [0, 0, 0]);
      } else if (key === 'rot') {
        seg.rot = parseVec3(val, [0, 0, 0]);
      } else if (key === 'plgfile') {
        seg.plgfile = parsePlgfileAttr(val);
      } else if (key === 'segnum') {
        seg.segnum = parseInt(val, 10);
      } else if (/^(min|max)r?[xyz]$/.test(key)) {
        seg.limits[key] = parseFloat(val);
      }
    }

    return seg;
  }

  const roots = [];
  while (pos < cleaned.length) {
    skipWs();
    if (cleaned[pos] === '{') {
      const seg = parseSegment();
      if (seg) roots.push(seg);
    } else {
      pos++;
    }
  }

  return {
    fileName,
    notice,
    roots,
  };
}
