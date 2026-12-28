# Read-only QA audit, Pass 2 (Sprints 46–47 sound system): D:\zippieland

I changed no files and ran nothing: no tests, no screenshot capture, no browser. Everything below comes from reading the code. I have not re-verified the "85/85" or "14/14" figures in the commit messages. `research/Opus_Pass2_FullRepo_SpatialAudio_QA.md` is still an empty file. I left it alone because this audit is read-only.

## Verdict: **CONDITIONAL GO**

There are no P0s. The Original-edition mute holds in Auto mode, Lock mode and on the pads, and disposal is sound. Five P1s should be fixed before calling this release-grade:
- three are new bugs in the sound engine (P1-1 to P1-3);
- two are older WebXR camera bugs (P1-4 and P1-5).

---

## P1

**P1-1: The synth never starts if audio is first switched on while the synth is gated off.**
- **Where:** `megatripolis-sound.js:1011` only creates the AudioContext when `_shouldSynthPlay()` is true. `_syncGainTargets()` then returns early at `megatripolis-sound.js:938` (`if (!this.ctx …) return;`), before `_ensureScheduler()` at line 982.
- **Repro:** Load the page, open the Sound drawer, click **Your Music**, press **M**, then click **Auto Room**. Nothing plays.
  - The same happens if audio is first switched on inside the Keyboard exhibit (quiet by default) and you then toggle **Kbd Jam**.
  - It also happens if audio is first switched on in an Original-edition exhibit and you then go back to the Hub.
- **Pads too:** `triggerPad` (line 1495) creates the context with `masterGain` and `synthGain` both at 0. It never syncs the gains, so the first pad hits are silent.
- **Fix:** In `_syncGainTargets`, when `!this.ctx`, call `this._ensureCtx()` if `this.enabled && (this._shouldSynthPlay() || this.mode === 'byo')`; only return if the context is still missing. Also call `this._syncGainTargets()` at the end of `triggerPad`.

**P1-2: A direct (non-CORS) stream leaves `byoDirectStream` set, which turns off Hub light reactivity and the spectrum in Auto and Lock modes.**
- **Where:** `setMode` (lines 1044–1058) and `setLockChannel` (lines 1060–1066) never clear the flag. Three checks read it without looking at the mode:
  - `getSpectrumBins` (line 1984);
  - `getReactiveEnergy` (line 1996);
  - the spectrum colour in `main.js:1456`.
- **Repro:** In Your Music, load an https MP3 from a server that doesn't send CORS headers, so playback falls back to a direct stream. Click **Auto Room**. The synth plays, but `getReactiveEnergy().active === false`, the Hub's beat-driven pulsing stops, and the spectrum is a flat grey.
- **Race version:** Click **Auto Room** while an http(s) `el.play()` is still pending. `pause()` rejects that play with AbortError. The catch block (lines 1350–1356) doesn't check the error type, so it calls `_playDirectFallback`, which sets the flag and starts loading the stream.
- **Fix:**
  - Gate the three checks on `this.mode === 'byo' && this.byoDirectStream`.
  - In the play catch, `return` on `err.name === 'AbortError'`, and only take the CORS fallback for `NotSupportedError` or `SecurityError`. A NotAllowedError (autoplay block) currently also takes the fallback and needlessly loses the spectrum and 3D.

**P1-3: Stem-pack auto-detection bundles ordinary songs together and plays them at the same time.**
- **Where:** `megatripolis-sound.js:1105-1111`. The regex `/drum|kick|perc|bass|sub|synth|key|other|vox|vocal|fx|…/i` matches anywhere inside a filename.
- **Repro:** Drop `Drum and Bass Classics 1.mp3` and `Drum and Bass Classics 2.mp3`, or `Another Brick in the Wall.mp3` ("other") and `Subterranean Homesick Blues.mp3` ("sub"). They become one "3D Stem Pack" and play on top of each other.
- **Fix:** Only auto-bundle when all three hold:
  - each file's name, minus its role suffix, shares the same stem (as in `addStemPack` line 1137);
  - the role is a whole token (`/(^|[_\-\s.])(drums|bass|other|vocals|…)(\.|$)/i`);
  - at least two *different* roles are detected.

  Otherwise add the files as separate tracks. The explicit **Load 3D Stems** button stays as the way to force a pack.

**P1-4 (older bug in `xr-rig.js`, WebXR): Symphony of Thirty triggers by itself in VR at the Hub, and its tempo is stuck at maximum.**
- **Where:** `main.js:7380` passes `renderer.xr.getCamera()` to `getConductPoseState`, which calls `cam.updateWorldMatrix()` and `getWorldPosition` (`xr-rig.js:218-222`).
- **Why:** That XR camera has no parent in the scene, so three.js copies its local matrix straight into its world matrix (`Object3D.js:1271`). The "head" therefore comes out in rig-local space (y ≈ 1.6). The controllers come out in world space, and the VR Hub places the rig at y = 4.2 (`main.js:1790`).
- **Result:** `lRel ≈ 4.2 > 0.10`, so `bothRaisedAboveHead` is always true. Symphony fires about 0.6 s after both controllers appear, and `leftRelY` pins the tempo at its maximum (`main.js:7393`).
- **Fix:** Pass the rig-parented `camera`, as `main.js:7438` already does. three.js writes the head pose into it relative to the rig during each render (`WebXRManager.js:721-736`), so its world pose is correct, one frame late.

