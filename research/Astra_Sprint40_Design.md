codex : OpenAI Codex v0.180.0-alpha.5.1
At line:31 char:18
+ ... = $prompt | codex exec -m gpt-6.3-astra --effort high -s read-only -C ...
+                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (OpenAI Codex v0.180.0-alpha.5.1:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
 
--------
workdir: d:\zippieland
model: gpt-6.3-astra
provider: openai
approval: never
sandbox: read-only
reasoning effort: high
reasoning summaries: none
session id: 01a2bcb2-56d3-7ad1-b123-2cc0cf4a0e6e
--------
user
You are Codex Astra designing Milestone Sprint 40 for Zippieland (D:\zippieland), branch 
feat/overnight-webxr-vertical-slice:
**1992 Virtual Hand — "The First Touch"** (0 Meshy credits, zero AI meshes, Enhanced-only procedural layer inside 
enhancedExtrasGroup, Original/Split/Time Lens/X-Ray untouched!).

Also inspect player/src/sim/hand-rig.js, exhibits/hand/scene/scene.json, and player/src/main.js (Slab World 
buildSlabLightMemoryFx/stepSlabLightMemory for the 3 Astra #39 carryover fixes!).

Key verified facts:
- 11 exact segments in HANDSM.FIG (segnum 0..10):
  palm (0), thumb_proximal (1), thumb_distal (2), index_proximal (3), index_distal (4), middle_proximal (5), 
middle_distal (6), ring_proximal (7), ring_distal (8), pinky_proximal (9), pinky_distal (10).
- Distal segment IDs:
  handsm.palm.thumb.thumb_distal, handsm.palm.index_finger.index_distal, handsm.palm.middle_finger.middle_distal, 
handsm.palm.ring_finger.ring_distal, handsm.palm.pinky.pinky_distal.
- Poses in VirtualHandSim: open, wave, pinch, peace, fist (default: wave). Note: applyXrHand() exists for real Quest 3 
XRHand tracking!
- Camera Front Palm viewpoint: pos [0.05, 1.02, 2.25], target [0, 0.85, 0]. Plinth top sits around y=0.53 (verify from 
scene/edition-binder.js).
- Dock buttons at 1440px currently include 3 viewpoints + 5 pose buttons — very wide!

Give a crisp, concrete implementation spec for Sprint 40:
1. **Exact visual choreography & phases** (e.g. awakening -> trails -> pinch_universe -> palm_constellation -> 
silhouette -> fade -> idle, triggered by G / Touch (G) / live XR pinch-then-open OR auto-driven smoothly on desktop so 
Playwright sees every beat cleanly without mutating the 1992 hand in Original!):
   - 5 luminous fingertip trails attached to the real world-space distal tip offsets (computed from each distal 
segment's Box3 or local +Y tip!)
   - Pinch birthing a tiny rotating wireframe universe (nested wireframe orbits/polyhedra/star ring!) right between 
thumb & index fingertips
   - Open palm releasing a constellation of miniature procedural museum landmarks (distinct iconic tiny wireframe 
miniatures: whale, monolith, prism, stairway, keyboard, hand/castle!) orbiting gently above the palm
   - Resolving into a single luminous 1992 hand silhouette halo/wireframe echo (derived read-only from the real 
HANDSM.FIG meshes!)
   - Clean audio (muted-safe harmonic scale), crisp toast/banner hygiene, single-disposed GPU ownership, and 10-cycle 
stress safety.
2. **Exact 3 Astra #39 Slab World carryover fixes** in player/src/main.js (concise code approach):
   - Timed contact waypoints syncing spark & Cyan/Magenta reactions (no 0.4s reset!)
   - Earlier ribbon dissolve during gather so 13c belongs purely to the 7 filaments
   - Base-anchored unity beam Y position alongside scaling during ignition.
3. **Dock layout** keeping Enter VR right edge <= 1438px at 1440px.
4. **QA shots (12b, 12c, 12d — keeping 12_virtual_hand_1992.png untouched)** and exact assertions (irst_touch_proven 
+ Slab carryover checks).
5. **Design seed for Sprint 41** (next world, 0 cr, zero AI meshes).

codex
I’ll trace the hand rig, edition controls, Slab timing, and Playwright checks so the spec uses the repo’s actual 
geometry and test hooks.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git branch --show-current; git status 
--short; Get-ChildItem -Name; Get-Content player/src/sim/hand-rig.js; rg -n 
'SlabLightMemory|[Hh]andSim|enhancedExtrasGroup|[Ss]lab[Mm]emory|[Hh]andPose|[Hh]andRig' player/src/main.js" in 
D:\zippieland
 exited 1 in 284ms:
feat/overnight-webxr-vertical-slice
commissions
credits
exhibits
player
qa_screenshots
research
shared
sources
tools
.gitignore
LICENSE
MORNING_REPORT.md
package.json
README.md
SPRINT_IMPROVEMENT_PLAN.md
THIRD_PARTY_NOTICES.md
Zippieland_Development_Brief.md
Zippieland_Scoping_Spec.md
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

function degToQuat(rx, ry, rz) {
  const e = new THREE.Euler(
    THREE.MathUtils.degToRad(rx),
    THREE.MathUtils.degToRad(ry),
    THREE.MathUtils.degToRad(rz),
    'YXZ'
  );
  return new THREE.Quaternion().setFromEuler(e);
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

  _setTargetsFromPose(name) {
    const table = POSES[name] || POSES.open;
    for (const seg of this.segments) {
      const target = table[seg.role] || seg.restRotDeg || [0, 0, 0];
      seg.targetDeg = [...target];
    }
  }

  step(dt) {
    this.time += dt;
    const lerp = 1 - Math.exp(-dt * 8.5);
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
    const getPos = (jointName) => {
      const joint = hand.get(jointName);
      if (!joint) return null;
      const pose = xrFrame.getJointPose(joint, referenceSpace);
      if (!pose) return null;
      const p = pose.transform.position;
      return new THREE.Vector3(p.x, p.y, p.z);
    };

    const curlAngle = (a, b, c) => {
      const pA = getPos(a);
      const pB = getPos(b);
      const pC = getPos(c);
      if (!pA || !pB || !pC) return null;
      const v1 = pA.sub(pB).normalize();
      const v2 = pC.sub(pB).normalize();
      const ang = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(v1.dot(v2), -1, 1)));
      return -Math.max(0, 180 - ang);
    };

    const map = {
      index_proximal: curlAngle('wrist', 'index-finger-metacarpal', 'index-finger-phalanx-intermediate'),
      index_distal: curlAngle('index-finger-phalanx-proximal', 'index-finger-phalanx-intermediate', 
'index-finger-tip'),
      middle_proximal: curlAngle('wrist', 'middle-finger-metacarpal', 'middle-finger-phalanx-intermediate'),
      middle_distal: curlAngle('middle-finger-phalanx-proximal', 'middle-finger-phalanx-intermediate', 
'middle-finger-tip'),
      ring_proximal: curlAngle('wrist', 'ring-finger-metacarpal', 'ring-finger-phalanx-intermediate'),
      ring_distal: curlAngle('ring-finger-phalanx-proximal', 'ring-finger-phalanx-intermediate', 'ring-finger-tip'),
      pinky_proximal: curlAngle('wrist', 'pinky-finger-metacarpal', 'pinky-finger-phalanx-intermediate'),
      pinky_distal: curlAngle('pinky-finger-phalanx-proximal', 'pinky-finger-phalanx-intermediate', 
'pinky-finger-tip'),
      thumb_proximal: curlAngle('wrist', 'thumb-metacarpal', 'thumb-phalanx-distal'),
      thumb_distal: curlAngle('thumb-metacarpal', 'thumb-phalanx-distal', 'thumb-tip'),
    };

    this.xrActive = true;
    for (const seg of this.segments) {
      if (map[seg.role] !== null && map[seg.role] !== undefined) {
        seg.targetDeg[0] = map[seg.role];
      }
    }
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
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:109
+ ... t-ChildItem -Name; Get-Content player/src/sim/hand-rig.js; rg -n 'Sla ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path player/src/main.js 
-Pattern 'SlabLightMemory|handSim|enhancedExtrasGroup|slabMemory|handPose|handRig|\\bhand\\b' | ForEach-Object { 
\""'$($_.LineNumber) $($_.Line.Trim())" }; Select-String -Path player/src/scene/edition-binder.js -Pattern 
'"'hand|plinth|extras' ; Get-ChildItem player -Name; Get-ChildItem tools -Name; "'$s=Get-Content -Raw 
exhibits/hand/scene/scene.json|ConvertFrom-Json; $s.PSObject.Properties.Name; $s.handSegments | Format-Table; 
$s.placements[0] | ConvertTo-Json -Depth 5' in D:\zippieland
 succeeded in 311ms:
17 import { VirtualHandSim } from './sim/hand-rig.js';
294 slabLightMemory: {
340 handSim: null,
416 case 'hand': return { bgHex: '#0b1020', exposure: 1.0 };
482 } else if (id === 'hand') {
617 } else if (exhibitId === 'hand') {
714 cancelSlabLightMemory();
764 if (state.slabLightMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
765 cancelSlabLightMemory();
834 disposeSlabLightMemory();
881 state.handSim = null;
1001 hud.showToast('1992 REMEMBERS YOU. � The hand waves back.', 3400);
1157 exhibitStage.add(bound.enhancedExtrasGroup);
1166 if (exhibitId === 'hand') {
1167 state.handSim = new VirtualHandSim(bound.sceneData);
1168 for (const poseName of state.handSim.getPoseNames()) {
1170 id: `btn-hand-${poseName}`,
1173 state.handSim?.setPose(poseName);
1174 document.querySelectorAll('[id^="btn-hand-"]').forEach((el) => {
1175 el.classList.toggle('active', el.id === `btn-hand-${poseName}`);
1178 hud.showToast(`1992 Virtual Hand pose: ${poseName}`);
1209 label: 'Highlight Robot Hand Chain',
1313 onClick: () => triggerSlabLightMemory(),
1649 bound.enhancedExtrasGroup.add(bubbles);
1674 bound.enhancedExtrasGroup.add(banner);
1749 function disposeSlabLightMemory() {
1750 const sl = state.slabLightMemory;
1781 function cancelSlabLightMemory() {
1782 const sl = state.slabLightMemory;
1784 disposeSlabLightMemory();
1822 function buildSlabLightMemoryFx(bound) {
1823 const sl = state.slabLightMemory;
1824 disposeSlabLightMemory();
1828 root.name = 'SlabLightMemoryRoot';
1829 bound.enhancedExtrasGroup.add(root);
1835 // Shared geometries disposed ONCE in disposeSlabLightMemory()!
2115 function triggerSlabLightMemory() {
2127 const sl = state.slabLightMemory;
2129 cancelSlabLightMemory();
2132 buildSlabLightMemoryFx(state.bound);
2144 function stepSlabLightMemory(dt = 0) {
2145 const sl = state.slabLightMemory;
2166 triggerSlabLightMemory();
2180 cancelSlabLightMemory();
2187 disposeSlabLightMemory();
2289 { id: 'time_traveler',    color: '#ff6ad5', ox: 0.59,  oy: 0.12,  kind: 'hand' },
2398 } else if (kind === 'hand') {
2444 bound.enhancedExtrasGroup.add(root);
2841 bound.enhancedExtrasGroup.add(root);
3194 state.bound.enhancedExtrasGroup.add(root);
3566 bound.enhancedExtrasGroup.add(root);
3569 // Soft additive hand-echo spark texture (shared across sprites, disposed cleanly on root exit)
3827 // Record circular hand pose history (48 entries) for 0-680ms delayed echoes
3909 // Sweeping cyan-white wave with 3 fading afterimages on desktop, or delayed VR hand echo
4124 bound.enhancedExtrasGroup.add(rg);
4155 bound.enhancedExtrasGroup.add(pg);
4189 bound.enhancedExtrasGroup.add(banner);
4432 bound.enhancedExtrasGroup.add(fg);
4513 bound.enhancedExtrasGroup.add(banner);
4802 bound.enhancedExtrasGroup.add(ringMesh);
4826 bound.enhancedExtrasGroup.add(trailPoints);
4860 bound.enhancedExtrasGroup.add(banner);
5111 bound.enhancedExtrasGroup.add(ring);
5117 bound.enhancedExtrasGroup.add(aisleLight);
5178 bound.enhancedExtrasGroup.add(banner);
5573 cancelSlabLightMemory();
5914 if (k === 'hand') triggerGapHighFive();
6158 triggerSlabLightMemory();
6312 if (state.handSim) {
6313 state.handSim.step(dt);
6314 state.handSim.applyToNodeMap(state.bound.origNodes);
6315 state.handSim.applyToNodeMap(state.bound.enhNodes);
6316 state.handSim.applyToNodeMap(state.bound.xrayNodes);
6335 stepSlabLightMemory(dt);
6459 state.bound.enhancedExtrasGroup.visible = false;
6472 state.bound.enhancedExtrasGroup.visible = true;
6489 state.bound.enhancedExtrasGroup.visible = false;
6499 state.bound.enhancedExtrasGroup.visible = true;
6525 state.bound.enhancedExtrasGroup.visible = true;
6543 state.bound.enhancedExtrasGroup.visible = false;
6604 state.bound.enhancedExtrasGroup.visible = false;
6619 state.bound.enhancedExtrasGroup.visible = true;
6696 if (state.handSim) state.handSim.step(d);
6716 stepSlabLightMemory(d);
6727 if (state.handSim && state.bound) {
6728 state.handSim.applyToNodeMap(state.bound.origNodes);
6729 state.handSim.applyToNodeMap(state.bound.enhNodes);
6730 state.handSim.applyToNodeMap(state.bound.xrayNodes);
6770 setHandPose: (pose) => {
6771 const ok = state.handSim?.setPose(pose) ?? false;
6773 document.querySelectorAll('[id^="btn-hand-"]').forEach((el) => {
6774 el.classList.toggle('active', el.id === `btn-hand-${pose}`);
6780 triggerSlabLightMemory: () => triggerSlabLightMemory(),
6781 cancelSlabLightMemory: () => cancelSlabLightMemory(),
6782 getSlabLightMemoryState: () => {
6783 const sl = state.slabLightMemory;
6930 hand: Boolean(state.gapChamber?.slots.get('hand')?.loadedCommission),
Select-String : Cannot find path 'D:\zippieland\player\src\scene\edition-binder.js' because it does not exist.
At line:2 char:191
+ ... Trim())" }; Select-String -Path player/src/scene/edition-binder.js -P ...
+                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (D:\zippieland\p...ition-binder.js:String) [Select-String], ItemNotFound 
   Exception
    + FullyQualifiedErrorId : PathNotFound,Microsoft.PowerShell.Commands.SelectStringCommand
 
dist
node_modules
src
index.html
package-lock.json
package.json
studio-ref.html
vite.config.js
assembly
converter
qa
schemaVersion
exhibitId
format
coordinateBasis
globals
viewpoints
placements
handSegments
animations
plgCatalog
diagnostics
uncertaintyLog

segnum role            placementId                             plgFile     restPosRaw      restRotDeg
------ ----            -----------                             -------     ----------      ----------
     0 palm            handsm.palm                             PALM.PLG    {0, -49, 0}     {0, 0, 0} 
     1 thumb_proximal  handsm.palm.thumb                       THUMB.PLG   {-64, 0, -12}   {0, 30, 0}
     2 thumb_distal    handsm.palm.thumb.thumb_distal          THTIP.PLG   {-40, 64, 0}    {0, 90, 0}
     3 index_proximal  handsm.palm.index_finger                FINGER1.PLG {-52, 129, -12} {0, 0, 0} 
     4 index_distal    handsm.palm.index_finger.index_distal   FINGER2.PLG {0, 62, 0}      {0, 0, 0} 
     5 middle_proximal handsm.palm.middle_finger               FINGER1.PLG {-17, 129, -12} {0, 0, 0} 
     6 middle_distal   handsm.palm.middle_finger.middle_distal FINGER2.PLG {0, 74, 0}      {0, 0, 0} 
     7 ring_proximal   handsm.palm.ring_finger                 FINGER1.PLG {17, 129, -12}  {0, 0, 0} 
     8 ring_distal     handsm.palm.ring_finger.ring_distal     FINGER2.PLG {0, 74, 0}      {0, 0, 0} 
     9 pinky_proximal  handsm.palm.pinky                       FINGER1.PLG {52, 129, -12}  {0, 0, 0} 
    10 pinky_distal    handsm.palm.pinky.pinky_distal          FINGER2.PLG {0, 49, 0}      {0, 0, 0} 


{
    "id":  "handsm.palm",
    "recordIndex":  1,
    "kind":  "fig_segment",
    "alias":  "handsm.palm",
    "parentId":  null,
    "plgFile":  "PALM.PLG",
    "segnum":  0,
    "role":  "palm",
    "geometryScale":  [
                          0.25,
                          0.325,
                          0.25
                      ],
    "geometryShift":  [
                          0,
                          0,
                          0
                      ],
    "rawTransform":  {
                         "pos":  [
                                     0,
                                     -49,
                                     0
                                 ],
                         "rotDeg":  [
                                        0,
                                        0,
                                        0
                                    ]
                     },
    "transform":  {
                      "translation":  [
                                          0,
                                          -0.196,
                                          0
                                      ],
                      "rotationQuat":  [
                                           0,
                                           0,
                                           0,
                                           1
                                       ],
                      "scale":  [
                                    1,
                                    1,
                                    1
                                ]
                  },
    "representations":  [
                            {
                                "nodeName":  "handsm.palm::mesh",
                                "runtimeOrdinal":  1,
                                "fileOrdinal":  1,
                                "threshold":  0
                            }
                        ],
    "isMulti":  false
}

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-ChildItem player/src -Recurse -File 
-Name; Get-ChildItem tools/qa -Name; $s=Get-Content -Raw exhibits/hand/scene/scene.json|ConvertFrom-Json; 
$s.viewpoints|ConvertTo-Json -Depth 4; $s.placements | Format-Table 
role,geometryScale,geometryShift,@{n="pos";e={$_.transform.translation}}; Get-Content player/src/main.js | 
Select-Object -Skip 1748 -First 533' in D:\zippieland
 succeeded in 247ms:
main.js
studio-ref.js
style.css
audio\spatial-audio.js
gap\museum-in-the-gap.js
hub\festival-hub.js
sim\hand-rig.js
sim\vrml-sim.js
ui\hud.js
visuals\advanced-shaders.js
visuals\edition-binder.js
visuals\procedural-pbr.js
visuals\underwater-fx.js
xr\xr-rig.js
capture_screenshots.py
[
    {
        "id":  "front",
        "label":  "Front Palm",
        "position":  [
                         0.05,
                         1.02,
                         2.25
                     ],
        "target":  [
                       0,
                       0.85,
                       0
                   ]
    },
    {
        "id":  "side",
        "label":  "Profile Curl",
        "position":  [
                         1.85,
                         1.05,
                         1.1
                     ],
        "target":  [
                       0,
                       0.85,
                       0
                   ]
    },
    {
        "id":  "palmClose",
        "label":  "Finger Pivots",
        "position":  [
                         -0.45,
                         1.25,
                         1.38
                     ],
        "target":  [
                       0,
                       0.92,
                       0
                   ]
    }
]

role            geometryScale       geometryShift pos                                 
----            -------------       ------------- ---                                 
palm            {0.25, 0.325, 0.25} {0, 0, 0}     {0, -0.196, 0}                      
thumb_proximal  {0.25, 0.25, 0.25}  {0, 0, 12}    {-0.256, 0, 0.048}                  
thumb_distal    {0.25, 0.5, 0.25}   {-25, 0, 0}   {-0.16, 0.256, 0}                   
index_proximal  {0.25, 0.625, 0.25} {-12, 0, 0}   {-0.20800000000000002, 0.516, 0.048}
index_distal    {0.25, 0.625, 0.25} {-12, 0, 0}   {0, 0.248, 0}                       
middle_proximal {0.25, 0.75, 0.25}  {-12, 0, 0}   {-0.068, 0.516, 0.048}              
middle_distal   {0.25, 0.75, 0.25}  {-12, 0, 0}   {0, 0.296, 0}                       
ring_proximal   {0.25, 0.75, 0.25}  {-12, 0, 0}   {0.068, 0.516, 0.048}               
ring_distal     {0.25, 0.625, 0.25} {-12, 0, 0}   {0, 0.296, 0}                       
pinky_proximal  {0.25, 0.5, 0.25}   {-12, 0, 0}   {0.20800000000000002, 0.516, 0.048} 
pinky_distal    {0.25, 0.5, 0.25}   {-12, 0, 0}   {0, 0.196, 0}                       


function disposeSlabLightMemory() {
  const sl = state.slabLightMemory;
  if (!sl) return;
  if (sl.root) {
    sl.root.parent?.remove(sl.root);
    sl.root = null;
  }
  for (const g of sl.ownedGeos) g.dispose?.();
  for (const m of sl.ownedMats) m.dispose?.();
  for (const t of sl.ownedTexs) t.dispose?.();
  sl.ownedGeos = [];
  sl.ownedMats = [];
  sl.ownedTexs = [];
  sl.slabNodes = [];
  sl.ribbonCore = null;
  sl.ribbonHalo = null;
  sl.ribbonSpark = null;
  sl.ribbonCurve = null;
  sl.ribbonCurves = [];
  sl.prismGroup = null;
  sl.unityShaft = null;
  sl.unityHalo = null;
  sl.arrivedIds = [];
  sl.emissiveReactionCount = 0;
  sl.transparentReactionCount = 0;
  sl.phase = 'idle';
  sl.startSimTime = 0;
  sl.vrHold = 0;
  const btn = document.getElementById('btn-slabs-light');
  if (btn) btn.classList.remove('active');
}

function cancelSlabLightMemory() {
  const sl = state.slabLightMemory;
  if (!sl || sl.phase === 'idle') return false;
  disposeSlabLightMemory();
  hud.hideToast?.();
  return true;
}

function _makeSlabPoolTex(hexColor) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0.0, hexColor);
  g.addColorStop(0.42, hexColor + '99');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function _makeSlabBeamTex() {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 128;
  const ctx = c.getContext('2d');
  // Top (y=0) fades to transparent; bottom (y=128) is pure white core at prism apex!
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0.0, 'rgba(255,255,255,0)');
  g.addColorStop(0.28, 'rgba(224,246,255,0.22)');
  g.addColorStop(0.68, 'rgba(255,255,255,0.78)');
  g.addColorStop(1.0, 'rgba(255,255,255,1.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildSlabLightMemoryFx(bound) {
  const sl = state.slabLightMemory;
  disposeSlabLightMemory();
  sl.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;

  const root = new THREE.Group();
  root.name = 'SlabLightMemoryRoot';
  bound.enhancedExtrasGroup.add(root);
  sl.root = root;

  const slabDataList = bound.sceneData?.slabs || [];
  const slabById = new Map(slabDataList.map((s) => [s.id, s]));

  // Shared geometries disposed ONCE in disposeSlabLightMemory()!
  const markGeo = new THREE.SphereGeometry(0.11, 14, 10);
  const poolGeo = new THREE.PlaneGeometry(2.8, 2.2);
  poolGeo.rotateX(-Math.PI * 0.5);
  const exitGeo = new THREE.BoxGeometry(0.42, 0.24, 1.35);
  const glintGeo = new THREE.PlaneGeometry(1.96, 3.96);
  const shadowGeo = new THREE.PlaneGeometry(2.3, 2.6);
  shadowGeo.rotateX(-Math.PI * 0.5);
  sl.ownedGeos.push(markGeo, poolGeo, exitGeo, glintGeo, shadowGeo);

  // Build smooth sweeping ribbon curve across all 7 visible contact points at y=3.75 with arches above y=4.6!
  const ribbonWaypoints = [];
  for (let i = 0; i < SLAB_LIGHT_SPECS.length; i++) {
    const sp = SLAB_LIGHT_SPECS[i];
    const sd = slabById.get(sp.id);
    const sz = sd?.translation?.[2] ?? sp.z;
    const hitPt = new THREE.Vector3(sp.cx, 3.75, sz + 0.18);
    if (i === 0) {
      ribbonWaypoints.push(new THREE.Vector3(-0.9, 4.35, sz + 1.4));
    } else {
      const prev = SLAB_LIGHT_SPECS[i - 1];
      const prevZ = slabById.get(prev.id)?.translation?.[2] ?? prev.z;
      ribbonWaypoints.push(new THREE.Vector3((prev.cx + sp.cx) * 0.5, 4.82 + (i % 2) * 0.35, (prevZ + sz) * 0.5 + 
0.35));
    }
    ribbonWaypoints.push(hitPt);
  }
  const fullCurve = new THREE.CatmullRomCurve3(ribbonWaypoints);
  const coreGeo = new THREE.TubeGeometry(fullCurve, 140, 0.028, 8, false);
  const haloGeo = new THREE.TubeGeometry(fullCurve, 140, 0.078, 8, false);
  const coreMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.92,
    depthTest: true,
    depthWrite: false,
    toneMapped: false,
  });
  const haloMat = new THREE.MeshBasicMaterial({
    color: '#bff2ff',
    transparent: true,
    opacity: 0.30,
    blending: THREE.AdditiveBlending,
    depthTest: true,
    depthWrite: false,
    toneMapped: false,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  coreGeo.setDrawRange(0, 0);
  haloGeo.setDrawRange(0, 0);
  root.add(haloMesh);
  root.add(coreMesh);
  const sparkGeo = new THREE.SphereGeometry(0.11, 12, 10);
  const sparkMat = new THREE.MeshBasicMaterial({
    color: '#e8fbff',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const sparkMesh = new THREE.Mesh(sparkGeo, sparkMat);
  root.add(sparkMesh);
  sl.ribbonCore = coreMesh;
  sl.ribbonHalo = haloMesh;
  sl.ribbonSpark = sparkMesh;
  sl.ribbonCurve = fullCurve;
  sl.ownedGeos.push(coreGeo, haloGeo, sparkGeo);
  sl.ownedMats.push(coreMat, haloMat, sparkMat);

  // Per-slab optical reaction elements + return filaments converging to prism (0.7, 5.5, 1)!
  for (let i = 0; i < SLAB_LIGHT_SPECS.length; i++) {
    const sp = SLAB_LIGHT_SPECS[i];
    const sd = slabById.get(sp.id);
    const sx = sd?.translation?.[0] ?? sp.cx;
    const sz = sd?.translation?.[2] ?? sp.z;
    const hitPos = new THREE.Vector3(sp.cx, 3.75, sz + 0.18);
    const arriveAt = 0.4 + i * 0.8;

    // Dormant luminous arrival mark on front upper face
    const markMat = new THREE.MeshBasicMaterial({
      color: sp.color,
      transparent: true,
      opacity: 0,
      depthTest: true,
      depthWrite: false,
      toneMapped: false,
    });
    const mark = new THREE.Mesh(markGeo, markMat);
    mark.position.copy(hitPos);
    root.add(mark);
    sl.ownedMats.push(markMat);

    // Thin Fresnel-like face glint overlay on Enhanced slab front
    const glintMat = new THREE.MeshBasicMaterial({
      color: sp.color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const glint = new THREE.Mesh(glintGeo, glintMat);
    glint.position.set(sx, 2.0, sz + 0.175);
    root.add(glint);
    sl.ownedMats.push(glintMat);

    // Expanding additive floor emission pool (for emissive slabs: Red, Blue, Magenta!)
    let pool = null;
    let poolMat = null;
    if (sp.hasEmissive) {
      const pTex = _makeSlabPoolTex(sp.color);
      sl.ownedTexs.push(pTex);
      poolMat = new THREE.MeshBasicMaterial({
        map: pTex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      pool = new THREE.Mesh(poolGeo, poolMat);
      pool.position.set(sx, 0.012, sz + 0.4);
      root.add(pool);
      sl.ownedMats.push(poolMat);
    }

    // Tinted transmitted exit strip emerging behind transparent slabs (Green, Blue, Yellow!)
    let exitStrip = null;
    let exitMat = null;
    if (sp.trans > 0) {
      exitMat = new THREE.MeshBasicMaterial({
        color: sp.color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
      });
      exitStrip = new THREE.Mesh(exitGeo, exitMat);
      exitStrip.position.set(sp.cx, 3.05, sz - 0.85);
      root.add(exitStrip);
      sl.ownedMats.push(exitMat);
    }

    // Procedural floor shadow silhouette polygon (for opaque shaded slabs: White, Cyan!)
    let shadowMesh = null;
    let shadowMat = null;
    if (sp.hasShadow) {
      shadowMat = new THREE.MeshBasicMaterial({
        color: '#02050f',
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.position.set(sx - 0.35, 0.008, sz - 1.15);
      root.add(shadowMesh);
      sl.ownedMats.push(shadowMat);
    }

    // Curved colored return filament rising from mark -> triangular prism (0.7, 5.5, 1)!
    const midPt = new THREE.Vector3(
      THREE.MathUtils.lerp(hitPos.x, SLAB_PRISM_POS.x, 0.5) + (i === 5 ? -0.45 : 0),
      Math.max(hitPos.y, SLAB_PRISM_POS.y) + 0.45 + (i % 3) * 0.14,
      THREE.MathUtils.lerp(hitPos.z, SLAB_PRISM_POS.z, 0.5)
    );
    const fCurve = new THREE.QuadraticBezierCurve3(hitPos, midPt, SLAB_PRISM_POS);
    const fGeo = new THREE.TubeGeometry(fCurve, 32, 0.032, 6, false);
    const fMat = new THREE.MeshBasicMaterial({
      color: sp.color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
      toneMapped: false,
    });
    const fMesh = new THREE.Mesh(fGeo, fMat);
    fGeo.setDrawRange(0, 0);
    root.add(fMesh);
    sl.ownedGeos.push(fGeo);
    sl.ownedMats.push(fMat);

    sl.slabNodes.push({
      id: sp.id,
      color: sp.color,
      hasEmissive: sp.hasEmissive,
      trans: sp.trans,
      hasShadow: sp.hasShadow,
      hz: sp.hz,
      arriveAt,
      hitPos,
      mark,
      markMat,
      glint,
      glintMat,
      pool,
      poolMat,
      exitStrip,
      exitMat,
      shadowMesh,
      shadowMat,
      fGeo,
      fMat,
    });
  }

  // Floating triangular wireframe prism at (0.7, 5.5, 1.0)
  const prismGroup = new THREE.Group();
  prismGroup.position.copy(SLAB_PRISM_POS);
  const pGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.66, 3);
  const pEdges = new THREE.EdgesGeometry(pGeo, 10);
  pGeo.dispose();
  const pMat = new THREE.LineBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
  });
  const prismLines = new THREE.LineSegments(pEdges, pMat);
  prismGroup.add(prismLines);
  const pCoreGeo = new THREE.OctahedronGeometry(0.18, 0);
  const pCoreMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
  });
  prismGroup.add(new THREE.Mesh(pCoreGeo, pCoreMat));
  root.add(prismGroup);
  sl.prismGroup = prismGroup;
  sl.ownedGeos.push(pEdges, pCoreGeo);
  sl.ownedMats.push(pMat, pCoreMat);

  // Feathered pure-white prism unity beam rising seamlessly from (0.7, 5.5, 1.0) into the void!
  const beamTex = _makeSlabBeamTex();
  sl.ownedTexs.push(beamTex);
  const shaftH = 2.45;
  const shaftGeo = new THREE.CylinderGeometry(0.18, 0.045, shaftH, 16, 1, true);
  const shaftMat = new THREE.MeshBasicMaterial({
    map: beamTex,
    color: '#ffffff',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
  shaftMesh.position.set(SLAB_PRISM_POS.x, SLAB_PRISM_POS.y + shaftH * 0.5, SLAB_PRISM_POS.z);
  root.add(shaftMesh);

  const uHaloGeo = new THREE.CylinderGeometry(0.46, 0.13, shaftH, 16, 1, true);
  const uHaloMat = new THREE.MeshBasicMaterial({
    map: beamTex,
    color: '#d8f4ff',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const uHaloMesh = new THREE.Mesh(uHaloGeo, uHaloMat);
  uHaloMesh.position.copy(shaftMesh.position);
  root.add(uHaloMesh);

  sl.unityShaft = shaftMesh;
  sl.unityHalo = uHaloMesh;
  sl.ownedGeos.push(shaftGeo, uHaloGeo);
  sl.ownedMats.push(shaftMat, uHaloMat);
}

function triggerSlabLightMemory() {
  if (
    state.mode !== 'exhibit' ||
    state.exhibitId !== 'slabs' ||
    state.edition !== 'enhanced' ||
    state.splitActive ||
    state.timeLensActive ||
    state.xrayActive ||
    !state.bound
  ) {
    return false;
  }
  const sl = state.slabLightMemory;
  if (sl.phase !== 'idle') {
    cancelSlabLightMemory();
    return false;
  }
  buildSlabLightMemoryFx(state.bound);
  sl.startSimTime = state.simTime;
  sl.phase = 'ignite';
  sl.arrivedIds = [];
  sl.emissiveReactionCount = 0;
  sl.transparentReactionCount = 0;
  const btn = document.getElementById('btn-slabs-light');
  if (btn) btn.classList.add('active');
  hud.showToast('The Seven Ways Light Remembers �?" sweeping 7 VRML materials! (G to cancel)', 3200);
  return true;
}

function stepSlabLightMemory(dt = 0) {
  const sl = state.slabLightMemory;
  if (!sl || state.exhibitId !== 'slabs') return;
  if (sl.phase === 'idle') {
    if (
      state.edition === 'enhanced'
      && !state.splitActive
      && !state.timeLensActive
      && !state.xrayActive
      && xrRig.inVR
      && xrRig.leftController?.visible
      && xrRig.rightController?.visible
      && xrRig.leftController?.userData?.inputSource
      && xrRig.rightController?.userData?.inputSource
    ) {
      const aim = xrRig.getTwoHandedAimState(SLAB_PRISM_POS);
      if (aim.bothAiming && aim.separationMeters > 0.42) {
        if (!sl.vrLatched) {
          sl.vrHold += dt;
          if (sl.vrHold >= 0.6) {
            sl.vrHold = 0;
            sl.vrLatched = true;
            triggerSlabLightMemory();
          }
        }
      } else {
        sl.vrHold = 0;
        sl.vrLatched = false;
      }
    } else {
      sl.vrHold = 0;
      sl.vrLatched = false;
    }
    return;
  }
  if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || state.xrayActive || !sl.root) {
    cancelSlabLightMemory();
    return;
  }

  const t = state.simTime - sl.startSimTime;
  if (t >= 9.6) {
    sl.memoriesCompleted += 1;
    disposeSlabLightMemory();
    return;
  }

  if (t >= 8.8) sl.phase = 'fade';
  else if (t >= 7.4) sl.phase = 'unity';
  else if (t >= 6.0) sl.phase = 'gather';
  else if (t >= 0.4) sl.phase = 'sweep';
  else sl.phase = 'ignite';

  const fadeMul = sl.phase === 'fade' ? Math.max(0.0, 1.0 - (t - 8.8) / 0.8) : 1.0;

  // Sweep progress across main white travelling ribbon (0..1 over 0.4..6.0s), softly dissolving as filaments gather!
  const sweepU = THREE.MathUtils.clamp((t - 0.4) / 5.6, 0, 1);
  const gatherU = THREE.MathUtils.clamp((t - 6.0) / 1.4, 0, 1);
  const ribbonFade = sl.phase === 'unity' || sl.phase === 'fade' ? 0.0 : (1.0 - gatherU * 0.86);
  if (t >= 6.0) hud.hideToast?.();
  if (sl.ribbonCore && sl.ribbonHalo) {
    const cCount = sl.ribbonCore.geometry.index?.count ?? 0;
    const hCount = sl.ribbonHalo.geometry.index?.count ?? 0;
    const drawU = sl.phase === 'ignite' ? (t / 0.4) * 0.05 : sweepU;
    sl.ribbonCore.geometry.setDrawRange(0, Math.floor((cCount * drawU) / 3) * 3);
    sl.ribbonHalo.geometry.setDrawRange(0, Math.floor((hCount * drawU) / 3) * 3);
    sl.ribbonCore.material.opacity = 0.90 * fadeMul * ribbonFade;
    sl.ribbonHalo.material.opacity = 0.28 * fadeMul * ribbonFade;
    if (sl.ribbonSpark && sl.ribbonCurve) {
      sl.ribbonCurve.getPointAt(THREE.MathUtils.clamp(drawU, 0, 1), sl.ribbonSpark.position);
      sl.ribbonSpark.material.opacity = (t < 6.0 ? 0.95 : Math.max(0, 1 - (t - 6.0) / 0.4)) * fadeMul;
      sl.ribbonSpark.scale.setScalar(1.0 + Math.sin(t * 14.0) * 0.18);
    }
  }

  // Per-slab optical reactions & return filaments
  for (const node of sl.slabNodes) {
    const dtA = t - node.arriveAt;
    if (dtA >= 0) {
      if (!sl.arrivedIds.includes(node.id)) {
        sl.arrivedIds.push(node.id);
        if (node.hasEmissive) sl.emissiveReactionCount += 1;
        if (node.trans > 0) sl.transparentReactionCount += 1;
        spatialAudio.playChime(node.hz, [node.hitPos.x, node.hitPos.y, node.hitPos.z], 0.16);
      }
      const bloom = Math.min(1.0, dtA / 0.35);
      const decay = sl.phase === 'unity' ? 0.85 : (dtA < 1.2 ? 1.0 : 0.62);
      node.markMat.opacity = bloom * decay * fadeMul;
      node.mark.scale.setScalar(1.0 + Math.sin(dtA * 5.0) * 0.15 * Math.exp(-dtA));
      node.glintMat.opacity = bloom * (node.trans > 0 ? 0.24 : 0.14) * decay * fadeMul;
      if (node.poolMat && node.pool) {
        const ps = 0.6 + bloom * 0.65;
        node.pool.scale.set(ps, ps, 1);
        node.poolMat.opacity = bloom * 0.52 * decay * fadeMul;
      }
      if (node.exitMat && node.exitStrip) {
        node.exitMat.opacity = bloom * (0.45 + node.trans * 0.8) * fadeMul;
        node.exitStrip.scale.z = 0.5 + bloom * 0.9;
      }
      if (node.shadowMat) {
        node.shadowMat.opacity = bloom * 0.52 * fadeMul;
      }
    } else {
      node.markMat.opacity = 0;
      node.glintMat.opacity = 0;
      if (node.poolMat) node.poolMat.opacity = 0;
      if (node.exitMat) node.exitMat.opacity = 0;
      if (node.shadowMat) node.shadowMat.opacity = 0;
    }

    const fCount = node.fGeo.index?.count ?? 0;
    node.fGeo.setDrawRange(0, Math.floor((fCount * gatherU) / 3) * 3);
    node.fMat.opacity = (gatherU > 0 ? (0.85 + 0.15 * Math.sin(t * 4.0)) : 0) * fadeMul;
  }

  // Triangular prism & pure white unity shaft!
  if (sl.prismGroup) {
    const pShow = THREE.MathUtils.clamp((t - 5.9) / 0.8, 0, 1);
    sl.prismGroup.rotation.y = (t - 5.9) * 1.1;
    sl.prismGroup.rotation.x = Math.sin(t * 1.6) * 0.18;
    const [lines, core] = sl.prismGroup.children;
    if (lines) lines.material.opacity = pShow * 0.95 * fadeMul;
    if (core) core.material.opacity = THREE.MathUtils.clamp((t - 7.1) / 0.4, 0, 1) * fadeMul;
  }
  if (sl.unityShaft && sl.unityHalo) {
    const uShow = THREE.MathUtils.clamp((t - 7.3) / 0.45, 0, 1);
    sl.unityShaft.scale.y = Math.max(0.01, uShow);
    sl.unityHalo.scale.y = Math.max(0.01, uShow);
    sl.unityShaft.material.opacity = uShow * fadeMul;
    sl.unityHalo.material.opacity = uShow * 0.45 * fadeMul;
  }
}

// Sprint 38: "The Six Doors Remember" �?" 1997 Stairway luminous trails & stamp constellations (Enhanced only, 0 cr!)
const STAIRWAY_ROUTES = [
  { id: 'temple',       color: '#38e8ff', indices: [0, 1,2,3,4,5,6, 7, 8,9,10],                     sharedCut: 7,  
sharedLane: 0.0,   hz: 523.25 },
  { id: 'ogre_gallery', color: '#fb7185', indices: [0, 1,2,3,4,5,6, 7, 13,14,15,16,17,18,19,20,21], sharedCut: 7,  
sharedLane: -0.38, hz: 587.33 },
  { id: 'castle',       color: '#f97316', indices: [0, 1,2,3,4,5,6, 7, 24,25,26,27,28,29],          sharedCut: 7,  
sharedLane: 0.38,  hz: 659.25 },

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
Find-SourceLines "'$b '"'hand|plinth|extras|origNodes|enhNodes|clon[e]|nodeMap'; Find-SourceLines "'$q 
'"'hand|slab|13[bcd]|1438|dock|freeze|advance|pause'; Find-SourceLines "'$c 
'"'dock|hand|slabs|stairway|vr-btn|enter-vr'; Find-SourceLines "'$h '"'dock|pose|viewpoint|vr|toast'" in D:\zippieland
 succeeded in 176ms:
2 * EditionBinder: loads an exhibit's canonical `original/scene.glb`, clones it into
166 color: origMat?.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
185 const col = origMat?.color ? origMat.color.clone() : new THREE.Color('#cccccc');
190 const gMap = pbrLib.sand.map ? pbrLib.sand.map.clone() : null;
196 const gNorm = pbrLib.sand.normalMap ? pbrLib.sand.normalMap.clone() : null;
245 color: origMat?.color ? origMat.color.clone() : new THREE.Color('#e6e2dc'),
260 const col = origMat?.color ? origMat.color.clone() : new THREE.Color('#cccccc');
299 color: origMat?.color ? origMat.color.clone() : new THREE.Color('#d8d2c6'),
310 // 1992 Virtual Hand: cyber-ceramic metallic finish preserving authentic skin/hue tint!
311 if (exhibitId === 'hand') {
312 const col = origMat?.color ? origMat.color.clone().multiplyScalar(1.12) : new THREE.Color('#e0b89c');
327 const baseColor = origMat?.color ? origMat.color.clone() : new THREE.Color(0.7, 0.7, 0.7);
456 color: origMat.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
463 color: origMat.color ? origMat.color.clone() : new THREE.Color(0.2, 0.2, 0.2),
471 const m = origMat.clone();
478 color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
489 color: origMat.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
503 color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
513 const origEm = origMat?.emissive ? origMat.emissive.clone() : new THREE.Color(0x000000);
516 color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
570 const enhancedRoot = gltf.scene.clone(true);
572 const xrayRoot = gltf.scene.clone(true);
623 // Clone geometry only if we add box-projected UVs so Original stays untouched
625 obj.geometry = obj.geometry.clone();
645 // Index logical nodes + multi-rep children via glTF extras (IMMUNE to GLTFLoader name sanitization!)
646 const origNodes = new Map();
647 const enhNodes = new Map();
657 function indexHierarchy(root, nodeMap, repMap, defMap = null) {
672 if (obj.parent?.userData?.placementId !== id && !nodeMap.has(id)) {
673 nodeMap.set(id, obj);
677 indexHierarchy(originalRoot, origNodes, origReps, origDefs);
678 indexHierarchy(enhancedRoot, enhNodes, enhReps, enhDefs);
696 // Enhanced-Lite extras (clearly tagged NEW; never mutate source geometry)
697 const enhancedExtrasGroup = new THREE.Group();
698 enhancedExtrasGroup.name = `${exhibitId}_EnhancedExtras`;
699 const originalExtrasGroup = new THREE.Group();
700 originalExtrasGroup.name = `${exhibitId}_OriginalExtras`;
708 enhancedExtrasGroup.add(skyDome.mesh);
710 originalExtrasGroup.add(origSkyDome.mesh);
712 enhancedExtrasGroup.add(fxRefs.oceanSurface.mesh);
714 enhancedExtrasGroup.add(lightShafts.group);
716 enhancedExtrasGroup.add(microBubbles.points);
731 enhancedExtrasGroup.add(sonarRing);
736 enhancedExtrasGroup.add(carSky.mesh);
754 enhancedExtrasGroup.add(grass);
759 enhancedExtrasGroup.add(gardenSky.mesh);
787 enhancedExtrasGroup.add(dm);
796 enhancedExtrasGroup.add(doorGlow);
828 enhancedExtrasGroup.add(haloSprite);
834 enhancedExtrasGroup.add(ritualLight);
886 enhancedExtrasGroup.add(sSky);
904 if (!doorBoxes.has(tid)) doorBoxes.set(tid, b.clone());
960 enhancedExtrasGroup.add(sg);
976 box: b.isEmpty() ? null : b.clone(),
999 enhancedExtrasGroup.add(bMesh);
1045 enhancedExtrasGroup.add(floor);
1056 enhancedExtrasGroup.add(ring);
1065 enhancedExtrasGroup.add(stage);
1066 } else if (exhibitId === 'hand') {
1067 // Cyber-calibration pedestal for Dave Stampe's 1992 Virtual Hand (NEW staging)
1068 const plinth = new THREE.Mesh(
1080 plinth.position.set(0, 0.17, 0);
1081 enhancedExtrasGroup.add(plinth);
1088 enhancedExtrasGroup.add(ring);
1100 enhancedExtrasGroup.add(gridFloor);
1136 enhancedExtrasGroup.add(sqDome);
1152 enhancedExtrasGroup.add(stage);
1162 enhancedExtrasGroup.add(ring);
1191 enhancedExtrasGroup.add(m);
1207 enhancedExtrasGroup.add(bar);
1226 enhancedExtrasGroup.add(bdMesh);
1284 enhancedExtrasGroup.add(floor);
1288 enhancedExtrasGroup.add(redGlow);
1291 enhancedExtrasGroup.add(blueGlow);
1294 enhancedExtrasGroup.add(magGlow);
1304 originalExtrasGroup,
1306 enhancedExtrasGroup,
1308 origNodes,
1309 enhNodes,
1320 boundNodeCount: origNodes.size,
1354 apply(originalExtrasGroup);
1359 originalExtrasGroup.visible = true;
1361 enhancedExtrasGroup.visible = true;
1364 setGroupClipping(originalExtrasGroup, originalClipPlane);
1366 setGroupClipping(enhancedExtrasGroup, enhancedClipPlane);
1369 originalExtrasGroup.visible = true;
1371 enhancedExtrasGroup.visible = false;
1374 setGroupClipping(originalExtrasGroup, null);
1377 originalExtrasGroup.visible = false;
1379 enhancedExtrasGroup.visible = true;
1382 setGroupClipping(enhancedExtrasGroup, null);
1387 const origin = camera.position.clone();
1393 originalClipPlane.setFromNormalAndCoplanarPoint(right.clone().negate(), origin);
279 and monolith_vr_right <= 1438
431 and kbd_vr_right <= 1438
554 and car_vr_right <= 1438
586 # 12. 1992 Virtual Hand (HANDSM.FIG, Dave Stampe) in live interactive pinch pose!
587 page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 })")
588 page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
589 page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('peace'); window.__ZIPPIELAND__.stepSim(1.2); }")
591 page.screenshot(path=str(OUT_DIR / "12_virtual_hand_1992.png"))
592 print("Captured 12_virtual_hand_1992.png")
594 # 13. 1996 Slab World (slabs.wrl, David R. Nadeau - diffuse/emissive/transparency regression!)
595 page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('slabs', { edition: 'enhanced', viewpoint: 0 })")
596 page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'slabs'")
598 page.screenshot(path=str(OUT_DIR / "13_slab_world_1996.png"))
599 print("Captured 13_slab_world_1996.png")
601 # 13b-13d. SPRINT 39: 1996 SLAB WORLD - "THE SEVEN WAYS LIGHT REMEMBERS" (0 cr!)
603 sl_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
605 sl_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
607 sl_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
609 sl_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
612 slabs_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
613 # Real DOM 'g' trigger -> 13b at t=2.6s (Green arrived at 2.0s!)
616 sl_green = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
618 page.screenshot(path=str(OUT_DIR / "13b_slabs_green_transmission.png"))
619 print("Captured 13b_slabs_green_transmission.png")
621 # Continue to t=6.9s -> 13c (all 7 arrived & gathering to prism!)
623 sl_gather = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
625 page.screenshot(path=str(OUT_DIR / "13c_slabs_seven_gathering.png"))
626 print("Captured 13c_slabs_seven_gathering.png")
628 # Continue to t=8.0s -> 13d HERO SHOT (pure white unity shaft!)
630 sl_unity = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
632 page.screenshot(path=str(OUT_DIR / "13d_slabs_white_unity.png"))
633 print("Captured 13d_slabs_white_unity.png")
637 sl_done = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
642 sl_mid_phase = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()?.phase")
644 sl_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
647 window.__ZIPPIELAND__.triggerSlabLightMemory();
648 window.__ZIPPIELAND__.cancelSlabLightMemory();
651 sl_stress = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
652 sl_hl_off = page.evaluate("() => { window.__ZIPPIELAND__.setSlabsHeadlight(false); return 
window.__ZIPPIELAND__.getSlabLightMemoryState()?.headlightOn; }")
653 sl_hl_on = page.evaluate("() => { window.__ZIPPIELAND__.setSlabsHeadlight(true); return 
window.__ZIPPIELAND__.getSlabLightMemoryState()?.headlightOn; }")
655 expected_slab_order = ['slab_white','slab_red','slab_green','slab_blue','slab_yellow','slab_cyan','slab_magenta']
656 assertions["slab_light_memory_state"] = {
670 "slabs_vr_right_px": slabs_vr_right,
672 assertions["slab_light_memory_proven"] = bool(
677 and sl_green and sl_green.get("phase") == "sweep" and 'slab_green' in sl_green.get("arrivedIds", [])
678 and sl_gather and sl_gather.get("phase") == "gather" and sl_gather.get("arrivedIds") == expected_slab_order
680 and sl_unity.get("arrivedIds") == expected_slab_order
700 and slabs_vr_right <= 1438
756 page.evaluate("() => { 
window.__ZIPPIELAND__.setDiscoveredWorlds(['temple','ogre_gallery','castle','monolith','slabs','figures']); 
window.__ZIPPIELAND__.stepSim(3.5); }")
830 expected_stairway_anchors = ['temple','ogre_gallery','castle','monolith','slabs','figures']
873 and stairway_vr_right <= 1438
880 boing1 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing({ suppressFreeze: true })")
881 boing2 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing({ suppressFreeze: true })")
894 page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.0); window.__ZIPPIELAND__.attemptSquishBoing({ 
suppressFreeze: true }); }")
905 sf_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
907 sf_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
909 sf_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
911 sf_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
921 sf_unfold = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
927 # 17c hero shot: select Pendulum Angle via dock button so active highlight follows camera! (Astra #37 polish)
931 sf_susp = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
940 # 17d mid-collapse from Squish Front via dock button right before targetImpactTime!
945 const cur = window.__ZIPPIELAND__.getSquisherFreezeState();
951 sf_collapse = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
957 sf_done = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
959 # Non-perfect Boings produce NO freeze; manual G bypasses scoring & cancels silently!
964 sf_after_good = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
967 sf_after_miss = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
970 sf_manual_on = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
973 sf_manual_cancel = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
976 window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true });
977 window.__ZIPPIELAND__.cancelSquisherFreeze();
980 sf_stress = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
989 assertions["squisher_freeze_state"] = {
1007 assertions["squisher_freeze_proven"] = bool(
1027 and sf_done.get("freezesCompleted", 0) >= 1
1039 and squisher_vr_right <= 1438
1164 assertions["scuba_dock_fits_1440"] = bool(scuba_vr_right <= 1438)
1206 gap_status and gap_status.get("crown") and gap_status.get("hand") and gap_status.get("eye")
1216 br2 = page.evaluate("() => window.__ZIPPIELAND__.triggerGapBreath('hand')")
1228 # 20b. THE FIRST CROWN - Close-up (viewpoint 2 after Hand moved to 1)
1234 # 20c. HAND ORACLE - Close-up (viewpoint 1)
1237 page.screenshot(path=str(OUT_DIR / "20c_hand_oracle_closeup.png"))
1238 print("Captured 20c_hand_oracle_closeup.png")
1394 assertions["gap_dock_vr_right_px"] = vr_btn_right
1395 assertions["gap_dock_fits_1440"] = bool(vr_btn_right <= 1440)
1415 # Finish recording -> enters replaying automatically, advance into mid-replay climax!
1499 # 20g. THE HAND THAT WAVES BACK - return visit recognition (already holds ? ONE TOUCH!)
1513 page.screenshot(path=str(OUT_DIR / "20g_hand_waves_back.png"))
1514 print("Captured 20g_hand_waves_back.png")
1666 # Advance into curator_reversing (~11.9s global -> right after 2nd reversed note fires so golden trail & fill 
glow!)
2084 print("FAIL: Monolith slabs did not fade mid-range")
2188 if not assertions.get("midnight_encore_proven") or not assertions.get("gap_dock_fits_1440") or not 
assertions.get("hub_maestro_bow_proven"):
2192 f"vr_right={assertions.get('gap_dock_vr_right_px')} "
2232 if not assertions.get("squisher_freeze_proven"):
2233 print(f"FAIL: Sprint 37 Squisher Marey 37 failed: {assertions.get('squisher_freeze_state')}")
2238 if not assertions.get("slab_light_memory_proven"):
2239 print(f"FAIL: Sprint 39 Slab World Light Remembers failed: {assertions.get('slab_light_memory_state')}")
2245 print(f"FAIL: The Hand That Waves Back failed: state={assertions.get('gap_wave_back_state')}")
375 /* Bottom Dock */
376 #hud-dock {
396 .dock-group {
404 .dock-group:last-child {
409 .dock-btn {
488 body.photo-mode #hud-dock,
522 .dock-btn:hover {
527 .dock-btn.active {
533 .dock-btn-vr {
539 .dock-btn-vr:hover {
20 this.elViewControls = document.getElementById('viewpoint-controls');
34 this.elBtnVr = document.getElementById('btn-vr');
37 this.elToast = document.getElementById('toast-banner');
43 this._toastTimer = null;
51 this.elBtnVr.addEventListener('click', () => this.cb.onToggleVR());
79 setExhibitMode(manifest, viewpoints, edition, splitActive, splitRatio, actionButtons = []) {
94 // Viewpoint buttons
96 if (viewpoints && viewpoints.length > 0) {
98 viewpoints.forEach((vp, i) => {
100 b.className = 'dock-btn' + (i === 0 ? ' active' : '');
104 this.setActiveViewpointButton(i);
105 this.cb.onSelectViewpoint(i);
119 b.className = 'dock-btn';
136 setActiveViewpointButton(index) {
137 this.elViewControls.querySelectorAll('.dock-btn').forEach((btn) => {
180 showToast(text, durationMs = 2600) {
181 this.elToast.textContent = text;
182 this.elToast.classList.remove('hidden');
183 if (this._toastTimer) clearTimeout(this._toastTimer);
184 this._toastTimer = setTimeout(() => {
185 this.elToast.classList.add('hidden');
189 hideToast() {
190 if (this._toastTimer) {
191 clearTimeout(this._toastTimer);
192 this._toastTimer = null;
194 this.elToast?.classList.add('hidden');

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
Read-Section "'$b 1066 1101; Read-Section $b 657 679; Read-Section $m 1148 1186; Read-Section $m 6128 6175; 
Read-Section $m 6255 6340; Read-Section $m 6663 6740; Read-Section $m 6782 6812; Read-Section $h 79 136; Read-Section 
$c 375 445; Find-SourceLines $m '"'setAnimationLoop|applyXrHand|onXR|xrFrame|simTime 
\\+=|[fF]reeze|exhibitStage.position|PerspectiveCamera|setEdition\\(|timeLensActive =|xrayActive =' | Select-Object 
-Last 45; Find-SourceLines 'player/src/xr/xr-rig.js' 'hand|frame|referenceSpace'; Find-SourceLines 
'player/src/audio/spatial-audio.js' 'playChime|mute|suspend'; Get-ChildItem exhibits/hand -Recurse -Name | 
Select-Object -First 35" in D:\zippieland
 succeeded in 414ms:
  } else if (exhibitId === 'hand') {
    // Cyber-calibration pedestal for Dave Stampe's 1992 Virtual Hand (NEW staging)
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.56, 0.34, 48),
      new THREE.MeshStandardMaterial({
        color: '#11182c',
        normalMap: pbrLib.metal.normalMap,
        normalScale: new THREE.Vector2(0.18, 0.18),
        roughness: 0.38,
        metalness: 0.65,
        envMap,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    plinth.position.set(0, 0.17, 0);
    enhancedExtrasGroup.add(plinth);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.49, 0.54, 64),
      new THREE.MeshBasicMaterial({ color: '#38bdf8', side: THREE.DoubleSide, clippingPlanes: [enhancedClipPlane] })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.345, 0);
    enhancedExtrasGroup.add(ring);
    const gridFloor = new THREE.Mesh(
      new THREE.CircleGeometry(4.5, 48),
      new THREE.MeshStandardMaterial({
        color: '#0c1222',
        roughness: 0.55,
        metalness: 0.25,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    gridFloor.rotation.x = -Math.PI / 2;
    gridFloor.position.y = -0.01;
    enhancedExtrasGroup.add(gridFloor);
  } else if (exhibitId === 'squisher') {
  function indexHierarchy(root, nodeMap, repMap, defMap = null) {
    root.traverse((obj) => {
      const u = obj.userData;
      if (u?.vrmlDef && defMap && !defMap.has(u.vrmlDef)) defMap.set(u.vrmlDef, obj);
      const id = u?.placementId;
      if (!id) return;

      if (Number.isInteger(u.runtimeOrdinal)) {
        // Multi-rep node (avoid duplicating multi-primitive child meshes under the same rep group)
        if (obj.parent?.userData?.runtimeOrdinal != null) return;
        if (!repMap.has(id)) repMap.set(id, new Map());
        repMap.get(id).set(u.runtimeOrdinal, obj);
        return;
      }

      if (obj.parent?.userData?.placementId !== id && !nodeMap.has(id)) {
        nodeMap.set(id, obj);
      }
    });
  }
  indexHierarchy(originalRoot, origNodes, origReps, origDefs);
  indexHierarchy(enhancedRoot, enhNodes, enhReps, enhDefs);
  indexHierarchy(xrayRoot, xrayNodes, xrayReps, xrayDefs);
  state.splitRatio = opts.splitRatio ?? 0.5;
  state.simTime = 0;

  const bound = await loadBoundExhibit(exhibitId, renderer);
  state.bound = bound;

  exhibitStage.add(bound.originalRoot);
  exhibitStage.add(bound.originalExtrasGroup);
  exhibitStage.add(bound.enhancedRoot);
  exhibitStage.add(bound.enhancedExtrasGroup);
  exhibitStage.add(bound.xrayRoot);
  state.xrayActive = Boolean(opts.xray);
  bound.setXRay(state.xrayActive);

  buildExhibitLights(exhibitId, bound.sceneData);

  // Set up exhibit-specific decoupled simulation
  const actionButtons = [];
  if (exhibitId === 'hand') {
    state.handSim = new VirtualHandSim(bound.sceneData);
    for (const poseName of state.handSim.getPoseNames()) {
      actionButtons.push({
        id: `btn-hand-${poseName}`,
        label: poseName[0].toUpperCase() + poseName.slice(1),
        onClick: () => {
          state.handSim?.setPose(poseName);
          document.querySelectorAll('[id^="btn-hand-"]').forEach((el) => {
            el.classList.toggle('active', el.id === `btn-hand-${poseName}`);
          });
          spatialAudio.playChime(poseName === 'pinch' ? 660 : 523.25, [0, 0.9, 0], 0.22);
          hud.showToast(`1992 Virtual Hand pose: ${poseName}`);
        },
      });
    }
  } else if (bound.manifest.format === 'rend386') {
    state.vm = new Vr386VM(bound.sceneData, { enableSensors: true });
    if (exhibitId === 'scuba') {
      actionButtons.push({
        id: 'btn-current-ride',
    if (state.mode === 'exhibit') setEdition(state.edition, !state.splitActive);
  } else if (k === 'x') {
    if (state.mode === 'exhibit') setXRay(!state.xrayActive);
  } else if (k === 'o') {
    if (state.mode === 'exhibit') setTimeLens(!state.timeLensActive);
  } else if (k === 'v') {
    setCRT(!state.crtActive);
  } else if (k === 'p') {
    setPhotoMode(!state.photoMode);
  } else if (k === 't') {
    if (state.mode === 'gap') triggerGapHighFive();
  } else if (k === 'm') {
    toggleAudio();
  } else if (k === 'r' && state.exhibitId === 'temple') {
    state.orbRitual.holdingDesktop = true;
  } else if (k === 'c' && state.exhibitId === 'scuba') {
    toggleCurrentRide();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'scuba') {
    triggerWhaleLookingGlass();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'figures') {
    triggerDragonPuppets();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'car') {
    triggerCarWind();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'monolith') {
    triggerMonolithBlink();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'squisher') {
    triggerSquisherFreeze({ manual: true });
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'stairway') {
    triggerStairwayMemory();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'slabs') {
    triggerSlabLightMemory();
  } else if (/^[1-5]$/.test(k) && state.mode === 'exhibit') {
    applyViewpoint(parseInt(k, 10) - 1);
  }
});
window.addEventListener('keyup', (e) => {
  const k = e.key.toLowerCase();
  pressedKeys.delete(k);
  if (k === 'r') state.orbRitual.holdingDesktop = false;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function refreshInspector() {
      const pose = xrRig.getConductPoseState(activeCam);
      if (symPhase === 'idle') {
        if (pose.bothRaisedAboveHead && !state.symphonyVrLatched) {
          state.symphonyVrHold += dt;
          if (state.symphonyVrHold >= 0.6) {
            state.hub.triggerSymphonyOfThirty?.();
            state.symphonyVrLatched = true;
          }
        } else if (!pose.bothRaisedAboveHead) {
          state.symphonyVrHold = 0;
          state.symphonyVrLatched = false;
        }
      } else if (symPhase === 'conducting_30') {
        const u = Math.max(0, Math.min(1, (pose.leftRelY + 0.55) / 0.90));
        state.hub.setSymphonyTempo?.(0.6 + u * 1.2);
        for (const { id, raycaster: xrRc } of xrRig.getControllerRays()) {
          if (id === 'left') continue;
          const portalHits = xrRc.intersectObjects(state.hub.portalTargets, false);
          const pFound = findHitUserData(portalHits, 'portalExhibitId');
          if (pFound) state.hub.queueSymphonyPortal?.(pFound.value);
        }
      }
      if (state.hub.getPortalConductorPhase?.() === 'conducting') {
        for (const { id, raycaster: xrRc } of xrRig.getControllerRays()) {
          const portalHits = xrRc.intersectObjects(state.hub.portalTargets, false);
          const pFound = findHitUserData(portalHits, 'portalExhibitId');
          state.hub.handleConductorRay?.(id, pFound ? pFound.value : null);
        }
      }
    }
  } else if (state.mode === 'gap' && state.gapChamber) {
    const ctrlPositions = [];
    if (xrRig.inVR && xrRig.controllers) {
      for (const c of xrRig.controllers) {
        c.updateMatrixWorld(true);
        ctrlPositions.push(new THREE.Vector3().setFromMatrixPosition(c.matrixWorld));
      }
    }
    state.gapChamber.update(dt, state.simTime, renderer.xr.isPresenting ? renderer.xr.getCamera() : camera, 
ctrlPositions);
  } else if (state.mode === 'exhibit' && state.bound) {
    const headPos = new THREE.Vector3();
    camera.getWorldPosition(headPos);
    if (state.vm) {
      state.vm.setProbePosMeters(headPos.x, headPos.y, headPos.z);
      state.vm.step(dt);
      applyVmToVisuals();
      if (state.vm.poptext) hud.showToast(state.vm.poptext, 1200);
    }
    if (state.monolithSim) {
      state.monolithSim.step(dt);
      applyMonolithToVisuals();
    }
    if (state.keyboardSim) {
      state.keyboardSim.step(dt);
      stepKeyboardMemory(dt);
      applyKeyboardToVisuals();
    }
    if (state.handSim) {
      state.handSim.step(dt);
      state.handSim.applyToNodeMap(state.bound.origNodes);
      state.handSim.applyToNodeMap(state.bound.enhNodes);
      state.handSim.applyToNodeMap(state.bound.xrayNodes);
    }
    if (state.templeOrbSim) {
      state.templeOrbSim.step(dt);
      const aim = xrRig.getTwoHandedAimState(new THREE.Vector3(0, 1.8, 0));
      stepOrbRitual(dt, state.orbRitual.holdingDesktop || (aim.bothAiming && aim.separationMeters > 0.42));
      stepTempleWelcome(dt);
      applyTempleOrbToVisuals();
    }
    if (state.squisherSim) {
      state.squisherSim.step(dt);
      stepSquisherFreeze();
      applySquisherToVisuals();
    }
    if (state.exhibitId === 'stairway') {
      updateStairwaySeals();
      stepStairwayMemory();
    }
    if (state.exhibitId === 'slabs') {
      stepSlabLightMemory(dt);
    }
    if (state.exhibitId === 'scuba') {
      const ww = state.whaleWhisper;
      if (ww.cooldown > 0) ww.cooldown = Math.max(0, ww.cooldown - dt);
      stepWhaleWelcome(dt);
    monoliths: state.monolithSim?.getState() ?? null,
    lastPlayedKey: state.keyboardSim?.lastPlayedKey ?? null,
    lastToggleElapsedMs: state.lastToggleElapsedMs,
    boundNodeCount: state.bound?.boundNodeCount ?? 0,
    boundRepGroupCount: state.bound?.boundRepGroupCount ?? 0,
    cameraPos: camera.position.toArray(),
    cameraTarget: controls.target.toArray(),
  }),
  enterHub: () => enterHub(),
  enterExhibit: (id, opts) => enterExhibit(id, opts),
  setEdition: (ed, split) => setEdition(ed, split),
  setSplitRatio: (r) => {
    state.splitRatio = r;
    hud.updateEditionUI(state.edition, state.splitActive, state.splitRatio);
  },
  setCamera: (pos, target) => {
    camera.position.set(...pos);
    controls.target.set(...target);
    controls.update();
  },
  triggerMonolith: (id) => state.monolithSim?.trigger(id),
  stepSim: (sec) => {
    let rem = Math.max(0, sec);
    while (rem > 1e-6) {
      const d = Math.min(0.1, rem);
      rem -= d;
      state.simTime += d;
      if (state.vm) state.vm.step(d);
      if (state.monolithSim) state.monolithSim.step(d);
      if (state.keyboardSim) {
        state.keyboardSim.step(d);
        stepKeyboardMemory(d);
      }
      if (state.handSim) state.handSim.step(d);
      if (state.templeOrbSim) state.templeOrbSim.step(d);
      if (state.squisherSim) {
        state.squisherSim.step(d);
        stepSquisherFreeze();
      }
      if (state.whaleWhisper.cooldown > 0) state.whaleWhisper.cooldown = Math.max(0, state.whaleWhisper.cooldown - d);
      if (state.exhibitId === 'scuba') {
        stepWhaleWelcome(d);
        stepLookingGlass(d);
      }
      if (state.exhibitId === 'figures') applyDragonPuppets(d);
      if (state.exhibitId === 'car') stepCarWind(d);
      if (state.exhibitId === 'monolith') stepMonolithBlink(d);
      if (state.exhibitId === 'temple') stepTempleWelcome(d);
      if (state.exhibitId === 'stairway') {
        updateStairwaySeals();
        stepStairwayMemory();
      }
      if (state.exhibitId === 'slabs') {
        stepSlabLightMemory(d);
      }
      if (state.mode === 'hub' && state.hub) state.hub.update(d, state.simTime, camera);
      if (state.mode === 'gap' && state.gapChamber) state.gapChamber.update(d, state.simTime, camera);
      state.bound?.updateFx(d, state.simTime);
    }
    if (state.vm) applyVmToVisuals();
    if (state.monolithSim) applyMonolithToVisuals();
    if (state.keyboardSim) applyKeyboardToVisuals();
    if (state.templeOrbSim) applyTempleOrbToVisuals();
    if (state.squisherSim) applySquisherToVisuals();
    if (state.handSim && state.bound) {
      state.handSim.applyToNodeMap(state.bound.origNodes);
      state.handSim.applyToNodeMap(state.bound.enhNodes);
      state.handSim.applyToNodeMap(state.bound.xrayNodes);
    }
  },
  triggerKey: (keyId) => playVisitorKeyboardNote(keyId),
  triggerKeyboardMemory: () => triggerKeyboardMemory(),
  cancelKeyboardMemory: () => cancelKeyboardMemory(),
  getKeyboardMemoryState: () => {
    const km = state.keyboardMemory;
    let uniqueTargets = new Set();
    let allPrismsInFrustum = false;
    let geometryCount = 0;
  getSlabLightMemoryState: () => {
    const sl = state.slabLightMemory;
    return {
      phase: sl.phase,
      arrivedIds: [...sl.arrivedIds],
      uniqueArrivals: new Set(sl.arrivedIds).size,
      emissiveReactionCount: sl.emissiveReactionCount,
      transparentReactionCount: sl.transparentReactionCount,
      returnFilamentCount: sl.slabNodes.length,
      unityVisible: Boolean(sl.unityShaft && sl.unityShaft.material.opacity > 0.5),
      memoriesCompleted: sl.memoriesCompleted,
      geometryCount: sl.ownedGeos.length,
      textureCount: sl.ownedTexs.length,
      headlightOn: state.slabsHeadlightOn,
      origUntouched: Boolean((state.bound?.originalExtrasGroup?.children?.length ?? 0) === (sl.origExtrasBaseline ?? 
0)),
    };
  },
  triggerTempleOrb: () => state.templeOrbSim?.trigger() ?? false,
  getTempleOrbState: () => state.templeOrbSim?.getState() ?? null,
  getSquisherState: () => state.squisherSim?.getState() ?? null,
  attemptSquishBoing: (opts) => triggerSquishBoing(opts),
  triggerSquisherFreeze: (opts) => triggerSquisherFreeze(opts),
  cancelSquisherFreeze: () => cancelSquisherFreeze(),
  getSquisherFreezeState: () => {
    const sf = state.squisherFreeze;
    const uniqueTargets = new Set();
    let leftCount = 0;
    let rightCount = 0;
    let centerCount = 0;
    let allEchoesInFrustum = false;
    let minProjectedSepPx = 9999;
  setExhibitMode(manifest, viewpoints, edition, splitActive, splitRatio, actionButtons = []) {
    this.elTitle.textContent = manifest.title;
    this.elSubtitle.textContent = `${manifest.creator} � ${manifest.era} � ${manifest.format.toUpperCase()}`;
    this.elBtnHub.classList.remove('active');
    if (manifest.badgeOverride) {
      this.elBadge.className = 'badge badge-hub';
      this.elBadge.textContent = manifest.badgeOverride;
      this.elEditionControls.classList.add('hidden');
      this.elSplitBar.classList.add('hidden');
    } else {
      this.elEditionControls.classList.remove('hidden');
      this.updateEditionUI(edition, splitActive, splitRatio);
    }
    this.elArchControls.classList.remove('hidden');

    // Viewpoint buttons
    this.elViewControls.innerHTML = '';
    if (viewpoints && viewpoints.length > 0) {
      this.elViewControls.classList.remove('hidden');
      viewpoints.forEach((vp, i) => {
        const b = document.createElement('button');
        b.className = 'dock-btn' + (i === 0 ? ' active' : '');
        b.textContent = vp.label;
        b.dataset.vpIndex = String(i);
        b.addEventListener('click', () => {
          this.setActiveViewpointButton(i);
          this.cb.onSelectViewpoint(i);
        });
        this.elViewControls.appendChild(b);
      });
    } else {
      this.elViewControls.classList.add('hidden');
    }

    // Exhibit-specific actions
    this.elActionControls.innerHTML = '';
    if (actionButtons.length > 0) {
      this.elActionControls.classList.remove('hidden');
      for (const act of actionButtons) {
        const b = document.createElement('button');
        b.className = 'dock-btn';
        b.id = act.id || '';
        b.textContent = act.label;
        b.addEventListener('click', act.onClick);
        this.elActionControls.appendChild(b);
      }
    } else {
      this.elActionControls.classList.add('hidden');
    }

    if (manifest.exhibitId === 'keyboard') {
      this.elKbdHud.classList.remove('hidden');
    } else {
      this.elKbdHud.classList.add('hidden');
    }
  }

  setActiveViewpointButton(index) {
/* Bottom Dock */
#hud-dock {
  position: fixed;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: nowrap;
  max-width: calc(100vw - 20px);
  padding: 5px 7px;
  border-radius: 13px;
  background: var(--bg-glass);
  border: 1px solid var(--border-glass);
  backdrop-filter: blur(16px);
  z-index: 25;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  overflow-x: auto;
}

.dock-group {
  display: flex;
  align-items: center;
  gap: 3px;
  padding-right: 6px;
  border-right: 1px solid rgba(255, 255, 255, 0.12);
}

.dock-group:last-child {
  padding-right: 0;
  border-right: none;
}

.dock-btn {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-main);
  padding: 5px 8px;
  border-radius: 8px;
  font-size: 10.75px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}

/* 100 mm Descent into the Gap Transition Curtain */
#gap-descent-curtain {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 50%, rgba(8, 22, 38, 0.94), rgba(5, 3, 12, 0.99));
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.45s ease;
}

#gap-descent-curtain.active {
  opacity: 1;
}

#gap-descent-curtain.hidden {
  display: none;
}

.gap-seam-line {
992 state.timeLensActive = false;
1159 state.xrayActive = Boolean(opts.xray);
1404 id: 'btn-squisher-freeze',
1405 label: 'Freeze (G)',
1406 onClick: () => triggerSquisherFreeze({ manual: true }),
2784 function disposeSquisherFreeze() {
2785 const sf = state.squisherFreeze;
2811 const btn = document.getElementById('btn-squisher-freeze');
2815 function cancelSquisherFreeze() {
2816 const sf = state.squisherFreeze;
2818 disposeSquisherFreeze();
2834 function buildSquisherFreezeSculpture(bound) {
2835 const sf = state.squisherFreeze;
2836 disposeSquisherFreeze();
2840 root.name = 'SquisherFreezeRoot';
2844 // Shared geometries disposed ONCE in disposeSquisherFreeze()!
3031 function triggerSquisherFreeze({ manual = false } = {}) {
3044 const sf = state.squisherFreeze;
3046 if (manual) cancelSquisherFreeze();
3049 buildSquisherFreezeSculpture(state.bound);
3057 const btn = document.getElementById('btn-squisher-freeze');
3068 function stepSquisherFreeze() {
3069 const sf = state.squisherFreeze;
3072 cancelSquisherFreeze();
3082 sf.freezesCompleted += 1;
3086 disposeSquisherFreeze();
4904 if (state.splitActive) setEdition('enhanced', false);
5418 if (res.hit === 'perfect' && !opts.suppressFreeze && state.squisherFreeze.phase === 'idle') {
5419 triggerSquisherFreeze({ manual: false });
5565 state.timeLensActive = Boolean(active);
5571 cancelSquisherFreeze();
6125 setEdition(state.edition === 'original' ? 'enhanced' : 'original', false);
6128 if (state.mode === 'exhibit') setEdition(state.edition, !state.splitActive);
6154 triggerSquisherFreeze({ manual: true });
6221 renderer.setAnimationLoop(() => {
6225 state.simTime += dt;
6327 stepSquisherFreeze();
6673 setEdition: (ed, split) => setEdition(ed, split),
6689 state.simTime += d;
6700 stepSquisherFreeze();
6803 triggerSquisherFreeze: (opts) => triggerSquisherFreeze(opts),
6804 cancelSquisherFreeze: () => cancelSquisherFreeze(),
6805 getSquisherFreezeState: () => {
6806 const sf = state.squisherFreeze;
6852 freezesCompleted: sf.freezesCompleted,
5 * - Touch Plus / Hand Tracking ray pointers & pinch/trigger selection
44 // Controllers - dynamically track real inputSource.handedness!
49 ctrl.userData.handedness = null;
61 ctrl.userData.handedness = e.data?.handedness || (i === 0 ? 'right' : 'left');
62 this._rebindHandedness();
66 ctrl.userData.handedness = null;
67 this._rebindHandedness();
138 _rebindHandedness() {
139 const left = this.controllers.find((c) => c.userData.handedness === 'left') || this.controllers[1];
140 const right = this.controllers.find((c) => c.userData.handedness === 'right') || this.controllers[0];
159 pulseHaptic(handedness = 'both', intensity = 0.4, durationMs = 40) {
161 const h = c.userData.handedness;
162 if (handedness !== 'both' && h !== handedness) continue;
182 entry.id = c.userData.handedness || `xr-${i}`;
224 getTwoHandedAimState(targetWorldPos) {
342 // Forward to scene interaction handler (portals, monoliths, keyboard, figures)
364 optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'],
387 // Right hand snap turn (30� or 45�)
388 if (source.handedness === 'right' && Math.abs(axX) > 0.65 && this._snapCooldown <= 0) {
394 // Left hand smooth comfort teleport step along look direction
395 if (source.handedness === 'left' && Math.abs(axY) > 0.3) {
5 * Car Roadsters, etc.) and remain strictly muted until the visitor enables Audio.
30 if (this.ctx.state === 'suspended') {
134 playChime(freq = 523.25, pos = [0, 1.5, 0], duration = 0.28) {
credits
original
scene
manifest.json
credits\credits.json
original\scene.glb
scene\scene.json

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
Get-Command node,python -ErrorAction SilentlyContinue; Read-Section "'$m 6220 6237; Read-Section $m 6684 6704; 
Read-Section $m 1734 1748; Read-Section $m 698 729; Read-Section $q 600 641; Read-Section 
'"'player/src/audio/spatial-audio.js' 130 167; Find-SourceLines "'$m 
'"'PerspectiveCamera|exhibitStage\\.|\\.enhancedRoot\\.(position|scale)|applyViewpoint\\(|viewpoints\\.map'; 
Find-SourceLines 'player/index.html' 'dock|btn-vr'; Find-SourceLines "'$q 
'"'viewport|width|height|14\\.|15\\.|16\\.|OUT_DIR ='|Select-Object -First 20; Get-ChildItem exhibits -Name; 
Get-Content exhibits/hand/manifest.json -TotalCount 45; Get-Content SPRINT_IMPROVEMENT_PLAN.md -Tail 25" in 
D:\zippieland
 succeeded in 326ms:

CommandType     Name                                               Version    Source                                   
-----------     ----                                               -------    ------                                   
Application     node.exe                                           25.9.0.0   C:\Program Files\nodejs\node.exe         
Application     python.exe                                         3.10.11... C:\Users\jeffr\AppData\Local\Programs\...
let lastTime = performance.now();
renderer.setAnimationLoop(() => {
  const now = performance.now();
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  state.simTime += dt;

  // Desktop WASD movement
  if (!xrRig.inVR && (pressedKeys.has('w') || pressedKeys.has('s') || pressedKeys.has('a') || pressedKeys.has('d'))) {
    const speed = state.exhibitId === 'scuba' || state.exhibitId === 'car' ? 28 : 4.8;
    const fwd = new THREE.Vector3();
    camera.getWorldDirection(fwd);
    fwd.y = 0;
    fwd.normalize();
    const right = new THREE.Vector3().crossVectors(fwd, camera.up).normalize();
    const delta = new THREE.Vector3();
    if (pressedKeys.has('w')) delta.add(fwd);
    if (pressedKeys.has('s')) delta.sub(fwd);
  stepSim: (sec) => {
    let rem = Math.max(0, sec);
    while (rem > 1e-6) {
      const d = Math.min(0.1, rem);
      rem -= d;
      state.simTime += d;
      if (state.vm) state.vm.step(d);
      if (state.monolithSim) state.monolithSim.step(d);
      if (state.keyboardSim) {
        state.keyboardSim.step(d);
        stepKeyboardMemory(d);
      }
      if (state.handSim) state.handSim.step(d);
      if (state.templeOrbSim) state.templeOrbSim.step(d);
      if (state.squisherSim) {
        state.squisherSim.step(d);
        stepSquisherFreeze();
      }
      if (state.whaleWhisper.cooldown > 0) state.whaleWhisper.cooldown = Math.max(0, state.whaleWhisper.cooldown - d);
      if (state.exhibitId === 'scuba') {
        stepWhaleWelcome(d);
}

// Sprint 39: "The Seven Ways Light Remembers" - 1996 Slab World optical ribbon & prism unity (Enhanced only, 0 cr!)
const SLAB_LIGHT_SPECS = [
  { id: 'slab_white',   name: 'White',   cx: 0.0,   y: 2, z: 4,  color: '#f8fafc', hasEmissive: false, trans: 0.0,  
hasShadow: true,  hz: 261.63 },
  { id: 'slab_red',     name: 'Red',     cx: 0.88,  y: 2, z: 0,  color: '#ff3b3b', hasEmissive: true,  trans: 0.0,  
hasShadow: false, hz: 293.66 },
  { id: 'slab_green',   name: 'Green',   cx: -2.25, y: 2, z: 2,  color: '#22ff66', hasEmissive: false, trans: 0.50, 
hasShadow: false, hz: 329.63 },
  { id: 'slab_blue',    name: 'Blue',    cx: 3.28,  y: 2, z: -2, color: '#3b82ff', hasEmissive: true,  trans: 0.25, 
hasShadow: false, hz: 349.23 },
  { id: 'slab_yellow',  name: 'Yellow',  cx: 4.95,  y: 2, z: 3,  color: '#ffe135', hasEmissive: false, trans: 0.50, 
hasShadow: false, hz: 392.00 },
  { id: 'slab_cyan',    name: 'Cyan',    cx: -4.28, y: 2, z: -5, color: '#22f2ff', hasEmissive: false, trans: 0.0,  
hasShadow: true,  hz: 440.00 },
  { id: 'slab_magenta', name: 'Magenta', cx: 2.0,   y: 2, z: -6, color: '#ff42d8', hasEmissive: true,  trans: 0.0,  
hasShadow: false, hz: 493.88 },
];
const SLAB_PRISM_POS = new THREE.Vector3(0.7, 5.5, 1.0);
const SLAB_UNITY_TOP = new THREE.Vector3(0.7, 6.85, 1.0);

    const dO = new THREE.DirectionalLight('#ffffff', 1.45);
    dO.position.set(150, 200, 150);
    state.origLightsGroup.add(dO);

    state.enhLightsGroup.add(new THREE.HemisphereLight('#b5dcff', '#3a4a2e', 1.35));
    const sun = new THREE.DirectionalLight('#fff6dc', 2.35);
    sun.position.set(180, 280, 160);
    state.enhLightsGroup.add(sun);
  }
}

function setXRay(enabled) {
  state.xrayActive = Boolean(enabled);
  if (state.xrayActive) {
    cancelSquisherFreeze();
    cancelStairwayMemory();
    cancelSlabLightMemory();
  }
  if (state.bound) state.bound.setXRay(state.xrayActive);
  let pillHtml = '';
  if (state.xrayActive && state.bound) {
    const s = state.bound.manifest.stats || {};
    const extra = state.exhibitId === 'scuba'
      ? ` � BARREL.PLG: 24v/44t � WHEEL.PLG: 40v/56t � SAIL.PLG: 11vx3 
(userep=${state.vm?.nodes.get(state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('SAIL.PLG'))?.id)?.activeRep ?? 1})`
      : '';
    pillHtml = `<b>X-RAY POLYGON ARCHAEOLOGY</b><br/>`
      + `GLB Geometry: ${state.bound.totalSceneVerts.toLocaleString()} verts � 
${state.bound.totalSceneTris.toLocaleString()} tris`
      + (s.plgFilesOnDisk ? ` � ${s.plgFilesOnDisk} PLGs` : '')
      + extra;
  }
  hud.updateArchaeologyUI(state.xrayActive, state.crtActive, pillHtml);
}

            # 13b-13d. SPRINT 39: 1996 SLAB WORLD - "THE SEVEN WAYS LIGHT REMEMBERS" (0 cr!)
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            sl_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            sl_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); 
window.__ZIPPIELAND__.setTimeLens(true); }")
            sl_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            sl_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")

            slabs_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 
9999")
            # Real DOM 'g' trigger -> 13b at t=2.6s (Green arrived at 2.0s!)
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 26; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_green = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13b_slabs_green_transmission.png"))
            print("Captured 13b_slabs_green_transmission.png")

            # Continue to t=6.9s -> 13c (all 7 arrived & gathering to prism!)
            page.evaluate("() => { for (let i = 0; i < 43; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_gather = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13c_slabs_seven_gathering.png"))
            print("Captured 13c_slabs_seven_gathering.png")

            # Continue to t=8.0s -> 13d HERO SHOT (pure white unity shaft!)
            page.evaluate("() => { for (let i = 0; i < 11; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_unity = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13d_slabs_white_unity.png"))
            print("Captured 13d_slabs_white_unity.png")

            # Finish past 9.6s -> clean idle disposal
            page.evaluate("() => { for (let i = 0; i < 20; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_done = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")

            # Mid-flight 'g' cancel + 10-cycle stress rebuild + Headlight toggle check
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 12; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
      this.emitters.set('car', { panner: cp, gain: cg, osc: co, filter: cf, nodes: [co] });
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
    o.stop(ctx.currentTime + duration + 0.02);
    o.onended = () => {
      try { p.disconnect(); g.disconnect(); } catch {}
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
    const em = this.emitters.get('car');
    if (!em || !em.osc || !this.ctx) return;
    const t = this.ctx.currentTime;
    em.osc.frequency.setTargetAtTime(revActive ? 92 : 46, t, 0.25);
39 const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.08, 1200);
367 exhibitStage.name = 'ExhibitStage';
378 onSelectViewpoint: (idx) => applyViewpoint(idx),
807 function applyViewpoint(index) {
1073 exhibitStage.add(gc.group);
1135 applyViewpoint(0);
1154 exhibitStage.add(bound.originalRoot);
1155 exhibitStage.add(bound.originalExtrasGroup);
1156 exhibitStage.add(bound.enhancedRoot);
1157 exhibitStage.add(bound.enhancedExtrasGroup);
1158 exhibitStage.add(bound.xrayRoot);
1194 applyViewpoint(4);
1426 applyViewpoint(opts.viewpoint ?? 0);
6160 applyViewpoint(parseInt(k, 10) - 1);
6918 setGapViewpoint: (idx) => applyViewpoint(idx),
78 <!-- Bottom Control Dock -->
79 <nav id="hud-dock">
80 <div class="dock-group">
81 <button id="btn-hub" class="dock-btn active" title="Return to Festival Hub (H)">Hub</button>
84 <div id="edition-controls" class="dock-group hidden">
85 <button id="btn-original" class="dock-btn" data-edition="original" title="1990s Source-Faithful 
(E)">Original</button>
86 <button id="btn-enhanced" class="dock-btn" data-edition="enhanced" title="Procedural PBR / Lighting / Shader 
Preview - Same Source Geometry (E)">Enhanced-Lite</button>
87 <button id="btn-split" class="dock-btn" title="Archaeologist's Split-View Clip-Plane Lens (L)">Split Lens</button>
91 <div id="viewpoint-controls" class="dock-group hidden"></div>
93 <div id="exhibit-action-controls" class="dock-group hidden"></div>
95 <div id="archaeology-controls" class="dock-group hidden">
96 <button id="btn-xray" class="dock-btn" title="X-Ray Polygon Archaeology Wireframe (X)">X-Ray</button>
97 <button id="btn-crt" class="dock-btn" title="1995 VGA CRT Scanline Lens (V)">CRT</button>
100 <div class="dock-group">
101 <button id="btn-audio" class="dock-btn" title="Toggle Audio (M)">Audio Off</button>
102 <button id="btn-vr" class="dock-btn dock-btn-vr" title="Enter WebXR VR">Enter VR</button>
20 OUT_DIR = REPO_ROOT / "qa_screenshots"
103 context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
703 # 14. 1997 Fairy-tale Castle (castle.wrl, David R. Nadeau - golden hour!)
710 # 15. 1997 Temple of the Orb (temple.wrl - Resonance Ritual + Orb Keeper stamp!)
753 # 16. 1997 The Stairway (stairwy.wrl - 2nd Festival Hub, Stairway of Secrets Six Seals!)
1313 page.evaluate("() => window.__ZIPPIELAND__.setCamera([-0.88, 2.34, 14.15], [-2.2, 2.25, 19.2])")
1350 # Act IV Full Cathedral Crescendo at t = 16.4s (dead-on 2.0s Heartbeat peak squish!)
1672 # Finish reverse replay (to 17.2s > 16.0s)
1689 expected_times = [round(16.0 - x["t"], 3) for x in reversed(cond_rec.get("recorded", []))] if cond_rec else []
1819 # Step 141 * 0.1 = 14.1s -> ~0.77s into crown_finale (exact Astra #30 shot!)
car
castle
figures
hand
keyboard
monolith
ogre_gallery
room
scuba
slabs
squisher
stairway
temple
catalog.json
{
  "schemaVersion": "1.0.0",
  "exhibitId": "hand",
  "title": "1992 Virtual Hand",
  "creator": "Dave Stampe",
  "era": "July 1992",
  "description": "Dave Stampe�?Ts iconic 11-segment REND386 polygon hand (HANDSM.FIG) restored with exact 
sub-millimeter pivots and live WebXR hand-tracking pose binding.",
  "format": "rend386",
  "units": "meters",
  "coordinateBasis": "right-handed, Y-up, +Z out of screen",
  "worldScaleMetersPerUnit": 0.004,
  "paths": {
    "scene": "scene/scene.json",
    "originalGlb": "original/scene.glb",
    "credits": "credits/credits.json"
  },
  "sourceHashes": {
    "entryFile": {
      "path": "HANDSM.FIG",
      "sha256": "82c9358ae8be7c033fbeba0241059bc0668bfd3470b7611592b0a8325ea33e22"
    },
    "plgFilesHashed": 5
  },
  "stats": {
    "plgFilesOnDisk": 5,
    "segments": 11,
    "uniquePlgVerts": 66,
    "uniquePlgPolys": 30,
    "uniquePlgTris": 62,
    "glbBytes": 44832
  },
  "editionBindings": {
    "original": {
      "label": "Original (1992 Source-Faithful)",
      "source": "original/scene.glb",
      "notes": "Exact 5 PLGs and 11-segment hierarchy using authentic v * scale + shift pivots."
    },
    "enhancedLite": {
      "label": "Enhanced-Lite (Procedural PBR / Lighting / Shader Preview �?" Same Source Geometry)",
      "source": "original/scene.glb",
      "aiGeneratedMeshes": false,
      "notes": "Same 1992 polygon hand with cyber-ceramic PBR finish and pedestal lighting."
    }
  },
  "provenanceClaims": [
---

## 3. Earlier Priority Backlog (Quest 3 & Phase 2)

### Priority 1: Real Meta Quest 3 Headset Validation
- Test live stereo rendering (confirm clip-plane Split Lens eye parity & no eye-swap artifacts)
- Verify `XRHand` curl mapping driving Dave Stampe's 1992 `HANDSM.FIG` in VR
- Listen to 3D HRTF `PannerNode` emitters (Whale, Wheel, Dragon, Car engine, Keyboard) inside headset
- Profile sustained **72 Hz (13.9 ms/frame)** across all 11 exhibits

### Priority 2: `stairwy.wrl` Second Festival Hub (Relieving Hub Crowding)
- Convert `sources/web3d_vrml2sourcebook/Siggraph98Course/originals/stairwy.wrl` (*The Stairway*, David R. Nadeau, 
1997) into a monumental vertical second Hub wing with 6 branching doorways (`temple`, `castle`, `monolith`, 
`keyboard`, `slabs`, `atorch.wrl`!)
- Add teleport-pad navigation along the marble stairs so Quest 3 visitors stay 100% comfortable

### Priority 3: Astra Sprint C Defect Polish
1. **Castle (`14_castle_1997.png`):** Add soft contact shadows under towers/entryway + richer multi-scale meadow grass 
variation.
2. **Hub (`01_hub.png`):** Upgrade small descriptive plaques to MSDF / distance-simplified typography for crisp Quest 
3 readability from spawn.
3. **Temple (`15_temple_orb_1997.png`):** Brighten `RingSet1`/`RingSet2` orbital rings (`emissive` rim glow / thicker 
visual contrast) against the dark nave backdrop.
4. **Demo Room (`10_room_1992.png` / `10b_room_hall_desk.png`):** Fix red/gray crosshatching z-fighting on the right 
wall of `10b` and dial back procedural wood-grain repetition competing with Metalman.

### Priority 4: Next-Gen Graphics & Phase 2 Foundations
- **Blender Hand-Authored SCUBA Gold Benchmark (A6 compliant, zero AI meshes):** `BARREL.PLG`, `PLANKS.PLG`, 
`WHEEL.PLG`, `SAIL.PLG` A- 3 constrained to �% 1 mm registration deviation from original pivots.
- **WebGPU / TSL Node Material Upgrade Path:** Optional compute-generated caustics & GPU-instanced ambient reef boids 
(tagged `NEW`, keeping WebGL2 automatic fallback).
- **Cleared Additional Worlds Queue:** `atorch.wrl`, `PORTICO.FIG` exact authored colonnade layout, VR Archaeology Lab 
(live PLG hex-color & `##MULTI` workbench), Megatripolis Ambient Chillout Tent.
- **Phase 2 Native Quest 3 Port:** Unity 6 LTS + OpenXR reusing the exact same deterministic `exhibits/<id>/` GLBs + 
C# port of `shared/vr386-vm.js`.



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
Find-SourceLines "'$m '"'PerspectiveCamera|exhibitStage\\.|\\.enhancedRoot\\.(position|scale)|applyViewpoint\\(|viewpoi
nts\\.map|setExhibitMode'; Read-Section 'player/src/audio/spatial-audio.js' 130 159; Read-Section "'$q 612 636; 
Get-ChildItem qa_screenshots -Name | Where-Object {$_ -match '"'"'^1[234]|json'"'}; @'
const fs=require('fs'),b=fs.readFileSync('exhibits/hand/original/scene.glb'),g=JSON.parse(b.toString('utf8',20,20+b.rea
dUInt32LE(12)));
for(let n of g.nodes){let 
p=g.meshes[n.mesh]?.primitives;console.log(n.name,n.translation||'',p?.length||'',p?.map(k=>{let 
a=g.accessors[k.attributes.POSITION];return [a.min,a.max].flat().map(x=>+x.toFixed(4)).join(',')}).join(' ')||'')}
'@ | node" in D:\zippieland
 succeeded in 254ms:
39 const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.08, 1200);
367 exhibitStage.name = 'ExhibitStage';
378 onSelectViewpoint: (idx) => applyViewpoint(idx),
807 function applyViewpoint(index) {
1073 exhibitStage.add(gc.group);
1076 hud.setExhibitMode(
1135 applyViewpoint(0);
1154 exhibitStage.add(bound.originalRoot);
1155 exhibitStage.add(bound.originalExtrasGroup);
1156 exhibitStage.add(bound.enhancedRoot);
1157 exhibitStage.add(bound.enhancedExtrasGroup);
1158 exhibitStage.add(bound.xrayRoot);
1194 applyViewpoint(4);
1423 hud.setExhibitMode(bound.manifest, bound.sceneData.viewpoints || [], state.edition, state.splitActive, 
state.splitRatio, actionButtons);
1426 applyViewpoint(opts.viewpoint ?? 0);
6160 applyViewpoint(parseInt(k, 10) - 1);
6918 setGapViewpoint: (idx) => applyViewpoint(idx),
      this.emitters.set('car', { panner: cp, gain: cg, osc: co, filter: cf, nodes: [co] });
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
    o.stop(ctx.currentTime + duration + 0.02);
    o.onended = () => {
      try { p.disconnect(); g.disconnect(); } catch {}
    };
  }

  setEmitterPosition(id, x, y, z) {
    const em = this.emitters.get(id);
    if (!em || !this.ctx) return;
    const t = this.ctx.currentTime;
    em.panner.positionX.setValueAtTime(x, t);
    em.panner.positionY.setValueAtTime(y, t);
            slabs_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 
9999")
            # Real DOM 'g' trigger -> 13b at t=2.6s (Green arrived at 2.0s!)
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 26; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_green = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13b_slabs_green_transmission.png"))
            print("Captured 13b_slabs_green_transmission.png")

            # Continue to t=6.9s -> 13c (all 7 arrived & gathering to prism!)
            page.evaluate("() => { for (let i = 0; i < 43; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_gather = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13c_slabs_seven_gathering.png"))
            print("Captured 13c_slabs_seven_gathering.png")

            # Continue to t=8.0s -> 13d HERO SHOT (pure white unity shaft!)
            page.evaluate("() => { for (let i = 0; i < 11; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_unity = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13d_slabs_white_unity.png"))
            print("Captured 13d_slabs_white_unity.png")

            # Finish past 9.6s -> clean idle disposal
            page.evaluate("() => { for (let i = 0; i < 20; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
12_virtual_hand_1992.png
13b_slabs_green_transmission.png
13c_slabs_seven_gathering.png
13d_slabs_white_unity.png
13_slab_world_1996.png
14_castle_1997.png
qa_report.json
handsm_mount [ 0, 0.55, 0 ]  
handsm.palm [ 0, -0.196, 0 ]  
handsm.palm::mesh  2 -0.26,0,-0.05,0.26,0.52,0.05 -0.26,0,-0.05,0.26,0.52,0.05
handsm.palm.thumb [ -0.256, 0, 0.048 ]  
handsm.palm.thumb::mesh  2 -0.16,0,-0.133,0.05,0.32,0.002 -0.16,0,-0.133,0.05,0.32,0.002
handsm.palm.thumb.thumb_distal [ -0.16, 0.256, 0 ]  
handsm.palm.thumb.thumb_distal::mesh  5 -0.01,0,-0.1,0,0.2,0 -0.1,0,-0.1,-0.09,0.2,0 -0.1,0,-0.09,0,0.2,0 
-0.1,0,-0.1,0,0.2,-0.09 -0.08,0.15,0.002,-0.02,0.2,0.002
handsm.palm.index_finger [ -0.20800000000000002, 0.516, 0.048 ]  
handsm.palm.index_finger::mesh  4 0.052,0,-0.1,0.052,0.25,0 -0.048,0,0,0.052,0.25,0 -0.048,0,-0.1,-0.048,0.25,0 
-0.048,0,-0.1,0.052,0.25,-0.1
handsm.palm.index_finger.index_distal [ 0, 0.248, 0 ]  
handsm.palm.index_finger.index_distal::mesh  5 0.042,0,-0.1,0.052,0.25,0 -0.048,0,-0.1,-0.038,0.25,0 
-0.048,0,-0.09,0.052,0.25,0 -0.048,0,-0.1,0.052,0.25,-0.09 -0.028,0.1875,0.002,0.032,0.25,0.002
handsm.palm.middle_finger [ -0.068, 0.516, 0.048 ]  
handsm.palm.middle_finger::mesh  4 0.052,0,-0.1,0.052,0.3,0 -0.048,0,0,0.052,0.3,0 -0.048,0,-0.1,-0.048,0.3,0 
-0.048,0,-0.1,0.052,0.3,-0.1
handsm.palm.middle_finger.middle_distal [ 0, 0.296, 0 ]  
handsm.palm.middle_finger.middle_distal::mesh  5 0.042,0,-0.1,0.052,0.3,0 -0.048,0,-0.1,-0.038,0.3,0 
-0.048,0,-0.09,0.052,0.3,0 -0.048,0,-0.1,0.052,0.3,-0.09 -0.028,0.225,0.002,0.032,0.3,0.002
handsm.palm.ring_finger [ 0.068, 0.516, 0.048 ]  
handsm.palm.ring_finger::mesh  4 0.052,0,-0.1,0.052,0.3,0 -0.048,0,0,0.052,0.3,0 -0.048,0,-0.1,-0.048,0.3,0 
-0.048,0,-0.1,0.052,0.3,-0.1
handsm.palm.ring_finger.ring_distal [ 0, 0.296, 0 ]  
handsm.palm.ring_finger.ring_distal::mesh  5 0.042,0,-0.1,0.052,0.25,0 -0.048,0,-0.1,-0.038,0.25,0 
-0.048,0,-0.09,0.052,0.25,0 -0.048,0,-0.1,0.052,0.25,-0.09 -0.028,0.1875,0.002,0.032,0.25,0.002
handsm.palm.pinky [ 0.20800000000000002, 0.516, 0.048 ]  
handsm.palm.pinky::mesh  4 0.052,0,-0.1,0.052,0.2,0 -0.048,0,0,0.052,0.2,0 -0.048,0,-0.1,-0.048,0.2,0 
-0.048,0,-0.1,0.052,0.2,-0.1
handsm.palm.pinky.pinky_distal [ 0, 0.196, 0 ]  
handsm.palm.pinky.pinky_distal::mesh  5 0.042,0,-0.1,0.052,0.2,0 -0.048,0,-0.1,-0.038,0.2,0 -0.048,0,-0.09,0.052,0.2,0 
-0.048,0,-0.1,0.052,0.2,-0.09 -0.028,0.15,0.002,0.032,0.2,0.002

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
@'
import * as T from './player/node_modules/three/build/three.module.js';
import {VirtualHandSim} from './player/src/sim/hand-rig.js';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('exhibits/hand/scene/scene.json')),sim=new VirtualHandSim(d), map=new Map,root=new 
T.Group;root.position.y=.55;
for(let p of d.placements){let o=new 
T.Group;o.position.fromArray(p.transform.translation);(map.get(p.parentId)||root).add(o);map.set(p.id,o)}
const cam=new T.PerspectiveCamera(56,1.6,.08,1200);cam.position.fromArray(d.viewpoints[0].position);cam.lookAt(...d.vie
wpoints[0].target);cam.updateMatrixWorld();
const pix=v=>{let p=v.clone().project(cam);return [Math.round(720+720*p.x),Math.round(450-450*p.y)]}
function measure(name){sim.applyToNodeMap(map);root.updateMatrixWorld(true);const a=[2,4,6,8,10,0].map((i,j)=>new T.Vec
tor3(i===2?-.05:i?.002:0,[.2,.25,.3,.25,.2,.26][j],i?-.049:0).applyMatrix4(map.get(d.handSegments[i].placementId).matri
xWorld)); console.log(name,'gap',a[0].distanceTo(a[1]),'tips,palm,mid',a.concat([a[0].clone().lerp(a[1],.5)]).map(v=>[.
..v.toArray().map(x=>+x.toFixed(4)),...pix(v)]));}

for(let p of ['open','pinch']){sim.setPose(p);sim.step(10);measure(p)}
'@ | node --input-type=module; Read-Section "'$m 806 831; Read-Section $m 1421 1448; Read-Section $b 1300 1322; 
Get-Content exhibits/castle/manifest.json -TotalCount 38; Get-Content 
player/node_modules/three/src/geometries/TubeGeometry.js | Select-String '"'getPoint|generateSegment'" in D:\zippieland
 succeeded in 312ms:
open gap 0.5355065155336303 tips,palm,mid [
  [ -0.3315, 0.8376, -0.0582, 600, 453 ],
  [ -0.206, 1.3581, -0.0526, 644, 260 ],
  [ -0.066, 1.4617, -0.0321, 695, 219 ],
  [ 0.07, 1.406, -0.056, 747, 242 ],
  [ 0.21, 1.2504, -0.062, 798, 300 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.2687, 1.0979, -0.0554, 622, 357 ]
]
pinch gap 0.8602238915504677 tips,palm,mid [
  [ -0.6578, 0.5539, -0.2535, 503, 541 ],
  [ -0.2449, 0.9941, 0.3595, 607, 398 ],
  [ -0.069, 1.4699, 0.0072, 693, 213 ],
  [ 0.0549, 1.4149, 0.0783, 741, 229 ],
  [ 0.19, 1.2611, 0.1161, 795, 289 ],
  [ 0.0075, 0.6115, -0.0354, 723, 536 ],
  [ -0.4513, 0.774, 0.053, 548, 480 ]
]

function applyViewpoint(index) {
  const vps =
    state.mode === 'gap' && state.gapChamber
      ? state.gapChamber.viewpoints || []
      : state.bound?.sceneData?.viewpoints || [];
  const vp = vps[index];
  if (!vp) return;
  state.viewpointIndex = index;
  state.currentRideActive = false;
  camera.position.set(...vp.position);
  controls.target.set(...vp.target);
  controls.update();
  if (xrRig.inVR) xrRig.setRigPosition(vp.position[0], Math.max(0, vp.position[1] - 1.55), vp.position[2]);
  hud.setActiveViewpointButton(index);
}

function clearExhibit() {
  hud.hideToast?.();
  clearGroup(exhibitStage);
  clearGroup(state.highlightGroup);
  disposeLookingGlass();
  disposeDragonPuppets();
  disposeCarWind();
  disposeMonolithBlink();
  disposeKeyboardMemory();
  bound.setEditionMode(state.edition, state.splitActive);
  syncLightingAndBg();
  hud.setExhibitMode(bound.manifest, bound.sceneData.viewpoints || [], state.edition, state.splitActive, 
state.splitRatio, actionButtons);
  if (state.xrayActive) setXRay(true);
  else hud.updateArchaeologyUI(false, state.crtActive, '');
  applyViewpoint(opts.viewpoint ?? 0);
  updateAudioRouting();

  // Pre-warm both edition shader programs on exhibit entry so subsequent toggles have 0 compile hitch!
  renderer.compile(scene, camera);

  // Advance VM a tiny beat so initial poses (e.g., 3DMan running pose, dragon flight) look alive immediately
  if (state.vm) {
    state.vm.step(exhibitId === 'figures' ? 0.65 : 0.05);
    applyVmToVisuals();
  }

  if (state.inspectorOpen) refreshInspector();
}

function toggleCurrentRide() {
  if (state.exhibitId !== 'scuba') return;
  state.currentRideActive = !state.currentRideActive;
  const btn = document.getElementById('btn-current-ride');
  if (btn) {
    btn.textContent = state.currentRideActive ? `Current: L${state.currentRideIndex + 1}` : 'Current: Off';
    btn.classList.toggle('active', state.currentRideActive);
  }
    sceneData,
    credits,
    envMap,
    originalRoot,
    originalExtrasGroup,
    enhancedRoot,
    enhancedExtrasGroup,
    xrayRoot,
    origNodes,
    enhNodes,
    xrayNodes,
    origDefs,
    enhDefs,
    xrayDefs,
    origReps,
    enhReps,
    xrayReps,
    fxRefs,
    totalSceneTris: Math.round(totalSceneTris),
    totalSceneVerts,
    boundNodeCount: origNodes.size,
    boundRepGroupCount: origReps.size,
    originalClipPlane,
{
  "schemaVersion": "1.0.0",
  "exhibitId": "castle",
  "title": "Fairy-tale Castle",
  "creator": "David R. Nadeau",
  "era": "1997",
  "description": "Monumental primitive-built VRML 2.0 citadel assembled from Boxes, Cones, and Cylinders �?" elevated 
with golden-hour sky & masonry PBR in Enhanced-Lite.",
  "format": "vrml2",
  "units": "meters",
  "coordinateBasis": "right-handed, Y-up, +Z out of screen",
  "paths": {
    "scene": "scene/scene.json",
    "originalGlb": "original/scene.glb",
    "credits": "credits/credits.json"
  },
  "sourceHashes": {
    "entryFile": {
      "path": "castle.wrl",
      "sha256": "4d25d392ef6986d904cec356784bb464fbacf047b050e21a7e0019c383c49e0d"
    }
  },
  "stats": {
    "meshes": 34,
    "glbBytes": 103760
  },
  "editionBindings": {
    "original": {
      "label": "Original (1997 Source-Faithful)",
      "source": "original/scene.glb",
      "notes": "Exact VRML 2.0 primitive cylinders, cones, boxes, and flat colors."
    },
    "enhancedLite": {
      "label": "Enhanced-Lite (Procedural PBR / Lighting / Shader Preview �?" Same Source Geometry)",
      "source": "original/scene.glb",
      "aiGeneratedMeshes": false,
      "notes": "Same castle geometry with limestone masonry, crimson slate spires, meadow grass, and golden-hour 
Rayleigh sky."
    }
  },

 * 	getPoint( t, optionalTarget = new THREE.Vector3() ) {
				generateSegment( i );
			generateSegment( ( closed === false ) ? tubularSegments : 0 );
		function generateSegment( i ) {
			// we use getPointAt to sample evenly distributed points from the given path
			P = path.getPointAt( i / tubularSegments, P );



codex
I found two details that change the choreography. The plinth top is at y = 0.34 m, and the stock `pinch` pose leaves 
the displayed tips about 0.86 m apart. I’ll test an Enhanced-only pose that frames the universe while preserving the 
five existing pose buttons.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
@'
import * as T from './player/node_modules/three/build/three.module.js';
import {VirtualHandSim} from './player/src/sim/hand-rig.js';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('exhibits/hand/scene/scene.json')),sim=new VirtualHandSim(d), map=new Map,root=new 
T.Group;root.position.y=.55;
for(let p of d.placements){let o=new 
T.Group;o.position.fromArray(p.transform.translation);(map.get(p.parentId)||root).add(o);map.set(p.id,o)}
const cam=new T.PerspectiveCamera(56,1.6,.08,1200);cam.position.fromArray(d.viewpoints[0].position);cam.lookAt(...d.vie
wpoints[0].target);cam.updateMatrixWorld();
const pix=v=>{let p=v.clone().project(cam);return [Math.round(720+720*p.x),Math.round(450-450*p.y)]}
function measure(name){sim.applyToNodeMap(map);root.updateMatrixWorld(true);const a=[2,4,6,8,10,0].map((i,j)=>new T.Vec
tor3(i===2?-.05:i?.002:0,[.2,.25,.3,.25,.2,.26][j],i?-.049:0).applyMatrix4(map.get(d.handSegments[i].placementId).matri
xWorld)); console.log(name,'gap',a[0].distanceTo(a[1]),'tips,palm,mid',a.concat([a[0].clone().lerp(a[1],.5)]).map(v=>[.
..v.toArray().map(x=>+x.toFixed(4)),...pix(v)]));}

const b=fs.readFileSync('exhibits/hand/original/scene.glb'),g=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
console.log(g.nodes.slice(0,6))
'@ | node --input-type=module; Find-SourceLines "'$m '"'clearGroup\\(|\\.dispose\\(\\)|setEdition\\(' | Select-Object 
-First 18; Read-Section "'$q 672 701; Get-Content player/index.html |Select-Object -Skip 78 -First 26; Get-Content 
player/src/ui/hud.js | Select-Object -Skip 139 -First 22; Get-Content exhibits/castle/scene/scene.json -TotalCount 44' 
in D:\zippieland
 succeeded in 276ms:
[
  {
    name: 'handsm_mount',
    translation: [ 0, 0.55, 0 ],
    rotation: [ 0, 0, 0, 1 ],
    scale: [ 1, 1, 1 ],
    extras: { placementId: 'handsm_mount', role: 'mount' },
    children: [ 1 ]
  },
  {
    name: 'handsm.palm',
    translation: [ 0, -0.196, 0 ],
    rotation: [ 0, 0, 0, 1 ],
    scale: [ 1, 1, 1 ],
    extras: {
      placementId: 'handsm.palm',
      segnum: 0,
      role: 'palm',
      plgFile: 'palm.plg'
    },
    children: [ 2, 3, 7, 11, 15, 19 ]
  },
  {
    name: 'handsm.palm::mesh',
    mesh: 0,
    extras: {
      placementId: 'handsm.palm',
      segnum: 0,
      role: 'palm',
      plgFile: 'PALM.PLG'
    }
  },
  {
    name: 'handsm.palm.thumb',
    translation: [ -0.256, 0, 0.048 ],
    rotation: [ 0, -0.2588190451025208, 0, 0.9659258262890684 ],
    scale: [ 1, 1, 1 ],
    extras: {
      placementId: 'handsm.palm.thumb',
      segnum: 1,
      role: 'thumb_proximal',
      plgFile: 'thumb.plg'
    },
    children: [ 4, 5 ]
  },
  {
    name: 'handsm.palm.thumb::mesh',
    mesh: 1,
    extras: {
      placementId: 'handsm.palm.thumb',
      segnum: 1,
      role: 'thumb_proximal',
      plgFile: 'THUMB.PLG'
    }
  },
  {
    name: 'handsm.palm.thumb.thumb_distal',
    translation: [ -0.16, 0.256, 0 ],
    rotation: [ 0, -0.7071067811865475, 0, 0.7071067811865476 ],
    scale: [ 1, 1, 1 ],
    extras: {
      placementId: 'handsm.palm.thumb.thumb_distal',
      segnum: 2,
      role: 'thumb_distal',
      plgFile: 'thtip.plg'
    },
    children: [ 6 ]
  }
]
372 onSetEdition: (ed) => setEdition(ed, false),
373 onToggleSplit: () => setEdition(state.edition, !state.splitActive),
394 onToggleEdition: () => setEdition(state.edition === 'original' ? 'enhanced' : 'original', false),
395 onToggleSplit: () => setEdition(state.edition, !state.splitActive),
401 function clearGroup(g) {
511 clearGroup(state.origLightsGroup);
512 clearGroup(state.enhLightsGroup);
736 function setEdition(mode, splitActive = false) {
825 clearGroup(exhibitStage);
826 clearGroup(state.highlightGroup);
842 state.bound.dispose();
2051 pGeo.dispose();
2795 sf.sharedSphereGeo.dispose();
2799 sf.sharedContourGeo.dispose();
2803 sf.sharedStemGeo.dispose();
3159 km.sharedPrismGeo.dispose();
3163 km.sharedEdgeGeo.dispose();
3499 if (o.geometry && !o.isSprite) o.geometry.dispose();
            assertions["slab_light_memory_proven"] = bool(
                sl_orig_rejected is False
                and sl_split_rejected is False
                and sl_tl_rejected is False
                and sl_xray_rejected is False
                and sl_green and sl_green.get("phase") == "sweep" and 'slab_green' in sl_green.get("arrivedIds", [])
                and sl_gather and sl_gather.get("phase") == "gather" and sl_gather.get("arrivedIds") == 
expected_slab_order
                and sl_unity and sl_unity.get("phase") == "unity"
                and sl_unity.get("arrivedIds") == expected_slab_order
                and sl_unity.get("uniqueArrivals") == 7
                and sl_unity.get("emissiveReactionCount") == 3
                and sl_unity.get("transparentReactionCount") == 3
                and sl_unity.get("returnFilamentCount") == 7
                and sl_unity.get("unityVisible") is True
                and sl_unity.get("headlightOn") is True
                and sl_unity.get("origUntouched") is True
                and sl_done and sl_done.get("phase") == "idle"
                and sl_done.get("memoriesCompleted", 0) >= 1
                and sl_done.get("geometryCount") == 0
                and sl_done.get("textureCount") == 0
                and sl_mid_phase == "sweep"
                and sl_cancelled and sl_cancelled.get("phase") == "idle"
                and sl_cancelled.get("geometryCount") == 0
                and sl_stress and sl_stress.get("geometryCount") == 0
                and sl_stress.get("textureCount") == 0
                and sl_stress.get("origUntouched") is True
                and sl_hl_off is False
                and sl_hl_on is True
                and slabs_vr_right <= 1438
            )
      <nav id="hud-dock">
        <div class="dock-group">
          <button id="btn-hub" class="dock-btn active" title="Return to Festival Hub (H)">Hub</button>
        </div>

        <div id="edition-controls" class="dock-group hidden">
          <button id="btn-original" class="dock-btn" data-edition="original" title="1990s Source-Faithful 
(E)">Original</button>
          <button id="btn-enhanced" class="dock-btn" data-edition="enhanced" title="Procedural PBR / Lighting / Shader 
Preview �?" Same Source Geometry (E)">Enhanced-Lite</button>
          <button id="btn-split" class="dock-btn" title="Archaeologist's Split-View Clip-Plane Lens (L)">Split 
Lens</button>
          <input id="split-slider" type="range" min="0.08" max="0.92" step="0.005" value="0.5" class="hidden" 
aria-label="Split lens position" />
        </div>

        <div id="viewpoint-controls" class="dock-group hidden"></div>

        <div id="exhibit-action-controls" class="dock-group hidden"></div>

        <div id="archaeology-controls" class="dock-group hidden">
          <button id="btn-xray" class="dock-btn" title="X-Ray Polygon Archaeology Wireframe (X)">X-Ray</button>
          <button id="btn-crt" class="dock-btn" title="1995 VGA CRT Scanline Lens (V)">CRT</button>
        </div>

        <div class="dock-group">
          <button id="btn-audio" class="dock-btn" title="Toggle Audio (M)">Audio Off</button>
          <button id="btn-vr" class="dock-btn dock-btn-vr" title="Enter WebXR VR">Enter VR</button>
        </div>
      </nav>
  }

  updateEditionUI(edition, splitActive, splitRatio = 0.5) {
    this.elBtnOrig.classList.toggle('active', !splitActive && edition === 'original');
    this.elBtnEnh.classList.toggle('active', !splitActive && edition === 'enhanced');
    this.elBtnSplit.classList.toggle('active', splitActive);
    this.elSplitSlider.classList.toggle('hidden', !splitActive);
    this.elSplitSlider.value = String(splitRatio);
    this.elSplitBar.classList.toggle('hidden', !splitActive);
    this.elSplitBar.style.left = `${(splitRatio * 100).toFixed(2)}%`;

    if (splitActive) {
      this.elBadge.className = 'badge badge-split';
      this.elBadge.textContent = 'SPLIT LENS A� Original | Enhanced-Lite (Same Source Geometry)';
    } else if (edition === 'original') {
      this.elBadge.className = 'badge badge-original';
      this.elBadge.textContent = 'ORIGINAL A� 1990s Source-Faithful Geometry & Palette';
    } else {
      this.elBadge.className = 'badge badge-enhanced';
      this.elBadge.textContent = 'ENHANCED-LITE A� Procedural PBR / Lighting / Shader Preview (Same Source Geometry)';
    }
  }
{
  "schemaVersion": "1.0.0",
  "exhibitId": "castle",
  "format": "vrml2",
  "coordinateBasis": {
    "source": "right-handed, Y-up, +Z out of screen, meters (VRML 2.0)",
    "canonical": "right-handed, Y-up, +Z out of screen, meters"
  },
  "viewpoints": [
    {
      "id": "entry",
      "label": "Hero Citadel",
      "position": [
        0,
        62,
        145
      ],
      "target": [
        0,
        96,
        -200
      ]
    },
    {
      "id": "vrml1997",
      "label": "1997 Entry View",
      "position": [
        0,
        4,
        10
      ],
      "target": [
        0,
        78,
        -200
      ]
    },
    {
      "id": "towers",
      "label": "Spire Overview",
      "position": [
        140,
        130,
        -65

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import * as T from './player/node_modules/three/build/three.module.js';
import {VirtualHandSim} from './player/src/sim/hand-rig.js';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('exhibits/hand/scene/scene.json')),sim=new VirtualHandSim(d), map=new Map,root=new 
T.Group;root.position.y=.55;
for(let p of d.placements){let o=new 
T.Group;o.position.fromArray(p.transform.translation);(map.get(p.parentId)||root).add(o);map.set(p.id,o)}
const cam=new T.PerspectiveCamera(56,1.6,.08,1200);cam.position.fromArray(d.viewpoints[0].position);cam.lookAt(...d.vie
wpoints[0].target);cam.updateMatrixWorld();
const pix=v=>{let p=v.clone().project(cam);return [Math.round(720+720*p.x),Math.round(450-450*p.y)]}
function measure(name){sim.applyToNodeMap(map);root.updateMatrixWorld(true);const a=[2,4,6,8,10,0].map((i,j)=>new T.Vec
tor3(i===2?-.05:i?.002:0,[.2,.25,.3,.25,.2,.26][j],i?-.049:0).applyMatrix4(map.get(d.handSegments[i].placementId).matri
xWorld)); console.log(name,'gap',a[0].distanceTo(a[1]),'tips,palm,mid',a.concat([a[0].clone().lerp(a[1],.5)]).map(v=>[.
..v.toArray().map(x=>+x.toFixed(4)),...pix(v)]));}
sim.setPose(\"pinch\");sim.step(10);
function pose(a,b,c,d){[[0,0,0],a,b,c,d].forEach((r,i)=>sim.segments[i].curDeg=r);measure(\"test\")}
pose([-32,8,0],[-10,15,-10],[-10,0,36],[-95,0,-6])
pose([-30,5,3],[-30,10,-8],[-18,0,35],[-105,0,0])
pose([-28,5,5],[-20,15,-6],[-8,0,35],[-95,0,0])
'@ | node --input-type=module; Get-Content player/src/main.js |Select-Object -Skip 400 -First 6; Select-String -Path 
player/src/style.css -Pattern 'slider' -Context 0,4; git status --short" in D:\zippieland
 succeeded in 265ms:
test gap 0.33300255495002 tips,palm,mid [
  [ -0.4577, 0.7585, 0.256, 526, 496 ],
  [ -0.347, 1.0618, 0.3374, 563, 368 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.4023, 0.9101, 0.2967, 544, 434 ]
]
test gap 0.3056399796551175 tips,palm,mid [
  [ -0.4943, 0.7137, 0.2998, 506, 517 ],
  [ -0.3386, 0.9722, 0.3485, 566, 407 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.4165, 0.843, 0.3242, 536, 463 ]
]
test gap 0.35881577309840196 tips,palm,mid [
  [ -0.5083, 0.7404, 0.2498, 506, 503 ],
  [ -0.3641, 1.059, 0.3304, 556, 369 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.4362, 0.8997, 0.2901, 530, 438 ]
]
function clearGroup(g) {
  while (g.children.length > 0) g.remove(g.children[0]);
}

// Single source of truth for Original-mode background & exposure across ALL 13 exhibits!
function getOriginalExhibitEnv(exhibitId, bound) {

> player\src\style.css:543:#split-slider {
  player\src\style.css:544:  width: 90px;
  player\src\style.css:545:  accent-color: var(--cyan);
  player\src\style.css:546:  cursor: pointer;
  player\src\style.css:547:}



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import * as T from './player/node_modules/three/build/three.module.js';
import {VirtualHandSim} from './player/src/sim/hand-rig.js';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('exhibits/hand/scene/scene.json')),sim=new VirtualHandSim(d), map=new Map,root=new 
T.Group;root.position.y=.55;
for(let p of d.placements){let o=new 
T.Group;o.position.fromArray(p.transform.translation);(map.get(p.parentId)||root).add(o);map.set(p.id,o)}
const cam=new T.PerspectiveCamera(56,1.6,.08,1200);cam.position.fromArray(d.viewpoints[0].position);cam.lookAt(...d.vie
wpoints[0].target);cam.updateMatrixWorld();
const pix=v=>{let p=v.clone().project(cam);return [Math.round(720+720*p.x),Math.round(450-450*p.y)]}
function measure(name){sim.applyToNodeMap(map);root.updateMatrixWorld(true);const a=[2,4,6,8,10,0].map((i,j)=>new T.Vec
tor3(i===2?-.05:i?.002:0,[.2,.25,.3,.25,.2,.26][j],i?-.049:0).applyMatrix4(map.get(d.handSegments[i].placementId).matri
xWorld)); console.log(name,'gap',a[0].distanceTo(a[1]),'tips,palm,mid',a.concat([a[0].clone().lerp(a[1],.5)]).map(v=>[.
..v.toArray().map(x=>+x.toFixed(4)),...pix(v)]));}
sim.setPose(\"pinch\");sim.step(10);
function pose(a,b,c,d){[[0,0,0],a,b,c,d].forEach((r,i)=>sim.segments[i].curDeg=r);measure(\"test\")}
pose([-30,5,-8],[-18,12,-5],[-20,16,18],[-90,0,0])
pose([-35,4,-4],[-12,12,-10],[-25,20,16],[-90,0,0])
pose([-33,4,-6],[-15,12,-6],[-25,22,15],[-90,0,0])
'@ | node --input-type=module" in D:\zippieland
 succeeded in 171ms:
test gap 0.2850165181057437 tips,palm,mid [
  [ -0.4059, 0.7715, 0.2875, 544, 492 ],
  [ -0.3858, 1.0505, 0.3421, 546, 373 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.3959, 0.911, 0.3148, 545, 434 ]
]
test gap 0.27665093921709677 tips,palm,mid [
  [ -0.4144, 0.7504, 0.3053, 539, 502 ],
  [ -0.402, 1.0236, 0.3472, 538, 384 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.4082, 0.887, 0.3262, 539, 444 ]
]
test gap 0.26875254835688095 tips,palm,mid [
  [ -0.4136, 0.7595, 0.3002, 540, 498 ],
  [ -0.4079, 1.0248, 0.3426, 536, 384 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.4107, 0.8922, 0.3214, 538, 442 ]
]

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
Find-SourceLines "'$m '"'Lens \\(O\\)|time-lens|btn-lens'; Read-Section "'$m 734 790; Read-Section $m 5558 5589; 
Read-Section $q 579 594; Get-Content player/node_modules/three/src/extras/core/Curve.js | Select-String 
'"'getUtoTmapping|getLengths\\(|arcLengthDivisions' ; Get-Content -Raw 
exhibits/slabs/scene/scene.json|ConvertFrom-Json |Select-Object -ExpandProperty slabs|Format-Table id,translation; 
Get-Content exhibits/castle/scene/scene.json |Select-Object -Skip 44 -First 25" in D:\zippieland
 succeeded in 326ms:
767 const tlBtn = document.getElementById('btn-time-lens');
1412 id: 'btn-time-lens',
1413 label: 'Lens (O)',
4748 // Sprint 32: "The Whale's Looking Glass" - iridescent floating 1995 Time-Lens bubble! (Enhanced SCUBA only, 0 
cr!)
5575 const btn = document.getElementById('btn-time-lens');
}

function setEdition(mode, splitActive = false) {
  if (state.mode === 'gap') return;

  if (state.mode !== 'exhibit' || !state.bound) return;
  const t0 = performance.now();
  // Synchronous single-frame swap - NEVER resets simulation clocks, sail frames, or audio!
  state.timeLensActive = false;
  if (state.lookingGlass.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelWhaleLookingGlass();
  }
  if (state.dragonPuppet.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelDragonPuppets();
  }
  if (state.carWind.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelCarWind();
  }
  if (state.monolithBlink.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelMonolithBlink();
  }
  if (state.keyboardMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelKeyboardMemory();
  }
  if (state.squisherFreeze.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelSquisherFreeze();
  }
  if (state.stairwayMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelStairwayMemory();
  }
  if (state.slabLightMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelSlabLightMemory();
  }
  const tlBtn = document.getElementById('btn-time-lens');
  if (tlBtn) tlBtn.classList.remove('active');
  state.edition = mode;
  state.splitActive = Boolean(splitActive);
  state.bound.setEditionMode(state.edition, state.splitActive);
  syncLightingAndBg();
  hud.updateEditionUI(state.edition, state.splitActive, state.splitRatio);
  updateAudioRouting();
  state.lastToggleElapsedMs = performance.now() - t0;
  if (state.inspectorOpen) refreshInspector();
}

function toggleAudio() {
  state.audioEnabled = !state.audioEnabled;
  hud.updateAudioButton(state.audioEnabled);
  updateAudioRouting();
  if (state.audioEnabled) {
    hud.showToast(
      state.exhibitId === 'keyboard'
        ? 'Audio On - untouched 1998 tone1.wav (6 kHz mono)'
        : state.exhibitId === 'scuba'
        ? 'Audio On - gentle underwater ambience (NEW, Enhanced-Lite only)'
        : 'Audio On'
    );
      gl_FragColor = vec4(col, alpha);
    }
  `,
});
timeLensScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), timeLensMat));

function setTimeLens(active) {
  state.timeLensActive = Boolean(active);
  if (state.timeLensActive) {
    state.splitActive = false;
    cancelWhaleLookingGlass();
    cancelMonolithBlink();
    cancelKeyboardMemory();
    cancelSquisherFreeze();
    cancelStairwayMemory();
    cancelSlabLightMemory();
  }
  const btn = document.getElementById('btn-time-lens');
  if (btn) btn.classList.toggle('active', state.timeLensActive);
  xrRig.setTimeLensVisible(state.timeLensActive);
  state.bound?.setEditionMode(state.edition, state.splitActive);
  syncLightingAndBg();
  if (state.timeLensActive) {
    xrRig.pulseHaptic('left', 0.35, 45);
    const era = state.bound?.manifest?.era || '1990s';
    hud.showToast(`Time Lens (${era}) active - sweep to peel back to the original!`);
  } else {
    hud.hideToast?.();
  }
}

function applySquisherToVisuals() {
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', viewpoint: 
0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.0)")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "11_ogre_gallery.png"))
            print("Captured 11_ogre_gallery.png")

            # 12. 1992 Virtual Hand (HANDSM.FIG, Dave Stampe) in live interactive pinch pose!
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
            page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('peace'); window.__ZIPPIELAND__.stepSim(1.2); }")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "12_virtual_hand_1992.png"))
            print("Captured 12_virtual_hand_1992.png")

            # 13. 1996 Slab World (slabs.wrl, David R. Nadeau - diffuse/emissive/transparency regression!)

		this.arcLengthDivisions = 200;
		const t = this.getUtoTmapping( u );
		const lengths = this.getLengths();
	 * @param {number} [divisions=this.arcLengthDivisions] - The number of divisions.
	getLengths( divisions = this.arcLengthDivisions ) {
		this.getLengths();
	getUtoTmapping( u, distance = null ) {
		const arcLengths = this.getLengths();
		const t = this.getUtoTmapping( u );
		this.arcLengthDivisions = source.arcLengthDivisions;
		data.arcLengthDivisions = this.arcLengthDivisions;
		this.arcLengthDivisions = json.arcLengthDivisions;



id           translation  
--           -----------  
slab_white   {0, 2, 4}    
slab_red     {0, 2, 0}    
slab_green   {-3, 2, 2}   
slab_blue    {4, 2, -2}   
slab_yellow  {4.5, 2, 3}  
slab_cyan    {-3.5, 2, -5}
slab_magenta {2, 2, -6}   


      ],
      "target": [
        0,
        78,
        -200
      ]
    }
  ],
  "diagnostics": []
}

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import * as T from './player/node_modules/three/build/three.module.js';
const pts=[new T.Vector3(-.9,4.35,5.4)],xs=[0,.88,-2.25,3.28,4.95,-4.28,2],zs=[4,0,2,-2,3,-5,-6];
xs.forEach((x,i)=>{if(i>0)pts.push(new T.Vector3((x+xs[i-1])/2,4.82+(i%2)*.35,(zs[i-1]+zs[i])/2+.35));pts.push(new 
T.Vector3(x,3.75,zs[i]+.18))})
let path=new T.CatmullRomCurve3(pts);path.arcLengthDivisions=1300;let L=path.getLengths();
for(let i=1;i<=13;i+=2){let u=L[100*i]/L.at(-1);console.log(i,u,path.getPointAt(u).distanceTo(pts[i]),\"old miss 
m\",path.getPointAt((i-1)/14).distanceTo(pts[i]))}
console.log('len',L.at(-1))
'@ | node --input-type=module; Get-Content player/src/main.js |Select-Object -Skip 1408 -First 13; Get-Content 
player/src/main.js |Select-Object -Skip 6378 -First 45" in D:\zippieland
 succeeded in 219ms:
1 0.03762009123188635 0 old miss m 1.6304600577751058
3 0.15362949961122124 0 old miss m 0.45937851602943647
5 0.2532155197168731 1.88411095042053e-15 old miss m 1.427705288864169
7 0.4240216596050726 0 old miss m 0.19723013199214395
9 0.5566225872885897 4.39625888431457e-15 old miss m 0.6304745800673542
11 0.8450278801609808 0 old miss m 5.6708008744443985
13 1 6.280369834735101e-16 old miss m 5.923562132439785
len 44.06415594928022

  // Always expose the signature 1992 Handheld Time Lens on every exhibit!
  actionButtons.push({
    id: 'btn-time-lens',
    label: 'Lens (O)',
    onClick: () => setTimeLens(!state.timeLensActive),
  });

  // Persistent Discovery Passport across worlds (Astra Sprint E Idea #1 foundation!)
  state.discoveredWorlds.add(exhibitId);
  savePassport();

  bound.setEditionMode(state.edition, state.splitActive);
    }
    // Update 3D spatial HRTF listener + moving emitter positions
    if (state.audioEnabled) {
      spatialAudio.updateListener(camera);
      if (state.exhibitId === 'scuba' && state.bound) {
        const whaleP = state.bound.sceneData.placements.find((p) => p.plgFile?.toUpperCase().includes('WHALE'));
        const wNode = whaleP ? state.bound.enhNodes.get(whaleP.id) : null;
        if (wNode) {
          const wp = new THREE.Vector3();
          wNode.getWorldPosition(wp);
          spatialAudio.setEmitterPosition('whale', wp.x, wp.y, wp.z);
        }
      } else if (state.exhibitId === 'car' && state.bound) {
        const frameP = state.bound.sceneData.placements.find((p) => p.alias === 'frame');
        const fNode = frameP ? state.bound.enhNodes.get(frameP.id) : null;
        if (fNode) {
          const fp = new THREE.Vector3();
          fNode.getWorldPosition(fp);
          spatialAudio.setEmitterPosition('car', fp.x, fp.y, fp.z);
        }
      }
    }
    if (state.exhibitId === 'figures' && state.selectedBoneChain.length > 0) {
      updateBoneChainVisuals();
    }
    if (state.exhibitId === 'figures') {
      applyDragonPuppets(dt);
    }
    if (state.exhibitId === 'car') {
      stepCarWind(dt);
    }
    if (state.exhibitId === 'monolith') {
      stepMonolithBlink(dt);
    }
    // Gentle opt-in vignetted CURRENT.WLD ride drift (keeps user head pose free!)
    if (state.currentRideActive && state.exhibitId === 'scuba') {
      const a = state.simTime * 0.14;
      camera.position.x = 76 + Math.cos(a) * 68;
      camera.position.z = Math.sin(a) * 58;
      camera.position.y = 14 + Math.sin(a * 1.7) * 10;
      controls.target.set(76, 6, 0);
    }

    state.bound.updateFx(dt, state.simTime);
    if (state.splitActive) {

codex
The Enhanced-only pose puts the tips about 119 pixels apart in Front Palm, enough for a roughly 95-pixel universe. I 
also reproduced the Slab timing error. At their reaction times, the spark misses Cyan by 5.67 m and Magenta by 5.92 m. 
I verified a curve lookup that lands on all seven contacts.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import * as T from './player/node_modules/three/build/three.module.js';
import {VirtualHandSim} from './player/src/sim/hand-rig.js';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('exhibits/hand/scene/scene.json')),sim=new VirtualHandSim(d), map=new Map,root=new 
T.Group;root.position.y=.55;
for(let p of d.placements){let o=new 
T.Group;o.position.fromArray(p.transform.translation);(map.get(p.parentId)||root).add(o);map.set(p.id,o)}
const cam=new T.PerspectiveCamera(56,1.6,.08,1200);cam.position.fromArray(d.viewpoints[0].position);cam.lookAt(...d.vie
wpoints[0].target);cam.updateMatrixWorld();
const pix=v=>{let p=v.clone().project(cam);return [Math.round(720+720*p.x),Math.round(450-450*p.y)]}
function measure(name){sim.applyToNodeMap(map);root.updateMatrixWorld(true);const a=[2,4,6,8,10,0].map((i,j)=>new T.Vec
tor3(i===2?-.05:i?.002:0,[.2,.25,.3,.25,.2,.26][j],i?-.049:0).applyMatrix4(map.get(d.handSegments[i].placementId).matri
xWorld)); console.log(name,'gap',a[0].distanceTo(a[1]),'tips,palm,mid',a.concat([a[0].clone().lerp(a[1],.5)]).map(v=>[.
..v.toArray().map(x=>+x.toFixed(4)),...pix(v)]));}

for(let i=0;i<6;i++){let a=i*Math.PI/3;let v=new 
T.Vector3(.78*Math.cos(a),.614+.49+.39*Math.sin(a),.25+.05*Math.sin(a));console.log(i,pix(v))}
'@ | node --input-type=module; Get-Content player/src/main.js |Select-String -Pattern 
'setTimeLens:|setXRay:|state.simTime|__ZIPPIELAND__ =' |Select-Object -Last 17; git status --short" in D:\zippieland
 succeeded in 284ms:
0 [ 1052, 350 ]
1 [ 890, 199 ]
2 [ 546, 200 ]
3 [ 389, 351 ]
4 [ 558, 490 ]
5 [ 879, 491 ]

        const bz = lg.worldPos.z + Math.cos(state.simTime * 1.9 + i * 2.3) * (lg.worldRadius * 0.95);
    ['simTime', `${state.simTime.toFixed(2)} s`],
  state.simTime += dt;
    state.hub.update(dt, state.simTime, activeCam);
    state.gapChamber.update(dt, state.simTime, renderer.xr.isPresenting ? renderer.xr.getCamera() : camera, 
ctrlPositions);
      const a = state.simTime * 0.14;
    state.bound.updateFx(dt, state.simTime);
    timeLensMat.uniforms.uTime.value = state.simTime;
window.__ZIPPIELAND__ = {
    simTime: state.simTime,
      state.simTime += d;
      if (state.mode === 'hub' && state.hub) state.hub.update(d, state.simTime, camera);
      if (state.mode === 'gap' && state.gapChamber) state.gapChamber.update(d, state.simTime, camera);
      state.bound?.updateFx(d, state.simTime);
  setXRay: (v) => setXRay(v),
    state.gapChamber?.update(0.05, state.simTime, camera, [new THREE.Vector3(x, y, z)]);
  setTimeLens: (active, x = 0.5, y = 0.5, r = 0.24) => {



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path player/src/main.js 
-Pattern 'setTimeLens: \\(' -Context 0,13; Get-Content player/src/visuals/edition-binder.js|Select-Object -Skip 1400 
-First 39; Get-Content player/src/main.js | Select-Object -Skip 480 -First 12" in D:\zippieland
 succeeded in 174ms:

> player\src\main.js:7066:  setTimeLens: (active, x = 0.5, y = 0.5, r = 0.24) => {
  player\src\main.js:7067:    state.timeLensPos = { x, y };
  player\src\main.js:7068:    state.timeLensRadius = r;
  player\src\main.js:7069:    setTimeLens(active);
  player\src\main.js:7070:  },
  player\src\main.js:7071:  setCastleMood: (idx) => applyCastleMood(idx),
  player\src\main.js:7072:  getScubaMotionSample: () => {
  player\src\main.js:7073:    if (!state.bound || state.exhibitId !== 'scuba') return null;
  player\src\main.js:7074:    const whaleP = state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('WHALE'));
  player\src\main.js:7075:    const wheelP = state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('WHEEL'));
  player\src\main.js:7076:    const sailP = state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('SAIL.PLG'));
  player\src\main.js:7077:    const wObj = whaleP ? state.bound.enhNodes.get(whaleP.id) : null;
  player\src\main.js:7078:    const whObj = wheelP ? state.bound.enhNodes.get(wheelP.id) : null;
  player\src\main.js:7079:    const wp = new THREE.Vector3();
      for (const u of fxRefs.monolithDissolveUniforms.values()) u.uTime.value = time;
      for (const m of fxRefs.animatedShaderMats) m.uniforms.uTime.value = time;
      if (lightShafts) {
        for (const m of lightShafts.materials) m.uniforms.uTime.value = time;
      }
      if (microBubbles) microBubbles.update(dt, time);
    },
    dispose() {
      envMap.dispose();
    },
  };
}
    renderer.toneMappingExposure = showEnhEnv ? 1.15 : origEnv.exposure;
  } else if (id === 'hand') {
    scene.background = new THREE.Color(showEnhEnv ? '#090e1f' : origEnv.bgHex);
    scene.fog = null;
    renderer.toneMappingExposure = showEnhEnv ? 1.15 : origEnv.exposure;
  } else if (id === 'slabs') {
    scene.background = new THREE.Color(showEnhEnv ? '#090c14' : origEnv.bgHex);
    scene.fog = null;
    renderer.toneMappingExposure = showEnhEnv ? 1.18 : origEnv.exposure;
  } else if (id === 'castle') {
    const mood = CASTLE_MOODS[state.castleMoodIdx] || CASTLE_MOODS[0];
    scene.background = new THREE.Color(showEnhEnv ? mood.fog : origEnv.bgHex);



codex
# Sprint 40 — 1992 Virtual Hand
## “The First Touch”

**Astra design recommendation • 0 Meshy credits • Zero AI meshes • Enhanced-only**

The emotional premise is simple. In 1992, a polygon hand reached into virtual reality for the first time. Thirty-four 
years later, it holds the entire museum.

The defining image should be **Dave Stampe’s original hand with a miniature universe suspended between two fingertips, 
moments before it releases Zippieland into existence.**

I've inspected the requested source files, the actual `scene.glb` geometry, existing screenshots, and the Playwright 
capture harness on `feat/overnight-webxr-vertical-slice`.

## 1. Verified implementation findings

Four details materially affect the design.

| Finding | Implementation consequence |
|---|---|
| `visuals/edition-binder.js` creates a 0.34 m cylinder centered at y = 0.17 | Plinth top is **0.340 m**, calibration 
ring is **0.345 m**. |
| The GLB mount is at y = 0.55, with palm translation −0.196 | Palm pivot is **0.354 m**. Open-palm geometry center is 
**0.614 m**. |
| The existing `pinch` pose produces a measured 0.860 m thumb–index gap | Use a specially calibrated Enhanced-only 
pinch for the performance. |
| `applyXrHand()` exists but currently has no call in the main animation loop | Wire real XR frames into the new 
interaction explicitly. |

The current animation loop also applies the same `VirtualHandSim` to Original, Enhanced and X-Ray. Calling 
`state.handSim.setPose('pinch')` during the performance would therefore violate edition isolation.

### Architectural decision

Create `player/src/visuals/first-touch.js`, with orchestration in `main.js`.

Use a **second, temporary `VirtualHandSim`** exclusively for the Enhanced performance. The existing simulation 
continues uninterrupted.

```js
state.handSim.step(dt);
state.handSim.applyToNodeMap(bound.origNodes);
state.handSim.applyToNodeMap(bound.xrayNodes);

if (firstTouch.phase !== 'idle') {
  stepFirstTouch(dt, xrFrame);
  firstTouch.sim.applyToNodeMap(bound.enhNodes);
  bound.enhancedRoot.updateWorldMatrix(true, true);
  updateFirstTouchVisuals();
} else {
  state.handSim.applyToNodeMap(bound.enhNodes);
}
```

Initialize the temporary simulation from the displayed pose, including current segment angles and animation time. 
Blend back toward the continuously running original simulation during the final fade.

All new renderables belong to exactly one hierarchy.

```text
enhancedExtrasGroup
└── FirstTouchRoot
    ├── FingertipTrails
    ├── PinchUniverse
    ├── PalmConstellation
    └── HandEcho
```

No GLB modifications, source material edits, global bloom, new lights, or changes to archival geometry.

---

## 2. Exact choreography — 11.2 seconds

Trigger with **G**, **Touch (G)**, or a tracked XR pinch. Desktop automatically performs every gesture after 
activation.

A second G or Touch cancels immediately.

| Time | Phase | Visual direction |
|---|---|---|
| 0.00–0.80 | `awakening` | Five fingertip lights awaken sequentially, thumb through pinky. A gentle wave begins. |
| 0.80–2.80 | `trails` | The hand sweeps through a graceful wave. Five colorful ribbons trace the real moving 
fingertips. Begin curling into the calibrated pinch at 1.85 s. |
| 2.80–5.00 | `pinch_universe` | A white seed ignites between thumb and index. Three orbit rings unfold around a 
rotating nested polyhedron. |
| 5.00–8.20 | `palm_constellation` | The hand opens. The universe expands into six miniature museum landmarks, 
settling into a luminous orbit around the palm. |
| 8.20–9.00 | `recollection` | The six landmarks contract into six points of light and flow into the hand. The 
previous orbit disappears. |
| 9.00–10.40 | `silhouette` | One cyan-white wireframe echo resolves around all eleven original hand segments. Hold 
the composition. |
| 10.40–11.20 | `fade` | Echo dissolves from fingertips toward wrist. Smoothly restore the visitor's underlying pose. |
| ≥11.20 | `idle` | Dispose everything. Restore normal interaction. |

Use `smoothstep` or cubic ease-in-out throughout. No camera movement, screen flashes, forced viewpoint changes, or 
head movement in VR.

### A. Five luminous fingertip trails

The GLB contains multiple material primitives per distal segment. Compute a segment-local bounding box across **all 
its own mesh primitives**, excluding descendant placements.

I extracted these local bounds-derived tip offsets from the actual GLB.

| Segnum | Distal | Local tip XYZ, metres | Color |
|---|---|---|---|
| 2 | Thumb | `[-.050, .200, -.049]` | `#FFBE55` amber |
| 4 | Index | `[.002, .250, -.049]` | `#42F5FF` cyan |
| 6 | Middle | `[.002, .300, -.049]` | `#F5FAFF` white |
| 8 | Ring | `[.002, .250, -.049]` | `#B994FF` violet |
| 10 | Pinky | `[.002, .200, -.049]` | `#FF72BE` rose |

Derive these at build time using the segment-local Box3 center X/Z and maximum Y. Use the table as regression fixtures.

Resolve placement IDs through `sceneData.handSegments`. Each frame, after applying the Enhanced pose:

```js
tipWorld.copy(localTip).applyMatrix4(distal.matrixWorld);
tipLocal.copy(tipWorld);
fx.root.worldToLocal(tipLocal);
```

**Rendering specification**

- Five persistent dynamic `BufferGeometry` ribbons.
- 40 samples per finger, approximately 0.65 seconds of history.
- 0.009 m bright core with a 0.024 m translucent halo.
- Taper width and opacity quadratically toward the tail.
- Small 0.018 m luminous fingertip beads with shared procedural radial texture.
- `depthTest: true`, `depthWrite: false`, `toneMapped: false`.
- Additive blending for halos.
- No geometry allocation during ordinary frame updates.

Allow trails to decay naturally during the pinch hold. Bring them back briefly during opening. Remove them completely 
before the silhouette.

### B. Pinch universe — the first hero image

I tested this custom pose numerically using the repository's actual `VirtualHandSim`, Euler conventions and GLB 
transforms.

Keep the normal `POSES.pinch` untouched. Apply these overrides to the temporary performance simulation's target 
angles, retaining the existing pinch targets for the other fingers.

```js
const FIRST_TOUCH_PINCH = {
  palm:           [  0,  0,  0],
  thumb_proximal: [-30,  5, -8],
  thumb_distal:   [-18, 12, -5],
  index_proximal: [-20, 16, 18],
  index_distal:   [-90,  0,  0],
};
```

Measured settled Front Palm composition:

| Measurement | Result |
|---|---:|
| Thumb–index distance | 0.285 m |
| Universe midpoint | `[-0.396, 0.911, 0.315]` |
| Thumb projected position | `(544, 492)` |
| Index projected position | `(546, 373)` |
| Universe projected center | `(545, 434)` |

This creates a beautiful vertical pinch with approximately 119 pixels of separation at 1440×900.

Center the universe continuously between the **actual displayed tips**.

```js
center.copy(thumbWorld).lerp(indexWorld, 0.5);
radius = Math.min(0.114, thumbWorld.distanceTo(indexWorld) * 0.40);
```

Build the miniature universe procedurally.

- Brilliant white octahedral seed, radius 0.016 m.
- Cyan wireframe icosahedron, radius 0.045 m.
- Counter-rotating violet dodecahedron, radius 0.070 m.
- Three elliptical orbital rings with distinctly different inclinations.
- 24 deterministic star points around the outer 0.114 m orbit.
- One warm gold satellite travelling around the cyan equator.

Grow the seed over 0.22 seconds, unfold the polyhedra over 0.45 seconds, then ignite the stars.

The universe should occupy approximately **95 pixels in diameter** in Front Palm.

### C. Palm constellation — the signature image

At 5.00 seconds, drive the temporary simulation toward `open`. Move the universe toward the actual palm center while 
splitting its geometry into six independent landmarks.

Use recognizable line-art miniatures.

| Landmark | Procedural construction | Color |
|---|---|---|
| SCUBA whale | Tapered body outline, fins, forked flukes and eye | Cyan |
| Monolith | Tall rectangular prism with luminous inset rectangle | Violet |
| Slab prism | Triangular prism with three short spectral rays | White/gold |
| Stairway | Seven stepped wireframe boxes and door arch | Amber |
| Cyber keyboard | Slanted chassis, seven white keys, five raised black keys | Rose |
| Fairy-tale Castle | Gatehouse, twin cylindrical towers, conical roofs | Mint |

Give each a distinct silhouette at 60–90 pixels wide. Combine each landmark's edges into one `LineSegments` geometry 
where practical.

**Orbit geometry**

Use the open palm's geometry center as the anchor, with an elevated elliptical arrangement facing Front Palm.

```js
const a = i * Math.PI / 3 + (t - 6.6) * 0.16;

landmark.position.set(
  palm.x + 0.78 * Math.cos(a),
  palm.y + 0.49 + 0.39 * Math.sin(a),
  palm.z + 0.25 + 0.05 * Math.sin(a)
);
```

Ease from the universe midpoint into these destinations between 5.00 and 6.15 seconds.

At 6.60 seconds, my projection calculation gives these approximate landmark centers:

```text
              (546,200)       (890,199)

    (389,351)          HAND          (1052,350)

              (558,490)       (879,491)
```

This uses the negative space on both sides of the hand, keeps the wrist and pedestal readable, and avoids the existing 
header.

Connect adjacent miniatures with very thin, dim, dashed cyan arcs. Give each miniature a gentle local rotation and 
10–15 mm vertical breathing motion.

At 8.20 seconds, extinguish the arcs first. Then collapse the landmarks toward the palm.

### D. The 1992 silhouette

The finale should feel quieter than the constellation.

Read the eleven Enhanced segment meshes once when entering this phase. Copy their transformed geometry into new, 
independently owned buffers.

- Resolve each segment by `placementId`.
- Include its own primitive children only.
- Transform copied vertex positions into `FirstTouchRoot` coordinates.
- Weld coincident primitive boundaries before extracting edges.
- Generate one combined `EdgesGeometry` representation of all eleven segments.
- Expand the echo approximately 1.025× about the palm center.
- Use a white-cyan core and a subtle broader additive halo.
- Keep the physical hand fully visible underneath.

No miniature landmarks, orbit rings, spark clouds or lingering trails during the hold.

**The final image is the original polygon hand remembering its own shape.**

---

## 3. Interaction, WebXR and lifecycle

### Activation guard

Use the established Sprint 39 pattern.

```js
const eligible =
  state.mode === 'exhibit' &&
  state.exhibitId === 'hand' &&
  state.edition === 'enhanced' &&
  !state.splitActive &&
  !state.timeLensActive &&
  !state.xrayActive &&
  !!state.bound;
```

Cancel synchronously in `setEdition`, `setXRay`, `setTimeLens`, `clearExhibit`, and manual pose selection. Immediately 
reapply the underlying simulation to `enhNodes` on cancellation.

### Real Quest 3 interaction

Change the animation-loop signature to receive the XR frame.

```js
renderer.setAnimationLoop((timestamp, xrFrame) => {
  // existing simulation
});
```

Use `renderer.xr.getReferenceSpace()`, the active session's `inputSources`, and the existing `applyXrHand()` on the 
**temporary simulation only**.

Detect gestures from actual tracked joints, independently of the museum-scale rendered fingertip gap.

| Gesture | Threshold |
|---|---|
| Pinch | Thumb-tip to index-tip distance ≤ 0.025 m for 180 ms |
| Release | Distance ≥ 0.055 m |
| Open palm | Release plus at least three extended non-thumb fingers for 200 ms |
| Rearm | Open hand maintained for 350 ms |

A tracked pinch starts the performance and preserves the pinch universe until opening is recognized. Buffer an early 
opening gesture so a quick pinch-then-open still shows every beat.

If tracking disappears, smoothly finish using the desktop choreography. Require a fresh gesture before retriggering.

### Deterministic simulation

The existing `stepSim()` advances in chunks up to 0.1 seconds and applies hand transforms only after its loop. That is 
insufficient for reliable trail history.

Refactor the hand update into one shared helper called from both the animation loop and `stepSim()`.

During First Touch, substep at a maximum of **1/60 second**, applying transforms and sampling fingertips during every 
substep. Preserve other exhibits' current stepping behavior.

### Audio and HUD

Use the existing muted-safe `spatialAudio.playChime()`.

| Event | Sound |
|---|---|
| Fingertip awakening | C4, D4, E4, G4, A4 |
| Universe birth | C5 + G5 |
| Constellation release | Short ascending pentatonic shimmer |
| Silhouette | C4 + G4 + C5, softly decaying |

Fire each cue once on phase or threshold crossing. No looping oscillators. Respect Audio Off throughout.

One startup toast only:

> The First Touch — 1992 reaches across time. (G to cancel)

Hide it after 1.6 seconds or before the pinch reveal, whichever comes first. No banner over the three hero shots. 
Clear performance-owned UI on completion and cancellation.

### GPU ownership

Use three deduplicated registries.

```js
ownedGeos = new Set();
ownedMats = new Set();
ownedTexs = new Set();
```

One idempotent disposal function removes the root, disposes each owned resource once, clears histories and references, 
restores Enhanced pose ownership, and resets the button.

Never register source GLB geometries, source materials, shared Three.js sprite geometry, or binder-owned textures.

**Performance target:** fewer than 35 additional draw calls, no per-frame geometry construction, zero residual owned 
resources after completion.

---

## 4. Sprint 39 carryover — all three fixes

### Fix 39A — timed ribbon contact waypoints

The present ribbon uses normalized arc length, while reactions fire every 0.8 seconds. Those distances are unequal. 
The separate ignite calculation also resets progress at 0.4 seconds.

I reproduced the following errors against the existing curve.

| Contact | Time | Current spark miss |
|---|---:|---:|
| White | 0.4 s | 1.63 m |
| Cyan | 4.4 s | 5.67 m |
| Magenta | 5.2 s | 5.92 m |

In `buildSlabLightMemoryFx()`, retain the existing 14 control points. Contacts occur at waypoint indices 
`1,3,5,7,9,11,13`.

Before constructing the tubes:

```js
fullCurve.arcLengthDivisions = 1300;
const lengths = fullCurve.getLengths();
const total = lengths.at(-1);

sl.ribbonKeys = [
  { t: 0, u: 0 },
  ...SLAB_LIGHT_SPECS.map((sp, i) => ({
    t: 0.4 + i * 0.8,
    u: lengths[(2 * i + 1) * 100] / total,
  })),
];
```

In `stepSlabLightMemory()`, piecewise-interpolate `u` between adjacent timed keys. Clamp to 1 after 5.2 seconds.

Use that **identical `drawU`** for the ribbon core, halo draw ranges and `ribbonCurve.getPointAt(drawU, 
spark.position)`.

Remove the separate ignite progress branch entirely.

The calculated contact fractions are:

```text
White    0.037620
Red      0.153629
Green    0.253216
Blue     0.424022
Yellow   0.556623
Cyan     0.845028
Magenta  1.000000
```

I numerically verified all seven positions against the actual curve to floating-point precision. Derive these values 
at runtime.

Hold the spark at Magenta briefly, then dissolve it before gather.

### Fix 39B — earlier ribbon dissolve

Replace the existing `1 - gatherU * 0.86` calculation.

```js
const ribbonFade =
  1 - THREE.MathUtils.smoothstep(t, 5.85, 6.45);

const sparkFade =
  1 - THREE.MathUtils.smoothstep(t, 5.35, 5.95);
```

At 6.45 seconds, hide both ribbon meshes completely and zero their draw ranges.

Keep the existing filament growth window of 6.0–7.4 seconds.

**13c at 6.9 seconds must contain seven colored return filaments, the prism, and the established slab reactions. Zero 
white travelling ribbon.**

### Fix 39C — base-anchored unity beam

The current beam scales around its center while its Y position remains at full height. This creates the floating 
ignition gap.

Store `sl.shaftH = 2.45` at build time.

```js
const uShow = THREE.MathUtils.smoothstep(t, 7.4, 7.85);
const sy = Math.max(0.001, uShow);

for (const beam of [sl.unityShaft, sl.unityHalo]) {
  beam.scale.y = sy;
  beam.position.y =
    SLAB_PRISM_POS.y + sl.shaftH * sy * 0.5;
}

sl.unityShaft.material.opacity = uShow * fadeMul;
sl.unityHalo.material.opacity = uShow * 0.45 * fadeMul;
```

Both beam bases remain attached to **y = 5.5 m** throughout ignition.

---

## 5. Dock layout

The existing 1440×900 screenshot shows the dock spanning approximately x = 187–1253. There is sufficient room for one 
additional compact button.

Recommended order:

```text
Hub | Original Enhanced-Lite Split Lens |
Front Palm Profile Curl Finger Pivots |
Open Wave Pinch Peace Fist Touch (G) Lens (O) |
X-Ray CRT | Audio Off Enter VR
```

Use `id="btn-first-touch"`.

That ID deliberately avoids the existing `[id^="btn-hand-"]` pose-highlight selector.

- Preserve all three viewpoint labels and five pose buttons.
- Place Touch immediately before Lens.
- Keep the same button width while active.
- Highlight Touch in cyan during playback.
- Keep the visitor's selected underlying pose highlighted.
- Disable Touch outside the eligible edition.

If additional room is required, apply Hand-only horizontal padding of 6 px to action and viewpoint buttons. Leave the 
global dock CSS unchanged.

Assert both `btn-vr.right <= 1438` and `dock.scrollWidth <= dock.clientWidth + 1` at 1440 px, including Split with its 
slider visible.

---

## 6. Playwright QA — three new hero shots

Preserve **`12_virtual_hand_1992.png`** byte-for-byte. Its existing capture uses the peace pose despite the comment 
referring to pinch.

Add the First Touch sequence immediately following that baseline. Preserve the existing baseline artifact when running 
the new captures.

Use Front Palm, Enhanced, 1440×900, device scale 1.

| File | Time | Required composition |
|---|---:|---|
| `12b_hand_pinch_universe.png` | **3.85 s** | Calibrated pinch, luminous nested universe, five fingertip lights. |
| `12c_hand_palm_constellation.png` | **6.60 s** | Fully open palm, six distinct unobstructed miniature landmarks. |
| `12d_hand_1992_silhouette.png` | **9.65 s** | Single coherent eleven-segment luminous wireframe echo. |

Add a QA-only manual-clock option so ordinary animation frames cannot advance the performance between `stepSim()` and 
screenshot capture. Rendering must continue. Restore normal timing after capture.

Expose through `window.__ZIPPIELAND__`:

```js
triggerFirstTouch()
cancelFirstTouch()
getFirstTouchState()
```

### Required `first_touch_proven` assertions

Capture diagnostic snapshots under `assertions["first_touch_state"]`.

| Test | Pass condition |
|---|---|
| Edition guards | Original, Split, Time Lens and X-Ray all reject activation |
| Real keyboard input | Nonrepeating DOM G starts the sequence |
| Real dock input | Touch starts and cancels |
| Awakening | Five distinct resolved distal anchors |
| Trails at 1.65 s | Five populated moving trails, at least 20 samples each |
| Attachment | Maximum trail-head tip error ≤ 0.001 m |
| 12b | `phase == 'pinch_universe'`, three rings, two wireframe polyhedra, 24 stars |
| Pinch accuracy | Midpoint error ≤ 0.001 m, displayed gap 0.24–0.33 m |
| 12c | `phase == 'palm_constellation'`, six unique landmark IDs |
| Composition | All six projected bounds inside viewport, minimum center separation ≥ 100 px |
| 12d | `phase == 'silhouette'`, one echo containing exactly 11 unique segments |
| Visual hygiene | Zero visible landmarks, universe or trails in 12d |
| HUD hygiene | Toast hidden for all three screenshots |
| Isolation | Original and X-Ray transforms match an independently advanced baseline simulation |
| Completion | Idle by 11.3 s, completion counter increments exactly once |
| Restoration | Enhanced returns to underlying pose and rotation within 0.001 radians |
| GPU cleanup | Zero owned geometries, materials, textures and FX roots |
| Dock | Enter VR right edge ≤ 1438 px and no horizontal overflow |
| Audio Off | Zero new chime oscillator starts |
| Stress | Ten mixed completion/cancel cycles, no duplicate disposal or resource growth |

Include cancellation during the universe via Original, Split, Time Lens, X-Ray, pose selection, and exhibit exit. Each 
must synchronously remove the root before the next render.

Compare warmed-up `renderer.info.memory.geometries` and `.textures` after rendered cleanup frames. Record the 
ownership counts independently.

Add the final regression gate:

```python
if not assertions.get("first_touch_proven"):
    print(f"FAIL: Sprint 40 First Touch: "
          f"{assertions.get('first_touch_state')}")
    sys.exit(1)
```

### Slab carryover assertions

Extend `getSlabLightMemoryState()` and retain every existing Sprint 39 test.

| Check | Required result |
|---|---|
| Contact times | Spark within 0.01 m of each of the seven contacts at its scheduled time |
| 0.39 / 0.40 / 0.41 s | Ribbon progress monotonically increasing |
| Cyan at 4.4 s | Sixth ordered arrival, correct spark position, shadow reaction begins |
| Magenta at 5.2 s | Seventh ordered arrival, correct spark position, emission reaction begins |
| 13c at 6.9 s | Seven visible growing filaments, core/halo/spark opacity zero |
| 7.45 / 7.60 / 7.80 s | Both beam bases within 0.001 m of prism Y |
| 13d at 8.0 s | Full-height unity beam, existing reaction counts 3 emissive and 3 transparent |
| Completion | Existing disposal, cancellation, headlight and ten-cycle checks remain green |

Store a separate `slab_carryover_proven` boolean and require it alongside `slab_light_memory_proven`.

---

## 7. Sprint 41 seed — 1997 Fairy-tale Castle
### “The Kingdom Draws Itself”

**0 credits • Zero AI meshes • Enhanced-only**

The miniature castle released from the hand becomes the next full-scale experience.

David R. Nadeau's existing castle contains 34 meshes assembled from VRML primitives. Turn that construction history 
into the spectacle.

1. **Survey** — golden foundation lines trace the existing castle footprint.
2. **Masonry** — luminous horizontal courses rise around the actual walls.
3. **Coronation** — procedural light spirals climb the towers and ignite their conical roofs.
4. **Kingdom** — miniature flags unfurl, windows illuminate sequentially, and a glowing drawbridge outline reaches 
toward the visitor.
5. **Golden hour** — the construction lines dissolve into the existing castle mood.

Carry forward the earlier castle polish backlog with procedural tower contact shadows and richer meadow variation.

The signature screenshot should show a castle halfway between geometric blueprint and completed fairy-tale kingdom.

---

**Astra's priority:** make **12c** the Sprint 40 poster image, **12b** the technical interaction showcase, and **12d** 
the emotional closing frame.

The hand that once represented the future of virtual reality now holds its history.

*This is an implementation specification. I verified the geometry, pose calculations, projection and Slab curve 
mathematics locally. No repository files or screenshots were modified, no credits were spent, and runtime Playwright 
and physical Quest 3 validation remain implementation acceptance tests.*
tokens used
56,115
# Sprint 40 — 1992 Virtual Hand
## “The First Touch”

**Astra design recommendation • 0 Meshy credits • Zero AI meshes • Enhanced-only**

The emotional premise is simple. In 1992, a polygon hand reached into virtual reality for the first time. Thirty-four years later, it holds the entire museum.

The defining image should be **Dave Stampe’s original hand with a miniature universe suspended between two fingertips, moments before it releases Zippieland into existence.**

I've inspected the requested source files, the actual `scene.glb` geometry, existing screenshots, and the Playwright capture harness on `feat/overnight-webxr-vertical-slice`.

## 1. Verified implementation findings

Four details materially affect the design.

| Finding | Implementation consequence |
|---|---|
| `visuals/edition-binder.js` creates a 0.34 m cylinder centered at y = 0.17 | Plinth top is **0.340 m**, calibration ring is **0.345 m**. |
| The GLB mount is at y = 0.55, with palm translation −0.196 | Palm pivot is **0.354 m**. Open-palm geometry center is **0.614 m**. |
| The existing `pinch` pose produces a measured 0.860 m thumb–index gap | Use a specially calibrated Enhanced-only pinch for the performance. |
| `applyXrHand()` exists but currently has no call in the main animation loop | Wire real XR frames into the new interaction explicitly. |

The current animation loop also applies the same `VirtualHandSim` to Original, Enhanced and X-Ray. Calling `state.handSim.setPose('pinch')` during the performance would therefore violate edition isolation.

### Architectural decision

Create `player/src/visuals/first-touch.js`, with orchestration in `main.js`.

Use a **second, temporary `VirtualHandSim`** exclusively for the Enhanced performance. The existing simulation continues uninterrupted.

```js
state.handSim.step(dt);
state.handSim.applyToNodeMap(bound.origNodes);
state.handSim.applyToNodeMap(bound.xrayNodes);

if (firstTouch.phase !== 'idle') {
  stepFirstTouch(dt, xrFrame);
  firstTouch.sim.applyToNodeMap(bound.enhNodes);
  bound.enhancedRoot.updateWorldMatrix(true, true);
  updateFirstTouchVisuals();
} else {
  state.handSim.applyToNodeMap(bound.enhNodes);
}
```

Initialize the temporary simulation from the displayed pose, including current segment angles and animation time. Blend back toward the continuously running original simulation during the final fade.

All new renderables belong to exactly one hierarchy.

```text
enhancedExtrasGroup
└── FirstTouchRoot
    ├── FingertipTrails
    ├── PinchUniverse
    ├── PalmConstellation
    └── HandEcho
```

No GLB modifications, source material edits, global bloom, new lights, or changes to archival geometry.

---

## 2. Exact choreography — 11.2 seconds

Trigger with **G**, **Touch (G)**, or a tracked XR pinch. Desktop automatically performs every gesture after activation.

A second G or Touch cancels immediately.

| Time | Phase | Visual direction |
|---|---|---|
| 0.00–0.80 | `awakening` | Five fingertip lights awaken sequentially, thumb through pinky. A gentle wave begins. |
| 0.80–2.80 | `trails` | The hand sweeps through a graceful wave. Five colorful ribbons trace the real moving fingertips. Begin curling into the calibrated pinch at 1.85 s. |
| 2.80–5.00 | `pinch_universe` | A white seed ignites between thumb and index. Three orbit rings unfold around a rotating nested polyhedron. |
| 5.00–8.20 | `palm_constellation` | The hand opens. The universe expands into six miniature museum landmarks, settling into a luminous orbit around the palm. |
| 8.20–9.00 | `recollection` | The six landmarks contract into six points of light and flow into the hand. The previous orbit disappears. |
| 9.00–10.40 | `silhouette` | One cyan-white wireframe echo resolves around all eleven original hand segments. Hold the composition. |
| 10.40–11.20 | `fade` | Echo dissolves from fingertips toward wrist. Smoothly restore the visitor's underlying pose. |
| ≥11.20 | `idle` | Dispose everything. Restore normal interaction. |

Use `smoothstep` or cubic ease-in-out throughout. No camera movement, screen flashes, forced viewpoint changes, or head movement in VR.

### A. Five luminous fingertip trails

The GLB contains multiple material primitives per distal segment. Compute a segment-local bounding box across **all its own mesh primitives**, excluding descendant placements.

I extracted these local bounds-derived tip offsets from the actual GLB.

| Segnum | Distal | Local tip XYZ, metres | Color |
|---|---|---|---|
| 2 | Thumb | `[-.050, .200, -.049]` | `#FFBE55` amber |
| 4 | Index | `[.002, .250, -.049]` | `#42F5FF` cyan |
| 6 | Middle | `[.002, .300, -.049]` | `#F5FAFF` white |
| 8 | Ring | `[.002, .250, -.049]` | `#B994FF` violet |
| 10 | Pinky | `[.002, .200, -.049]` | `#FF72BE` rose |

Derive these at build time using the segment-local Box3 center X/Z and maximum Y. Use the table as regression fixtures.

Resolve placement IDs through `sceneData.handSegments`. Each frame, after applying the Enhanced pose:

```js
tipWorld.copy(localTip).applyMatrix4(distal.matrixWorld);
tipLocal.copy(tipWorld);
fx.root.worldToLocal(tipLocal);
```

**Rendering specification**

- Five persistent dynamic `BufferGeometry` ribbons.
- 40 samples per finger, approximately 0.65 seconds of history.
- 0.009 m bright core with a 0.024 m translucent halo.
- Taper width and opacity quadratically toward the tail.
- Small 0.018 m luminous fingertip beads with shared procedural radial texture.
- `depthTest: true`, `depthWrite: false`, `toneMapped: false`.
- Additive blending for halos.
- No geometry allocation during ordinary frame updates.

Allow trails to decay naturally during the pinch hold. Bring them back briefly during opening. Remove them completely before the silhouette.

### B. Pinch universe — the first hero image

I tested this custom pose numerically using the repository's actual `VirtualHandSim`, Euler conventions and GLB transforms.

Keep the normal `POSES.pinch` untouched. Apply these overrides to the temporary performance simulation's target angles, retaining the existing pinch targets for the other fingers.

```js
const FIRST_TOUCH_PINCH = {
  palm:           [  0,  0,  0],
  thumb_proximal: [-30,  5, -8],
  thumb_distal:   [-18, 12, -5],
  index_proximal: [-20, 16, 18],
  index_distal:   [-90,  0,  0],
};
```

Measured settled Front Palm composition:

| Measurement | Result |
|---|---:|
| Thumb–index distance | 0.285 m |
| Universe midpoint | `[-0.396, 0.911, 0.315]` |
| Thumb projected position | `(544, 492)` |
| Index projected position | `(546, 373)` |
| Universe projected center | `(545, 434)` |

This creates a beautiful vertical pinch with approximately 119 pixels of separation at 1440×900.

Center the universe continuously between the **actual displayed tips**.

```js
center.copy(thumbWorld).lerp(indexWorld, 0.5);
radius = Math.min(0.114, thumbWorld.distanceTo(indexWorld) * 0.40);
```

Build the miniature universe procedurally.

- Brilliant white octahedral seed, radius 0.016 m.
- Cyan wireframe icosahedron, radius 0.045 m.
- Counter-rotating violet dodecahedron, radius 0.070 m.
- Three elliptical orbital rings with distinctly different inclinations.
- 24 deterministic star points around the outer 0.114 m orbit.
- One warm gold satellite travelling around the cyan equator.

Grow the seed over 0.22 seconds, unfold the polyhedra over 0.45 seconds, then ignite the stars.

The universe should occupy approximately **95 pixels in diameter** in Front Palm.

### C. Palm constellation — the signature image

At 5.00 seconds, drive the temporary simulation toward `open`. Move the universe toward the actual palm center while splitting its geometry into six independent landmarks.

Use recognizable line-art miniatures.

| Landmark | Procedural construction | Color |
|---|---|---|
| SCUBA whale | Tapered body outline, fins, forked flukes and eye | Cyan |
| Monolith | Tall rectangular prism with luminous inset rectangle | Violet |
| Slab prism | Triangular prism with three short spectral rays | White/gold |
| Stairway | Seven stepped wireframe boxes and door arch | Amber |
| Cyber keyboard | Slanted chassis, seven white keys, five raised black keys | Rose |
| Fairy-tale Castle | Gatehouse, twin cylindrical towers, conical roofs | Mint |

Give each a distinct silhouette at 60–90 pixels wide. Combine each landmark's edges into one `LineSegments` geometry where practical.

**Orbit geometry**

Use the open palm's geometry center as the anchor, with an elevated elliptical arrangement facing Front Palm.

```js
const a = i * Math.PI / 3 + (t - 6.6) * 0.16;

landmark.position.set(
  palm.x + 0.78 * Math.cos(a),
  palm.y + 0.49 + 0.39 * Math.sin(a),
  palm.z + 0.25 + 0.05 * Math.sin(a)
);
```

Ease from the universe midpoint into these destinations between 5.00 and 6.15 seconds.

At 6.60 seconds, my projection calculation gives these approximate landmark centers:

```text
              (546,200)       (890,199)

    (389,351)          HAND          (1052,350)

              (558,490)       (879,491)
```

This uses the negative space on both sides of the hand, keeps the wrist and pedestal readable, and avoids the existing header.

Connect adjacent miniatures with very thin, dim, dashed cyan arcs. Give each miniature a gentle local rotation and 10–15 mm vertical breathing motion.

At 8.20 seconds, extinguish the arcs first. Then collapse the landmarks toward the palm.

### D. The 1992 silhouette

The finale should feel quieter than the constellation.

Read the eleven Enhanced segment meshes once when entering this phase. Copy their transformed geometry into new, independently owned buffers.

- Resolve each segment by `placementId`.
- Include its own primitive children only.
- Transform copied vertex positions into `FirstTouchRoot` coordinates.
- Weld coincident primitive boundaries before extracting edges.
- Generate one combined `EdgesGeometry` representation of all eleven segments.
- Expand the echo approximately 1.025× about the palm center.
- Use a white-cyan core and a subtle broader additive halo.
- Keep the physical hand fully visible underneath.

No miniature landmarks, orbit rings, spark clouds or lingering trails during the hold.

**The final image is the original polygon hand remembering its own shape.**

---

## 3. Interaction, WebXR and lifecycle

### Activation guard

Use the established Sprint 39 pattern.

```js
const eligible =
  state.mode === 'exhibit' &&
  state.exhibitId === 'hand' &&
  state.edition === 'enhanced' &&
  !state.splitActive &&
  !state.timeLensActive &&
  !state.xrayActive &&
  !!state.bound;
```

Cancel synchronously in `setEdition`, `setXRay`, `setTimeLens`, `clearExhibit`, and manual pose selection. Immediately reapply the underlying simulation to `enhNodes` on cancellation.

### Real Quest 3 interaction

Change the animation-loop signature to receive the XR frame.

```js
renderer.setAnimationLoop((timestamp, xrFrame) => {
  // existing simulation
});
```

Use `renderer.xr.getReferenceSpace()`, the active session's `inputSources`, and the existing `applyXrHand()` on the **temporary simulation only**.

Detect gestures from actual tracked joints, independently of the museum-scale rendered fingertip gap.

| Gesture | Threshold |
|---|---|
| Pinch | Thumb-tip to index-tip distance ≤ 0.025 m for 180 ms |
| Release | Distance ≥ 0.055 m |
| Open palm | Release plus at least three extended non-thumb fingers for 200 ms |
| Rearm | Open hand maintained for 350 ms |

A tracked pinch starts the performance and preserves the pinch universe until opening is recognized. Buffer an early opening gesture so a quick pinch-then-open still shows every beat.

If tracking disappears, smoothly finish using the desktop choreography. Require a fresh gesture before retriggering.

### Deterministic simulation

The existing `stepSim()` advances in chunks up to 0.1 seconds and applies hand transforms only after its loop. That is insufficient for reliable trail history.

Refactor the hand update into one shared helper called from both the animation loop and `stepSim()`.

During First Touch, substep at a maximum of **1/60 second**, applying transforms and sampling fingertips during every substep. Preserve other exhibits' current stepping behavior.

### Audio and HUD

Use the existing muted-safe `spatialAudio.playChime()`.

| Event | Sound |
|---|---|
| Fingertip awakening | C4, D4, E4, G4, A4 |
| Universe birth | C5 + G5 |
| Constellation release | Short ascending pentatonic shimmer |
| Silhouette | C4 + G4 + C5, softly decaying |

Fire each cue once on phase or threshold crossing. No looping oscillators. Respect Audio Off throughout.

One startup toast only:

> The First Touch — 1992 reaches across time. (G to cancel)

Hide it after 1.6 seconds or before the pinch reveal, whichever comes first. No banner over the three hero shots. Clear performance-owned UI on completion and cancellation.

### GPU ownership

Use three deduplicated registries.

```js
ownedGeos = new Set();
ownedMats = new Set();
ownedTexs = new Set();
```

One idempotent disposal function removes the root, disposes each owned resource once, clears histories and references, restores Enhanced pose ownership, and resets the button.

Never register source GLB geometries, source materials, shared Three.js sprite geometry, or binder-owned textures.

**Performance target:** fewer than 35 additional draw calls, no per-frame geometry construction, zero residual owned resources after completion.

---

## 4. Sprint 39 carryover — all three fixes

### Fix 39A — timed ribbon contact waypoints

The present ribbon uses normalized arc length, while reactions fire every 0.8 seconds. Those distances are unequal. The separate ignite calculation also resets progress at 0.4 seconds.

I reproduced the following errors against the existing curve.

| Contact | Time | Current spark miss |
|---|---:|---:|
| White | 0.4 s | 1.63 m |
| Cyan | 4.4 s | 5.67 m |
| Magenta | 5.2 s | 5.92 m |

In `buildSlabLightMemoryFx()`, retain the existing 14 control points. Contacts occur at waypoint indices `1,3,5,7,9,11,13`.

Before constructing the tubes:

```js
fullCurve.arcLengthDivisions = 1300;
const lengths = fullCurve.getLengths();
const total = lengths.at(-1);

sl.ribbonKeys = [
  { t: 0, u: 0 },
  ...SLAB_LIGHT_SPECS.map((sp, i) => ({
    t: 0.4 + i * 0.8,
    u: lengths[(2 * i + 1) * 100] / total,
  })),
];
```

In `stepSlabLightMemory()`, piecewise-interpolate `u` between adjacent timed keys. Clamp to 1 after 5.2 seconds.

Use that **identical `drawU`** for the ribbon core, halo draw ranges and `ribbonCurve.getPointAt(drawU, spark.position)`.

Remove the separate ignite progress branch entirely.

The calculated contact fractions are:

```text
White    0.037620
Red      0.153629
Green    0.253216
Blue     0.424022
Yellow   0.556623
Cyan     0.845028
Magenta  1.000000
```

I numerically verified all seven positions against the actual curve to floating-point precision. Derive these values at runtime.

Hold the spark at Magenta briefly, then dissolve it before gather.

### Fix 39B — earlier ribbon dissolve

Replace the existing `1 - gatherU * 0.86` calculation.

```js
const ribbonFade =
  1 - THREE.MathUtils.smoothstep(t, 5.85, 6.45);

const sparkFade =
  1 - THREE.MathUtils.smoothstep(t, 5.35, 5.95);
```

At 6.45 seconds, hide both ribbon meshes completely and zero their draw ranges.

Keep the existing filament growth window of 6.0–7.4 seconds.

**13c at 6.9 seconds must contain seven colored return filaments, the prism, and the established slab reactions. Zero white travelling ribbon.**

### Fix 39C — base-anchored unity beam

The current beam scales around its center while its Y position remains at full height. This creates the floating ignition gap.

Store `sl.shaftH = 2.45` at build time.

```js
const uShow = THREE.MathUtils.smoothstep(t, 7.4, 7.85);
const sy = Math.max(0.001, uShow);

for (const beam of [sl.unityShaft, sl.unityHalo]) {
  beam.scale.y = sy;
  beam.position.y =
    SLAB_PRISM_POS.y + sl.shaftH * sy * 0.5;
}

sl.unityShaft.material.opacity = uShow * fadeMul;
sl.unityHalo.material.opacity = uShow * 0.45 * fadeMul;
```

Both beam bases remain attached to **y = 5.5 m** throughout ignition.

---

## 5. Dock layout

The existing 1440×900 screenshot shows the dock spanning approximately x = 187–1253. There is sufficient room for one additional compact button.

Recommended order:

```text
Hub | Original Enhanced-Lite Split Lens |
Front Palm Profile Curl Finger Pivots |
Open Wave Pinch Peace Fist Touch (G) Lens (O) |
X-Ray CRT | Audio Off Enter VR
```

Use `id="btn-first-touch"`.

That ID deliberately avoids the existing `[id^="btn-hand-"]` pose-highlight selector.

- Preserve all three viewpoint labels and five pose buttons.
- Place Touch immediately before Lens.
- Keep the same button width while active.
- Highlight Touch in cyan during playback.
- Keep the visitor's selected underlying pose highlighted.
- Disable Touch outside the eligible edition.

If additional room is required, apply Hand-only horizontal padding of 6 px to action and viewpoint buttons. Leave the global dock CSS unchanged.

Assert both `btn-vr.right <= 1438` and `dock.scrollWidth <= dock.clientWidth + 1` at 1440 px, including Split with its slider visible.

---

## 6. Playwright QA — three new hero shots

Preserve **`12_virtual_hand_1992.png`** byte-for-byte. Its existing capture uses the peace pose despite the comment referring to pinch.

Add the First Touch sequence immediately following that baseline. Preserve the existing baseline artifact when running the new captures.

Use Front Palm, Enhanced, 1440×900, device scale 1.

| File | Time | Required composition |
|---|---:|---|
| `12b_hand_pinch_universe.png` | **3.85 s** | Calibrated pinch, luminous nested universe, five fingertip lights. |
| `12c_hand_palm_constellation.png` | **6.60 s** | Fully open palm, six distinct unobstructed miniature landmarks. |
| `12d_hand_1992_silhouette.png` | **9.65 s** | Single coherent eleven-segment luminous wireframe echo. |

Add a QA-only manual-clock option so ordinary animation frames cannot advance the performance between `stepSim()` and screenshot capture. Rendering must continue. Restore normal timing after capture.

Expose through `window.__ZIPPIELAND__`:

```js
triggerFirstTouch()
cancelFirstTouch()
getFirstTouchState()
```

### Required `first_touch_proven` assertions

Capture diagnostic snapshots under `assertions["first_touch_state"]`.

| Test | Pass condition |
|---|---|
| Edition guards | Original, Split, Time Lens and X-Ray all reject activation |
| Real keyboard input | Nonrepeating DOM G starts the sequence |
| Real dock input | Touch starts and cancels |
| Awakening | Five distinct resolved distal anchors |
| Trails at 1.65 s | Five populated moving trails, at least 20 samples each |
| Attachment | Maximum trail-head tip error ≤ 0.001 m |
| 12b | `phase == 'pinch_universe'`, three rings, two wireframe polyhedra, 24 stars |
| Pinch accuracy | Midpoint error ≤ 0.001 m, displayed gap 0.24–0.33 m |
| 12c | `phase == 'palm_constellation'`, six unique landmark IDs |
| Composition | All six projected bounds inside viewport, minimum center separation ≥ 100 px |
| 12d | `phase == 'silhouette'`, one echo containing exactly 11 unique segments |
| Visual hygiene | Zero visible landmarks, universe or trails in 12d |
| HUD hygiene | Toast hidden for all three screenshots |
| Isolation | Original and X-Ray transforms match an independently advanced baseline simulation |
| Completion | Idle by 11.3 s, completion counter increments exactly once |
| Restoration | Enhanced returns to underlying pose and rotation within 0.001 radians |
| GPU cleanup | Zero owned geometries, materials, textures and FX roots |
| Dock | Enter VR right edge ≤ 1438 px and no horizontal overflow |
| Audio Off | Zero new chime oscillator starts |
| Stress | Ten mixed completion/cancel cycles, no duplicate disposal or resource growth |

Include cancellation during the universe via Original, Split, Time Lens, X-Ray, pose selection, and exhibit exit. Each must synchronously remove the root before the next render.

Compare warmed-up `renderer.info.memory.geometries` and `.textures` after rendered cleanup frames. Record the ownership counts independently.

Add the final regression gate:

```python
if not assertions.get("first_touch_proven"):
    print(f"FAIL: Sprint 40 First Touch: "
          f"{assertions.get('first_touch_state')}")
    sys.exit(1)
```

### Slab carryover assertions

Extend `getSlabLightMemoryState()` and retain every existing Sprint 39 test.

| Check | Required result |
|---|---|
| Contact times | Spark within 0.01 m of each of the seven contacts at its scheduled time |
| 0.39 / 0.40 / 0.41 s | Ribbon progress monotonically increasing |
| Cyan at 4.4 s | Sixth ordered arrival, correct spark position, shadow reaction begins |
| Magenta at 5.2 s | Seventh ordered arrival, correct spark position, emission reaction begins |
| 13c at 6.9 s | Seven visible growing filaments, core/halo/spark opacity zero |
| 7.45 / 7.60 / 7.80 s | Both beam bases within 0.001 m of prism Y |
| 13d at 8.0 s | Full-height unity beam, existing reaction counts 3 emissive and 3 transparent |
| Completion | Existing disposal, cancellation, headlight and ten-cycle checks remain green |

Store a separate `slab_carryover_proven` boolean and require it alongside `slab_light_memory_proven`.

---

## 7. Sprint 41 seed — 1997 Fairy-tale Castle
### “The Kingdom Draws Itself”

**0 credits • Zero AI meshes • Enhanced-only**

The miniature castle released from the hand becomes the next full-scale experience.

David R. Nadeau's existing castle contains 34 meshes assembled from VRML primitives. Turn that construction history into the spectacle.

1. **Survey** — golden foundation lines trace the existing castle footprint.
2. **Masonry** — luminous horizontal courses rise around the actual walls.
3. **Coronation** — procedural light spirals climb the towers and ignite their conical roofs.
4. **Kingdom** — miniature flags unfurl, windows illuminate sequentially, and a glowing drawbridge outline reaches toward the visitor.
5. **Golden hour** — the construction lines dissolve into the existing castle mood.

Carry forward the earlier castle polish backlog with procedural tower contact shadows and richer meadow variation.

The signature screenshot should show a castle halfway between geometric blueprint and completed fairy-tale kingdom.

---

**Astra's priority:** make **12c** the Sprint 40 poster image, **12b** the technical interaction showcase, and **12d** the emotional closing frame.

The hand that once represented the future of virtual reality now holds its history.

*This is an implementation specification. I verified the geometry, pose calculations, projection and Slab curve mathematics locally. No repository files or screenshots were modified, no credits were spent, and runtime Playwright and physical Quest 3 validation remain implementation acceptance tests.*

