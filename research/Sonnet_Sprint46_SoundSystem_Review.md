Reading is done and I've checked the theory against the code. Here is the report.

# Sprint 46 second-opinion review: Megatripolis Sound System, BYO Deck and Prompt Book

Reviewed `megatripolis-sound.js`, `git diff HEAD -- player` and `Megatripolis_Soundtrack_Prompts.md`. Nothing was modified, and nothing was run or listened to. All findings come from reading the code and doing the music and DSP arithmetic by hand.

## Verdict: CONDITIONAL GO

The architecture is sound. The scheduler uses a lookahead, the Original-1990s-edition mute works, and the BYO plumbing is mostly right. All 15 BPM and key labels in the prompt book match the code.

I would not ship before fixing these items:

1. Wrong chord symbols and one out-of-mode chord.
2. The TB-303 voice ignores slides, and its overdrive path makes the "screaming" car 303 about 20 dB below the kick.
3. The `keydown` handler has no input-field guard, so typing in the stream-URL box fires hotkeys.
4. The "bass" and "high" reactivity bands don't measure what they say.

## 1. Music theory audit

I checked every MIDI array against its stated chord and mode. Line numbers are from `megatripolis-sound.js` unless noted.

**Scales:** all 15 `scaleMidi` arrays match their `keyLabel`. Chords not listed below are correct.

| Line | Profile | Chord (label → actual notes) | Verdict | Fix |
|---|---|---|---|---|
| 38 | hub | `Bbmaj7 (Dorian IV)` `[58,62,65,69]` = Bb D F **A♮** | **Out of mode.** F Dorian has A♭, and the acid line plays A♭ (`n:2` = MIDI 44). The Dorian IV chord is Bb7. | `Bb7 [58,62,65,68]`, or `Bb6 [58,62,65,67]`. |
| 64 | gap | `Dm11` `[50,57,60,64]` = D A C E | **Mislabeled.** It has no F and no G, so it is Dm9 without the 3rd, not an 11th. | `[50,53,57,60,67]` for a real Dm11, or relabel it "Dm9(no3)". |
| 63 | gap | `G7` `[55,59,62,65]` | Chord and Dorian IV are correct. The prompt book says `G7(sus4)` (md:42, 45), which contradicts the code. | Make the doc say G7, or change the code to `[55,60,62,65]`. |
| 218 | ogre_gallery | `Gm7` `[55,58,62,65]` has F♮ | **Out of mode.** D Phrygian Dominant has F♯, and the D7 chord on line 215 plays F♯. | Use a Gm triad with add9, `[55,58,62,69]`, or `[55,58,62,67]`. |
| 267 | monolith | `G6` `[55,59,62,67]` = G B D G | Mislabeled. This is a G major triad with a doubled root and no 6th. | Use `[55,59,62,64]` for a real G6, or relabel it "G". |
| 268 | monolith | `Em(add9)` `[52,59,64,67]` = E B E G | Mislabeled, and the 9th is impossible here. It is Em, open voiced. A 9th in Phrygian would be F♮, a ♭9. | Relabel it "Em open", or add 65 for a deliberate ♭9. |
| 140 | figures | `G6` `[55,59,62,67]` | Same G-major-triad issue as line 267. | Same fix. |
| 293 | temple | `G6` `[55,59,62,67]`; md:141 says `G6/F` | The code has no F in the bass, so the slash chord in the doc doesn't exist in the code. | Add 53 as the lowest note, or drop the "/F" from the doc. |
| 294 | temple | `Em7` `[52,55,59,64]` = E G B E | No D, so it is an Em triad. Em7 needs 62. | Use `[52,55,59,62]`. |
| 190 | hand | `B6 (Lydian II)` `[59,63,66,71]` = B D♯ F♯ B | Mislabeled. It has no G♯, so it is a B major triad. md:97 says `B6/A`, which the code doesn't contain. | Use `[59,63,66,68]` for B6, or relabel it "B". |
| 370 | squisher | `Eb6` `[51,55,58,63]` | Eb major triad with a doubled root and no 6th (C). | Use `[51,55,58,60]`. |
| 113 | car | `Em7` `[52,59,62,64]` = E B D E | No 3rd (G). It is an open E7(no3). | Relabel it. It sounds fine, and it fits Phrygian. |
| 164 | room | `C7` vs md:86 `C7(13)` | The 13th (A, MIDI 69) is in mode but absent from the code. | Add 69 to the code, or fix the doc. |
| 141–145 (md:119) | slabs | Four chords change every bar | The doc says "hypnotic static chord stab shifting subtly via filter modulation only", which contradicts a chord change each bar. Basic Channel style dub techno holds one or two chords. | Use two chords, or hold chord 1 for 3 of every 4 bars. |
| md:64 | car | Doc riff `E–E–F–E–B–F–G–E` | The code (lines 117–118) plays E, E, F, E, **E3**, F, **B**, E. | Fix the doc to match the code. |
| md:31 | hub | "Bbmaj7(add6)" | Still carries the A♮ clash. | Change to Bb7 or Bb6. |

