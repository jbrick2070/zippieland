# Zippieland Full-Repo QA Audit — Gemini Helium (XHigh)

- **Commit Audited:** `42efa9a` (`main`, Sprint 48 — live on `https://jbrick2070.github.io/zippieland/`)
- **Reviewer:** Two parallel read-only `Gemini Helium (XHigh)` lanes (`Helium Audio/Hub/Gap/XR QA` & `Helium Core/Converter/Visuals QA`)
- **Live Pages Verification:** `LIVE_PAGES_OK=True` (`INDEX HTTP=200`, `MANIFEST HTTP=200`, `15` rooms / `59` MP3 stems, `studioPlaying: true`, `studioFallback: false`, live per-stem reactivity active, `0` console/page/HTTP errors)
- **Totals:** **0 P0 Critical** · **8 P1 High** · **22 P2 Medium** · **22 P3 Low/Polish**

---

## P0 Critical

None found in either Slice A or Slice B. Archival purity (Original 1990s hard zero, Split Lens, Time Lens, Gap Act V / `20e`), Sprint 48 reversible render transactions (`beginReactiveFx`/`endReactiveFx`), GLB 2.0 compliance, `sources/`/`credits/` read-only discipline, WebGL2 `fwidth()`, and `/zippieland/` subpath hosting all verified clean.

---

## P1 High (8)

### A-01 · Spatial anchor completely disabled across all 5 anchored rooms + wrong whale node ID
- **Location:** `player/src/main.js:7559, 7698–7705` (and `player/src/audio/megatripolis-sound.js:1115–1125`)
- **Mechanism:** `setSpatialAnchor(anchor)` expects `{ roomId, x, y, z, strength, maxDistance }` and rejects any call where `typeof anchor.x !== 'number'`. All 5 call sites in `main.js` pass 3 positional numbers instead (`(0, 9.95, -6.5)`, etc.), so `_spatialAnchor.active` is forced `false` every frame. Line 7698 also queries `'SCUBA/FISH.WLD#1'`, which does not exist in `exhibits/scuba/scene/scene.json` (actual whale placement ID: `"SCUBA.WLD>fish.wld@1#36"`, alias `"wh"`), and reads local `wn.position` instead of world position.
- **Fix:** Pass `{ roomId: state.exhibitId, x, y, z }` objects at all 5 sites, reuse `getWhaleNode()` + `getWorldPosition(_tmpAnchor)` for `scuba`, and validate `Number.isFinite(anchor.x/y/z)` in `setSpatialAnchor()`.

### A-02 · Gap WebXR gaze-dwell uses rig-local `activeCamera.position` instead of world position
- **Location:** `player/src/gap/museum-in-the-gap.js:2137`
- **Mechanism:** `rayDir` and `slotWorld` are computed in world space, but `toSlot.subVectors(slotWorld, activeCamera.position).normalize()` uses rig-local `activeCamera.position` (`camera` is parented to `xrRig.rig`). In WebXR after moving/teleporting, gaze-dwell breaks for Wing 1 Breath and Wing 2 Demos.
- **Fix:** Call `activeCamera.getWorldPosition(camWorldPos)` into a preallocated scratch `Vector3` and subtract `camWorldPos`.

### A-03 · Studio stem beat clock (`barFloat` / `_studioLastBeatIdx`) desyncs and freezes downbeats on BPM nudge
- **Location:** `player/src/audio/megatripolis-sound.js:2823–2833` (and `1630–1634`)
- **Mechanism:** `barFloat = (audioNow - this._studioStartAt) / ((60 / effectiveBpm) * 4)` jumps discontinuously on `nudgeBpm()`. Nudging 126 → 100 BPM at `t = 60 s` drops `barFloat` from `31.5` to `25.0` while `_studioLastBeatIdx` stays `31`, freezing downbeats and Hub ripples for ~15 s; nudging upward fires a spurious mid-bar downbeat. `rs.bpmPhase` is also never reset to `0` when leaving studio stems.
- **Fix:** Accumulate `_studioBarPhase += dt * (effectiveBpm / 240)` each tick (scaled by actual `playbackRate`), fire `downbeat` on wrap `>= 1`, and reset `rs.bpmPhase = 0` outside studio-stem mode.

