Six read-only audit agents are still running (main.js ×2, hub, gap/audio/XR/UI, visuals, converter/VM/sim). I'll verify their findings and send the ranked report once they finish.

Five of the six agents are still running. I'll keep checking findings as each one reports.

Two of six agents are done and their findings are checked; four are still running.

Three of six agents are done and their findings are checked. Three are still running: hub, visuals, and converter/VM/sim.

Four of six agents are done and their findings are checked. Two are still running: visuals and converter/VM/sim.

Five of six agents are done and their findings are checked. The last one, covering the converter, VM and sim, is still running. Once it reports I'll send the full ranked report.

# Zippieland full-repo bug audit (read-only), `main` @ `56b5104`

## 1. Executive summary

I confirmed **1 P0, 10 P1 and 22 P2** bugs: 33 entries after merging duplicates across the six audit passes. The P2 count includes 8 latent converter/VM items that no shipped content triggers yet.

| Severity | Count | Theme |
|---|---|---|
| **P0** | 1 | The Car Ride stalls forever after its first lap (VM rotation never wraps). |
| **P1** | 10 | Per-visit and per-frame GPU leaks, a navigation race, unhandled load errors, an inspector crash in the render loop, hub and Gap audio always silent, the VR Time Lens broken (no stencil buffer), meshes missing from the Original edition, palette colours blown out, the VR split plane in the wrong space. |
| **P2** | 22 | Time Lens and VR state carry-over, XR session edge cases, hub performance state, fidelity issues, latent converter defects, a dev-only Vite issue. |

**Top risks:**
- **Quest memory pressure.** Nothing a visit loads is ever freed (exhibit GLBs, materials, textures, the Gap chamber, welcome FX), and the Figures bone-chain highlight leaks every frame.
- **Broken headline features:** the Car Ride loop, the VR Time Lens, Gap and hub music, and the Original edition stipple windows.
- **Fragile loading on GitHub Pages.** Nothing guards against overlapping loads, and failed loads aren't caught; one bad hub fetch kills `boot()`.

**How I verified:**
- I re-read the code for every P0 and P1.
- I reproduced the P0 with a read-only Node run of `Vr386VM` on `exhibits/car/scene/scene.json`.
- I checked the three r188 sources for the stencil default.
- I parsed the shipped Room GLB to confirm the missing UVs and the 0–255 `srgb` values.

**What I did not run:**
- The converter test suite: its last test calls `buildAllExhibits()`, which deletes and rewrites `exhibits/`.
- Anything on a headset or in a browser.

Items marked *(agent-reported)* were found by a sub-audit and the mechanism is plausible, but I did not re-trace them myself.

---

## 2. Confirmed bugs

### P0

#### P0-1 — The Car Ride gets stuck after its first lap
- **Where:** `shared/vr386-vm.js:274-276` (`step`), which feeds `rottest` at `:315-321`.
- **Mechanism:** `node.rotDegRaw[k] += a*dt` never wraps the angle. The original `STATMACH.C` STEP (lines ~770-805) keeps angles inside (−360°, 360°). `CAR.WLD`'s `curve_A` turns the pivot at +10°/s until `rottest(x,180,x x,210,x)` passes. On lap 2 the pivot starts at about 350°, so it climbs past 540° and never returns to the 180–210 window.
- **Reproduced:** `curve_a`→`back_straight` at 18 s, →`curve_b` 22 s, →`front_straight` 39 s, →`curve_a` 43 s (ry 350.4). It then stays in `curve_a` forever (ry 1119.9 at 120 s), so the car spins in place. The Car exhibit uses this VM (`main.js:1558`).
- **Fix:** after each rotation increment in `step`, add `if (v >= 360) v -= 360; else if (v <= -360) v += 360;`, matching STATMACH.

### P1

