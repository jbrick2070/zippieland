/**
 * Clean-room deterministic glTF 2.0 binary (.glb) writer.
 *
 * Guarantees:
 * - Zero external dependencies.
 * - Strict 4-byte alignment on every bufferView and GLB chunk.
 * - Exact Float32 min/max bounds computed from the actual Float32 values written.
 * - Deterministic node ordering and zero timestamps/random IDs.
 * - Supports KHR_materials_unlit and embedded JPEG images when requested.
 */

import { cleanZero } from './geometry-utils.js';

function align4(n) {
  return (n + 3) & ~3;
}

export class GlbBuilder {
  constructor() {
    this.chunks = [];
    this.byteOffset = 0;
    this.bufferViews = [];
    this.accessors = [];
    this.materials = [];
    this.materialKeyMap = new Map();
    this.meshes = [];
    this.nodes = [];
    this.images = [];
    this.textures = [];
    this.samplers = [];
    this.extensionsUsed = new Set();
    this.rootNodes = [];
  }

  _appendBytes(uint8) {
    const start = this.byteOffset;
    const len = uint8.byteLength;
    this.chunks.push(uint8);
    this.byteOffset += len;
    const pad = align4(len) - len;
    if (pad > 0) {
      this.chunks.push(new Uint8Array(pad));
      this.byteOffset += pad;
    }
    return { byteOffset: start, byteLength: len };
  }

  addBufferView(uint8, target = undefined) {
    const { byteOffset, byteLength } = this._appendBytes(uint8);
    const bv = { buffer: 0, byteOffset, byteLength };
    if (target !== undefined) bv.target = target;
    const idx = this.bufferViews.length;
    this.bufferViews.push(bv);
    return idx;
  }

  addFloatAccessor(floatArray, type, target = 34962, computeMinMax = true) {
    const cleaned = new Float32Array(floatArray.length);
    for (let i = 0; i < floatArray.length; i++) {
      cleaned[i] = cleanZero(floatArray[i]);
    }
    const uint8 = new Uint8Array(cleaned.buffer, cleaned.byteOffset, cleaned.byteLength);
    const bufferView = this.addBufferView(uint8, target);
    const components = type === 'VEC3' ? 3 : type === 'VEC2' ? 2 : type === 'VEC4' ? 4 : 1;
    const count = cleaned.length / components;
    const accessor = {
      bufferView,
      componentType: 5126, // FLOAT
      count,
      type,
    };
    if (computeMinMax && count > 0) {
      const min = new Array(components).fill(Infinity);
      const max = new Array(components).fill(-Infinity);
      for (let i = 0; i < count; i++) {
        for (let c = 0; c < components; c++) {
          const val = cleaned[i * components + c];
          if (val < min[c]) min[c] = val;
          if (val > max[c]) max[c] = val;
        }
      }
      accessor.min = min.map(cleanZero);
      accessor.max = max.map(cleanZero);
    }
    const idx = this.accessors.length;
    this.accessors.push(accessor);
    return idx;
  }

