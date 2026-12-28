# Sprint 48 — 3D Spatial Sound Design & QA Review

## Verdict — 🟡 CONDITIONAL GO

**The soundtrack assets are fundamentally sound. The runtime needs three P1 fixes before I would sign off on the Quest release.**

The biggest opportunities are eliminating sticky fallback, controlling decoded memory during portal hopping, preserving stereo spatial width, and making the architecture of each universe audible.

I inspected all four requested files, decoded and measured all 59 MP3s, and exercised the actual JavaScript sound-system class with mocked Web Audio and network operations. **No files were modified.**

### Measured results

| Check | Result | Assessment |
|---|---:|---|
| Manifest integrity | 15 rooms, 59/59 files matched | 🟢 |
| Compressed size | 106,947,386 bytes / 101.99 MiB | 🟢 |
| Sample rate | 44,100 Hz throughout | 🟢 |
| Channel mapping | Mono drums/bass, stereo synths/FX | 🟢 |
| Decoded frame alignment | Exact within every room using FFmpeg | 🟢 |
| MP3 initial skip metadata | 1,105 samples across all 59 files | 🟢 |
| Raw stereo mix loudness | −13.5 to −11.6 LUFS-I | 🟡 |
| Highest raw stereo mix peak | **+3.1 dBTP**, Temple | 🔴 |
| Largest decoded room at 48 kHz | **322.65 MiB**, Gap | 🔴 |
| Rapid three-room transition | 12 outstanding decode requests in mock | 🔴 |
| HRTF nodes allocated | 16 inside this sound system | 🟡 |

Measurements cover decoded audio before Web Audio processing. Actual Quest output, browser-specific decoding, HRTF perception and CPU utilization remain hardware verification items.

---

# 1. Bugs & regressions

File references below use these abbreviations.

- **S** — `player/src/audio/megatripolis-sound.js`
- **M** — `player/src/main.js`
- **P** — `tools/audio/pack_studio_stems.py`
- **J** — `player/public/audio/stems/manifest.json`

## P0 — Critical

**None confirmed.** I found no demonstrated permanent application crash, corrupted soundtrack asset or stale-generation playback takeover.

## P1 — Fix before release

### P1-1. Studio fallback becomes permanently sticky

**S:1029–1035, 1046–1058, 1074–1080, 1104–1110, 1143–1152**

Two independent defects.

- One failed MP3 fetch or decode sets `_studioFallback = true` globally. Every subsequent healthy universe continues playing synthesized music.
- A failed manifest request retains its resolved-null `_studioManifestPromise`. Even switching Synth → Studio cannot recover it.

I reproduced both with the actual class. Following a failed manifest and manual engine retry, there was still only **one manifest fetch**.

The drawer compounds the problem by displaying the selected engine instead of the audible engine.

**M:1309–1315, 1388–1404 · S:2370–2377**

**Surgical fix**

- Scope fallback to the failed profile and generation.
- Clear the manifest promise after unsuccessful resolution.
- Retry on room change or explicit Studio selection, with bounded backoff.
- Expose `effectiveEngineSource`, `studioError` and `fallbackProfileId` through `getDebugState()`.
- Display **Studio unavailable — Live Synth active**.

### P1-2. Portal hopping can overwhelm Quest memory

**S:1037–1044, 1061–1117, 1235–1239, 2385–2394**

The generation checks correctly prevent obsolete requests from starting playback. My reverse-completion test confirmed that only the newest room started.

However, `Promise.all()` launches every stem concurrently. Obsolete fetches continue, and already-started `decodeAudioData()` operations remain outstanding.

Decoded Float32 cost at 48 kHz:

| Universe | Duration | PCM memory |
|---|---:|---:|
| Gap | 293.68 s | 322.65 MiB |
| SCUBA | 283.28 s | 311.22 MiB |
| Hub | 258.52 s | 284.02 MiB |
| Car | 227.88 s | 250.36 MiB |

**J:4–42, 78–116**

Hub → Gap → SCUBA represents approximately **918 MiB of potential decoded PCM** if those jobs overlap fully, before decoder scratch memory, textures and geometry.

Additionally, `_stopStudioStems()` disconnects sources but retains `_studioCache` during Original mode, Audio Off and engine changes.

**Surgical fix**

