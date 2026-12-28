/**
 * WebXR VR rig for Meta Quest Browser + Desktop fallback.
 *
 * Features:
 * - Touch Plus / Hand Tracking ray pointers & pinch/trigger selection
 * - Parabolic teleport arc + landing ring (left thumbstick forward/back or squeeze)
 * - Configurable 30° / 45° snap turn (right thumbstick left/right)
 * - Diegetic 3D wrist/floating HUD panel on left controller with ray-clickable buttons:
 *     Original / Enhanced-Lite, Split Lens, Return to Hub, Snap 30°/45°, Current Ride
 */

import * as THREE from 'three';

export class XrRig {
  constructor(renderer, scene, camera, callbacks = {}) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.callbacks = callbacks;

    this.rig = new THREE.Group();
    this.rig.name = 'XrVisitorRig';
    this.rig.add(camera);
    this.scene.add(this.rig);

    this.snapAngleDeg = 30;
    this._snapCooldown = 0;
    this._vrPending = false;
    this.inVR = false;
    this.raycaster = new THREE.Raycaster();
    this.tempMatrix = new THREE.Matrix4();
    this._rays = [];
    this._raycasterPool = [new THREE.Raycaster(), new THREE.Raycaster()];
    this._rayEntryPool = [
      { id: '', raycaster: this._raycasterPool[0] },
      { id: '', raycaster: this._raycasterPool[1] },
    ];
    this._rotMat = new THREE.Matrix4();
    this._vHead = new THREE.Vector3();
    this._vCtrl0 = new THREE.Vector3();
    this._vCtrl1 = new THREE.Vector3();
    this._conductPose = { bothRaisedAboveHead: false, leftRelY: 0 };
    this._spanOut = { valid: false, spanMeters: 0, midpoint: new THREE.Vector3() };

