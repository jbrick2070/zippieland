# Zippieland — Overnight Vertical Slice Morning Report

**Branch:** `feat/overnight-webxr-vertical-slice`  
**Safety & Vault Status:**
- `main` branch: **UNTOUCHED**
- GitHub push: **NONE** (local commits only)
- `sources/` & `credits/`: **ZERO modifications** (`git diff --name-only main -- sources credits` is empty)
- §6 Compliance ("No Crappy AI 3D"): **Zero AI-generated meshes.** Original mode is 1990s source-faithful; Enhanced-Lite uses the exact same source geometry, pivots, and motions and is explicitly labeled as a procedural PBR / lighting / shader preview.
- Lingering dev servers / background processes: **NONE**

---

## 1. Quick Launch Commands

```powershell
# Interactive WebXR Museum Player (opens at http://localhost:5173/)
npm run dev

# Rebuild all 7 deterministic Exhibit Packages from sources/
npm run convert

# Run converter, VR386 VM, GLB & byte-identical determinism tests (8/8)
npm run test:converter

# Production build check (player/dist/)
npm run build

# Automated headless Chrome WebGL2 screenshot & invariant QA (11 PNGs)
npm run qa:screenshots
```

**Keyboard Shortcuts inside the Player:**
- `1`–`7` / Portals: Enter any exhibit (or click glowing Hub portals)
- `X`: Toggle **X-Ray Polygon Archaeology** overlay + live telemetry pill
- `V`: Toggle **1995 VGA CRT Scanline / Phosphor Lens**
- Bottom Dock: **Original** | **Enhanced-Lite** | **Split Lens** (drag slider) | Viewpoints | Exhibit Actions | **Audio On/Off** | **Enter VR** (WebXR)
- Synthesizer Keyboard: Click/release keys or press `A–K` to play authentic `tone1.wav` pitches
- Click any mesh in any exhibit to inspect its `.PLG` / placement provenance

---

## 2. Milestone Commit Log (`main..HEAD`)

```text
bee6dfb Milestone 3b: advanced GLSL shader suite, X-Ray/CRT archaeology, Astra P0 fixes & 11-screenshot QA pass
91da6ce Milestone 3a: add 1992 REND386 Demo Room (ROOM5.WLD) & OGRE/PRISM Sculpture Garden + SURFACEDEF/task support
6e37cce Milestone 2: playable Three.js + WebXR Museum Player with dual editions and Split Lens
57db074 Milestone 1: clean-room deterministic converter, VR386 VM, and 5 Exhibit Packages
```

*(Plus the final docs commit adding `SPRINT_IMPROVEMENT_PLAN.md` and `MORNING_REPORT.md`.)*

---

## 3. Verified Exhibit Packages & Automated Test Counts

### Exhibits Converted (`npm run convert` — 105 ms, 7/7 built)
| # | Exhibit ID | Title | Source Era | GLB Size | Key Features |
|---|---|---|---|---:|---|
| 1 | `exhibits/scuba` | Virtual SCUBA | c. 1995 | 446,664 B | 37 PLGs, 43 VR386 tracks, reversed `##MULTI` `SAIL.PLG`, `wh` alias fix, `hither10`, 6 `CURRENT.WLD` rides |
| 2 | `exhibits/monolith` | Monolith World | 1997–1998 | 58,180 B | 6 clickable basalt facades (`opacity = 1 - fraction`), inner `fire.jpg` + living FBM fire |
| 3 | `exhibits/keyboard` | Synthesizer Keyboard | 1997–1998 | 23,188 B | 13 interactive keys, pitch ratios `1.0–2.0`, real `tone1.wav` playback |
| 4 | `exhibits/figures` | Figures: Robot, 3DMan & Dragon | 1995 | 261,520 B | 3 `.FIG` hierarchies, 6 `.ANI`, 57 `.PLG`, dotted paths, `poslimit`, `timer` |
| 5 | `exhibits/car` | Car Ride | c. 1994 | 372,948 B | Roadster, axles, wheels, fir-lined loop track, ignition key state machine |
| 6 | `exhibits/room` | 1992 REND386 Demo Room | June 1992 | 235,524 B | `ROOM5.WLD`, `surfacedef`/`surfacemap`, 28 PLGs, `METALMAN.FIG`, spinning sculptures |
| 7 | `exhibits/ogre_gallery` | OGRE & PRISM Sculpture Garden | 1992–1994 | 289,000 B | 12 generic OGRE 5.0 PLGs + 6 fluted Public Domain `PRISM` `FLUTE20.PLG` columns + architrave |

