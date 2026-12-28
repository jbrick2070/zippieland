/**
 * Shared clean-room VR386 deterministic animation VM.
 * Used identically by both Node unit tests and the Three.js WebXR Player.
 *
 * Fixed simulation clock: 180 Hz internal ticks (independent of display refresh rate).
 * Handles all 8 SCUBA verbs:
 *   userep, step, postest, attach, moveto (3-arg & 6-arg), rotlimit, sensor, rottest
 * Plus Figures verbs:
 *   poslimit, timer
 * Plus Car Ride verbs:
 *   if, set, selected, deselect, poptext
 */

export const FIXED_TICK_HZ = 180;
export const FIXED_DT = 1 / FIXED_TICK_HZ;

function normZero(n) {
  return Object.is(n, -0) || Math.abs(n) < 1e-12 ? 0 : n;
}

function insideBox(pos, minX, minY, minZ, maxX, maxY, maxZ) {
  if (minX !== null && minX !== undefined && pos[0] < minX) return false;
  if (minY !== null && minY !== undefined && pos[1] < minY) return false;
  if (minZ !== null && minZ !== undefined && pos[2] < minZ) return false;
  if (maxX !== null && maxX !== undefined && pos[0] > maxX) return false;
  if (maxY !== null && maxY !== undefined && pos[1] > maxY) return false;
  if (maxZ !== null && maxZ !== undefined && pos[2] > maxZ) return false;
  return true;
}

export class Vr386VM {
  constructor(sceneData, options = {}) {
    this.sceneData = sceneData;
    this.worldScale = sceneData.coordinateBasis?.worldScaleMetersPerUnit ?? 0.001;
    this.enableSensors = options.enableSensors ?? true;

    this.time = 0;
    this.ticks = 0;
    this._accum = 0;

    // Logical node states keyed by placement ID
    this.nodes = new Map();
    for (const p of sceneData.placements || []) {
      this.nodes.set(p.id, {
        id: p.id,
        alias: p.alias,
        kind: p.kind,
        posRaw: [...(p.rawTransform?.pos || [0, 0, 0])],
        rotDegRaw: [...(p.rawTransform?.rotDeg || [0, 0, 0])],
        initialPosRaw: [...(p.rawTransform?.pos || [0, 0, 0])],
        initialRotDegRaw: [...(p.rawTransform?.rotDeg || [0, 0, 0])],
        activeRep: p.isMulti ? 1 : 1, // 1-based runtimeOrdinal (0 = auto)
        selected: false,
        attached: false,
      });
    }

    // Track states in declaration order
    this.tracks = (sceneData.animations || []).map((anim) => {
      const stateMap = new Map();
      for (const s of anim.states || []) stateMap.set(s.name, s);
      return {
        id: anim.id,
        rate: anim.rate,
        periodTicks: Math.max(1, anim.periodTicks || Math.round(FIXED_TICK_HZ / (anim.rate || 1))),
        periodSeconds: anim.periodSeconds || (1 / (anim.rate || 1)),
        tickCounter: 0,
        timerElapsed: 0,
        currentState: anim.initialState,
        stateMap,
        sourceFile: anim.sourceFile,
        lastExit: false,
      };
    });

    this.vars = new Map();
    this.probePosRaw = [0, 10000, 0]; // used for sensor tests (e.g., CURRENT.WLD)
    this.attachedCarrierId = null;
    this.poptext = null;
    this.poptextTimer = 0;
    this.selectedIds = new Set();
  }

  setProbePosRaw(x, y, z) {
    this.probePosRaw = [x, y, z];
  }

  setProbePosMeters(x, y, z) {
    const inv = 1 / this.worldScale;
    this.probePosRaw = [x * inv, y * inv, -z * inv];
  }

  setSelected(placementId, isSelected) {
    const node = this.nodes.get(placementId);
    if (node) node.selected = Boolean(isSelected);
    if (isSelected) this.selectedIds.add(placementId);
    else this.selectedIds.delete(placementId);
  }

