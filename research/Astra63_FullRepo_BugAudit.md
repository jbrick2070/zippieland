# Zippieland — Pass 2 independent post-fix bug audit

**Branch:** `main`  
**HEAD:** `638658d15048ace5ec178934cb5f799274c46516`  
**Comparison:** `56b5104..638658d`  
**Audit mode:** Read-only. No files modified.

## 1. Executive verdict — HOLD

The Car Ride fix works, the Original-edition stipple restoration is mechanically sound, and the archival files remain unchanged.

**The principal release blocker is the WebXR Time Lens.** Although the renderer now allocates a stencil buffer, Three.js clears that buffer immediately before rendering the Original pass. I reproduced this behavior using the installed Three.js 0.188.0 background-rendering implementation.

I also confirmed additional WebXR input, audio, lifecycle, and archival interaction defects.

### Confirmed findings

| Severity | Count | Assessment |
|---|---:|---|
| P0 | **0** | No catastrophic regression confirmed |
| P1 | **5** | Significant functionality or loading failures |
| P2 | **16** | Reproducible correctness, lifecycle, and fidelity defects |
| **Total** | **21** | Including incomplete fixes with newly established failure mechanisms |

The intentionally deferred findings are excluded.

### Archival and QA verification

| Check | Result |
|---|---:|
| Requested branch and HEAD | ✅ Exact match |
| `git diff --name-only b9aa52c -- sources credits` | ✅ 0 files |
| Changes to `exhibits/` or `commissions/` across the audited fixes | ✅ 0 files |
| Independently recomputed archival PNG SHA-256 | ✅ 8/8 |
| QA report archival hashes | ✅ 8/8 |
| QA report boolean assertions | ✅ 85/85 |
| Console errors | ✅ 0 |
| Page errors | ✅ 0 |
| Screenshot inventory | ✅ 87 PNGs |
| In-memory converter reproduction | ✅ 13/13 GLBs byte-identical |
| In-memory converter output comparison | ✅ 66/66 outputs equivalent |
| Simulated showcase completion | ✅ 13/13 |

**Evidence limitation:** The committed QA report was last updated in `ee0cdac`, before the final `638658d` follow-up. I independently exercised the current code through read-only Node harnesses using the actual shipped GLBs and Three.js modules, with simulated browser, renderer, and audio interfaces. I did not perform a fresh browser screenshot run or physical headset test.

---

## 2. Assessment of the Pass 1 fixes

| Pass 1 item | Assessment |
|---|---|
| P0-1 Car lap stall | ✅ Fixed and independently reproduced |
| P1-1 Figures highlight leak | ✅ Geometry and material disposal fixed |
| P1-2 Exhibit and Gap resource leaks | ⚠️ Substantially fixed. Shared Sprite geometry is still incorrectly disposed |
| P1-3 Navigation race | ✅ Sequence guards reject stale exhibit and Gap results |
| P1-4 Load failure handling | ⚠️ HTTP fallback improved. Error notifications disappear and malformed metadata can still abort boot |
| P1-5 Inspector crash | ✅ Fixed |
| P1-6 Hub and Gap audio | ⚠️ Audio enabled, but listener coordinates remain stale outside exhibits |
| P1-7 VR Time Lens stencil | ❌ Still broken through a separate Three.js clearing mechanism |
| P1-8 Original pattern transparency | ✅ Verified against all affected shipped meshes |
| P1-9 Palette normalization | ✅ Correct |
| P1-10 World-space split plane | ✅ Mathematical correction is sound. XR camera timing remains problematic |
| P2-1 Time Lens state | ⚠️ Normal transitions fixed. XR session entry still misses synchronization |
| P2-2 VR toggle | ✅ Pending guard, exception handling, and successful exit behavior fixed |
| P2-3 XR rig reset | ⚠️ Rig reset works. Desktop camera pose is not restored |
| P2-4 Spatial listener | ⚠️ World-space conversion correct. Update placement remains incomplete |
| P2-5 Temple overlap | ⚠️ Active-cycle guard works, but the WAV outlives the visual cycle |
| P2-6 AudioContext cleanup | ⚠️ Context closure fixed. HTTP-error retry remains broken |
| P2-7 Hub performance cancellation | ✅ Navigation cancellation works |
| P2-9 Maestro spark and duet cancellation | ⚠️ Some interruption paths still bypass cleanup |
| P2-10 Orb charge | ⚠️ Opacity fixed. Parent scaling suppresses the visible halo |
| P2-11 Keyboard input | ✅ Blur and modifier handling fixed |
| P2-12 Edition URL validation | ✅ Fixed |
| P2-13 QA update arguments | ✅ Fixed |
| P2-22 Vite build-only copying | ✅ Fixed |