### Automated Tests (`npm run test:converter` — **8/8 PASS**, 293 ms)
1. `BARREL.PLG` exact geometry (24 verts, 20 polys, 44 tris) & `0x1366` `lit_flat` color decode
2. `WHEEL.PLG` exact geometry (40 verts, 28 polys, 56 tris)
3. `SAIL.PLG` `##MULTI` detection & reversed head-insertion `userep(1..3)` → file blocks `3, 2, 1`
4. 16-bit REND386 color/surface decoding across all `SS` types & truncation warning
5. SCUBA package counts, declaration-order `wh` collision binding, `reef1` `.01` scale isolation, `hither10`
6. VR386 VM: whale vs wheel independence, `CURRENT.WLD` overlap boundaries, 72 vs 90 Hz determinism
7. Monolith, Keyboard, Figures & Car Ride packages + GLB header/JSON structural validation
8. **Byte-identical determinism** across 2 consecutive full converter runs

### Headless Chrome WebGL2 Visual QA (`qa_screenshots/qa_report.json`)
- **Console Errors:** `0`
- **Page Errors:** `0`
- **WebGL2 Active:** `true`
- **SCUBA Bound VM Nodes:** `168` (asserted `>= 164`)
- **SCUBA Multi-Rep Groups:** `15` (asserted `=== 15`)
- **Edition Swap Preserves Clock:** `true` (`0.2 ms` swap, `vmTicks: 486`, `sailRep: 1`)
- **Monolith Mid-Fade Opacities:** `[0.215, 0.48, 0.7563]` (`monolith_mid_fade: true`)
- **Keyboard G4 Pitch Ratio:** `1.498` (`tone1.wav · 1.498× (8988 Hz sr)`)
- **X-Ray Mode Clean:** `true`

---

## 4. Visual QA Screenshot Gallery (`1440 × 900`, All 11 Verified)

1. **Festival Hub** — [01_hub.png](qa_screenshots/01_hub.png): All 7 glowing portals with centered live 3D hero miniatures, kaleidoscope floor (`ZIPPIELAND 1992–1998 VR ARCHIVE HUB`), Megatripolis Research Alcove & Credits Monument.
   ![Festival Hub](qa_screenshots/01_hub.png)
2. **Virtual SCUBA — Original (1995)** — [02_scuba_original.png](qa_screenshots/02_scuba_original.png): Source-faithful flat-shaded shipwreck, tattered sails, cobalt sky, tan seabed.
   ![SCUBA Original](qa_screenshots/02_scuba_original.png)
3. **Virtual SCUBA — Enhanced-Lite** — [03_scuba_enhanced.png](qa_screenshots/03_scuba_enhanced.png): Pulled-back hero framing showing bow, barrel, helm wheel, god-rays, Snell's Window ocean surface, chromatic caustics, soft bubbles, and distant shark.
   ![SCUBA Enhanced-Lite](qa_screenshots/03_scuba_enhanced.png)
4. **Virtual SCUBA — Hardware Scissor Split Lens** — [04_scuba_split_lens.png](qa_screenshots/04_scuba_split_lens.png): Razor-sharp two-pass vertical split (1995 cobalt flat-shaded Original left | Enhanced-Lite ocean/caustics/shafts right) with zero bleed.
   ![SCUBA Split Lens](qa_screenshots/04_scuba_split_lens.png)
5. **Virtual SCUBA — X-Ray Polygon Archaeology** — [05_scuba_xray.png](qa_screenshots/05_scuba_xray.png): Cyan wireframe overlay + live telemetry pill (`BARREL.PLG: 24v/44t`, `WHEEL.PLG: 40v/56t`, `SAIL.PLG: 11v×3`).
   ![SCUBA X-Ray](qa_screenshots/05_scuba_xray.png)
6. **Monolith World — Mid-Fade** — [06_monolith_mid_fade.png](qa_screenshots/06_monolith_mid_fade.png): 3 staggered basalt slabs dissolving (`0.215`, `0.48`, `0.7563`) with molten ember edges revealing living FBM fire over `fire.jpg`.
   ![Monolith Mid-Fade](qa_screenshots/06_monolith_mid_fade.png)
7. **Synthesizer Keyboard** — [07_keyboard.png](qa_screenshots/07_keyboard.png): Clean dark deck fascia (zebra stripes fixed), cyan `C4` shockwave, golden `G4` core bloom, `tone1.wav · 1.498× (8988 Hz sr)` oscilloscope HUD.
   ![Synthesizer Keyboard](qa_screenshots/07_keyboard.png)
8. **Figures: Robot, 3DMan & Dragon** — [08_figures.png](qa_screenshots/08_figures.png): Robot firing pulsing laser beam, 3DMan running mid-stride, flying Dragon breathing plasma flame, full wrapped 2-line bone-chain toast.
   ![Figures](qa_screenshots/08_figures.png)