  /**
   * Evaluate sensors immediately at current probePosRaw without advancing world clocks.
   * Useful for deterministic boundary tests (7999 / 8000 / 80000 / 80001 / 100000).
   */
  evaluateSensorsNow() {
    this.attachedCarrierId = null;
    for (const node of this.nodes.values()) node.attached = false;

    for (const track of this.tracks) {
      const state = track.stateMap.get(track.currentState);
      if (!state) continue;
      const hasSensor = state.instructions.some((i) => i.verb === 'sensor');
      if (!hasSensor) continue;

      let exitTrack = false;
      for (const inst of state.instructions) {
        if (exitTrack) break;
        if (inst.verb === 'sensor') {
          const a = inst.args;
          const isInside = insideBox(this.probePosRaw, a[0], a[1], a[2], a[3], a[4], a[5]);
          const arm = isInside ? inst.arms?.[1] : inst.arms?.[0];
          if (arm) {
            if (this._applyActions(track, arm)) exitTrack = true;
          }
        } else if (inst.verb === 'attach' && inst.targetPlacementId) {
          const flag = Number(inst.args?.[0] ?? 0);
          const node = this.nodes.get(inst.targetPlacementId);
          if (node) {
            node.attached = flag !== 0;
            if (flag !== 0) {
              this.attachedCarrierId = node.id;
            } else if (this.attachedCarrierId === node.id) {
              this.attachedCarrierId = null;
            }
          }
        }
      }
    }
    return this.attachedCarrierId;
  }

  _applyActions(track, actions) {
    let shouldExit = false;
    for (const act of actions || []) {
      if (act.type === 'exit') {
        shouldExit = true;
      } else if (act.type === 'setState') {
        if (track.stateMap.has(act.state)) {
          track.currentState = act.state;
          track.timerElapsed = 0;
          shouldExit = true;
        }
      } else if (act.type === 'setVar') {
        this.vars.set(act.name, act.value);
      }
    }
    return shouldExit;
  }

  _checkCondition(cond) {
    if (!cond) return false;
    const actual = this.vars.get(cond.variable) ?? 0;
    const target = cond.value;
    switch (cond.op) {
      case '=': return actual == target; // eslint-disable-line eqeqeq
      case '!=': return actual != target; // eslint-disable-line eqeqeq
      case '<': return actual < target;
      case '<=': return actual <= target;
      case '>': return actual > target;
      case '>=': return actual >= target;
      default: return false;
    }
  }

  step(deltaSeconds) {
    const dt = Math.max(0, Math.min(0.25, deltaSeconds));
    this._accum += dt;
    let stepsRun = 0;
    while (this._accum >= FIXED_DT - 1e-12) {
      this._accum -= FIXED_DT;
      this._fixedTick();
      stepsRun++;
    }
    return stepsRun;
  }

  stepTicks(count) {
    for (let i = 0; i < count; i++) this._fixedTick();
  }

