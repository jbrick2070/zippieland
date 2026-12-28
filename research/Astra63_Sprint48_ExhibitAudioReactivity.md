# Track C — Per-Stem Audio Reactivity & Enhanced-Lite Visual System

**Recommendation:** Build one audio analysis bus inside `MegatripolisSoundSystem`, sample it once per animation frame, and apply its output through a reversible, Enhanced-Lite-only rendering layer.

This supports all 13 exhibits without changing historical geometry, simulation behavior, audio routing, or Original materials.

I inspected all five requested files. **No files were modified.** The following is an implementation blueprint, with proposed values and acceptance criteria. Runtime Quest performance and pixel parity remain to be verified.

## 1. Architecture

```text
Studio stems ────┐
                 ├── Post-mute role taps ── RMS × 4 ───┐
BYO stem packs ──┘                                      │
                                                        ├── AGC
Live 90s Synth ──┐                                      │   Envelopes
                 ├── Existing master FFT ── 4 bands ────┤   Onset detection
Stereo BYO MP3 ──┘                         Centroid     │   Safety limiter
                                                        │
                                       getReactiveState()
                                                        │
                          ┌─────────────────────────────┼─────────────┐
                          Hub                    Enhanced-Lite     QA API
                     compatibility               13 exhibits
```

### Exact integration points

| File | Lines | Responsibility |
|---|---:|---|
| `megatripolis-sound.js` | 484–581 | Allocate persistent analysis state |
| | 601–628 | Initialize analysers alongside existing master FFT |
| | 1119–1138 | Attach Studio role taps |
| | 1508–1528 | Attach BYO role taps |
| | 2288–2336 | Replace reactive energy implementation |
| | 2385–2444 | Disconnect and release analysis resources |
| `edition-binder.js` | 590–598 | Register per-exhibit reactive references |
| | 1416–1428 | Extend `updateFx(dt, time, reactiveState)` |
| `main.js` | 7419–7456 | Sample audio once per frame |
| | 7651 | Prepare exhibit visual modulation |
| | 7671–7884 | Apply modulation exclusively during Enhanced rendering |
| | 8164–8184 | Expose QA controls and diagnostics |

---

## 2. Unified reactive signal bus

### Public contract

Allocate this object **once** in the sound system constructor.

```js
this.reactMode = 'subtle';

this._reactiveState = {
  active: false,
  mode: 'subtle',
  drumsPulse: 0,
  bass: 0,
  synths: 0,
  fx: 0,
  energy: 0,
  centroid: 0,
  bpmPhase: 0,
  reactLevel: 0,
};
```

| Field | Definition |
|---|---|
| `active` | Valid, enabled, playing, observable audio source |
| `mode` | `'subtle'`, `'club'`, or `'off'` |
| `drumsPulse` | Smoothed, rate-limited onset envelope |
| `bass` | Normalized bass-role energy |
| `synths` | Normalized melodic/harmonic energy |
| `fx` | Normalized effects-role energy |
| `energy` | Smoothed aggregate energy |
| `centroid` | Normalized spectral brightness |
| `bpmPhase` | Beat phase `[0,1)` when confidently known |
| `reactLevel` | Global visual modulation depth |

All numeric fields are finite and bounded to `[0,1]`.

Keep the analysis source separately in diagnostics as `studio-stems`, `byo-stems`, `synth-fft`, `byo-fft`, or `none`. Preserve the existing sound system's `mode` property for `auto`, `lock`, and `byo`.

### Separate sampling from reading

```js
updateReactiveState(frameId) {
  // Advance analysis exactly once per frame.
}

getReactiveState() {
  return this._reactiveState;
}
```

The existing `getReactiveEnergy()` at **`megatripolis-sound.js:2299–2336`** allocates a result object, advances a clock, and consumes `_pulseQueue` events. Multiple readers consequently have side effects.

Replace it with a persistent compatibility object containing the existing Hub fields.

```js
{
  active,
  bass,
  mid: synths,
  high: fx,
  beatPulse: drumsPulse
}
```

Update that object during sampling. Both getters become allocation-free, idempotent reads.

---

## 3. Real per-stem extraction

### Four permanent role analysers

Use the canonical role order already defined at **`megatripolis-sound.js:449`**.

