# Sprint 46 — Second-opinion QA review

**Verdict: NO-GO**

The sound engine is substantial, but archival isolation, keyboard handling, and BYO playback state have reproducible defects. The new engine is also missing from the tracked Git diff.

**Verification performed:** Full requested diff and source review, inspection of the supplied 1440×900 preview, SHA-256 verification of all eight archival baselines, and read-only Node probes using mocked Web Audio and media elements. No files modified. Live Playwright and physical Quest testing were not performed.

## P0 — Release blockers

| Finding | Evidence | Recommended fix |
|---|---|---|
| **New engine is untracked** | `player/src/main.js:16` imports `player/src/audio/megatripolis-sound.js`, which Git reports as `??`. The requested diff excludes all 1,325 lines. | Include the module in the commit and verify a clean-checkout production build. |
| **Original mode permits built-in synthesis** | `player/src/audio/megatripolis-sound.js:570–581,1292`. Both the playback guard and `origMuted` require Auto mode. Lock Deck bypasses them. My probe confirmed a synth gain target of `0.85` in Original + Lock. | Centralize archival eligibility independently of Auto/Lock. Apply it to scheduling, gain, pads and debug state. Preserve explicit BYO playback as a separate policy. |
| **Jam Pads bypass archival authorization** | `player/src/audio/megatripolis-sound.js:810–829`, `player/src/main.js:1446–1450,7923–7929`. All four pads accepted triggers in Original. My probe recorded 12 scheduled sources. Auto mode attenuates them downstream, but Lock allows audible output and the gain fade permits transition leakage. | Reject pad triggers before context creation or audio enabling. Disable pad controls in Original. Immediately silence or cancel pending synth voices and echo tails on archival entry. |
| **Typing a URL invokes museum controls** | `player/src/main.js:6996–7018,7033–7038,7059–7077,7186–7203`. Typing `https://music` invokes Hub, Photo, Audio and drawer shortcuts. Tab is intercepted in exhibits. Keyboard notes are intercepted even earlier. | Return at the beginning of `keydown` for editable elements, selects, ranges, buttons, contenteditable targets and IME composition. Preserve `keyup` cleanup. Keep Keyboard’s musical U binding outside controls. |

## P1 — Major functional defects

### 1. BYO reports successful playback when playback fails

`player/src/audio/megatripolis-sound.js:526–549,617–633,738–770`  
`player/src/main.js:1261–1278,1307–1311,1480–1491`

- `crossOrigin = 'anonymous'` requires a compatible server response.
- Catching `createMediaElementSource()` exceptions does not handle asynchronous CORS failures.
- Every relevant `play()` rejection is swallowed.
- `byoPlaying` becomes true before playback succeeds.
- Only `ended` has a media event listener. Natural advancement leaves the displayed title and active playlist row stale.

**Fix:** Drive transport state from `playing`, `pause`, `waiting`, `ended` and `error`, with a track-generation token for stale promises. Display actionable errors. For compatible direct-playback fallback, use a separate unrouted audio element without CORS mode, explicitly disabling spectrum and Hub reactivity while retaining mute and volume control.

### 2. Removing a paused track can resume the wrong file

`player/src/audio/megatripolis-sound.js:684–698,714–735,754–769`

**Reproduced:** Load A and B → play A → pause → remove A → press Play. The selected track becomes B, while the audio element still references A’s revoked Blob URL.

Object URLs are revoked on individual removal and disposal, which is good. The current media source is not consistently detached or replaced.

**Fix:** Pause, detach `src`, call `load()`, then revoke the removed URL. Bind the replacement track even when paused. Preserve the intended playback state.

### 3. Global mute desynchronizes the BYO transport

`player/src/audio/megatripolis-sound.js:617–633,641–650,754–770`  
`player/src/main.js:1496–1500`

Mute pauses the element but leaves `byoPlaying` true. Clicking BYO Play can consequently resume through `ensureAudioOn()` and immediately pause again through `toggleByoPlay()`.

