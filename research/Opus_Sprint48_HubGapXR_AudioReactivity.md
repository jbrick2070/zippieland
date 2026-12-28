# Track D blueprint: whole-world audio reactivity for the Hub, the Gap and Quest

This is a design only. I changed no repo files; the blueprint is also saved as the plan file.

## What to know before building

1. **The audio values the brief asks for don't exist yet.** `getReactiveEnergy()` (`megatripolis-sound.js:2299-2336`) returns only `{active,bass,mid,high,beatPulse}`. There is no `drumsPulse`, `synths`, `fx` or `energy`. It also creates a new object on every call (2309, 2329) and consumes the beat queue, so it can't be shared between callers.
2. **The Gap never gets a beat, and gets no audio at all.**
   - Only the electronic drum kits (1853-1897) and the pad trigger (1802) add beats to `_pulseQueue`.
   - The Gap's own `cauldron` style (1909-1918: didgeridoo, gong, frame drum, tabla, flute) adds none. Neither do `sacred`, `jam120`, Studio stems or BYO.
   - The Gap's `update()` isn't given any audio input either: `main.js:7514` passes only `ctrlPositions`.
3. **The Hub's existing reactive code runs at exactly the wrong times.** `festival-hub.js:4252-4254` is the last arm of an else-if chain.
   - For any visitor with a stamp, the Dreams arm (4201) wins and holds `archGroup.scale` at 1.0 (4236), so the reactive arm never runs at rest.
   - It *does* run during Symphony `conducting_30`, `eternal_replaying`, Conductor `conducting`, Orchestra `wave`, the Duet's first two phases, `maestro.active` and Recollection. Those are the states that should pause it.
   - **Delete it.**
4. **Several named elements don't exist.** The Gap has no stained-glass shafts and no golden-colonnade mesh. The Hub has no portal "halos/beams" and no floor "stars". Each is mapped to a real object below; anything to be added is marked **NEW**.

---

## 1. What the sound engine must provide (`megatripolis-sound.js`)

**NEW `getReactiveFrame(out)`.** It fills a caller-owned object, creates nothing, and is called **once per frame**. Keep `getReactiveEnergy()` for the debug API (`main.js:8165`), but have it return a copy of the last computed frame without consuming the beat queue.

```
out.active  out.downbeat (true for one frame)  out.drumsPulse (onset envelope, decays ~3.2/s, 333 ms refractory)
out.bass / out.synths / out.fx (0..1, smoothed)  out.energy (τ≈1.5 s)
out.gong / out.didge / out.flute / out.tabla (Gap envelopes)  out.gain (0 | 1 | 1.8, capped in VR)
```

| Source | drumsPulse | bass / synths / fx | downbeat |
|---|---|---|---|
| Synth | beat-queue events | master analyser bins 1-3 / 4-39 / 40-199 (existing math, 2324-2333) | event at `s===0` (add it to the kits at 1851-1897 too) |
| Studio stems | flux onset on the drums analyser | NEW per-role `AnalyserNode` (fftSize 256), tapped from the per-source gain `g` at **1131** | bar clock: NEW `_studioStartAt = t0` (1133); `floor((currentTime − outputLatency − start)·getEffectiveBpm()/240)` (`getEffectiveBpm` at 1002) |
| BYO stem pack | same | same taps at **1520-1521** | gated onset: strength > 0.8, at least 1.5 s apart |
| BYO single mix | flux onset on the bass band | master analyser | gated onset |
| Direct stream / off | `active:false`, all zeros | | |

- **Tagged Gap beats.** In the `cauldron` branch, push events with a `kind`:
  - frame drum (1912) `drum`, strength 0.55 on step 0 and 0.3 otherwise
  - tabla (1913) `tabla` 0.35
  - gong (1911) `gong` 1.0
  - didgeridoo (1910) `didge` 0.8
  - flute (1917) `flute` 0.6
  - do the same for `sacred` (1920-1922)

  Envelopes:

  | Envelope | Attack | Release |
  |---|---|---|
  | gong | 80 ms | about 3 s |
  | didge | 0.6 s | 1.5 s |
  | flute | 0.3 s | 1.0 s |
  | tabla / drum | instant | 0.3 s |
