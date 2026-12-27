# Zippieland — Sprint Improvement Plan (Sprints B–D)

**Branch Baseline:** `feat/overnight-webxr-vertical-slice` (`bee6dfb`)  
**Prepared:** Overnight Autonomous Sprint — integrating `research/Astra_Overnight_Graphics_Design_Review.md`, `research/Astra_Final_Visual_QA.md`, and `credits/ASSET_LEDGER.csv`.  
**Hard Constraints:** Strictly preserve §6 (**Zero AI-generated meshes**); Original mode stays source-faithful; Enhanced-Lite / Gold modes are labeled procedural/hand-authored previews using the same source geometry and pivots; NEVER modify `sources/` or `credits/`; NEVER pull `sources/archival_unaltered_only/` (`kingme`, `chess`) or uncleared Tier-B worlds.

---

## 1. Tonight's Shipped Baseline (Sprint A Complete)

- **7 Cleared Tier-A Exhibit Packages** (`exhibits/*/manifest.json`, `scene/scene.json`, deterministic `original/scene.glb`, `credits/credits.json`):
  1. `scuba` — *Virtual SCUBA* (Dennis McKenzie, c. 1995, 37 PLGs, 43 VM tracks, 168 bound nodes, 15 `##MULTI` rep groups)
  2. `monolith` — *Monolith World* (David R. Nadeau, 1997–1998, VRML2, 6 fading slabs + `fire.jpg`)
  3. `keyboard` — *Synthesizer Keyboard* (David R. Nadeau, 1997–1998, VRML2, 13 pitch ratios `1.0–2.0`, `tone1.wav`)
  4. `figures` — *Robot, 3DMan & Dragon* (Dennis McKenzie, 1995, 3 `.FIG`, 6 `.ANI`, 57 `.PLG`)
  5. `car` — *Car Ride* (James F. Moon-Dupree, c. 1994, 21 PLGs, 3 `.FIG`, ignition state machine)
  6. `room` — *1992 REND386 Demo Room* (`ROOM5.WLD`, Bernie Roehl, June 1992, `surfacedef`/`surfacemap`, 28 PLGs, `METALMAN.FIG`)
  7. `ogre_gallery` — *OGRE 5.0 & PRISM Sculpture Garden* (David Boeren & Chris Hand, 1992–1994, 12 generic PLGs + 6 fluted `FLUTE20.PLG` columns + architrave)
- **9 Custom GLSL Shaders** (`player/src/visuals/advanced-shaders.js` + `underwater-fx.js`):
  - Overhead Gerstner ocean surface with Snell's Window total internal reflection
  - Linear-space Beer-Lambert RGB transmittance fog + chromatic dual-layer caustics + triplanar wood/sand grain
  - Monolith living FBM fire over authentic 1998 `fire.jpg`
  - Monolith incandescent ember-dissolve basalt shader driven by `uFadeFraction = 1 - opacity`
  - Keyboard note-reactive spectral shockwave stage (`uRipples[4]`, top-face gated, guarded `fwidth()`)
  - Figures plasma breath (`FLAME.PLG`) & coherent pulsing laser beam (`LZRBOLT.PLG`)
  - Rayleigh/Mie daylight & golden-hour sky domes
  - Hub sacred-geometry kaleidoscope floor & swirling plasma portal veils
- **Museum & Archaeology Tech**:
  - Hardware WebGL scissor two-pass Split Lens (with 3D clip-plane stereo fallback for WebXR)
  - Zero-hitch single-frame Original ↔ Enhanced-Lite swap (`0.2 ms`, never resets clocks/audio)
  - X-Ray Polygon Archaeology (`X` hotkey) with live GLB vertex/triangle/PLG telemetry pill
  - 1995 VGA CRT Scanline/Phosphor Lens (`V` hotkey) & click-to-inspect `.PLG` provenance
- **CLI Astra Reviews Completed:** Consult #1 (`research/Astra_Overnight_Graphics_Design_Review.md`) & Consult #2 (`research/Astra_Final_Visual_QA.md`, **8.4/10 — GO for morning desktop demo**).

---

## 2. Immediate Bug Debt from Astra Final QA (Start of Sprint B)