#### P1-1 — The Figures bone-chain highlight leaks GPU buffers every frame
- **Where:** `player/src/main.js:6228-6254` (`updateBoneChainVisuals`), called every frame from `main.js:6953-6955`.
- **Mechanism:** each frame calls `clearGroup(highlightGroup)`, which only detaches children (`main.js:720-722`). It then allocates a new `SphereGeometry` and `MeshBasicMaterial` per chain node, plus a new line `BufferGeometry`. three keeps the GL buffers for each geometry until `dispose()` is called, so a selected chain leaks hundreds of geometries per second until you leave the exhibit.
- **Trigger:** "Highlight Robot Hand Chain", or clicking a figure.
- **Fix:** build the spheres and line once in `highlightFigureChain` and only update positions each frame. At minimum, dispose geometry and material before `clearGroup`.

#### P1-2 — Every exhibit and Gap visit leaks all its GPU resources
- **Where:**
  - `player/src/visuals/edition-binder.js:1409-1411`: `dispose()` only calls `envMap.dispose()`.
  - `main.js:720-722`: `clearGroup` only detaches.
  - `main.js:1211`: `state.gapChamber = null`; `museum-in-the-gap.js` has no dispose code.
  - Welcome FX: `initWhaleWelcome` (~`main.js:2033-2087`) and `initTempleWelcome` (`main.js:5553-5673`) are overwritten in `clearExhibit` (`main.js:1213-1214`) without being disposed.
- **Mechanism:** each visit loads a new GLB and clones it into the Original, Enhanced and X-ray roots, plus box-UV geometry clones, CanvasTextures, sky domes and shader materials. The Gap loads 13 GLBs, 4 PBR PNGs and a 1024² canvas texture. None of it is freed, so GPU memory grows with every hub→exhibit→hub loop. That is fatal over a long Quest session.
  - *(agent-reported)* `envMap` is a PMREM render-target texture, so `envMap.dispose()` probably doesn't free the target either.
- **Fix:** have `bound.dispose()` and a new `gc.dispose()` traverse all roots and extras groups, collecting unique geometries, materials and texture slots (including `uniforms[*].value.isTexture`) and disposing each.
  - Skip the shared caches: `getProceduralPbrLibrary()` and `cachedPatternTex`.
  - Use `envMap.renderTarget?.dispose()`.
  - Call `state.gapChamber?.dispose?.()` and new `disposeWhaleWelcome` / `disposeTempleWelcome` helpers from `clearExhibit`.

#### P1-3 — Navigation race: a late load lands on top of the hub or another exhibit
- **Where:** `main.js:1345-1441` (`enterGapChamber`) and `main.js:1506-1529` (`enterExhibit`). There is no load token anywhere in `main.js`.
- **Mechanism:** both functions set `mode`, run `clearExhibit()` and then `await` the load. When the load finishes, they add the result to `exhibitStage` and switch the HUD without checking whether the user navigated away in the meantime.
- **Triggers:**
  - Press H, the Hub button or the wrist "Return Hub" during a slow load (common on Pages or Quest). The exhibit or Gap renders over the hub with the exhibit HUD while `mode === 'hub'`.
  - Double-click "1992 Room" or "Enter 100mm Gap". Two results get staged, and the first is never disposed.
- **Fix:** add `let navSeq = 0`, and `const seq = ++navSeq` at the start of `enterHub`, `enterExhibit` and `enterGapChamber`. After each `await`, add `if (seq !== navSeq) { result?.dispose?.(); return; }`.

#### P1-4 — Load failures are unhandled: a blank stage, or the whole app fails to boot
- **Where:**
  - `player/src/hub/festival-hub.js:638-641`: plaque `fetch(...).then(r => r.json())` with no `r.ok` check and no catch.
  - `edition-binder.js:551-553`: the same pattern.
  - Fire-and-forget `enterExhibit` / `enterGapChamber` calls: `main.js:6360, 6367-6369, 6413, 6421, 6483, 1456, 1616`.
- **Mechanism:**
  - On boot, one 404 or network blip on any of the 26 manifest or credits fetches rejects `Promise.all`, then `buildFestivalHub`, then `boot()`. The user sees only "Load error" and has no hub. The GLB load right below it already has a try/catch.
  - Later, a failed exhibit load leaves `mode='exhibit'`, `bound=null` and the hub hidden: a black screen with no toast.
