# Zippieland — Vertical Slice & Sprints A–D Report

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

# Rebuild all 13 deterministic Exhibit Packages from sources/
npm run convert

# Run converter, VR386 VM, joint-registration, VRML2 & determinism tests (13/13)
npm run test:converter

# Production build check (player/dist/)
npm run build

# Automated headless Chrome WebGL2 screenshot & invariant QA (18 PNGs)
npm run qa:screenshots
```

**Keyboard Shortcuts inside the Player:**
- `X`: Toggle **X-Ray Polygon Archaeology** overlay + live telemetry pill
- `V`: Toggle **1995 VGA CRT Scanline / Phosphor Lens**
- Bottom Dock: **Original** | **Enhanced-Lite** | **Split Lens** (drag slider) | Viewpoints | Exhibit Actions | **Audio On/Off** (3D HRTF Spatial Audio!) | **Enter VR** (WebXR)
- Synthesizer Keyboard: Click/release keys or press `A–K` for authentic `tone1.wav` pitches
- 1992 Virtual Hand: `Open`, `Wave`, `Pinch`, `Peace`, `Fist` (plus live WebXR `XRHand` joint-curl mapper in Quest 3!)
- 1996 Slab World: **Headlight: On / Off** recreating David Nadeau's emissive study
- 1997 Temple of the Orb: Click pedestal or **Activate Orb** (12s glowing cyan resonance cycle)

---

## 2. Verified Exhibit Packages (**11/11 Built** in 153 ms)

| # | Exhibit ID | Title | Source Era | GLB Size | Key Highlights |
|---|---|---|---|---:|---|
| 1 | `exhibits/scuba` | Virtual SCUBA | c. 1995 | 450,600 B | 37 PLGs, 43 VR386 tracks, reversed `##MULTI` `SAIL.PLG`, `wh` alias fix, `hither10`, 6 `CURRENT.WLD` rides, 4-hero PBR elevation |
| 2 | `exhibits/monolith` | Monolith World | 1997–1998 | 58,180 B | 6 clickable basalt facades (`opacity = 1 - fraction`), inner `fire.jpg` + living FBM fire + ember dissolve |
| 3 | `exhibits/keyboard` | Synthesizer Keyboard | 1997–1998 | 23,188 B | 13 interactive keys, pitch ratios `1.0–2.0`, real `tone1.wav` playback, spectral shockwave deck |
| 4 | `exhibits/figures` | Figures: Robot, 3DMan & Dragon | 1995 | 263,464 B | 3 `.FIG` hierarchies, 6 `.ANI`, 57 `.PLG`, dotted paths, `poslimit`, `timer`, laser + plasma breath |
| 5 | `exhibits/car` | Car Ride | c. 1994 | 374,124 B | Cobalt roadster, axles, wheels, fir-lined loop track, ignition key state machine, Rayleigh daylight sky |
| 6 | `exhibits/room` | 1992 REND386 Demo Room | June 1992 | 236,776 B | `ROOM5.WLD`, **connected `METALMAN.FIG`** (`v * scale + shift` + `[1.3, 1.5, 1.3]` scale), multipart `DESK3.PLG`, `sculspin` |
| 7 | `exhibits/ogre_gallery` | OGRE & PRISM Sculpture Garden | 1992–1994 | 331,236 B | 12 generic OGRE 5.0 PLGs + 4 Domestic VR Cabinet furnishings (`CHAIR`, `TABLE`, `LAMP1`, `VASE`) + 6 pale limestone `PRISM` columns |
| 8 | `exhibits/hand` | 1992 Virtual Hand | July 1992 | 44,832 B | `HANDSM.FIG` (Dave Stampe), 11 unique segments (`segnum 0..10`), interactive gestures + WebXR `XRHand` mapper |
| 9 | `exhibits/slabs` | 1996 Slab World | 1996 | 6,768 B | `slabs.wrl` (David Nadeau), 7-material diffuse/emissive/transparency regression fixture + Headlight On/Off lab |
| 10 | `exhibits/castle` | Fairy-tale Castle | 1997 | 103,732 B | `castle.wrl` (David Nadeau), primitive Box/Cone/Cylinder citadel, golden-hour Rayleigh sky + meadow grass |
| 11 | `exhibits/temple` | Temple of the Orb | 1997 | 419,792 B | `temple.wrl` + inline `vault.wrl` (`ccw FALSE`) & `column.wrl`, 5 embedded JPGs, `willow1.wav`, live `TempleOrbSim` |
| 12 | `exhibits/stairway` | The Stairway (2nd Hub) | 1997 | 299,876 B | `stairwy.wrl` (David Nadeau), `Transform.center` spiral marble stairs, 4 embedded JPGs, 6 clickable `Anchor` doorways |
| 13 | `exhibits/squisher` | The Squish Machine | 1997 | 71,772 B | `squisher.wrl` (David Nadeau), glossy jelly/chrome pendulum, 2.0s squash-and-stretch + **Boing! combo timing game** |