```js
['drums', 'bass', 'synths', 'fx']
```

Create four analysers inside `_ensureCtx()`.

```js
const probe = ctx.createAnalyser();
probe.fftSize = 256;
probe.smoothingTimeConstant = 0;
```

Preallocate four `Float32Array(256)` sample buffers.

### Exact connection topology

**Studio — `megatripolis-sound.js:1127–1134`**

**BYO — `megatripolis-sound.js:1517–1524`**

Add a parallel connection after each existing role gain.

```js
src.connect(g);
g.connect(pan);
g.connect(stereoDry);

// Analysis-only branch
g.connect(this._roleAnalysers[roleIndex]);
```

The analyser outputs remain unconnected.

This preserves:

- Existing Studio filtering and compression.
- Spatial HRTF positioning.
- Stereo/3D crossfades.
- BYO audio coloration.
- Existing role mute ramps.
- Existing audio output gain.

Multiple files assigned to one role naturally sum into that role's analyser.

The existing `s.gain.disconnect()` calls at **859–865** and **1037–1044** already detach stopped sources from their taps.

### RMS extraction

For each active role:

\[
R_r=\sqrt{\frac{1}{256}\sum_{i=0}^{255}x_{r,i}^{2}}
\]

\[
L_r=20\log_{10}(\max(R_r,10^{-6}))
\]

Use `getFloatTimeDomainData()` and indexed loops.

Do not calculate four additional frequency spectra.

**Important:** 256 samples cover approximately 5.33 ms at 48 kHz. This is suitable for lightweight envelope sampling, but extremely short isolated transients can fall between display frames. The existing master FFT supplies complementary onset information. If exhaustive transient capture becomes necessary, a block-RMS AudioWorklet would be the upgrade path.

### Stem-selection rules

| Condition | Analysis source |
|---|---|
| `_studioPlaying` with valid active sources | Four Studio role taps |
| BYO stem pack playing and decoded | Four BYO role taps |
| `_shouldSynthPlay()` | Master FFT |
| Routed, playing single-file BYO | Master FFT |
| Studio loading or BYO decoding | Zero |
| No qualified source | Zero |

Missing or muted roles produce **exact zero**. Never synthesize missing stem energy from another role.

Use the existing mute maps at **507** and **577**, together with a cached active-role bitmask. Handle role mutes at **879–890** and **1155–1166** immediately, independently of the audio gain's 40 ms smoothing.

Record Studio `t0` at **1121** and respect BYO `_stemStartCtxTime` at **1509**. Neither transport becomes reactive before its scheduled start.

---

## 4. Stereo and Live Synth fallback

The existing master analyser is correctly positioned after `masterGain` at **`megatripolis-sound.js:723–727`**.

Keep its `fftSize = 1024`.

Change its analysis smoothing from `0.78` at **627** to `0`. Perform deterministic smoothing in the reactive processor. Cache the spectrum for the drawer at `main.js:1508` so it does not independently perform another FFT read.

### Four frequency bands

Compute boundaries from the actual context sample rate.

\[
k(f)=\operatorname{clamp}
\left(\left\lceil\frac{1024f}{F_s}\right\rceil,1,512\right)
\]

| Band | Frequency | 48 kHz bins | Purpose |
|---|---:|---:|---|
| B0 | 35–190 Hz | 1–4 | Bass and kick body |
| B1 | 190–700 Hz | 5–14 | Low-mid percussion |
| B2 | 700–3200 Hz | 15–68 | Synths and melodic content |
| B3 | 3200–12000 Hz | 69–255 | Hats, air and effects |

Use half-open bin ranges and exclude DC.

Read into one persistent `Float32Array(512)` using `getFloatFrequencyData()`.

Convert finite decibels to magnitude:

\[
a_k=10^{\operatorname{clamp}(d_k,-100,0)/20}
\]

Treat `-Infinity` as zero.

\[
R_j=\sqrt{\frac{\sum_{k\in B_j}a_k^2}{|B_j|}}
\]

Apply the AGC below independently to each band, obtaining \(N_0,\dots,N_3\).

```text
bass   = N0
synths = 0.30 N1 + 0.70 N2
fx     = 0.15 N2 + 0.85 N3
```

