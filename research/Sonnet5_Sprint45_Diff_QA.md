# Sprint 45 Code-Diff QA: "The Museum Remembers Your Journey" + Sprint 44 carryovers

I reviewed the code and `qa_report.json` statically. I did not run the QA suite or modify anything.

## 1. Executive Verdict: **GO**

I found no P0 issues. There is one P1: a WebXR two-controller hover bug. It doesn't affect select or the desktop path, so I'd fix it in a 45b hotfix or in Sprint 46.

## 2. Scores
- **Overall: 9.4 / 10**
- **Archival Purity: 10 / 10**
  - `git diff --name-only main -- sources credits` is empty.
  - The 8 Original-exhibit PNG SHA-256 hashes all match (`archival_hashes_ok: true`).
  - The diff touches only the hub, HUD, main, CSS, the four showcase controllers plus `room-remembers.js`, and the QA tool.
  - The `zippieland_passport` and `zippieland_stamps` write paths are untouched. Persistence is a separate `zippieland_showcases` key.

## 3. Carryover Verification

| # | Carryover | Status | Evidence |
|---|---|---|---|
| 1 | Footstep quad y 0.006→0.010, upward winding | ✅ | `room-remembers.js` ~L596–612 (heel and forefoot both 0.010). QA asserts `footstepTotalTris == footstepUpwardTris == 64`. |
| 2 | `dispose()` clears `footstepSamples = []` and `polishUnlocked = false`; no `\|\| 16` fallback | ✅ | `dispose()` ~L1234–1238 and `footstepCount: this.footstepSamples.length` ~L1291. QA asserts `footstepCount == 0` and `polishUnlocked is False` after the gap. |
| 3 | `seamEndLines`, `seamBracketSegs`, `seamBracketVisible`, `seamBracketOpacity` | ✅ | The field is initialised, assigned at ~L1043, nulled in `_disposeTransient`, and exposed in debug state. QA asserts segs == 4, visible, opacity > 0.5, cyan px ≥ 12. The report shows `rm_seam_cyan_px: 384`. |
| 4 | OGRE `setXRay(false)` polish read before `setEdition()` | ✅ | `capture_screenshots.py` ~L44–48. `og_polish_restored` is read in the same evaluate as `setXRay(false)`, and `setEdition` runs afterwards. It is asserted `True`. |

## 4. Sprint 45 Findings

**P0: none.**

**P1**
1. **Two XR controllers clear each other's hover.** Location: `journey-recollection.js:555–576` (`hoverRay`), called from `main.js:6826–6829`.
   - `hoverRay` ignores `hoveredSource`. A ray that misses sets `nextId = null` and clears a hover owned by another source. `hoverProximity` (L599) does check ownership.
   - Left ray hits a slot. The right ray, processed next in the same frame, misses and clears it.
   - The left hand can never keep a caption, and the caption canvas repaints every frame (`lastCaptionKey` reset, 1024×148 texture upload).
   - The QA test calls `testJourneyXrRay('left')` and `('right')` one at a time, so it never exercises this.
   - Fix: on a miss, clear only if `this.hoveredSource === sourceId`.

**P2**
1. `journey-recollection.js:607–610`: `select()` calls `hoverRay(ray, 'desktop')`. An XR trigger-select therefore relabels `hoveredSource` as desktop. It is harmless today because the scene is torn down on select, but pass the source through.
2. `journey-recollection.js:175–184` and `:685–691`: `duplicateDisposals` can't be anything but 0. Resources are held in `Set`s and rebuilt fresh each `_buildScene`, so the WeakSet guard is never exercised. The GPU parity numbers (geometries 799→799, textures 54→54, calls 825→825, `after_stress_owned` 0) are the real evidence, and they are good. Add a test that double-disposes one resource on purpose.
3. `main.js:6542–6546`: while Recollect is active, the desktop `pointermove` returns early. Portal hover feedback goes dead even though portal clicks still work (`handleRayInteraction` falls through when no slot is hit). That is inconsistent. Consider letting the portal hover run when no slot is hovered.
4. `main.js:5914–5916`: `triggerPrimaryExhibitAction()` now toggles Recollect in hub mode. This is hooked to `onExhibitAction` (L466), so an XR or gamepad primary action toggles it. That is a silent behaviour change; confirm it is intended and note it in the HUD or help text.
5. `journey-recollection.js:662`: `e.group.position.y` is written every frame, but `hoverProximity` (L584) measures to `slot.position`, not the floated group. The 0.14 hover lift slightly skews the 0.30/0.40 m hysteresis. It is negligible.

**Items checked and clean**
- **Persistence:**
  - `sanitizeShowcaseIds` whitelists the 13 IDs and dedupes. Order is preserved. `recordShowcaseCompletion` is idempotent.
  - All 13 hooks are present: scuba, monolith, keyboard, figures, car, room, ogre_gallery, hand, slabs, castle, temple, stairway, squisher.
  - The report shows 13/13 natural completions, and a reload test with `BAD_ID`, `42`, `null` and duplicates cleaned correctly.
- **Mutual exclusion:** all eight performance triggers call `cancelJourneyRecollection()`, and `triggerJourneyRecollection` cancels the others via `cancelOtherHubPerformances('recollect')`. The dream and portal-scale idle loops are also guarded. The report shows `mutex` all true.
- **Click priority:** the Recollect slot test runs before Passport stamps, commissions and portals (`main.js:6362–6374`). `focusPassportStamp` cancels an active recollection.
- **`R` hotkey:**
  - The hub handler is gated on `state.mode === 'hub'`. The Temple handler (L6672) requires `state.exhibitId === 'temple'`, so the two don't collide.
  - `!e.repeat` is respected.
  - The keyup at L6707 only clears the orb-ritual flag.
- **HUD:** the `Recollect (R)` button is rebuilt on each `setHubMode`, so listeners aren't leaked. The dock reports no overflow (`scrollW == clientW`).
- **Hub exit:** `enterExhibit`, `enterGapChamber` and `enterHub` all cancel the recollection.
- **Caption:** the sprite is `depthTest:false` at (0, −1.15, 9.2), shown only on hover, and its texture is registered for disposal.

## 5. Test & Telemetry Summary
- `console_errors: []`, `page_errors: []`, 166 assertions, none false.
- `sprint44_carryovers_proven`, `journey_recollect_proven` and `journey_selection_proven` are all true.
- Slot layout: `minCenterSepPx` 48.2, `minAstrolabeClearanceM` 0.784.
- Partial crown (5 memories): 42 draw calls, 6,208 triangles. Full crown (13 memories): 102 draw calls, 14,448 triangles, `crownBowed` true. Full-crown disposals reached 140.
- Selection:
  - Desktop hover on `room` gave ordinal 1 and a caption.
  - XR left hit `castle`, XR right hit `temple`.
  - Proximity hit `hand`, kept it (hysteresis), and released it.
  - Select entered `room` in Enhanced mode with no split.
  - Returning to the hub restored 13 memories with Recollect inactive.
- The archival hash check covers only 8 PNGs (room ×2, ogre, hand, castle ×2, temple ×2). The other Original exhibits, such as scuba, monolith and keyboard, have no hash.

## 6. Sprint 46+ Suggestions (non-blocking)
- Fix the P1 and add a simultaneous two-controller XR test.
- Add a test that double-disposes a resource on purpose, so the WeakSet guard is actually exercised.
- Extend the archival SHA-256 coverage to the remaining Original exhibits.
- Make the hub portal hover coexist with Recollect, and surface the `R` and XR-primary behaviour in the help overlay.
- Throttle `getDebugState` allocations by caching the slot-screen projection, since the slots are fixed.
