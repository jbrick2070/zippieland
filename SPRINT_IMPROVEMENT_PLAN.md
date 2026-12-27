# Zippieland — Sprint Improvement Plan (Sprints A–D)

**Branch:** `feat/overnight-webxr-vertical-slice`  
**Status:** **Sprints A, B, and C COMPLETE** (11 cleared Tier-A exhibits, 11/11 automated tests, 16 verified screenshots, 0 console/page errors, 4 CLI Astra read-only sign-offs).  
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

## 2. Sprint E — "The Museum Comes Alive" (from Astra Consult #5)

1. **Fix `glb-writer.js:140` `emissiveFactor` serialization:** Restores authentic blazing cyan Temple rings (and VRML emissives in Original mode across `temple` and `slabs`) with zero triangle changes.
2. **Exhibit #13: `exhibits/squisher` — *The Squish Machine* (`squisher.wrl`, David R. Nadeau 1997, Tier-A BSD-3):** Self-contained carnival physics illusion (two swinging balls crush a third ball red & bulging on a 2s cycle) + timing combo game!
3. **The Stairway of Secrets (Discovery Passport):** Persistent localStorage discovery flags across worlds; each doorway reacts on hover/approach and lights its marble staircase — complete all 6 to trigger a cascading aurora down the entire stairway!
4. **The 1992 Handheld Time Lens:** Extend the Split Lens into a movable circular magic lens revealing Original 1990s rendering wherever you aim (signature Zippieland VR interaction!).
5. **SCUBA Whale Whisperer & Castle Paint the Sunset:** Environmental secrets beneath the whale + interactive spire-connecting sky transitions (Golden Sunset → Moonlit Blue → Electric Aurora → Dawn).
6. **Two-Handed Temple Orb:** Interactive Quest 3 / mouse drag energy resonance sending cyan light waves down the vaulted nave.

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