### Car Ride regression verification

I compared the current VM with an in-memory variant that omitted the new rotation wrapping.

| Simulation duration | Without wrapping | Current HEAD |
|---|---:|---:|
| 120 seconds | 5 transitions | 11 transitions |
| 600 seconds | 5 transitions | 55 transitions |

The current Car simulation remained within the intended rotation bounds. The same 600-second comparison found no animation-track state divergence in Room, SCUBA, Figures, or OGRE Gallery.

The revised converter test now checks every node's rotation axes, addressing Sonnet's concern about the unused pivot assertion.

---

## 3. Special investigation — P1-8 Original pattern transparency

**Verdict: FIXED at the geometry and material level.**

Relevant implementation:

- `player/src/visuals/edition-binder.js:55–77`
- `player/src/visuals/edition-binder.js:462–510`
- `player/src/visuals/edition-binder.js:582–616`
- `player/src/visuals/procedural-pbr.js:374–400`

I loaded the actual GLBs through Three.js's `GLTFLoader`, exercised the current edition binder, and inspected the generated Original materials and UV attributes.

### Affected geometry

| Exhibit | Patterned meshes | Triangles | Degenerate UV triangles |
|---|---:|---:|---:|
| Room | 4 | 8 | 0 |
| Car | 1 | 8 | 0 |
| SCUBA | 8 | 54 | 0 |
| **Total** | **13** | **70** | **0** |

Confirmed placements:

- **Room:** `ROOM5.WLD#11`, `#15`, `#20`, `#23`
- **Car:** `CAR.WLD#29`
- **SCUBA:** `fish.wld@1#36`, `#66`, `#115`, `#117`, `#119`, `#121`, `#123`, `#125`

Every affected mesh reached the intended material branch with:

- `MeshBasicMaterial`
- `alphaMap` assigned
- `alphaTest = 0.2`
- `opacity = 0.72`
- `RepeatWrapping`
- Texture repeat `(6, 6)`
- Nondegenerate projected UV coordinates

I additionally sampled the projected triangles against the generated stipple pattern.

| Exhibit | Estimated surviving sample coverage |
|---|---:|
| Room | 24.76–25.74% |
| Car | 24.45–25.28% |
| SCUBA | 22.40–28.01% |

These results eliminate the previous constant-UV, all-fragments-discarded failure.

### Archival assessment

The geometry cloning order is correct. Enhanced and X-Ray hierarchies are cloned before Original receives its new UV attributes. The cached pattern texture is excluded from exhibit disposal.

Three.js samples the **green channel** of `alphaMap`. The generated white and transparent canvas pixels provide the required mask.

The remaining qualification is visual fidelity. This implementation provides object-space projected stippling, while an exact period screen-door effect would require independent historical verification. I found no evidence justifying a further rendering change during this pass.

**Recommended regression gate:** Add dedicated Original-mode captures of the four Room apertures, Car glass, and the affected SCUBA geometry, alongside an assertion that every patterned triangle has valid projected UV area. Preserve the existing eight pinned images.

---

# 4. Newly confirmed bugs

## P1 — Significant defects

### P1-A — WebXR Time Lens destroys its own stencil mask

**Files**

- `player/src/main.js:7148–7191`
- `player/src/visuals/edition-binder.js:1355–1374`
- `player/node_modules/three/src/renderers/webgl/WebGLBackground.js:122–158`

**Classification:** Incomplete Pass 1 P1-7 fix.

The final Original rendering pass assigns a `THREE.Color` to `scene.background` at line 7173.

Three.js treats a color background as a forced clear, even when `renderer.autoClear` is false. Its background renderer consequently clears the color, depth, and stencil buffers.

I executed this path against the installed `WebGLBackground` implementation and recorded:

| Pass | `autoClear` | Actual clearing |
|---|---|---|
| Enhanced | `true` | Color, depth, stencil |
| Aperture mask | `false` | None |
| Original | `false` | **Color, depth, stencil** |

The final clear removes the previously rendered Enhanced scene and destroys the stencil reference that Original materials require.