- **In the Gap, `fx` and `bass` carry the mood, and `drumsPulse` is only an accent.** `detectStemRole()` (453-462) sorts tabla, gong, didge and flute stems into `fx`.
- **Keep the analysers running.** Connect the four role analysers to one shared zero-gain node, then to `ctx.destination`.
- **No allocations in the queue.** Replace the object pushes into `_pulseQueue` with a 64-slot ring buffer (`Float64Array at`, `Float32Array strength`, `Uint8Array kind`).

## 2. Frame plumbing (`main.js`)

- **One frame object.** Create a single module-scope `reactiveFrame`.
- **Read once per frame.** In the `renderer.setAnimationLoop` callback (7419), just before 7455, call `rf = megatripolisSound.getReactiveFrame(reactiveFrame)`. With audio disabled, or React set to Off, pass `active:false` so the world eases back to rest.
- **Pass it on.**
  - 7456: `state.hub.update(…, rf)`
  - 7514: `state.gapChamber.update(…, ctrlPositions, rf)` (new 5th parameter, default `null`)
- **Test paths stay deterministic.** 7970, 7971 and 8280 pass nothing, and a **`null` frame snaps everything to its exact resting value in the same frame**.
- **Haptics.** After the updates, call `reactiveHaptics.step(dt, rf, hubOrGap.getReactiveYield())`.

## 3a. Festival Hub (`festival-hub.js`)

**Where the code goes.**
- Put one reactive block after the idle pFill loop (4274-4283) and before `journeyRecollect.step` (4284).
- **Delete 4252-4254.** **The audio never writes `archGroup.scale`.** Ceremonies own it, and every debug getter reports it as `ringScale` (1884, 2052, 2406, 2677, 2981, 3105, 3351).
- The QA script checks `ringScale` (`capture_screenshots.py:2831, 2857, 3159, 3198`). It never calls `getReactiveEnergy` or reads `beatPulse`, so the deletion breaks no assertion.

**When it backs off.** There are two smoothed gains: `gAmb` for the environment and `gPortal` for the portals. Each one's target is the **minimum** over whatever is active. They fall with τ 0.35 s and recover with τ 1.2 s.

| Active owner | gAmb | gPortal |
|---|---|---|
| `symphony.phase≠'idle'` (3845/3922) | 0.20 | **0** |
| `eternalEncore.phase≠'idle'` (3978/4054) | 0.20 | **0** |
| `conductor.phase≠'idle'` (3646) | 0.25 | **0** |
| `orchestra.active` (3532) | 0.25 | **0** |
| `livingScore.replaying` (3763) | 0.30 | **0** |
| `duet.phase≠'idle'` (3461-3518) | 0.30 | 0.30 |
| `journeyRecollect.active` (4157, 4284) | 0.35 | **0** |
| `maestro.active` (3395) | 0.50 | 0.50 |
| `constellation.ceremonyActive` / `homecoming.active` | 0.50 | 0.30 |
| `focusedStampId` / `dream.active` | 0.60 | 0.40 |

**Who owns the portal lights.**
- Compute `idleOwnsPortals` with the exact condition used at 4274. `pFill` and `arch.scale` are written only while it is true.
- **When it turns false while `journeyRecollect.active`, write the resting values once:** `arch.scale = 1`, `pFill = 1.65`.
- The reason: performances rewrite both every frame, but Recollection writes neither. `cancelOtherHubPerformances` resets `pFill` (3225-3227) but not `arch.scale`, so without the one-shot write a ripple boost freezes for the whole Recollection.

**Safe portal indexing.** `portalCards.set` (696) runs after `await fetch` (653), so the Map's order is the order the fetches finished. Store NEW `card.idx` (the sorted index from 600) and `card.veilMat` (632) on each card.