These are perceptual proxies in mixed audio. The stem route supplies genuine separated-role measurements.

### Spectral-flux onset detector

Retain the previous 512 magnitudes.

\[
F_t=
\frac{\sum_k w_k\max(0,a_{k,t}-a_{k,t-1})}
{\epsilon+\sum_k w_k a_{k,t-1}}
\]

Use weights `1.4, 1.0, 0.65, 0.8` for B0 through B3.

Clamp flux to `[0,4]`, with \(\epsilon=10^{-5}\).

Maintain an exponentially weighted mean and absolute deviation over `1.5 s`.

\[
\theta=\mu+2.5\,MAD+0.045
\]

\[
O=\operatorname{sat}
\left(\frac{F_t-\theta}{\max(0.12,3\,MAD)}\right)
\]

Compare against the previous threshold before updating statistics. Suppress onset detection during silence and initialize the previous spectrum from the first valid frame.

For real stem packs, derive the onset primarily from positive movement in the normalized drums envelope. Never allow master flux to generate a drums pulse when the drums role is muted or absent.

### Spectral centroid

Use the master spectrum for both routes.

\[
C=\frac{\sum_k f_k a_k}
{\epsilon+\sum_k a_k}
\]

\[
centroid=\operatorname{sat}
\left(\frac{C-300}{5200-300}\right)
\]

Return zero in silence.

---

## 5. Adaptive AGC and temporal smoothing

The source profiles demonstrate why fixed normalization will fail.

- `car` runs at 138 BPM with heavy acid overdrive — **megatripolis-sound.js:113–137**.
- `temple` runs at 82 BPM with sparse gongs, tabla and sustained pads — **293–315**, **1919–1922**, **1956–1957**.

### Adaptive rolling floor and peak

Run this independently for each measured role or fallback band.

```js
const alpha = (dt, tau) => 1 - Math.exp(-dt / tau);
```

For the first valid measurement above `−76 dB`:

```text
peak  = max(-65, L)
floor = L - 18
```

Subsequently:

\[
P_t=\max(-65,L_t,P_{t-1}-3\Delta t)
\]

\[
\tau_F=
\begin{cases}
0.25 & L_t<F_{t-1}\\
12.0 & L_t\ge F_{t-1}
\end{cases}
\]

\[
F_t=\min(P_t-12,\ F_{t-1}+\alpha(\Delta t,\tau_F)(L_t-F_{t-1}))
\]

\[
N_t=\operatorname{sat}
\left(\frac{L_t-F_t-3}{P_t-F_t+3}\right)
\]

Properties:

- Immediate peak acquisition.
- Peak recovery of `3 dB/s`.
- Minimum `12 dB` normalization range.
- `3 dB` noise margin and headroom.
- Silence below `−76 dB` targets zero and cannot train the AGC upward.
- Independent reset on track or profile change.

I sanity-checked this formula using synthetic ±5 dB envelopes centered at −65, −48, −24 and −9 dB. After settling, all four produced approximately `0.135–0.683` normalized movement. That is a mathematical check, not a measurement of the actual soundtrack.

### Exact attack/release constants

Use time-based exponential smoothing throughout.

\[
y_t=y_{t-1}+(x_t-y_{t-1})
\left(1-e^{-\Delta t/\tau}\right)
\]

| Signal | Attack | Release |
|---|---:|---:|
| Drums detector | 12 ms | 110 ms |
| Displayed drums pulse | 45 ms | 260 ms |
| Bass | 65 ms | 320 ms |
| Synths | 140 ms | 650 ms |
| FX | 90 ms | 420 ms |
| Energy | 160 ms | 700 ms |
| Centroid | 220 ms | 550 ms |

Aggregate energy:

\[
E=0.24D+0.30B+0.30S+0.16X
\]

Use the normalized drums **level** \(D\) here, independently of the displayed drum pulse.

Drive analysis with `ctx.currentTime`, not `state.simTime`. Clamp ordinary analysis `dt` to `[0,0.1]`. Following an interruption exceeding 250 ms, re-prime historical values without generating catch-up pulses.

### Volume and ducking

Post-role-gain taps precede the Studio filter, master volume and temple ducking. Preserve the listener's volume intent with an independent depth multiplier.