**P1-5 (older bug in `spatial-audio.js`, WebXR): Object sounds (whale, car, dragon, chimes) come from the wrong place in VR, and turning audio on breaks the Hub's gaze ray.**
- **Where:** `spatial-audio.js:185-187` calls `getWorldPosition`, `getWorldQuaternion` and `getWorldDirection` on the same parentless XR camera.
- **Wrong positions:** This returns the rig-local pose. The emitters are placed at world positions (`main.js:7536`, `main.js:7544`). The rig sits wherever the desktop camera was (`main.js:475`), so in Scuba it is about 76 m from the origin, and snap-turn yaw (`xr-rig.js:411`) is never included.
- **Gaze ray:** The same call overwrites the XR camera's `matrixWorld` with the local pose *before* `hub.update`. The Hub's gaze ray (`festival-hub.js:4158`, `setFromCamera`) is then about 28.6 m off, but only while audio is on.
- **Fix:** Pass `camera` instead of `renderer.xr.getCamera()` at `main.js:7371` (and `:7372`, `:7376`, `:7435`, `:7574`). Keep the XR camera for projection only. Copying spatial-audio's `getWorld*` calls is **not** a valid fix.

---

## P2

**Sound engine (`megatripolis-sound.js`)**
1. **WebXR stage stays fixed to the rig.**
   - `updateListener` (lines 836–872) uses the XR camera's `.position` and `.quaternion`, which are in rig space. Because `_stageOrigin` is taken from the same position, sliding around doesn't break the sound. The PA simply moves with you and the 14 m recenter never fires in VR.
   - After a snap turn the audio doesn't rotate, but the world you see does.
   - Moving from desktop to VR changes the position by less than 14 m, so the stage keeps its old offset.
   - Fix: pass the world pose of `camera` (same fix as P1-5).
2. **Stage recentering is an instant jump.** Lines 867–871 jump the stage, and `setPannerPos` uses `setValueAtTime`. At 28 m/s WASD (car, scuba) the whole PA hops about every 0.5 s, and the Scuba current ride (`main.js:7564`) causes repeated hops. Fix: lerp the origin, or use `setTargetAtTime(…, 0.15)`.
3. **A mono file only plays from the left PA in 3D mode.** In lines 786–789, the ChannelSplitter is explicit/discrete, so with mono input its second output is silent. Fix: set the source's or a pre-gain's `channelCount=2, channelCountMode='explicit', channelInterpretation='speakers'` before the splitter.
4. **Stems keep playing silently after you leave mid-decode.** `setMode` (line 1049) and `setEnabled(false)` (line 1025) don't increment `_byoGen`. A decode in progress (lines 1185–1199) finishes and starts the stems silently. Switching back to **Your Music** then makes them audible mid-song, with `byoIntentPlay=false`. Fix: increment `_byoGen` in both, and after decoding check `if (!this.enabled || this.mode!=='byo' || !this.byoIntentPlay) return;`.
5. **Pressing Play during a decode decodes the same stem twice.** Play shows "LOADING", but `toggleByoPlay` restarts the decode. The old call still saves its buffer, while the new call is already decoding the same stem.
6. **Decoded stem buffers are never freed.** They are kept for every pack in the playlist (lines 1196 and 1286); a 5-minute 4-stem pack is about 420 MB of float32. This is a memory risk on Quest. Fix: clear `st.buffer` for packs that aren't current when `playTrack` switches.
7. **Pads report success when silent.** `triggerPad` returns `{ok:true}` even when `synthGain` is 0: Auto + Keyboard quiet default (line 928), or Your Music mode. Fix: return `{ok:false, reason:'quiet'}`, or let pads bypass the quiet gate.
8. **`_pulseQueue` grows without limit outside the Hub.** The scheduler adds to it (lines 1547 and following), but only `getReactiveEnergy` drains it, and main.js only calls that in the Hub (`main.js:7377`). Fix: drop entries older than `currentTime - 0.5` inside `_scheduleStep`.
9. **HRTF panners run even in stereo mode.** All 12 keep processing even when wet gain is 0 (lines 624–648). This costs CPU on Quest. Fix: disconnect the panner path when `spatialMode==='stereo'`.
10. **`setLockChannel` doesn't stop BYO playback.** Lines 1060–1066 don't stop it, and the Original-edition branch in `main.js:1484-1486` sets `mode='lock'` directly without syncing gains. This is not reachable from the UI today, because the select is hidden in Your Music mode, but it is reachable through the API.