### A-04 · `Tab` key hijacked in all exhibits to toggle Edition — breaks keyboard navigation
- **Location:** `player/src/main.js:7345–7349`
- **Mechanism:** `else if (k === 'e' || k === 'tab')` calls `e.preventDefault(); setEdition(...)` inside any exhibit when focus isn't inside an `INPUT`/`TEXTAREA`/`SELECT`, trapping keyboard users on the first button.
- **Fix:** Remove `|| k === 'tab'` (keep `E` as edition toggle), or only intercept `Tab` when focus is on `document.body`/`#scene-canvas`.

### B-01 · Silent BSD-3 license notice omission on 5 live exhibits
- **Location:** `tools/converter/src/exhibit-builder.js:2698, 2797, 2908, 3016, 3102`
- **Mechanism:** `buildSlabWorldExhibit`, `buildCastleExhibit`, `buildTempleExhibit`, `buildStairwayExhibit`, and `buildSquisherExhibit` reference `'credits/notices/WEB3D_BSD_LICENSE.txt'` (missing `3`; real file is `credits/notices/WEB3D_BSD3_LICENSE.txt`). `readNoticeIfExists()` silently returns `null`, leaving `"notices": []` in all 5 live `exhibits/<id>/credits/credits.json` files.
- **Fix:** Fix all 5 paths to `'credits/notices/WEB3D_BSD3_LICENSE.txt'`, fail fast on missing required notice paths, and assert `credits.notices.length > 0` for all 13 exhibits in `converter.test.js`.

### B-02 · `ogre_gallery` discards `LINTEL.PLG` geometry while claiming it as recovered
- **Location:** `tools/converter/src/exhibit-builder.js:1899–1941`
- **Mechanism:** Parses `prism/LINTEL.PLG` into `linBlock`, records its stats and `RECOVERED` provenance claim, yet emits a synthetic `buildBoxGeometry([17.0, 0.72, 1.25])` instead of `linBlock`'s real geometry.
- **Fix:** Emit `linBlock` via `buildPlgBlockMesh(...)` (with matching scale/shift), OR remove `linBlock` from totals and re-tag the beam `NEW`/`RECONSTRUCTED`. *(Note B-15 topology gate in `sculptures-remember.js` if geometry changes!)*

### B-03 · `pack_studio_stems.py` breaks on Python 3.13+, drops 24-bit WAV stems, and deletes MP3s before validating input
- **Location:** `tools/audio/pack_studio_stems.py:22, 72, 122–123, 142`
- **Mechanism:** `import audioop` was removed in Python 3.13 (PEP 594); `sw in (1, 2, 4)` skips 24-bit PCM (`sw == 3`), causing `peak_rms == 0 < 40` to silently drop 24-bit stems; raw threshold `40` is unscaled by bit depth; `*.mp3` unlinking occurs before verifying the ZIP opens or `ffmpeg` succeeds.
- **Fix:** Replace `audioop` with `array`/`struct`/`numpy` supporting 8/16/24/32-bit PCM, normalize RMS to dBFS, and stage output in a temp dir before atomic swap.

### B-04 · Unread `stdout=subprocess.PIPE` deadlock risk across all 3 Playwright Python scripts
- **Location:** `tools/qa/capture_screenshots.py:113–114`, `tools/assembly/render_glb_ab.py:131–132`, `tools/assembly/render_reference.py:116–117`
- **Mechanism:** Vite is spawned with `stdout=subprocess.PIPE, stderr=subprocess.STDOUT` and never drained; filling the OS pipe buffer (~4–64 KB on Windows) deadlocks Playwright.
- **Fix:** Redirect to `subprocess.DEVNULL` or a log file handle closed in `finally:`.

---

## P2 Medium (22)

