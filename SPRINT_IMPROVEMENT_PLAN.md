# Zippieland — Sprint Improvement Plan (Sprints A–G)

**Branch:** `feat/overnight-webxr-vertical-slice`  
**Status:** **Sprints A–E3, F1, G0–G3 & Sprints 11–45 COMPLETE — ALL 13/13 EXHIBITS + MUSEUM-WIDE JOURNEY DONE!** (13 cleared Tier-A exhibits, each with its own signature Enhanced remembrance showcase + **Gap Sanctuary Wing 1+2 Cathedral** + **Hub Meshy Commissions, 4-Stamp Living Passport, Maestro's Constellation, Curator's Duet, Portal Orchestra, Portal Conductor, Living Score, Symphony of Thirty, Eternal Encore & Living Miniature Journey Crown**, 13/13 automated tests, **87 verified screenshots**, **85/85 QA assertions**, **8/8 pinned archival SHA-256 PNGs**, `0` console/page errors, **Dual Read-Only QA: Claude Sonnet 5 `GO 9.4/10` + Codex Astra #45b `GO 9.6/10`** — **`10/10` Archival Purity × 21 (`210/210`!)**, **`371 / 3,000 cr`**).  
**Hard Constraints:** Original / Enhanced-Lite / Gold modes remain strictly zero-AI archival preservation; commissioned Meshy reliquaries live strictly under `commissions/museum-in-the-gap/` clearly labeled `CONTEMPORARY INSTALLATION · ORIGINAL ARTIFACTS`; NEVER modify `sources/` or `credits/`; NEVER pull `sources/archival_unaltered_only/` (`kingme`, `chess`) or uncleared Tier-B worlds.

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

### ✅ Sprint E3 (Current Commit — 20 screenshots, Astra Consult #7: **8.8/10 🟢 GO for Sprint F**)
- **P0 — Source Emissive Fidelity:** Preserved `origMat.emissive`/`emissiveIntensity` in `edition-binder.js` (`temple_orig_ring_emissives: [[0,0.3,0.8]×4]`); removed decorative emission from Original Squishee (`squisher_orig_emissive_zero: true`).
- **P0 — Squisher Single-Hit Gate:** Enforced 1 scored `attemptBoing()` per cycle (`["perfect", "locked"]`, score stays `100`).
- **P1 — Time Lens 1:1 Parity & Bezel Polish:** Transparent sky linear RT + exact Three.js ACES/sRGB GLSL (`[0,0,156]` vs `[0,0,156]`, **9.4/10!**) + saturated cyan→gold bezel + state restore on toggle.
- **P1 — True Electric Aurora Sky Shader:** Midnight indigo `#050A21`, two undulating emerald/cyan/violet northern-lights curtains, twinkling procedural stars, cooler moon disc, horizon fog (**6.7 → 8.1/10, +1.4!**).
- **P1 — Discovery Passport Restore + Stairway of Secrets:** Restores `zippieland_passport` & `zippieland_stamps` from `localStorage` across reload (`8` restored), 6 floating Seal crowns above doorways, `ALL 6 SEALS AWAKENED` banner & cascading aurora (`celebration: 0.9832`, **8.3/10**).
- **P1 — SCUBA Whale Whisperer:** Gaze 2s / click whale → 3D spatial pulse, `whaleSonarRing`, caustic shimmer & `whale_whisperer` stamp.
- **P1 — WebXR Controller Access:** 5th `Action` button on left wrist HUD (`xr-rig.js`) wired to `triggerPrimaryExhibitAction()`.
- **P2 — Squish Machine Polish:** Pulled `Squish Front` back to `z=11.2`, unclipped arcade stage, radial plum-indigo dome, 3 tracking ball shadows, reactive neon stage ring, and floating `SCORE 100 · 1× COMBO` timing board (**8.4 → 8.9/10!**).
- **Temple Orb Halo & Balance:** Restrained cyan additive halo sprite + ~15% calmer orb light (`28 → 23.5`, **9.1 → 9.3/10!**).

### ✅ Sprint F1 + G0 (Current Commit — 21 screenshots, Astra Consult #8: **9.0/10 🟢 GO for Sprint G1**)
- **P0 Gates Closed:** Whale Whisperer central 3s cooldown (`[true, false, false]`), museum-wide Time Lens Original bg/exposure parity (`scuba [0,0,156]`, `castle [22,45,94]`, `squisher [0,0,0]`), true WebXR `inputSource.handedness` + world-space headset gaze/probe.
- **Controller-Mounted WebXR Time Lens:** Left-controller 3D cyan→gold bezel ring + standalone stereo stencil aperture mask scene (`xr-rig.js` + `edition-binder.js`).
- **Temple Orb Resonance Ritual:** Dual-controller aim+spread / `Hold R` ritual awakening nave illumination & awarding persistent `orb_keeper` stamp (**9.4/10!**).
- **Living Passport Hub:** High-DPI `1024×240` portal banners w/ era/author/`✓ DISCOVERED` pills, emerald discovered rings & floating overview banner (**8.6/10**).
- **Visual Polish:** Stairway translucent radial seal crowns + calmer sky (**9.0/10!**), Squisher exact `Sphere` `Ball` shadows + stale judgement clear + larger scoreboard (**9.1/10!**), Castle crisp moon + doorway amber glow + grazing light (**8.8/10!**), SCUBA Time Lens **9.6/10!**.
- **G0 — The Museum in the Gap Chamber & Reference Line (`0` Meshy credits):** Live sanctuary inside the 100 mm gap of `ROOM5.WLD` cradling untouched `METHEAD.PLG` (26 tris), `HANDSM.FIG` (1992), & `temple.wrl` `OrbAll` (1997) (**8.5/10** graybox) + deterministic `1024×1024` Stage 1 studio reference turntables (`tools/assembly/render_reference.py`) + `tools/assembly/credit-ledger.jsonl`.

### ✅ Sprint G1 + G2 — First Crown A/B Shootout, Live Reliquary & FREE Tatami PBR (Astra #9: **9.2/10 close-up / 8.9/10 overall · 🟢 GO for #2 & #3**)
- **G1 Concept A/B Lab (`8 cr`):** Built-in Nano Banana **`1A` Porcelain Ascension (0 cr)** beat `2A` (91, 4 cr), `2B` (89, 4 cr), and `1B` (79, 0 cr) with **96/100** (`crown_1A_builtin_porcelain.png`).
- **G2 Geometry A/B Shootout (`30 cr`):** Locked `1A` fed identically to `meshy-7.5` (20 cr, 24,000t, 1.14 MB, **91/100**) vs **`meshy-t3-preview` quad** (10 cr, 15,066t, 835 KB, **96/100 WINNER!**). Both achieved **40/40** open unsealed aperture; T3 won with 37.2% fewer tris, 27% smaller file, sharper facets, and 50% lower cost!
- **G2 PBR Texturing (`10 cr`):** Winning T3 mesh textured via **`meshy-7` 2K PBR** → `commissions/museum-in-the-gap/runtime/crown-methead.glb` (`8.62 MB`, `0.161 m` guaranteed radial aperture clearance around 26-tri `METHEAD.PLG`, `offsetY: 0.24`).
- **FREE Local RTX 5080 ComfyUI Tatami Sanctuary PBR (`0 cr`):** `tools/assembly/run_tatami_pbr.py` generated seamless `1024×1024` honed rose-plum marble maps (`basecolor`, `normal`, `roughness`, `ao`) wired into the sanctuary floor & 3 pedestals + procedural PMREM gallery reflections.
- **Total Pilot Spend:** **`48 / 3,000 cr`** (winning recipe is just **`20 cr`/reliquary** going forward!).

### ✅ Sprint G3 — Complete Museum in the Gap Triptych & *The Breath Between* (Astra #10: **`9.3/10` OVERALL · `9.6/10` COHESION · 🟢 GO**)
- **Concepts (`0 cr` built-in Nano Banana):** `hand_1A_builtin_porcelain.png` (**96/100**) & `eye_1A_builtin_porcelain.png` (**95/100**), both cleared by [astra_triptych_gate.md](commissions/museum-in-the-gap/concepts/astra_triptych_gate.md).
- **Geometry (`20 cr`):** `meshy-t3-preview` quad clay meshes verified 100% open aperture (`hand_oracle_t3_clay.glb`: `14,722`t / `815 KB`; `orbital_eye_t3_clay.glb`: `13,794`t / `769 KB`).
- **2K PBR Texturing (`20 cr`):** `meshy-7` 2K PBR → `hand-oracle.glb` (`8.58 MB`, `mount: 1.15 / +0.26`) & `orbital-eye.glb` (`8.56 MB`, `mount: 1.46 / 0.0`).
- **Zero-AI Sanctuary Craft (`0 cr`):** ***The Breath Between*** (`RingGeometry` traveling-wave pulse, `1.5s` gaze dwell / click, `6s` sequential reply in cyan/magenta/gold at `78/48/30%` peaks, `8s` cooldown), floating dust motes, and 5 viewpoints (`Sanctuary Vista`, `Hand Oracle`, `First Crown`, `Orbital Eye`, `Look Up`).
- **Total Spend:** **`88 / 3,000 cr`** (`2.9%` of budget!).

### ✅ Sprint 11 — *The Descent into the Gap* (`0` cr, Astra #11: **`9.5/10` OVERALL · `9.8/10` FIRST CROWN · 🟢 GO**)
- Optional `100 mm` cyan-seam **Descent transition curtain** from `ROOM5.WLD` (automatically skipped in WebXR for instant comfort).
- **Smooth `0.9 s` Curatorial Fade Reveal** (`gap_housing_mid_alpha: 0.3333 → 0.0`) leaving bare 1992–1997 artifacts suspended in violet darkness (`20e_gap_archival_revelation.png`, **`9.5/10`**); restoring housings triggers *The Breath Between*.
- **HUD-free Photography Mode** (`P` key + `Photo (P)` dock button).
- Eliminated cropped banner edges across ALL 3 close-ups, exposed Hand Oracle's full raspberry-magenta cuff (**`9.6/10`**), softened peripheral Tatami floor highlights & lifted plinth stone detail (**`9.4/10`**).

### ✅ Sprint 12 — *High Five Across Time* (`0` cr, Astra #12: **`20f`: `9.8/10` · `20`: `9.6/10` · WebXR reward bug FIXED!**)
- Translucent polygonal magenta/cyan holographic echo of untouched July 1992 `HANDSM.FIG` (never mutates original artifact!).
- Custom GLSL expanding double-ring shockwave sweeping across the Tatami floor (`shockwaveRadius: 8.195`), awakening First Crown & Orbital Eye sequentially via *The Breath Between*.
- Suspended `3.5 s` monument inscription: **`1992 ↔ 2026 · 34 YEARS APART. ONE TOUCH.`** (`bannerOpacity: 1`).
- Unified **`onHighFive` reward callback** ensuring **WebXR controller proximity**, click, `T` hotkey, and dock button all fire chime + haptics + persistent **`time_traveler`** (`★ ONE TOUCH`) stamp on the 3-stamp Living Passport Hub (`01_hub.png`, verified by `gap_high_five_proximity_stamped: true`).
- Raised `canopyMoon` (`9.95`) for extra banner clearance (**`20`: `9.6/10`**!).

### ✅ Sprint 13 — *The Hand That Waves Back* (`0` cr, Astra #13: **`9.8/10` emotional arc · `9.7/10` `20g` · `9.3/10` overall · 🟢 GO**)
- Return-visit recognition for visitors holding **`★ ONE TOUCH`** (`time_traveler`) — once per return visit, untouched July 1992 `HANDSM.FIG` sends a faint waving magenta/cyan echo (`waveAngle: 0.2328`), soft single Tatami floor ripple, quiet E5 chime, and **`1992 REMEMBERS YOU. / WELCOME BACK TO THE GAP`** (`3.2 s`).
- Enlarged Living Passport Hub banner (`10.6 × 1.66` at `z = -9.8`) celebrating all 3 stamps (`★ WHALE WHISPERER · ★ ORB KEEPER · ★ ONE TOUCH`).

### ✅ Sprint 14 — *The Whale That Knows You* (`0` cr, Astra #14: **`9.6/10` memory loop · `9.5/10` `03b` · `8.8/10` Hub · 🟢 GO**)
- Once-per-return-visit reciprocal greeting in Virtual SCUBA for **`★ WHALE WHISPERER`** holders (Enhanced-only, Original 100% untouched): distant underwater chime (`146.83 → 220 Hz`), sonar flash, 64 luminous rising cyan bubbles, and floating **`THE OCEAN REMEMBERS YOU. · 1995 · WELCOME BACK BENEATH THE SURFACE`** (`4.2 s`).
- Upgraded Living Passport Hub banner (`12.2 × 1.92` at `z = -8.6`) with dark framed pill badges around all 3 earned stamps (`★ WHALE WHISPERER`, `★ ORB KEEPER`, `★ ONE TOUCH`).

### ✅ Sprint 15 — *The Passport Comes Alive* (`0` cr, Astra #15: **`9.5/10` overall · `9.6/10` `01b` · `9.4/10` Hub · 🟢 GO**)
- Interactive floating commemorative memory cards positioned inside the orbital rings (`y: 10.45, z: -7.2`) with **zero portal or pill occlusion**, curved luminous Bezier tether dropping to the linked portal, pulsing portal fill light, hover / `0.45 s` WebXR gaze dwell, and click fast-travel to SCUBA, Temple, or The Museum in the Gap (`hub_passport_alive_proven: true`).
- Removed redundant bottom toast during SCUBA's returning-visitor greeting (`03b`: **`9.5/10`**!).

### ✅ Sprint 16 — *The Museum Awakens* (`0` cr, Astra #16: **`9.7/10` OVERALL · `9.6/10` `01c` · 🟢 GO**)
- Personalized homecoming sequence upon returning to Hub right after earning a stamp: luminous gold comet spark launches from visited portal up the curved Bezier tether (`0..1.15 s`) → matching pill blooms & memory card unfolds (`1.15..5.15 s`) → orbital rings pulse outward (`ringScale: 1.0441`, `hub_homecoming_proven: true`). Stationary camera & immediately interruptible.
- Upgraded memory-card VR typography (`era: 28px`, `action: 26px`, `quote: 48px`, `title: 44px`).

### ✅ Sprint 17 — *The Museum Dreams* (`0` cr, Astra #17: **`01d` `9.6/10` · COMPLETE 31-SHOT ARC `9.8/10` · 🟢 GO**)
- Autonomous idle Hub reminiscence after `8 s` (`12 s` cadence, softer `0.84` memory card, `0.65` comet spark, `1.018` ring breath, boosted curved tether).
- **All Astra #17 QA findings fixed & verified:** `notifyUserActivity()` wired into `pointermove`, `pointerdown`, `wheel`, and `keydown`; single-stamp & multi-stamp no-repeat enforced (`dream.lastStampId` reset only when earned set clears); verified with real Playwright DOM events (`hub_dream_keydown_interrupted: true`, `hub_dream_pointerdown_interrupted: true`, `hub_dream_no_repeat_multi: true`: `time_traveler` → `orb_keeper`).
- Total Meshy spend unchanged: **`88 / 3,000 cr`** (`97.07%` remaining).

### ✅ Sprint 18 — *The Temple Remembers* 🔮 (`0` cr, Astra #18: **`15b` `9.3/10` · Sacred Memory Trilogy `9.6/10` · 32-shot arc `9.4/10` · 🟢 GO**)
- Once-per-return-visit recognition in `temple` (`temple.wrl`) for **`★ ORB KEEPER`** holders (Enhanced-only, Original orb strictly untouched at `0.01`): sequential cyan ripple & rising collar rings across 12 marble columns (`columnsLit: 10`), orbital rings rotated face-on into a luminous iris (`eyeAlignment: 1.0`), double-beat orb heartbeat (`orbScale: 2.9048`) with spatial chimes, and unoccluded inscription **`THE ORB REMEMBERS YOUR TOUCH. / 1997 · The keeper has returned.`** (`bannerOpacity: 1.0`, `hud.hideToast()` clears stale Shot 15 toast).
- Independently verified by Astra #18: delayed eligibility, interruption by Original/Split/manual activation, no replay after interruption, clean settlement (`settled: true`), re-entry reset, `32` screenshots, `0` errors. Total Meshy spend unchanged: **`88 / 3,000 cr`** (`97.07%` remaining).

### ✅ Sprint 19 — *Hub Meshy Commissions & The Constellation of Memory* (`94 cr`, Astra #19: **`🟢 GO — 9.2/10` · `01e` `9.5/10` · Archival Separation `9.6/10`**)
- **Strict 4-View Clay QA Reroll Honored:** Rejected flat/duplicated `astrolabe_clay_v1_rejected.glb` (`t3-preview`, 10 cr) → rerolled on `meshy-7.5 2k` (`25 cr`, 24,000t) with crisp 3D faceted octagram core + `meshy-7` 2K PBR (`hub-astrolabe-centerpiece.glb`, 10 cr).
- **Rigged & Animated Museum Curator Automaton:** `curator_concept.png` (`4 cr`) → `meshy-7.5` T-pose (`20 cr`, `18,000t`) → `check_rigging` (`1 cr`, `biped`, `riggable: true`) → `meshy-7` 2K PBR (`10 cr`) → Mixamo `rig_model` (`5 cr`, `include_fingers: true`, `2.15 m`) → 3 clips (`Idle`, `Big_Wave_Hello`, `Formal_Bow`, `9 cr`). Fixed `curatorMixer` `'finished'` event guard so `bow` cannot clobber `wave` back to `idle`.
- ***The Constellation of Memory* (`0 cr`):** 3 radiant curved trails + traveling comet flares launching from `scuba`, `hand`, and `temple` into procedural **Whale, Hand & Orb** star motifs linked by golden ley-lines + **`THE MUSEUM REMEMBERS YOU.`** ceremony banner + synchronized Curator bow (`hub_constellation_proven: true`, `hub_constellation_settled: true`, `hub_curator_wave_proven: true`).
- **Cumulative Meshy Spend:** **`182 / 3,000 cr`** (`6.07%` of cap).

### ✅ Sprint 20 — *Gap Sanctuary Architecture Upgrade & Hub Polish* (`93 cr`, Astra #20: **`🟢 GO — 9.2/10` · `20` `9.4/10` · `20h` `9.3/10`**)
- **Strict 4-View Clay QA Reroll Honored:** Rejected sealed RGBA `gap_oculus_clay_v1_rejected.glb` (`t3-preview`, 10 cr) → composited onto solid `#D8DCE2` gray & rerolled cleanly on `meshy-7.5 2k` (`25 cr`, 20,000t, **100% open ring!**) + `meshy-7` 2K PBR (`gap-celestial-oculus.glb`, 10 cr).
- **5 Monumental Ribbed Sanctuary Arches + 3 Sculpted Octagonal Altar Plinths + 2-Step Tatami PBR Ceremonial Dais:** `gap-sanctuary-arch.glb` (`t3-preview` + `meshy-7` 2K PBR), `gap-altar-plinth.glb` (`0 cr` concept + `t3-preview` + `meshy-7` 2K PBR), and gold-trimmed Tatami ceremonial dais (`0 cr`), all inside `sanctuaryArchGroup` fading cleanly to zero in Archival Revelation (`20e`, legacy trim rings hidden, exit sign moved to `z=15.8`, `Sanctuary Vista` pulled back to `z=13.0` framing full Oculus!).
- **Astra #19 Hub Polish:** Added contact shadows beneath Astrolabe & Curator, warm golden back-rim light separating Astrolabe metalwork, larger plaque attribution fonts, and Curator returning cleanly to `'idle'` on settled Constellation ceremony.
- **Cumulative Meshy Spend:** **`275 / 3,000 cr`** (`9.17%` of cap).

### ✅ Sprint 21 — *Wing 2: The Cathedral of Motion & Purity Audit* (`96 cr`, **0 rerolls!**, Astra #21: **`🟢 GO` · `20e` `9.7/10` · Cohesion `9.5/10` · Purity `9.6/10`**)
- **4-for-4 Open-Aperture First Pass (`#D8DCE2` RGB flattened):** `wing2-leviathan.glb` (`WHALE.PLG`, `15,623t`), `wing2-first-body.glb` (`METALMAN.FIG`, `15,421t`), `wing2-sunday-machine.glb` (`CAR.WLD` roadster, `13,187t`), `wing2-heartbeat.glb` (`squisher.wrl` Squishee, `15,322t`), all textured with `meshy-7` 2K PBR inside matching South Apse dais + 5 ribbed arches + 4 octagonal plinths.
- **Astra #20 Preservation Purity Fixes:** Removed `#5ef6ff` emissive override on cloned `OrbAll` rings, lowered/compacted Wing 1 banner (`y=6.08`), and faded ALL contemporary banners, plaques, and colored floor/arch accent lights to zero during Archival Revelation (`20e`: **`9.7/10`!**).
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap).