- **Fix:**
  - Hub: wrap both fetches in try/catch, check `r.ok`, and fall back to `{title:id, …}` and `{}`.
  - In `enterExhibit` and `enterGapChamber`, wrap the code after `clearExhibit()` in `try { … } catch (e) { hud.showToast(\`Load error: ${e.message}\`, 5000); enterHub(); }`.
  - Check `r.ok` in `loadBoundExhibit`.

#### P1-5 — The inspector refresh throws inside the render loop in the Gap and during loads
- **Where:** `main.js:6746`, `hud.renderInspector(state.bound.manifest, …)`.
- **Mechanism:** `state.bound` is null in Gap mode and during the exhibit `await`. The animation loop calls `refreshInspector()` every 0.25 s (`main.js:6983-6986`), so a TypeError is thrown and the frame is skipped about 4 times a second (visible judder in XR). The drawer's × button (`hud.js:59-61`) never calls `onInspectorToggle(false)`, so `inspectorOpen` stays true and the errors continue after the drawer is closed.
- **Fix:**
  - After the hub branch, add `if (!state.bound) { hud.renderInspector({ title: state.mode === 'gap' ? 'The Museum in the Gap' : 'Loading…', provenanceClaims: [] }, null, [['mode', state.mode]]); return; }`.
  - Call `this.cb.onInspectorToggle?.(false)` in the close handler.

#### P1-6 — Every hub and Gap chime is silent, even with Audio On
- **Where:** `main.js:1152`, `spatialAudio.setEnabled(state.audioEnabled && state.mode === 'exhibit')`. `playChime` returns early when disabled (`spatial-audio.js:136`).
- **Affected:** these all go through `playChime`, so none of them make a sound: Gap High Five, Wave Back, Wing 2, the Midnight Performance and the playable Encore (`main.js:1308-1431`), every hub `onMaestroNote` (Symphony, Orchestra, Duet, Encore, `main.js:8005-8009`), the curator and astrolabe clicks, and the homecoming arpeggios (`main.js:1264-1275`).
- **Fix:** `spatialAudio.setEnabled(state.audioEnabled)`. `setExhibit(mode==='exhibit' ? id : null)` on the line above already clears the exhibit-only ambient emitters.

#### P1-7 — The VR Time Lens shows the whole Original scene, not a circle
- **Where:** `main.js:32`. The renderer is created without `stencil: true`, and three r188 defaults it to `false` (`WebGLRenderer.js:77`). WebXRManager copies that setting into the XR layer (`WebXRManager.js:446-483`).
- **Mechanism:** with no stencil buffer, `clearStencil()`, the mask pass and `setOriginalStencilMode(true)` (`main.js:7084-7102`) have no effect, and the stencil test always passes. After `clearDepth()`, the full Original scene draws over Enhanced.
- **Fix:** `new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', stencil: true })`.

#### P1-8 — Original edition: pattern-transparent meshes are discarded, losing the REND386 stipple (archival purity)
- **Where:** `edition-binder.js:488-497` (`alphaMap` + `alphaTest: 0.2`), with the Original traversal at `:588-599`. Only the Enhanced pass adds UVs (`:625-629`).
- **Evidence:** the shipped `room/original/scene.glb` window meshes `ROOM5.WLD#11/#15/#20/#23` have only `POSITION`/`NORMAL`, with no `TEXCOORD_0`. Car and Scuba fish meshes are reported to be the same.
- **Mechanism:** with no UVs, every fragment samples uv (0,0). With `flipY`, that is canvas row 7, which `makePatternAlphaTexture` (`:42-58`) leaves empty. Alpha is 0, so every fragment is discarded and the windows and fish disappear in Original. At best the stipple is lost.
- **Fix:** in the Original traversal, when the material is pattern-transparent and has no `uv`, use `obj.geometry = obj.geometry.clone(); ensureBoxProjectedUvs(obj.geometry, 1.0)`. Alternatively, use a `gl_FragCoord` screen-door stipple through `onBeforeCompile` with a `customProgramCacheKey`.