### Audio & DSP (Slice A)
- **A-05 · `megatripolis-sound.js:884–896`:** Studio LR4 110 Hz sub band always routes through the 2.7 ms alignment delay `_studioSubDelay`, while `_studioUpperHP2` connects directly to `_studioStereoDry` with 0 ms delay — causing ~107° phase shift at 110 Hz in Stereo mode. Crossfade delayed vs undelayed sub with `wetTarget`/`dryTarget`.
- **A-06 · `megatripolis-sound.js:901–911, 1505–1511`:** `_studioSynthSplit` and `_studioFxSplit` lack explicit 2-channel `speaker`-interpretation upmix gain nodes before `createChannelSplitter(2)`; any mono `synths`/`fx` stem collapses hard-left in 3D mode.
- **A-07 · `megatripolis-sound.js:1410, 1481–1485`:** `_studioEntryGain.gain.setValueAtTime(0.001, t0)` hard-chops an outgoing fading cached track at 40 ms (audible click). Fade in per-source on each new stem's `g.gain` instead.
- **A-08 · `megatripolis-sound.js:1525, 1732, 1738, 1757, 2051`:** Rolling dB AGC & spectral flux state (`_agcInit`, `_prevMagValid`, `_fluxMean`, `_fluxMad`) only reset in `setContext()`, not in `setMode()`, `setLockChannel()`, `setEngineSource()`, or `playTrack()`. Extract and invoke `_resetAgcAndFlux()`.
- **A-09 · `megatripolis-sound.js:1312–1328`:** `_applyStudioFilter` flips `BiquadFilterNode.type` instantaneously between `'lowpass'` and `'highpass'` across `0.48..0.52` while `frequency` is still ramping. Use dual series LP + HP biquads.
- **A-10 · `megatripolis-sound.js:1036–1043`:** `_playDirectFallback` sets `fb.volume = this.enabled ? this.volume : 0`, missing the `templeAudioActive` `0.35` duck multiplier. Call `_syncGainTargets()` after assigning `_activeAudioEl = fb`.

### Hub, Gap & XR (Slice A)
- **A-11 · `museum-in-the-gap.js:1387`:** `loadCommissionGlb()` removes procedural placeholder housings without disposing their geometries/materials. Traverse and dispose removed children before attaching Meshy GLBs.
- **A-12 · `museum-in-the-gap.js:1820–1845`:** `triggerMidnightPerformance()` does not call `stopMidnightEncore(true)` if `encore.mode !== 'idle'`, causing concurrent fighting over Wing 2 relics/banners/housing fade.
- **A-13 · `museum-in-the-gap.js:2631–2706`:** `highFive` and `waveBack` do not scale `handEchoMats`, `shockMat`, `hfBannerMat`, `wbBannerMat`, or `handCuffGlow` by `housingFade.alpha` during Archival Revelation (`20e`).
- **A-14 · `festival-hub.js:3657, 3664, 3785, 3865, 3958, 3997, 4090, 4203, 4395–4396`, `xr-rig.js:243–267, 450`, `main.js:7590`:** Per-frame heap allocations (`new Set(...)`, `.slice(0, 4)`, `new THREE.Color(...)`, `new THREE.Vector3(...)`, `new THREE.Matrix4(...)`) in Hub ceremonies and VR polling. Hoist reusable scratch objects / precomputed `card.accentColor`.
- **A-15 · `festival-hub.js:962–973` + `main.js:7209`:** Passive `pointermove` triggers `notifyUserActivity()`, which cancels `constellation.ceremonyActive` immediately on any 1 px mouse jitter. Cancel only `dream.active` on passive `pointermove`.

