/**
 * Decoupled simulation controllers for Web3D VRML 2.0 exhibits:
 * - MonolithSim: 6 independent non-looping TimeSensors (4.0..6.5s), opaque start (opacity=1.0),
 *   fraction routed to facade transparency (opacity = 1 - fraction) and PointLight intensity.
 * - KeyboardSim: untouched 1998 tone1.wav (6 kHz mono, 9,562 frames) via Web Audio API,
 *   13 exact pitch ratios (1.0..2.0), polyphonic voices, live waveform & key state.
 */

export class MonolithSim {
  constructor(sceneData) {
    this.time = 0;
    this.monoliths = (sceneData.monoliths || []).map((m) => ({
      id: m.id,
      index: m.index,
      cycleInterval: m.cycleInterval || 4.0,
      loop: Boolean(m.loop),
      active: false,
      completed: false,
      startTime: 0,
      fraction: 0.0,
      opacity: m.initialOpacity ?? 1.0, // Period 1998 monolith.wrl starts opaque (1.0)
      lightIntensity: 0.0,
    }));
    this.byId = new Map(this.monoliths.map((m) => [m.id, m]));
  }

  trigger(monolithId) {
    const m = this.byId.get(monolithId);
    if (!m) return false;
    // Period VRML97 TimeSensor semantics: non-looping timer starts/restarts only when inactive
    if (!m.active) {
      m.active = true;
      m.completed = false;
      m.startTime = this.time;
    }
    return true;
  }

  /**
   * Curator reset (not authored in 1998 monolith.wrl — clearly labeled in UI).
   */
  resetAll() {
    for (const m of this.monoliths) {
      m.active = false;
      m.completed = false;
      m.fraction = 0.0;
      m.opacity = 1.0;
      m.lightIntensity = 0.0;
    }
  }

  step(deltaSeconds) {
    const dt = Math.max(0, Math.min(0.25, deltaSeconds));
    this.time += dt;
    for (const m of this.monoliths) {
      if (m.active) {
        const elapsed = this.time - m.startTime;
        const frac = Math.min(1.0, elapsed / m.cycleInterval);
        m.fraction = frac;
        m.opacity = Math.max(0.0, 1.0 - frac);
        m.lightIntensity = frac;
        if (elapsed >= m.cycleInterval) {
          m.active = false;
          m.completed = true;
          // Hold final revealed state (1998 monolith.wrl has no authored fade-back route)
          m.fraction = 1.0;
          m.opacity = 0.0;
          m.lightIntensity = 1.0;
        }
      }
    }
  }

  getState() {
    return this.monoliths.map((m) => ({
      id: m.id,
      active: m.active,
      completed: m.completed,
      fraction: Number(m.fraction.toFixed(4)),
      opacity: Number(m.opacity.toFixed(4)),
      lightIntensity: Number(m.lightIntensity.toFixed(4)),
      cycleInterval: m.cycleInterval,
    }));
  }
}

export class KeyboardSim {
  constructor(sceneData, audioUrl) {
    this.time = 0;
    this.audioUrl = audioUrl;
    this.keys = (sceneData.keys || []).map((k) => ({
      ...k,
      pressed: false,
      pressAnim: 0,
      lastTriggeredAt: -10,
      glow: 0,
    }));
    this.byId = new Map(this.keys.map((k) => [k.id, k]));
    this.byHotkey = new Map();
    for (const k of this.keys) {
      if (k.desktopHotkey) this.byHotkey.set(k.desktopHotkey.toLowerCase(), k);
    }

    this.audioCtx = null;
    this.audioBuffer = null;
    this.rawSamples = null;
    this.muted = true;
    this.lastPlayedKey = null;
    this.activeVoices = 0;
    this.activeSources = new Set();
    this.voiceGen = 0;
    this.audioLoadPromise = null;
    this.demoSequence = null;
  }

