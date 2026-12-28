/**
 * 3D Spatial HRTF Web Audio Engine for Zippieland (tagged NEW).
 * Uses Web Audio PannerNode (panningModel='HRTF', distanceModel='inverse') so
 * sounds stay anchored to real moving 1990s exhibit objects (Whale, Wheel, Dragon,
 * Car Roadsters, etc.) and remain strictly muted until the visitor enables Audio.
 */

import * as THREE from 'three';

export class SpatialAudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.exhibitId = null;
    this.masterGain = null;
    this.emitters = new Map(); // id -> { panner, gain, oscs[], stop() }
    this.chimeStarts = 0;
    this._carRevActive = false;
    this._fwd = new THREE.Vector3();
    this._up = new THREE.Vector3();
    this._pos = new THREE.Vector3();
    this._quat = new THREE.Quaternion();
  }

  _ensureCtx() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _makePanner(x, y, z, refDist = 4, maxDist = 180) {
    const p = this.ctx.createPanner();
    p.panningModel = 'HRTF';
    p.distanceModel = 'inverse';
    p.refDistance = refDist;
    p.maxDistance = maxDist;
    p.rolloffFactor = 1.1;
    p.positionX.value = x;
    p.positionY.value = y;
    p.positionZ.value = z;
    p.connect(this.masterGain);
    return p;
  }

  setExhibit(exhibitId) {
    if (exhibitId === this.exhibitId) return;
    this.clearEmitters();
    this.exhibitId = exhibitId;
    if (this.exhibitId !== 'car') this._carRevActive = false;
    if (this.enabled) this._spawnForExhibit(exhibitId);
  }

  setEnabled(on) {
    const next = Boolean(on);
    if (next === this.enabled) return;
    this.enabled = next;
    if (!this.enabled) {
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.08);
      }
      this.clearEmitters();
      return;
    }
    const ctx = this._ensureCtx();
    if (!ctx) return;
    this.masterGain.gain.setTargetAtTime(0.42, ctx.currentTime, 0.12);
    this._spawnForExhibit(this.exhibitId);
  }

  _spawnForExhibit(id) {
    this.clearEmitters();
    if (!this.ctx || !this.enabled || !id) return;

    if (id === 'scuba') {
      // Whale deep harmonic pulse (tracks live whale world pos!)
      const wp = this._makePanner(120, 40, -250, 18, 420);
      const wg = this.ctx.createGain();
      wg.gain.value = 0.08;
      const wo = this.ctx.createOscillator();
      wo.type = 'sine';
      wo.frequency.value = 68;
      const lfo = this.ctx.createOscillator();
      const lfoG = this.ctx.createGain();
      lfo.frequency.value = 0.18;
      lfoG.gain.value = 18;
      lfo.connect(lfoG).connect(wo.frequency);
      wo.connect(wg).connect(wp);
      wo.start();
      lfo.start();
      this.emitters.set('whale', { panner: wp, gain: wg, nodes: [wo, lfo] });

      // Helm wheel soft resonant hum
      const hp = this._makePanner(140, 4, 0, 6, 90);
      const hg = this.ctx.createGain();
      hg.gain.value = 0.025;
      const ho = this.ctx.createOscillator();
      ho.type = 'triangle';
      ho.frequency.value = 110;
      ho.connect(hg).connect(hp);
      ho.start();
      this.emitters.set('wheel', { panner: hp, gain: hg, nodes: [ho] });
    } else if (id === 'figures') {
      // Dragon low fiery drone
      const dp = this._makePanner(0, 5.2, -5.0, 2.5, 40);
      const dg = this.ctx.createGain();
      dg.gain.value = 0.04;
      const df = this.ctx.createBiquadFilter();
      df.type = 'lowpass';
      df.frequency.value = 190;
      const do1 = this.ctx.createOscillator();
      do1.type = 'sawtooth';
      do1.frequency.value = 52;
      do1.connect(df).connect(dg).connect(dp);
      do1.start();
      this.emitters.set('dragon', { panner: dp, gain: dg, nodes: [do1] });
    } else if (id === 'car') {
      // Retro synth roadster engine idle/rev
      const cp = this._makePanner(0, 2.0, 150, 8, 220);
      const cg = this.ctx.createGain();
      cg.gain.value = 0.045;
      const cf = this.ctx.createBiquadFilter();
      cf.type = 'lowpass';
      cf.frequency.value = 260;
      const co = this.ctx.createOscillator();
      co.type = 'sawtooth';
      co.frequency.value = 46;
      co.connect(cf).connect(cg).connect(cp);
      co.start();
      this.emitters.set('car', { panner: cp, gain: cg, osc: co, filter: cf, nodes: [co] });
      if (this._carRevActive) this.setCarRev(true);
    }
  }

  playChime(freq = 523.25, pos = [0, 1.5, 0], duration = 0.28) {
    if (!this.enabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const p = this._makePanner(pos[0], pos[1], pos[2], 1.8, 36);
    const g = ctx.createGain();
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, ctx.currentTime);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    o.connect(g).connect(p);
    o.start();
    this.chimeStarts += 1;
    o.stop(ctx.currentTime + duration + 0.02);
    o.onended = () => {
      try { o.disconnect(); p.disconnect(); g.disconnect(); } catch {}
    };
  }

  setEmitterPosition(id, x, y, z) {
    const em = this.emitters.get(id);
    if (!em || !this.ctx) return;
    const t = this.ctx.currentTime;
    em.panner.positionX.setValueAtTime(x, t);
    em.panner.positionY.setValueAtTime(y, t);
    em.panner.positionZ.setValueAtTime(z, t);
  }

  setCarRev(revActive) {
    this._carRevActive = Boolean(revActive);
    const em = this.emitters.get('car');
    if (!em || !em.osc || !this.ctx) return;
    const t = this.ctx.currentTime;
    em.osc.frequency.setTargetAtTime(this._carRevActive ? 92 : 46, t, 0.25);
    em.filter.frequency.setTargetAtTime(this._carRevActive ? 540 : 260, t, 0.25);
  }

  updateListener(camera) {
    if (!this.enabled || !this.ctx || !camera) return;
    const L = this.ctx.listener;
    camera.getWorldPosition(this._pos);
    camera.getWorldQuaternion(this._quat);
    camera.getWorldDirection(this._fwd);
    this._up.set(0, 1, 0).applyQuaternion(this._quat);
    const p = this._pos;
    const t = this.ctx.currentTime;
    if (L.positionX) {
      L.positionX.setValueAtTime(p.x, t);
      L.positionY.setValueAtTime(p.y, t);
      L.positionZ.setValueAtTime(p.z, t);
      L.forwardX.setValueAtTime(this._fwd.x, t);
      L.forwardY.setValueAtTime(this._fwd.y, t);
      L.forwardZ.setValueAtTime(this._fwd.z, t);
      L.upX.setValueAtTime(this._up.x, t);
      L.upY.setValueAtTime(this._up.y, t);
      L.upZ.setValueAtTime(this._up.z, t);
    } else if (L.setPosition && L.setOrientation) {
      L.setPosition(p.x, p.y, p.z);
      L.setOrientation(this._fwd.x, this._fwd.y, this._fwd.z, this._up.x, this._up.y, this._up.z);
    }
  }

  clearEmitters() {
    for (const em of this.emitters.values()) {
      for (const n of em.nodes || []) {
        try { n.stop(); } catch {}
        try { n.disconnect(); } catch {}
      }
      try { em.gain.disconnect(); } catch {}
      try { em.panner.disconnect(); } catch {}
    }
    this.emitters.clear();
  }

  dispose() {
    this.enabled = false;
    this.clearEmitters();
    if (this.masterGain) {
      try { this.masterGain.disconnect(); } catch {}
      this.masterGain = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