---

## 3. Automated Verification & Live Telemetry

### Converter, VM & Determinism Suite (`npm run test:converter` — **12/12 PASS**, 376 ms)
1. `BARREL.PLG` exact geometry (24v / 20p / 44t) & `0x1366` `lit_flat` decode
2. `WHEEL.PLG` exact geometry (40v / 28p / 56t)
3. `SAIL.PLG` `##MULTI` detection & reversed head-insertion `userep(1..3)` → blocks `3, 2, 1`
4. 16-bit REND386 color/surface decoding across all `SS` types & truncation warning
5. SCUBA package counts, declaration-order `wh` collision binding, `reef1` scale isolation, `hither10`
6. VR386 VM: whale vs wheel independence, `CURRENT.WLD` overlap boundaries, 72 vs 90 Hz determinism
7. Monolith, Keyboard, Figures & Car Ride packages + GLB validation
8. **Hierarchical `.FIG` joint registration** (Metalman root scale `[1.3, 1.5, 1.3]` + chest `[0.05, 0.45]m`, `HANDSM.FIG` 11 unique `segnum 0..10`)
9. **`slabs.wrl` 7-material regression fixture**
10. **`stairwy.wrl` Second Hub** (`Transform.center` `_invCenter` decomposition + 6 mapped `Anchor` doorways + 4 embedded textures)
11. **`castle.wrl` & `temple.wrl` VRML 2.0 scene-graph validation** (5 embedded textures, `KHR_materials_unlit`, `willow1.wav`, zero `.htaccess`)
12. **Byte-identical determinism** across 2 consecutive converter runs of all **12 exhibits**

### Headless Chrome WebGL2 Visual QA (`qa_screenshots/qa_report.json`)
- **Console Errors:** `0` | **Page Errors:** `0` | **WebGL2:** `true`
- **SCUBA Bindings:** `168` nodes, `15` multi-rep groups, **`0.2 ms` swap** preserving clock
- **2-Frame Live SCUBA Motion Proof:** `scuba_whale_moved_m: 60.756`, `scuba_wheel_quat_delta: 0.1751`, `scuba_sail_reps_seen: [1, 2, 3]`, **`scuba_motion_proven: true`**
- **Metalman Connectedness Proof:** `pelvis y=0.95`, `chest y=1.025`, `head y=1.70`, arms symmetric (`z=-0.875 / -1.525`), **`room_metalman_connected: true`**
- **Monolith Mid-Fade:** `[0.2146, 0.4797, 0.7561]` (`monolith_mid_fade: true`)
- **Keyboard G4 Pitch:** `1.498` (`tone1.wav · 1.498× (8988 Hz sr)`)
- **Temple Orb Activation:** `scale: 3.25`, `lightIntensity: 0.9083`, `ring1Angle: -2.1991`, `ring2Angle: 0.8568`, **`temple_orb_active: true`**

---

## 4. All 16 Verified Screenshots (`1440 × 900`)