**Other checks:** I found no problems in the following.
- G Dorian: Gm9, C7, Bbmaj7 and Fmaj7 all fit.
- A Lydian: Amaj9, F♯m7 and G♯m7. G♯m7 is correct because Lydian has D♯.
- G Mixolydian: all four chords.
- C Dorian: Bbmaj7 is in mode because A♮ is the raised 6th.
- E Phrygian: Fmaj7 and Dm7.
- F minor: Fm7, Dbmaj7 and Cm7.

**Related tuning errors:**
- **Didgeridoo clamp.** `_playDidgeridoo` is called with `droneMidi − 12`, which is D1 (36.7 Hz). Line 1146 clamps it to 48 Hz, which is about G1, roughly 36 cents flat. So the "D drone" in gap and ogre_gallery is neither D nor in tune. A real D didgeridoo fundamental is D2 (about 73 Hz), so the md:42 claim of `D1` is an octave low. Use `droneMidi` instead of `droneMidi − 12`.
- **Band-pass drops the fundamental.** The 190 Hz band-pass (Q 4.2) on a 48 Hz saw removes the fundamental. Add a parallel low-passed fundamental.
- **Gong base pitch.** `_playGong` uses `droneMidi − 12` as the base, which is a 36.7 Hz sine partial that most speakers can't reproduce. Use `droneMidi` or `+12`.
- **Tabla pitch.** The dayan sits at a fixed 340→295 Hz and the bayan at 92→142 Hz. Neither follows the profile key. Tune the dayan to `droneMidi + 24` and the bayan to `droneMidi + 12`.

## 2. Synthesis and mix balance

### P1

1. **The 303 slide flag is dead code.** At line 947, `dur` is computed from `step.s` but never passed to `_play303`.
   - There is no slide, and every note is a fixed 0.24 s amp decay that ignores the gate length.
   - At 138 BPM a 16th is about 0.109 s, so notes overlap and the 303 becomes polyphonic.
   - Make it a monophonic voice. Keep one oscillator, glide the pitch with `exponentialRampToValueAtTime` over about 60 ms on slide steps, and don't retrigger the envelope on slides. Choke the previous note's gain over 3 ms on non-slide steps.
2. **The overdrive curve quietly nukes the 303 level.** `makeDistortionCurve` outputs about 0.35 at full scale for every `amount` (at x=1 it gives `0.349·(3+k)/(π+k)`). The result is:
   - car (0.78): peak about 0.19 × 0.35 ≈ 0.067, roughly 20 dB under its 0.62 kick. The "screaming 303" will be buried.
   - Rooms with overdrive ≤ 0.18 skip the shaper, so their 303 hits the bus unshaped and about 9 dB hotter than shaped rooms. The resonance can add up to +11.5 dB, since lowpass Q is in dB.
   - Normalize the curve to ±1, add makeup gain, then trim per room. Also set `ws.oversample = '2x'` and cache curves per overdrive value instead of building one per note.