**Wiring (`main.js`)**

11. **Seeking a stem pack restarts it on every drag tick.** `main.js:1648-1650` calls `seekTo` on every `input` event, and for stem packs that rebuilds every source each time (line 1446), which stutters. Fix: seek stems on `change` only.
12. **Back/forward navigation can leave the sound system dead.** `main.js:1652` calls `dispose()` on `beforeunload`. If the page is restored from the browser's back/forward cache, the system stays disposed for the rest of the session. Fix: `pagehide` with `if (!e.persisted) dispose()`.

**Accessibility, CSS and keyboard**

13. **Stem pills lose focus and announce no state.** `syncSoundDrawerUI` rebuilds them with `innerHTML=''` on every update (`main.js:1335-1346`), so clicking a pill drops keyboard focus. The pills also have no `aria-pressed`.
14. **Missing ARIA and nested controls in the drawer markup.**
    - `index.html:49` has no `aria-expanded` or `aria-controls`.
    - `index.html:72` has no `aria-live="polite"`.
    - `index.html:71`: the canvas has no `aria-hidden`.
    - `index.html:120` is a `role="button"` dropzone that contains other buttons (nested interactive controls).
15. **Tab doesn't move focus in exhibits (older bug, made worse by the drawer).** On buttons, Tab is caught to toggle the edition (`main.js:7220`), so keyboard users can't tab through the drawer.
16. **U doesn't open the drawer in the Keyboard exhibit.** U is a note key there (`exhibits/keyboard/scene/scene.json:346`, swallowed at `main.js:7168`), even though the chip's tooltip advertises "(U)".
17. **Photo mode: chips and dock are invisible but still tabbable.** `#hud-top-right` and `#hud-dock` are hidden with opacity and pointer-events only (`style.css:494-503`), and only the two drawers get `inert` (`main.js:1808-1811`).

**QA, tooling and older items**

18. **No automated QA covers the sound system.** `capture_screenshots.py` has 799 `evaluate(` calls but no reference to sound or audio. The test hooks at `main.js:8085-8133` are used only in `research/Sonnet_Sprint46_SoundSystem_Review.md`.
19. **Older:** spatial-audio's NEW object sounds also play in the Original edition (`main.js:1223-1224`). The underwater ambience is limited to Enhanced (`main.js:1221`). This is inconsistent with the 1990s archival rule; please confirm whether it is intended.

---

## Verified clean
- **Forward/up maths:** in `updateListener` (lines 840–845) it correctly works out −Z forward and +Y up for three.js.
- **Original-edition mute:**
  - `_isArchivalMuted` doesn't depend on the mode, and the hard cut on `synthGain` includes the delay tail (lines 945–950).
  - The scheduler stops itself (line 1518).
  - Pads are guarded in the UI and in the engine (lines 1489 and `main.js:1544`).
  - The Lock select's Original-edition branch can't play anything.
- **3D ↔ stereo switch:** a matched wet/dry `setTargetAtTime` pair on both the synth and BYO paths, no clicks.
- **Stems:** each stem connects to both its panner and the stereo path (lines 1226–1227).
- **Pause/resume offset:** correct for stem packs (lines 1027 and 1376).
- **`removeTrack`:** stops, detaches and calls `load()` *before* revoking the Blob URL, and binds the replacement track while paused.
- **`dispose`:** clears timers, generations, elements and Blob URLs, then closes the context. Every event handler checks `_disposed`.
- **Generation guards:** a play rejected from an older `playTrack` is ignored, and the CORS error event plus the play-catch don't both run the fallback.
- **Temple ducking:**
  - `TempleOrbSim.isAudioPlaying` (`vrml-sim.js:305`) is polled every frame.
  - The one place that clears `templeOrbSim` (`main.js:1712`) is followed by `updateAudioRouting()` on every way into an exhibit (`main.js:1792`, `1968`, `2391`), so the duck can't get stuck.
- **Car ignition:** `startCarIgnition` → `carRev` flows through, and resets on leaving the exhibit through `spatialAudio.setExhibit`.
- **Hub reactivity:** guarded by `reactiveEnergy?.active` and capped at 0.04 (`festival-hub.js:4252`).
- **Key handling:** keydown ignores INPUT, TEXTAREA, SELECT, contentEditable and IME composition, and Esc leaves the field.
- **Drawers:** they close each other (`main.js:457`, `main.js:1254`). The sound drawer's height (`top: 58px`, `100dvh - 136px`) matches the inspector's `bottom: 78px`.
- **Unchanged areas:**
  - `tools/converter/` has no changes since `638658d`;
  - the bottom dock rules weren't touched;
  - `xr-rig.js` session hooks reset the rig on `sessionend`.
- **Not checked:** I didn't look at narrow-width overlap between the top-right chips and the brand panel (`style.css` has no `@media` rules), or at old browsers without `dvh` support.