- Attach one `AbortController` to each room load.
- Abort obsolete fetches immediately.
- Introduce a global two-job decode limit, with generation checks before and after each decode.
- Release decoded buffers when Studio becomes inactive, especially on Quest.
- Retain only the current decoded room. Cache compressed responses separately if needed.

### P1-3. Archival mute has a transition window and bypasses

**M:2112–2143, 2468–2469 · S:1007–1025, 1184–1198**

The established Original-mode guard correctly stops Studio, disables synthesis and rejects live pads.

However, `enterExhibit()` changes the edition before awaiting `loadBoundExhibit()`. The soundtrack receives its new context only after loading finishes. The previous Enhanced soundtrack can therefore continue while an Original exhibit loads.

Other issues:

- The immediate mute occurs **before** the dynamics compressor, which has approximately 6 ms of lookahead. [Web Audio compressor specification](https://www.w3.org/TR/webaudio-1.0/#DynamicsCompressorNode)
- BYO and direct streams bypass the archival gate. **S:795, 813–822, 1168–1171, 1197–1198**
- The separate spatial-effects engine receives only the global audio flag. **M:1222–1226**
- Selecting a locked channel in Original directly mutates `mode`, bypassing BYO cleanup. **M:1552–1559 · S:1331–1345**

**Surgical fix**

Push the new archival context synchronously before the exhibit-loading `await`. Add an immediate post-compressor `archivalGate` and route Lock selection through `setLockChannel()`.

For strict archival purity, also gate contemporary effects and BYO playback. Preserve the historical `tone1.wav` and `willow1.wav` paths independently.

---

## P2 — Audible quality and performance regressions

### P2-1. Looping produces a pronounced fade valley

**P:84–109, 174–193 · S:1119–1134**

The shared `t0` and playback rates are correct. All four stems within each room decoded to identical frame counts in my tests.

**I did not reproduce cumulative MP3 drift.** The common encoder delay is also consistent across all 59 assets.

The concrete problem is the baked 1.2-second fade-out followed by a 25 ms fade-in, with no overlap.

| Room | Last 100 ms RMS | First 100 ms RMS |
|---|---:|---:|
| Keyboard | −84.0 dBFS | −6.6 dBFS |
| Squisher | −58.4 dBFS | −16.3 dBFS |
| Hub | −85.8 dBFS | −88.9 dBFS |
| Gap | −77.9 dBFS | −90.3 dBFS |

Keyboard is particularly exposed because it loops every 54 seconds.

The packer also records a rounded maximum duration without explicitly padding or trimming each encoded bus to an identical sample count.

**Fix:** Validate decoded frame counts at runtime, establish common sample-based loop boundaries and create an overlap seam. Store exact frame counts in the next manifest revision.

### P2-2. Stereo stems lack independent spatial width

**P:52–57 · S:680–688, 1123–1133, 976–981**

Each stereo synth and FX bus feeds one HRTF position.

One important correction: current Chromium processes stereo input channels separately through its HRTF implementation. A universal mono collapse is not established. [Chromium HRTF implementation](https://raw.githubusercontent.com/chromium/chromium/main/third_party/blink/renderer/platform/audio/hrtf_panner.cc)

The actual limitation is that both channels share one spatial location. They cannot form independently positioned virtual speakers.

The existing BYO stereo path already demonstrates the appropriate splitter pattern at **S:839–852**.

**Fix:** Give synths and FX independent L/R spatial emitters.

### P2-3. Full-band spatial bass lacks a stable center

**S:681–684, 977–980, 1129–1132**

Every frequency in `bass.mp3`, including deep sub-bass, passes through the moving-listener HRTF relationship.

Head rotation and distance changes can alter perceived low-frequency weight. Phase hollowing below 110 Hz remains a listening-test risk, rather than a confirmed defect.

**Fix:** Implement the complementary crossover described below.

### P2-4. Insufficient headroom and unmatched 3D levels

**P:90–107 · S:584–592, 614–620, 1192–1210**

The packer uses `amix normalize=0`, followed by `alimiter=limit=0.95`. FFmpeg's limiter enables automatic output leveling by default, reducing the intended margin. [FFmpeg alimiter documentation](https://ffmpeg.org/ffmpeg-filters.html#alimiter)

Measured unity-gain stereo sums:

| Universe | LUFS-I | True peak |
|---|---:|---:|
| Temple | −13.5 | **+3.1 dBTP** |
| Figures | −11.9 | +3.0 dBTP |
| Castle | −12.8 | +2.9 dBTP |
| Monolith | −12.3 | +2.8 dBTP |
| Ogre Gallery | −13.2 | +2.8 dBTP |
| Gap | −11.6 | +1.6 dBTP |
| Slabs | −12.9 | −0.5 dBTP |

**13 of 15 rooms exceed 0 dBTP before runtime processing.** The existing compressor and master attenuation provide protection, so these measurements do not establish audible output clipping.

The 3D/stereo toggle also uses identical unity targets despite HRTF filtering and distance attenuation.

**Fix:** Introduce measured room trims, explicit summing headroom and independently calibrated spatial compensation.

### P2-5. Stage origin carries between universes

**S:892–919, 943–985, 2431 · M:1735–1748, 7445–7453, 7642–7651**

The stage origin resets only on disposal. Its follow condition considers X/Z distance exclusively.

I reproduced a 14.2 m vertical movement leaving the stage at its previous elevation.

This can cause incorrect elevation and attenuation after portal transitions, viewpoint changes and SCUBA movement. The SCUBA ride also changes camera position after the listener update.

**Fix:** Reset the stage on navigation/viewpoint discontinuities, include vertical displacement and update the listener after final camera movement.

### P2-6. Quest performs unnecessary panner updates

**S:647–705, 892–896, 962–985**

| Panner group | Allocated |
|---|---:|
| Live synthesizer | 6 |
| Studio | 4 |
| BYO stems | 4 |
| BYO stereo PA | 2 |
| **Total** | **16** |

Only three or four Studio panners normally carry Studio audio. Allocation does not mean all 16 are actively convolving.

Nevertheless, every group receives position automation even in stereo mode.

**Fix:** Update only audible panner groups. Disconnect spatial branches after the stereo transition completes and avoid scheduling unchanged positions.

---

# 2. Archival sound assessment

| Feature | Assessment | Recommendation |
|---|---|---|
| Original Studio and synth mute | 🟡 | Close the asynchronous transition window and add the final gate. |
| Temple `willow1.wav` | 🟡 | Existing 0.24 gain gives −12.4 dB ducking. Accelerate the attack. |
| Keyboard `tone1.wav` | 🟢 | Auto quiet mode and Keyboard stem exclusion are correct. |
| Keyboard Jam and Lock | 🟡 | Apply a small dynamic midrange dip while historical keys sound. |
| Squisher | 🟢 | Three valid stems. Do not require an FX bus. |

**Evidence:** S:395–412, 1018–1026, 1192–1195; M:1215–1234, 2294, 2338–2347, 4463–4469, 7663–7668; P:139–149; J:501–566.

Temple currently uses a 120 ms gain time constant, which allows considerable music through the opening transient. Use approximately **15 ms attack, 300 ms release**, and trigger ducking alongside Orb activation.

For Keyboard Jam, automate a music-only peaking filter around **1.5 kHz, Q 0.8, −3 dB** while keys sound. Leave the historical sample untouched.

---

# 3. Top 5 3D spatial sound refinements

## 1. True stereo orbiting speaker pairs

**Impact: Very high · Cost: Two additional Studio HRTF panners**

Implement at **S:666–688, 976–981, 1122–1134**.

```text
Stereo AudioBufferSource
    └─ roleGain
        ├─ stereoDry
        └─ ChannelSplitter(2)
            ├─ output 0 → gainL → HRTF-L ─┐
            └─ output 1 → gainR → HRTF-R ─┴─ spatialWet
```

| Parameter | Synths | FX |
|---|---:|---:|
| Pair half-angle | ±28° | ±18° |
| Initial per-channel gain | 0.5 | 0.5 |
| Orbit direction | Clockwise | Counterclockwise |
| Default radius | 5.5 m | 4.2 m |
| Elevation above ears | 0.8 m | 2.0 m |
| Position smoothing | 60 ms | 80 ms |

Start conservatively at −6 dB per channel and calibrate against the dry path.

```js
const a = phase + side * halfAngle;
const x = origin.x + radius * Math.sin(a);
const z = origin.z - radius * Math.cos(a);
const y = origin.y + earHeight + elevation;
```

Use one source per stereo stem. The splitter supplies both channels without additional decoded buffers.

**Quest budget:** six Studio HRTF panners maximum, four for Squisher. Keep drums stable in front and let the harmonic layers create motion.

## 2. Center-anchored sub-bass with spatial harmonics

**Impact: Very high · Cost: Four BiquadFilterNodes**

Implement at **S:682, 978, 1129–1132**.

```text
Bass source → roleGain
    ├─ LP110 → LP110 → centeredSub ────────────────┐
    └─ HP110 → HP110                              │
                  ├─ stereoDry                    │
                  └─ bassHRTF → spatialWet        │
                                                   ↓
                                Studio sum → DJ filter
```

Use a fourth-order Linkwitz–Riley crossover.

- Two cascaded second-order Butterworth filters per branch.
- Frequency **110 Hz**.
- Web Audio lowpass/highpass `Q.value = -3.0103`, equivalent to a linear Q of 0.7071. [Web Audio BiquadFilterNode specification](https://www.w3.org/TR/webaudio-1.0/#BiquadFilterNode)
- Keep the low branch centered and common to both listening modes.
- Exclude the sub branch from reverb and distance attenuation.
- Validate crossover summation with head rotations and mono fold-down. Compensate measured HRTF latency if necessary.

This gives the club kick and bass a stable foundation while upper bass retains physical direction.

## 3. Give all 15 universes their own acoustic architecture

**Impact: Transformative · Cost: One shared short stereo convolver**

Implement a per-profile spatial preset alongside `MEGATRIPOLIS_PROFILES`, **S:36–417**.

Suggested starting values below. Radius and height refer to the synth orbit, with height measured relative to the listener's ears.

| Universe | Radius | Height | Orbit °/s | IR length | Wet send | Acoustic character |
|---|---:|---:|---:|---:|---:|---|
| Hub | 6.0 m | +0.8 | 5 | 0.30 s | 5% | Club PA |
| Gap | 8.0 | +3.0 | 3 | 1.20 s | 12% | Stone cathedral |
| SCUBA | 6.5 | +1.8 | 7 | 0.85 s | 11% | Aquatic chamber |
| Car | 4.0 | +0.5 | 12 | 0.38 s | 7% | Railway arch |
| Figures | 5.0 | +1.2 | 10 | 0.45 s | 7% | Live percussion stage |
| Room | 2.6 | +0.3 | 3 | 0.18 s | 3% | Intimate studio |
| Hand | 2.2 | +0.4 | 4 | 0.16 s | 3% | Experimental lab |
| Ogre Gallery | 7.0 | +2.2 | 4 | 1.00 s | 10% | Stone sculpture hall |
| Slabs | 5.5 | +1.1 | 6 | 0.50 s | 7% | Concrete chamber |
| Monolith | 6.0 | +1.7 | 5 | 0.75 s | 9% | Fire ritual |
| Temple | 7.5 | +3.2 | 2 | 1.15 s | 10% | Sacred cathedral |
| Castle | 7.0 | +2.6 | 4 | 0.95 s | 10% | Great hall |
| Stairway | 4.5 | +1.5 | 8 | 0.35 s | 6% | Club corridor |
| Squisher | 3.0 | +0.8 | 14 | 0.20 s | 4% | Mechanical arcade |
| Keyboard | 2.4 | +0.3 | 2 | 0.12 s | 2% | Soundcheck booth |

### Acoustic graph

```text
Synths + FX + reduced drums send
    → Highpass(180 Hz)
    → Predelay(8–32 ms)
    → Stereo ConvolverNode
    → Lowpass(3–8 kHz)
    → roomWetGain
    → Studio spatial bus
```

Generate a deterministic procedural stereo impulse response once on room entry using decorrelated noise and exponential decay.

- **Cathedral:** sparse early reflections, long diffuse decay.
- **Car:** pronounced 68 ms and 103 ms reflections.
- **SCUBA:** darker 3.2 kHz return and slowly drifting FX elevation.
- **Club:** short, tight reflections preserving kick transients.
- **Lab:** close early reflections with minimal tail.

Use one convolver per active room, energy-normalized IRs and no reverb on historical audio. On constrained Quest hardware, shorten long IRs first.

## 4. Anchor moving music to actual landmarks

**Impact: Very high · Cost: Negligible additional DSP**

The necessary world-space data largely exists already.

| Landmark | Available reference | Musical treatment |
|---|---|---|
| SCUBA Whale | M:2659–2662, 7609–7616 | FX pair circles the whale |
| Car Roadster | M:7617–7624 | Upper bass and FX follow the frame |
| Monolith fire | M:934–945, 6918–6939 | FX gravitates toward the brightest active fire |
| Gap Oculus | M:2043–2046, 7059–7066, 8414–8423 | Elevated synth choir centered on the Oculus |
| Temple Orb | M:7543–7549 | Slow elevated orbit around the Orb |

The exact Gap Oculus transform is not exposed in the reviewed code. Use an explicit scene reference when available, with the existing crown slot as a verified fallback candidate.

Add an interface such as:

```js
megatripolisSound.setSpatialAnchor({
  roomId,
  x, y, z,
  strength: 0.7,
  maxDistance: 8
});
```

Clamp the landmark vector smoothly:

```js
const d = Math.hypot(dx, dy, dz);
const scale = d > 0
  ? maxDistance * Math.tanh(d / maxDistance) / d
  : 1;
```

Blend the clamped target with the local stage over 180–350 ms. Reset on portal navigation and keep drums locally anchored.

The whale should influence the music's direction without making the entire soundtrack disappear when it swims away.

## 5. Seamless transport, entry swells and loudness matching

**Impact: Very high · Cost: Primarily gain automation**

Implement at **S:1037–1044, 1119–1140, 1168–1239**.

```text
Studio dry ───────→ dryTrim ───────┐
Studio spatial ───→ spatialTrim ───┤
Centered sub ──────────────────────┤
                                  ↓
                              roomTrim
                                  ↓
                              entryGain
                                  ↓
                              DJ Filter
                                  ↓
                           musicDuckGain
                                  ↓
                             Compressor
                                  ↓
                            archivalGate
                                  ↓
                               Master
```

### Recommended automation

| Operation | Specification |
|---|---|
| Normal room departure | 80–120 ms fade-out before source stop |
| Room entry | 180–250 ms smooth swell from scheduled `t0` |
| Original-mode entry | Immediate hard mute |
| Stem mute | Existing 40 ms smoothing is reasonable |
| Stereo ↔ 3D | 100–150 ms complementary crossfade |
| Summing headroom | Start at −6 dB before compression |
| Room matching | Target approximately −16 LUFS-I at calibrated music output |
| Mode matching | Within ±1 LU across representative head orientations |
| Output ceiling | Verify ≤ −1 dBTP at maximum supported volume |

For looping, prepare a **shared, sample-aligned overlap seam** across every stem before playback. Choose musical boundaries per room, blend the outgoing tail with the incoming head, and set identical `loopStart` and `loopEnd` values.

Avoid scheduling repeated loops with JavaScript timers. Preserve native `AudioBufferSourceNode.loop` and the shared Web Audio clock.

---

## 4. Recommended implementation order

| Priority | Work | Release gate |
|---|---|---|
| 1 | Recoverable fallback, cancellation and bounded decoding | Required |
| 2 | Synchronous archival routing and stage reset | Required |
| 3 | Room trims, loop seams and transition envelopes | Required |
| 4 | Stereo speaker pairs and centered sub-bass | High-impact |
| 5 | Landmark choreography and room acoustics | Signature polish |

### Quest acceptance tests

- Rapidly traverse Hub → Gap → SCUBA → Car → Hub twenty times, checking memory recovery and stale playback.
- Force one manifest failure and one stem failure, then enter a healthy universe.
- Run Keyboard and Squisher through ten loop boundaries.
- Toggle Original during loading, playback, pad tails and BYO playback.
- Compare 3D On/Off at 0°, 90° and 180° head orientations.
- Confirm six or fewer active Studio HRTF emitters, one room convolver and stable headset frame timing.
- Verify Temple's first historical chime transient and Keyboard's original notes remain clearly audible.

**Bottom line:** Keep the 59 existing MP3s. The measurements provide no compelling reason to re-encode the entire soundtrack for encoder drift. Fix the runtime lifecycle and headroom first, then deliver the stereo orbital pairs, centered sub-bass and landmark-driven acoustic architecture. Those changes should make Sprint 48 feel substantially more physical and distinctive in VR without materially increasing the download size.