3. **There is no limiter on the synth bus.** Kick, 303, stabs and delay feedback sum into `masterGain → analyser → destination` with no compressor. Add a `DynamicsCompressorNode` (threshold about −10 dB, ratio 8–12) on `synthGain`, before master, so it doesn't colour BYO audio.
4. **The reactivity bands are mislabeled.** `fftSize = 128` gives 64 bins at about 375 Hz each at 48 kHz.
   - `bass` (bins 0–7) is actually 0–3 kHz, `mid` is 3–10 kHz and `high` is above 10 kHz.
   - A kick only lights bin 0, so the Hub "bass breath" responds to the wrong content, for BYO tracks especially.
   - Use `fftSize = 1024` (about 47 Hz per bin). Define bass as bins 1–3, mid as 4–40 and high as 40–200. Draw the spectrum bars on a log scale.
5. **The `keydown` handler has no input guard** (`main.js:6996`).
   - Typing in `#byo-url-input` triggers hotkeys. `h` calls `enterHub()` and `u` closes the drawer. `g` and `m` presumably also fire.
   - Return early when `e.target` is an `input`, `textarea` or `select`, or is `contentEditable`.
   - In the Keyboard exhibit, `u` is a musical hotkey and is consumed first (line 7007). That means the drawer can't open with `U` there, so the Kbd Jam toggle is reachable only by clicking. Document that.

### P2 (authenticity, all lightweight)

- **303 voicing.**
  - Add a separate `wave` field (saw or square) instead of tying the waveform to `overdrive > 0.3`.
  - Use a second biquad for 18 dB/oct.
  - Shorten the accent filter decay and let envelope mod build up on consecutive accents.
  - Add a small amount of pitch glide on every note.
- **TR-909 kick.** Add a 3 ms high-passed noise click and a soft clip.
- **TR-909 clap.** Make it 3–4 retriggered noise bursts about 9 ms apart plus a tail. The current clap is one burst.
- **Hats.**
  - Add an open/closed choke. Currently an open hat rings 0.16 s over the next closed hat.
  - Use the 808 six-square metallic set (205, 304, 370, 522, 540 and 800 Hz) for 808 rooms.
  - The doc promises "swung 54% hats", but the sequencer has no swing. Add a `swing` field that delays odd 16ths.
- **Chords.**
  - Juno-106 character is a chorus, which a single saw per note doesn't have. Use two oscillators per note at ±8 cents plus a shared 2-voice modulated-delay chorus bus.
  - The "Korg M1 organ" should use a drawbar-style `PeriodicWave` (harmonics 1, 2, 3, 4, 6, 8) with a short key click.
  - High-pass the stab bus at about 150 Hz. Lows like scuba's Bbmaj7 (MIDI 46) and slabs' Fm7 (41) muddy the kick and 303.
- **RE-201.**
  - Add a ±1–2 ms wow LFO on `delayTime`.
  - Put a high-pass (about 200 Hz) and a soft saturator in the feedback loop.
  - Optionally add a small spring-reverb send.
- **Live percussion.**
  - Djembe, frame drum and tabla are single sine blips. Add a 10–20 ms band-passed noise slap, 1–4 kHz.
  - Pan voices with `StereoPannerNode`: djembe left, tabla right, flute centre-ish.
  - Flute: add 5–8% breath noise, delay the vibrato onset by about 0.3 s, and add a little 2nd harmonic.
  - Kalimba: add a short inharmonic tine at about 5.4×.
  - Didgeridoo: add a swept formant at 500–1500 Hz and a "toot" harmonic, and leave breath gaps for circular breathing.
  - Add a taiko voice for monolith. The doc promises it, but the code has djembe only.
- **DX7.** `_playFmBell` at 3.5:1 is a legitimate tubular-bell ratio. The room prompt also promises "FM Rhodes". Add an E.Piano voice with a 1:1 modulator and a short 14:1 tine.
- **Rhythm variety.**
  - `dub808` and `electro808` share the same kick pattern (steps 0, 6 and 10), so scuba, room, hand and squisher feel alike.
  - Scuba as "aquatic dub techno" would suit a half-time or 4/4 sparse kick better.
  - `cauldron` is shared by gap and ogre_gallery, so they differ only in pitch.