**Reproduction:** Enter an immersive session, activate Time Lens, and inspect the three render passes.

**Minimal fix:** Keep `scene.background = null` throughout the stencil-composited Original pass. Draw the Original background using a stencil-tested background primitive or equivalent masked pass. Restore the previous background after composition.

**Release gate:** Verify both eyes on a physical headset.

---

### P1-B — Entering and exiting VR loses the intended camera location

**Files**

- `player/src/xr/xr-rig.js:125–138`
- `player/src/main.js:454–461`
- `player/src/main.js:1177–1190`
- `player/src/main.js:1306–1309`

**Classification:** Missed behavior surrounding the P2-3 fix.

`applyViewpoint()` positions the XR rig only when VR is already running. Entering VR from an existing desktop exhibit leaves the rig at its initial origin.

Three.js subsequently replaces the application camera's local transform with the tracked headset pose. Ending the session resets the rig but does not restore the desktop camera transform.

I reproduced the entry state with the current Room and Car viewpoints:

| Exhibit | Desktop viewpoint | XR rig on session start |
|---|---|---|
| Room | `[7.6, 1.55, -2]` | `[0, 0, 0]` |
| Car | `[-30, 15, 190]` | `[0, 0, 0]` |
| SCUBA | `[5, 40, 110]` | `[0, 0, 0]` |

**Reproduction:** Open Car on desktop, then select Enter VR. Exit after moving the headset.

**Minimal fix:** Supply an `onSessionChange` callback that saves the desktop camera and OrbitControls target, initializes the rig from the active viewpoint on entry, and restores the saved desktop pose on exit.

---

### P1-C — OrbitControls corrupts the camera direction used by XR simulation

**Files**

- `player/src/main.js:6858–6859`
- `player/src/main.js:6922–6927`
- `player/src/main.js:6983–6987`
- `player/src/main.js:7014–7015`
- `player/src/main.js:7058–7061`

**Classification:** Missed XR defect affecting the P1-10 correction.

`controls.update()` runs unconditionally during immersive presentation. OrbitControls recomputes the application camera's orientation toward its desktop target before the XR-dependent simulation code reads that camera.

Three.js refreshes the tracked application camera later, during rendering.

In my Room simulation, a headset orientation facing `[0, 0, -1]` became approximately:

```text
[0.728, -0.117, -0.676]
```

after `controls.update()`.

This can misdirect the SCUBA whale gaze, listener orientation, locomotion direction and split plane.

**Minimal fix:** Skip OrbitControls updates while presenting. Establish the current XR camera transform before running pose-dependent simulation, and consistently use that synchronized world-space pose.

---

### P1-D — XR selection can use the previous controller transform

**Files**

- `player/src/xr/xr-rig.js:322–346`
- `player/node_modules/three/src/renderers/webxr/WebXRManager.js:192–209`
- `player/node_modules/three/src/renderers/webxr/WebXRController.js:355–357`

**Classification:** Missed XR input defect.

Three.js updates the controller's local matrix on a session input event and marks its world matrix dirty. `_onSelect()` immediately reads `ctrl.matrixWorld` without refreshing it.

I reproduced a newly supplied controller position of `[2, 3, 4]` generating a selection ray from `[0, 0, 0]`.

This particularly affects transient pinch input and selections made between rendered frames.

**Minimal fix:** Refresh the controller and its ancestors before extracting the ray:

```js
ctrl.updateWorldMatrix(true, false);
```

Refresh the wrist-panel world matrices before testing its buttons as well.

---

### P1-E — A malformed exhibit manifest can still abort the entire museum boot

**Files**

- `player/src/hub/festival-hub.js:109–144`
- `player/src/hub/festival-hub.js:649–660`
- `player/src/main.js:1566–1580`
- `player/src/main.js:1889`
- `player/src/ui/hud.js:94–96`

**Classification:** Incomplete P1-4 fix, extending Sonnet's post-load concern.

The fallback now works for a failed HTTP request. A successful HTTP response containing a syntactically valid but incomplete manifest replaces that fallback without validation.

I tested both responses:

| Room manifest response | Result |
|---|---|
| HTTP 503 | Hub boots successfully |
| HTTP 200 containing `{}` | Hub boot throws `TypeError` |

The same malformed manifest during exhibit entry throws at `hud.js:96`, after the hub has been hidden.

