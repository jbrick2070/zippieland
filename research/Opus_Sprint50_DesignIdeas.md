# Sprint 50 Flagship: **THE HOUSE BAND**
*"Pinch the music out of the air and let a 1990s artifact play it."*

---

## 1. Concept & Emotional Hook

Since Sprint 48, every room has had four real Studio stems (drums, bass, synths, fx) on six HRTF panners. You can't see them. They circle the listener around a stage origin that follows the camera (`megatripolis-sound.js:1250–1299`). The music is everywhere, but it isn't attached to anything in the room.

**The House Band makes the stems visible, lets you grab them, and lets you hand each one to an archival artifact to play.**

- You press **Reveal the Band**. Four small flat-shaded polyhedra fade in, in REND386 style, exactly where their panners already are. You're seeing the 3D mix you've been hearing for three sprints, and they bob with the per-stem reactive values.
- You pinch the **drum** stone out of the air and drop it onto the 1995 SCUBA whale. **The drums now swim with the whale.** As it passes behind the wreck, the kick moves to your left ear, then behind you. You lean toward it in Quest and the drums get louder.
- Bass goes into the Squish Machine's swinging ball, synths into a Monolith, fx into the Temple's levitating orb. Each host glows faintly with a pulse driven by its own stem. You get no glow from the music in general, only from the part that host is playing.
- When every stem has a home, **the room is playing itself.** Thin light threads join the hosts, a world-locked inscription reads **`THE ROOM PLAYS ITSELF · 1995 ↔ 2026`**, and you earn a new passport stamp, **`★ HOUSE BAND`**.
- **The museum remembers.** Your placements are saved per room. On a return visit the whale is still keeping time. This fits the "remembers" arc running from Sprint 13 through Sprint 45.

**Why this is new rather than a repeat:** Sprints 23–31 (Portal Conductor, Living Score, Symphony of Thirty) are hub-scale conducting. Sprints 46–49 built the stem engine and whole-app reactivity. Nothing so far has let you **place a single stem in world space and attach it to a moving 1990s object.** Today `setSpatialAnchor` only biases the fx pair, and `main.js:7719–7744` rewrites it every frame. The House Band turns everything we've built into one hands-on toy: real stems, HRTF, per-stem analysers, archival animation (the whale, the swinging balls, the Monolith timers) and Quest 3 hands.

---

## 2. Exact User Experience

### Common rules
- **Available in:** exhibit mode, Enhanced edition, Studio stems playing, spatial mode `3d`.
- **Blocked (with a friendly toast) in:** Original, Split Lens, Time Lens, Hub, stereo spatial mode, and BYO mode. Gap is a cutline (see §6).
- **Stem stones** use 1992 PLG geometry and no new assets: drums is a **cube**, bass an **octahedron**, synths a **pair of icosahedra** (L/R), fx a **pair of tetrahedra** (L/R). Each stone is flat-shaded in its role color.
- **Hosts** are a curated list of 4–7 artifacts per exhibit, for example:
  - SCUBA: whale, shark, manta, ship's wheel
  - Squisher: Ball 1, Ball 2, Squishee
  - Monolith: Monolith 1–6
  - Temple: OrbAll and the ring set
  - Figures: Robot, 3DMan, Dragon
  - Car: roadster body
  - Slabs: the 7 slabs
  - Stairway: the 6 doorways
  - Room: Metalman
  - Hand: palm
- **Releasing:** grab a stone off its host and let go in empty space. It drifts back (0.6 s) to its listener-relative orbit, which is today's default behaviour.

### Desktop
1. Open the existing Studio/audio panel and click **`Reveal the Band ✦`**. This is a new button inside the audio panel, **not** on the main dock. A free hotkey such as `B` is proposed; confirm it against the keymap first.
2. The stones fade in over 0.8 s at their live panner positions and keep orbiting as they do today.
3. **Click and drag a stone.** It moves along a camera-facing plane at its current depth. Valid hosts under the cursor show a dim outline shell (35%) and a world-space label, e.g. `◆ WHALE · 1995 · REND386`.
4. **Release over a host** to place the stem. The stone shrinks into the host, a soft chime plays, and the shell starts pulsing to that stem. **Release elsewhere** and the stone springs back to orbit.
5. A drag threshold (6 px) keeps existing click actions working. Clicking the whale without dragging still fires Whale Whisperer.
6. Orbiting the camera (OrbitControls) around a host now changes the mix in a way you can hear.

