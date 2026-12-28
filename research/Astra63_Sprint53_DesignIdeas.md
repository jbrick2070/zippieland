# Sprint 53 — THE FIFTH PLAYER

*Four musicians from the 1990s. One conductor from 2026. You.*

### The moment

Draw a sweeping, crooked infinity symbol for the **100 mm Whale**.
Watch it squeeze through the seam and swim your handwriting across the cathedral.

At farewell, a new inscription appears.

**YOUR CURRENT HAS BECOME A SCORE. CALL THE BAND IN THE FESTIVAL HUB.**

Return to the Hub. Press **B**.

The Impossible Quartet unfolds as usual. Then something extraordinary happens.

The 1992 Hand leaves its plinth and draws the first quarter of your signature in hot pink.
The whale takes over in cyan. The dragon continues in gold. The Temple Orb finishes in emerald.

Each sculpture carries its actual live HRTF instrument through the air.

The four return to their plinths and bow beneath **your enormous, four-colour signature**.

The playbill reads **COMPOSED IN THE GAP · PERFORMED BY 1992–1997 · CONDUCTED BY YOU**.

### Why this is the flagship

Sprint 50 gave visitors instruments. Sprint 51 gave them handwriting.
Sprint 52 gave them musicians. **Sprint 53 gives them choreography.**

Even better, the order in which you collected the whale's apertures determines who performs first.

### Implementation — approximately 40–45 minutes

- **`player/src/gap/whale-migration.js`** — On entering `FAREWELL`, resample `strokePts` by arc length into 49 normalized XY pairs, preserving aspect ratio. Include aperture collection order.
- **`player/src/gap/museum-in-the-gap.js`** — Reuse the existing `opts.onMigrationStateChange` callback to deliver the completed score.
- **`player/src/main.js`** — Retain the latest completed score in session memory. Just 392 bytes of coordinates plus four role IDs. Abandoned drawings never replace it.
- **`player/src/hub/festival-hub.js`** — Pass `getMigrationScore` alongside the existing `getHouseBandCaptures` into `createImpossibleQuartet()`.
- **`player/src/hub/impossible-quartet.js`** — Build one vertex-coloured, 96-triangle ribbon spanning up to 3.6 × 1.8 m above the crescent. Reveal progressively with `setDrawRange()`.
- Animate the active `p.wrap.position` after ordinary choreography and before the existing world-position audio override. Leave labels and illuminated plinths behind.
- **`player/src/xr/xr-rig.js`** — Add contextual Gap entry from Enhanced Room. Route Gap wrist **Action** through the whale's existing G handler. Keep Hub wrist **Band**.

### State machine

Reuse the existing 16-second Quartet performance.

| Phase | Duration | Behaviour |
|---|---:|---|
| `UNFOLD` | 2.4 s | Normal sculpture reveal |
| `PERFORM / PRELUDE` | 1 s | First plinth illuminates |
| `PERFORM / WRITE` | 8 s | Sequential airborne drawing relay |
| `PERFORM / SIGNED` | 3 s | Completed signature hangs above the band |
| `BOW` | 1.6 s | Sculptures bow, handwriting fades |
| `IDLE` | — | Dispose ribbon, restore stem orbits |

One captured performer can draw the entire signature. Divide the path evenly among available performers.
No completed migration means the existing Sprint 52 performance remains unchanged.

### Archival and Quest guarantees

- Hub-only choreography. No exhibit geometry mutations, new GLBs, AI meshes or audio files.
- Preserve existing House Band eligibility, Studio synchronization, HRTF spread and `_archivalGate`.
- Original retains zero Studio audio and zero reactivity. `sources/` and `credits/` remain untouched.
- One additional draw call, preallocated geometry, world-locked stage, no forced camera movement.
- Cancel through existing Quartet cleanup on B, navigation, competing ceremonies or audio eligibility loss.

### Deterministic Playwright acceptance

Extend `tools/qa/capture_screenshots.py` using `window.__ZIPPIELAND__`.

1. Enable `setQaManualClock(true)` and fixed `setQaReactiveOverride()` values. Capture `palm`, `whale`, `dragon`, `orb` across their Enhanced rooms.
2. Feed `testMigrationRay()` the normalized points `(.11,.82) → (.21,.25) → (.50,.58) → (.81,.85) → (.90,.28)`. Trigger crossing and `stepSim(11)`.
3. Assert 49 samples and drums → bass → synths → FX. Reverse the fixture and verify reversed performance order.
4. Extend `getQuartetState()` with `writerRole`, `scoreProgress` and `visibleSegments`. Assert performer positions and progressively revealed geometry.
5. Capture `53a_hand_writes.png`, `53b_whale_takes_over.png`, `53c_your_signature.png` at PERFORM elapsed 2, 4 and 10 seconds.
6. Verify panner bearings, stereo-pair midpoints, single-member fallback, interrupted drawings, translated XR rig and zero residual overrides.
7. Require **8/8 `ARCHIVAL_SHA256` matches** before and after QA, followed by a Quest 3 headset smoke test.

### Two runner-ups

**2. SIX KEYS UNDER STONE** — Connect David R. Nadeau's two 1997–98 VRML worlds. Carry your six Keyboard Memory notes into Monolith. Six luminous keys rise through the slabs, sounding your pitches according to their original authored 4–6.5-second fade timers. `main.js` + new `visuals/stone-score.js`. *You chose the notes. Nadeau chose the rhythm.*

**3. THE LAST IMPRESSION** — At the Quartet's bow, flatten the four captured poses into a beautiful perforated 1990s concert ticket. Print actual silhouettes, years, instruments and triangle counts. World-space `CanvasTexture` on Quest, downloadable PNG on desktop. New `hub/quartet-ticket.js`.

---

**My vote is THE FIFTH PLAYER.** The image of four recovered 1990s sculptures signing a visitor's own handwriting across the Festival Hub could become Zippieland's defining photograph.

I verified the existing integration points and all eight current archival PNG hashes. This is a design proposal only. No files were changed or implementation tests run.