### ✅ Sprint 22 — *Bring the Cathedral to Life* (`0` Meshy credits, Astra #22/#22b: **`🟢 GO` · `20e` `9.8/10` · `20l` `9.7/10` · `20i` `9.6/10` · `20j` `9.5/10` · `20k` `9.4/10` · Motion & Craft `9.6/10` · Purity `9.8/10`**)
- **All 4 Wing 2 Reliquaries Interactive:** Click, 1.5 s gaze dwell (with active-demo guard & gaze/click exit latch), or **Animate Wing 2** tour button triggers 6.0 s historically grounded motion demos, dedicated close-up cameras, spatial chimes, light VR haptics & dynamic provenance banner fading with `housingFade.alpha`: *The Leviathan* (`WHALE.PLG` swim glide + 2 sonar pings), *The First Body* (`METALMAN.FIG` 11-segment walk + salute wave), *The Sunday Machine* (`CAR.WLD#2` dual spinning axles + bounce + warm headlight), *The Heartbeat* (`squisher.wrl` 2.0 s VRML pendulum & diffuse ColorInterpolator cycle, zero emissive override).
- **Astra #21 + #22 Polish & Blocker Fixes:** Reframed `20j`, `measureText()` auto-fit `w2Banner`, enlarged Wing 2 artifacts + Leviathan cyan rim/key lights in `accentPoolLights`, moved `crownGlow` into `accentPoolLights` (`accentLightsMaxIntensity === 0`), chrome-free `setPhotoMode(true, { chromeFree: true })`, brighter `METALMAN.FIG` idle/front yaw, column-clear `20k` camera, and verified **8.5 s continuous-gaze regression** (`4 → 5 → 5`, `latchedKey: "first_body"`).
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 23 — *The Midnight Performance* (`0` Meshy credits, Astra #23: **`🟢 GO` · `20m` `9.5/10` · `20n` `9.2/10` · Choreography & Emotion `9.3/10` · Purity `9.7/10`**)
- Synchronized **`24.0 s` 5-act Wing 2 cathedral symphony** (`Conduct (B)` dock button / `B` hotkey w/ `e.repeat` guard): **Act I** (*Leviathan* swim + dual sonar + cyan dais wave) → **Act II** (*Sunday Machine* headlights + spinning axles + gold wave) → **Act III** (*First Body* march & salute) → **Act IV** (all 4 relics locked to shared `2.0 s` Heartbeat beat, zero emissive override, synchronized *Breath Between* rings, rose-gold shockwave, progress banner) → **Act V** (full archival dissolve `housingAlpha: 0`, `accentLightsMaxIntensity: 0`, synced restore to `1.0`).
- Tightened Gap dock labels so `Enter VR` fits cleanly at `1440 px` and synced active `Wing 2` viewpoint highlight.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 24 — *The Midnight Encore* (`0` Meshy credits, Astra #24: **`🟢 GO` · `20o` `9.6/10` · `20p` `9.4/10` · `01_hub` `9.3/10` · Interactivity & Delight `9.8/10` · Purity `9.9/10`**)
- Interactive **`8.0 s` record (`1–4` keys / Wing 2 click) + `8.0 s` harmonized-in-fifths replay** cathedral orchestra with live colored note-pip timeline banner, per-relic dais ripples, zero emissive override on `squisher.wrl`, persistent 4th Living Passport stamp (**`★ MIDNIGHT MAESTRO`**), balanced 4-pill Hub banner w/ `measureText()` auto-fit, and celebratory Hub Curator bow on return.
- Astra #24 fixes applied: saved/restored `encore.preHousingVisible`, ignored relic clicks during replay, removed duplicate Curator bow in `enterHub()`, and added real DOM `'1'` key Playwright check.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 25 — *The Maestro's Constellation* (`0` Meshy credits, Astra #25: **`🟢 GO` · `01g` `9.5/10` · `01_hub` `9.2/10` · Emotional Arc & Polish `9.7/10` · **Archival Purity `10/10`**!**)
- Persists latest Encore composition in `localStorage` (`zippieland_maestro_song`, max 32 notes) and renders it above the Hub orbital rings as a personal clickable musical-staff constellation (4 tiered relic rows, diamond cores, timestamp-interpolated traveling spark, GPU disposal on rebuild, clickable banner beneath the 4-pill Living Passport, Curator `wave → bow`, spatial chimes harmonized in fifths).
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 26 — *The Curator's Duet* (`0` Meshy credits, Astra #26: **Playfulness `9.8/10` · **Archival Purity `10/10`** · `01h` `9.2/10`**)
- Press **`J`** (Jam — moved off WASD `D` with `phase !== 'idle'` guard!) inside Festival Hub to launch a 3-phase musical conversation keeping the visitor's original persisted constellation untouched (`songImmutable: true`): golden 4-note counterpoint constellation (`wave`) → `5.5 s` live **`1–4`** reply turn (12 non-overlapping slots) → **intertwined finale** weaving 4 Bezier bridge filaments, pulsing orbital rings (`ringScale: 1.047`), enlarged `11.6×1.28` banner, and Curator formal bow.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 27 — *The Portal Orchestra* (`0` Meshy credits, Astra #27 Sign-Off: **`🟢 GO` · Spectacle & Joy `9.5/10` · **Archival Purity `10/10` (3rd straight!)** · `01i` `9.4/10`**)
- Press **`O`** inside Festival Hub (non-repeat guarded, dream-safe) to sweep a glowing additive **`TubeGeometry` ribbon** across all **13 Hub portals** on a **`C4–A5` (`261.63–880 Hz`)** spatial chime scale harmonized in fifths (`wave` `0–8 s` → `curtain_call` `8–12 s` with blazing portal fill lights, `ringScale: 1.0495`, Curator formal bow, C-major chord, and golden banner) before clean 100% archival restoration (`peakFillIntensity: 1.65`, `allPortalsRestored: true`) and GPU ribbon disposal.
- **Astra #27 fixes applied:** Guarded the bottom-of-`update()` passport fill-light loop with `if (!orchestra.active)` so orchestral pulses render (measured **`peakFillIntensity: 7.812`** > `6.5` assertion), upgraded the connecting ribbon from a 1 px `THREE.Line` to a glowing additive `TubeGeometry`, and verified `C4–A5` (`261.63–880 Hz`) documentation accuracy.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 28 — *The Portal Conductor* (`0` Meshy credits, Astra #28: **`🟢 GO` · `01j` `9.4/10` · Interactivity & Delight `9.8/10` · **Archival Purity `10/10` (4th straight!)**`**)
- Press **`G`** inside Festival Hub (or click/VR-select the **procedural golden conductor's baton** beside the Curator; zero AI meshes) to sweep portals with desktop mouse OR WebXR controller world-space `-Z` rays (`XrRig.getControllerRays()`), with entry-edge debounce + shared `250 ms` per-portal cooldown.
- Records `{id, t}` during **`conducting` (`0–8 s`, cyan `TubeGeometry` trail, Curator `wave`)** → **`curator_reversing` (`8–16 s`, exact LIFO reverse mirrored at `16 - t` with `seq` tie-break, gold `TubeGeometry` trail, `peakFillIntensity: 6.4`, `ringScale: 1.036`, Curator `bow`, `THE CURATOR ANSWERS` → `BRAVO!`)** → clean archival restoration (`1.65`, `trailGeometryCount: 0`, empty-recording recovery, portal-click consumption, 10-cycle GPU disposal).
- **Verified Telemetry:** `portal_conductor_proven: true`, `replayedOrder: ["squisher","castle","scuba","figures","scuba"]`, `replayedTimes: [9.6,11.8,13.2,13.6,15.1]` vs `[9.55,11.75,13.2,13.6,15.1]` (`mirror_ok: true`), `47/47` screenshots, `0` errors.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 29 — *The Living Score* (`0` Meshy credits, Astra #29: **`01j` `9.7/10` · `01k` `9.6/10` · Musical Cohesion `9.5/10` · **Archival Purity `10/10` (5th straight!)**`**)
- Persists each completed Portal Conductor performance (`localStorage` `zippieland_living_score`, aligned `CONDUCTOR_MAX_NOTES = 32` — zero silent note loss!) as a luminous overhead star constellation spaced by rhythm (`y = 9.05..9.77, z = -6.2`, cleanly below orbital rings, auto-hidden when Passport cards focus).
- Press **`F`** in Hub (or click the constellation) to launch a **`5.5 s` gold reverse retrace** with an additive `TubeGeometry` ribbon, matching portal fill pulses (`peakFillIntensity: 5.051`, `ringScale: 1.03`), spatial chimes, gentle WebXR haptics, Curator `bow`, and clean restoration (`trailGeometryCount: 0`, `allPortalsRestored: true`).
- **All 4 Astra #28 + all 5 Astra #29 items resolved & verified:** Baton tip idle sparkle, phase-synced toasts, cooldown-only repeated clicks (`bypassHover: true`), zero-allocation `_rayEntryPool` & phase getters, `F`/`G`/`O` overlap cancellation guards (`cancelled_by_o`), instant visibility restore on cancel, and full `page.reload()` persistence (`reloaded: { visible: true, starCount: 5 }`).
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 30 — *The Symphony of Thirty* (`0` Meshy credits, Milestone #30! Astra #30: **`🟢 GO` · `01l` `9.5/10` · Monumentality & Joy `9.8/10` · Technical Craft `9.2/10` · **Archival Purity `10/10` (6th straight!)**`**)
- Press **`Y`** inside Festival Hub (or raise both VR controllers `> 10 cm` above headset height for `0.6 s` with lower-before-retrigger latch — zero-allocation `XrRig.getConductPoseState()`!).
- Summons **30 instanced golden octahedra beats** around a horizontal halo (`R = 6.5, y = 11.55, z = -2.2`, 90 BPM), **`↑/↓`** or left-hand tempo control (`0.6×–1.8×`), mouse/right-controller portal-sweep queueing harmonized in fifths, full mutual exclusion across all Hub performances, and at **Beat 30** reveals a **procedural 3D Golden Crown** (`(0, 14.5, -2.2)`, 2 gold torus bands, 10 alternating tapered spires, 10 cyan jewels, 5 spire tip flares, Curator `bow`, `peakFillIntensity: 5.042`, `ringScale: 1.0287`), followed by clean teardown (`haloGeometryCount: 0, crownGeometryCount: 0, 1.65`).
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 31 — *The Eternal Encore* (`0` Meshy credits, Astra #31: **`🟢 GO` · `01m` `9.8/10` · `01l` `9.9/10` · **Celebration & Arc `10/10`** · **Archival Purity `10/10` (7th straight!)**`**)
- Persists every completed 30-beat Symphony of Thirty (`localStorage` `zippieland_eternal_encore`) and lets visitors press **`K`** inside Festival Hub to replay their exact 30-portal performance beneath the lowered 3D Golden Crown (`y = 13.85`, `+5%` top headroom) with alternating cyan/gold halo diamonds and a final **`2.8 s` 13-portal salute** (`ringScale: 1.0511`, Curator `bow`).
- **All 3 Astra #30 polish items resolved & verified:** `+5%` Golden Crown headroom (`01l`: **`9.5 → 9.9/10`**), explicit `InstancedMesh.dispose()` on halo teardown, and tempo-label banner cache avoiding redundant Canvas2D uploads per VR frame. Full `page.reload()` persistence (`savedCount: 30`), `K`/`O` mutual exclusion, and 5-cycle cleanup verified across **`50/50`** screenshots!
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 32 — *The Whale's Looking Glass* (`0` Meshy credits, Enhanced SCUBA `c. 1995`, Astra #32: **`🟢 GO` (desktop) · `03c` `9.7/10` · `18` `10/10` (159,030 px identical!) · Magic & Playfulness `9.8/10` · **Archival Purity `10/10` (8th straight!)**`**)
- Press **`G`** or click **`Glass (G)`** inside Enhanced SCUBA to blow an iridescent Fresnel soap-film bubble (`uBubbleMode` reusing `timeLensRT` — zero regression to classic Time Lens!) that drifts to the swimming 1995 `WHALE.PLG`, tracks it dead-center during **`peering`**, pulses a delicate cyan sonar ring + 28 micro-bubbles + `THE WHALE'S LOOKING GLASS · 1995 ↔ 2026` plaque, and nudges back to the visitor!
- Both Astra #31 polish items fixed (`"Press K to replay"` Symphony toast + strict 30-beat validation in `syncEternalEncore` / `triggerEternalEncore`, `partial_rejected: false`). SCUBA dock tightened so `Enter VR` fits cleanly at `1440 px`.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 33 — *The Dragon's Shadow Puppets* (`0` Meshy credits, Enhanced 1995 Figures, Astra #33: **`🟢 GO` · `08b` `9.4/10` · Charm & Puppetry `9.7/10` · **Archival Purity `10/10` (9th straight!)**`**)
- Press **`G`** / click **`Puppets (G)`** (or raise both VR controllers `> 10 cm` above head for `0.6 s`) inside **1995 Figures**: articulated Dragon wings (`dgn.lw1`/`dgn.rw1`), lift (`dgn.bode`), jaw (`dgn.jaw`), and Robot arm (`rob.rarm`) layered strictly on top of Enhanced nodes (`origNodes` untouched!). Full **`awakening → sneezing (24 polygonal fireflies!) → catching → offering (haptic heartbeat + hero halo + banner) → idle`** lifecycle with clean GPU disposal.
- Both Astra #32 polish items resolved (`Whale ★` / `Call: N/3` dock label persistence & strict `=== 30` validation rejecting overlength Eternal Encore arrays, `overlength_rejected: false`).
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 34 — *1994 Car Ride: "The Wind Remembers"* (`0` Meshy credits, Enhanced Car Ride `c. 1994`, Astra #34: **`🟢 GO` · `09b` `9.5/10` · Craft & Motion `9.6/10` · Overall `9.7/10` · **Archival Purity `10/10` (10th straight!)**`**)
- Press **`G`** / click **`Wind (G)`** inside Enhanced **1994 Car Ride** (shortened `Start Ignition Key` → `Ignition`, `Enter VR` right edge `1239.09 px ≤ 1438 px`). Verified true `CAR.WLD#2` local axes (`-X` forward, `+Z` driver side, `+Y` up): bold translucent cyan polygonal wind ribbon (`TubeGeometry`, `r = 0.24`, `NormalBlending`) sweeps alongside the roadster flank, folding into a forward-pointing origami **Paper Airplane** (`rotateY(-Math.PI/2)`, cyan crease lines, tail spark, `scale 2.15`) racing above the cockpit (`y = 5.65 ± 0.45`) and swooping gently onto the dashboard (`x = 0.6, y = 3.85, z = 0.8`, eased pitch/roll/scale, `THE WIND REMEMBERS` banner, `disposeCarWind()` GPU cleanup, Original & Split Lens rejected).
- **All 4 Astra #33 polish items verified:** strict `=== 30` `loadPassport()` without `.slice(0, 30)`, smooth `heroCatchStart`/`heroLastPos` firefly handoff, effective `fireflyCount` (`fireflyGroup?.visible`), and explicit `catching` QA assertion.
- **Verified Telemetry:** `car_wind_proven: true`, `planeInFrustum: true` in `09b_car_wind_airplane.png` (true 3/4 driver-side profile!), `origUntouched: true`, `car_vr_right_px: 1239.09`, `53/53` screenshots, `0` console/page errors.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Milestone Sprint 35 — *1997 Monolith: "The Monolith Blinks"* (`0` Meshy credits, Enhanced Monolith `1997`, Astra #35: **`🟢 GO` · `06b` `9.6/10` · `06c` `9.9/10` · `09c` `9.4/10` · Craft `9.6/10` · Overall `9.7/10` · **Archival Purity `10/10` (11th straight!)**`**)
- Press **`G`** / click **`Blink (G)`** (or raise both VR controllers `> 10 cm` for `0.6 s`; dock tightened to `Wake Slabs | Reset | Blink (G)`, `Enter VR` right edge `1269.40 px ≤ 1438 px`). 35 irregular beveled obsidian-cyan Fresnel mirrors (`ExtrudeGeometry` quads/pentagons, `#101B30 → #AD83FF → #E8F6FF`, `#45F6FF` rims) launch from all 6 monolith origins (`6+6+6+6+6+5`) into 3 concentric staggered arcs (`9+12+14`), carry `0–680 ms` delayed hand echoes from a 48-entry circular pose buffer (or sweeping desktop wave w/ 3 fading afterimages), and converge (`maxConvergenceError: 0`, auto or VR palms-within-18 cm gesture!) into a **bold procedural 7-segment `'35'` glyph (`18` + `17` = `35` facets, zero font textures, `allGlyphInFrustum: true`!)** with synchronized double-tap haptic heartbeat (`heartbeatCount: 2`) and crystal spatial chord, followed by idempotent GPU disposal (`geometryCount: 0, poseHistoryLength: 0`, 10-cycle stress clean, Original/Split/Time Lens rejected!).
- **All 3 Astra #34 Car Ride polish items verified & accepted (`3/3`):** matched `(0, -0.16) → (0, 0)` racing→landing handoff, brighter `#ffffff` / `0.30` paper airplane, and `09c_car_wind_landing.png` touchdown close-up (`planeVisible && planeInFrustum`).
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 36 — *1997 Keyboard: "The Keys Remember"* (`0` Meshy credits, Enhanced Keyboard `1997–1998`, Astra #36/#36c: **`🟢 GO` · `07b/07c` `9.9/10` · `07d` `9.3/10` · `07e` `9.7/10` · `09c` `9.5/10` · Craft & Audio Safety `9.8/10` · Overall `9.7/10` · **Archival Purity `10/10` (12th straight!)**`**)
- Press **`Shift+G`** / click **`Keys (⇧G)`** (intercepted before `byHotkey` so plain **`G`** keeps playing **`G4 @ 1.498×`**! Dock tightened to `Octave | Keys (⇧G)`, `Enter VR` right edge `1230.34 px ≤ 1438 px`). Every played key releases **6 beveled procedural piano-key prisms** (shared geometry disposed once) ascending into a **`6×6 = 36` prism constellation** (`#2CF0FF → #976BFF`). After 6 presses, replays the exact recorded melody & rhythm through `KeyboardSim` (muted-safe, champagne-gold bottom-to-top `180 ms` ripple synced to physical key & waveform, toast cleared on fold), then reverse-cascades back into the keys like a closing music box!
- **All lifecycle & Astra #35 follow-ups verified:** `voiceGen` async audio cancellation counter + `stopAllVoices()` in `clearExhibit()`, global `XrRig.getConductPoseState()` controller visibility guard (`leftController.visible && rightController.visible`), stale Monolith toast cleared in `clearExhibit()`, Car Ride `8.65 s` final dashboard hold (`09c`), single `echoTex` disposal skipping shared Sprite geo, tracked+visible controllers for Monolith palm-close.
- **Verified Telemetry:** `keyboard_memory_proven: true`, `rhythm_ok: true`, `36/36` unique prisms, `allPrismsInFrustum: true`, `orig_rejected/split_rejected/tl_rejected: false`, 10-cycle stress `geometryCount: 0`, `60/60` screenshots, `0` console/page errors.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 37 — *1997 Squisher: "The Moment Before Impact"* (`0` Meshy credits, Enhanced Squish Machine `1997`, Astra #37: **`🟢 GO` · `17b` `9.8/10` · `17c` `9.9/10` · `17d` `9.6/10` · Craft & Timing `9.8/10` · **Overall `9.8/10`** · **Archival Purity `10/10` (13th straight!)**`**)
- Triggered automatically on freshly returned **`Perfect Boing!`** hit (OR manually via **`G` / `Freeze (G)`** bypassing scoring! Dock tightened to `Boing! | Freeze (G)`, `Enter VR` right edge `1206.33 px ≤ 1438 px`). Exact **`14 + 14 + 9 = 37`** analytic Fresnel glass Marey chronophotograph silhouettes (`3` shared geometries disposed once): ice-cyan `#56E9FF` approach, ultraviolet `#AC91FF` rebound with hairline radial pivot stems, rose `#FF70BC` → champagne `#FFE49B` peak compression, collapsing on exact **`T = 2n+1`** cycle peak (`lastConvergencePhaseError: 0.0441 ≤ 0.08`) with a single `1320 Hz` chime & haptic tap!
- **Verified Telemetry & Follow-ups:** `squisher_freeze_proven: true` (Original/Split/Time Lens/X-Ray rejected, `minProjectedSepPx: 12.68`, good/miss/locked produce none, manual `G` preserves score/combo & cancels silently, 10-cycle stress `geometryCount: 0`, `origUntouched: true`), **Sprint 36 `intervals_ok: true`** (5 adjacent intervals max error `0.10 s ≤ 0.14 s`), **`01l` post-reload `curatorLoaded` wait fix** (`symphony_of_thirty_proven: true`), `63/63` screenshots, `0` console/page errors.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 38 — *1997 Stairway: "The Six Doors Remember"* (`0` Meshy credits, Enhanced Stairway `1997`, Astra #38: **`🟢 GO` · `16b` `9.8/10` · `16c` `9.6/10` · `16d` `9.9/10` · `17c/17d` `9.9/10` · Craft & Architecture `9.9/10` · **Overall `9.8/10`** · **Archival Purity `10/10` (14th straight!)**`**)
- Press **`G`** / click **`Doors (G)`** / XR wrist **`Action`** (dock tightened to `Seals 6/6 | Doors (G)`, `Enter VR` right edge `1271.99 px ≤ 1438 px`). Uses read-only cached GLB tread centers & door Box3s (`edition-binder.js`) to launch **6 destination-colored jewel-bright footprint trails** (`42` unique `Stair` treads, `57` impressions, persistent `88%` afterglow + rising sparkle beacons) across the branching marble flights.
- **24 lateral passport-stamp constellation slots** flank the unanimated Seal centers (`0/24` hollow silver silhouettes at 0 stamps in `16c`; `24/0` glowing whale-fluke/orbital-ring/hand/conductor-star glyphs in `16d`), finishing with **two synchronized `2.4 s` harmonic breaths (`b = 1.0`)** across all 6 doorway outlines without touching Seals, `uCelebration`, or `discoveredWorlds`!
- **All 3 Astra #37 Squisher polish items accepted (`3/3`) + stale Time Lens toast cleared:** `Pendulum Angle`/`Squish Front` dock highlights (`17c`/`17d`), brighter collapse trailing rims (`0.78 * alphaMul^0.70`), `squisher_orig_emissive_zero_during_suspension: true`, and `hud.hideToast()` on `setTimeLens(false)`.
- **Verified Telemetry:** `stairway_memory_proven: true` (Original/Split/Time Lens/X-Ray rejected, `2,277` resources single-disposed, `anchors_after: 6`, `origUntouched: true`), `66/66` screenshots, `0` console/page errors.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 39 — *1996 Slab World: "The Seven Ways Light Remembers"* (`0` Meshy credits, Enhanced Slab World `1996`, Astra #39: **`🟢 GO` · `13b` `9.6/10` · `13c` `9.7/10` · `13d` `9.9/10` · `16b/16c` `9.8/10` · Craft & Disposal Safety `9.8/10` · **Overall `9.8/10`** · **Archival Purity `10/10` (15th straight!)**`**)
- Press **`G`** / click **`Light (G)`** / VR two-controller aim+spread `0.6 s` hold (keeping XR wrist `Action` for Headlight; `Enter VR` right edge `1223.86 px ≤ 1438 px`). Sweeps a sleek white `TubeGeometry` ribbon + glowing leading spark across all **7 verified VRML material studies** (`slab_white`, `slab_red`, `slab_green`, `slab_blue`, `slab_yellow`, `slab_cyan`, `slab_magenta`), firing exact per-material optical reactions (`3` additive emissive floor pools, `3` tinted transmitted exit strips, `2` procedural floor shadows), dissolving the ribbon cleanly as **7 jewel-colored Bezier return filaments** arc into an enlarged floating triangular wireframe prism at `(0.7, 5.5, 1.0)`, and crowning the study with a **feathered vertical alpha-gradient prism unity beam** dissolving seamlessly into the sky!
- **All 3 Astra #38 Stairway follow-ups + XR hardening:** Hollow silver star stroke widened `4 → 5.5 px`, Sky Panorama banner lowered `y: 5.25 → 5.08`, exact ordered Anchor `targetExhibitId` verification before & after (`['temple','ogre_gallery','castle','monolith','slabs','figures']`), and `XrRig.getTwoHandedAimState()` hardened with `userData.inputSource` + `visible` guards.
- **Verified Telemetry:** `slab_light_memory_proven: true` (Original/Split/Time Lens/X-Ray rejected, exact ordered `7` arrivals, `3` emissive / `3` transparent reactions, `7` return filaments, `unityVisible: true`, Headlight toggle verified `false → true`, Astra independently verified `19` geos / `36` mats / `4` texs single-disposed across 12 cycles, `origUntouched: true`), `69/69` screenshots, `0` console/page errors.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Milestone Sprint 40 — *1992 Virtual Hand: "The First Touch"* (`0` Meshy credits, Enhanced 1992 Virtual Hand, Astra #40c: **`🟢 GO` · `12b` `9.8/10` · `12c` `9.9/10` · `12d` `9.5/10` · `13c/13d` Slab Carryover `9.9/10` · Craft & Safety `9.9/10` · **Overall `9.8/10`** · **Archival Purity `10/10` (16th straight!)**`**)
- Press **`G`**, click **`Touch (G)`** (`btn-first-touch`), or pinch-then-open a tracked Quest 3 **`XRHand`** (dock Hand-only compact padding: Enhanced `1243.51 px`, Split `1290.01 px`, `scrollW === clientW`). Uses modular `player/src/visuals/first-touch.js` + temporary `VirtualHandSim` (`firstTouch.sim`) strictly inside `enhancedExtrasGroup` — **`state.handSim`, `origNodes`, `xrayNodes`, and `12_virtual_hand_1992.png` (`174,854 B`) stay 100% pure!**
- **Choreography:** 5 luminous fingertip ribbons (`40` samples, exact `Box3` distal tips, `maxTrailHeadError: 0`) → calibrated `0.285 m` **Pinch Universe** (`3` rings, `2` wireframe polyhedra, `24` stars, gold satellite, `pinchMidErr: 0`) → **6 miniature museum landmarks** (`whale`, `monolith`, `prism`, `stairway`, `keyboard`, `castle`, all `inView: true`, `minCenterSepPx: 219.5`, pink keyboard cleanly clear of thumb) → **welded 11-segment 1992 hand silhouette echo** w/ tip-to-wrist shader fade!
- **All 3 Astra #39 Slab World carryover fixes verified (`slab_carryover_proven: true`, `9.9/10`):** timed contact waypoints (`0.0 m` error across all 7 contacts, Cyan shadow & Magenta emissive explicitly gated), ribbon/spark dissolved before `13c`, base-anchored unity beam (`0.0 m` error across `7.45/7.60/7.80 s`), and float guard `dtA >= -1e-6`.
- **All 3 Astra #40 blockers closed (`40A` post-trigger XR pinch latch & tracking-loss reset, `40B` byte-identical `12_virtual_hand_1992.png`, `40C` full-`dt` `state.handSim` Wave isolation `0.0` at 20/30/60 FPS)** — `72/72` PNGs, `0` console/page errors, `13/13` converter tests (`423 ms`), zero leaks across 10 mixed cycles (`2598/88`).
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 41 — *1997 Fairy-tale Castle: "The Kingdom Draws Itself"* (`0` Meshy credits, Enhanced Castle `1997`, Astra #41b: **`🟢 GO` · `14b` `9.8/10` · `14c` `9.8/10` · `14d` `9.9/10` · First Touch & `12d` `9.8/10` · Craft & Safety `9.8/10` · **Overall `9.8/10`** · **Archival Purity `10/10` (17th straight!)**`**)
- Press **`G`**, click **`Draw (G)`** (`btn-castle-draw`), or hold both tracked VR controllers aimed & separated (`> 0.42 m`, `0.65 s`, gated by `isCastleDrawEligible()`; dock Enhanced `1240.27 px`, Split `1286.77 px`, `scrollW === clientW` across all 4 sky labels). Modular `player/src/visuals/castle-awakens.js` classifies all **34 GLB meshes (`13/11/7/3`)** via radial vertex spread and runs **5 architectural phases (`14.4 s`)**: **Survey** (`r=84` 72-tick gold compass, 4 foundations, zero premature windows) → **Masonry** (`140` derived vertical courses + `4` doorway-skipped gatehouse courses) → **Coronation** (`11` paired gold/cyan helical spirals, `9` smaller roofs ignited at `8.10 s`, tallest keep climbing to `[-15, 238.4, -205]`) → **Kingdom** (`11` fluttering swallowtail pennants, **`73` exact outward-clear windows**, **`72 m` drawbridge** `Z = -144.60 → -72.60`) → **Golden hour** dissolve committing persistent multi-scale meadow noise & SDF contact shadows!
- **All Astra #41 blockers & polishes closed + all 3 Astra #40c First Touch polishes:** XR eligibility gate + tracking-loss reset, explicit `InstancedMesh.dispose()` (`10/10` single-disposes), `raycaster.far = 250` (`73` exact windows), zero premature Survey windows, derived `masonryCourses`, First Touch `0.46` halo / reused `lineDistance` buffer / rendered intermediate stress frames (`Castle 2689/92`, `First Touch 2645/89`), and `12`/`14`/`19` baselines byte-identical (`75/75` PNGs, `13/13` tests, `0` errors).
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 42 — *1997 Temple of the Orb: "The Cathedral of Light"* (`0` Meshy credits, Enhanced Temple `1997`, Astra #42b: **`🟢 GO` · `15c` `9.8/10` · `15d` `9.9/10` · `15e` `9.7/10` · `TempleRingRims` `9.9/10` · Craft & Disposal Safety `9.9/10` · **Overall `9.8/10`** · **Archival Purity `10/10` (18th straight!)**`**)
- Press **`G`**, click **`Light (G)`** (`btn-temple-light`) inside David R. Nadeau's 108-mesh sanctuary (dock Enhanced `1249.29 px`, Split `1295.79 px`, `scrollW === clientW`, unstamped Ritual shortened to `Ritual (R)`). Modular `player/src/visuals/cathedral-of-light.js` choreographs a **12.0 s silent 5-phase awakening (`chimes_delta: 0`)**: **Invocation** (golden spark & pedestal filament) → **Resonance** (`15c`: exact `[3.02, 2.3, 1.58, 0.86]` wavefronts) → **Procession** (`[2,4,4,2]` columns climbing north) → **Vault** (`15d`: `20` ribs / `20` diag seams / `5` apex jewels) → **Benediction** (`15e`: `192` seeded dust motes).
- **Persistent Enhanced-only `TempleRingRims`:** 4 torus outlines synced to `RingSet1`/`RingSet2` via `updateWorldMatrix(true, false)` (zero lag — `0.000000000 m` pos/quat error, `3.11e-15` max matrix error across 30/60/90 FPS), active only during ordinary Enhanced Orb activation (`rim_active_count: 4`, `rim_during_welcome: 0`).
- **Both Astra #42 blockers closed & verified in Node + Astra #42b:** (1) `updateWorldMatrix(true, false)` eliminating 8.75/17.48 mm lag, (2) strict `bind()` topology guard validating `meshCount === 108`, `columns.length === 12`, exact canonical `[2,4,4,2]` keys, `vaultRots.length === 20`, `vaultBayCount === 5`, `ringMeshes.length === 4`, `maxAnchorErr <= 0.001` (`AUTH`, `RING_LAG`, `VAULT19`, `SHIFTED_COL`, `DRIFTED_COL` all pass!). Plus `castle-awakens.js` `maxAnchorErr = 0` reset moved above `_buildPennants()`. `219/219` transient + `2/2` rim resources single-disposed, 10-cycle rendered stress **`3001/114 === 3001/114`**, all 5 baselines (`12/14/15/15b/19`) byte-identical, **`78/78` PNGs**, `13/13` converter tests (`390.5 ms`), `0` errors.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Sprint 43 — *1992–94 OGRE & PRISM Sculpture Garden: "The Sculptures Remember Their Making"* (`0` Meshy credits, Enhanced OGRE Gallery `1992–1994`, Astra #43: **`🟢 GO` · `11b` `9.8/10` · `11c` `9.9/10` · `11d` `9.7/10` · Carryovers A/B/C `10/10` · `9.8/10` · `10/10` · Craft & Disposal Safety `9.9/10` · **Overall `9.8/10`** · **Archival Purity `10/10` (19th straight!)**`**)
- Press **`G`** / click **`Make (G)`** (`btn-ogre-make`, compact `body.exhibit-ogre_gallery` dock: Enhanced/Active `1244.81 px`, Split `1290.81 px`, `scrollW === clientW`). Modular `player/src/visuals/sculptures-remember.js` validates `63/11,076/3,764`, `16` `#turntable` placements, `39` primitive meshes, **`1,821` distinct positions**, **`4,671` distinct nonzero triangle edges**, **`3,092` palette triangles**, `6` PRISM columns, `1` lintel, and `16` plinths.
- **Silent 12.8 s 5-phase choreography (`chimes_delta: 0`, `maxSyncErr: 0`, `quat_diffs: 0.0` across all 6 timestamps, `16/16` advancing turntables):** **Survey** (`11b`: 6 fluted cyan PRISM outlines, `0.25 m`/`1.0 m` ticks, `0.5 m` portico grid, lintel & ellipse) → **Vertices** (`1,821` amber/ivory points) → **Edges** (`11c`: `4,671` cyan edges + constellation points) → **Faces** (`3,092` recovered REND386 palette facets) → **Exhibition** (`11d`: `16` double sunset-gold plinth rims & soft foot pools, unlocking persistent Enhanced-only courtyard contact shadows hidden in Original/Split/Time Lens/X-Ray).
- **All 3 Astra #42/#42b carryovers verified:** (A) pinned 6-file `ARCHIVAL_SHA256` pre/post check (`11/12/14/15/15b/19`, write paths removed), (B) explicit Temple Ritual interruption & pending-welcome regressions (`temple_regression_proven: true`), (C) real `_disposeOnce()` `WeakSet` guard on both Cathedral (`3,946` disposals, `0` dupes) & SculpturesRemember (`3,308` disposals, `0` dupes; synthetic double-dispose test verified `1/1/1` on both!). GPU memory **`2133/82 === 2133/82`**, **`81/81` PNGs**, `13/13` converter tests (`406.8 ms`), `0` errors.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Milestone Sprint 44 — *1992 REND386 Demo Room: "The Room Remembers Its Inhabitant"* (`0` Meshy credits, **13/13 individual exhibits complete!**, Astra #44b: **`🟢 GO` · `10c` `9.7/10` · `10d` `9.8/10` · `10e` `9.7/10` · Craft & Disposal Safety `9.8/10` · **Overall `9.8/10`** · **Archival Purity `10/10` ×20 (`200/200`!)**`**)
- Press **`G`** / click **`Visit (G)`** (`btn-room-visit`, immediately before **`Enter 100mm Gap ✦`**) / WebXR wrist **`Action`** (`dock Enhanced/Active 1305.95 px`, `Split 1352.45 px`, `scrollW === clientW`). Modular `player/src/visuals/room-remembers.js` validates `215/2,220/740`, `4` apertures, `own42: 6`, `own43: 3`, exact **`0.100 m` gap (`Y = 1.001..1.101`)**, `seamCenter = [4.7, 1.051, -4.1]`, `seamCenterErr: 0`, `59` work meshes, `66` Metalman meshes.
- **Silent 13.2 s 5-phase awakening (`chimes_delta: 0`, `qdiffs: 0.0`, `adv_c6/adv_mh: true`, `mm_unchanged: true`):** **Threshold** (Gallery/passage/4 window apertures) → **Footsteps** (`16` alternating impressions, **64/64 upward-facing `FrontSide` raycast-verified triangles** on `12.20 m` route!) → **Work** (`10c`: `59/59` meshes + projected `VWLOGO` + warm lamp pool + lingering golden footsteps!) → **Presence** (`10d`: `1.13×` golden YZ projection of all `66` Metalman meshes on wall `#24` + floor shadow & spill beside authentic Metalman!) → **Departure** (`10e`: electric cyan `NormalBlending` `100 mm` seam + `96 mm` vertical end marks strictly inside `Y = 1.003..1.099`, `.gap-seam-pulse` on **`Enter 100mm Gap ✦`**, unlocking persistent seam whisper & warm lamp pool).
- **All 3 Astra #43 carryovers + #44 blocker closed:** removed redundant OGRE rendered `syncTransforms()`, synchronous X-Ray polish restore (OGRE & Room), pre-Ritual `resonance` + `rootPresent` & `duplicateDisposals === 0` Temple gates, reversed footstep CCW winding (`0/64 → 64/64` visible from above!). **8/8 pinned `ARCHIVAL_SHA256` digests**, **`84/84` PNGs**, `82/82` QA boolean assertions, `1,008` disposals / `0` dupes, GPU memory **`2634/86 === 2634/86`**, `13/13` converter tests (`387.2 ms`), `0` errors.
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### ✅ Milestone Sprint 45 — *The Museum Remembers Your Journey* (`0` Meshy credits — first museum-wide remembrance! Dual QA: **Sonnet 5 `🟢 GO 9.4/10`** + **Astra #45b `🟢 GO 9.6/10` · Craft `9.7/10` · Archival Purity `10/10` ×21 (`210/210`!)**)
- Press **`R`** or click **`Recollect (R)`** (`btn-hub-recollect`, collision-free in Festival Hub) to assemble **13 selectable miniature source-derived architectural memories** (`14,448` tris, `102` draws, `minCenterSepPx: 48.2`, `minAstrolabeClearanceM: 0.784`) in a perspective-compensated tilted oval crown around the Archival Astrolabe in exact personal discovery order (`01n` partial `5/13`, `01o` complete `13/13` with closed double gold+cyan rim & Curator bow, `01p` hovered provenance caption lowered to `(0, -1.15, 9.2)` clearing bottom miniatures cleanly!).
- **Persistence & Mutual Exclusion:** Separate ordered `zippieland_showcases` hooked into all **13/13 natural showcase completion branches** (zero touch to `zippieland_passport`/`zippieland_stamps`, **independent per-key `localStorage` JSON parsing** verified against corrupted legacy keys!); full two-way mutual exclusion across Orchestra, Conductor, Living Score, Symphony of Thirty, Eternal Encore, Curator's Duet, Maestro's Constellation, and Museum Dreams; suppressed Passport gaze dwell while recollecting; unified per-frame XR multi-controller ray + proximity resolver (`0.30/0.40 m` hysteresis); portal fill reset & `onJourneyStateChange` dock sync; lifetime `WeakSet` `_disposeOnce()` GPU cleanup (50-cycle stress **`792/53 === 792/53`**, `0` dupes, Astra 51-cycle `3,468` disposals / `0` dupes!).
- **All 4 Astra #44 carryovers closed:** Room footstep quad `y = 0.010` (`64/64` upward `FrontSide` ray hits), `dispose()` resets `footstepSamples`/`polishUnlocked`, `4` rendered cyan seam brackets (`384` px), isolated OGRE `setXRay(false)` polish restore (`87/87` PNGs, `85/85` assertions, `8/8` pinned `ARCHIVAL_SHA256`, `13/13` converter tests `380.7 ms`).
- **Dual Read-Only QA:** **Claude Sonnet 5** (`research/Sonnet5_Sprint45_Diff_QA.md`, **`GO 9.4/10`**) caught XR two-controller hover overwrite (P1.1); **Codex Astra #45** (`research/Astra_Sprint45_Journey_QA.md`, `HOLD 9.0/10`) caught P1.1 + Passport gaze dismissal (P1.2) + shared `localStorage` `try/catch` (P1.3). All 3 P1s + 3 P2s fixed, re-verified across 87 PNGs, and formally signed off **`GO 9.6/10`** by **Codex Astra #45b** (`research/Astra_Sprint45b_Journey_QA.md`).
- **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).

### 🔜 Sprint 46 (Optional Resume) — *The Curator Walks Your Journey* (`0` Meshy credits)
- Let the Curator conduct a guided retrospective in personal completion order, animating each miniature briefly with creator, year & source format — plus remaining non-blocking polish from Sonnet 5 & Astra #45b (Keyboard peak hit volume `+5%`, multi-frame earned-badge gaze test, draw-call batching, catalog-derived provenance dates).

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