  async ensureAudioLoaded() {
    if (this.audioBuffer) return;
    if (this.audioLoadPromise) return this.audioLoadPromise;
    this.audioLoadPromise = (async () => {
      try {
        const res = await fetch(this.audioUrl);
        if (!res.ok || this._disposed) return;
        const arrBuf = await res.arrayBuffer();
        if (this._disposed) return;
        const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextCtor) return;
        if (!this.audioCtx) this.audioCtx = new AudioContextCtor();
        const decoded = await this.audioCtx.decodeAudioData(arrBuf.slice(0));
        if (this._disposed) return;
        this.audioBuffer = decoded;
        this.rawSamples = decoded.getChannelData(0);
      } catch (err) {
        console.warn('Keyboard audio load skipped:', err);
      } finally {
        if (!this.audioBuffer) this.audioLoadPromise = null;
      }
    })();
    return this.audioLoadPromise;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (this.muted) {
      this.stopAllVoices?.();
    } else {
      // B-06: instantiate AudioContext synchronously inside user-gesture path!
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !this.audioCtx) this.audioCtx = new AC();
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
      this.ensureAudioLoaded().then(() => {
        if (!this.muted && !this._disposed && this.audioCtx && this.audioCtx.state === 'suspended') {
          this.audioCtx.resume().catch(() => {});
        }
      }).catch(() => {});
    }
  }

  triggerKey(keyId, { forceVisual = true } = {}) {
    const k = this.byId.get(keyId);
    if (!k) return null;
    k.lastTriggeredAt = this.time;
    k.glow = 1.0;
    if (forceVisual) k.pressAnim = 1.0;
    this.lastPlayedKey = { id: k.id, pitch: k.pitch, triggeredAt: this.time, isBlack: k.isBlack };

    if (!this.muted) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !this.audioCtx) this.audioCtx = new AC();
      if (this.audioCtx && this.audioCtx.state === 'suspended') this.audioCtx.resume().catch(() => {});
      const gen = this.voiceGen;
      this.ensureAudioLoaded().then(() => {
        try {
          if (this.muted || this._disposed || gen !== this.voiceGen || !this.audioCtx || !this.audioBuffer) return;
          if (this.audioCtx.state === 'suspended') this.audioCtx.resume().catch(() => {});
          const src = this.audioCtx.createBufferSource();
          src.buffer = this.audioBuffer;
          src.playbackRate.value = k.pitch;
          const gain = this.audioCtx.createGain();
          gain.gain.value = 0.42;
          src.connect(gain);
          gain.connect(this.audioCtx.destination);
          this.activeVoices++;
          this.activeSources.add(src);
          src.onended = () => {
            this.activeSources.delete(src);
            this.activeVoices = Math.max(0, this.activeVoices - 1);
            try { src.disconnect(); gain.disconnect(); } catch {}
          };
          src.start();
        } catch {}
      }).catch(() => {});
    }

    return k;
  }

  stopAllVoices() {
    this.voiceGen += 1;
    for (const src of this.activeSources) {
      try {
        src.stop();
      } catch {
        // already stopped
      }
    }
    this.activeSources.clear();
    this.activeVoices = 0;
  }

  startDemoScale() {
    this.demoSequence = {
      index: 0,
      nextAt: this.time,
      stepDur: 0.28,
    };
  }

  step(deltaSeconds) {
    const dt = Math.max(0, Math.min(0.25, deltaSeconds));
    this.time += dt;

    if (this.demoSequence && this.time >= this.demoSequence.nextAt) {
      const k = this.keys[this.demoSequence.index];
      if (k) {
        this.triggerKey(k.id);
        this.demoSequence.index++;
        this.demoSequence.nextAt = this.time + this.demoSequence.stepDur;
      } else {
        this.demoSequence = null;
      }
    }

    for (const k of this.keys) {
      if (k.pressAnim > 0) k.pressAnim = Math.max(0, k.pressAnim - dt * 3.8);
      if (k.glow > 0) k.glow = Math.max(0, k.glow - dt * 1.4);
    }
  }

  dispose() {
    this._disposed = true;
    this.stopAllVoices?.();
    if (this.audioCtx) {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
    this.audioBuffer = null;
    this.audioLoadPromise = null;
  }
}

function sampleKeys(keys, values, tNorm) {
  if (!keys?.length || !values?.length) return 0;
  if (tNorm <= keys[0]) return values[0];
  if (tNorm >= keys[keys.length - 1]) return values[values.length - 1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (tNorm >= keys[i] && tNorm <= keys[i + 1]) {
      const span = Math.max(1e-6, keys[i + 1] - keys[i]);
      const u = (tNorm - keys[i]) / span;
      return values[i] + (values[i + 1] - values[i]) * u;
    }
  }
  return values[values.length - 1];
}

/**
 * Decoupled simulation controller for David R. Nadeau's 1997 Temple of the Orb (temple.wrl).
 */