**Fix:** Separate playback intent from actual media state. Make the Play command idempotent and derive the displayed state from media events.

### 4. Seeking freezes after interaction

`player/src/main.js:1381–1386,1505–1507`  
`player/src/audio/megatripolis-sound.js:793–806`

The spectrum loop avoids overwriting the focused slider, but focus commonly persists after mouse release. The thumb then stops advancing until blur. Live streams with infinite duration always display `0:00` and retain an ineffective seek control.

**Fix:** Track actual scrubbing through pointer capture, release, cancellation and keyboard completion. Resume progress updates immediately afterward. Disable seeking for non-seekable sources and display `LIVE` where appropriate.

### 5. Muted Hub reactivity is incomplete

`player/src/audio/megatripolis-sound.js:660–663,854–860,1253–1275`  
`player/src/hub/festival-hub.js:4252–4256`

Global Audio Off correctly returns zero reactive energy. However, setting volume to zero still produces `active: true` and scheduled beat pulses. My probe confirmed `beatPulse: 1` at zero volume. Failed BYO playback can also remain logically active.

**Fix:** Require positive effective volume, a running context and confirmed playback. Clear stored pulses on mute and source changes. Preserve the existing higher-priority Hub performance branches.

### 6. Temple ducking follows animation instead of playback

`player/src/main.js:1227,1281–1282,7420–7424`  
`player/src/audio/megatripolis-sound.js:590–595`  
`player/src/sim/vrml-sim.js:305–345,362–364`

The duck flag follows `TempleOrbSim.active`, including loading or failed audio. BYO is explicitly exempt. The drawer status is not refreshed when the flag changes.

The actual `willow1.wav` is **28.77 seconds**, while the existing orb simulation stops it after its 12-second cycle. That truncation predates Sprint 46.

**Fix:** Expose actual source-playing state from `TempleOrbSim`, duck and restore against those events, refresh the status, and explicitly establish whether BYO must also duck. Preserve the existing orb timing unless intentionally changing the archival behavior.

### 7. Quest users lack immersive deck controls

`player/index.html:48–141`  
`player/src/xr/xr-rig.js:266–273,333–348,381–384`  
`player/src/main.js:460–480`

The new controls are entirely desktop DOM-based. The immersive wrist HUD has no audio, transport or deck actions, and the session requests no DOM overlay.

**Fix:** Provide wrist controls for mute, play/pause, previous/next and source selection. Support playlist preparation before entering VR. Verify controller operation on an actual Quest.

## P2 — Correctness, performance and polish