```text
volumeWeight = smoothstep(0.001, 0.35, volume)

duckWeight =
    templeAudioActive && mode !== 'byo'
    ? 0.49
    : 1.0
```

The `0.49` approximates the square root of the existing `0.24` temple duck at **1192–1194**.

Do not let AGC undo intentional quieting.

---

## 6. BPM phase, strict controls and VR safety

### BPM phase

**Studio:** Use the common scheduled source start at **1121–1133** and integrate the actual playback rate, including BPM changes at **1230–1233**.

**Live Synth:** Store scheduled quarter-note timestamps in `_scheduleStep()` at **1840**, independently of whether that step contains a kick.

\[
phase=\operatorname{fract}\left(\frac{t_{\mathrm{audio}}-t_{\mathrm{beat}}}{60/BPM}\right)
\]

Use the existing playback-time convention at **2317**.

```js
const audioNow = ctx.currentTime - (ctx.outputLatency || 0);
```

**BYO:** Use reliable BPM metadata when present. Otherwise estimate from consistent onset intervals between `0.333–1.0 s`, using a preallocated eight-interval ring. Require at least four consistent intervals within 12% of the median. Return `0` phase while unlocked.

Never assign a BYO MP3 the current exhibit's built-in BPM.

### Mode policy

| Mode | Base depth | Quest maximum |
|---|---:|---:|
| `off` | 0 | 0 |
| `subtle` | 0.35 | 0.35 |
| `club` | 1.00 | 0.70 |

```text
reactLevel = baseDepth × volumeWeight × duckWeight
```

Default to `subtle`. Reject invalid setter values.

### Mandatory hard gate

```js
if (
  this._disposed ||
  !this.enabled ||
  !(this.volume > 0.001) ||
  this.reactMode === 'off' ||
  this._isArchivalMuted() ||
  this.byoDirectStream ||
  !this.ctx ||
  this.ctx.state !== 'running' ||
  !hasQualifiedPlayingSource
) {
  this._zeroReactiveState();
  return;
}
```

`_zeroReactiveState()` synchronously clears every numeric output, analysis envelope, pending onset, cached Hub output, and previous spectral history. Preserve the configured mode.

**No release tail after a hard gate.**

Implement synchronous invalidation in the relevant mode, volume, pause, stop, seek, fallback, source-change and disposal paths. A getter called immediately after muting must already return zero.

Two existing edge cases need attention:

1. `_isArchivalMuted()` at **1007–1010** should gate reactivity even when BYO audio remains audible under the existing playback policy.
2. `byoDirectStream` can remain true when leaving BYO through `setMode()` or `setLockChannel()` at **1313–1345**. Clear the stale flag when leaving the direct transport, or a strict gate could suppress subsequently selected Studio playback.

### Strobe protection

Use an explicit, global visual onset limiter.

```text
Minimum accepted accent interval = 350 ms
Maximum accepted accent rate     = 2.857 Hz
Attack                           = 45 ms
Release                          = 260 ms
```

- Merge simultaneous kick, pad and flux events using `max()`.
- Discard additional events during the refractory interval.
- Never queue missed visual accents for later playback.
- Use a smooth single-peaked envelope for each accepted accent.
- Limit sustained brightness controls through synchronized, monotonic interpolation segments of at least `180 ms` per direction, preventing rapid repeated oscillation.
- Never modulate camera position, projection, head pose, FOV, exposure, full-screen brightness, or clear color.
- Never speed up existing time-based shaders from BPM.

The laser at **`advanced-shaders.js:401`** already oscillates at `18 rad/s`, approximately `2.865 Hz`. Leave that oscillator unchanged and avoid multiplying it by another pulsing brightness envelope.

The onset limiter bounds newly generated accents. Formal photosensitivity safety still requires checking the final combined frame output, including existing animation and overlapping effects.

---

## 7. Exact visual hooks — all 13 exhibits

Use the following shorthand throughout the visual layer.

```text
D = drumsPulse × reactLevel
B = bass       × reactLevel
S = synths     × reactLevel
X = fx         × reactLevel
E = energy     × reactLevel
C = centroid   × reactLevel
```

`base` means the current unmodulated value produced by the existing simulation or material configuration.

**Reference prefixes**