  _fixedTick() {
    this.ticks++;
    this.time = this.ticks * FIXED_DT;

    if (this.poptextTimer > 0) {
      this.poptextTimer -= FIXED_DT;
      if (this.poptextTimer <= 0) {
        this.poptext = null;
        this.poptextTimer = 0;
      }
    }

    for (const track of this.tracks) {
      const state = track.stateMap.get(track.currentState);
      if (!state) continue;

      track.tickCounter++;
      const periodHit = track.tickCounter >= track.periodTicks;
      if (periodHit) {
        track.tickCounter = 0;
      }

      // Check if track has continuous verbs (`step`) or only discrete verbs
      let exitTrack = false;
      const dt = FIXED_DT;

      for (const inst of state.instructions) {
        if (exitTrack) break;

        if (inst.kind === 'if') {
          if (this._checkCondition(inst.condition)) {
            if (this._applyActions(track, inst.thenActions)) exitTrack = true;
          } else if (inst.elseActions?.length) {
            if (this._applyActions(track, inst.elseActions)) exitTrack = true;
          }
          continue;
        }

        if (inst.kind === 'set') {
          if (this._applyActions(track, inst.thenActions)) exitTrack = true;
          continue;
        }

        const verb = inst.verb;

        if (verb === 'timer') {
          const waitSec = Number(inst.args?.[0] ?? 0);
          track.timerElapsed += dt;
          if (track.timerElapsed < waitSec) {
            // Still waiting: run first arm (typically [exit])
            if (inst.arms?.[0] && this._applyActions(track, inst.arms[0])) exitTrack = true;
          } else {
            // Expired: run second arm (typically [state=next])
            track.timerElapsed = 0;
            if (inst.arms?.[1] && this._applyActions(track, inst.arms[1])) exitTrack = true;
          }
          continue;
        }

        if (verb === 'poptext') {
          if (periodHit && inst.text) {
            this.poptext = inst.text;
            this.poptextTimer = Math.max(0.5, Number(inst.duration || 1.5));
          }
          continue;
        }

        if (verb === 'sensor') {
          if (!this.enableSensors) continue;
          const a = inst.args;
          const isInside = insideBox(this.probePosRaw, a[0], a[1], a[2], a[3], a[4], a[5]);
          const arm = isInside ? inst.arms?.[1] : inst.arms?.[0];
          if (arm && this._applyActions(track, arm)) exitTrack = true;
          continue;
        }

        const node = inst.targetPlacementId ? this.nodes.get(inst.targetPlacementId) : null;

        if (verb === 'step') {
          if (node) {
            const a = inst.args;
            if (a[0] !== null && a[0] !== undefined) node.posRaw[0] += a[0] * dt;
            if (a[1] !== null && a[1] !== undefined) node.posRaw[1] += a[1] * dt;
            if (a[2] !== null && a[2] !== undefined) node.posRaw[2] += a[2] * dt;
            for (let k = 0; k < 3; k++) {
              if (a[k + 3] !== null && a[k + 3] !== undefined) {
                let v = node.rotDegRaw[k] + a[k + 3] * dt;
                while (v >= 360) v -= 360;
                while (v <= -360) v += 360;
                node.rotDegRaw[k] = v;
              }
            }
          }
          if (periodHit && inst.arms?.[0]?.length) {
            if (this._applyActions(track, inst.arms[0])) exitTrack = true;
          }
        } else if (verb === 'userep') {
          if (periodHit) {
            if (node) {
              const sel = Number(inst.args?.[0] ?? 0);
              node.activeRep = sel;
            }
            if (inst.arms?.[0]?.length) {
              if (this._applyActions(track, inst.arms[0])) exitTrack = true;
            }
          }
        } else if (verb === 'moveto') {
          if (node) {
            const a = inst.args;
            // Supports both 3-arg form (crab: x,y,z) and 6-arg form (x,y,z,rx,ry,rz)
            if (a[0] !== null && a[0] !== undefined) node.posRaw[0] = a[0];
            if (a[1] !== null && a[1] !== undefined) node.posRaw[1] = a[1];
            if (a[2] !== null && a[2] !== undefined) node.posRaw[2] = a[2];
            if (a.length >= 6) {
              if (a[3] !== null && a[3] !== undefined) node.rotDegRaw[0] = a[3];
              if (a[4] !== null && a[4] !== undefined) node.rotDegRaw[1] = a[4];
              if (a[5] !== null && a[5] !== undefined) node.rotDegRaw[2] = a[5];
            }
          }
          if (inst.arms?.[0]?.length) {
            if (this._applyActions(track, inst.arms[0])) exitTrack = true;
          }
        } else if (verb === 'postest') {
          if (node) {
            const a = inst.args;
            const isInside = insideBox(node.posRaw, a[0], a[1], a[2], a[3], a[4], a[5]);
            // Note: In REND386 postest(minX..maxZ)[outside][inside]
            const arm = isInside ? inst.arms?.[1] : inst.arms?.[0];
            if (arm?.length && this._applyActions(track, arm)) exitTrack = true;
          }
        } else if (verb === 'rottest') {
          if (node) {
            const a = inst.args;
            const isInside = insideBox(node.rotDegRaw, a[0], a[1], a[2], a[3], a[4], a[5]);
            const arm = isInside ? inst.arms?.[1] : inst.arms?.[0];
            if (arm?.length && this._applyActions(track, arm)) exitTrack = true;
          }
        } else if (verb === 'poslimit') {
          if (node) {
            const a = inst.args;
            let hit = false;
            for (let k = 0; k < 3; k++) {
              if (a[k] !== null && a[k] !== undefined && node.posRaw[k] <= a[k]) {
                node.posRaw[k] = a[k];
                hit = true;
              }
              if (a[k + 3] !== null && a[k + 3] !== undefined && node.posRaw[k] >= a[k + 3]) {
                node.posRaw[k] = a[k + 3];
                hit = true;
              }
            }
            const arm = hit ? inst.arms?.[0] : inst.arms?.[1];
            if (arm?.length && this._applyActions(track, arm)) exitTrack = true;
          }
        } else if (verb === 'rotlimit') {
          if (node) {
            const a = inst.args;
            let hit = false;
            for (let k = 0; k < 3; k++) {
              if (a[k] !== null && a[k] !== undefined && node.rotDegRaw[k] <= a[k]) {
                node.rotDegRaw[k] = a[k];
                hit = true;
              }
              if (a[k + 3] !== null && a[k + 3] !== undefined && node.rotDegRaw[k] >= a[k + 3]) {
                node.rotDegRaw[k] = a[k + 3];
                hit = true;
              }
            }
            const arm = hit ? inst.arms?.[0] : inst.arms?.[1];
            if (arm?.length && this._applyActions(track, arm)) exitTrack = true;
          }
        } else if (verb === 'attach') {
          if (node) {
            const flag = Number(inst.args?.[0] ?? 0);
            node.attached = flag !== 0;
            if (flag !== 0) this.attachedCarrierId = node.id;
            else if (this.attachedCarrierId === node.id) this.attachedCarrierId = null;
          }
          if (inst.arms?.[0]?.length) {
            if (this._applyActions(track, inst.arms[0])) exitTrack = true;
          }
        } else if (verb === 'selected') {
          const want = Number(inst.args?.[0] ?? 1) !== 0;
          const isSel = node ? Boolean(node.selected) : false;
          const arm = isSel === want ? inst.arms?.[1] : inst.arms?.[0];
          if (arm?.length && this._applyActions(track, arm)) exitTrack = true;
        } else if (verb === 'deselect') {
          if (node) {
            node.selected = false;
            this.selectedIds.delete(node.id);
          }
          if (inst.arms?.[0]?.length) {
            if (this._applyActions(track, inst.arms[0])) exitTrack = true;
          }
        }
      }
    }
  }