### Quest 3 VR
1. Turn it on from the **wrist HUD `Band` button** (new, next to `Action`) or the panel button.
2. **Hands:** pinch on a stone (Quest Browser maps pinch to `select`), carry it, and open your fingers over a host. **Controllers:** trigger to grab, release to drop. Squeeze stays teleport and snap turn is unchanged.
3. Feedback: hover over a valid host gives a 20 ms haptic tick; the drop gives a 60 ms tick plus the chime. With hand tracking (no haptics) you get the same chime plus a ring flash on the stone.
4. **Walking up to a host turns its stem up.** Inhabited panners use a closer reference distance, so leaning toward the Squish Machine pushes the bass forward. Everything stays inside the gain limits in §4.
5. The Full House inscription and threads are world-locked at least 2 m away. Nothing is attached to your head.

---

## 3. Concrete Technical Architecture

### 3.1 `player/src/audio/megatripolis-sound.js`: per-role world override (the core change)

New state and API:

```js
// constructor
this._stemWorldOverride = {
  drums: null, bass: null, synths: null, fx: null,  // { x, y, z, spread, blend } | null
};

setStemWorldOverride(role, pos /* {x,y,z} | null */, opts = {}) // validates role ∈ STEM_ROLES, finite coords
getStemPannerPositions(out)  // fills { drums:[x,y,z], bass:[...], synthsL, synthsR, fxL, fxR } from the last computed targets
getStemRolesAvailable()      // reads the current room manifest; squisher → ['drums','bass','synths'] (no fx stem)
```

Change to the Studio branch of `updateListener` (`:1291–1299`):
1. Compute the default orbit targets exactly as today.
2. For each role with an override, aim the panner at the **clamped** host position instead. Reuse the anchor clamp math from `:1282–1284`: `md * tanh(d/md) / d` with `md = preset.anchorMaxDist`. The whale travels about 60 m, so this keeps the stem audible while its direction stays correct.
3. **Stereo pairs:** place `synthsL/R` and `fxL/R` at host ± `spread` (default 0.6 m) along the listener's right vector, so the pairs keep their width.
4. **Glide:** a per-role `blend` from 0 to 1 over 0.6 s. Panner targets lerp from orbit to host, then go through `setPannerPos(..., t)` so there's no zipper noise.
5. **Distance:** while a role is placed, set its panner to `refDistance = 2.5` and `rolloffFactor = 1.0`. Restore the `_makeHrtfPanner` defaults (`refDist 5, maxDist 140`) on release.
6. **Floor:** per-role presence gain of at least 0.35 (a new `GainNode` after the existing role gain), so a far-away host never makes a stem vanish.
7. **Fx anchor:** a placed fx role takes priority over `_spatialAnchor` for the fx pair. The anchor code stays for unplaced fx.
8. **Lifecycle:** `resetStageOrigin()`, room changes in `setContext`, and `dispose()` (`:3107–3160`) clear every override.
9. **No-op cases:** stereo mode (`:1246` already returns early, which is fine because the feature is blocked there) and BYO mode in this sprint.

### 3.2 `player/src/visuals/house-band.js` (new module, matching the existing `*-remembers.js` / `castle-awakens.js` pattern)

```js
export const HOUSE_BAND_HOSTS = {          // per-exhibit whitelist; node names resolved from
  scuba:    [{ id:'whale', match:/WHALE/i, era:'c. 1995' }, ...],   // exhibits/*/scene/scene.json
  squisher: [{ id:'ball1', match:/^Ball1/ }, ...],                  // at implementation time
  monolith: [{ id:'mono1', match:/^Monolith1$/ }, ...],             // (verify every regex!)
  temple: [...], figures: [...], car: [...], slabs: [...], stairway: [...], room: [...], hand: [...],
  ogre_gallery: [...], castle: [...], keyboard: [...],
};

export function createHouseBand({ scene, sound, getBound, storage, onStamp }) → {
  reveal(on) → { ok, reason? },              // reasons: 'original'|'split'|'timeLens'|'stereo'|'notStudio'|'hub'
  inhabit(role, hostId) → { ok, reason? },
  release(role),
  beginDrag / updateDrag / endDrag(ray),     // shared by desktop pointer + XR select-hold
  hitTestStone(raycaster) → role | null,
  step(dt, reactiveFrame, camera),
  setVisible(bool),                          // used by Time Lens / split render branches
  getState(), dispose()
}
```

**Stones**
- `BoxGeometry` / `OctahedronGeometry` / `IcosahedronGeometry(r, 0)` / `TetrahedronGeometry`, drawn with `MeshBasicMaterial` in flat role colors. Reuse the Studio role colors if `hud.js` defines them.
- 6 meshes total, all in one `THREE.Group('HouseBandOverlay')` added to the **scene root, never under an archival node.**
- Each frame, positions come from `sound.getStemPannerPositions()` (unplaced stones) or the host's world position (placed stones).
- Scale bob: `1 + 0.12 * role_value`, using the existing `_reactiveState` keys `drumsPulse / bass / synths / fx` via `getReactiveFrame()`.