**What reacts to what** (Subtle values; each write is `base + delta·g·rf.gain`):

| Element | Driver | How it is written |
|---|---|---|
| 3 truss rings `archGroup.children[i]` (530-542, one material each) | magenta ← `drumsPulse`; cyan ← `synths`; gold ← `bass` | `color.copy(ringBase[i]).lerp(WHITE, ≤0.22)`. Bass breath on the child ring only: `ring.scale = 1+0.012·bass·gAmb` |
| Floor `floorMat` (491; `advanced-shaders.js:539`) | `drumsPulse`, `bass` | **NEW** `uPulse`, `uBass` (default 0): `pulse*=1+uPulse*1.4`; `centerRing*=1+uBass*0.9` |
| Sky `skyMat` (500-525) | `energy` | **NEW** `uEnergy`: aurora `*(1+uEnergy*0.6)` |
| Dust motes `motes` (570-582) | `fx`, `energy` | size `0.28·(1+0.25fx)`; opacity `min(1, 0.85·(1+0.12e))` |
| Astrolabe lights (1103-1111; nothing else writes them) | `synths` warm bloom; `fx` rim | `base·(1+0.25·synths)` / `base·(1+0.3·fx)`. The `astrolabePivot` rotation (3390) stays tied to time |
| `card.pFill` (692; rewritten every idle frame at 4279) | `bass` + ripple | `*= 1+gPortal·(0.30bass+0.35ripple)`, only while `idleOwnsPortals` |
| `card.arch.scale` (629) | ripple | `1+gPortal·0.04·ripple`, only while `idleOwnsPortals` |
| `card.veilMat` (`advanced-shaders.js:580`) | `synths` + ripple | **NEW** `uGlow`: `veil*=1+uGlow*0.5` |

**Downbeat ripple.** On each `rf.downbeat`, set `rippleT = 0`. Then `ripple_k = exp(−2·(rippleT·18 − |idx − (N−1)/2|)²)`: a wave runs out from the centre of the arc in about 0.4 s, using a single number.

**Never drive** `archMat.color` (its resting colour depends on discovery state, 3376/1944), the banners, the plaques or the archival previews.

## 3b. Museum in the Gap: The Ambient Cauldron (`museum-in-the-gap.js`)

**Master gain:** `gGap = smoothed(min(owners)) × housingFade.alpha × rf.gain`. The Archival Revelation (alpha → 0) switches the reactive layer off, which keeps "20e" pure. The block goes at the end of `update()` (before 2675).

**When it backs off:**

| Owner | Gain | Also |
|---|---|---|
| `mp.active`, Midnight Performance (2215) | **0** | Act V must read 0 (QA `accentLightsMaxIntensity == 0`, `capture_screenshots.py:2605, 2686`) |
| `encore.mode≠'idle'`, Midnight Encore (2417) | **0** | |
| `highFive.active` / `waveBack.active` (2577, 2616) | 0.25 | hand pool light to 0; never touch `handCuffGlow` |
| `w2Demo.active` (2110) | 0.5 | the demo relic's pool light and breath ring to 0 |
| `breath.active` (2655) | 0.7 | no breath-ring writes |

**What reacts to what:**

