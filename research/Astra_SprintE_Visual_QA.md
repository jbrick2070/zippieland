# Zippieland — Sprint E Creative Director Review

**Overall score: 8.2/10 — GO for Sprint E3, HOLD for public VR release.**

The Time Lens is becoming Zippieland's signature attraction. The Temple finally has a convincing magical focal point, and the Squish Machine introduces genuine replayability. Electric Aurora is the weakest addition visually.

I also found three substantive defects that the current QA assertions miss, including a remaining Original-mode emissive bug.

## 1. Per-shot scores

| Screenshot | Score | Verdict |
|---|---:|---|
| 15 — Temple of the Orb | **9.1/10** | GO — Enhanced-Lite |
| 17 — The Squish Machine | **8.4/10** | GO with polish |
| 18 — SCUBA Time Lens | **8.6/10** | GO with corrections |
| 19 — Castle Electric Aurora | **6.7/10** | HOLD — art direction |

### 15 — Temple of the Orb · 9.1/10

**The rings are alive.** This is the strongest architectural composition of the four.

- The electric-cyan orbital lines are unmistakable against the dark nave.
- The cyan illumination across the floor and receding vaults creates excellent depth.
- The warm marble columns provide effective complementary contrast.

**Remaining weaknesses**

- The rings still look slightly like luminous wireframe. Add a restrained, soft additive halo around their existing silhouettes.
- The foreground marble has conspicuous texture stretching and overly dark patches.
- The cyan ceiling is stealing some attention from the orb. Reduce its illumination approximately 15%.

Keep the geometry untouched. The architecture already works.

### 17 — The Squish Machine · 8.4/10

**Immediately understandable, playful and highly marketable.** The blue jelly, pink compression and chrome suspension read beautifully.

The problems are presentation and game feedback.

- The stage is clipped by the bottom edge and obscured by the dock.
- The balls lack convincing moving shadows underneath them, weakening their relationship to the stage.
- The background feels unfinished.
- Nothing in the captured scene communicates the player's score, combo or optimal hit window.

**Recommended polish**

1. Pull the front camera back approximately 10% and recenter vertically.
2. Project three soft elliptical shadows onto the existing stage, tracking the ball positions.
3. Make the existing neon stage ring respond to the timing window and successful hits.
4. Display the combo and judgement above the machine in world space.

**Gameplay defect confirmed:** `SquisherSim.attemptBoing()` awards multiple successful hits during the same compression cycle. I reproduced two consecutive perfect attempts at phase `0.50`, earning 300 points without advancing time. Allow one scored attempt per cycle.

### 18 — SCUBA Time Lens · 8.6/10

**The best product idea in Sprint E.** A visitor can immediately understand why this museum exists.

The registration between historical and enhanced geometry is compelling. The ship's masts crossing the portal boundary make an especially effective demonstration.

#### Bezel critique

I measured the rendered bezel directly from the PNG.

| Property | Current | Recommended |
|---|---|---|
| Upper bezel | `#E7E0C1` | Richer amber-gold |
| Lower bezel | `#B9E5E6` | Saturated electric cyan |
| Apparent thickness | ~10–12 px | 4–6 px solid core |
| Outer glow | Minimal | Soft 8–12 px falloff |

The current bezel resembles a cream-colored magnifying glass. It needs more luminous technological character.

Separate the bezel's color treatment from the historical image's tone mapping. Retain the subtle interior vignette.

#### Brightness verification

The improvement is substantial, but **1:1 color parity is not achieved**.

I compared matching interior pixels against `02_scuba_original.png`, away from the bezel.

| Sample | Standalone Original | Time Lens |
|---|---|---|
| Blue sky | `(0, 0, 156)` | `(0, 0, 165)` |
| Seabed | `(162, 122, 79)` | `(163, 122, 80)` |

The Original SCUBA sky explicitly uses `toneMapped: false`, while the composite applies ACES to the entire captured image. That explains the visible sky discrepancy.

Also, `main.js:1402` explicitly excludes immersive XR from the Time Lens rendering path. This is currently a desktop feature.

### 19 — Castle Electric Aurora · 6.7/10

**Brutally honest assessment:** this looks like a green sunset with a white sun. It does not yet look like an aurora.

The castle silhouette remains charming, but the atmosphere needs another pass.

- No visible aurora curtains.
- No stars.
- An unnaturally sharp horizontal ground/sky boundary.
- An overexposed white solar disc.
- Excessive green illumination flattening the tower materials.
- Insufficient distance haze and atmospheric depth.

The implementation explains the result. `advanced-shaders.js:411–455` still renders the daylight gradient and fixed solar disc. The mood system changes colors and lights without changing the underlying atmospheric phenomenon.

**My prescription for Electric Aurora**

| Element | Treatment |
|---|---|
| Zenith | Deep midnight indigo `#050A21` |
| Horizon | Desaturated blue-teal `#183D52` |
| Aurora | Two slowly undulating cyan, emerald and violet curtains |
| Stars | Sparse, stable procedural star field |
| Moon | Smaller, dimmer disc with a cool halo |
| Ground | Distance fog blending grass into the horizon |
| Castle | Cool moonlit stone with restrained magenta rim lighting |

Use the existing sky shader with inexpensive directional noise and animated bands. No new exhibit geometry is necessary.

## 2. Sprint D emissive fix — partially resolved

I verified the actual exported GLB and exercised the material-binding functions in memory.

| Verification | Result |
|---|---|
| Source `temple.wrl` emission | ✅ `[0, 0.3, 0.8]` |
| `glb-writer.js:154–155` serialization | ✅ Correct |
| Exported Temple GLB | ✅ All four ring meshes reference the emitting material |
| Three.js GLTFLoader | ✅ Correct emission loaded |
| Enhanced-Lite material | ✅ `#5EF6FF`, `toneMapped: false` |
| Original runtime material | ❌ Emission discarded |