  addIndexAccessor(indices, maxVertexIndex) {
    let typed;
    let componentType;
    if (maxVertexIndex < 65535) {
      typed = new Uint16Array(indices.length);
      for (let i = 0; i < indices.length; i++) typed[i] = indices[i];
      componentType = 5123; // UNSIGNED_SHORT
    } else {
      typed = new Uint32Array(indices.length);
      for (let i = 0; i < indices.length; i++) typed[i] = indices[i];
      componentType = 5125; // UNSIGNED_INT
    }
    const uint8 = new Uint8Array(typed.buffer, typed.byteOffset, typed.byteLength);
    const bufferView = this.addBufferView(uint8, 34963); // ELEMENT_ARRAY_BUFFER
    let min = Infinity;
    let max = -Infinity;
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] < min) min = typed[i];
      if (typed[i] > max) max = typed[i];
    }
    const idx = this.accessors.length;
    this.accessors.push({
      bufferView,
      componentType,
      count: typed.length,
      type: 'SCALAR',
      min: [min],
      max: [max],
    });
    return idx;
  }

  addEmbeddedImage(uint8, mimeType, name) {
    const bufferView = this.addBufferView(uint8);
    const imgIdx = this.images.length;
    this.images.push({ bufferView, mimeType, name });

    if (this.samplers.length === 0) {
      this.samplers.push({
        magFilter: 9729, // LINEAR
        minFilter: 9987, // LINEAR_MIPMAP_LINEAR
        wrapS: 10497,    // REPEAT
        wrapT: 10497,    // REPEAT
      });
    }
    const texIdx = this.textures.length;
    this.textures.push({ sampler: 0, source: imgIdx, name });
    return texIdx;
  }

  getOrAddMaterial(key, spec) {
    if (this.materialKeyMap.has(key)) return this.materialKeyMap.get(key);
    const mat = {
      name: spec.name || key,
      doubleSided: spec.doubleSided ?? true,
      pbrMetallicRoughness: {
        baseColorFactor: (spec.baseColorFactor || [1, 1, 1, 1]).map((v) => cleanZero(Number(v.toFixed(6)))),
        metallicFactor: cleanZero(Number((spec.metallicFactor ?? 0).toFixed(4))),
        roughnessFactor: cleanZero(Number((spec.roughnessFactor ?? 0.85).toFixed(4))),
      },
    };
    if (spec.baseColorTextureIndex !== undefined && spec.baseColorTextureIndex !== null) {
      mat.pbrMetallicRoughness.baseColorTexture = { index: spec.baseColorTextureIndex };
    }
    if (spec.emissiveFactor && spec.emissiveFactor.some((v) => v > 0)) {
      mat.emissiveFactor = spec.emissiveFactor.map((v) => cleanZero(Number(Math.max(0, Math.min(1, v)).toFixed(6))));
    }
    if (spec.alphaMode && spec.alphaMode !== 'OPAQUE') {
      mat.alphaMode = spec.alphaMode;
      if (spec.alphaMode === 'MASK' && spec.alphaCutoff !== undefined) {
        mat.alphaCutoff = spec.alphaCutoff;
      }
    }
    if (spec.unlit) {
      this.extensionsUsed.add('KHR_materials_unlit');
      mat.extensions = { KHR_materials_unlit: {} };
    }
    if (spec.extras) {
      mat.extras = spec.extras;
    }
    const idx = this.materials.length;
    this.materials.push(mat);
    this.materialKeyMap.set(key, idx);
    return idx;
  }

  addMesh(name, primitives, extras = null) {
    const mesh = { name, primitives };
    if (extras) mesh.extras = extras;
    const idx = this.meshes.length;
    this.meshes.push(mesh);
    return idx;
  }

  addNode(spec, isRoot = false) {
    const node = { name: spec.name };
    if (spec.translation) node.translation = spec.translation.map((v) => cleanZero(v));
    if (spec.rotation) node.rotation = spec.rotation.map((v) => cleanZero(v));
    if (spec.scale) node.scale = spec.scale.map((v) => cleanZero(v));
    if (spec.mesh !== undefined && spec.mesh !== null) node.mesh = spec.mesh;
    if (spec.children && spec.children.length > 0) node.children = [...spec.children];
    if (spec.extras) node.extras = spec.extras;
    const idx = this.nodes.length;
    this.nodes.push(node);
    if (isRoot) this.rootNodes.push(idx);
    return idx;
  }

  addChild(parentIdx, childIdx) {
    if (!this.nodes[parentIdx].children) this.nodes[parentIdx].children = [];
    this.nodes[parentIdx].children.push(childIdx);
  }

  build() {
    const gltf = {
      asset: {
        version: '2.0',
        generator: 'zippieland-cleanroom-converter/1.0',
      },
      scene: 0,
      scenes: [{ name: 'Exhibit', nodes: this.rootNodes }],
      nodes: this.nodes,
    };

    if (this.meshes.length) gltf.meshes = this.meshes;
    if (this.materials.length) gltf.materials = this.materials;
    if (this.accessors.length) gltf.accessors = this.accessors;
    if (this.bufferViews.length) gltf.bufferViews = this.bufferViews;
    if (this.textures.length) gltf.textures = this.textures;
    if (this.images.length) gltf.images = this.images;
    if (this.samplers.length) gltf.samplers = this.samplers;
    if (this.extensionsUsed.size) gltf.extensionsUsed = [...this.extensionsUsed].sort();
    if (this.byteOffset > 0) {
      gltf.buffers = [{ byteLength: this.byteOffset }];
    }

    const jsonStr = JSON.stringify(gltf);
    const jsonBufRaw = Buffer.from(jsonStr, 'utf8');
    const jsonAlignedLen = align4(jsonBufRaw.byteLength);
    const jsonPadLen = jsonAlignedLen - jsonBufRaw.byteLength;
    const jsonChunkData = Buffer.alloc(jsonAlignedLen, 0x20); // space padding
    jsonBufRaw.copy(jsonChunkData);

    const hasBin = this.byteOffset > 0;
    const binAlignedLen = align4(this.byteOffset);
    const totalLength = 12 + 8 + jsonAlignedLen + (hasBin ? 8 + binAlignedLen : 0);

    const out = Buffer.alloc(totalLength);
    // Header
    out.writeUInt32LE(0x46546c67, 0); // 'glTF'
    out.writeUInt32LE(2, 4);          // version 2
    out.writeUInt32LE(totalLength, 8);

    // JSON chunk
    out.writeUInt32LE(jsonAlignedLen, 12);
    out.writeUInt32LE(0x4e4f534a, 16); // 'JSON'
    jsonChunkData.copy(out, 20);

    // BIN chunk
    if (hasBin) {
      const binHeaderOff = 20 + jsonAlignedLen;
      out.writeUInt32LE(binAlignedLen, binHeaderOff);
      out.writeUInt32LE(0x004e4942, binHeaderOff + 4); // 'BIN\0'
      let cursor = binHeaderOff + 8;
      for (const c of this.chunks) {
        Buffer.from(c.buffer, c.byteOffset, c.byteLength).copy(out, cursor);
        cursor += c.byteLength;
      }
    }

    return out;
  }
}
