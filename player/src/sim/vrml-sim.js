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
    this.audioLoadPromise = null;
    this.demoSequence = null;
  }

  async ensureAudioLoaded() {
    if (this.audioBuffer) return;
    if (this.audioLoadPromise) return this.audioLoadPromise;
    this.audioLoadPromise = (async () => {
      try {
        const res = await fetch(this.audioUrl);
        if (!res.ok) return;
        const arrBuf = await res.arrayBuffer();
        const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextCtor) return;
        if (!this.audioCtx) this.audioCtx = new AudioContextCtor();
        const decoded = await this.audioCtx.decodeAudioData(arrBuf.slice(0));
        this.audioBuffer = decoded;
        this.rawSamples = decoded.getChannelData(0);
      } catch (err) {
        console.warn('Keyboard audio load skipped:', err);
      }
    })();
    return this.audioLoadPromise;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (!this.muted) {
      this.ensureAudioLoaded().then(() => {
        if (this.audioCtx && this.audioCtx.state === 'suspended') {
          this.audioCtx.resume().catch(() => {});
        }
      });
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
      this.ensureAudioLoaded().then(() => {
        if (!this.audioCtx || !this.audioBuffer) return;
        if (this.audioCtx.state === 'suspended') this.audioCtx.resume().catch(() => {});
        const src = this.audioCtx.createBufferSource();
        src.buffer = this.audioBuffer;
        src.playbackRate.value = k.pitch;
        const gain = this.audioCtx.createGain();
        gain.gain.value = 0.42;
        src.connect(gain);
        gain.connect(this.audioCtx.destination);
        this.activeVoices++;
        src.onended = () => {
          this.activeVoices = Math.max(0, this.activeVoices - 1);
        };
        src.start();
      });
    }

    return k;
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
}