9. **Car Ride** — [09_car_ride.png](qa_screenshots/09_car_ride.png): Full sleek cobalt-blue roadster framed cleanly on the sunny asphalt loop track with fir trees and Rayleigh daylight sky (z-fighting shimmer completely eliminated).
   ![Car Ride](qa_screenshots/09_car_ride.png)
10. **1992 REND386 Demo Room (`ROOM5.WLD`)** — [10_room_1992.png](qa_screenshots/10_room_1992.png): Restored floor/ceiling winding, brick/wood/plaster rooms, spinning `methead` sculpture, softened wall relief (*note: Metalman joint registration queued as Sprint B #1*).
    ![1992 Demo Room](qa_screenshots/10_room_1992.png)
11. **OGRE 5.0 & PRISM Classical Sculpture Garden** — [11_ogre_gallery.png](qa_screenshots/11_ogre_gallery.png): All 12 rotating sculptures & plinths cleanly inside the frame beneath 6 gleaming pale limestone fluted `PRISM` columns and architrave at golden hour.
    ![OGRE & PRISM Sculpture Garden](qa_screenshots/11_ogre_gallery.png)

---

## 5. Architecture & CLI Astra Design Reviews

- **Clean-Room Deterministic Converter (`tools/converter/src/`):** Zero GPL or `devel5` C code copied. Handles LH-to-RH conjugation `S = diag(1,1,-1)`, `RYXZ` rotation order, `##MULTI` head-insertion reversal, separate PLG scale vs parent transform, declaration-order alias collision binding, `hither10`, `SURFACEDEF`/`SURFACEMAP`, `VRML2`, and `ogre41_COLOR.DOC` 16-bit palette decoding.
- **Decoupled Simulation (`shared/vr386-vm.js` + `vrml-sim.js`):** Fixed 180 Hz tick math decoupled from rendering, enabling identical animation state across 72/90/120 Hz and single-frame edition swaps.
- **Advanced GLSL Shader Suite (`player/src/visuals/advanced-shaders.js`, `underwater-fx.js`):** 9 custom GLSL shaders respecting Three.js clipping chunks and linear-space tone mapping.
- **CLI Astra (`gpt-6.3-astra`, read-only):**
  - **Consult #1:** [research/Astra_Overnight_Graphics_Design_Review.md](research/Astra_Overnight_Graphics_Design_Review.md) — caught GLTFLoader name sanitization (fixed via `userData.placementId` → `168` SCUBA nodes), Hub mini-preview offset, coplanar double-sided z-fighting, PRISM column orientation/scale, linear-space underwater transmittance, and `ROOM5` wall winding.
  - **Consult #2:** [research/Astra_Final_Visual_QA.md](research/Astra_Final_Visual_QA.md) — scored **8.4/10 (GO for morning desktop demo)**, verified 4 P0 visual passes + hardware scissor Split Lens, caught Keyboard vertical fascia `fwidth()` stripes, Figures toast ellipsis, Room wood relief, SCUBA/OGRE camera framing (all 5 fixed and re-verified right after Consult #2!), and provided 5 verified Tier-A recommendations for Sprint B–D.

---

## 6. Next Sprint & Follow-Up Decisions for Jeffrey

Full roadmap, cleared Tier-A additions (`SCUBA` 4-object Blender Gold remaster, `HANDSM.FIG` 1992 WebXR tracked hand, `PORTICO.FIG`, `slabs.wrl`, Domestic VR Cabinet, `stairwy.wrl` second hub), modern WebGPU/HRTF/boids tech, and Quest 3 Unity 6 LTS plan live in [SPRINT_IMPROVEMENT_PLAN.md](SPRINT_IMPROVEMENT_PLAN.md).

**Decisions to review over coffee:**
1. **Demo order today:** Astra recommends leading with **SCUBA → Split Lens → X-Ray → Monolith → Keyboard → Car → Figures → OGRE/PRISM**, saving **Room** for last until `METALMAN.FIG`'s instance scale / joint-registration fixture lands in Sprint B.
2. **Sprint B priority:** Confirm whether to kick off **SCUBA 4-object Blender Gold remaster** + **1992 `HANDSM.FIG` WebXR hand tracking** first (Astra's #1 & #2 pick) or add **VRML `stairwy.wrl` second hub** first.
3. **Branch merge:** Ready for your review on `feat/overnight-webxr-vertical-slice` whenever you want to merge into `main` or test in Meta Quest 3 Browser.
4. **Tier-A commercial clearance check:** Remember `ASSET_LEDGER.csv` tracks provenance/modification permission, not independent commercial release clearance for future store distribution.