**Echo shells (non-mutating, the same approach as the Sprint 12 holographic echo)**
- For each mesh under a placed host node in `state.bound.enhNodes`, create a `Mesh(host.geometry /* shared reference, never cloned */, shellMat)`.
- `shellMat` settings: `MeshBasicMaterial`, `AdditiveBlending`, `depthWrite: false`, `transparent`, `toneMapped: false`.
- Each frame: `shell.matrix.copy(host.matrixWorld).multiply(scale1015)`, `matrixAutoUpdate = false`.
- Opacity: `0.10 + 0.25 * smoothed(role_value)`, capped (see §4).
- **Budget:** at most 24 shell meshes per room. A host above its share falls back to a single bounding-sphere halo sprite.
- **Dispose:** materials only. Geometry is shared with the archival mesh and **must never be disposed**; QA asserts this.

**Full House** (all available roles placed on distinct hosts: 4, or 3 in squisher)
- One `LineSegments` thread loop between host centres, plus a canvas-texture inscription banner on a world-locked plane.
- Fires `onStamp('house_band')` through the existing Living Passport stamp path, once per lifetime.

**Persistence**
- `localStorage['zippieland_house_band_v1'] = { [exhibitId]: { [role]: hostId } }`, every access wrapped in `try/catch` (the Sprint 45 P1.3 lesson).
- Saved placements come back only after a reveal on re-entry, so the feature never auto-activates.

### 3.3 `player/src/xr/xr-rig.js`: select-hold grabbing
- Add a `selectend` listener next to `:59`, and track `ctrl.userData.selectHeld`.
- **Routing:** in `selectstart`, if `callbacks.onGrabProbe?.(ctrl, raycaster)` returns a stone role, mark the controller as `grabbing` and **skip** `_onSelect`. That way UI and exhibit actions don't fire on the same pinch.
- `selectend` while `grabbing` calls `callbacks.onGrabRelease(ctrl)`.
- **Hysteresis** for hand-tracking pinch jitter: 120 ms grace before releasing on a lost `select`.
- **Haptics:** reuse the `hapticActuators?.[0]` pattern at `:171`.
- **Wrist HUD:** add a `Band` button to `_buildWristHud()`. Squeeze/teleport and thumbstick snap-turn are not touched.

### 3.4 `player/src/main.js` wiring
- **Construction:** next to the other visuals modules, `const houseBand = createHouseBand({ scene, sound: megatripolisSound, getBound: () => state.bound, storage: localStorage, onStamp: awardStamp })`.
- **Step:** in the exhibit branch right after `state.bound.updateFx(dt, state.simTime, rf)` (`:7718`), call `houseBand.step(dt, rf, camera)`. It must run **before** `megatripolisSound.updateListener` (`:7749`) so panner targets read this frame's host positions.
- **Eligibility is checked every frame:** `state.mode==='exhibit' && state.edition==='enhanced' && !state.splitActive && !state.timeLensActive && state.audioEnabled && sound studio playing && spatialMode==='3d'`. Losing eligibility hides the overlay and clears overrides, but **keeps the saved placements.**
- **Render branches:** in the Time Lens branch (`~:7990–8021`) call `houseBand.setVisible(false)` alongside the other saved/restored groups, then restore it. In split mode the overlay is hidden.
- **Exit:** `enterExhibit` and `returnToHub` call `houseBand.dispose()` (overlay only) and `sound.setStemWorldOverride(role, null)` for every role.
- **Desktop input:** in the existing `pointerdown/move/up` handlers, test stones first with the 6 px drag threshold, then fall through to today's pick logic.

### 3.5 `player/src/ui/hud.js`
- `Reveal the Band ✦` toggle inside the audio panel, plus a role legend showing each stem's current host (`DRUMS → WHALE`).
- Blocked attempts show the existing toast style with the reason.

### 3.6 QA hooks on `window.__ZIPPIELAND__` (next to `setQaReactiveOverride`, `:8317`)

```js
houseBandReveal(on)            → { ok, reason? }
houseBandInhabit(role, hostId) → { ok, reason? }
houseBandRelease(role)
getHouseBandState()            → { revealed, eligible, placements, hosts, stoneCount, shellCount,
                                   shellGeometryShared, pannerPositions, overrideActive, fullHouse,
                                   stampAwarded, blendByRole }
getArchivalNodeDigest()        → hash of (name, uuid, child count, matrix, material.uuid, geometry.uuid)
                                   over bound.origNodes + enhNodes archival meshes
```

