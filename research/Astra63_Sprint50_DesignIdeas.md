# Sprint 50 — The 100 mm Whale
### *Draw it a way home.*

**My flagship recommendation is a playable optical illusion inside the Museum in the Gap, where visitors teach a recovered 1995 whale to swim in their own handwriting.**

Zero new AI assets. Zero additional music downloads. One genuinely impossible moment.

---

## 1. Concept & Emotional Hook

There is a wonderful coincidence hiding in Zippieland's actual geometry.

I inspected the converted GLBs and measured the following.

| Recovered artifact | Actual geometry |
|---|---:|
| 1992 ROOM5 pedestal-to-head clearance | **100 mm** |
| 1992 Virtual Hand palm thickness at museum display scale | **100 mm** |
| 1995 SCUBA whale length | **43.352 m** |
| 1995 SCUBA whale height | **11.800 m** |
| Entire whale | **51 source vertices, 70 triangles** |

What happens when something measuring 43 metres discovers a doorway measuring ten centimetres?

**You help it through.**

The visitor uses Dave Stampe's 1992 polygon hand to draw a magical swimming current through four floating musical apertures. Dennis McKenzie's whale follows, becoming progressively smaller, until it can swim through the actual gap beneath Bernie Roehl's `METHEAD.PLG`.

It disappears.

Everything goes quiet for a moment.

Then an enormous whale emerges high across the cathedral, **swimming the exact ridiculous, beautiful path the visitor just drew**, carrying the four spatial music stems with it.

Draw a heart. Draw a corkscrew. Write your initials. Make the whale do a loop-de-loop.

The museum has learned your handwriting.

This creates a particularly Zippieland kind of magic. Three independent pieces of early VR history become one impossible contemporary experience.

## 2. Exact User Experience

### Act I — The impossible measurement

A new **100 mm Whale** ticket appears in the Festival Hub, with a corresponding action inside the Gap.

No passport prerequisites.

At the Gap's Vista viewpoint, an installation appears approximately three metres ahead, comfortably within the visitor's forward field of view.

- A faithful duplicate of the pink `BLOCK.PLG` pedestal and floating `METHEAD.PLG`.
- A cyan measurement bracket spanning their exact 100 mm separation.
- The original polygon hand briefly turns edge-on beside the opening, illustrating its equivalent museum-scale thickness.
- A miniature SCUBA whale swims impatiently beside the pedestal.

A single invitation appears.

> **Can you get me through?**

### Act II — Draw the current

Four beautifully restrained apertures appear in the negative space around the pedestal.

| Aperture | Studio stem | Visual identity |
|---|---|---|
| Heartbeat | Drums | Pulsing magenta concentric rings |
| Depth | Bass | Heavy blue elliptical waves |
| Sunlight | Synths | Golden rotating polygon facets |
| Bubbles | FX | Ascending cyan bubbles |

The visitor selects the whale. A luminous current begins flowing from the fingertip of the 1992 hand. The whale follows that current with a gentle delay.

Passing through each unique aperture captures its stem into the whale's spatial wake and reduces the whale's scale.

The order is entirely up to the visitor.

| Apertures collected | Whale height |
|---:|---:|
| 0 | 368.75 mm |
| 1 | 260.75 mm |
| 2 | 184.38 mm |
| 3 | 130.37 mm |
| 4 | **92.19 mm** |

Attempt an early crossing and the whale gently bumps its nose, rolls sideways, and waits for help.

There is no countdown, failure screen or punishment.

### Act III — The crossing

After all four apertures, the measurement brackets turn gold.

The visitor selects the opening.

The whale straightens, glides through the genuine 100 mm clearance with **3.91 mm to spare above and below**, and vanishes into a thread of cyan light.

A tiny caption appears.

> **70 triangles. 100 millimetres.**

### Act IV — The cathedral remembers

The captured current slowly redraws itself at architectural scale across the sanctuary.

An enormous version of the same unmodified whale emerges along it. The four Studio stems travel through space with the whale and its trailing wake.

The whale performs the visitor's gesture one last time, then turns toward them and offers its nose to the original polygon hand.

Touch it to finish.

