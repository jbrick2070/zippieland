# Zippieland — Sprint Improvement Plan (Sprints A–E)

**Branch:** `feat/overnight-webxr-vertical-slice`  
**Status:** **Sprints A, B, C, D, E1, and E2 COMPLETE** (13 cleared Tier-A exhibits, 13/13 automated tests, 20 verified screenshots, 0 console/page errors, 6 CLI Astra read-only sign-offs).  
**Hard Constraints:** Strictly preserve §6 (**Zero AI-generated meshes**); Original mode stays source-faithful; Enhanced-Lite / Gold modes labeled clearly; NEVER modify `sources/` or `credits/`; NEVER pull `sources/archival_unaltered_only/` (`kingme`, `chess`) or uncleared Tier-B worlds.

---

## 1. Completed Milestones

### ✅ Sprint A — Vertical Slice & Custom GLSL Shaders (Astra #1 & #2: 8.4/10 GO)
- Clean-room deterministic converter + decoupled 180 Hz `Vr386VM` + `MonolithSim` / `KeyboardSim`
- 7 initial exhibits: `scuba`, `monolith`, `keyboard`, `figures`, `car`, `room`, `ogre_gallery`
- 9 custom GLSL shaders + Hardware WebGL scissor two-pass Split Lens + X-Ray Polygon Archaeology (`X`) + 1995 VGA CRT Lens (`V`)

### ✅ Sprint B — Flagship Fixes, `HANDSM.FIG`, `slabs.wrl` & Spatial Audio (Astra #3: **9.3/10 🟢 GO**)
- Fixed `.FIG` `v * scale + shift` & `instanceScale` → **`METALMAN.FIG` anatomically connected** (verified by unit test + QA screenshot!)
- Added **2-frame live SCUBA motion proof** (`whale_moved_m: 60.756`, `wheel_quat_delta: 0.1751`, `sail_reps_seen: [1, 2, 3]`)
- Measured **99.62% pixel identity** on Split Lens left half vs standalone Original
- Added **#8 `exhibits/hand`** (`HANDSM.FIG`, Dave Stampe July 1992, 11 unique segments, gestures + WebXR `XRHand` joint-curl mapper)
- Added **#9 `exhibits/slabs`** (`slabs.wrl`, David Nadeau 1996, 7-material fixture + Headlight On/Off lab + reflective floor)
- Added 4 **Domestic VR Cabinet** furnishings (`CHAIR`, `TABLE`, `LAMP1`, `VASE`) to `ogre_gallery`
- Added **3D HRTF Spatial Web Audio** (`player/src/audio/spatial-audio.js`) & elevated SCUBA 4-hero PBR profiles

### ✅ Sprint C — Generic VRML 2.0 Scene-Graph Engine, Castle & Temple (Astra #4: **8.7/10 🟢 SIGNED OFF**)
- Generic recursive VRML 2.0 emitter (`Box`, `Cylinder`, `Cone`, `Sphere`, `ElevationGrid`, `IndexedFaceSet` w/ `ccw FALSE` & explicit `texCoord`, embedded textures, `KHR_materials_unlit`)
- Added **#10 `exhibits/castle`** (`castle.wrl`, golden-hour Rayleigh sky, lush meadow, limestone/slate PBR) — **8.2/10**
- Added **#11 `exhibits/temple`** (`temple.wrl` + `vault.wrl` + `column.wrl`, 5 embedded JPGs, `willow1.wav`, live `TempleOrbSim`) — **9.1/10**
- Upgraded **Festival Hub to 11 portals** w/ overhead title banners & hero miniatures — **9.0/10**
- Verified **11/11 automated tests** (incl. byte-identical determinism across all 11 exhibits) and **16/16 screenshots**

---

### ✅ Sprint D — The Stairway 2nd Hub & Defect Sweep (Astra #5: **9.2/10 🟢**)
- Added VRML `Transform.center` (`T·C·R·S·C⁻¹`) + `Anchor` propagation
- Added **#12 `exhibits/stairway`** (`stairwy.wrl`, 4 embedded JPGs, 6 clickable doorway portals) — **9.7/10**
- Eliminated `ROOM5` `window1`/`window2` crosshatch z-fighting (`FrontSide`) — **9.5/10**
- Added Castle soft contact shadows & repeating meadow grass texture — **8.9/10**
- Expanded Hub to **12 portals** — **9.4/10**
- **12/12 tests PASS** (incl. byte-identical determinism across all 12 exhibits), **17/17 screenshots**, `0` console/page errors

---

## 2. Sprint E — "The Museum Comes Alive" (from Astra Consults #5 & #6)

### ✅ Sprint E1 (`b882a0a`)
- Fixed `tools/converter/src/glb-writer.js` `emissiveFactor` serialization → restored blazing cyan rings in Temple Enhanced-Lite (**9.1/10**!) and valid glTF emissives in `slabs.glb`.
- Added **Exhibit #13 `exhibits/squisher`** (*The Squish Machine*, `squisher.wrl`, David R. Nadeau 1997, Tier-A BSD-3) + `SquisherSim` + **"Boing! (Hit Peak)"** combo timing game — **8.4/10**.
- Added persistent `localStorage` **Discovery Passport** write foundation (`zippieland_passport`, `passport_count: 13`).

### ✅ Sprint E2 (Current Commit — 20 screenshots, Astra Consult #6: **8.2/10 GO for E3**)
- Added **1992 Handheld Time Lens** (`O` key / dock button on every exhibit): linear offscreen `WebGLRenderTarget` + ACES + sRGB compositing (`#include <tonemapping_fragment>`, `#include <colorspace_fragment>`) — **8.6/10**.
- Added **Castle Paint-the-Sunset Sky Conductor** (`Golden Sunset`, `Moonlit Blue`, `Electric Aurora`, `Crystal Dawn` w/ `spatialAudio.playChime` tower bells) — **6.7/10** (needs real aurora atmosphere shader).