### The remaining bug

[`edition-binder.js:513`](./player/src/visuals/edition-binder.js#L513) constructs the generic Original `MeshLambertMaterial` without copying the source emissive value.

My isolated runtime check produced:

```text
Loaded glTF emission    [0, 0.3, 0.8]
Original diffuse        [0, 0, 0]
Original emission       [0, 0, 0]
Enhanced-Lite color     #5ef6ff
```

**The converter fix is correct. The Original renderer still loses the Temple ring emission.**

Preserve `origMat.emissive` in the Original material fallback and add a post-binding regression assertion for the four rings. The current converter test validates serialized emission but cannot catch this downstream loss.

I also found that `main.js:680–687` collects both editions' Squishee materials before applying decorative emission. Restrict that additional emission to Enhanced-Lite. The source animation changes diffuse color only.

## 3. Top four Sprint E3 / F attractions

Ranked by fun × visual impact ÷ implementation effort.

| Rank | Attraction | Fun | Visual | Effort | Priority |
|---|---|---:|---:|---|---|
| 1 | Stairway of Secrets | 9.5 | 9.5 | Low | **E3** |
| 2 | SCUBA Whale Whisperer | 9.5 | 9.0 | Low–Medium | **E3** |
| 3 | Two-Handed Temple Orb | 9.5 | 9.5 | Medium | **F** |
| 4 | Controller-mounted Time Lens | 10 | 10 | Medium–High | **F** |

### 🥇 1. Stairway of Secrets — The Six Seals

Make the Stairway the museum's persistent progression system.

Each doorway earns a luminous seal when its destination is discovered. Returning visitors see previously visited stairs illuminated. Discovering all six triggers a cascading light sequence up the staircase and a celestial celebration.

**Reuse**

- `stairwy.wrl` and its six existing anchors.
- `targetExhibitId` and `anchorDesc`.
- `state.discoveredWorlds`.
- `zippieland_passport`.
- Existing Stairway sky shader and `spatialAudio.playChime()`.

The actual six exported destinations are Temple, Castle, Monolith, Ogre Gallery, Figures and Slabs.

**Important:** the passport currently writes to localStorage, but I found no corresponding restoration on startup. Fix that first.

**Why it wins:** it gives visitors a reason to explore the entire museum and return tomorrow.

### 🥈 2. SCUBA Whale Whisperer

Let visitors communicate with the existing swimming whale.

Aim a controller or mouse at the whale and hold for two seconds. A gentle spatial pulse answers. Successfully following three calls earns a Whale Whisperer passport stamp and a brief luminous underwater celebration.

**Reuse**

- `SCUBA/WHALE.PLG`, alias `wh`.
- Existing `SCUBA/FISH.WLD` animation.
- `main.js:1278–1283` moving whale position.
- Existing HRTF whale emitter and underwater bubble system.
- `handleRayInteraction()`.

Preserve the whale's authentic route, speed and orientation. Let sound, caustics and particles deliver the reward.

### 🥉 3. Two-Handed Temple Orb — Resonance Ritual

Upgrade activation into a tactile VR ceremony.

Visitors aim both controllers at the pedestal and gradually spread their hands. The nave responds with traveling cyan illumination. At full resonance, the existing twelve-second source animation activates.

Desktop visitors perform the equivalent gesture with a mouse drag.

**Reuse**

- `TempleOrbSim.trigger()`.
- `OrbAll`, `Orb`, `RingSet1`, `RingSet2`.
- `state.templeOrbLights`.
- Existing `XrRig.controllers`.
- Source `willow1.wav`, subject to the ledger's existing media-review requirement.

Keep the gesture responsible for activation and Enhanced-Lite lighting. Preserve the source animation curves.

### 4. Controller-mounted Time Lens — The Archaeologist's Instrument

This should become **Zippieland's defining WebXR feature**.

Raise the non-dominant controller to inspect the original world through a floating historical lens. Move it across a surface, bring it closer, or temporarily expand the historical view.

**Reuse**

- `timeLensMat` and existing shader uniforms.
- `XrRig` wrist controls and controller transforms.
- Existing Original/Enhanced roots.
- Split Lens rendering infrastructure.

Implement eye-correct projection for each XR view, with a bounded rendering area where practical. Avoid duplicating two full-resolution stereo scenes unnecessarily.

Require physical Quest testing for stereo registration, frame pacing and comfort before sign-off.

## 4. Recommended release gates

| Priority | Required correction |
|---|---|
| **P0** | Preserve Original Temple emissions and remove decorative Original Squishee emission. |
| **P0** | Prevent repeated Boing scoring within one cycle. |
| **P1** | Correct Time Lens color parity and restore edition/clipping state when toggling. |
| **P1** | Restore Discovery Passport from localStorage. |
| **P1** | Implement genuine aurora atmosphere. |
| **P1** | Add controller access to Boing and Castle mood controls. |
| **P2** | Improve Squish Machine framing, shadows and score feedback. |

---

## Final creative verdict

**Sprint E has the beginnings of a genuinely distinctive VR museum.** Its greatest strength is letting people play with the history of virtual reality while seeing exactly where it came from.

My recommendation is to spend E3 making the existing thirteen exhibits more interconnected, rewarding and tactile before prioritizing exhibit fourteen.

**GO for E3. HOLD public VR release until the source-fidelity defects and headset interaction gaps are resolved.**

*Read-only review completed on `feat/overnight-webxr-vertical-slice`, HEAD `b882a0a` plus the E2 working tree. I inspected the supplied screenshots, source assets, GLB data, player code and saved QA results, and performed isolated in-memory checks. No files were modified. Physical Quest performance and stereo rendering remain unverified.*