#### P1-9 — The "recovered 1992 palette" colours are blown out to white or saturated primaries
- **Where:** `visuals/sculptures-remember.js:118-122` (used at `:159`) and `visuals/room-remembers.js:116-120` (used at `:698`).
- **Mechanism:** the converter stores `userData.srgb` as 0–255 (`exhibit-builder.js:206/287`); the GLB extras show `[10,10,10]`, for example. These are passed straight to `setRGB(…, SRGBColorSpace)`, which expects 0–1. Dark grey `10` becomes linear ≈ 225.
- **Fix:** `out.setRGB(s[0]/255, s[1]/255, s[2]/255, THREE.SRGBColorSpace)` in both helpers.

#### P1-10 — In VR, the split-lens clip plane is built in rig-local space
- **Where:** `edition-binder.js:1386-1395` (`updateSplitPlanes`).
- **Mechanism:** the camera is a child of the XR rig (`xr-rig.js:21-24`). `camera.position` and `camera.quaternion` are therefore rig-local, while `unproject()` gives world space. In VR the rig is always moved to the viewpoint (`main.js:1167, 1282`), so the seam plane passes near the world origin instead of through the head. The seam is misplaced, or one half of the view disappears.
- **Fix:** use `camera.getWorldPosition(_o)` and `camera.getWorldQuaternion(_q)`, with module-level scratch vectors.

### P2

**Time Lens, VR and XR state**
1. **Time Lens state leaks across modes.**
   - `setEdition` clears `timeLensActive` but leaves the VR bezel visible (`main.js:1074`).
   - `enterExhibit` doesn't reset `timeLensActive` (`main.js:1512-1517`), so the lens carries into the next exhibit and blocks every showcase that requires `!timeLensActive`.
   - `setTimeLens` has no mode guard, and the wrist panel can enable it in the hub or Gap.
   - `setTimeLens` during Split leaves the split UI showing (`main.js:6043-6078`; it never calls `hud.updateEditionUI`).
   - **Fix:** reset the flag and the bezel in `enterExhibit`; add `if (active && state.mode !== 'exhibit') return`; call `hud.updateEditionUI` and `updateAudioRouting()` from `setTimeLens`; re-sync the bezel on `sessionstart`.
2. **Enter VR button.** `toggleVR` (`xr-rig.js:355-367`, caller `main.js:440-443`):
   - Returns `false` after successfully ending a session, which shows "WebXR headset not detected".
   - `requestSession` rejections (double-click `InvalidStateError`, permission denied) go unhandled.
   - **Fix:** return `'ended'` from the exit path, wrap the call in try/catch with a toast, and ignore clicks while a request is pending.
3. **The rig transform isn't reset on `sessionend`** (`xr-rig.js:129-135`). After leaving VR, the desktop camera and OrbitControls are offset by the leftover rig position and rotation. **Fix:** `rig.position.set(0,0,0); rig.rotation.set(0,0,0)`.
4. **Spatial audio listener uses rig-local coordinates** (`spatial-audio.js:176-183`). It reads `camera.position` and `camera.quaternion`, so VR panning is computed from near the origin. **Fix:** use `getWorldPosition` / `getWorldQuaternion`.
   - There is also no `setPosition`/`setOrientation` fallback when `AudioListener.positionX` is missing. I believe Firefox and older Safari lack it; that is from memory, so check it.
5. **A temple orb click starts another overlapping cycle and audio source** *(agent-reported)*. `TempleOrbSim.trigger()` (`vrml-sim.js:292-297`) restarts on every click. **Fix:** `if (this.active) return false`.
6. **Exhibit AudioContexts are never closed.** `KeyboardSim` and `TempleOrbSim` each create their own (`vrml-sim.js:126, 276`), and `clearExhibit` nulls the sims (`main.js:1202-1204`), so each keyboard or temple visit with audio on leaves one running. **Fix:** call `audioCtx?.close()` in `clearExhibit`, or share `spatialAudio`'s context.
   - Separately, `ensureAudioLoaded` (`vrml-sim.js:118-133`) keeps a rejected promise, so one network error disables keyboard audio for the rest of the visit.

