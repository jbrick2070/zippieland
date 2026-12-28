/**
 * Interactive Pose & WebXR XRHand Mapper for Dave Stampe's 1992 Virtual Hand (HANDSM.FIG).
 * Drives segnum 0..10 using exact REND386 rest rotations and right-handed Euler curls.
 */

import * as THREE from 'three';

const POSES = {
  open: {
    palm: [0, 0, 0],
    thumb_proximal: [0, 28, -10],
    thumb_distal: [0, 12, 0],
    index_proximal: [4, 0, 0],
    index_distal: [4, 0, 0],
    middle_proximal: [2, 0, 0],
    middle_distal: [2, 0, 0],
    ring_proximal: [4, 0, 0],
    ring_distal: [4, 0, 0],
    pinky_proximal: [6, 0, 0],
    pinky_distal: [6, 0, 0],
  },
  wave: {
    palm: [0, 0, 0],
    thumb_proximal: [-8, 30, -14],
    thumb_distal: [-6, 18, 0],
    index_proximal: [-14, 0, 0],
    index_distal: [-18, 0, 0],
    middle_proximal: [-18, 0, 0],
    middle_distal: [-22, 0, 0],
    ring_proximal: [-24, 0, 0],
    ring_distal: [-28, 0, 0],
    pinky_proximal: [-30, 0, 0],
    pinky_distal: [-32, 0, 0],
  },
  pinch: {
    palm: [8, 12, 0],
    thumb_proximal: [-36, 48, 22],
    thumb_distal: [-42, 24, 0],
    index_proximal: [-54, 0, -6],
    index_distal: [-66, 0, 0],
    middle_proximal: [-12, 0, 0],
    middle_distal: [-10, 0, 0],
    ring_proximal: [-16, 0, 0],
    ring_distal: [-14, 0, 0],
    pinky_proximal: [-20, 0, 0],
    pinky_distal: [-18, 0, 0],
  },
  peace: {
    palm: [0, -6, 0],
    thumb_proximal: [30, 32, -26],
    thumb_distal: [36, 16, 0],
    index_proximal: [-4, 0, 14],
    index_distal: [0, 0, 0],
    middle_proximal: [-4, 0, -14],
    middle_distal: [0, 0, 0],
    ring_proximal: [-82, 0, 0],
    ring_distal: [-86, 0, 0],
    pinky_proximal: [-84, 0, 0],
    pinky_distal: [-88, 0, 0],
  },
  fist: {
    palm: [-6, 0, 0],
    thumb_proximal: [28, 36, -24],
    thumb_distal: [36, 16, 0],
    index_proximal: [-82, 0, 0],
    index_distal: [-88, 0, 0],
    middle_proximal: [-84, 0, 0],
    middle_distal: [-90, 0, 0],
    ring_proximal: [-85, 0, 0],
    ring_distal: [-90, 0, 0],
    pinky_proximal: [-86, 0, 0],
    pinky_distal: [-90, 0, 0],
  },
};

export const FIRST_TOUCH_PINCH = {
  palm: [0, 0, 0],
  thumb_proximal: [-30, 5, -8],
  thumb_distal: [-18, 12, -5],
  index_proximal: [-20, 16, 18],
  index_distal: [-90, 0, 0],
};

const _hrEuler = new THREE.Euler(0, 0, 0, 'YXZ');
const _hrQuat = new THREE.Quaternion();
const _hrPA = new THREE.Vector3();
const _hrPB = new THREE.Vector3();
const _hrPC = new THREE.Vector3();
const _hrWrist = new THREE.Vector3();
const _hrV1 = new THREE.Vector3();
const _hrV2 = new THREE.Vector3();

function degToQuat(rx, ry, rz) {
  _hrEuler.set(
    THREE.MathUtils.degToRad(rx),
    THREE.MathUtils.degToRad(ry),
    THREE.MathUtils.degToRad(rz),
    'YXZ'
  );
  return _hrQuat.setFromEuler(_hrEuler);
}