**Swim Again** immediately resets the installation, inviting experimentation.

### Desktop and Quest 3 parity

| Interaction | Desktop | Quest 3 WebXR |
|---|---|---|
| Launch | Hub ticket or Gap `G` | In-world ticket or Gap wrist Action |
| Pick up current | Click whale | Trigger or pinch whale |
| Draw | Move mouse | Move controller or hand ray |
| Cross aperture | Sweep through | Sweep through |
| Release whale | Click opening | Trigger or pinch opening |
| Cancel | Escape or `G` | In-world Exit or wrist Action |

One selection starts drawing. Another completes it. No sustained trigger squeeze, large arm movements, two-handed tracking or walking required.

---

## 3. Concrete Technical Architecture

### Proposed file changes

| File | Responsibility |
|---|---|
| **NEW** `player/src/gap/whale-migration.js` | Installation controller, choreography, input ownership and lifecycle |
| **NEW** `player/src/gap/migration-current.js` | Stroke capture, resampling, aperture intersections and replay |
| **NEW** `player/src/visuals/migration-shaders.js` | Procedural current, apertures, measurement brackets and wake |
| `player/src/gap/museum-in-the-gap.js` | Supply recovered geometry, integrate installation and ceremony exclusion |
| `player/src/hub/festival-hub.js` | Add ray-selectable launch ticket |
| `player/src/main.js` | Navigation, desktop/XR input routing, audio coordination and QA hooks |
| `player/src/audio/megatripolis-sound.js` | Temporary per-role Studio panner positioning |
| `player/src/xr/xr-rig.js` | Forward selecting controller identity for stroke ownership |
| `tools/qa/capture_screenshots.py` | Deterministic interaction and regression coverage |

### A. Reuse the geometry already loaded

`buildGapChamber()` already loads all three required GLBs through `Promise.allSettled()`.

Use those results directly.

| Object | Exact identifier |
|---|---|
| Pedestal | `ROOM5.WLD#42` |
| Floating sculpture | `ROOM5.WLD#43` |
| Whale | `SCUBA.WLD>fish.wld@1#36` |
| Hand | `handsm_mount` |
| Drawing fingertip | `handsm.palm.index_finger.index_distal` |

The exact whale placement matters. SCUBA's historical `wh` alias also identifies its ship's wheel.

Reuse the topology validation approach from `player/src/visuals/room-remembers.js`, particularly its exclusion of descendant `#43` when calculating `#42`'s bounds.

Verified canonical seam centre:

```js
new THREE.Vector3(4.700, 1.051, -4.100)
```

Rebase the cloned pedestal assembly into installation-local coordinates while retaining its physical scale.

The whale's scale is deterministic.

```js
const scale = 1 / (32 * Math.pow(2, collectedCount / 2));
```

At four apertures, the whale reaches precisely `1/128` of its converted size.

Use a level, centred final crossing transform validated against its actual bounding box.

### B. Build an isolated installation controller

Proposed API:

```js
migration.start(camera);
migration.select(ray, sourceId);
migration.updatePointer(ray, sourceId);
migration.update(dt, time, camera, reactiveFrame);
migration.getStemPositions(out);
migration.getDebugState();
migration.cancel();
migration.dispose();
```

State machine:

```text
IDLE
  ↓
MEASURE
  ↓
DRAWING ←─────────────┐
  ↓                   │
CHECK_CLEARANCE ──────┘
  ↓
CROSSING
  ↓
CATHEDRAL_REPLAY
  ↓
FAREWELL
  ↓
IDLE
```

Use the existing simulation clock throughout. No independent animation loop or choreography timers.

### C. Make drawing feel wonderful

Intersect the desktop or XR ray with a bounded, world-anchored `THREE.Plane`.

- Capture accepted points into a preallocated stroke buffer.
- Reject tiny tracking movements.
- Use swept segment-to-circle intersections to prevent missed apertures during rapid gestures.
- Resample by arc length into a maximum of 256 points.
- Preserve aperture crossings and meaningful corners during simplification.
- Use a centripetal `THREE.CatmullRomCurve3` for smooth swimming.

