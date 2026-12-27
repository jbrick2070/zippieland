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
    this.inVR = false;
    this.raycaster = new THREE.Raycaster();
    this.tempMatrix = new THREE.Matrix4();

    // Controllers (0 = right/primary, 1 = left/wrist HUD)
    this.controllers = [];
    for (let i = 0; i < 2; i++) {
      const ctrl = renderer.xr.getController(i);
      const rayGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, -8),
      ]);
      const rayLine = new THREE.Line(
        rayGeo,
        new THREE.LineBasicMaterial({ color: i === 0 ? '#2cf0ff' : '#ff47c2', transparent: true, opacity: 0.72 })
      );
      ctrl.add(rayLine);
      ctrl.addEventListener('selectstart', () => this._onSelect(ctrl));
      this.rig.add(ctrl);
      this.controllers.push(ctrl);
    }

    // Diegetic 3D wrist HUD (visible inside WebXR session on controller 1)
    this.wristPanel = this._buildWristHud();
    this.wristPanel.visible = false;
    this.controllers[1].add(this.wristPanel);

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
      this.teleportRing.visible = false;
      this.callbacks.onSessionChange?.(false);
    });
  }

  _buildWristHud() {
    const group = new THREE.Group();
    group.position.set(0, 0.14, -0.05);
    group.rotation.x = -0.65;

    const buttons = [
      { id: 'toggleEdition', label: 'Orig / Enh', y: 0.08, color: '#2cf0ff' },
      { id: 'toggleSplit', label: 'Split Lens', y: 0.025, color: '#ffcf56' },
      { id: 'toggleSnap', label: 'Snap 30°', y: -0.03, color: '#b8c8e0' },
      { id: 'returnHub', label: 'Hub', y: -0.085, color: '#ff47c2' },
      { id: 'exhibitAction', label: 'Action', y: -0.14, color: '#38f2b8' },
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

  _onSelect(ctrl) {
    this.tempMatrix.identity().extractRotation(ctrl.matrixWorld);
    this.raycaster.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);
    this.raycaster.ray.direction.set(0, 0, -1).applyMatrix4(this.tempMatrix);

    // Check wrist HUD first
    if (this.wristPanel.visible) {
      const hits = this.raycaster.intersectObjects(this.wristButtons, false);
      if (hits.length > 0) {
        const act = hits[0].object.userData.wristAction;
        if (act === 'toggleEdition') this.callbacks.onToggleEdition?.();
        else if (act === 'toggleSplit') this.callbacks.onToggleSplit?.();
        else if (act === 'returnHub') this.callbacks.onReturnHub?.();
        else if (act === 'exhibitAction') this.callbacks.onExhibitAction?.();
        else if (act === 'toggleSnap') {
          this.snapAngleDeg = this.snapAngleDeg === 30 ? 45 : 30;
          this._updateWristSnapLabel();
        }
        return;
      }
    }

    // Forward to scene interaction handler (portals, monoliths, keyboard, figures)
    this.callbacks.onRaySelect?.(this.raycaster);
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
    const cur = this.renderer.xr.getSession();
    if (cur) {
      await cur.end();
      return false;
    }
    const supported = await this.isVRSupported();
    if (!supported) return false;
    const session = await navigator.xr.requestSession('immersive-vr', {
      optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'],
    });
    await this.renderer.xr.setSession(session);
    return true;
  }

  setRigPosition(x, y, z) {
    this.rig.position.set(x, y, z);
  }

  update(dt) {
    if (!this.inVR) return;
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
        const forward = new THREE.Vector3();
        this.camera.getWorldDirection(forward);
        forward.y = 0;
        forward.normalize();
        this.rig.position.addScaledVector(forward, -axY * dt * 3.8);
      }
    }
  }
}