- **EB** — `player/src/visuals/edition-binder.js`
- **AS** — `player/src/visuals/advanced-shaders.js`
- **UW** — `player/src/visuals/underwater-fx.js`
- **M** — `player/src/main.js`

| Exhibit | Exact existing hooks | Proposed response at full depth |
|---|---|---|
| **scuba** | EB:725–735, UW:13–19, 206–224, 315–325 | `uCausticsStrength = base + .065S`; shaft `uOpacity = base × (1 + .12B)`; microbubble opacity `.72 + .07X` |
| **car** | EB:360–379, 752–755; AS:418–430, 475–479 | Body `envMapIntensity = 1.4 + .14B`; sky `uHaloIntensity = .42 + .035S` |
| **figures** | EB:158–169, 1065–1075; AS:335–365, 374–402 | Pedestal ring color `base × (1 + .14D)`; plasma RGB gain `1 + .09X`; preserve laser oscillator |
| **monolith** | EB:98–125; AS:134–138, 179–181; M:6918–6940 | Fire `uIntensity = base + .12B + .06D`; never modify facade opacity or `uFadeFraction` |
| **temple** | EB:818–854; M:6773–6827 | Halo opacity `min(.95, base + .055S + .025X)`; Enhanced orb light `base × (1 + .06B)` |
| **castle** | EB:774–777, 812–816; AS:424–430, 476; M:2553–2587 | `uHaloIntensity = base × (1 + .10S)`; `castleDoorGlow.intensity = base × (1 + .12B)`; preserve daylight zero |
| **stairway** | EB:952–982; M:2612–2650 | Seal `haloMat.opacity = min(.90, base + .055S)`; ring color `base × (1 + .075D)` |
| **squisher** | EB:1172–1182; M:6727–6769 | `squisherRingMat.color = base × (1 + .14D)`; Enhanced ball `envMapIntensity = 1.25 + .12B` |
| **slabs** | EB:172–195, 1304–1313 | Emissive slabs `emissiveIntensity = 1.55 × (1 + .12E)`; red, blue, magenta bounce lights follow `B`, `S`, `X` respectively at +10% |
| **room** | EB:364–379, 399–407; M:979–994 | Warm `interior1.intensity = 24 × (1 + .075B)`; cool `interior2.intensity = 22 × (1 + .075S)` |
| **hand** | EB:324–337, 1101–1107 | Plinth ring `base × (1 + .12D)`; ceramic `envMapIntensity = 1.25 + .09S` |
| **ogre_gallery** | EB:354–355, 394–399, 774–778; M:995–1007 | Prism `envMapIntensity = 1.05 + .10S`; `coolRim.intensity = .9 × (1 + .10X)`; sky halo `base + .025C` |
| **keyboard** | EB:1076–1084; AS:246–260, 298–326; M:6944–6966 | Deck grid gain `1 + .14S`; perimeter trim gain `1 + .12D`; independent of authored note ripples |

### Exhibit-specific implementation details

#### SCUBA — preserve the whale's sonar

`main.js:7598–7604` currently owns `uCausticsStrength`, including its `0.46 + pulseFlash × 0.45` response.

Apply the audio increment over that live value. Never replace the whale response with a fixed baseline.

Keep the existing 210 ambient bubbles and three light shafts. Do not spawn particles on beats or modify authored `BUBBLE.PLG` placements.

Keep `swayAmp: 0.0` at **EB:455**.

#### Car — cache a missing shader reference

The car sky at **EB:754** is currently a local variable. Capture its material in a dedicated `fxRefs.carSkyMat`.

Capture car body materials where `isCarBody` is already known at **EB:361–379**.

No modification to road motion, vehicle transforms, glass opacity, or camera ride.

#### Figures — add one inexpensive plasma uniform

`createPlasmaFlameMaterial()` currently exposes only `uTime` at **AS:343**.

Add:

```glsl
uniform float uReactiveGain;
```

Initialize to `1.0` and change **AS:365** to:

```glsl
gl_FragColor = vec4(
    col * 1.4 * uReactiveGain,
    0.78 + n * 0.2
);
```

Register plasma materials at construction separately from laser materials. The shared `animatedShaderMats` array contains unrelated shader types.

#### Monolith — preserve simulation ownership

