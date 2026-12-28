I ran a read-only review of all four files and measured the 59 stems with ffmpeg. Nothing was changed.

# Sprint 48 Studio 3D Stems: spatial sound and QA review

## What I measured

| Check | Result |
|---|---|
| Loop drift across the 4 stems | **None.** Every stem in a room decodes to exactly the same sample count (hub 11,400,732; gap 12,951,288; temple 9,190,440; squisher 2,434,320), which equals the source length. ffmpeg used the LAME delay/padding tag to trim the encoder delay. All stems also share one start time (`megatripolis-sound.js:1121,1133`) and the same `playbackRate` changes (`:1232`). Chromium decodes MP3 with FFmpeg, so Quest should match; Safari is not verified. |
| Loudness spread across rooms (4 stems summed, `normalize=0`) | −16.1 LUFS (room) to −13.8 LUFS (gap): **2.3 LU**. Small; optional fix. |
| Peak of the summed stems | **+2.4 dBFS** true peak (hub and gap), +1.5 dBFS (keyboard). RMS is about −12 to −13 dBFS. |
| Peak of each stem | −1.9 dBFS (hub drums) down to −10.9 dBFS (keyboard fx). The per-bus `alimiter` barely engaged. |
| `alimiter` defaults | `level` (auto-level) is on and `latency` is off. Harmless today, but set both explicitly. |

---

## 1. Bugs and regressions

### P0

**P0-1: Decoded audio uses about 300 MB of RAM per room on Quest, and fast portal hops stack it up.**
- **Size:** the packer encodes full Suno songs (54–294 s). `decodeAudioData` expands them to Float32 at the context rate (usually 48 kHz on Quest). Per room that is about **1.15 MB per second of song**:

  | Room | Decoded size |
  |---|---|
  | hub | ≈ 298 MB |
  | scuba | ≈ 326 MB |
  | gap | ≈ 338 MB |
  | car | ≈ 262 MB |

- **Where it gets worse:**
  - `:1086` clears the cache before the new fetch starts. The old buffers wait for garbage collection while the new room decodes, so a gap→scuba hop can briefly hold about 660 MB.
  - `:1088-1096` decodes all four stems at once with `Promise.all`. The staleness check at `:1093` only runs *before* `decodeAudioData`. Each abandoned hop still finishes a full ~300 MB decode, and nothing aborts its fetches.
- **Fix:**
  1. **Packer:** cut each room to a bar-exact loop of 32 bars, with a 40–80 ms equal-power crossfade from tail to head. Compute the length as `round(bars*240/bpm*44100)` samples and use `atrim=start_sample=…:end_sample=…`. This brings hub to about 70 MB, car 64 MB, gap 101 MB and temple 108 MB. It also removes the 1.2 s fade dip at every loop (`pack_studio_stems.py:86,91,99`).
  2. **Runtime:** abort stale fetches and decode one stem at a time, checking the generation after each step:
     ```js
     this._studioAbort?.abort(); const ac = (this._studioAbort = new AbortController());
     const decoded = [];
     for (const st of entry.stems) {
       const res = await fetch(url(st), { signal: ac.signal });
       const arr = await res.arrayBuffer(); if (gen !== this._studioGen) return;
       const buffer = await ctx.decodeAudioData(arr); if (gen !== this._studioGen) return;
       decoded.push({ role: st.role, buffer });
     }
     ```
  3. Release `_studioCache` in `setEngineSource('synth')` (`:1143`) and after about 30 s in Original or BYO mode.

### P1

**P1-1: One failed fetch switches studio stems off for every room, permanently, and the UI doesn't show it.**
- `:1050-1056`: if the manifest fetch fails or returns bad data, the resolved `null` promise is cached forever. Even `setEngineSource` can't recover it.
- `:1077,1107`: `_studioFallback` is a single global flag. One room's 404 or a brief network drop during a hop turns off all 15 rooms. Only `setEngineSource` resets it (`:1146`).
- `getDebugState` has no fallback field (`:2370-2373`), so `main.js:1391` still says "Studio Stems" while the synth plays.
- **Fix:** in `.then` and `.catch`, set `this._studioManifestPromise = null` when the result is null. Replace the flag with a per-room map, `this._studioFailed.set(pid, now)`, and have `_shouldPlayStudio()` check only the active room with a ~20 s retry window. Expose `studioFallback` and label the button "Studio (offline → Synth)".