**Credits / assets:** 0 Meshy, 0 ComfyUI, 0 new binary assets. Everything is Three.js primitives plus shared archival geometry references.

---

## 4. Archival Purity & Comfort Guarantees

### Archival purity
| Guarantee | How it's enforced |
|---|---|
| Archival nodes are never mutated | Overlay lives in a separate scene-root group. Shells share geometry **by reference** and get their own materials. QA checks that `getArchivalNodeDigest()` is identical before reveal, after Full House, and after dispose. |
| Original edition is untouched | `reveal()` returns `{ok:false, reason:'original'}`. Switching to Original hides the overlay and clears overrides on the same frame. |
| Time Lens and Split Lens see pure archival render | Overlay hidden in both branches, and it never draws into the Time Lens RT. |
| 8 pinned `ARCHIVAL_SHA256` PNGs | The write path for all 8 has already been removed in `capture_screenshots.py` (`:604, :609, :867, :1098, :1521, :1714, :1736, :2407`), so QA verifies the committed files and never re-renders them. On top of that, all 8 are Enhanced captures, and the feature stays **dormant until explicitly revealed**. The new control lives in the audio panel, not the main dock, so the main dock looks the same as it does in those shots. Run `verify_archival_hashes` before and after the full QA run. |
| `sources/`, `credits/`, `exhibits/` unchanged | No converter or exhibit edits. `git diff --name-only -- sources credits exhibits` must be empty, and the 13/13 converter determinism tests stay unchanged. |
| Era labeling | Host labels read `◆ WHALE · c. 1995 · REND386`. The stem legend reads `2026 STUDIO STEM`. The overlay is clearly contemporary and the artifact clearly original. |

### Comfort (Quest 3)
- **No artificial camera motion of any kind.** Stems come to you; you never move toward them. No FOV, vignette or shake changes. Teleport and snap turn are unchanged.
- **Photosensitivity:** shell pulse opacity is capped at 0.35, and its modulation frequency is limited to 3 Hz or less (a one-pole smoother on the role value, τ ≈ 0.12 s). `reactMode === 'off'` makes shells static.
- **Loudness safety:** panner `refDistance` is at least 1.2 m effective, presence gain is capped at 1.4, and audio still runs through the existing master limiter and `roomTrim`. Walking into a host can't spike volume.
- **Readability:** all text is world-locked at least 2 m away. Inscription text is at least 44 px canvas-equivalent, matching the Sprint 16 VR typography rules.
- **Performance budget:** 6 stones, at most 24 shell meshes, 1 thread `LineSegments`, 1 banner. That's about 32 extra draws worst case, with no new textures beyond one canvas. Target Quest 3 at 72 Hz or better with Full House in SCUBA, the heaviest scene (1,261 tris + 158 placements).
- **Hands-only users:** every interaction works with pinch alone, and haptics have audio and visual stand-ins.

---

## 5. Verification / Playwright QA Plan (`tools/qa/capture_screenshots.py`)

New block **"21. The House Band"**, inserted after the existing exhibit blocks:

**A. Gating (no screenshots)**
1. SCUBA in `original`: `houseBandReveal(true)` returns `{ok:false, reason:'original'}`.
2. Enhanced + `setSplitRatio(0.5)`: `reason:'split'`. Enhanced + `setTimeLens(true)`: `reason:'timeLens'`. Hub: `reason:'hub'`. Stereo spatial mode: `reason:'stereo'`.
3. `getHouseBandState().stoneCount === 0` and `shellCount === 0` after every rejection.

**B. Placement and audio routing** (enable audio and the studio engine; drive visuals deterministically with `setQaReactiveOverride({drumsPulse:0.8,bass:0.6,synths:0.5,fx:0.4})`)
4. Capture `digest0 = getArchivalNodeDigest()`, then `houseBandReveal(true)` returns `ok`, with `stoneCount === 6` (or 4 + pairs).
5. Unplaced stones sit within 0.05 m of `pannerPositions`, so the stones really are the mix.
6. `houseBandInhabit('drums','whale')`, then `stepSim(0.7)`: `blendByRole.drums ≥ 0.99`, and the drums panner is within 0.05 m of the tanh-clamped whale world position.
7. `stepSim(2.0)`: the whale moved (existing `getScubaMotionSample`), and the drums panner moved by the matching clamped delta.
8. Synth L/R separation is 1.2 m ± 0.05 when placed.
9. Shells: `shellGeometryShared === true` (every shell geometry `===` its host geometry), `shellCount ≤ 24`.
10. `houseBandRelease('drums')`, then `stepSim(0.7)`: the drums panner is back within 0.05 m of the default orbit formula.