The whale follows slightly behind the fingertip. A dotted preview remains visible ahead of its nose.

For the finale, transform the recorded path into the cathedral's available volume, approximately 10–12 metres across, adding shallow depth variation while retaining the recognizable drawing.

Only the whale's parent transform changes. Its 70 triangles remain untouched.

### D. Turn Sprint 49's audio engine into the experience

This is the most important technical distinction.

The existing `setSpatialAnchor()` influences the FX orbit. It cannot independently move all four Studio roles.

Add a temporary installation override to `MegatripolisSoundSystem`:

```js
setInstallationStemPositions(positionsOrNull)
```

Apply it inside `updateListener()` before the normal Studio panner positioning.

| Existing panner | Migration behaviour |
|---|---|
| `_studioPanners.drums` | Follows the whale's leading edge |
| `_studioPanners.bass` | Follows its body |
| `_studioPanners.synthsL/R` | Straddle the first section of its wake |
| `_studioPanners.fxL/R` | Follow the trailing current |

Uncollected roles remain at their respective apertures. Collected roles progressively join the whale.

Preserve the existing 110 Hz centred sub-bass crossover, stereo width, 30 Hz panner updates, 80 ms smoothing and unthrottled listener tracking.

Use the existing Gap profile's four Studio buses. No cross-room decoding or additional `AudioContext`.

Respect user mutes, volume, Stereo, Lock and BYO preferences. Apply spatial overrides only when the Gap Studio profile is actually playing in Auto 3D mode.

The already-computed reactive frame supplies the visual accents.

```js
rf.drumsPulse  // Aperture contractions
rf.bass        // Current thickness
rf.synths      // Golden facet intensity
rf.fx          // Bubble wake
```

Audio remains optional. All interactions and choreography work in silence.

### E. Procedural rendering

Three small custom `THREE.ShaderMaterial` implementations.

| Shader | Implementation |
|---|---|
| `MigrationCurrentMaterial` | Dynamic triangle ribbon with arc-length UVs and traveling cyan-to-gold interference bands |
| `MigrationApertureMaterial` | Analytic ring masks, four distinct geometric motifs and bounded reactive uniforms |
| `MigrationWakeMaterial` | Instanced camera-facing bubble quads with deterministic age and drift |

Render everything as ordinary world-space geometry in the existing Three.js scene.

**No additional render targets, recursive portals, fullscreen bloom, shadow maps or per-eye compositing.**

This also avoids the desktop-only composition limitation identified in the earlier Whale's Looking Glass showcase.

---

## 4. Archival Purity & Comfort Guarantees

### Archival contract

- Zero changes to `sources/`, `exhibits/`, `credits/`, converters or `shared/vr386-vm.js`.
- Zero generated 3D assets or replacement models.
- Borrow immutable source geometry. Own all installation materials and transforms independently.
- Preserve original materials, hierarchy, pivots, simulations and audio files.
- Run exclusively inside the contemporary Gap installation.
- Immediately cancel on **Artifacts Only**, departure, disposal or incompatible performance activation.
- Preserve all eight existing `ARCHIVAL_SHA256` values unchanged.

The installation plaque should explicitly distinguish the contributions.

> **RECOVERED** — Bernie Roehl, Dave Stampe and Dennis McKenzie, 1992–c.1995  
> **RECONSTRUCTED** — Museum display scales  
> **NEW** — The 100 mm Whale, interactive choreography and spatial installation, 2026

### Quest 3 comfort contract

- Stationary visitor throughout.
- No forced camera translation, rotation, acceleration or artificial roll.
- Installation positioned once relative to the visitor's starting pose, then anchored in world space.
- All essential interaction within a comfortable forward reach by ray.
- No giant whale approaching the viewer's face or passing through their head.
- No flashing, compulsory haptics or rhythm-dependent success conditions.
- Pause drawing on tracking loss and resume from the existing endpoint.

Proposed incremental rendering budget:

| Metric | Target |
|---|---:|
| Additional draw calls | ≤ 18 |
| Additional rendered triangles | ≤ 4,000 |
| Wake bubbles | 96 maximum |
| Additional render targets | 0 |
| Additional compressed assets | 0 bytes |
| Quest 3 frame budget | 13.89 ms at 72 Hz |