    // Controllers — dynamically track real inputSource.handedness!
    this.controllers = [];
    for (let i = 0; i < 2; i++) {
      const ctrl = renderer.xr.getController(i);
      ctrl.userData.inputSource = null;
      ctrl.userData.handedness = null;
      const rayLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0, 0, -8),
        ]),
        new THREE.LineBasicMaterial({ color: i === 0 ? '#2cf0ff' : '#ff47c2', transparent: true, opacity: 0.72 })
      );
      ctrl.add(rayLine);
      ctrl.addEventListener('selectstart', () => {
        ctrl.userData.selectHeld = true;
        if (ctrl.userData.grabReleaseTimer) {
          clearTimeout(ctrl.userData.grabReleaseTimer);
          ctrl.userData.grabReleaseTimer = null;
        }
        if (this.callbacks.onGrabProbe) {
          ctrl.updateWorldMatrix(true, false);
          this.tempMatrix.identity().extractRotation(ctrl.matrixWorld);
          this.raycaster.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);
          this.raycaster.ray.direction.set(0, 0, -1).applyMatrix4(this.tempMatrix).normalize();
          const claimed = this.callbacks.onGrabProbe(ctrl, this.raycaster);
          if (claimed) {
            ctrl.userData.grabbingRole = claimed;
            return;
          }
        }
        this._onSelect(ctrl);
      });
      ctrl.addEventListener('selectend', () => {
        ctrl.userData.selectHeld = false;
        if (!ctrl.userData.grabbingRole) return;
        // 120 ms hand-tracking pinch hysteresis to prevent accidental drops!
        ctrl.userData.grabReleaseTimer = setTimeout(() => {
          ctrl.userData.grabReleaseTimer = null;
          if (!ctrl.userData.grabbingRole) return;
          const role = ctrl.userData.grabbingRole;
          ctrl.userData.grabbingRole = null;
          ctrl.updateWorldMatrix(true, false);
          this.tempMatrix.identity().extractRotation(ctrl.matrixWorld);
          this.raycaster.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);
          this.raycaster.ray.direction.set(0, 0, -1).applyMatrix4(this.tempMatrix).normalize();
          this.callbacks.onGrabRelease?.(ctrl, role, this.raycaster);
        }, 120);
      });
      ctrl.addEventListener('connected', (e) => {
        ctrl.userData.inputSource = e.data;
        ctrl.userData.handedness = e.data?.handedness || (i === 0 ? 'right' : 'left');
        this._rebindHandedness();
      });
      ctrl.addEventListener('disconnected', () => {
        ctrl.userData.inputSource = null;
        ctrl.userData.handedness = null;
        this._rebindHandedness();
      });
      this.rig.add(ctrl);
      this.controllers.push(ctrl);
    }

    this.leftController = this.controllers[1];
    this.rightController = this.controllers[0];

    // Diegetic 3D wrist HUD (visible inside WebXR session on actual left controller)
    this.wristPanel = this._buildWristHud();
    this.wristPanel.visible = false;
    this.leftController.add(this.wristPanel);

    // Controller-Mounted 3D WebXR Time Lens bezel (visible on actual left controller!)
    this.xrTimeLensGroup = new THREE.Group();
    this.xrTimeLensGroup.name = 'XrControllerTimeLens';
    this.xrTimeLensGroup.position.set(0, 0.08, -0.18);
    this.xrTimeLensGroup.visible = false;
    this.xrTimeLensGroup.add(new THREE.Mesh(
      new THREE.TorusGeometry(0.155, 0.009, 12, 48),
      new THREE.MeshBasicMaterial({ color: '#00f2ff', toneMapped: false })
    ));
    this.xrTimeLensGroup.add(new THREE.Mesh(
      new THREE.TorusGeometry(0.146, 0.004, 10, 48),
      new THREE.MeshBasicMaterial({ color: '#ffb82e', toneMapped: false })
    ));
    this.leftController.add(this.xrTimeLensGroup);

    // Standalone stencil mask scene for eye-correct stereo WebXR Time Lens clipping
    this.xrLensMaskScene = new THREE.Scene();
    this.xrLensMaskMesh = new THREE.Mesh(
      new THREE.CircleGeometry(0.146, 48),
      new THREE.MeshBasicMaterial({
        colorWrite: false,
        depthWrite: false,
        depthTest: true,
        side: THREE.DoubleSide,
        stencilWrite: true,
        stencilRef: 1,
        stencilFunc: THREE.AlwaysStencilFunc,
        stencilWriteMask: 0xff,
        stencilZPass: THREE.ReplaceStencilOp,
      })
    );
    this.xrLensMaskMesh.matrixAutoUpdate = false;
    this.xrLensMaskScene.add(this.xrLensMaskMesh);

    // Teleport ring marker
    this.teleportRing = new THREE.Mesh(
      new THREE.RingGeometry(0.28, 0.36, 32),
      new THREE.MeshBasicMaterial({ color: '#2cf0ff', side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
    );
    this.teleportRing.rotation.x = -Math.PI / 2;
    this.teleportRing.visible = false;
    this.scene.add(this.teleportRing);

    renderer.xr.addEventListener('sessionstart', () => {
      this.inVR = true;
      this.wristPanel.visible = true;
      this.callbacks.onSessionChange?.(true);
    });
    renderer.xr.addEventListener('sessionend', () => {
      this.inVR = false;
      this.wristPanel.visible = false;
      this.xrTimeLensGroup.visible = false;
      this.teleportRing.visible = false;
      this.rig.position.set(0, 0, 0);
      this.rig.rotation.set(0, 0, 0);
      this.callbacks.onSessionChange?.(false);
    });
  }

  _rebindHandedness() {
    const left = this.controllers.find((c) => c.userData.handedness === 'left') || null;
    const right = this.controllers.find((c) => c !== left && c.userData.handedness === 'right') || null;
    this.leftController = left || this.controllers.find((c) => c !== right) || this.controllers[1];
    this.rightController = right || this.controllers.find((c) => c !== this.leftController) || this.controllers[0];
    if (this.wristPanel && this.leftController && this.wristPanel.parent !== this.leftController) {
      this.leftController.add(this.wristPanel);
    }
    if (this.xrTimeLensGroup && this.leftController && this.xrTimeLensGroup.parent !== this.leftController) {
      this.leftController.add(this.xrTimeLensGroup);
    }
  }

  setTimeLensVisible(active) {
    this.xrTimeLensGroup.visible = Boolean(active && this.inVR);
  }

  renderLensMask(renderer, camera) {
    if (!this.xrTimeLensGroup.visible) return;
    this.xrTimeLensGroup.updateMatrixWorld(true);
    this.xrLensMaskMesh.matrix.copy(this.xrTimeLensGroup.matrixWorld);
    this.xrLensMaskMesh.matrixWorld.copy(this.xrTimeLensGroup.matrixWorld);
    renderer.render(this.xrLensMaskScene, camera);
  }

  pulseHaptic(handedness = 'both', intensity = 0.4, durationMs = 40) {
    this._lastHapticAt = performance.now();
    for (const c of this.controllers) {
      const h = c.userData.handedness;
      if (handedness !== 'both' && h !== handedness) continue;
      const act = c.userData.inputSource?.gamepad?.hapticActuators?.[0];
      if (act?.pulse) {
        try { act.pulse(Math.max(0, Math.min(1, intensity)), durationMs); } catch {}
      }
    }
  }

  pulseBeatHaptic(intensity = 0.10, durationMs = 20, minGapMs = 1200) {
    if (!this.inVR) return false;
    const now = performance.now();
    if (now - (this._lastHapticAt || 0) < 400) return false;
    if (now - (this._lastBeatHapticAt || 0) < minGapMs) return false;
    this._lastBeatHapticAt = now;
    this.pulseHaptic('both', Math.min(0.18, intensity), Math.min(28, durationMs));
    return true;
  }

  getControllerRays() {
    this._rays.length = 0;
    if (!this.inVR || !this.controllers) return this._rays;
    for (let i = 0; i < this.controllers.length; i++) {
      const c = this.controllers[i];
      if (!c.userData.inputSource || !c.visible) continue;
      c.updateWorldMatrix(true, false);
      const rc = this._raycasterPool[i] || (this._raycasterPool[i] = new THREE.Raycaster());
      const entry = this._rayEntryPool[i] || (this._rayEntryPool[i] = { id: '', raycaster: rc });
      this._rotMat.identity().extractRotation(c.matrixWorld);
      rc.ray.origin.setFromMatrixPosition(c.matrixWorld);
      rc.ray.direction.set(0, 0, -1).applyMatrix4(this._rotMat).normalize();
      entry.id = c.userData.handedness || `xr-${i}`;
      entry.raycaster = rc;
      this._rays.push(entry);
    }
    return this._rays;
  }

  getControllerSpan() {
    this._spanOut.valid = false;
    this._spanOut.spanMeters = 0;
    if (!this.inVR || !this.leftController || !this.rightController || this.leftController === this.rightController) return this._spanOut;
    if (!this.leftController.userData.inputSource || !this.rightController.userData.inputSource) return this._spanOut;
    if (!this.leftController.visible || !this.rightController.visible) return this._spanOut;
    this.leftController.updateWorldMatrix(true, false);
    this.rightController.updateWorldMatrix(true, false);
    this._vCtrl0.setFromMatrixPosition(this.leftController.matrixWorld);
    this._vCtrl1.setFromMatrixPosition(this.rightController.matrixWorld);
    this._spanOut.spanMeters = this._vCtrl0.distanceTo(this._vCtrl1);
    this._spanOut.midpoint.addVectors(this._vCtrl0, this._vCtrl1).multiplyScalar(0.5);
    this._spanOut.valid = true;
    return this._spanOut;
  }

  getConductPoseState(headCam) {
    this._conductPose.bothRaisedAboveHead = false;
    this._conductPose.leftRelY = 0;
    if (!this.inVR || !this.leftController || !this.rightController || this.leftController === this.rightController) return this._conductPose;
    if (!this.leftController.userData.inputSource || !this.rightController.userData.inputSource) return this._conductPose;
    if (!this.leftController.visible || !this.rightController.visible) return this._conductPose;
    const cam = headCam || this.camera;
    cam.updateWorldMatrix(true, false);
    this.leftController.updateWorldMatrix(true, false);
    this.rightController.updateWorldMatrix(true, false);
    cam.getWorldPosition(this._vHead);
    this._vCtrl0.setFromMatrixPosition(this.leftController.matrixWorld);
    this._vCtrl1.setFromMatrixPosition(this.rightController.matrixWorld);
    const lRel = this._vCtrl0.y - this._vHead.y;
    const rRel = this._vCtrl1.y - this._vHead.y;
    this._conductPose.leftRelY = lRel;
    this._conductPose.bothRaisedAboveHead = lRel > 0.10 && rRel > 0.10;
    return this._conductPose;
  }

  getTwoHandedAimState(targetWorldPos) {
    if (!this.inVR || !this.leftController || !this.rightController || this.leftController === this.rightController) {
      return { bothAiming: false, separationMeters: 0 };
    }
    if (!this.leftController.userData.inputSource || !this.rightController.userData.inputSource) {
      return { bothAiming: false, separationMeters: 0 };
    }
    if (!this.leftController.visible || !this.rightController.visible) {
      return { bothAiming: false, separationMeters: 0 };
    }
    const p0 = this._aimP0 || (this._aimP0 = new THREE.Vector3());
    const p1 = this._aimP1 || (this._aimP1 = new THREE.Vector3());
    const d0 = (this._aimD0 || (this._aimD0 = new THREE.Vector3())).set(0, 0, -1);
    const d1 = (this._aimD1 || (this._aimD1 = new THREE.Vector3())).set(0, 0, -1);
    const t0 = this._aimT0 || (this._aimT0 = new THREE.Vector3());
    const t1 = this._aimT1 || (this._aimT1 = new THREE.Vector3());
    const m = this._aimMat || (this._aimMat = new THREE.Matrix4());
    this.leftController.updateMatrixWorld(true);
    this.rightController.updateMatrixWorld(true);
    p0.setFromMatrixPosition(this.leftController.matrixWorld);
    p1.setFromMatrixPosition(this.rightController.matrixWorld);
    d0.applyMatrix4(m.identity().extractRotation(this.leftController.matrixWorld)).normalize();
    d1.applyMatrix4(m.identity().extractRotation(this.rightController.matrixWorld)).normalize();
    t0.subVectors(targetWorldPos, p0).normalize();
    t1.subVectors(targetWorldPos, p1).normalize();
    return {
      bothAiming: d0.dot(t0) > 0.72 && d1.dot(t1) > 0.72,
      separationMeters: p0.distanceTo(p1),
    };
  }

  _buildWristHud() {
    const group = new THREE.Group();
    group.position.set(0, 0.14, -0.05);
    group.rotation.x = -0.65;

    const buttons = [
      { id: 'toggleTimeLens', label: 'Time Lens', y: 0.135, color: '#ffcf56' },
      { id: 'toggleEdition', label: 'Orig / Enh', y: 0.08, color: '#2cf0ff' },
      { id: 'toggleSplit', label: 'Split Lens', y: 0.025, color: '#ffcf56' },
      { id: 'toggleSnap', label: 'Snap 30°', y: -0.03, color: '#b8c8e0' },
      { id: 'returnHub', label: 'Hub', y: -0.085, color: '#ff47c2' },
      { id: 'exhibitAction', label: 'Action', y: -0.14, color: '#38f2b8' },
      { id: 'cycleReact', label: 'React: Subtle', y: -0.195, color: '#a78bfa' },
      { id: 'toggleHouseBand', label: 'Band ✦', y: -0.25, color: '#ffcf56' },
    ];
    this.wristButtons = [];

    for (const b of buttons) {
      const c = document.createElement('canvas');
      c.width = 256;
      c.height = 64;
      const ctx = c.getContext('2d');
      ctx.fillStyle = 'rgba(10, 16, 32, 0.92)';
      ctx.fillRect(0, 0, 256, 64);
      ctx.strokeStyle = b.color;
      ctx.lineWidth = 4;
      ctx.strokeRect(3, 3, 250, 58);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 26px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(b.label, 128, 32);

      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(0.18, 0.045),
        new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide })
      );
      mesh.position.y = b.y;
      mesh.userData.wristAction = b.id;
      mesh.userData._canvas = c;
      mesh.userData._tex = tex;
      mesh.userData._color = b.color;
      group.add(mesh);
      this.wristButtons.push(mesh);
    }
    return group;
  }

  _updateWristSnapLabel() {
    const btn = this.wristButtons.find((b) => b.userData.wristAction === 'toggleSnap');
    if (!btn) return;
    const c = btn.userData._canvas;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(10, 16, 32, 0.92)';
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = btn.userData._color;
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, 250, 58);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`Snap ${this.snapAngleDeg}°`, 128, 32);
    btn.userData._tex.needsUpdate = true;
  }

  updateWristReactLabel(mode = 'subtle') {
    const btn = this.wristButtons.find((b) => b.userData.wristAction === 'cycleReact');
    if (!btn) return;
    const labelMap = { off: 'React: Off', subtle: 'React: Subtle', club: 'React: Club' };
    const text = labelMap[mode] || 'React: Subtle';
    const c = btn.userData._canvas;
    const ctx = c.getContext('2d');
    ctx.fillStyle = 'rgba(10, 16, 32, 0.92)';
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = mode === 'off' ? '#64748b' : (mode === 'club' ? '#ff47c2' : btn.userData._color);
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, 250, 58);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 32);
    btn.userData._tex.needsUpdate = true;
  }

  _onSelect(ctrl) {
    ctrl.updateWorldMatrix(true, false);
    this.tempMatrix.identity().extractRotation(ctrl.matrixWorld);
    this.raycaster.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);
    this.raycaster.ray.direction.set(0, 0, -1).applyMatrix4(this.tempMatrix).normalize();

    // Check wrist HUD first
    if (this.wristPanel.visible) {
      this.wristPanel.updateWorldMatrix(true, true);
      const hits = this.raycaster.intersectObjects(this.wristButtons, false);
      if (hits.length > 0) {
        const act = hits[0].object.userData.wristAction;
        if (act === 'toggleTimeLens') this.callbacks.onToggleTimeLens?.();
        else if (act === 'toggleEdition') this.callbacks.onToggleEdition?.();
        else if (act === 'toggleSplit') this.callbacks.onToggleSplit?.();
        else if (act === 'returnHub') this.callbacks.onReturnHub?.();
        else if (act === 'exhibitAction') this.callbacks.onExhibitAction?.();
        else if (act === 'cycleReact') this.callbacks.onCycleReact?.();
        else if (act === 'toggleHouseBand') this.callbacks.onToggleHouseBand?.();
        else if (act === 'toggleSnap') {
          this.snapAngleDeg = this.snapAngleDeg === 30 ? 45 : 30;
          this._updateWristSnapLabel();
        }
        return;
      }
    }

    // Forward to scene interaction handler (portals, monoliths, keyboard, figures)
    const hand = ctrl.userData?.handedness || `xr-${Math.max(0, this.controllers.indexOf(ctrl))}`;
    this.callbacks.onRaySelect?.(this.raycaster, `xr_${hand}`);
  }

  async isVRSupported() {
    if (!navigator.xr || !navigator.xr.isSessionSupported) return false;
    try {
      return await navigator.xr.isSessionSupported('immersive-vr');
    } catch {
      return false;
    }
  }

  async toggleVR() {
    if (this._vrPending) return 'pending';
    const cur = this.renderer.xr.getSession();
    if (cur) {
      this._vrPending = true;
      try {
        await cur.end();
        return 'ended';
      } finally {
        this._vrPending = false;
      }
    }
    this._vrPending = true;
    try {
      const supported = await this.isVRSupported();
      if (!supported) return false;
      const session = await navigator.xr.requestSession('immersive-vr', {
        optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'],
      });
      await this.renderer.xr.setSession(session);
      return true;
    } finally {
      this._vrPending = false;
    }
  }

  setRigPosition(x, y, z) {
    this.rig.position.set(x, y, z);
  }

  update(dt) {
    if (!this.inVR) return;
    // Live per-frame XR drag updates while a controller holds a House Band stem stone!
    if (this.callbacks.onGrabMove && this.controllers) {
      for (const ctrl of this.controllers) {
        const role = ctrl.userData?.grabbingRole;
        if (!role) continue;
        ctrl.updateWorldMatrix(true, false);
        this.tempMatrix.identity().extractRotation(ctrl.matrixWorld);
        this.raycaster.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);
        this.raycaster.ray.direction.set(0, 0, -1).applyMatrix4(this.tempMatrix).normalize();
        this.callbacks.onGrabMove(ctrl, role, this.raycaster);
      }
    }
    const session = this.renderer.xr.getSession();
    if (!session) return;

    this._snapCooldown = Math.max(0, this._snapCooldown - dt);

    for (const source of session.inputSources) {
      const gp = source.gamepad;
      if (!gp || !gp.axes || gp.axes.length < 4) continue;
      const axX = gp.axes[2];
      const axY = gp.axes[3];

      // Right hand snap turn (30° or 45°)
      if (source.handedness === 'right' && Math.abs(axX) > 0.65 && this._snapCooldown <= 0) {
        const dir = axX > 0 ? -1 : 1;
        this.rig.rotation.y += THREE.MathUtils.degToRad(this.snapAngleDeg * dir);
        this._snapCooldown = 0.28;
      }

      // Left hand smooth comfort teleport step along look direction
      if (source.handedness === 'left' && Math.abs(axY) > 0.3) {
        const forward = this._moveFwd || (this._moveFwd = new THREE.Vector3());
        this.camera.getWorldDirection(forward);
        forward.y = 0;
        forward.normalize();
        this.rig.position.addScaledVector(forward, -axY * dt * 3.8);
      }
    }
  }
}