`main.js:6940` already sets:

```js
uIntensity.value = 0.35 + m.lightIntensity * 1.1;
```

Apply the incremental gain after that assignment.

Leave these untouched:

- Original point lights.
- Original facade materials.
- Enhanced dissolve thresholds.
- `MonolithSim` timing and activation.
- Authored `fire.jpg` texture.

#### Temple — preserve the ritual

The halo is a `SpriteMaterial`, and the cyan rings are `MeshBasicMaterial` instances at **EB:302–309**. They do not expose emissive intensity.

Use `templeHaloMat.opacity` and the Enhanced orb light `[1]`. Leave `templeOrbLights[0]` untouched.

Preserve the Welcome choreography at **M:6792–6826**, ritual charge, and the existing audio duck.

#### Castle — preserve selected mood

`applyCastleMood()` at **M:2553–2587** owns the atmosphere.

Capture the current mood's live values. Multiplicative modulation preserves existing zero-valued effects. Golden Sunset must never gain an unrequested aurora, starfield, or night entrance light.

#### Stairway — preserve progression

`uCelebration` at **EB:864** is controlled by achieving all six seals at **M:2617–2622**.

Never drive it directly from music. Audio must not imply discoveries or unlock the celebration.

#### Squisher — preserve scoring

The ring's color communicates hit quality and timing at **M:6758–6766**.

Apply only a small scalar brightness adjustment after the existing color selection. Preserve its cyan, gold and red judgment colors.

No modification to pendulums, squish scale, timing windows or score.

#### Slabs — preserve the material study

Register only materials with `hasEm === true` at **EB:177–182**.

Keep non-emissive slabs at zero and preserve transparency, roughness, depth writing and headlight mode.

Capture the three existing point lights at **EB:1305–1313**. No new lights.

#### Room and OGRE — capture local light references

Store the existing local variables `interior1`, `interior2`, and `coolRim` in `bound.fxRefs` during `buildExhibitLights()`.

These are already members of `state.enhLightsGroup`. Avoid searches by child index or traversal during rendering.

#### Keyboard — protect the original instrument

Add one `vec2` uniform to `createKeyboardStageMaterial()`:

```glsl
uniform vec2 uReactive;
```

Modify the existing grid and perimeter coefficients at **AS:302** and **306**.

```glsl
base += vec3(0.04, 0.14, 0.20)
      * gridLine * 0.45 * (1.0 + 0.14 * uReactive.x);
```

Apply the second component to the border term.

Leave `uRipples[4]`, `emitKeyboardRipple()`, key geometry and original `tone1.wav` entirely independent.

Respect `defaultQuiet: true` at **megatripolis-sound.js:412**. The reactive stage remains at baseline until Jam, Lock, or BYO provides qualifying music.

---

## 8. Archival purity — enforcement by construction

This is the most important architectural decision.

### A. Restrict what the reactive layer can reference

The current binder already establishes separate roots.

| Resource | Exact ownership point |
|---|---|
| Original root | EB:582–583 |
| Enhanced clone | EB:584–585 |
| X-Ray clone | EB:586–588 |
| Original material construction | EB:600–617 |
| Enhanced material construction | EB:639–662 |
| Enhanced extras | EB:716–717 |
| Original extras | EB:718–719 |
| Separate lighting groups | M:409–410, 425–427 |

Populate a dedicated `reactiveRefs` registry exclusively from Enhanced material construction, Enhanced extras and Enhanced lighting groups.

The reactive processor must never receive:

```text
originalRoot
originalExtrasGroup
origNodes / origDefs / origReps
origLightsGroup
xrayRoot
simulation objects
shared geometry or texture references
camera
renderer
scene
```

Cloned roots may still share geometry and textures. Restrict mutations to independently owned scalar properties, colors and uniform values.

### B. Reversible visual modulation

Extend the binder's existing method at **EB:1416**.

```js
updateFx(dt, time, reactiveState) {
  // Existing uTime and microbubble updates stay unchanged.
  // Prepare bounded modulation values only.
  prepareReactiveFx(reactiveState);
}
```

Add:

```js
beginReactiveFx()
endReactiveFx()
```

`beginReactiveFx()` saves each targeted live scalar or RGB value into preallocated storage, then applies the proposed response.