**Minimal fix:** Validate the required manifest fields before accepting the response. Retain the fallback for invalid plaque data. Include synchronous exhibit initialization in the navigation error boundary and clean up partially initialized resources before returning to the hub.

---

## P2 — Confirmed secondary defects

### P2-A — Load-error notifications are immediately erased

**Files:** `player/src/main.js:1194`, `1270–1273`, `1468–1472`, `1569–1573`; `player/src/ui/hud.js:204–209`

Both navigation error handlers show a toast and then call `enterHub()`. That calls `clearExhibit()`, which immediately hides the toast.

I reproduced a failed exhibit load ending in the hub with the error text populated and the toast hidden.

**Fix:** Return to the hub first, then display the error.

---

### P2-B — One failed GLB removes every archival relic from the Gap

**File:** `player/src/gap/museum-in-the-gap.js:1092–1100`, `1315–1317`

Six independent archival loads share a single `Promise.all()` and one enclosing catch.

I simulated an HTTP 503 for Car alone. All seven relic anchors ended up empty, including the independently available Room, Hand, Temple and SCUBA artifacts.

The chamber still enters normally, concealing the failure.

**Fix:** Use independent loading branches or `Promise.allSettled()`. Populate each available relic and identify unavailable slots explicitly.

---

### P2-C — Exhibit teardown disposes Three.js's globally shared Sprite geometry

**Files**

- `player/src/visuals/edition-binder.js:1456–1464`
- `player/src/main.js:4540–4545`, `4905–4910`
- `player/src/hub/festival-hub.js:1561–1565`, `1694–1699`, `2491–2495`, `2714–2715`

Three.js sprites share one module-level geometry. These traversal-based cleanup routines dispose it as though each Sprite owns its geometry.

I instrumented disposal and confirmed:

- Car exit disposed the shared Sprite geometry.
- Figures subsequently reused that same geometry.
- Temple exit disposed it again.
- Hub sprites still referenced the same object.
- A two-note Maestro/Duet navigation sequence produced five disposal events on that geometry.

Three.js can recreate its GPU bindings, so this is a confirmed ownership and resource-churn defect. I did not observe a crash.

**Fix:** Apply the existing Monolith cleanup precedent from `main.js:4028` everywhere:

```js
if (o.geometry && !o.isSprite) o.geometry.dispose();
```

Continue disposing owned Sprite materials and textures.

---

### P2-D — Hub and Gap spatial audio retains the previous exhibit listener position

**Files:** `player/src/main.js:1164–1174`, `6921`, `7013–7033`

The listener update is inside the exhibit-only branch.

After leaving Car with audio enabled, I recorded:

| Location | Listener position | Actual camera |
|---|---|---|
| Hub | `[-30, 15, 190]` | `[0, 5.8, 28.6]` |
| Gap | `[-30, 15, 190]` | `[0, 3.05, 13]` |

The newly enabled chimes can therefore be heavily attenuated or incorrectly positioned.

**Fix:** Move the listener update outside the exhibit-specific branch. Keep moving exhibit emitters inside it.

---

### P2-E — Edition and Time Lens changes reset active spatial audio

**Files:** `player/src/main.js:1144`, `1164–1174`, `1930`, `6132`; `player/src/audio/spatial-audio.js:53–76`

`updateAudioRouting()` calls both `setExhibit()` and `setEnabled()` on every edition and lens change. Both methods recreate emitters when enabled.

I reproduced the Car engine changing from its ignition frequency of **92 Hz** back to **46 Hz** immediately after enabling Time Lens.

The simulation continues, but its audio state is lost.

**Fix:** Make both setters idempotent when their requested state is unchanged. Preserve the active rev state when a genuine emitter rebuild is necessary.

---

### P2-F — Temple audio still overlaps after the visual cycle finishes

**Files:** `player/src/sim/vrml-sim.js:285–311`, `327–330`

The shipped `willow1.wav` contains approximately **28.773 seconds** of audio. The visual cycle ends after 12 seconds.

The new trigger guard only blocks clicks while the visual cycle is active. At 12 seconds another trigger starts a second audio source while the first still has approximately 16.8 seconds remaining.

I confirmed two source starts and zero intervening stops.

**Fix:** Track the active Temple source and gain. Stop or fade the previous playback at the end of its intended envelope, including before a subsequent trigger.

The source `temple.wrl:515–531` also provides an authored volume envelope that reaches zero at the end of the scale cycle.

---

### P2-G — Audio Off leaves existing Keyboard and Temple voices playing