**Hub**

7. **Performances keep running after you leave the hub** *(agent-reported)*. Stamp and portal clicks (`main.js:6364-6413`) open exhibits during Orchestra, Living Score, Duet or Maestro replay. The performance freezes and resumes on return, and `syncMaestroSong` can hide the shared banner (`festival-hub.js:1544-1553`). **Fix:** export `cancelOtherHubPerformances` (`festival-hub.js:3163`) and call it from `enterExhibit`, `enterGapChamber` and `enterHub`.
8. **Moving the mouse cancels the homecoming animation and the constellation ceremony** (`festival-hub.js:931-933`, `1018-1022`, with `main.js:6550-6556`). May be intentional. **Fix:** don't cancel on `pointermove`, and skip `focusPassportStamp(null)` while `getHomecomingState().active`.
9. **Maestro spark and duet issues** *(agent-reported)*. The Maestro spark stays visible when a replay is interrupted (`festival-hub.js:3156-3161`; add `mSpark.visible = false`). `triggerMaestroReplay` doesn't cancel the Duet (`:1602-1609`). The ceremony ring pulse can't be reached (`:4163`; add `&& !constellation.ceremonyActive`).
10. **The orb-ritual charge glow is overwritten in the same frame** *(agent-reported)*. `stepOrbRitual` sets it (`main.js:5881-5883`) and `applyTempleOrbToVisuals` resets it to 0 (`main.js:6188-6192`).

**Input and URL handling**

11. **Keyboard input** *(agent-reported)*. `pressedKeys` and `orbRitual.holdingDesktop` are never cleared on `blur` (`main.js:6584-6692`): alt-tabbing while holding W keeps the camera drifting, and holding R keeps charging the orb. Ctrl/Cmd combos (for example Ctrl+P) also toggle modes. **Fix:** clear both on `blur`, and return early when `e.ctrlKey || e.metaKey || e.altKey`.
12. **`?edition=` is not validated** (`main.js:8066`). Any value other than `original` shows Enhanced visuals with Original lighting and disables the showcase buttons. **Fix:** `params.get('edition') === 'original' ? 'original' : 'enhanced'`.
13. **QA hook passes swapped arguments** (`main.js:7545`). `state.hub.update(state.simTime, dt, camera)` doesn't match the signature `update(dt, time, cam)` (`festival-hub.js:3341`), so the gaze-dwell test passes trivially. **Fix:** swap the first two arguments.

**Converter fidelity (shipped content affected)**

14. **ROOM sculptures spin about 1.8× too slowly** (`tools/converter/src/wld-parser.js:799-827`). In the original, `25` is a period in timer ticks (`TASKS.C:81`, at 1190000/6500 ≈ 183 Hz), and each wake applies one relative rotation (`DEMOTASK.C` `rel_rot_segment`). So `c6;0,-15,0` should turn at about −110°/s; the converter outputs `rot*4` = −60°/s. **Fix:** `args = rot * (1190000/6500) / periodTicks`, with `periodTicks = parseInt(toks[1])`.
15. **VRML TextureTransform is applied in the wrong order, and rotation is dropped** (`exhibit-builder.js:768, 850-852, 891, 958, 1005`). The code computes `uv*S+T`; VRML97 gives `S·R·(uv+T)` about the center. Monolith 2–6 have both scale and translation, and `column.wrl` has `rotation 0.1`, so these textures are offset or unrotated.
16. **Textured VRML surfaces are tinted by the diffuse colour** (`exhibit-builder.js:1216`, and `:1441`). VRML97 says an RGB texture replaces the diffuse colour, so the Monolith floor, Temple granite and Stairway stone come out darker or tinted. **Fix:** use `[1,1,1,1-tr]` whenever `texUrl` is set.

**Latent: no shipped trigger today** *(agent-reported against the REND386 C sources)*