export class TempleOrbSim {
  constructor(sceneData, audioUrl = null) {
    const cfg = sceneData?.orbAnimation || {};
    this.orbScaleCycle = cfg.orbScaleCycle ?? 12.0;
    this.orbSpinCycle = cfg.orbSpinCycle ?? 20.0;
    this.ring1Cycle = cfg.ring1Cycle ?? 2.0;
    this.ring2Cycle = cfg.ring2Cycle ?? 2.2;
    this.lightKeys = cfg.lightKeys || [0, 0.5, 1];
    this.lightValues = cfg.lightValues || [0, 1, 0];
    this.scaleKeys = cfg.scaleKeys || [0, 0.3, 0.9, 1];
    this.scaleValues = cfg.scaleValues || [0.001, 3.25, 3.25, 0.001];
    this.audioUrl = audioUrl;

    this.time = 0;
    this.active = false;
    this.startTime = 0;
    this.scale = 0.01;
    this.lightIntensity = 0.0;
    this.orbAngle = 0;
    this.ring1Angle = 0;
    this.ring2Angle = 0;
    this.muted = true;
    this.audioCtx = null;
    this.audioBuffer = null;
    this._activeSource = null;
    this._activeGain = null;
    this._audioGen = 0;
  }

  _stopAudio() {
    this._audioGen += 1;
    if (this._activeSource) {
      try { this._activeSource.stop(); } catch {}
      try { this._activeSource.disconnect(); } catch {}
      this._activeSource = null;
    }
    if (this._activeGain) {
      try { this._activeGain.disconnect(); } catch {}
      this._activeGain = null;
    }
  }

  setMuted(m) {
    this.muted = Boolean(m);
    if (this.muted) this._stopAudio();
  }

  get isAudioPlaying() {
    return Boolean(this._activeSource && !this.muted && this.audioCtx?.state === 'running');
  }

  async _playAudio() {
    if (this.muted || !this.audioUrl) return;
    const gen = ++this._audioGen;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!this.audioCtx) this.audioCtx = new AC();
      if (!this.audioBuffer) {
        const res = await fetch(this.audioUrl);
        if (!res.ok || this.muted || gen !== this._audioGen) return;
        const arr = await res.arrayBuffer();
        if (this.muted || gen !== this._audioGen || !this.audioCtx) return;
        this.audioBuffer = await this.audioCtx.decodeAudioData(arr);
      }
      if (this.muted || gen !== this._audioGen || !this.audioCtx) return;
      if (this.audioCtx.state === 'suspended') await this.audioCtx.resume();
      if (this.muted || gen !== this._audioGen || !this.audioCtx) return;
      const src = this.audioCtx.createBufferSource();
      src.buffer = this.audioBuffer;
      const g = this.audioCtx.createGain();
      g.gain.value = 0.35;
      src.connect(g).connect(this.audioCtx.destination);
      src.onended = () => {
        if (this._activeSource === src) {
          this._activeSource = null;
          this._activeGain = null;
        }
        try { src.disconnect(); g.disconnect(); } catch {}
      };
      try {
        src.start();
      } catch {
        try { src.disconnect(); g.disconnect(); } catch {}
        return;
      }
      if (this.muted || gen !== this._audioGen) {
        try { src.stop(); src.disconnect(); g.disconnect(); } catch {}
        return;
      }
      this._activeSource = src;
      this._activeGain = g;
      if (typeof this.onAudioStart === 'function') {
        try { this.onAudioStart(); } catch {}
      }
    } catch {}
  }

  trigger() {
    if (this.active) return false;
    this._stopAudio();
    this.active = true;
    this.startTime = this.time;
    this._playAudio();
    return true;
  }

  step(deltaSeconds) {
    const dt = Math.max(0, Math.min(0.25, deltaSeconds));
    this.time += dt;
    if (!this.active) return;

    const elapsed = this.time - this.startTime;
    const cycle = this.orbScaleCycle > 0 ? this.orbScaleCycle : 12.0;
    const tNorm = Math.min(1.0, elapsed / cycle);
    this.scale = sampleKeys(this.scaleKeys, this.scaleValues, tNorm);
    this.lightIntensity = sampleKeys(this.lightKeys, this.lightValues, tNorm);
    this.orbAngle = ((elapsed / this.orbSpinCycle) % 1) * Math.PI * 2;
    this.ring1Angle = -((elapsed / this.ring1Cycle) % 1) * Math.PI * 2;
    this.ring2Angle = ((elapsed / this.ring2Cycle) % 1) * Math.PI * 2;

    if (elapsed >= this.orbScaleCycle) {
      this._stopAudio();
      this.active = false;
      this.scale = 0.01;
      this.lightIntensity = 0.0;
    }
  }

  getState() {
    return {
      active: this.active,
      scale: Number(this.scale.toFixed(4)),
      lightIntensity: Number(this.lightIntensity.toFixed(4)),
      orbAngle: Number(this.orbAngle.toFixed(4)),
      ring1Angle: Number(this.ring1Angle.toFixed(4)),
      ring2Angle: Number(this.ring2Angle.toFixed(4)),
    };
  }

  dispose() {
    this._stopAudio();
    this.active = false;
    if (this.audioCtx) {
      this.audioCtx.close().catch(() => {});
      this.audioCtx = null;
    }
    this.audioBuffer = null;
  }
}