`endReactiveFx()` restores the saved values exactly.

Use the current frame's unmodified values. Never perform accumulated multiplication across frames.

```js
function renderEnhancedPass() {
  const bound = state.bound;

  bound.beginReactiveFx();

  try {
    renderer.render(scene, camera);
  } finally {
    bound.endReactiveFx();
  }
}
```

Define this helper once outside the animation loop.

This solves simulation overwrite conflicts and eliminates accumulated drift, stale glow, mode-switch leakage and restoration errors after exceptions.

### C. Exact render-pass isolation

| Render path | Original render | Enhanced render | Proposed reactive behavior |
|---|---:|---:|---|
| Normal Enhanced | — | M:7883 | Wrap Enhanced render |
| Normal Original | M:7883 | — | Never begin |
| Desktop Split | M:7699 | M:7712 | Right pass only |
| XR Split | M:7731 | M:7741 | Enhanced clipped pass only |
| Desktop Time Lens | M:7847 | M:7861 | Enhanced screen pass only |
| XR Time Lens | M:7786 | M:7765 | Restore before stencil and Original |
| Whale Looking Glass | M:7847 | M:7861 | Same isolation as desktop Time Lens |
| X-Ray | Existing overlay | Existing overlay | Disable reactive modulation |

If Split or Time Lens is entered from Original, `_isArchivalMuted()` remains authoritative. The Enhanced comparison view stays unreactive until a qualifying Enhanced audio context exists.

### D. Existing isolation issues to correct

Three concrete findings emerged from inspection.

**1. XR Split exposure mismatch — `main.js:7730`**

Currently:

```js
renderer.toneMappingExposure = 1.0;
```

Replace with:

```js
renderer.toneMappingExposure = origEnv.exposure;
```

The canonical exposure table at **M:797–814** specifies `1.05` for Monolith, Temple and Stairway, and `1.08` for Car.

XR Split also clears with `scene.background = null` at **7721**. Provide the canonical Original background through an appropriate clipped background pass, or otherwise ensure the Original region receives its correct background.

**2. Lens lighting restoration — `main.js:7788–7794`, `7879–7881`**

Both lens paths restore edition visibility through `setEditionMode()`, but that binder method does not restore `state.origLightsGroup.visible` or `state.enhLightsGroup.visible`.

Explicitly save and restore both light flags, along with the other render state, in `finally`.

**3. Original entry during asynchronous loading — `main.js:2120–2131`, `2469`**

The edition changes before awaiting `loadBoundExhibit()`, while audio routing currently updates considerably later.

Invalidate the reactive state synchronously when entering Original, before the asynchronous load. Also gate the render-side snapshot against `state.edition` directly.

These fixes close existing gaps independently of the new reactivity feature.

### Isolation proof

Given the following invariants:

1. Reactive targets belong exclusively to Enhanced materials, uniforms, extras or lights.
2. Shared resources and simulation objects are immutable to the reactive processor.
3. Modulation exists only inside an Enhanced render transaction.
4. Every transaction restores its exact saved values before another render.
5. Original passes hide Enhanced roots, extras and lights.

Then, for identical simulation and camera state:

\[
OriginalFrame(R)=OriginalFrame(0)
\]

for every possible reactive signal \(R\).

That establishes structural isolation for the proposed feature. Pixel-difference testing remains necessary to verify the implementation and existing renderer behavior.

---

## 9. Quest performance and zero-allocation discipline

### Persistent memory budget

| Resource | Bytes |
|---|---:|
| Four 256-sample role buffers | 4,096 |
| Master FFT decibel buffer | 2,048 |
| Previous magnitude buffer | 2,048 |
| Existing byte spectrum cache | 512 |
| AGC, envelopes, timing and onset history | ~1,024 |
| **Total typed-array working storage** | **~9.5 KiB** |

Excludes native Web Audio analyser memory, JavaScript objects and exhibit-specific references.

### Per-frame budget

- Maximum one master FFT read.
- Maximum four role RMS reads.
- Approximately 1,024 RMS samples plus 512 spectrum bins.
- Zero new draw calls from audio reactivity.
- Zero new lights, particles, render targets or geometry.
- Zero shader recompilation when changing react mode.
- No GPU readback.
- No per-eye audio sampling.