**C. Full House, stamp and persistence**
11. **Squisher** (3 stems): inhabit drums→ball1, bass→ball2, synths→squishee, giving `fullHouse === true` and `stampAwarded === true`. The passport has `house_band`.
12. Reload the page, re-enter squisher, then reveal: placements are restored from `zippieland_house_band_v1`. Corrupt the localStorage JSON: no throw, state resets cleanly.
13. **Monolith:** placement survives `triggerMonolith('Monolith1')`, the fade-out timer. The host fading doesn't break the shell; shell opacity follows the host's visibility.

**D. Disposal and purity**
14. `returnToHub()`: `shellCount === 0`, all overrides are null, `getArchivalNodeDigest() === digest0`, and no geometry was disposed. Re-enter SCUBA and confirm the archival meshes still render: whale mesh `geometry.attributes.position.count > 0`.
15. Switch to Original mid-placement: overlay hidden the same frame, overrides cleared, digest unchanged.
16. Zero console or page errors, using the existing collector.

**E. New screenshots** (new names only; never a pinned name)
- `21_house_band_reveal.png`: SCUBA, stones orbiting and visible.
- `21b_house_band_whale_drums.png`: drum shell pulsing on the whale.
- `21c_house_band_full_house_squisher.png`: threads plus inscription.
- `21d_house_band_monolith_bass.png`

**F. Gates**
- `verify_archival_hashes("pre")` at script start and `verify_archival_hashes("post")` at end, both 8/8.
- `npm run test:converter` 13/13 unchanged. `npm run build` clean. `git diff --name-only -- sources credits exhibits` empty.

**G. Manual Quest 3 checklist** (headless Chrome has no XR session)
- Pinch-grab with hands and trigger-grab with controllers.
- Squeeze still teleports while holding a stone.
- Whale Whisperer still fires on a plain trigger.
- Blind localization test: eyes closed, point at the drums, within about 30°.
- Sustained 72 Hz or better with Full House in SCUBA (OVR Metrics overlay).
- Hysteresis: no accidental drops during a 10 s carry.

---

## 6. Risks & Scope Cutlines

### Risks
| Risk | Mitigation |
|---|---|
| Host node names don't match the regexes | Resolve each one against `exhibits/*/scene/scene.json` while building, and add a QA assertion that every whitelisted host resolves (`hosts.length ≥ roles available`). |
| Fast or far hosts (whale ≈ 60 m travel) make audio jumpy | Tanh clamp to `anchorMaxDist` plus the existing 30 Hz panner throttle and `setPannerPos` ramping. Add a 0.25 s one-pole on host position if needed. |
| Selection conflicts with existing exhibit clicks (Whisperer, Monolith, Squisher `Boing!`) | Stones get hit priority only while revealed. 6 px / 2 cm drag threshold. A plain click on a host never inhabits; only a drop does. |
| Shell overdraw on multi-mesh hosts (Castle towers, Stairway doors) on Quest | 24-shell cap plus halo-sprite fallback. |
| Hand-tracking pinch jitter | 120 ms release grace and a larger grab radius on stones (0.12 m sphere proxy). |
| Interaction with the `beginReactiveFx` whole-room path | Independent overlay with no shared state. Keep both on, and if the whole-room reactivity reads as noisy, reduce its level by 30% while the band is revealed. |
| Squisher has no fx stem; durations range 54–294 s | Use `getStemRolesAvailable()` so Full House means all available roles. No cross-room mixing, so no extra decoded-PCM cost on Quest. |

### Cutlines (in priority order)
1. **MUST (the sprint ships with this):** the audio override API; `house-band.js`; desktop drag-drop; Quest **controller** grab; hosts for **SCUBA, Squisher, Monolith, Temple**; gating, disposal and purity QA (A, B, D, F).
2. **SHOULD:** hand-tracking pinch polish and hysteresis; Full House threads, inscription and `★ HOUSE BAND` stamp; localStorage persistence (C); host tables for the other 9 exhibits.
3. **COULD (Sprint 51 candidates):**
   - **Gap hosting:** stems in the commissioned reliquaries. These are contemporary, so they need careful labeling.
   - **Hub "Band Memory":** each portal miniature softly hums the stem you left in that room.
   - BYO stem-pack support, which needs overrides in the `:1309–1313` branch.
   - A **throw** gesture: fling a stone and it arcs into the nearest host.
4. **CUT if time runs short:** stereo-pair spread tuning UI, per-host custom shell tints, and the thread animation (fall back to static lines).