- **Mix gaps.**
  - Synth runs over the authentic `spatialAudio` exhibit sounds with no ducking except the temple orb. Duck about 0.5 when exhibit audio is active.
  - BYO audio isn't ducked for `willow1.wav` (line 590).
- **Scheduler behavior.**
  - On silent→play it resumes mid-bar. Reset `_stepIdx` to 0 so the first kick lands on the 1.
  - Room changes switch BPM and chords instantly. Quantize them to the next bar.
  - `setInterval(25)` throttles in background tabs. Consider a Worker timer.
  - `_beatPulse` is set at schedule time, up to 100 ms ahead of the audio. Queue pulse times and consume them at `currentTime − outputLatency`.

## 3. Suno / Udio prompt book improvements

I checked the OnMusic model guides. They say Suno wants short comma-separated tags with genre first and has an exclude field. Udio has no exclude field. Both advise against naming real artists.

1. **Remove chord symbols from style prompts.** "Fm9 to Gm7 to Ebmaj7 to Bbmaj7" is noise to these models, and they won't reliably follow chord names. Describe the colour instead, for example "dorian mode, minor ninth chords, one dominant chord on the fourth degree". Keep the chord labels in the doc's theory line for humans.
2. **Move artist and label names out.** The current prompts name "Rowland the Bastard", "Stay Up Forever", "Warp Records", "Basic Channel", "Higher Intelligence Agency", "Global Communication" and "Mixmaster Morris" (md:67, 89, 122, 155). Suno often rejects artist names. Replace them with descriptors such as "raw UK acid techno" or "minimal dub techno".
3. **Front-load the style prompt.** Use genre → era → BPM/key → 3–4 hero instruments → space/mix. The tails of the long prompts are mostly ignored.
4. **Put the arrangement in the Lyrics box, not the style box.** The doc never says so. Use clean metatags:
   - Use `[Intro]`, `[Build]`, `[Drop]`, `[Breakdown]`, `[Instrumental]` and `[Outro]`.
   - Put the descriptive text on the next line, not inside the bracket.
   - Long bracketed strings with "8-bar", colons and plus signs risk being read as lyrics or ignored.
5. **Udio has no exclude field.** The doc applies the Master Negative lists to both. For Udio, rewrite each as a positive tag ("purely instrumental, dry, analog").
6. **Fix contradictions.**
   - Hub: "four-on-the-floor" with "swung" hats is fine, but "wide warm headroom" and "analog console mix" are vague.
   - Car's Exclude adds `calm, ambient, chill`, which is redundant after the Master list.
   - Telepathic Fish uses the Ambient Cauldron negative list, which bans four-on-the-floor kick, but the code's scuba kick is a pulse. Make scuba a fourth list or use Cauldron minus that item.
   - `bright EDM leads` and `commercial trance supersaw` are ordinary words that the models can misread. Use "supersaw" only.
7. **Tighten the Master Negative lists.** They are long and include fragile tags like `cheesy 80s snare gated reverb`, `lo-fi vinyl crackle cliché` and `abrupt fade-in`. These are low-value. Keep about 8 high-impact items: vocals, spoken word, rap, EDM drop, supersaw, guitar, dubstep wobble, trap hats, reggaeton.
8. **Missing room authenticity cues.**
   - Main Room: warm club PA, long reverb tail, tape saturation.
   - Rowland the Bastard: concrete arch reverb, "raw hardware", "cranked resonance", "accent slides".
   - Ambient Cauldron: "recorded in a stone room", "close-mic'd live hand percussion", "didgeridoo overtone drone".
   - Telepathic Fish: "wet low-pass chords", "dub echo throws".
   - VirtualiTea: "small computer lab", "DX7 e-piano", "tape hiss".