export class VirtualHandSim {
  constructor(sceneData) {
    this.segments = (sceneData?.handSegments || []).map((s) => ({
      ...s,
      curDeg: [...(s.restRotDeg || [0, 0, 0])],
      targetDeg: [...(s.restRotDeg || [0, 0, 0])],
    }));
    this.poseName = 'wave';
    this.time = 0;
    this.xrActive = false;
    this._setTargetsFromPose('wave');
  }

  getPoseNames() {
    return Object.keys(POSES);
  }

  setPose(name) {
    if (!POSES[name]) return false;
    this.poseName = name;
    this.xrActive = false;
    this._setTargetsFromPose(name);
    return true;
  }

  copyStateFrom(other) {
    if (!other) return;
    this.poseName = other.poseName;
    this.time = other.time;
    this.xrActive = other.xrActive;
    for (let i = 0; i < this.segments.length; i++) {
      const src = other.segments[i];
      if (!src) continue;
      this.segments[i].curDeg = [...src.curDeg];
      this.segments[i].targetDeg = [...src.targetDeg];
    }
  }

  setCustomTargets(overrideMap, basePoseName = 'pinch') {
    const base = POSES[basePoseName] || POSES.open;
    this.poseName = 'custom';
    this.xrActive = false;
    for (const seg of this.segments) {
      const target = overrideMap?.[seg.role] || base[seg.role] || seg.restRotDeg || [0, 0, 0];
      seg.targetDeg = [...target];
    }
  }

  blendToward(other, alpha) {
    if (!other) return;
    const a = THREE.MathUtils.clamp(alpha, 0, 1);
    for (let i = 0; i < this.segments.length; i++) {
      const dst = this.segments[i];
      const src = other.segments[i];
      if (!src) continue;
      dst.curDeg[0] += (src.curDeg[0] - dst.curDeg[0]) * a;
      dst.curDeg[1] += (src.curDeg[1] - dst.curDeg[1]) * a;
      dst.curDeg[2] += (src.curDeg[2] - dst.curDeg[2]) * a;
    }
  }

  getSegmentAnglesSnapshot() {
    const out = {};
    for (const seg of this.segments) {
      out[seg.placementId] = [
        Number(seg.curDeg[0].toFixed(4)),
        Number(seg.curDeg[1].toFixed(4)),
        Number(seg.curDeg[2].toFixed(4)),
      ];
    }
    return out;
  }

  _setTargetsFromPose(name) {
    const table = POSES[name] || POSES.open;
    for (const seg of this.segments) {
      const target = table[seg.role] || seg.restRotDeg || [0, 0, 0];
      seg.targetDeg = [...target];
    }
  }

  step(dt) {
    const safeDt = Math.max(0, Math.min(0.25, dt || 0));
    this.time += safeDt;
    const lerp = 1 - Math.exp(-safeDt * 8.5);
    for (const seg of this.segments) {
      let tx = seg.targetDeg[0];
      let ty = seg.targetDeg[1];
      let tz = seg.targetDeg[2];

      if (!this.xrActive && this.poseName === 'wave') {
        const phase = this.time * 2.1 + seg.segnum * 0.42;
        if (seg.role === 'palm') {
          tz += Math.sin(this.time * 1.45) * 14;
          ty += Math.cos(this.time * 0.85) * 10;
        } else if (seg.role.endsWith('proximal') || seg.role.endsWith('distal')) {
          tx += Math.sin(phase) * 16;
        }
      }
      seg.curDeg[0] += (tx - seg.curDeg[0]) * lerp;
      seg.curDeg[1] += (ty - seg.curDeg[1]) * lerp;
      seg.curDeg[2] += (tz - seg.curDeg[2]) * lerp;
    }
  }