Batch the hand's display geometry where necessary to meet the draw-call budget. Validate performance on hardware before sign-off.

---

## 5. Verification / Playwright QA Plan

Extend the existing `window.__ZIPPIELAND__` harness.

```js
triggerWhaleMigration()
getWhaleMigrationState()
testMigrationRay(sourceId, u, v)
cancelWhaleMigration()
getMigrationAudioState()
```

Reuse `setQaManualClock(true)`, `stepSim()`, `setQaReactiveOverride()` and `getRendererMemoryInfo()`.

One important carryover: `stepSim()` currently calls Gap `update()` without its reactive frame. Supply the controlled reactive frame during migration QA so the tests exercise the same visual pathway as live playback.

### New screenshots

| Filename | Proof |
|---|---|
| `20q_whale_measurement.png` | Authentic pedestal, hand and scale comparison |
| `20r_whale_drawing.png` | Visitor-created looping current |
| `20s_whale_crossing.png` | 92.19 mm whale inside 100 mm opening |
| `20t_whale_cathedral.png` | Architectural-scale gesture replay |
| `20u_whale_farewell.png` | Polygon hand and whale reunion |

### Mandatory automated release gates

- [ ] All 24 possible aperture collection orders succeed.
- [ ] Repeated aperture crossings never shrink the whale twice.
- [ ] Early crossing preserves progress.
- [ ] Final whale height measures `0.0921875 m` within tolerance.
- [ ] Crossing clears both archival surfaces throughout the traverse.
- [ ] Recorded heart-shaped gesture survives resampling and cathedral replay.
- [ ] Desktop, left XR, right XR and simultaneous-controller ownership tests pass.
- [ ] Muted, React Off, Stereo, BYO and Studio-fallback journeys remain completable.
- [ ] Audio override clears on cancellation and navigation.
- [ ] Midnight Performance, Encore, High Five, Wave Back and Wing 2 demos cannot interrupt drawing.
- [ ] Housing fade leaves zero installation geometry visible.
- [ ] Fifty warmed start/cancel cycles return renderer memory to baseline.
- [ ] Original, Split, X-Ray and Time Lens regressions remain green.
- [ ] Zero console and page errors.
- [ ] **All eight pinned archival PNG hashes pass before and after QA.**

Run `npm test`, `npm run build` and `npm run qa:screenshots`, followed by a warmed 20-minute physical Quest 3 session.

Playwright can verify interaction logic and rendering invariants. Actual stereo comfort, perceived HRTF movement and headset performance require physical headset validation.

---

## 6. Risks & Scope Cutlines

| Risk | Mitigation |
|---|---|
| Drawing feels jittery in VR | Spatial filtering, arc-length resampling and single-ray ownership |
| Cathedral replay loses recognizable handwriting | Preserve corners and normalize uniformly |
| Whale intersects pedestal | Fixed level crossing corridor with measured clearance |
| Existing Gap ceremonies compete for attention | Exclusive installation ownership and gaze suppression |
| Spatial audio becomes disorienting | Bounded panner positions, smoothing and centred sub-bass |
| Quest GPU exceeds budget | Reduce bubbles and decorative shader complexity first |

### Protect the defining moment

If Sprint 50 runs short, cut in this order.

1. Additional bubble and interference effects.
2. Elaborate farewell choreography.
3. Secondary hand gestures.
4. Decorative aperture variations.

**Keep the handwritten current, mathematically authentic crossing, spatial stem migration and giant cathedral replay.** Those four elements belong together.

---

## Final verdict

Zippieland already lets visitors explore recovered worlds, perform music, awaken artifacts and remember their journeys.

Sprint 50 should let them give a historical virtual creature something its original programmer could never have anticipated.

**A swimming lesson from someone living thirty years in its future.**

*Read-only review completed against Sprint 49 commit `563d8ef`. I inspected the architecture, GLB geometry, audio routing, XR controls and QA harness, and independently verified all eight pinned SHA-256 baselines. No files were modified. The proposed feature and performance targets remain unimplemented and untested.*