### 🔜 Sprint E3 — Defect Gates + Interconnected Play (Astra #6 Top Priorities)
- **P0 — Source Emissive Fidelity:** Preserve `origMat.emissive` in `edition-binder.js:513` (fixes Original Temple rings!) and restrict decorative Squishee emission in `main.js:680–687` strictly to Enhanced-Lite.
- **P0 — Squisher Single-Hit Gate:** Enforce one scored `attemptBoing()` per compression cycle in `SquisherSim`.
- **P1 — Time Lens 1:1 Parity & Bezel Polish:** Fix sky `(0,0,165)` vs `(0,0,156)` discrepancy (bypass ACES on `toneMapped: false` Original sky or bake exact un-tonemapped output), slim bezel to saturated cyan/amber-gold 4–6 px core + soft 8–12 px glow, and restore edition/clipping state cleanly on toggle.
- **P1 — True Electric Aurora Sky Shader:** Replace green-sunset gradient in `advanced-shaders.js` with midnight indigo zenith (`#050A21`), blue-teal horizon (`#183D52`), two undulating cyan/emerald/violet aurora curtains, procedural star field, cooler/smaller moon disc, and horizon fog.
- **P1 — Discovery Passport Restore + Stairway of Secrets (Rank #1):** Load `zippieland_passport` on startup, illuminate visited marble staircases & doorway seals across `stairwy.wrl`'s 6 doorways, and trigger cascading aurora celebration when all 6 are discovered!
- **P1 — SCUBA Whale Whisperer (Rank #2):** Aim & hold 2s at swimming whale (`wh`) → spatial pulse answer + 3-call Whale Whisperer stamp & caustic/bubble celebration.
- **P1 — WebXR Controller Access:** Wire controller bindings for Boing! and Castle sky mood controls.
- **P2 — Squish Machine Polish:** Pull front camera back ~10%, recenter above dock, add 3 soft tracking ball shadows, reactive neon stage ring, and world-space combo/judgement readout.

### 🔜 Sprint F — Defining WebXR Signature Features (Astra #6 Ranks #3 & #4)
- **Two-Handed Temple Orb — Resonance Ritual (Rank #3):** Dual-controller spread gesture (mouse drag desktop fallback) sends cyan illumination waves down the nave before triggering the 12s source animation.
- **Controller-Mounted Time Lens — The Archaeologist's Instrument (Rank #4):** Attach floating circular historical lens to the non-dominant WebXR controller with stereo eye-correct projection (profile on physical Quest 3 before public VR release).

---

## 3. Earlier Priority Backlog (Quest 3 & Phase 2)

### Priority 1: Real Meta Quest 3 Headset Validation
- Test live stereo rendering (confirm clip-plane Split Lens eye parity & no eye-swap artifacts)
- Verify `XRHand` curl mapping driving Dave Stampe's 1992 `HANDSM.FIG` in VR
- Listen to 3D HRTF `PannerNode` emitters (Whale, Wheel, Dragon, Car engine, Keyboard) inside headset
- Profile sustained **72 Hz (13.9 ms/frame)** across all 11 exhibits

### Priority 2: `stairwy.wrl` Second Festival Hub (Relieving Hub Crowding)
- Convert `sources/web3d_vrml2sourcebook/Siggraph98Course/originals/stairwy.wrl` (*The Stairway*, David R. Nadeau, 1997) into a monumental vertical second Hub wing with 6 branching doorways (`temple`, `castle`, `monolith`, `keyboard`, `slabs`, `atorch.wrl`!)
- Add teleport-pad navigation along the marble stairs so Quest 3 visitors stay 100% comfortable

### Priority 3: Astra Sprint C Defect Polish
1. **Castle (`14_castle_1997.png`):** Add soft contact shadows under towers/entryway + richer multi-scale meadow grass variation.
2. **Hub (`01_hub.png`):** Upgrade small descriptive plaques to MSDF / distance-simplified typography for crisp Quest 3 readability from spawn.
3. **Temple (`15_temple_orb_1997.png`):** Brighten `RingSet1`/`RingSet2` orbital rings (`emissive` rim glow / thicker visual contrast) against the dark nave backdrop.
4. **Demo Room (`10_room_1992.png` / `10b_room_hall_desk.png`):** Fix red/gray crosshatching z-fighting on the right wall of `10b` and dial back procedural wood-grain repetition competing with Metalman.

### Priority 4: Next-Gen Graphics & Phase 2 Foundations
- **Blender Hand-Authored SCUBA Gold Benchmark (§6 compliant, zero AI meshes):** `BARREL.PLG`, `PLANKS.PLG`, `WHEEL.PLG`, `SAIL.PLG` × 3 constrained to ≤ 1 mm registration deviation from original pivots.
- **WebGPU / TSL Node Material Upgrade Path:** Optional compute-generated caustics & GPU-instanced ambient reef boids (tagged `NEW`, keeping WebGL2 automatic fallback).
- **Cleared Additional Worlds Queue:** `atorch.wrl`, `PORTICO.FIG` exact authored colonnade layout, VR Archaeology Lab (live PLG hex-color & `##MULTI` workbench), Megatripolis Ambient Chillout Tent.
- **Phase 2 Native Quest 3 Port:** Unity 6 LTS + OpenXR reusing the exact same deterministic `exhibits/<id>/` GLBs + C# port of `shared/vr386-vm.js`.