17. Polyobj and polyobj2 winding and side order are reversed versus `WPARSE.C:1812-1825` (`exhibit-builder.js:230-237`). Shipped colours and floor overrides hide it.
18. A space-separated polyobj2 surface makes every vertex (0,0,0) (`wld-parser.js:850-865`). The `segment` record reads position before rotation, the reverse of the original (`wld-parser.js:573-574`).
19. PLG indices and vertex counts are not validated (`plg-parser.js:77, 92-96`), leading to NaN glTF min/max or a TypeError in `geometry-utils.js:123-124`. `include` has no guard against cycles (`wld-parser.js:547-566`).
20. VM semantics differ from the original: `selected(0)` inverts the test (`vr386-vm.js:366-370`), `attach` defaults to 0 instead of 1 (`:358`), and `postest` uses local rather than world position (`:310`).
21. `converter.test.js:183-451` checks existing artifacts before the last test (`:472-483`) regenerates them, so a regression only fails on the second run. Move `buildAllExhibits` into `before()`.

**Build (dev only)**

22. **Stopping the dev server copies about 146 MB into `player/dist`** (`player/vite.config.js:56-71`). Vite runs `closeBundle` when the dev server shuts down (confirmed in `vite/dist/node/chunks/node.js:19941`). **Fix:** add `apply: 'build'` to the plugin.
    - Also, at `vite.config.js:38`, `target.startsWith(rootDir)` is a prefix check, so a sibling folder such as `exhibits-x/` would pass. No such folder exists. **Fix:** `target === rootDir || target.startsWith(rootDir + path.sep)`.

---

## 3. Files audited and clean areas

**Audited:** `tools/converter/src/*.js`, `tools/converter/test/converter.test.js`, `shared/vr386-vm.js`, `player/src/main.js`, `asset-url.js`, `studio-ref.js`, `audio/spatial-audio.js`, `gap/museum-in-the-gap.js`, `hub/festival-hub.js`, `hub/journey-recollection.js`, `sim/hand-rig.js`, `sim/vrml-sim.js`, `ui/hud.js`, all `visuals/*.js`, `xr/xr-rig.js`, `style.css`, `index.html`, `vite.config.js`, `.github/workflows/deploy-pages.yml`.

**No bugs found in:**
- **GitHub Pages subpaths:** every fetch and loader URL goes through `assetUrl()` (resolved against `document.baseURI`, with `base: './'`). There are no absolute `/exhibits` or `/commissions` paths. Every runtime asset is tracked in git with matching filename case, and nothing on disk is gitignored. The deploy workflow (`npm --prefix player ci` → root `npm run build` → `player/dist`, plus `.nojekyll`) is correct.
- **XSS:** `hud.renderInspector` escapes every field. Toasts, titles and buttons use `textContent`. The hub draws text to Canvas2D. The X-ray pill HTML contains only numbers. `?exhibit=` can only produce same-origin URLs.
- **localStorage:** passport load and save are wrapped in try/catch and type-filtered; `sanitizeShowcaseIds` whitelists and de-duplicates.
- **Shaders:** every `onBeforeCompile` `.replace()` target exists in the r188 chunks (`<common>`, `<begin_vertex>`, `<worldpos_vertex>`, `<opaque_fragment>`, `<dithering_fragment>`), and `customProgramCacheKey` is set wherever needed.
- **Teardown of transient showcase controllers:** castle, cathedral, first-touch, sculptures, room, journey-recollection, monolith blink, slab, stairway, squisher, car wind, dragon puppets and looking glass all dispose what they create and clear their timers.
- **GLB writer:** 4-byte chunk and bufferView alignment, padding, the Uint16 index limit and accessor min/max.
- **Triangulation and transforms:** primitive windings, quaternion and Transform.center handling, RYXZ order, PLG `#MULTI` and FIG `v*scale+shift` all match the original sources.
- **`hand-rig.js`:** clamped `acos`, null joint poses handled, units consistent.
- **XR controllers:** gamepad and axes null checks, controllers added to the rig once, handedness rebinding.
- **DOM and CSS:** every `getElementById` target exists in `index.html`, and all overlays have `pointer-events: none`.