**File:** `player/src/sim/vrml-sim.js:140–149`, `184–195`, `281–303`

Both mute setters change a Boolean. Existing audio sources remain connected and playing.

Temple additionally checks the mute flag only before asynchronous fetch and decoding. Playback can begin after the visitor has already disabled audio.

I reproduced an active Keyboard voice and Temple source surviving mute.

**Fix:** Stop or fade active sources on mute. Recheck mute state and a playback-generation token after asynchronous operations. Preserve visual animation clocks.

---

### P2-H — Keyboard audio cannot recover from transient HTTP failures

**File:** `player/src/sim/vrml-sim.js:116–137`

The revised catch resets `audioLoadPromise` for thrown errors. HTTP failures return early through:

```js
if (!res.ok || this._disposed) return;
```

The resolved promise remains cached despite the missing audio buffer.

A simulated first request returning HTTP 503 followed by a healthy response produced only one fetch attempt across two load requests.

**Fix:** Throw on non-successful HTTP responses or clear the cached promise in a `finally` block whenever decoding did not succeed.

---

### P2-I — Monolith Reset does not cancel pending staggered activations

**File:** `player/src/main.js:1701–1715`

Wake Slabs schedules Monolith 2 and 4 through untracked timers at 450 ms and 950 ms.

**Reproduction:** Press Wake Slabs, immediately press Reset, then wait one second.

I confirmed the final activation states:

```text
[false, true, false, true, false, false]
```

The callbacks can also target a newly loaded Monolith simulation because they dereference mutable global state.

**Fix:** Store the timeout handles and cancel them on Reset, navigation, and subsequent Wake Slabs requests. Capture the intended simulation instance.

---

### P2-J — Time Lens enabled before VR entry has no XR aperture

**Files:** `player/src/main.js:454–461`, `6129`; `player/src/xr/xr-rig.js:125–151`

`setTimeLensVisible()` requires `inVR` to be true. Session entry never replays the existing lens state.

I confirmed the following after entering VR with desktop Time Lens active:

```text
timeLensActive = true
xrTimeLensGroup.visible = false
```

The mask renderer then returns early.

**Fix:** Resynchronize lens visibility in the session-start callback.

---

### P2-K — A single tracked controller can be mistaken for two hands

**Files:** `player/src/xr/xr-rig.js:141–148`, `192–224`; `player/src/main.js:6866–6873`

When the only connected controller is left-handed and occupies controller index 0, both handedness lookups resolve to that same controller.

I simulated one left controller at 2.0 m and a head at 1.6 m. `getConductPoseState()` returned `bothRaisedAboveHead: true`.

This can activate two-handed gestures using one hand.

**Fix:** Require distinct, connected, visible controller objects for every two-handed gesture. Avoid assigning the same object to both handedness slots.

---

### P2-L — Lost controller tracking leaves stale interaction rays active

**Files:** `player/src/xr/xr-rig.js:173–188`, `192–203`; `player/src/main.js:6881–6909`, `6914–6918`

`getControllerRays()` tests for an input source but does not test controller visibility. Three.js retains the previous transform while marking unavailable poses invisible.

I confirmed that a connected controller with `visible = false` still generated an interaction ray.

The Gap's controller-position collection has the same omission.

**Fix:** Exclude invisible controllers from rays, proximity positions, and span calculations. Refresh the appropriate parent transforms before sampling.

---

### P2-M — Maestro interruption through other performances still leaves its spark visible

**File:** `player/src/hub/festival-hub.js:1756`, `1969`, `2243`, `2621`, `2866`, `3031`, `3178–3183`, `3399`

`cancelMaestroReplay()` now hides the spark correctly. Several other performance-entry functions still assign `maestro.active = false` directly.

I started a two-note Maestro replay and interrupted it with Portal Conductor. The Maestro spark and its parent remained visible.

**Fix:** Replace the direct interruption assignments with the centralized cancellation helper, taking care to preserve whichever caption the incoming performance owns.

This finding concerns the spark cleanup path, separate from the deferred ceremony ring pulse.

---

### P2-N — Temple charge halo remains almost invisible because of inherited scale

**Files:** `player/src/visuals/edition-binder.js:839–844`; `player/src/main.js:6237`, `6251–6254`; `player/src/sim/vrml-sim.js:269`, `329`

The opacity correction works. However, the halo Sprite is attached to `OrbAll`, whose resting scale is `0.01`.