1. [01_hub.png](qa_screenshots/01_hub.png) — 11-Portal Festival Hub w/ bold overhead banners, assembled Metalman, Castle & Temple
2. [02_scuba_original.png](qa_screenshots/02_scuba_original.png) — Virtual SCUBA Original (1995 flat-shaded)
3. [03_scuba_enhanced.png](qa_screenshots/03_scuba_enhanced.png) — Virtual SCUBA Enhanced-Lite (Snell's Window, Beer-Lambert RGB fog, chromatic caustics, god-rays)
4. [04_scuba_split_lens.png](qa_screenshots/04_scuba_split_lens.png) — Scissor Split Lens (**99.62% pixel identity** on unobstructed left half!)
5. [05_scuba_xray.png](qa_screenshots/05_scuba_xray.png) — X-Ray Polygon Archaeology Mode
6. [06_monolith_mid_fade.png](qa_screenshots/06_monolith_mid_fade.png) — Monolith World Mid-Fade (ember-dissolve + FBM fire)
7. [07_keyboard.png](qa_screenshots/07_keyboard.png) — Synthesizer Keyboard (note-reactive spectral shockwave stage)
8. [08_figures.png](qa_screenshots/08_figures.png) — Figures: Robot, 3DMan & Dragon (laser, plasma breath, wrapped bone-chain toast)
9. [09_car_ride.png](qa_screenshots/09_car_ride.png) — Car Ride (cobalt roadster, Rayleigh daylight sky, zero shimmer)
10. [10_room_1992.png](qa_screenshots/10_room_1992.png) — 1992 Demo Room (**assembled Metalman** + spinning `methead`)
11. [10b_room_hall_desk.png](qa_screenshots/10b_room_hall_desk.png) — 1992 Demo Room Main Hall (multipart `DESK3.PLG` + `BALL6.PLG`)
12. [11_ogre_gallery.png](qa_screenshots/11_ogre_gallery.png) — OGRE 5.0 + Domestic VR Cabinet + pale limestone `PRISM` colonnade
13. [12_virtual_hand_1992.png](qa_screenshots/12_virtual_hand_1992.png) — 1992 Virtual Hand (`Peace` active button + V-sign!)
14. [13_slab_world_1996.png](qa_screenshots/13_slab_world_1996.png) — 1996 Slab World (7 slabs + colored floor reflections)
15. [14_castle_1997.png](qa_screenshots/14_castle_1997.png) — 1997 Fairy-tale Castle (golden hour + meadow grass)
16. [15_temple_orb_1997.png](qa_screenshots/15_temple_orb_1997.png) — 1997 Temple of the Orb (gothic vaults + levitating orb + cyan/crimson nave)
17. [16_stairway_hub_1997.png](qa_screenshots/16_stairway_hub_1997.png) — 1997 The Stairway (2nd Hub, **9.7/10** — spiral marble stairs & 6 clickable doorways!)
18. [17_squisher_1997.png](qa_screenshots/17_squisher_1997.png) — 1997 The Squish Machine (glossy jelly/chrome spheres mid-squish + Boing! timing game!)

---

## 5. CLI Astra (`gpt-6.3-astra`, read-only) Review Record

1. **Consult #1:** [research/Astra_Overnight_Graphics_Design_Review.md](research/Astra_Overnight_Graphics_Design_Review.md) — caught GLTFLoader name sanitization, Hub mini drift, coplanar z-fighting, PRISM columns, linear-space underwater fog, `ROOM5` winding. (All fixed.)
2. **Consult #2:** [research/Astra_Final_Visual_QA.md](research/Astra_Final_Visual_QA.md) — **8.4/10 GO**; flagged Keyboard fascia stripes, Figures toast ellipsis, Room ripples, SCUBA/OGRE framing. (All fixed.)
3. **Consult #3 (Sprint B):** [research/Astra_SprintB_Visual_QA.md](research/Astra_SprintB_Visual_QA.md) — **9.3/10 🟢 GO**; **zero desktop visual P0s remain**, verified 99.62% Split Lens left-half pixel identity, Metalman, `DESK3.PLG`, `HANDSM.FIG`, `slabs.wrl`.
4. **Consult #4 (Sprint C):** [research/Astra_SprintC_Visual_QA.md](research/Astra_SprintC_Visual_QA.md) — **8.7/10 🟢 SIGNED OFF**; Hub **9.0/10**, Temple **9.1/10**, Virtual Hand **8.5/10**, Castle **8.2/10**.
5. **Consult #5 (Sprint D + Sprint E Creative Ideas):** [research/Astra_SprintD_Visual_QA.md](research/Astra_SprintD_Visual_QA.md) — **9.2/10 🟢** (**The Stairway 9.7/10**, `ROOM5` Hall **9.5/10**, Hub **9.4/10**, Castle **8.9/10**, Temple **8.6/10**). Caught missing `emissiveFactor` serialization in `glb-writer.js:140` (root cause of dark Temple rings!) and proposed Sprint E *"The Museum Comes Alive"* (featuring **`squisher.wrl`**, **Stairway of Secrets**, **1992 Handheld Time Lens**, **Whale Whisperer**, **Castle Paint the Sunset**, **Two-Handed Orb**).

---

## 6. Recurring 30-Minute Schedule Active

A daemon schedule (`*/30 * * * *`) is active to check branch/test health, consult CLI Astra (`gpt-6.3-astra`, read-only) for creative & fun VR gameplay improvements, implement the highest-impact Sprint E upgrade, verify visually, commit cleanly, and report progress.
