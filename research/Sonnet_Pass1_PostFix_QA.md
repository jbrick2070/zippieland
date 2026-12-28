# Post-Fix QA of `ee0cdac` (Pass 1 Opus fixes)

## 1. Verdict: **GO**

I found no new P0 and no regressions in normal paths. The one P1 is an incomplete fix: the hub plaque fallback still crashes when a manifest fetch fails. That is the same boot failure as before the fix, not a new one, so it doesn't block Pass 2. It is a one-line patch, though, and I'd make it first.

## 2. Scores

| Metric | Score |
|---|---|
| **Post-Fix Quality** | **8.3 / 10** |
| **Archival Purity** | **9 / 10** |

**Archival evidence**
- `git diff --name-only b9aa52c -- sources credits` is empty (0 files).
- `exhibits/`, `sources/`, `credits/` and `commissions/` are untouched across `56b5104..ee0cdac`. The converter output is unchanged.
- All 8 archival PNGs match their expected SHA-256 and are byte-identical to the previous commit.
- I took one point off because P1-8 changes how the Original edition draws pattern-transparent meshes, and none of the 8 gated frames covers that path.

**QA report (`qa_report.json`)**
- 85 of 85 top-level boolean assertions are true, with `console_errors: []` and `page_errors: []`.
- That is the same 85 assertions as before the fix, so none of them exercises a Pass 1 fix directly.
- The run does visit every exhibit, the Gap and the hub, so `clearExhibit` and the new `dispose()` paths ran many times with no errors. That rules out scope or ReferenceError bugs in the disposal code.
- 69 non-gated PNGs were re-captured. `17d_squisher_collapse.png` lost its spiral spark and rope-glow effects and shrank 7%. This is probably timing, but it's worth a quick look.

**What I did not run**
- I did not run the converter test suite, because its last test deletes and rewrites `exhibits/`.
- I did not test on a headset or in a browser.
- I ran the old and new `Vr386VM` side by side in Node using temp copies outside the repo.

## 3. Fix-by-fix verification

| ID | Result | Evidence and notes |
|---|---|---|
| **P0-1** Car lap stall | ✅ Fixed | Old VM: stuck after one lap, node `CAR.WLD#4` reached 29,995°, 5 transitions in 120 s. New VM: laps every ~44 s (`curve_a` at 0, 43 and 87 s), no rotation ever reaches 360° over 600 s. The new test's transition check separates the two (old 5, new 11, threshold 8). |
| **P1-1** Bone-chain leak | ✅ Fixed (nit) | `disposeGroup()` closes the leak. It still rebuilds spheres and a line every frame instead of building once (`main.js:6291`). |
| **P1-2** Visit leaks | ✅ Fixed | `bound.dispose()` frees geometry, material and texture slots across all 5 roots. The shared PBR library and the pattern texture are skipped, and the `envMap` key is skipped but its PMREM target is freed. `gapChamber.dispose()` and both sims' `dispose()` run from `clearExhibit`. Names used in the new code (`fTex`, `tatamiBase`, `group`, `pbrLib`, `cachedPatternTex`) are all in scope. `scene.environment` points to the separate, never-disposed `state.gapEnvMap`, so disposing the bound env map is safe. |
| **P1-3** Navigation race | ✅ Fixed | `navSeq` is set in `enterHub`, `enterExhibit` and `enterGapChamber`. Each has exactly one `await`, and the stale branch disposes the result. |
| **P1-4** Load failures | ⚠️ **Partial** | `loadBoundExhibit` now checks `r.ok` (`fetchJsonOk`), and the `enter*` load catches toast and return to the hub. **The hub plaque fallback still crashes** (finding A), and post-load setup is unguarded (finding B). |
| **P1-5** Inspector in render loop | ✅ Fixed | Null-bound branch added; the close button now calls `onInspectorToggle(false)`. |
| **P1-6** Silent hub and Gap audio | ✅ Fixed | `setEnabled(state.audioEnabled)`. `setExhibit(null)` still clears the exhibit-only ambient emitters. |
| **P1-7** VR Time Lens stencil | ✅ Fixed (not testable here) | `stencil: true` (`main.js:32`). Needs a headset to confirm. |
| **P1-8** Original stipple discarded | ✅ Fixed | The Original traversal clones the geometry and adds box UVs for pattern-transparent meshes without UVs. The Enhanced and X-ray roots were cloned earlier, so they are unaffected. The pattern texture repeats 6×, so it renders. It is a world-space stipple, not a REND386 screen-door effect, and it has no gated frame. |
| **P1-9** Palette blown out | ✅ Fixed | `/255` in both helpers. They are the only consumers of `userData.srgb`. |
| **P1-10** VR split plane | ✅ Fixed | World position and quaternion via module scratch vectors. |
| **P2-1** Time Lens and VR state | ✅ Mostly | Bezel reset in `setEdition`, `enterExhibit` and `enterGapChamber`; mode guard; UI and audio resync. Not done: the `sessionstart` bezel resync (finding D). |
| **P2-2** `toggleVR` | ✅ Fixed | Returns `'ended'`, wrapped in try/catch with a toast, `_vrPending` cleared in `finally`. A `'pending'` click is ignored with no feedback, which is acceptable. |
| **P2-3** Rig reset | ✅ Fixed | Reset on `sessionend`. |
| **P2-4** Listener world space | ✅ Fixed | World position and quaternion, plus a `setPosition`/`setOrientation` fallback. |
| **P2-5** Temple orb overlap | ✅ Fixed | `trigger()` returns `false` while active. Callers ignore the return value. |
| **P2-6** AudioContext leaks | ✅ Mostly | `dispose()` closes the contexts and a failed load now clears `audioLoadPromise`. There is a tiny race (finding E). |
| **P2-7** Performances persist | ✅ Fixed | `cancelOtherHubPerformances` is exported and called from `enterExhibit` and `enterGapChamber`. |
| **P2-8** Pointermove cancels ceremony | ⏸ **Deferred** | Untouched. The audit marked it "may be intentional". |
| **P2-9** Maestro spark, duet, ring | ⚠️ Partial | Spark hidden and duet cancelled. The ceremony ring pulse is still unreachable. |
| **P2-10** Orb charge glow | ✅ Fixed | `Math.max(…, charge*0.65)`. |
| **P2-11** Keyboard input | ✅ Fixed | Blur clears state; modifier keys are ignored. No hotkey relied on Ctrl, Alt or Meta. |
| **P2-12** `?edition=` | ✅ Fixed | Validated in `boot` and `enterExhibit`. |
| **P2-13** QA hook args | ✅ Fixed | Arguments swapped to `(dt, simTime, camera)`. |
| **P2-22** Vite dev copy | ✅ Fixed | `isBuild` gate and a `path.sep` boundary check. |