  /**
   * Snapshot a node's canonical RH transform (meters & quaternion).
   */
  getNodeRhTransform(placementId) {
    const node = this.nodes.get(placementId);
    if (!node) return null;
    const [x, y, z] = node.posRaw;
    const [rx, ry, rz] = node.rotDegRaw;
    const ws = this.worldScale;
    const d2r = Math.PI / 180;
    // q = qy(-ry) * qx(-rx) * qz(+rz)
    const hy = (-ry * d2r) * 0.5;
    const hx = (-rx * d2r) * 0.5;
    const hz = (rz * d2r) * 0.5;
    const cy = Math.cos(hy), sy = Math.sin(hy);
    const cx = Math.cos(hx), sx = Math.sin(hx);
    const cz = Math.cos(hz), sz = Math.sin(hz);
    // (qy * qx)
    const q1x = cy * sx;
    const q1y = sy * cx;
    const q1z = -sy * sx;
    const q1w = cy * cx;
    // (qy * qx) * qz
    return {
      position: [normZero(x * ws), normZero(y * ws), normZero(-z * ws)],
      quaternion: [
        normZero(q1w * 0 + q1x * cz + q1y * sz - q1z * 0),
        normZero(q1w * 0 - q1x * sz + q1y * cz + q1z * 0),
        normZero(q1w * sz + q1x * 0 - q1y * 0 + q1z * cz),
        normZero(q1w * cz - q1x * 0 - q1y * 0 - q1z * sz),
      ],
      activeRep: node.activeRep,
      attached: node.attached,
    };
  }
}
