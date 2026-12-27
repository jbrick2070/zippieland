/**
 * Clean-room coordinate conversion, quaternion math, winding, and triangulation.
 *
 * REND386 basis (COORDS.DOC): left-handed, Y-up, +Z into screen, degrees.
 * Canonical basis (glTF 2.0 / Three.js): right-handed, Y-up, +Z out of screen, meters.
 * Basis change matrix S = diag(1, 1, -1).
 */

const DEG2RAD = Math.PI / 180;

export function cleanZero(n) {
  return Object.is(n, -0) || Math.abs(n) < 1e-12 ? 0 : n;
}

export function lhPosToRh(pos, worldScale = 0.001) {
  return [
    cleanZero(pos[0] * worldScale),
    cleanZero(pos[1] * worldScale),
    cleanZero(-pos[2] * worldScale),
  ];
}

export function quatFromAxisAngle(ax, ay, az, rad) {
  const half = rad * 0.5;
  const s = Math.sin(half);
  return [cleanZero(ax * s), cleanZero(ay * s), cleanZero(az * s), cleanZero(Math.cos(half))];
}

export function quatMul(a, b) {
  const [ax, ay, az, aw] = a;
  const [bx, by, bz, bw] = b;
  return [
    cleanZero(aw * bx + ax * bw + ay * bz - az * by),
    cleanZero(aw * by - ax * bz + ay * bw + az * bx),
    cleanZero(aw * bz + ax * by - ay * bx + az * bw),
    cleanZero(aw * bw - ax * bx - ay * by - az * bz),
  ];
}

export function quatNormalize(q) {
  const len = Math.hypot(q[0], q[1], q[2], q[3]);
  if (len < 1e-12) return [0, 0, 0, 1];
  return [cleanZero(q[0] / len), cleanZero(q[1] / len), cleanZero(q[2] / len), cleanZero(q[3] / len)];
}

/**
 * Convert REND386 v5 LH rotation (rx, ry, rz in degrees, order RYXZ)
 * conjugated by S = diag(1, 1, -1) into canonical RH unit quaternion [x, y, z, w].
 *
 * LH(+rx) -> RH(-rx), LH(+ry) -> RH(-ry), LH(+rz) -> RH(+rz)
 * Matrix order: R_y(-ry) * R_x(-rx) * R_z(+rz)
 */
export function lhRotToRhQuat(rxDeg, ryDeg, rzDeg) {
  const qy = quatFromAxisAngle(0, 1, 0, -ryDeg * DEG2RAD);
  const qx = quatFromAxisAngle(1, 0, 0, -rxDeg * DEG2RAD);
  const qz = quatFromAxisAngle(0, 0, 1, rzDeg * DEG2RAD);
  return quatNormalize(quatMul(quatMul(qy, qx), qz));
}

export function sub3(a, b) {
  return [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
}

export function cross3(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}

export function dot3(a, b) {
  return a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
}

export function normalize3(v) {
  const len = Math.hypot(v[0], v[1], v[2]);
  if (len < 1e-12) return [0, 1, 0];
  return [cleanZero(v[0] / len), cleanZero(v[1] / len), cleanZero(v[2] / len)];
}

/**
 * Newell normal for an arbitrary planar/near-planar 3D polygon.
 */
export function computeNewellNormal(pts) {
  let nx = 0, ny = 0, nz = 0;
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    nx += (a[1] - b[1]) * (a[2] + b[2]);
    ny += (a[2] - b[2]) * (a[0] + b[0]);
    nz += (a[0] - b[0]) * (a[1] + b[1]);
  }
  const len = Math.hypot(nx, ny, nz);
  if (len < 1e-12) return null;
  return [nx / len, ny / len, nz / len];
}

function orient2d(a, b, c) {
  return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
}

function pointInTri2d(p, a, b, c) {
  const eps = 1e-9;
  const d1 = orient2d(a, b, p);
  const d2 = orient2d(b, c, p);
  const d3 = orient2d(c, a, p);
  return d1 >= -eps && d2 >= -eps && d3 >= -eps;
}

/**
 * Triangulate a 3D polygon given vertex positions (already in target RH space).
 * Returns array of [i0, i1, i2] index triplets preserving input winding.
 * Handles convex polygons and concave n-gons via 2D projected ear clipping,
 * with a clean fan fallback for collinear/degenerate polygons.
 */