### Sims, Visuals, Converter, Tooling & CI (Slice B)
- **B-05 · `player/src/sim/vrml-sim.js:331–346`:** `TempleOrbSim._playAudio()` assigns `_activeSource`/`_activeGain` and fires `onAudioStart()` *before* attaching `src.onended` and calling `src.start()`. Re-entrant stop/mute disconnects before `src.start()`, and a throw into `catch {}` leaves `isAudioPlaying === true` & `templeAudioActive: true` stuck. Attach `onended`, call `src.start()`, verify `gen === this._audioGen && !this.muted`, then commit refs & invoke `onAudioStart()`.
- **B-06 · `player/src/sim/vrml-sim.js:125–127, 141–147, 158–181`:** `KeyboardSim` resumes `AudioContext` without re-checking `!this.muted`, creates `AudioContext` after `await fetch`, doesn't disconnect `src`/`gain` in `onended`, and leaves `ensureAudioLoaded().then(...)` without `.catch()`.
- **B-07 · `player/src/visuals/edition-binder.js:554, 1499`:** `beginReactiveFx()` sets `_rxState.saved = true` *before* populating `_rxSaved` (a mid-function throw would restore uninitialized defaults in `finally`); `setGroupClipping()` checks `isMesh || isPoints || isLine` and omits `isSprite`.
- **B-08 · `player/src/sim/hand-rig.js:84, 177, 209–245`:** `applyXrHand()` allocates ~30 `Vector3`s + 22 `Euler`/`Quaternion`s per frame (~4,680 allocs/sec at 90 Hz); `curlAngle` returns `-90°` on coincident joints instead of `null`; sets `xrActive = true` even if all joints are `null`; `step(dt)` doesn't clamp negative `dt`.
- **B-09 · `tools/converter/src/color-palette.js:187–191, 202–206`:** For `ss === 2` (`metallic`) and `ss === 3` (`transparent_pattern`), `shadeIndex` uses 5-bit `shadeMetal5` while RGB reads 4-bit `SHADE_RAMP[shadeTop4]`, risking mismatch. Verify against `ogre41_COLOR.DOC` / `COLORS.DOC` and align.
- **B-10 · Converter parser latent edge cases:** `wld-parser.js:102–109` (`splitAnimArgs` non-overlapping `,,,` regex), `wld-parser.js:856` (`polyobj`/`polyobj2` comma spacing), `wld-parser.js:408` (missing trailing `flushAnimation()`), `fig-parser.js:33–42` (`parsePlgfileAttr` consuming keywords), `plg-parser.js:88–107` (missing `NaN`/bounds checks), `glb-writer.js:90–112` (empty `indices` emitting `min:[null], max:[null]`), `vrml-parser.js:174–184` (`Inline` missing cycle guard/path containment), `exhibit-builder.js:1697–1713` (hardcoded WAV `fmt ` offsets & zero-div risk), `exhibit-builder.js:2601` (comment-dependent regex on `slabs.wrl`).
- **B-11 · `tools/audio/pack_studio_stems.py:30–31, 86, 179–182` & `manifest.json`:** Hardcoded Windows paths, `fade_out_start` uses room `max_dur` (shorter stems skip fade-out), `durationSec` stores WAV duration rather than encoded MP3 duration, and `manifest.json` omits `bpm` (separate from `megatripolis-sound.js`).
- **B-12 · `.github/workflows/deploy-pages.yml:32–34`:** CI deploys `player/dist` (`247.42 MB / 150 files`) without running converter/VM checks or monitoring bundle size.
- **B-13 · `tools/qa/capture_screenshots.py:68–84, 165–689, 213`:** `xray_enabled_clean` is hardcoded `True`; missing automated assertions for Sprint 48 reactive FX, `credits.json` notices, `manifest.json` 59 stems, `/zippieland/` subpath serving; `wait_for_function` lacks explicit timeouts in 10+ spots; POSIX `kill_proc_tree` only terminates `npm`; `render_glb_ab.py` & `render_reference.py` lack console/page error listeners.
- **B-14 · `player/src/visuals/underwater-fx.js:337, 349–398`:** `createAmbientMicroBubbles` accumulates floating-point X drift with no `baseX` anchor; `UnderwaterAmbience` lacks `dispose()` to close its `AudioContext`.
- **B-15 · `cathedral-of-light.js:304–312`, `room-remembers.js:368–378`, `sculptures-remember.js:444–456`:** Hardcoded exact mesh/vert/tri topology checks silently disable showcases (returning `false` with no warning) if converter counts ever change.

---

## P3 Low / Polish (22)

### Slice A (11)
- **A-16 · `megatripolis-sound.js:3020–3075`:** Explicitly `.disconnect()` permanent graph nodes (`_byoSourceNode`, `_byoUpmix`, `_byoSplitter`, `_studioSynthSplit`, `_studioFxSplit`, `sgL/sgR/fgL/fgR`) in `dispose()`.
- **A-17 · `megatripolis-sound.js:1995–2015`:** Reset `this._stemDecodingGen = 0` in `removeTrack()` when removing the currently decoding stem pack.
- **A-18 · `megatripolis-sound.js:689–690`:** Duplicate `this._beatPulse = 0;` line in constructor.
- **A-19 · `megatripolis-sound.js:1343–1356`:** Clear `_studioFailed` entries when `_ensureStudioManifest()` succeeds.
- **A-20 · `megatripolis-sound.js:1605`:** `_kbdMidDip` (-3.5 dB @ 1500 Hz) applies only to studio stems, not Live 90s Synth.
- **A-21 · `main.js:455–462`:** `onInspectorToggle` should call `setSoundDrawerOpen(false)` so `aria-expanded="false"` resets on `#btn-sound-deck`.
- **A-22 · `index.html:52, 90, 129, 161, 164, 173` + `main.js:1690`:** A11y polish — `#byo-dropzone` missing `tabindex="0" role="button"`; `#btn-inspector` missing `aria-expanded`/`aria-controls`; `#inspector-drawer` missing `aria-label`; `#btn-close-inspector` missing `aria-label`; `#toast-banner` missing `role="status" aria-live="polite"`; `#btn-sound-react` missing `aria-labelledby`; global `Escape` handler to close drawers & return focus.
- **A-23 · `main.js:1889–1938, 1956–1976, 2013+`:** Track `playGapDescentCurtain` and delayed chime `setTimeout` IDs and clear on navigation.
- **A-24 · `main.js:1789`:** Clear `state.origLightsGroup` / `state.enhLightsGroup` inside `clearExhibit()`.
- **A-25 · `spatial-audio.js`:** Add `dispose()`, disconnect `o` in `playChime` `onended`, and confirm whether spatial ambience should remain enabled in Original 1990s mode.
- **A-26 · `journey-recollection.js:711`:** Use `activeCam.getWorldPosition()` instead of rig-local `activeCam.position` for distance comparison.