## 4. New bugs and incomplete fixes

### P1
- **A. Hub plaque fallback crashes** (`player/src/hub/festival-hub.js:638`, throws at `:132`).
  - The fallback manifest has no `format`, `creator` or `description`, but `makePlaqueTexture` calls `manifest.format.toUpperCase()`.
  - A manifest fetch failure therefore throws a `TypeError` inside `Promise.all`, which fails `buildFestivalHub` and `boot()` exactly as before.
  - Only a missing `credits.json` is handled.
  - **Fix:** add `format`, `creator`, `description` and `stats` to the fallback, or guard those reads.

### P2
- **B. Post-load setup is unguarded** (`main.js:1580` and `:1480`).
  - The try/catch covers only the load call. The audit asked for everything after `clearExhibit()` to be wrapped.
  - A throw during sync setup leaves `mode` set with the hub hidden, a black screen and no toast.
- **C. The new test's pivot assertion is vacuous** (`converter.test.js:478` and `:492`).
  - `carPivot` resolves to `CAR.WLD#2`, which never rotates (max rotation 0.0 in both the old and new VM).
  - The test still guards the fix through its transition count, but not through the wrap assertion.
  - Audit item P2-21 (artifact-before-regenerate ordering) is also still open.
- **D. Time Lens during load, and no `sessionstart` resync** (`main.js:6104`, `xr-rig.js:125`).
  - `mode` is already `'exhibit'` while `bound` is still null, so the lens can be enabled during the load.
  - The bezel is not re-synced when a VR session starts.
- **E. `KeyboardSim.dispose()` can race an in-flight load** (`vrml-sim.js:126`).
  - The context is created after `await fetch`, so leaving mid-fetch leaks one AudioContext. The window is small.
- **F. Bone-chain highlight still churns every frame** (`main.js:6291`).
  - Fixed as a leak, but still allocates and frees GPU objects at frame rate.

## Deferred by Opus and still open

- **P2-8:** pointermove cancels homecoming and the ceremony.
- **P2-9:** the ceremony ring pulse (the other two parts are fixed).
- **P2-14/15/16:** converter output fixes (sculpture spin rate, TextureTransform, texture tint). They are intentionally left alone, which keeps archival output unchanged.
- **P2-17..20:** latent converter and VM semantics, with no shipped trigger.
- **P2-21:** test ordering.
- **Welcome FX explicit disposal helpers:** not added, but not needed. Whale and Temple welcome FX are added to `enhancedExtrasGroup` and `enhancedRoot`, and `bound.dispose()` frees them.
- Build-once bone-chain highlight.
- `sessionstart` bezel resync.

## 5. Recommendation

**Cleared to launch Pass 2 (Codex Astra 6.3 full-repo audit).**

Do these first, or tell Codex up front:
1. Patch finding A. It's about five lines and takes the P1-4 hub boot-failure fix from partial to complete.
2. Give Codex the deferred list above so it doesn't re-report P2-8, P2-14..21 and the other open items as new.
3. Ask Codex to specifically check the Original-edition stipple (P1-8), since no gated screenshot covers it.