1. **`ROOM5.WLD` Metalman Joint Registration (Rank #1):** Validate `raw * scale + shift` for `.FIG` segments in `tools/converter/src/exhibit-builder.js` and propagate authored instance scale `[1.3, 1.5, 1.3]` on `METALMAN.FIG`. **Gate:** write an automated joint-registration fixture verifying Robot, 3DMan, Dragon, and Metalman before altering shared conversion logic.
2. **Hub Distant Readability (Rank #2):** Add distance-dependent title-only floating plaques, choose a single high-contrast hero silhouette per weak portal (`room` and `ogre_gallery`), bump preview fit toward `2.35`, and add dedicated portal fill lights in `player/src/hub/festival-hub.js`.
3. **Standalone Verification Captures (Astra P0 Gates):** Add dedicated QA captures for:
   - Two-frame SCUBA animation proof (delta pose check on Whale, Wheel, and `SAIL.PLG` `userep` state)
   - Standalone `room` Main Hall / Desk & Shelf angle verifying multipart PLG reconstruction
   - Standalone `1995 Original` vs `Split Lens` left-half pixel diff proof
   - WebXR stereo headset pass on real Meta Quest 3 (72/90 Hz profiling)

---

## 3. Next Cleared Tier-A Levels, Sets & Objects (`sources/`, Verified via `ASSET_LEDGER.csv`)

### A. Astra's Top 5 High-Impact Additions
| Priority | Cleared Source Path | Exhibit / Feature |
|---|---|---|
| **1** | `sources/rend386/scuba/unpacked/SCUBA/` | **SCUBA Gold Standard Benchmark:** Hand-authored PBR remaster of `BARREL.PLG`, `PLANKS.PLG`, `WHEEL.PLG`, and all 3 `SAIL.PLG` states (directional timber grain, corroded hoops, WebGPU compute caustics w/ WebGL2 fallback). Enforce §6 1 mm registration gate. |
| **2** | `sources/rend386/rend386_core/demo4/ROOM/HANDSM.FIG` | **The 1992 Virtual Hand:** Map live WebXR hand-tracked joints directly onto Dave Stampe's recovered 1992 polygon hand hierarchy, preserving historical pivots. Toggle between tracked wireframe hand vs original polygon skeleton. |
| **3** | `sources/rend386/rend386_core/prism/PORTICO.FIG` | **Portico of Prisms:** Recover Chris Hand's full authored classical architectural layout (resolving repeated `col20` IDs via segment ordinals), upgrading the current 6-column arrangement with instanced geometry, baked AO, and directional contact shadows. |
| **4** | `sources/web3d_vrml2sourcebook/Siggraph98Course/originals/slabs.wrl` | **1996 Slab World Regression Exhibit:** David Nadeau's seven material-study boxes comparing original VRML diffuse/emissive/transparency semantics against linear-HDR & weighted blended transparency — also serves as a permanent visual regression fixture! |
| **5** | `sources/rend386/ogre/generic_objects/` | **Domestic VR Cabinet:** Curate `CHAIR.PLG`, `TABLE.PLG`, `LAMP1.PLG`, `LAMP2.PLG`, `CUP.PLG`, and `VASE.PLG` inside the gallery with controller grab-to-inspect, polygon overlays, reflection probes, and adjustable 1992 palette lighting. |

### B. Second Hub Pavilion & Expanded Grounds
- **VRML 2.0 Classical Pavilion** (`sources/web3d_vrml2sourcebook/Siggraph98Course/originals/` — David R. Nadeau, NPS/Web3D BSD):
  - `stairwy.wrl` (*The Stairway to Heaven*) — monumental vertical second hub connecting upper sky galleries
  - `temple.wrl`, `castle.wrl`, `dungeon.wrl`, `atorch.wrl` (flickering procedural fire shaders!), `creak.wrl`
- **REND386 Hub Areas & Sets**:
  - **Megatripolis Ambient Chillout Tent:** Dedicated spatial Web Audio generative synth / ambient pad alcove with live oscilloscope visuals and 1990s cyberculture archival timeline plaques.
  - **VR Archaeology Lab:** Interactive PLG hex-color decoder workbench (`0x1366` bit-field explorer: `SS`, `RR`, `GG`, `BB`), live `##MULTI` head-insertion visualizer (`SAIL.PLG`), and side-by-side `hither10` / `LH → RH` transform inspector.
  - **1992 → 1998 Time-Tunnel Promenade:** Chronological glass walkway connecting Demo Room (1992) → OGRE/PRISM (1992–94) → Car Ride (1994) → Virtual SCUBA & Figures (1995) → Monolith & Keyboard (1997–98).

> **Strict Exclusion Reminder:** Never touch `sources/archival_unaltered_only/` (`kingme`, `chess`), GPL-2.0 `sources/rend386/avril_gpl/`, franchise-IP OGRE objects, or uncleared Tier-B worlds without explicit clearance updates in `credits/ASSET_LEDGER.csv`.

---

## 4. Modern Graphics & Tech Applied to Old-School 1990s VR

- **Real-Time Compute / Screen-Space Caustic Projection & Planar Water Reflections:** Upgrade Enhanced-Lite SCUBA from analytic dual-layer caustics to projected photon-style caustic textures + crisp reflection probes around the shipwreck deck.
- **GPU-Instanced Ambient Flock Boids (Tagged `NEW`):** Delicate distant schools of reef fish and suspended marine snow that swim around McKenzie's exact historical sharks, manta ray, and whale — never replacing or colliding with the authored 1995 placements.
- **Spatialized HRTF Web Audio (`PannerNode`):** Attach real 3D positional audio emitters to:
  - Whale song / low ocean rumble in SCUBA
  - Creaking spinning helm wheel & rising bubbles
  - Dragon flame roar & Robot laser zap in Figures
  - Per-key stereo-panned `tone1.wav` on the 13-key Synthesizer Keyboard
  - Vintage synth engine purr tied to Car Ride's ignition state machine
- **MSDF Crisp DOS / 1990s Museum Plaques:** Replace soft bitmap canvas labels in the Hub with razor-sharp multi-channel signed-distance-field typography legible from 15 m away inside Quest 3 pancake lenses.
- **Three.js `WebGPURenderer` + TSL Node Materials Upgrade Path:** Migrate custom GLSL chunks to TSL nodes behind a capability flag, unlocking compute caustics & boids on desktop WebGPU while keeping the verified WebGL2 path as automatic Quest Browser fallback.
- **Native WebXR Hand-Tracking Interactions:** Direct pinch-to-play on the Synthesizer Keyboard, physical grab-to-slide Split Lens curtain floating in 3D space, and Wrist-Watch Edition Dial (Original / Enhanced / X-Ray / CRT).

---

## 5. Phase 2 — Quest 3 Native Port & Blender Hero Gold Pipeline

- **Unity 6 LTS + OpenXR Target (72 / 90 Hz):** Reuse the exact same deterministic `exhibits/<id>/` glTF 2.0 packages + clean-room C# port of `shared/vr386-vm.js` (same 180 Hz fixed-tick math, zero drift between WebXR and native Quest 3!).
- **Hand-Authored Blender "Hero Gold" Sculpt Pipeline (§6 Compliant, Zero AI Meshes):**
  - 4 hero SCUBA centerpiece assets (`BARREL.PLG`, `PLANKS.PLG`, `WHEEL.PLG`, `SAIL.PLG` × 3) remastered with artist-crafted UVs, wood/rope/canvas/iron PBR textures, and micro-bevels constrained to **≤ 1 mm registration deviation** from original pivots and silhouettes.
  - Bake ambient occlusion & lightmaps strictly for Enhanced/Gold editions; Original edition always loads untouched `original/scene.glb`.

---

## 6. Ordered Roadmap & Acceptance Gates

| Sprint | Focus | Exit Gate |
|---|---|---|
| **Sprint B (1 wk)** | Fix `METALMAN.FIG` joint registration + Hub distant plaques/previews + SCUBA Gold 4-object Blender remaster + `HANDSM.FIG` WebXR tracked hand + HRTF spatial audio | Joint-registration unit test passes; 2-frame motion QA passes; Quest 3 72 Hz verified; Astra review ≥ 9.0/10 |
| **Sprint C (1–2 wks)** | `PORTICO.FIG` full recovery + `slabs.wrl` regression fixture + Domestic VR Cabinet + `stairwy.wrl` VRML 2.0 second hub + `atorch.wrl` / `temple.wrl` | All new packages pass byte-identical determinism; zero `ASSET_LEDGER.csv` violations; MSDF plaques crisp in VR |
| **Sprint D (2 wks)** | WebGPU/TSL compute caustics + instanced ambient boids (WebGL2 fallback) + VR Archaeology Lab + Unity 6 LTS OpenXR prototype | Dual-backend parity verified; full 10-exhibit desktop + Quest 3 showcase ready |