9. **Use of real instruments.** "Taiko" (md:133) is in the prompt but not in the engine. Either add it to the engine or drop it from the Soundtrack section header's claim of fidelity.
10. **Settings.** "Style Influence" and "Weirdness" percentages vary by Suno UI version, so label them approximate. Clarify the "Target Length 3:00–4:00 (loopable endings)" line: models rarely produce true loop points, so recommend a clean 4-bar tail and trimming in an editor.
11. **Quest claim (md:5, 197).** Drag-and-drop in Meta Quest Browser is unlikely to work, and the DOM drawer isn't visible inside an immersive session. Document that BYO must be loaded via "Browse" before entering VR.

## 4. UX and testing checklist

**UX fixes**
- Add the input guard to the global `keydown` handler.
- Make the drop zone keyboard-accessible: handle Enter/Space to open the file picker, and give the seek slider and `byo-seek` accessible labels. `role="tablist"` on `.sound-modes` has no `role="tab"` or `aria-selected` on its buttons. Use `aria-pressed` instead.
- `removeTrack` on a non-playing current track leaves the revoked blob URL in `el.src`. Pressing Play then errors silently. Clear the `src` or load the next track.
- The status note doesn't update when the temple duck toggles per-frame (`setContext` at main.js ~7420 doesn't call `syncSoundDrawerUI`).
- `LOCK_CHANNELS` lists only 5 of the 15 profiles. Expose all of them, or show a note.
- Add a master "Mute" button that is visible even when the drawer is closed. Consider persisting volume and mode in `localStorage`.
- Surface a clear error for CORS-blocked stream URLs. Right now `crossOrigin='anonymous'` makes a non-CORS server fail with no message. Listen for the media `error` event and call `hud.showToast`.
- `syncSoundDrawerUI` rebuilds the whole track list on every call. Only rebuild when the track list changes.

**Automated QA checks worth adding**
1. **Profile integrity test.** For each profile, assert that every MIDI note in `chords` is in the mode's pitch-class set. Whitelist intentional exceptions (car Em7(no3) and similar). This would have caught the Bbmaj7 and Gm7 findings.
2. **Label vs notes test.** Derive the chord quality from the MIDI notes and compare it to the comment or label. Also assert that profile BPMs are 60–180.
3. **Profile coverage.** Every ID in `VALID_SHOWCASE_IDS`, plus `gap` and `hub`, must have a profile. Every `LOCK_CHANNELS` id must exist in `MEGATRIPOLIS_PROFILES`.
4. **Scheduler test with a fake `AudioContext`.** Assert correct step counts per bar at several BPMs, `_nextStepTime` monotonic, and resume-from-silent aligned to step 0.
5. **Gain-state tests.** In Original edition, `synthPlaying` must be false (`origMuted`). `keyboard` must be silent unless Jam is on. The temple duck factor must be 0.24, and BYO must set the synth gain to 0.
6. **BYO lifecycle test.** Add 3 files, play, remove the current track, remove all. Check `revokeObjectURL` calls and that `byoIndex` stays consistent. Include the "remove current while paused" case from above.
7. **Level regression.** Render each profile for 4 bars with `OfflineAudioContext` and assert peak < 0.95 and RMS within ±3 dB across profiles. This catches the shaper and 303-level inconsistency.
8. **Browser smoke test.** Use the exposed `window.__ZIPPIELAND__` helpers (`getSoundSystemState`, `openSoundDrawer`, `setSoundMode`, `triggerSoundPad`, `loadByoTestTrack`) to check drawer open/close, `U` toggling, no hotkey firing while the URL input has focus, and a generated 1-second WAV blob loading and playing.
9. **Disposal.** After `dispose()`, assert no timers remain, the context is closed and object URLs are revoked.

## Fix order
1. Chord and mode fixes (lines 38, 64, 218, 267, 268, 140, 293, 294, 190, 370) plus the didgeridoo and gong pitch fix.
2. 303 monophony and slides, curve normalization, oversampling, and a synth-bus limiter.
3. The keydown input guard and the analyser resolution fix.
4. The prompt-book edits in section 3.
5. The P2 voicing upgrades and the QA tests.