**P1-2: Room switches cut the audio hard, then go silent while the next room loads.**
- `_stopStudioStems()` calls `src.stop()` immediately (`:1039`, called from `:1063`, `:1149`, `:1238`). That clicks on every portal hop, on the engine toggle, and on mute, because the master gain is still fading at τ=0.08 when the sources stop (`:1182` then `:1238`).
- `_shouldSynthPlay()` stays false while studio stems are wanted (`:1033-1035`), so the whole fetch and decode is silent.
- **Fix:**
  ```js
  const t = this.ctx.currentTime;
  for (const s of this._studioActiveSources) {
    s.gain.gain.cancelScheduledValues(t); s.gain.gain.setTargetAtTime(0, t, 0.06);
    s.src.stop(t + 0.3); s.src.onended = () => { s.src.disconnect(); s.gain.disconnect(); };
  }
  ```
  Optional "synth bridge": let `_shouldSynthPlay()` return true while `_studioLoading`. Each synth profile already uses the same key and BPM as its room, so it can cover the load gap and crossfade out when the stems start.

**P1-3: The Temple duck loses about 5 dB of its depth and starts late.**
- **Depth:** the duck is applied to `synthGain` (`:1192-1194`), which sits *before* the bus compressor (`:723-724`: threshold −10, ratio 10, plus Web Audio's automatic makeup gain). When the input drops 12.4 dB, the compressor stops reducing gain and its makeup still applies. My rough estimate is a net duck of only 7–8 dB.
- **Timing:**
  - `willow1.wav` plays on its own AudioContext (`vrml-sim.js:315,330,340`).
  - The duck is detected by a once-per-frame poll that only fires after playback has started (`main.js:7663-7668`).
  - It then ramps at τ=0.12 s, so it is only 63% of the way down after 120 ms and the chime's attack gets masked.
- BYO music is never ducked (`:1192`, mode `byo`).
- **Fix:** add a `duckGain` between `synthLimiter` and `masterGain`, with a fast attack and slow release (τ 0.025 down, τ 0.6 back up). Apply ×0.35 to `byoGain` as well. Add an `onAudioStart` callback to `TempleOrbSim` so the duck is set before `src.start()`.

**P1-4: Pre-mastered stems are squashed by the synth's bus compressor.**
- The studio path runs `_studioFilter → synthGain → synthLimiter` (`:671`). The summed stems peak at +2.4 dBFS, or about +1 dBFS after ×0.85. That puts kick transients about 11 dB over threshold, so expect roughly 10 dB of gain reduction with a 140 ms release. The kick will pump the pads and the official mix.
- **Fix:** give studio its own path: `_studioFilter → studioTrim (≈ −4 dB) → duckGain → masterGain`, skipping `synthLimiter`. If you want a safety ceiling, use a separate compressor with threshold −1, ratio 20, knee 0.

**P1-5: Stereo `synths`/`fx` lose their image inside a single HRTF panner. Your brief says they collapse to mono, but in Chromium it is a split-ear effect.**
- `:1130-1132` sends a stereo gain into one `PannerNode`. How HRTF handles stereo input depends on the browser. In Chromium and WebKit, the L channel goes only through the left-ear filter and R only through the right-ear filter.
- Anything panned hard in the Suno mix loses its interaural cue. As the orbit swings the source to one side (`:979-980`, about a 23 s period), the shadowed channel dips, so the level pumps left and right with the orbit.
- **Fix:** split the stem into two mono panners placed at the orbit angle ±width/2, each trimmed by 0.707 to keep the same power. See idea #1.

### P2

| # | Issue | Location | Surgical fix |
|---|---|---|---|
| 1 | Stage origin never resets on a teleport. After `enterExhibit`/`enterHub`, every source lerps in from the old room for about 0.5–1 s, about −20 dB at 80 m away. | `:944-955`; `main.js:1227` | In `setContext`, when `mode` or `exhibitId` changes, set `_stageOrigin.set = false` and snap the panners once with `setValueAtTime`. |
| 2 | The stage only follows horizontal movement (`dx²+dz²`), so on Stairway or the SCUBA ride the music stays below you. The lerp is per call, not per second, and you can walk *into* the drums (d≈0 makes the azimuth flip). | `:950-953` | Include `dy²`, use a time-based lerp `1-exp(-dt/0.4)`, and keep every source at least 2.5 m from the head. |
| 3 | The listener updates are throttled to 15 ms. At Quest's 72 Hz (13.9 ms frames) that skips every other frame, so head tracking runs at about **36 Hz**. | `:895` | Remove the throttle for the listener. Throttle only panner moves, at about 30 Hz. |
| 4 | Each update sends 48 `setTargetAtTime` calls to 16 HRTF panners, including inactive graphs. That keeps them on the expensive a-rate path. | `:473-482`, `:962-985` | Update only the active graph. Try `positionX/Y/Z.automationRate='k-rate'` inside a try/catch. |
| 5 | "3D: Off" saves no CPU: the panners sit upstream of the wet gain and keep processing. | `:1130-1132`, `:1207-1209` | After the crossfade finishes, disconnect `g→pan` (reconnect it when switching back to 3D). |
| 6 | 3D and Off don't match in loudness. Distance attenuation applies only in 3D: with the stage up to 6 m away, drums can be about 12 m off, which is −4.8 dB with ref 6 and rolloff 0.72. HRTF also colours the sound. Not measured in the browser. | `:584-593` | Render 10 s of hub in an `OfflineAudioContext` in both modes, then save one `spatialTrimDb` for the wet bus. |
| 7 | The BPM nudge changes pitch on the stems: ±24 BPM on Temple (82) is a rate of up to 1.29, about +4.4 semitones. | `:1120`, `:1230-1233` | In studio mode, limit the nudge to ±6% or hide it. |
| 8 | The top half of the DJ filter slider does nothing. | `:1012-1016` | Make it bipolar: low-pass below 0.5, high-pass above. |
| 9 | Beat pulses never fire in studio mode, because only the synth scheduler fills `_pulseQueue`. The Hub's `beatPulse` (`festival-hub.js:4253`) goes dead. | `:2305`, `:2317-2321` | Generate a beat grid from `t0` and the room BPM (idea #3). |
| 10 | Keyboard room: `defaultQuiet` applies only in Auto. In Lock mode the locked room plays at full level over `tone1.wav`, and with Kbd Jam on the "Synth" stem still fills the midrange. | `:1023` | When `exhibitId==='keyboard'` and the mode isn't BYO, apply −5 dB overall plus a −6 dB peaking cut at 1.5 kHz (Q 0.8). |
| 11 | Three or more separate AudioContexts (megatripolis, spatial-audio, one per vrml-sim). Each is its own audio thread on Quest, and ducking can't be timed between them. | `spatial-audio.js:29`, `vrml-sim.js:315` | Pass one shared context in. |
| 12 | Packer: `import audioop` fails on Python 3.13+. 24-bit WAVs skip the RMS check (`sw in (1,2,4)`) and **get silently dropped**. The silence check only samples five 1 s windows, so sparse stems can be dropped. No sample-count check. | `pack_studio_stems.py:22,75-80,148` | Use numpy or `soundfile` for RMS. Scan the whole file. After encoding, check that every stem's decoded sample count matches and write `samples` into the manifest. |
| 13 | `alimiter` relies on defaults for `level` and `latency`. | `pack_studio_stems.py:91,97` | Use `alimiter=limit=0.95:level=0:latency=1`. |
| 14 | `-ac 1` folds stereo drums to mono, cancelling out-of-phase reverb and hats. "3D: Off" therefore plays mono drums, not Suno's stereo drum image. | `pack_studio_stems.py:53,104` | Keep drums stereo at 80k and use the split pair from idea #1. |

**Checked and correct:**
- **Original 1990s mode keeps the music out.** `synthGain` is cut straight to 0 (`:1187-1188`), and the generation checks stop late loads from starting (`:1070,1098,1114`).
- **Sub-bass hollowing.** Bass is mono through one front-centre panner. There is no steady-state wet/dry sum, so no comb filtering; it only happens briefly during the 0.08 s 3D↔Off crossfade. This is a design improvement (idea #2), not a bug.

---

## 2. Top 5 spatial ideas for Zippieland

| # | Idea | Quest-safe | Build now? |
|---|---|---|---|
| 1 | **Stereo-preserving orbiting L/R pairs.** `ChannelSplitter` feeds two mono HRTF panners at the orbit angle ±width/2, ×0.707 each. Width is set per room. Adds 2 panners (6 total). Fixes P1-5. | ✅ | ⭐ **Yes, best value** |
| 2 | **Dry-centre sub, spatialized upper harmonics.** Split bass and drums at 110 Hz with two cascaded biquads each side (a 4th-order crossover). Below 110 Hz goes dry to the centre in both modes; above goes to HRTF. Add a sub-path `DelayNode` set to the HRTF latency, measured once with an `OfflineAudioContext` impulse (expected ≈ 2.7 ms at 48 kHz). Without it, there is a phase dip near 110 Hz. Gives solid, mono-safe low end with an image that turns with your head. | ✅ (8 biquads) | ⭐ **Yes** |
| 3 | **Orbits and pulses locked to the BPM.** One orbit turn per 16 bars (`ω = 2π·bpm/(60·64)`) instead of the hardcoded 0.42/0.26 (`:959-960`). On every 16-bar phrase, the fx pair "flies by" overhead. Push a beat grid into `_pulseQueue` so the Hub lights react to studio stems (fixes P2-9). Squisher: one orbit per bar, so it follows the 2.0 s squish. | ✅ (no audio CPU) | ⭐ **Yes** |
| 4 | **Landmark anchoring.** Add `setStemAnchor(role, x,y,z \| null)` that blends a stem from its stage spot to a world object over about 1.5 s. The lookups already exist: Whale (`main.js:7612-7615`) and Car roadster (`main.js:7620-7623`), both already feeding `spatialAudio` emitters. Monolith fire: `fxRefs.monolithFireMats` keys (`main.js:6939`). Gap oculus: `oculusSpinner` (`museum-in-the-gap.js:1474`). | ✅ | **SCUBA and Car now.** Monolith and Gap in the next pass. |
| 5 | **A procedural room sound for each architecture.** One shared `ConvolverNode`, fed by a send from the HRTF wet bus at about −14 dB. Its impulse response is ≤ 0.8 s of filtered decaying noise plus 2–3 early-reflection taps, regenerated on each room change. This is the strongest aid to making sound feel outside the head, and the fixed send gives a natural sense of distance. | ⚠️ One instance, IR ≤ 0.8 s | Next pass, after a profile on device |

**Settings for each room (ideas 1, 3, 4, 5):**

| Room | L/R width | Orbit | Anchor | Room sound (IR) |
|---|---|---|---|---|
| hub | 60° | 16 bars | stage | hall 1.0 s |
| gap | 90° | 32 bars | fx → oculus overhead | stone dome 0.8 s |
| scuba | 70° | 32 bars + vertical bob | fx → **Whale** | low-passed ~900 Hz, dense, "underwater" |
| car | 25° | none (rides in the cabin) | synths/bass → **Roadster** | cabin 0.12 s; low-pass when outside |
| figures | 50° | 8 bars | fx circles the djembe ring | medium |
| room / hand | 40–50° | 16 bars | fx (Keyboard bells) near the hand | small lab 0.35 s |
| ogre_gallery | 80° | 32 bars | none | sparse garden reflections |
| slabs | 100° | 32 bars | none | long sparse slap echo |
| monolith | 60° | 16 bars | drums/fx → **fire** | outdoor, one 150 ms slap off the slab |
| temple | 110° | 32 bars | none | cathedral, capped 0.8 s; duck also cuts 1–4 kHz |
| castle | 70° | 16 bars | none | stone hall |
| stairway | 40° | follows climb height (P2-2) | none | corridor flutter echo |
| squisher | 30° | 1 bar (squish) | none | small arcade |
| keyboard | 20° | none | none | **dry**, so `tone1.wav` stays clear |

## What fits in one pass now

1. P0-1: bar-exact loop trim, aborting sequential decode, cache release.
2. P1-1 to P1-4: per-room fallback, 300 ms fades, duck after the compressor, a separate studio path.
3. Ideas #1, #2 and #3, plus #4 for SCUBA and Car.
4. P2-1 to P2-3: stage reset, vertical follow, listener at full frame rate.

That ends at 6 HRTF panners and 8 biquads on the studio path, about 70–110 MB of decoded audio per room, and no convolver yet. To check it:
- Add `samples` to the manifest and assert it at runtime.
- Use `OfflineAudioContext` renders to compare 3D and Off levels.
- Use the Chrome `chrome://media-internals` / Quest memory overlay for RAM during 10 fast portal hops.