| Brief name → real object | Driver | How it is written |
|---|---|---|
| Oculus glow → `moonBack` (660-662, intensity 14, sits under `oculusSpinner` at 1472). Nothing else writes it | `gong`, `didge` | `14·(1+gGap·(0.35gong+0.12didge))`. Leave the spinner and its GLB materials alone |
| Dome `domeMat` (328-346) | `didge` ribs; `gong` shimmer | **NEW** `uRib`, `uShimmer`: `rib*=1+uRib*0.8`; `shimmer*=1+uShimmer*1.2` |
| "Stained-glass shafts" → arch uplights (Wing 1 at 1432-1436, Wing 2 at 1450-1454) | `synths` + `flute` | Every frame: `baseIntensity·housingFade.alpha·(1+gGap·(0.2s+0.25f))`. NEW refs `w1Uplights` / `w2Uplights` |
| "Golden colonnade" → brass dais trims `brassTrimMat` (396) and `bTrim` (562), one per wing | `tabla`, `drumsPulse` | Hoist refs, **null-guarded** because they're created inside `if (tatamiBase)`. Emissive `#c8a862` with `emissiveIntensity = alpha·gGap·(0.6t+0.4d)` (rest is exactly 0) |
| Altar plinths → per-relic pool lights (W1 429-432, W2 569-572). The plinth GLB clones share materials, so don't touch them | per relic (see below) | `baseIntensity·alpha·(1+0.25·gGap·env)` |
| Dust motes (2066-2070, plus a ref to `motes.material` at 689) | `bass`; `fx` | drift amplitude `0.24·(1+0.5gGap·bass)`, measured from `moteBaseY`; opacity `min(0.8, 0.55·(1+0.4gGap·fx))` |
| Breath ring `slot.breathMat` (eye ring, Wing 1) | `flute` | `uIntensity = 0.12·gGap·flute`; NEW `fluteArcPhase` drives `uPhase` |
| **Gong floor ripple** (Wing 2 dais only) → `mpFloorWaveMat` (925-955) / `mpFloorWave` (956-960, at z 17.5) | gong onset | Only when `!mp.active && encore idle && !w2Demo.active`: radius `age·4.5`, alpha `0.22·(1−age/2.4)·gGap`, colours `#a78bfa` → `#ffcf56`. Afterwards `uAlpha=0`, `visible=false`. In Wing 1 the gong lands through `moonBack` and the crown pool light |

**Instrument for each relic's pool light:**

| Wing 1 | Wing 2 |
|---|---|
| crown ← gong | leviathan ← didgeridoo |
| hand ← tabla | first_body ← frame drum |
| eye ← flute | sunday_machine ← tabla |
| | heartbeat ← `drumsPulse` |

**Never drive:** `handCuffGlow`, `carHeadlight`, `heartbeatPulseLight`, `sonarMat`, `sqDiffuseMats`, the arch and plinth GLB materials, `pedTatamiMat`.

## 4. Quest comfort, haptics and the React control

- **No camera shake.** Audio never writes `camera`, `xrRig.rig` or any parent transform, and never moves large objects. Scale changes stay within 4%.
- **Nothing flashes faster than 3 Hz.**
  - Every channel whose brightness can rise more than 10% goes through a shared **FlashGuard**: attack ≥ 60 ms, release ≥ 250 ms, and a **333 ms refractory** before it can fire again.
  - This is enforced on the envelope, not assumed from BPM, because 16th-note onsets, pad mashing or 174-BPM tracks would otherwise exceed it.
  - Sky, dome and floor brightness change at most ±15% in VR.
- **Club is softened in the headset:** `rf.gain = inVR ? min(modeGain, 1.3) : modeGain`. Text never reacts.
- **Micro-haptics (default Off).** NEW `XrRig.pulseBeatHaptic` next to `pulseHaptic` (`xr-rig.js:166-175`). It fires only when all of these hold:
  - in VR, with React not Off and Haptics On
  - on `rf.downbeat`
  - at least 1.2 s since the last beat pulse
  - `yieldGain ≥ 0.9`, so it stays quiet during performances
  - **at least 400 ms since any other haptic.** Record NEW `_lastHapticAt` inside `pulseHaptic`, so beats never stack on `main.js:8750`, 1978, 2006 or 2027.

  Strength: Subtle 0.10 / 20 ms, Club 0.16 / 24 ms.
- **Drawer control.**
  - In `index.html`, after the Master Vol row (81-86), add a NEW `sound-react-row` (`role="radiogroup"`) with Off / Subtle / Club buttons (`data-react-mode`, `aria-pressed`) and `#btn-sound-haptics`.
  - Wire it next to `main.js:1592` and sync it in `syncSoundDrawerUI` next to 1329-1335.
  - Save to `localStorage` keys `zl.reactMode` and `zl.beatHaptics`. Default to `subtle`, or **`off` if the user has `prefers-reduced-motion`**.
  - Make the "Hub lights reacting!" status line (1301) depend on the mode.