  /**
   * Optional live WebXR XRHand joint-curl mapper (Meta Quest 3 hand tracking).
   * Projects tracked wrist -> knuckle -> tip curl ratios onto Dave Stampe's 11 pivots.
   */
  applyXrHand(xrFrame, referenceSpace, inputSources) {
    if (!xrFrame || !referenceSpace || !inputSources) return false;
    const handSource = [...inputSources].find((s) => s.hand && s.handedness === 'right')
      || [...inputSources].find((s) => s.hand);
    if (!handSource) return false;

    const hand = handSource.hand;
    const readJoint = (jointName, out) => {
      const joint = hand.get(jointName);
      if (!joint) return false;
      const pose = xrFrame.getJointPose(joint, referenceSpace);
      if (!pose) return false;
      const p = pose.transform.position;
      out.set(p.x, p.y, p.z);
      return true;
    };
    const hasWrist = readJoint('wrist', _hrWrist);

    const curlAngle = (a, b, c) => {
      const okA = a === 'wrist' ? hasWrist : readJoint(a, _hrPA);
      if (!okA || !readJoint(b, _hrPB) || !readJoint(c, _hrPC)) return null;
      const pA = a === 'wrist' ? _hrWrist : _hrPA;
      _hrV1.subVectors(pA, _hrPB);
      _hrV2.subVectors(_hrPC, _hrPB);
      if (_hrV1.lengthSq() < 1e-10 || _hrV2.lengthSq() < 1e-10) return null;
      _hrV1.normalize();
      _hrV2.normalize();
      const ang = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(_hrV1.dot(_hrV2), -1, 1)));
      return -Math.max(0, 180 - ang);
    };

    const map = {
      index_proximal: curlAngle('wrist', 'index-finger-metacarpal', 'index-finger-phalanx-intermediate'),
      index_distal: curlAngle('index-finger-phalanx-proximal', 'index-finger-phalanx-intermediate', 'index-finger-tip'),
      middle_proximal: curlAngle('wrist', 'middle-finger-metacarpal', 'middle-finger-phalanx-intermediate'),
      middle_distal: curlAngle('middle-finger-phalanx-proximal', 'middle-finger-phalanx-intermediate', 'middle-finger-tip'),
      ring_proximal: curlAngle('wrist', 'ring-finger-metacarpal', 'ring-finger-phalanx-intermediate'),
      ring_distal: curlAngle('ring-finger-phalanx-proximal', 'ring-finger-phalanx-intermediate', 'ring-finger-tip'),
      pinky_proximal: curlAngle('wrist', 'pinky-finger-metacarpal', 'pinky-finger-phalanx-intermediate'),
      pinky_distal: curlAngle('pinky-finger-phalanx-proximal', 'pinky-finger-phalanx-intermediate', 'pinky-finger-tip'),
      thumb_proximal: curlAngle('wrist', 'thumb-metacarpal', 'thumb-phalanx-distal'),
      thumb_distal: curlAngle('thumb-metacarpal', 'thumb-phalanx-distal', 'thumb-tip'),
    };

    let anyValid = false;
    for (const seg of this.segments) {
      if (map[seg.role] !== null && map[seg.role] !== undefined) {
        seg.targetDeg[0] = map[seg.role];
        anyValid = true;
      }
    }
    if (!anyValid) return false;
    this.xrActive = true;
    return true;
  }

  applyToNodeMap(nodeMap) {
    if (!nodeMap) return;
    for (const seg of this.segments) {
      const obj = nodeMap.get(seg.placementId);
      if (!obj) continue;
      // Preserve REND386 LH->RH rotation conjugation sign convention: (-rx, -ry, +rz)
      obj.quaternion.copy(degToQuat(-seg.curDeg[0], -seg.curDeg[1], seg.curDeg[2]));
    }
  }

  getState() {
    return {
      poseName: this.poseName,
      xrActive: this.xrActive,
      segmentCount: this.segments.length,
    };
  }
}