export function triangulatePolygon(verts, indices) {
  const n = indices.length;
  if (n < 3) return [];
  if (n === 3) return [[indices[0], indices[1], indices[2]]];

  const pts = indices.map((idx) => verts[idx]);
  const normal = computeNewellNormal(pts);
  if (!normal) {
    // Degenerate/zero-area polygon fallback
    const out = [];
    for (let i = 1; i < n - 1; i++) out.push([indices[0], indices[i], indices[i + 1]]);
    return out;
  }

  // Pick dominant axis for stable 2D projection
  const ax = Math.abs(normal[0]);
  const ay = Math.abs(normal[1]);
  const az = Math.abs(normal[2]);
  let uIdx = 0, vIdx = 1, flipSign = normal[2] < 0;
  if (ax >= ay && ax >= az) {
    uIdx = 1; vIdx = 2; flipSign = normal[0] < 0;
  } else if (ay >= ax && ay >= az) {
    uIdx = 2; vIdx = 0; flipSign = normal[1] < 0;
  }

  const pts2 = pts.map((p) => (flipSign ? [p[vIdx], p[uIdx]] : [p[uIdx], p[vIdx]]));

  // Ensure positive signed area in 2D for ear-clipping math
  let area2 = 0;
  for (let i = 0; i < n; i++) {
    const a = pts2[i];
    const b = pts2[(i + 1) % n];
    area2 += a[0] * b[1] - b[0] * a[1];
  }
  const work = indices.map((origIdx, localIdx) => ({ origIdx, p: pts2[localIdx] }));
  const isReversedForEar = area2 < 0;
  if (isReversedForEar) work.reverse();

  const tris = [];
  let guard = 0;
  const maxIter = n * n * 2 + 10;

  while (work.length > 3 && guard < maxIter) {
    guard++;
    let clipped = false;
    for (let i = 0; i < work.length; i++) {
      const prev = work[(i - 1 + work.length) % work.length];
      const curr = work[i];
      const next = work[(i + 1) % work.length];
      const cross = orient2d(prev.p, curr.p, next.p);
      if (cross <= 1e-10) continue;

      let inside = false;
      for (let j = 0; j < work.length; j++) {
        if (j === i || j === (i - 1 + work.length) % work.length || j === (i + 1) % work.length) continue;
        if (pointInTri2d(work[j].p, prev.p, curr.p, next.p)) {
          inside = true;
          break;
        }
      }
      if (!inside) {
        if (isReversedForEar) {
          tris.push([next.origIdx, curr.origIdx, prev.origIdx]);
        } else {
          tris.push([prev.origIdx, curr.origIdx, next.origIdx]);
        }
        work.splice(i, 1);
        clipped = true;
        break;
      }
    }
    if (!clipped) {
      // Ear-clipping stalled (degenerate/self-intersecting) -> fan remaining
      for (let i = 1; i < work.length - 1; i++) {
        if (isReversedForEar) {
          tris.push([work[i + 1].origIdx, work[i].origIdx, work[0].origIdx]);
        } else {
          tris.push([work[0].origIdx, work[i].origIdx, work[i + 1].origIdx]);
        }
      }
      return tris;
    }
  }

  if (work.length === 3) {
    if (isReversedForEar) {
      tris.push([work[2].origIdx, work[1].origIdx, work[0].origIdx]);
    } else {
      tris.push([work[0].origIdx, work[1].origIdx, work[2].origIdx]);
    }
  }

  return tris;
}

export function computeBounds(verts) {
  if (!verts.length) return { min: [0, 0, 0], max: [0, 0, 0] };
  const min = [Infinity, Infinity, Infinity];
  const max = [-Infinity, -Infinity, -Infinity];
  for (const v of verts) {
    if (v[0] < min[0]) min[0] = v[0];
    if (v[1] < min[1]) min[1] = v[1];
    if (v[2] < min[2]) min[2] = v[2];
    if (v[0] > max[0]) max[0] = v[0];
    if (v[1] > max[1]) max[1] = v[1];
    if (v[2] > max[2]) max[2] = v[2];
  }
  return {
    min: min.map(cleanZero),
    max: max.map(cleanZero),
  };
}