| Finding | Evidence and fix |
|---|---|
| **TB-303 slide is unimplemented** | `player/src/audio/megatripolis-sound.js:943–949,1045–1070`. The calculated `dur` is discarded. Every note gets the same envelope and a fresh fixed-frequency oscillator. Pass duration and slide information into the voice and implement pitch glide between connected notes. |
| **Repeated distortion allocations** | `player/src/audio/megatripolis-sound.js:413–421,1062–1065`. Each qualifying note rebuilds a 256-float curve. Cache curves by overdrive value to reduce allocation and calculation overhead. |
| **Voice cleanup and incomplete disposal** | `player/src/audio/megatripolis-sound.js:970–1241,1306–1324`, `player/src/main.js:61`. Voices schedule stops, so an unbounded leak is **not proven**. However, there is no deterministic voice cleanup, disposal retains graph references and stale state, and the singleton has no teardown call. Track active voices, disconnect completed chains, clear media and graph references, reset flags and wire application/HMR teardown. |
| **Scheduler jitter and unnecessary wakeups** | `player/src/audio/megatripolis-sound.js:602–615,833–848,857–860`. The 25 ms timer continues during BYO and archival silence. A stall under 120 ms can schedule multiple overdue notes together. Pulses fire during lookahead, up to 100 ms early. Skip expired steps while preserving phase, timestamp visual pulses, and suspend scheduling when synthesis is ineligible. |
| **Car ignition modulation is stale** | `player/src/main.js:1226,2269–2275`, `player/src/audio/megatripolis-sound.js:854,946`. Ignition updates spatial audio without refreshing the deck’s `carRev` snapshot. Propagate the change directly. |
| **Volume disappears in Your Music** | `player/index.html:81–89,116–139`, `player/src/main.js:1290–1291`. The shared master-volume control sits inside the hidden synth panel. Move it into the common deck header. |
| **Photo mode leaves keyboard-accessible controls** | `player/src/style.css:493–503`, `player/src/main.js:1658–1665,1361–1365`. Visual hiding and pointer suppression are present, but invisible controls remain focusable and spectrum drawing continues. Apply `inert` or equivalent focus management and skip unnecessary rendering. |
| **Drawer height and portal obstruction** | `player/src/style.css:531–556`. The supplied preview shows approximately **305 px of unused space below the pads**. The fixed 344×764 px drawer obscures right-side portals. Use content-driven height with `max-height: calc(100dvh - 136px)` and internal scrolling. |
| **Readability and accessibility** | `player/src/style.css:581–614,677–686,838–845`, `player/index.html:75–78,123,133`. The preview’s cyan hierarchy is clear, but 10.5–11 px secondary text and small removal targets are weak for headset/browser use. Increase type and hit targets, label URL/seek controls, and implement accessible selected-mode semantics. |

**Archival and layout checks that passed**

- **8/8 pinned SHA-256 baselines matched** the existing files on disk. `tools/qa/capture_screenshots.py:26–52,3463–3465`. This verifies baseline integrity, not freshly rendered pixel equivalence.
- Keyboard Auto mode correctly defaults to quiet, preserving the existing `tone1.wav` playback path. `player/src/audio/megatripolis-sound.js:385–405,577–580`, `player/src/main.js:2066–2068`.
- The new toggle occupies the top-right HUD. Bottom dock markup and width rules remain unchanged, and the supplied Hub preview fits at 1440 px. `player/index.html:48–55,168–193`, `player/src/style.css:383–401`. Full exhibit-width regression testing remains outstanding.

## Top 5 Playwright assertions required before shipping

The existing harness exposes no Sprint 46-specific assertions despite the new debug hooks at `player/src/main.js:7920–7949`.

| # | Required assertion |
|---|---|
| **1** | **Archival isolation.** Enter Original with Auto and Lock active, trigger all four pads, and assert zero new synth sources, zero effective synth output, unchanged pad counters and preserved authentic audio. Recheck all eight hashes before and after. |
| **2** | **Keyboard isolation.** Use real sequential keystrokes to type a complete URL containing `h`, `u`, `p`, `m`, `e`, WASD and digits. Assert unchanged world, camera, edition, photo mode and audio. Verify native Tab, select and range behavior, including inside Keyboard. |
| **3** | **BYO lifecycle.** Load two local WAV fixtures, seek, pause, remove the current track, resume, auto-advance and remove everything. Assert actual media source, displayed title, active row, current time and exactly-once Blob URL revocation throughout. |
| **4** | **Failure and mute recovery.** Exercise CORS-denied, invalid-media and rejected-play fixtures. Assert truthful error/fallback UI, no false PLAYING state, working mute/resume, and zero Hub reactivity at both Audio Off and volume zero. |
| **5** | **Room routing and regression.** Assert Temple gain duck/restoration, Keyboard quiet/Jam transitions, single scheduler ownership after repeated toggles, drawer/inspector exclusivity, photo-mode invisibility and focus exclusion, and dock fit across Hub and dense exhibits at 1440×900 and smaller viewports. |

**Release gate:** Resolve all P0 and P1 findings, include the engine in Git, pass the five automated scenarios, and complete a physical Quest transport smoke test.