### Slice B (11)
- **B-16 · `advanced-shaders.js:385`:** Unused `uReactiveGain` uniform in `createLaserBeamMaterial`.
- **B-17 · `edition-binder.js:449, 543, 603–604, 1083, 1118` & `exhibit-builder.js:1844`:** Dead code (`disableClipping()`, `isSeaweed`, `reactiveRingBaseColor`, `reactiveRingBaseOpacity`, `colScale`).
- **B-18 · `vr386-vm.js:52, 88, 159–166`:** Redundant `isMulti ? 1 : 1`, loose `==`/`!=` in `_checkCondition`, zero `worldScale` guard, `moveto` 6-arg wrap parity.
- **B-19 · `vrml-sim.js:362, 426`:** Zero-cycle guards for `orbScaleCycle` / `cycleInterval`.
- **B-20 · `castle-awakens.js:20, 972, 1062`:** Per-frame `new THREE.Vector3` in XR idle, float equality `Math.abs(c.cx) === 15`, `InstancedMesh` count mismatch if `wCount === 0`.
- **B-21 · `first-touch.js:836, 891–892`:** Comment mismatch on `holdForXrOpen`; per-joint `Vector3` alloc in XR polling.
- **B-22 · `room-remembers.js:1092, 1098, 1104, 1158` & `sculptures-remember.js:936`:** Floor `LineSegments` `setDrawRange` count to even vertex pairs.
- **B-23 · `wld-parser.js:33` & `exhibit-builder.js:2376`:** Sort `fs.readdirSync()` for case-sensitive FS determinism.
- **B-24 · `cathedral-of-light.js:249` (+ `room-remembers.js`, `sculptures-remember.js`):** Empty `if` block and unused `ownedInstances` arrays.
- **B-25 · `run_tatami_pbr.py:12, 27–29, 58, 63`:** Hardcoded machine paths & minor dead code (`shutil`, `yy, xx`, overwritten `grid`).
- **B-26 · `vite.config.js`:** Guard `decodeURIComponent` against malformed `%` escapes.

---

## Verified Clean Highlights
- Original 1990s archival purity (`_isArchivalMuted()`, `reactive.active === false`, Split Lens & Time Lens isolation, Gap Act V / `20e` `accentLightsMaxIntensity == 0`).
- Sprint 48 reversible render transactions (`beginReactiveFx`/`endReactiveFx`) across all 13 exhibits: 100% uniform/property name match, symmetric restore, `try/finally` at all 5 render sites, zero per-frame allocations, zero mutation of `originalRoot`/`origNodes`/`xrayRoot`.
- All 15 rooms / 59 MP3 stems (`106,947,386` bytes) match `manifest.json` byte-for-byte with 0 missing / 0 unlisted.
- GitHub Pages `/zippieland/` subpath hosting (`base: './'`, `.nojekyll`, `assetUrl()`).
- WebGL2 `fwidth()` compatibility on Quest 3 Adreno & SwiftShader (`three@0.188.0`).
- GLB 2.0 binary alignment/spec compliance, read-only `sources/`/`credits/` guarantee, core REND386 math/winding, and showcase GPU disposal.
- `studio-ref.js` / `studio-ref.html`, `pagehide` bfcache safety, `keydown` input isolation, `photo-mode` `inert`, XR rig-parented `camera` discipline, `navSeq` async guards, XSS-safe `escapeHtml`/`textContent` usage, and Quest beat haptics comfort gating.