At 90% charge, my simulation measured:

- Opacity of `0.585`
- World-space halo height of `0.0095 m`
- Camera distance of approximately `7.6 m`

The intended 0.95 m halo is reduced by a factor of 100 during charging.

**Fix:** Parent the charging halo to an unscaled anchor at the orb center, or compensate for the resting scale while charging.

---

### P2-O — Original Temple activates when clicking empty space

**Files:** `player/src/main.js:6551–6556`; `sources/web3d_vrml2sourcebook/Siggraph98Course/originals/temple.wrl:396`, `522–527`

The Temple click handler unconditionally triggers the orb. It never checks whether the interaction ray intersects the authored pedestal.

I supplied an empty ray intersection result and confirmed that the orb activated.

The archival source explicitly routes `PedestalTouch.touchTime` to the orb's timers and audio.

**Fix:** Require an intersection with the recovered pedestal interaction geometry for scene clicks in Original mode. Preserve the explicit HUD activation shortcut as a separately identified accessibility control.

---

### P2-P — The development studio leaks previously rendered assets

**File:** `player/src/studio-ref.js:51–56`, `88–103`, `122–127`, `148–164`

Both `loadAsset()` and `loadGlbUrl()` remove the previous pivot from the scene without disposing its geometry, materials, and owned textures.

The reference assembly tools use these methods repeatedly within one browser page.

**Reproduction:** Repeatedly load different reference assets in the studio and inspect renderer geometry and texture allocations.

**Fix:** Add a shared teardown helper that traverses the old pivot, deduplicates its owned resources, disposes them, and then removes the pivot.

This affects the development reference tool, with no direct production player impact.

---

## 5. Clean areas and independently verified behavior

### VM and converter

- Car rotation wrapping resolves the first-lap stall.
- No new shipped animation-track divergence was detected in the other tested REND386 exhibits.
- All 13 shipped GLBs loaded successfully.
- No invalid triangle index bounds or mismatched vertex attribute counts were found in the shipped GLBs.
- Running the converter with filesystem mutations replaced by in-memory output collection reproduced all 13 GLBs and all 66 package outputs equivalently.
- No additional confirmed shipped converter defect was isolated outside the intentionally deferred items.

### Resource ownership

- The new exhibit disposal routine deduplicates geometry and material references across the five roots.
- Shared procedural PBR textures and the cached stipple texture survive normal exhibit teardown.
- The Gap teardown covered all inspected mounted geometry, materials and texture slots.
- The per-exhibit PMREM target is now explicitly released.
- The Figures highlight cleanup removes the previous accumulating resource leak.
- The 13 showcase simulations completed without a new controller-specific double-disposal failure in the instrumented lifecycle tests.

The globally shared Sprite geometry exception is documented in P2-C.

### Navigation and UI

- Late exhibit results are rejected after returning to the hub.
- Gap and loading-state inspector refreshes are safe.
- Inspector close-button state synchronization works.
- Invalid edition strings normalize correctly.
- Blur and modifier-key protections work.
- The Sonnet follow-up correctly handles ordinary failed HTTP plaque requests.

### GitHub Pages and subpaths

I found no confirmed deployment-path regression in:

- `player/src/asset-url.js`
- `player/vite.config.js`
- `player/index.html`
- `.github/workflows/deploy-pages.yml`

The relative Vite base, document-relative asset resolver, canonical exhibit copy, commission runtime copy, and workflow artifact directory are consistent. The referenced production assets are tracked.

A live Pages deployment was outside this read-only audit.

---

## 6. Final recommendation

**HOLD the WebXR-ready release claim until P1-A through P1-E are addressed.**

Recommended repair sequence:

1. Correct WebXR stencil composition and verify both eyes.
2. Correct XR camera lifecycle, pose sampling, and selection-ray synchronization.
3. Harden manifest validation and navigation recovery.
4. Repair audio continuity, mute behavior, and Temple playback ownership.
5. Correct shared Sprite disposal and the remaining P2 state defects.
6. Add the missing Original stipple regression coverage and regenerate QA evidence against the actual release HEAD.

**Archival integrity remains intact.** The source and credit trees are unchanged, all eight pinned PNGs match, and the Original pattern-transparent geometry passes the independent structural checks.

No files were modified. The pre-existing untracked `research/Astra63_FullRepo_BugAudit.md` was left untouched.