- **In the headset.** The drawer isn't reachable during an immersive session, so add a NEW wrist button `cycleReact` at y −0.195 (`xr-rig.js:266-273`). Handle it at 339-346 and relabel it like `_updateWristSnapLabel` (309).

## 5. Top 3 bug and risk watches

1. **Resting values drifting.**
   - Always write absolute values (`base·(1+δ)`) from bases cached once at build time: `ringBase[]`, the astro bases, `moonBack` 14, mote size and opacity, `baseIntensity × housingFade.alpha`, trim emissive 0, uniforms 0.
   - Never multiply (`*=`) a value that wasn't freshly written this frame. `pFill` only counts while the 4274 condition holds.
   - `accentPoolLights` are otherwise rewritten only when `housingFade` changes (1542). Once this layer writes them, it must write them every frame, including at gain 0.
   - When `active:false`, envelopes below 1e-3 snap to 0, so values land exactly on the base. A `null` frame snaps immediately.
2. **Shared materials.**
   - The arch and plinth GLB clones (`proto.clone(true)` at 1424, 1443, 1494) share materials across both wings, and `applyHousingAlpha` changes them through `housingMatCache` (1553-1560). Never touch them, nor `pedTatamiMat` (413, shared by three pedestals).
   - Safe to drive because each has its own material: the Hub rings, the per-portal veils, the per-wing trims, `moonBack`, the astro lights.
   - Use module-scope scratch objects and no `new THREE.Color` in the reactive path. The existing performance code allocates colours every frame (3613, 3620, 3733, 3741, 3821, 3914); don't copy that.
3. **Cleanup and lifecycle.**
   - **Hub:** it has no `dispose()` and lives all session (built at `main.js:8738`, hidden at 1943 and 2118). Add NEW `hub.resetReactive()` and call it when the Hub is hidden.
   - **Gap:** `dispose()` (2676) walks `group`, so any NEW mesh must be parented under it.
   - **Engine:** disconnect the role analysers and the sink in `dispose()` (2385-2439), and disconnect the per-source taps together with their sources.
   - Call `getReactiveFrame` exactly once per frame.
   - Also: `main.js:7498` and 7511 already create a `Vector3` per controller per frame; worth fixing while in there.

## Files to change

- `megatripolis-sound.js`
- `advanced-shaders.js` (539, 580)
- `festival-hub.js`
- `museum-in-the-gap.js`
- `xr-rig.js`
- `main.js`
- `index.html`
- NEW `player/src/audio/reactive-envelope.js` (smoother and FlashGuard, state held in a `Float32Array`)

## How to verify

1. `cd player && npm run build` succeeds.
2. `python tools/qa/capture_screenshots.py` passes unchanged, including the `ringScale` and `accentLightsMaxIntensity == 0` checks.
3. **New test hooks** `setReactMode(m)` and `injectReactiveFrame(f|null)`. Then check:
   - With an active frame, ring colours differ from base and `pFill > 1.65`. After a `null` frame, `pFill === 1.65`, the rings are back at base, every new uniform is 0 and `moonBack === 14`.
   - Symphony or Orchestra with an active frame drives `gPortal` to 0, and the portal values match a run with no audio.
   - The Midnight Performance with an active frame still reads 0 in Act V.
   - 8 Hz pulses for 3 s produce at most 9 brightness rises.
4. **Allocations:** 30 s in the Chrome DevTools allocation timeline, in the Hub and the Gap, shows nothing allocated per frame by the reactive code.
5. **On a Quest 3:**
   - **Setup:** `vite dev` binds `127.0.0.1` without HTTPS, and WebXR needs a secure context. Run `adb reverse tcp:5173 tcp:5173` and open `http://localhost:5173` in the headset.
   - **Check:** no shake; haptics only on downbeats and only when switched on, never during performances; the wrist button cycles React modes.
