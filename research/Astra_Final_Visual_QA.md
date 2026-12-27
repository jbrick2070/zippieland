# Zippieland — Final Visual QA & Design Sign-Off

**Branch** `feat/overnight-webxr-vertical-slice` · **Resolution** 1440 × 900 · **Review** Read-only

## 1. P0 Resolution Verdict

Against the seven original P0s in [Astra's overnight review](research/Astra_Overnight_Graphics_Design_Review.md). Verdicts reflect screenshot evidence only. A FAIL here can mean insufficient visual evidence for unconditional sign-off.

| Original P0 | Verdict | Visual evidence |
|---|---|---|
| VM-to-mesh animation binding | ⚠️ **FAIL — verification** | Robot laser, runner pose and distinct sail geometry are encouraging. Stills cannot establish continuous animation or representation switching. |
| Opposite-facing double-sided polygons | ✅ **PASS** | Clean cobalt roadster exterior, coherent SCUBA deck and intact Room walls. No obvious competing surfaces in these views. |
| Split Lens lighting contamination | ⚠️ **FAIL — verification** | Enhanced half closely resembles standalone SCUBA. Missing standalone Original capture prevents bilateral comparison. |
| Custom shader clipping leakage | ✅ **PASS** | Exceptionally clean vertical boundary. No underwater shafts, surface or atmospheric effects bleeding into Original. |
| Hub miniature centering | ✅ **PASS** | All seven portals contain geometry. No escaped miniatures visible. Room and OGRE remain visually weak. |
| Room winding and multipart PLGs | ⚠️ **FAIL — partial** | Floor and ceiling restored. Desk and shelf reconstruction unverified from this angle. Metalman remains visibly disassembled. |
| PRISM column orientation and placement | ✅ **PASS** | Six upright columns meeting a continuous lintel. Convincing architectural silhouette. |

**Result: 4 visual passes, 3 outstanding verification gates.** The supplied runtime telemetry substantially strengthens confidence in the animation fix, but cannot substitute for visual motion verification.

## 2. Remaining Small Visual Bugs

Ranked by visual impact. The first is significant enough to address before showcasing Room.

| Rank | Visible defect | Recommended correction |
|---|---|---|
| **1** | **Room — disconnected Metalman.** Chest floats above the pelvis, arms and legs appear scattered. | `tools/converter/src/exhibit-builder.js:127–130,392` — validate `raw * scale + shift` for FIG segments and propagate the authored `1.3,1.5,1.3` instance scale. Add a joint-registration fixture before changing shared conversion logic. |
| **2** | **Hub — illegible plaques and nearly invisible Room/OGRE previews.** Visitors cannot meaningfully identify several destinations from entry. | `player/src/hub/festival-hub.js:48–82,249–327` — introduce distance-dependent title-only plaques, select one recognizable hero per weak portal, increase preview fit toward `2.35`, and add dedicated fill lighting. |
| **3** | **Keyboard — alternating black/white horizontal stripes across the front stage fascia.** Very visible along the bottom edge. | `player/src/visuals/advanced-shaders.js:246–318` — restrict the XZ grid to upward-facing surfaces, guard `fwidth()` with `max(..., vec2(1e-5))`, and give vertical faces a separate dark trim material. |
| **4** | **SCUBA — foredeck composition clips mast tops and the lower bow.** The ship feels oversized within the frame. | `tools/converter/src/exhibit-builder.js:1795` — test hero camera `[5,40,110]`, target `[76,25,-4]`. Preserve the historical entry camera. |
| **5** | **Room — exaggerated rippled wood relief across the walls.** Reads like corrugated plastic. | `player/src/visuals/edition-binder.js:214–219` — reduce Room `woodNS` from `0.22` toward `0.08–0.12` and soften procedural grain contrast. |
| **6** | **Figures — highlighted bone chain is truncated mid-identifier.** | `player/src/style.css:353–371` — replace single-line ellipsis with a two-line wrapping inspector. |
| **7** | **OGRE — outermost display plinths clipped by the courtyard frame.** | `tools/converter/src/exhibit-builder.js:1700` — increase courtyard camera Z from `12.6` to approximately `14.5`. |

**Authentic geometry worth preserving:** SCUBA's angular hull and torn triangular sails, Car's conical trees and block buildings, the Dragon's faceted wings, and the sculptures' sparse silhouettes. These communicate the archive's historical value. Metalman's displaced torso does not belong in that category.

## 3. Museum-Grade Visual Verdict

**8.4/10 — GO for the morning desktop demo.** SCUBA has become a genuinely compelling flagship. The cyan depth gradient, illuminated deck, atmospheric shafts and particularly the Split Lens communicate the entire museum concept within seconds. Monolith delivers strong theatrical contrast, Keyboard feels interactive, and Car finally reads as a coherent recovered world. The unevenness is concentrated in the hub's distant presentation, Room's broken figure and the comparatively flat staging of Figures and OGRE. The clean reported test results are encouraging. Full museum-grade production sign-off still requires headset inspection, stereo comparison, sustained performance measurements and resolution of the remaining fidelity issues. **Lead with SCUBA → Split Lens → X-Ray → Monolith → Keyboard. Save Room for last.**

## 4. Top 5 Next-Sprint Recommendations for `SPRINT_IMPROVEMENT_PLAN.md`

All five selections were checked against [ASSET_LEDGER.csv](credits/ASSET_LEDGER.csv) and their local source files. They use stored, modification-permitted Tier-A material.

| Priority | Cleared source | Next-sprint implementation |
|---|---|---|
| **1** | **SCUBA Gold Standard** — `sources/rend386/scuba/unpacked/SCUBA/` | Complete `BARREL.PLG`, `PLANKS.PLG`, `WHEEL.PLG` and all three `SAIL.PLG` states. Hand-authored PBR, directional timber grain, corroded hoops, WebGPU compute-generated caustics with WebGL2 fallback. Enforce §6's 1 mm registration gate. |
| **2** | **The 1992 Virtual Hand** — `sources/rend386/rend386_core/demo4/ROOM/HANDSM.FIG` | Map WebXR tracked joints to Dave Stampe's recovered hierarchy. Preserve historical pivots. Offer a clearly labelled NEW interaction mode showing tracked hand versus original polygon skeleton. |
| **3** | **Portico of Prisms** — `sources/rend386/rend386_core/prism/PORTICO.FIG` | Recover Chris Hand's actual architectural composition. Resolve repeated `col20` identifiers using segment ordinals. Add instanced rendering, baked ambient occlusion and directional contact shadows in Enhanced. |
| **4** | **1996 Slab World** — `sources/web3d_vrml2sourcebook/Siggraph98Course/originals/slabs.wrl` | Recover David Nadeau's seven material-study boxes. Demonstrate original diffuse/emissive/transparency semantics against Enhanced linear-HDR lighting and weighted blended transparency. Use as a permanent rendering regression fixture. |
| **5** | **Domestic VR Cabinet** — `sources/rend386/ogre/generic_objects/` | Curate `CHAIR.PLG`, `TABLE.PLG`, `LAMP1.PLG`, `LAMP2.PLG`, `CUP.PLG` and `VASE.PLG`. Add controller-based inspection, source-polygon overlays, reflection probes and adjustable historical palette lighting inside the existing gallery. |

**Sprint-wide rules:** Preserve Original geometry and behavior, label modern additions, retain attribution, maintain a WebGL2 fallback, and use zero AI-generated meshes. Exclude unaltered-only archives, uncleared Tier-B assets and unreviewed third-party media. Tier-A inclusion does not independently establish commercial release clearance.

**Final recommendation:** Finish the SCUBA benchmark and introduce the 1992 tracked hand before expanding the hub. Those two experiences give Zippieland its strongest historical and technical identity.

*Read-only review completed. No files changed, tests rerun or headset performance claims independently verified.*