/**
 * Decoupled simulation & carnival timing mini-game for David R. Nadeau's 1997
 * Squishy Ball (squisher.wrl). Exact 2.0s cycle: left/right balls swing inward
 * from ±0.5 rad to ±0.2 rad, crushing the center ball to scale [0.5, 1.4, 1.4]
 * and flashing it from sky blue (0, 0.5, 1) to bright crimson (1, 0, 0).
 */
export class SquisherSim {
  constructor(sceneData) {
    const cfg = sceneData?.squishAnimation || {};
    this.cycleInterval = cfg.cycleInterval ?? 2.0;
    this.time = 0;
    this.phase = 0;
    this.swing1Z = -0.5;
    this.swing2Z = 0.5;
    this.squishScale = [1.0, 1.0, 1.0];
    this.squishColor = [0.0, 0.5, 1.0];
    this.score = 0;
    this.combo = 0;
    this.lastJudgement = null;
    this.lastScoredCycle = -1;
    this.lastHitType = null;
    this.lastHitAt = -10;
  }

  step(deltaSeconds) {
    const dt = Math.max(0, Math.min(0.25, deltaSeconds));
    this.time += dt;
    const ci = this.cycleInterval > 0 ? this.cycleInterval : 2.0;
    this.phase = (this.time % ci) / ci;
    const curCycle = Math.floor(this.time / ci);
    if (curCycle > this.lastScoredCycle && this.phase < 0.15 && this.lastJudgement !== null) {
      this.lastJudgement = null;
      this.lastHitType = null;
    }
    // Triangle wave 0 -> 1 -> 0 peaking at phase = 0.5 (exact VRML key [0.0, 0.5, 1.0])
    const peak = this.phase <= 0.5 ? this.phase * 2 : (1.0 - this.phase) * 2;
    this.swing1Z = -0.5 + peak * 0.3;
    this.swing2Z = 0.5 - peak * 0.3;
    this.squishScale = [1.0 - peak * 0.5, 1.0 + peak * 0.4, 1.0 + peak * 0.4];
    this.squishColor = [peak, 0.5 * (1.0 - peak), 1.0 - peak];
  }

  attemptBoing() {
    const curCycle = Math.floor(this.time / this.cycleInterval);
    if (curCycle === this.lastScoredCycle) {
      return {
        hit: 'locked',
        points: 0,
        combo: this.combo,
        message: 'Already scored this squish — wait for next swing!',
      };
    }
    this.lastScoredCycle = curCycle;
    this.lastHitAt = this.time;
    const distFromPeak = Math.abs(this.phase - 0.5);
    if (distFromPeak <= 0.12) {
      this.combo += 1;
      const pts = 100 * this.combo;
      this.score += pts;
      this.lastHitType = 'perfect';
      this.lastJudgement = `PERFECT SQUISH! +${pts} (${this.combo}× combo)`;
      return { hit: 'perfect', points: pts, combo: this.combo, message: this.lastJudgement };
    }
    if (distFromPeak <= 0.24) {
      this.combo += 1;
      const pts = 50 * this.combo;
      this.score += pts;
      this.lastHitType = 'good';
      this.lastJudgement = `Nice Boing! +${pts} (${this.combo}× combo)`;
      return { hit: 'good', points: pts, combo: this.combo, message: this.lastJudgement };
    }
    this.combo = 0;
    this.lastHitType = 'miss';
    this.lastJudgement = `Missed peak (phase ${this.phase.toFixed(2)}) — try at 0.50!`;
    return { hit: 'miss', points: 0, combo: 0, message: this.lastJudgement };
  }

  getState() {
    return {
      phase: Number(this.phase.toFixed(4)),
      swing1Z: Number(this.swing1Z.toFixed(4)),
      swing2Z: Number(this.swing2Z.toFixed(4)),
      squishScale: this.squishScale.map((v) => Number(v.toFixed(4))),
      squishColor: this.squishColor.map((v) => Number(v.toFixed(4))),
      score: this.score,
      combo: this.combo,
      lastScoredCycle: this.lastScoredCycle,
      lastJudgement: this.lastJudgement,
      lastHitType: this.lastHitType,
    };
  }
}