Target incremental CPU cost below **0.35 ms at the 95th percentile** on Quest, subject to hardware profiling.

### Eliminate hot-path allocations

Replace the current `_pulseQueue.push({ at, strength })` and `.shift()` operations at **megatripolis-sound.js:1802, 1844–1897, 2318–2320** with a bounded typed-array ring or fixed-capacity time-ordered event buffer.

Avoid:

```text
new THREE.Color()
new THREE.Vector3()
new arrays or result objects
Array.map / filter / reduce
Object.entries()
scene traversal
Map.values() iterator creation
per-frame closures
string-based role lookups
material.needsUpdate
```

Cache material arrays and uniform references at exhibit load. Use indexed loops.

The current application already contains unrelated hot-path allocations, including **M:7516**, **M:2615**, **M:6739**, and **EB:1421–1422**. The architectural guarantee here is **zero steady-state allocations attributable to the new reactive pipeline**. Achieving that across the entire application requires a broader cleanup.

---

## 10. Acceptance tests

Extend the existing QA API at **`main.js:7888–7916`, `8164–8184`**.

```js
getReactiveState()
setReactMode(mode)
getReactiveDiagnostics()
```

Add a deterministic QA-only signal injector that bypasses live analysis, while retaining hard gates and render isolation.

| Test | Required result |
|---|---|
| Audio Off | All numeric reactive fields zero immediately |
| Volume `0.001` | Exact zero |
| Original + Auto | Exact zero |
| Original + Lock | Exact zero |
| Original + BYO | Exact zero |
| Direct fallback stream | Exact zero |
| Studio drums-only fixture | Bass, synths and FX role outputs zero |
| BYO missing bass role | Bass remains zero |
| Mute drums | No residual or synthesized drum pulse |
| Synth fallback | Frequency bands and onset detection respond |
| Stereo MP3 | Frequency bands and centroid respond |
| Pause, seek, track replacement | No stale pulse or previous-source envelope |
| Repeated getter calls | Same object identity and unchanged values |
| 72/90/120 Hz sampling | Comparable time-based envelopes |
| 10 Hz transient fixture | No accepted accent interval below 350 ms |
| Keyboard quiet default | No spontaneous deck reactivity |
| Temple ritual | Original orb and ring state unchanged |
| Castle mood switch | Correct new baseline without accumulated gain |
| Squisher | Identical score and simulation trajectory |
| Repeated exhibit changes | Exactly four persistent role analysers, no retained source connections |

### Mandatory archival regression suite

For each of the 13 exhibits:

1. Freeze simulation using the existing manual clock at **M:8023–8026**.
2. Fix camera and simulation state.
3. Capture a reference render with `reactMode = 'off'`.
4. Inject maximum reactive values.
5. Compare Original-only frames, Split Original regions and Time Lens Original interiors.
6. Assert identical Original transforms, colors, emissives, light intensities, opacity and material identities.
7. Verify Enhanced output changes where expected.
8. Repeat after 1,000 edition and lens transitions.

Use the existing Original inspection helpers at **M:8472–8495** as the starting pattern for all-exhibit assertions.

For deterministic captures on the same renderer, require zero differing Original pixels between reactive-off and reactive-on runs, excluding deliberately composited lens boundaries. Separately verify canonical exposure and background parity.

---

## Final engineering verdict

| Category | Recommended design |
|---|---|
| Signal fidelity | Four actual post-mute stem taps |
| Fallback coverage | Master FFT, adaptive spectral flux and centroid |
| Dynamic range | Independent rolling dB AGC |
| Default experience | Restrained `subtle` mode |
| Quest | Preallocated CPU analysis and existing GPU effects |
| Archival purity | Enhanced-only reversible render transactions |
| Exhibit coverage | **13/13** |
| Additional geometry | **Zero** |
| Additional lights | **Zero** |
| Additional reactive draw calls | **Zero** |
| Camera movement | **Zero** |
| Files modified | **Zero** |

**The critical design choice is the reversible Enhanced render transaction.** It allows every exhibit to breathe with its soundtrack while preserving ownership of the original simulations, protecting both lens systems, and keeping the entire feature removable with a single `reactMode = 'off'` transition.
